"""C11 follow-up, synthetic admission only. No Nexo imports, real stores or effects."""
import fcntl
import json
import os
from pathlib import Path
import sqlite3
import sys

DB = Path("test.sqlite")
LOCK = Path("coord")
BASE = ("fixture-v1", "AVAILABLE", 0, None, "NONE", "NONE")
READ = "SELECT domain, phase, generation, holder, outcome, release FROM admission"


def check(cond, label):
    if not cond:
        raise RuntimeError(label)


def database(mode):
    con = sqlite3.connect(DB.resolve().as_uri() + "?mode=" + mode, uri=True,
                          timeout=0, isolation_level=None)
    con.execute("PRAGMA synchronous=FULL")
    check(con.execute("PRAGMA synchronous").fetchone() == (2,), "sync")
    return con


def context(con):
    rows = con.execute(READ).fetchmany(2)
    if len(rows) != 1 or rows[0][0] != BASE[0]:
        return None
    return rows[0]


def decision(row):
    # Only the synthetic, externally seeded first slot can be consumed.
    # No method for making that slot available again.
    if row == BASE:
        return "ELIGIBLE"
    if row and row[1] in ("OWNED", "BLOCKED"):
        return "STOP_" + row[1]
    return "STOP_UNKNOWN"


def reserve(con, request):
    con.execute("BEGIN IMMEDIATE")
    check(context(con) == BASE, "admission changed")
    update = con.execute("""
        UPDATE admission SET phase='OWNED', generation=1, holder=?,
            outcome='PENDING', release='UNCONFIRMED'
        WHERE domain='fixture-v1' AND phase='AVAILABLE' AND generation=0
        """, (request,))
    check(update.rowcount == 1, "reserve")
    con.commit()


def publish(con, request, generation):
    # The guard and the synthetic change share a transaction. The ledger has
    # no deduplication constraint. Rejection cannot rely on a duplicate key.
    con.execute("BEGIN IMMEDIATE")
    updated = con.execute("""
        UPDATE admission SET outcome='COMMITTED'
        WHERE domain='fixture-v1' AND phase='OWNED' AND holder=?
            AND generation=? AND outcome='PENDING' AND release='UNCONFIRMED'
        """, (request, generation))
    if updated.rowcount != 1:
        con.rollback()
        return False
    con.execute("INSERT INTO ledger VALUES (?, ?, ?)", (request, generation, "sample"))
    con.commit()
    return True


def status(con):
    row = context(con)
    return list(row) if row else None


def emit(obj):
    print(json.dumps(obj, sort_keys=True), flush=True)


def probe(request):
    # The only input to this fresh client is a synthetic request identifier.
    # It is not given a checkpoint, PID, elapsed time, or expected answer.
    result = {"pid": os.getpid(), "request": request, "live": False,
              "ledgerAccess": 0, "writes": 0, "observed": None}
    def audit(action, table, *unused):
        if table == "ledger" and action in (sqlite3.SQLITE_READ, sqlite3.SQLITE_INSERT,
                                             sqlite3.SQLITE_DELETE, sqlite3.SQLITE_UPDATE):
            result["ledgerAccess"] += 1
        return sqlite3.SQLITE_OK
    with LOCK.open("rb") as guard:
        try:
            fcntl.flock(guard, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            return dict(result, decision="STOP_BUSY")
        result["live"] = True
        # A missing registry must stay missing. No implicit create or schema repair.
        con = None
        try:
            try:
                con = database("ro")
                con.set_authorizer(audit)
                row = context(con)
            except sqlite3.Error as err:
                return dict(result, decision="STOP_UNKNOWN", error=err.sqlite_errorname)
            result["observed"] = row
            verdict = decision(row)
            if verdict != "ELIGIBLE":
                return dict(result, decision=verdict)
            con.close()
            con = database("rw")
            con.set_authorizer(audit)
            reserve(con, request)
            check(publish(con, request, 1), "control commit")
            result["writes"] = 1
            return dict(result, decision="CONTROL_COMMIT")
        finally:
            if con:
                con.close()


def writer(stage):
    with LOCK.open("rb") as guard:
        fcntl.flock(guard, fcntl.LOCK_EX | fcntl.LOCK_NB)
        con = database("rw")
        reserve(con, "A")
        copies = 0
        if stage != "reserved":
            check(publish(con, "A", 1), "first commit")
            copies = 1
        if stage == "blocked":
            con.execute("BEGIN IMMEDIATE")
            changed = con.execute("""UPDATE admission SET phase='BLOCKED'
                WHERE phase='OWNED' AND outcome='COMMITTED' AND holder='A'""")
            check(changed.rowcount == 1, "record incident")
            con.commit()
        if stage == "unlocked":
            # Deliberately leave no release confirmation in the registry.
            fcntl.flock(guard, fcntl.LOCK_UN)
        emit({"stage": stage, "pid": os.getpid(), "published": copies,
              "receipt": status(con), "transactionOpen": con.in_transaction})
        # A single, explicit barrier. No simulated errors or timed sleeps.
        sys.stdin.buffer.read(1)
        raise RuntimeError("unexpected return")


def main():
    check(Path.cwd().name.startswith("nexo-b23-") and
          Path("fixture-only").read_bytes() == b"B23-SYNTHETIC", "fixture")
    role, value = sys.argv[1:]
    if role == "writer" and value in ("reserved", "committed", "blocked", "unlocked"):
        writer(value)
    elif role == "probe" and value in ("A", "B"):
        emit(probe(value))
    else:
        raise ValueError("unknown role")


if __name__ == "__main__":
    main()

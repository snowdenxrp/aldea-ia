"""Finite SQL example of conditional publication. In-memory synthetic data only."""
from hashlib import sha256
import json
from pathlib import Path
import platform
import sqlite3

FIELDS = ["domain","instance","store","generation","holder","operation",
          "revision","content","phase","outcome"]


def expect(condition, reason):
    if not condition:
        raise ValueError(reason)


def start():
    conn = sqlite3.connect(":memory:", isolation_level=None)
    conn.executescript("""
        CREATE TABLE slot(
            domain TEXT, instance TEXT, store TEXT, generation INTEGER,
            holder TEXT, operation TEXT, revision INTEGER, content TEXT,
            phase TEXT, outcome TEXT
        );
        CREATE TABLE receipts(holder TEXT, operation TEXT, generation INTEGER,
                              revision INTEGER, content TEXT);
    """)
    return conn


def seed(db, record):
    db.execute("DELETE FROM receipts")
    db.execute("DELETE FROM slot")
    db.execute("INSERT INTO slot VALUES (?,?,?,?,?,?,?,?,?,?)", record)


def observed(db):
    return [db.execute("SELECT * FROM slot").fetchall(),
            db.execute("SELECT * FROM receipts ORDER BY rowid").fetchall()]


def apply(db, proposed, next_value, cancel=None):
    # A single conditional UPDATE on the authoritative fixture row.
    # State/outcome values come from the fixture, never from the publisher.
    db.execute("BEGIN IMMEDIATE")
    try:
        changed = db.execute("""
          UPDATE slot SET revision=revision+1, content=?, outcome='COMMITTED'
          WHERE domain=? AND instance=? AND store=? AND generation=?
            AND holder=? AND operation=? AND revision=? AND content=?
            AND phase='OWNED' AND outcome='PENDING'
        """, (next_value, *proposed))
        if changed.rowcount == 0:
            db.rollback()
            return "DECLINED"
        expect(changed.rowcount == 1, "multiple rows")
        if cancel == "before_receipt":
            db.rollback()
            return "CANCELLED"
        db.execute("INSERT INTO receipts SELECT holder,operation,generation,revision,content FROM slot")
        if cancel == "before_commit":
            db.rollback()
            return "CANCELLED"
        db.commit()
        return "COMMITTED"
    except BaseException:
        db.rollback()
        raise


def suite(db, current, other):
    anchor = ("D","I","S",7,current,"u",3,"v3","OWNED","PENDING")
    alternative = ("E","J","T",6,other,"t",2,"w3","BLOCKED","COMMITTED")
    candidate = "v4"
    initial = [[anchor],[]]
    final = [[anchor[:6]+(4,candidate,"OWNED","COMMITTED")],[(current,"u",7,4,candidate)]]
    labels = {"committed":[], "declined_unchanged":[], "other":[]}
    singled = {}
    for mask in range(1 << len(FIELDS)):
        values = tuple(other_value if mask & (1 << i) else base
                       for i,(base,other_value) in enumerate(zip(anchor,alternative)))
        # First eight dimensions belong to the request. The last two belong
        # exclusively to the stored state. Candidate bytes always stay equal.
        stored = anchor[:8] + values[8:]
        seed(db, stored)
        before = observed(db)
        result = apply(db, values[:8], candidate)
        after = observed(db)
        expect(not db.in_transaction and before == [[stored],[]], "matrix setup")
        if result == "COMMITTED" and after == final:
            category = "committed"
        elif result == "DECLINED" and after == before:
            category = "declined_unchanged"
        else:
            category = "other"
        labels[category].append(mask)
        if mask.bit_count() == 1:
            singled[FIELDS[mask.bit_length()-1]] = category
    expect(labels["committed"] == [0] and not labels["other"], "truth table")
    expect(len(labels["declined_unchanged"]) == 1023, "missing negatives")

    cancellations = []
    for stage in ("before_receipt","before_commit"):
        seed(db, anchor)
        result = apply(db,anchor[:8],candidate,stage)
        expect(result == "CANCELLED" and observed(db) == initial, "cancelled transaction")
        cancellations.append({"point":stage,"slotUnchanged":True,"receipts":0})

    # The previous reservation is synthetic input, not a real actor displacement.
    previous = list(anchor[:8])
    previous[3] -= 1
    previous[4] = other
    schedules = []
    for order in ("previous-first","current-first"):
        seed(db, anchor)
        applications = [("previous",previous),("current",anchor[:8])]
        if order == "current-first":
            applications.reverse()
        applications.append(("repeat",anchor[:8]))
        steps = []
        done = False
        for label, request in applications:
            actual = apply(db,request,candidate)
            expect(actual == ("COMMITTED" if label=="current" else "DECLINED"), "sequence")
            done |= label=="current"
            expect(observed(db) == (final if done else initial), "result and row differ")
            steps.append([label,actual,4 if done else 3,int(done)])
        schedules.append({"order":order,"steps":steps,"after":observed(db)})
    return {"current":current,"stored":list(anchor),"alternative":list(alternative),
            "candidate":candidate,"accepted":labels["committed"],
            "unchangedDeclines":len(labels["declined_unchanged"]),
            "other":labels["other"],"singleChanges":singled,"cancellations":cancellations,
            "schedules":schedules}


if __name__ == "__main__":
    database = start()
    try:
        runs = [suite(database,"A","B"), suite(database,"B","A")]
    finally:
        database.close()
    print(json.dumps(dict(schema="B2-MEMORY/1", scope="SYNTHETIC_ONLY",
                          harness_verdict="COMPLETED", result_class="OBSERVED_REVIEW_REQUIRED",
                          product_state="NOT_TESTED", fields=FIELDS,
                          python=platform.python_version(), sqlite=sqlite3.sqlite_version,
                          sourceSha256=sha256(Path(__file__).read_bytes()).hexdigest(),
                          runs=runs),indent=2))

"""Run isolated local experiments. No user-supplied path, PID or database."""
import fcntl
import hashlib
import json
import os
import platform
from pathlib import Path
import selectors
import signal
import sqlite3
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parent
CLI = [sys.executable, "-I", "-B", str(ROOT / "fixture.py")]
CASES = ("available", "reserved", "committed", "blocked", "unlocked",
         "missing", "unreadable_format", "empty", "ambiguous", "other_domain",
         "stale_generation", "unexpected", "inconsistent")
STAGES = CASES[1:5]


def require(condition, message):
    if not condition:
        raise RuntimeError(message)


def digest(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()


def inventory(d):
    return {p.name: digest(p) for p in sorted(d.iterdir())}


def seed(d, case):
    (d / "fixture-only").write_bytes(b"B23-SYNTHETIC")
    (d / "coord").touch(exist_ok=False)
    db = d / "test.sqlite"
    if case == "missing":
        return
    if case == "unreadable_format":
        db.write_bytes(b"synthetic-invalid-format" * 16)
        return
    con = sqlite3.connect(db)
    try:
        require(con.execute("PRAGMA journal_mode=DELETE").fetchone()[0] == "delete", "journal")
        con.execute("PRAGMA synchronous=FULL")
        con.execute("""CREATE TABLE admission(domain TEXT, phase TEXT, generation INTEGER,
                     holder TEXT, outcome TEXT, release TEXT)""")
        con.execute("CREATE TABLE ledger(request TEXT, generation INTEGER, payload TEXT)")
        row = ["fixture-v1", "AVAILABLE", 0, None, "NONE", "NONE"]
        if case == "other_domain":
            row[0] = "fixture-other"
        if case == "stale_generation":
            row[2] = -1
        if case == "unexpected":
            row[1] = "UNRECOGNIZED"
        if case == "inconsistent":
            row[4] = "COMMITTED"
        for _ in range({"empty":0, "ambiguous":2}.get(case,1)):
            con.execute("INSERT INTO admission VALUES(?,?,?,?,?,?)", row)
        con.commit()
    finally:
        con.close()


def inspect(d):
    db = d / "test.sqlite"
    if not db.exists():
        return "MISSING"
    try:
        con = sqlite3.connect(db.as_uri()+"?mode=ro", uri=True, timeout=0)
        try:
            require(con.execute("PRAGMA integrity_check").fetchall() == [("ok",)], "integrity")
            return {"registry": con.execute("SELECT * FROM admission").fetchall(),
                    "ledger": con.execute("SELECT * FROM ledger ORDER BY rowid").fetchall()}
        finally:
            con.close()
    except sqlite3.DatabaseError as error:
        if error.sqlite_errorname != "SQLITE_NOTADB":
            raise
        return "INVALID_FORMAT"


def env(d):
    return {"HOME": str(d), "TMPDIR": str(d), "LC_ALL":"C"}


def client(d, request):
    out = subprocess.run(CLI+["probe",request], cwd=d, env=env(d), stdin=subprocess.DEVNULL,
                         capture_output=True, timeout=8, check=True)
    require(not out.stderr, "client stderr")
    return json.loads(out.stdout)


def try_lock(d):
    with (d / "coord").open("rb") as guard:
        try:
            fcntl.flock(guard, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            return False
        return True


def cut(d, case, result):
    with subprocess.Popen(CLI+["writer",case], cwd=d, env=env(d), stdin=subprocess.PIPE,
                          stdout=subprocess.PIPE, stderr=subprocess.PIPE) as child:
        try:
            with selectors.DefaultSelector() as selector:
                selector.register(child.stdout, selectors.EVENT_READ)
                require(selector.select(8), "barrier timeout")
            receipt = json.loads(child.stdout.readline())
            require(child.pid == receipt["pid"] and child.poll() is None, "writer not paused")
            require(receipt["stage"] == case and not receipt["transactionOpen"], "cut")
            result["barrier"] = receipt
            result["lockFreeBefore"] = try_lock(d)
            require(result["lockFreeBefore"] == (case == "unlocked"), "live control")
            if case == "unlocked":
                prior = inventory(d)
                result["whileAlive"] = client(d, "B")
                require(prior == inventory(d), "live probe changed bytes")
            require(child.poll() is None, "writer exited")
            child.kill()  # Only our own foreground child, paused at the IPC barrier.
            result["wait"] = child.wait(timeout=8)
            require(result["wait"] == -signal.SIGKILL and not child.stderr.read(), "reap")
        finally:
            if child.poll() is None:
                child.kill()
                child.wait(timeout=8)
    result["lockFreeAfter"] = try_lock(d)
    require(result["lockFreeAfter"], "live exclusion still held")


def exercise(case, result):
    with tempfile.TemporaryDirectory(prefix="nexo-b23-") as tmp:
        d = Path(tmp).resolve()
        seed(d, case)
        result["seed"] = inspect(d)
        if case in STAGES:
            cut(d, case, result)
        result["before"] = inspect(d)
        result["baseline"] = inventory(d)
        result["probes"] = []
        requests = ["B"] if case == "available" else ["A", "B"]
        for request in requests:
            probe = client(d, request)
            probe["sameFiles"] = inventory(d) == result["baseline"]
            result["probes"].append(probe)
            if case == "available":
                require(probe["decision"] == "CONTROL_COMMIT" and probe["writes"] == 1, "no control")
            else:
                require(probe["decision"].startswith("STOP_") and probe["live"] and
                        probe["ledgerAccess"] == probe["writes"] == 0 and probe["sameFiles"],
                        "unexpected write or admission")
        result["after"] = inspect(d)
        if case != "available":
            require(result["after"] == result["before"], "changed rows")
    require(not d.exists(), "temporary root")
    result["cleanup"] = "OK"


def main():
    require(len(sys.argv) == 1 and sys.platform == "linux", "use Linux, no arguments")
    report = dict(schema="B23-LOCAL/1", platform=platform.system(), machine=platform.machine(),
                  python=platform.python_version(), sqlite=sqlite3.sqlite_version,
                  scope="SYNTHETIC_ONLY", harness_verdict="INCOMPLETE",
                  result_class="UNKNOWN", product_state="NOT_TESTED",
                  sources={p:digest(ROOT/p) for p in ("fixture.py","run.py","verify.py")},
                  cases=[])
    try:
        for case in CASES:
            result = {"case":case}
            report["cases"].append(result)
            exercise(case, result)
        report["harness_verdict"] = "COMPLETED"
        report["result_class"] = "OBSERVED_REVIEW_REQUIRED"
    except Exception as error:
        report["error"] = type(error).__name__
        raise
    finally:
        print(json.dumps(report, indent=2, sort_keys=True))


if __name__ == "__main__":
    main()

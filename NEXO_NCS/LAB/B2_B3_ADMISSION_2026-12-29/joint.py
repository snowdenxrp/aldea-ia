"""B2/B3 synthetic Linux experiment. No real stores or production imports."""
import fcntl
import hashlib
import json
import os
from pathlib import Path
import platform
import runpy
import selectors
import signal
import sqlite3
import subprocess
import sys
import tempfile

HERE = Path(__file__).resolve().parent
DB = Path("trial.sqlite")
DOMAIN = "fixture-v1"
CLI = [sys.executable, "-I", "-B", str(Path(__file__).resolve())]
PINS = {"fixture.py":"25f55301d0f662a372b905ce4e8469f5017bd489ac80034c7e0f89bad0043389",
        "publication.py":"b0cd2bb1b7fc7854bde69c2daf9b34a1f12167b1ecec86015e9ca0addf9a3e4a"}


def check(condition, label):
    if not condition:
        raise ValueError(label)


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def emit(value, stream=sys.stdout):
    print(json.dumps(value), file=stream, flush=True)


class Barrier(sqlite3.Connection):
    point = "none"

    def hold(self, point):
        if self.point == point:
            emit({"point":point, "open":self.in_transaction, "pid":os.getpid()}, sys.stderr)
            sys.stdin.buffer.read(1)
            raise RuntimeError("barrier unexpectedly resumed")

    def commit(self):
        self.hold("before")
        super().commit()
        self.hold("after")


def initialize(d, pub):
    (d / "guard").touch(exist_ok=False)
    memory = pub["start"]()
    pub["seed"](memory, (DOMAIN,"I","S",0,None,"u",3,"v3","AVAILABLE","NONE"))
    disk = sqlite3.connect(d / DB)
    try:
        memory.backup(disk)
        check(disk.execute("PRAGMA journal_mode=DELETE").fetchone() == ("delete",), "journal")
    finally:
        disk.close()
        memory.close()


def child(mode, actor, pub, rules):
    check(Path.cwd().name.startswith("joint-b23-") and actor in ("A","B"), "scope")
    check(mode in ("before","after","normal","read","request"), "mode")
    with open("guard","rb") as lock:
        fcntl.flock(lock,fcntl.LOCK_EX | fcntl.LOCK_NB)
        conn = sqlite3.connect(DB.resolve().as_uri()+"?mode=rw", uri=True, isolation_level=None,
                               timeout=0, factory=Barrier)
        try:
            conn.execute("PRAGMA synchronous=FULL")
            check(conn.execute("PRAGMA synchronous").fetchone()[0]==2, "sync")
            check(conn.execute("PRAGMA journal_mode").fetchone()==("delete",), "journal")
            if mode == "read":
                check(conn.execute("PRAGMA integrity_check").fetchall()==[("ok",)], "integrity")
                emit({"pid":os.getpid(),"state":pub["observed"](conn)})
                return
            # Observe only protocol metadata before the durable reservation.
            conn.execute("BEGIN IMMEDIATE")
            records = conn.execute("SELECT domain,phase,generation,holder,outcome FROM slot").fetchmany(2)
            check(len(records)==1, "cardinality")
            row = records[0]
            # This mapping has no completion path. Non-initial states never
            # imply a confirmed release, regardless of the external flock.
            tag = "NONE" if row[1]=="AVAILABLE" else "UNCONFIRMED"
            verdict = rules["decision"](row+(tag,))
            if verdict != "ELIGIBLE":
                conn.rollback()
                emit({"pid":os.getpid(),"actor":actor,"decision":verdict,"liveLock":True})
                return
            changed = conn.execute("""UPDATE slot SET phase='OWNED',generation=1,holder=?,
                                      outcome='PENDING' WHERE phase='AVAILABLE' AND generation=0""",
                                   (actor,))
            check(changed.rowcount==1, "reservation")
            conn.commit()
            conn.point = mode
            prior = (DOMAIN,"I","S",1,actor,"u",3,"v3")
            reply = pub["apply"](conn,prior,"v4")
            emit({"pid":os.getpid(),"actor":actor,"decision":reply,"liveLock":True})
        finally:
            conn.close()


def options(d):
    return {"cwd":d,"env":{"HOME":str(d),"TMPDIR":str(d),"LC_ALL":"C"}}


def call(d, mode, actor):
    job = subprocess.run(CLI+[mode, actor], **options(d), capture_output=True,
                         stdin=subprocess.DEVNULL, timeout=10, check=True)
    check(not job.stderr, "child diagnostics")
    return json.loads(job.stdout)


def interrupt(d, mode, actor):
    with subprocess.Popen(CLI+[mode,actor], **options(d), stdin=subprocess.PIPE,
                          stdout=subprocess.PIPE,stderr=subprocess.PIPE) as proc:
        try:
            with selectors.DefaultSelector() as s:
                s.register(proc.stderr, selectors.EVENT_READ)
                check(s.select(10), "no barrier")
            tag = json.loads(proc.stderr.readline())
            check(tag == {"point":mode,"open":mode=="before","pid":proc.pid}, "cut")
            check(proc.poll() is None,"already exited")
            proc.kill()  # Only this worker paused on our private pipe.
            code = proc.wait(timeout=10)
            check(code == -signal.SIGKILL and not proc.stderr.read(), "exit")
            output = proc.stdout.read()
            check(output==b"", "unexpected client response")
            return {"barrier":tag,"exit":code,"replyBytes":len(output)}
        finally:
            if proc.poll() is None:
                proc.kill()
                proc.wait(timeout=10)


def main(pub):
    cases = []
    for mode in ("normal", "before", "after"):
        for actor in ("A","B"):
            with tempfile.TemporaryDirectory(prefix="joint-b23-") as tmp:
                d = Path(tmp).resolve()
                initialize(d,pub)
                writer = call(d,mode,actor) if mode=="normal" else interrupt(d,mode,actor)
                if mode=="normal":
                    check(writer["decision"]=="COMMITTED","control")
                reads = [call(d,"read","A")]
                probes = []
                for who in (actor, "B" if actor=="A" else "A"):
                    probe = call(d,"request",who)
                    check(probe["decision"]=="STOP_OWNED" and probe["liveLock"], "admission")
                    probes.append(probe)
                    reads.append(call(d,"read","A"))
                revision = 3 if mode=="before" else 4
                outcome = "PENDING" if mode=="before" else "COMMITTED"
                receipts = [] if mode=="before" else [[actor,"u",1,4,"v4"]]
                expected = [[[DOMAIN,"I","S",1,actor,"u",revision,"v"+str(revision),
                              "OWNED",outcome]],receipts]
                check(all(r["state"]==expected for r in reads), "reopened state")
            check(not d.exists(),"cleanup")
            cases.append({"mode":mode,"actor":actor,"writer":writer,"reads":reads,
                          "probes":probes,"cleaned":True})
    return {"schema":"joint-b23/1","system":platform.system(),"arch":platform.machine(),
            "python":platform.python_version(),"sqlite":sqlite3.sqlite_version,
            "sha256":dict(PINS, **{"joint.py":digest(Path(__file__))}),"cases":cases}


if __name__ == "__main__":
    check(platform.system()=="Linux" and sys.flags.isolated and sys.dont_write_bytecode,
          "requires Linux and python3 -I -B")
    for name, expected in PINS.items():
        check(digest(HERE/name)==expected, name)
    publication = runpy.run_path(str(HERE/"publication.py"))
    if len(sys.argv)==1:
        print(json.dumps(main(publication), indent=2))
    else:
        check(len(sys.argv)==3,"worker arguments")
        child(sys.argv[1],sys.argv[2],publication,runpy.run_path(str(HERE/"fixture.py")))

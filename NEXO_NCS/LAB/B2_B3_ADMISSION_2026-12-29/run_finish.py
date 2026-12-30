"""Private Linux process experiment. Run python3 -I -B run_finish.py."""
from contextlib import closing
import fcntl
from hashlib import sha256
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

ROOT = Path(__file__).resolve().parent
CLI = [sys.executable,"-I","-B",str(ROOT/"run_finish.py")]
LAB = runpy.run_path(str(ROOT/"finish.py"))
require = LAB["require"]
CUTS = ("held","unlocked","logged","prepared","finalized","free")
MODES = ("normal",*CUTS,"lost_ack","wrong_owner","wrong_receipt")


def tell(event, stream=sys.stdout):
    print(json.dumps(dict(pid=os.getpid(),**event)),file=stream,flush=True)


def worker(actor, op, mode):
    require(Path.cwd().name.startswith("finish-b23-"),"scope")
    if mode=="audit":
        with closing(LAB["connect"]()) as db:
            db.execute("BEGIN")
            result = db.execute("PRAGMA integrity_check").fetchall()
            require(result==[("ok",)],"integrity")
            turns = db.execute("SELECT * FROM turns ORDER BY generation").fetchall()
            slot = db.execute("SELECT * FROM slot").fetchall()
            rows = db.execute("SELECT * FROM receipts ORDER BY rowid").fetchall()
            tell(dict(turns=turns,business=[slot,rows],integrity=result[0][0]))
        return
    require(mode in MODES,"mode")

    def pause(point,db):
        if mode==point:
            tell(dict(point=point,transaction=db.in_transaction if db is not None else False),
                 sys.stderr)
            sys.stdin.buffer.read(1)
            raise RuntimeError("unexpected resumption")

    tell(LAB["request"](actor,op,mode,pause))


def run(opt, actor, op, mode="normal"):
    p = subprocess.run(CLI+[actor,op,mode],**opt,capture_output=True,timeout=12,
                       stdin=subprocess.DEVNULL)
    require(p.returncode==0 and not p.stderr, (mode, p.returncode, p.stderr))
    return json.loads(p.stdout)


def interrupt(opt, first, second, mode):
    with subprocess.Popen(CLI+[first,"u",mode],**opt,stdin=subprocess.PIPE,
                          stdout=subprocess.PIPE,stderr=subprocess.PIPE) as p:
        try:
            with selectors.DefaultSelector() as ready:
                ready.register(p.stderr,selectors.EVENT_READ)
                require(ready.select(12),"barrier timeout")
            msg = json.loads(p.stderr.readline())
            require(msg["pid"]==p.pid and msg["point"]==mode,"barrier")
            with open(opt["cwd"]/"resource","rb") as check:
                try:
                    fcntl.flock(check,fcntl.LOCK_EX|fcntl.LOCK_NB)
                except BlockingIOError:
                    msg["resourceHeld"] = True
                else:
                    msg["resourceHeld"] = False
                    fcntl.flock(check,fcntl.LOCK_UN)
            during = run(opt,first,"u") if mode=="free" else run(opt,second,"v")
            require(p.poll() is None,"writer left barrier")
            p.kill()  # Only this disposable child waiting on our pipe.
            msg["exit"] = p.wait(timeout=12)
            msg["replyBytes"] = len(p.stdout.read())
            require(msg["exit"]==-signal.SIGKILL and not p.stderr.read(),"exit")
            return msg,during
        finally:
            if p.poll() is None:
                p.kill()
                p.wait(timeout=12)


def sample(mode, first, second):
    with tempfile.TemporaryDirectory(prefix="finish-b23-") as tmp:
        d = Path(tmp).resolve()
        LAB["seed"](d)
        with open(d/"guard","rb") as guard, open(d/"resource","rb") as resource:
            ids = [LAB["identity"](f.fileno()) for f in (guard,resource)]
            require(ids[0]!=ids[1],"separate roles")
            opt = dict(cwd=d,env={"HOME":str(d),"TMPDIR":str(d),"LC_ALL":"C",
                                  "GUARD_ID":ids[0],"RESOURCE_ID":ids[1]})
            if mode in CUTS:
                writer,during = interrupt(opt,first,second,mode)
            else:
                writer,during = run(opt,first,"u",mode),None
            # No auditor or recovery helper between reaping and the next request.
            successor = run(opt,second,"v")
            snapshot = run(opt,"-","-","audit")
            replays = [run(opt,first,"u"),run(opt,second,"u")]
            if successor["decision"]=="FINISHED":
                replays.append(run(opt,second,"v"))
            end = run(opt,"-","-","audit")
    return dict(mode=mode,first=first,writer=writer,during=during,next=successor,audit=snapshot,
                replays=replays,end=end,cleaned=not d.exists())


def campaign():
    names = ("publication.py","finish.py","run_finish.py","verify_finish.py")
    pins = {f:sha256((ROOT/f).read_bytes()).hexdigest() for f in names}
    oracle = runpy.run_path(str(ROOT/"verify_finish.py"))
    cases = []
    for mode in MODES:
        for first,second in ("AB","BA"):
            case = sample(mode,first,second)
            oracle["verify_case"](case,mode,first,second)
            cases.append(case)
    runtime = dict(system=platform.system(),arch=platform.machine(),
                   sqlite=sqlite3.sqlite_version,python=platform.python_version())
    report = dict(schema="normal-b23/1",harness_verdict="COMPLETED",
                  result_class="OBSERVED_REVIEW_REQUIRED",product_state="NOT_TESTED",
                  runtime=runtime,sha256=pins,cases=cases)
    oracle["verify"](report)
    print(json.dumps(report,separators=(",",":")).replace('},{"mode":','},\n{"mode":'))


if __name__=="__main__":
    require(platform.system()=="Linux" and sys.flags.isolated and sys.dont_write_bytecode,
            "Linux, python3 -I -B")
    if len(sys.argv)==1:
        campaign()
    else:
        require(len(sys.argv)==4,"arguments")
        worker(*sys.argv[1:])

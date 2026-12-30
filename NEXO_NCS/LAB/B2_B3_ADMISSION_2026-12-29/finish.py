"""Synthetic two-operation lifecycle on Linux. No production imports or CLI."""
import fcntl
from hashlib import sha256
import os
from pathlib import Path
import runpy
import sqlite3
from contextlib import closing

SOURCE = Path(__file__).resolve().with_name("publication.py")
if sha256(SOURCE.read_bytes()).hexdigest() != "b0cd2bb1b7fc7854bde69c2daf9b34a1f12167b1ecec86015e9ca0addf9a3e4a":
    raise RuntimeError("unexpected publication fixture")
PUB = runpy.run_path(str(SOURCE))
DB = "experiment.sqlite"
LOCK = fcntl.LOCK_EX | fcntl.LOCK_NB
READ_TURNS = "SELECT generation,actor,op,release,phase FROM turns ORDER BY generation"
ORIGIN = (0, "-", "-", "NONE", "AVAILABLE")


def require(condition, reason):
    if not condition:
        raise ValueError(reason)


def seed(directory):
    """Parent only. A private directory per trial, never called on a request."""
    for name in ("guard","resource",DB):
        (directory/name).touch(exist_ok=False,mode=0o600)
    with closing(PUB["start"]()) as memory, closing(sqlite3.connect(directory/DB)) as disk:
        PUB["seed"](memory, ("fixture-v1","I","S",0,None,"-",3,"v3","AVAILABLE","NONE"))
        memory.execute("""CREATE TABLE turns(generation INTEGER PRIMARY KEY, actor TEXT,
                          op TEXT, release TEXT, phase TEXT)""")
        memory.execute("INSERT INTO turns VALUES (?,?,?,?,?)",ORIGIN)
        memory.backup(disk)
        require(disk.execute("PRAGMA journal_mode=DELETE").fetchone()==("delete",), "journal")


def connect():
    db = sqlite3.connect(Path(DB).resolve().as_uri()+"?mode=rw",uri=True,
                         isolation_level=None,timeout=0,cached_statements=0)
    db.execute("PRAGMA synchronous=FULL")
    require(db.execute("PRAGMA synchronous").fetchone()==(2,), "sync")
    require(db.execute("PRAGMA journal_mode").fetchone()==("delete",), "journal")
    return db


def identity(fd):
    s = os.fstat(fd)
    return f"{s.st_dev}/{s.st_ino}"


def resource_free():
    with open("resource","rb") as other:
        require(identity(other.fileno())==os.environ["RESOURCE_ID"],"different resource")
        try:
            fcntl.flock(other,LOCK)
        except BlockingIOError:
            return False
        fcntl.flock(other,fcntl.LOCK_UN)
        return True


def unavailable(history, op):
    if not history or history[0]!=ORIGIN:
        return "STOP_UNKNOWN"
    if history[-1][4] in ("OWNED","BLOCKED"):
        return "STOP_"+history[-1][4]
    used = set()
    for n,(gen,actor,prior,release,phase) in enumerate(history[1:],1):
        if (gen!=n or actor not in ("A","B") or prior not in ("u","v") or prior in used
                or release!="CONFIRMED" or phase!="AVAILABLE"):
            return "STOP_UNKNOWN"
        used.add(prior)
    return "STOP_REPLAY" if op in used else None


def record_release(db, key, confirmed):
    db.execute("BEGIN IMMEDIATE")
    result = ("CONFIRMED","OWNED") if confirmed else ("UNKNOWN","BLOCKED")
    cursor = db.execute("""UPDATE turns SET release=?,phase=?
        WHERE generation=? AND actor=? AND op=? AND release='PENDING' AND phase='OWNED'
        AND generation=(SELECT max(generation) FROM turns)""", result+key)
    require(cursor.rowcount==1,"release attribution")
    db.commit()


def finalize(db, key, proof, pause):
    """Only the publishing worker calls this, still holding the coordinator."""
    db.execute("BEGIN IMMEDIATE")
    n, actor, op = key
    # Match exactly one receipt to the request, the current slot and its turn.
    # A wrong proof or turn rolls the whole transition back.
    updated = db.execute("""UPDATE slot SET phase='AVAILABLE'
        WHERE domain='fixture-v1' AND instance='I' AND store='S'
        AND generation=? AND holder=? AND operation=? AND phase='OWNED'
        AND outcome='COMMITTED' AND revision=? AND content=?
        AND (SELECT count(*) FROM receipts WHERE operation=slot.operation)=1
        AND EXISTS (SELECT 1 FROM receipts r WHERE r.holder=slot.holder
          AND r.operation=slot.operation AND r.generation=slot.generation
          AND r.revision=slot.revision AND r.content=slot.content)""", key+proof)
    closed = db.execute("""UPDATE turns SET phase='AVAILABLE'
        WHERE generation=? AND actor=? AND op=? AND release='CONFIRMED'
          AND phase='OWNED' AND generation=(SELECT max(generation) FROM turns)""",
                        (n,actor,op))
    if updated.rowcount!=1 or closed.rowcount!=1:
        db.rollback()
        return False
    pause("prepared",db)
    db.commit()
    pause("finalized",db)
    return True


def request(actor, op, fault, pause):
    require(actor in ("A","B") and op in ("u","v"),"synthetic input")
    event = dict(actor=actor,op=op,entry=None,store=False,previous=None)
    reserved = False

    def trace(action, table, column, database, source):
        if table in ("slot","receipts") and action in (
                sqlite3.SQLITE_READ,sqlite3.SQLITE_UPDATE,sqlite3.SQLITE_INSERT,sqlite3.SQLITE_DELETE):
            event["store"] = True
            if not reserved:
                return sqlite3.SQLITE_DENY
        return sqlite3.SQLITE_OK

    with open("guard","rb") as guard:
        require(identity(guard.fileno())==os.environ["GUARD_ID"],"different coordinator")
        try:
            fcntl.flock(guard,LOCK)
        except BlockingIOError:
            return dict(event,decision="STOP_BUSY")
        with closing(connect()) as db:
            db.set_authorizer(trace)
            db.execute("BEGIN IMMEDIATE")
            history = db.execute(READ_TURNS).fetchall()
            event["entry"] = history
            stop = unavailable(history,op)
            if stop:
                db.rollback()
                return dict(event,decision=stop)
            n = history[-1][0]+1
            key = (n,actor,op)
            db.execute("INSERT INTO turns VALUES (?,?,?,'PENDING','OWNED')",key)
            db.commit()
            reserved = True
            with open("resource","rb") as resource:
                rid = identity(resource.fileno())
                require(rid==os.environ["RESOURCE_ID"],"resource")
                fcntl.flock(resource,LOCK)
                event["previous"] = PUB["observed"](db)
                prior = event["previous"][0]
                require(len(prior)==1 and prior[0][:4]==("fixture-v1","I","S",n-1)
                        and prior[0][8]=="AVAILABLE","business precondition")
                rev, value = prior[0][6:8]
                db.execute("BEGIN IMMEDIATE")
                moved = db.execute("""UPDATE slot SET generation=?,holder=?,operation=?,
                    phase='OWNED',outcome='PENDING' WHERE generation=? AND phase='AVAILABLE'""",
                                   key+(n-1,))
                require(moved.rowcount==1,"slot")
                db.commit()
                target = (rev+1,"v"+str(rev+1))
                require(PUB["apply"](db,("fixture-v1","I","S")+key+(rev,value),
                                     target[1])=="COMMITTED","publication")
                pause("held",db)
                fcntl.flock(resource,fcntl.LOCK_UN)
                pause("unlocked",db)
                released = (identity(resource.fileno())==rid and resource_free())
                # Lost evidence is injected. Never retry the unlock to infer success.
                confirmed = released and fault!="lost_ack"
                record_release(db,key,confirmed)
                if not confirmed:
                    return dict(event,decision="STOP_UNCERTAIN")
                pause("logged",db)
                candidate = (n,"B" if actor=="A" else "A",op) if fault=="wrong_owner" else key
                proof = (target[0],"other") if fault=="wrong_receipt" else target
                if not finalize(db,candidate,proof,pause):
                    return dict(event,decision="STOP_PROOF")
        fcntl.flock(guard,fcntl.LOCK_UN)
        pause("free",None)
    return dict(event,decision="FINISHED")

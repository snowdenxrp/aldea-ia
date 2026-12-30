"""Finite checks of the synthetic predicates; no client, lock or production data."""
from collections import Counter
from contextlib import closing
from hashlib import sha256
from itertools import product
import json
from pathlib import Path
import runpy
import sqlite3
import sys
import tempfile

ROOT = Path(__file__).resolve().parent
SEED = (0,"-","-","NONE","AVAILABLE")


def require(ok, why):
    if not ok:
        raise ValueError(why)


def admission(decide):
    # One prior record. Offer either operation id, with independent truth table.
    counts = Counter()
    eligible = []
    for row in product((0,1,2),("A","B",None),("u","v",None),
                       ("CONFIRMED","PENDING","UNKNOWN",None),
                       ("AVAILABLE","OWNED","BLOCKED","OTHER",None)):
        for offered in ("u","v"):
            answer = decide([SEED,row],offered)
            expected = (row in ((1,"A","u","CONFIRMED","AVAILABLE"),
                                (1,"B","u","CONFIRMED","AVAILABLE"),
                                (1,"A","v","CONFIRMED","AVAILABLE"),
                                (1,"B","v","CONFIRMED","AVAILABLE")) and offered!=row[2])
            require((answer is None)==expected,(row,offered,answer))
            if expected:
                eligible.append([row,offered])
            else:
                require(answer in ("STOP_UNKNOWN","STOP_OWNED","STOP_BLOCKED","STOP_REPLAY"),
                        "unspecified decision")
            counts[answer or "ELIGIBLE"]+=1
    require(sum(counts.values())==1080 and len(eligible)==4,"coverage")
    return dict(counts=counts,eligible=eligible)


def check_transition(source, finish, actor):
    other = "B" if actor=="A" else "A"
    key = (1,actor,"u")
    slot = ("fixture-v1","I","S",1,actor,"u",4,"v4","OWNED","COMMITTED")
    receipt = (actor,"u",1,4,"v4")
    turn = key+("CONFIRMED","OWNED")
    # Each case changes an input row; no inference from the worker's control flow.
    variants = {
        "complete": (slot,[receipt],[turn]),
        "pending_release": (slot,[receipt],[key+("PENDING","OWNED")]),
        "unknown_release": (slot,[receipt],[key+("UNKNOWN","OWNED")]),
        "null_release": (slot,[receipt],[key+(None,"OWNED")]),
        "blocked": (slot,[receipt],[key+("CONFIRMED","BLOCKED")]),
        "unrecognized": (slot,[receipt],[key+("CONFIRMED","OTHER")]),
        "missing_turn": (slot,[receipt],[]),
        "other_turn_owner": (slot,[receipt],[(1,other,"u","CONFIRMED","OWNED")]),
        "later_turn": (slot,[receipt],[turn,(2,other,"v","PENDING","OWNED")]),
        "no_commit": (slot[:-1]+("PENDING",),[receipt],[turn]),
        "different_content": (slot[:7]+("v?",)+slot[8:],[receipt],[turn]),
        "no_receipt": (slot,[],[turn]),
        "duplicate_receipt": (slot,[receipt,receipt],[turn]),
        "other_receipt_owner": (slot,[(other,"u",1,4,"v4")],[turn]),
        "other_generation": (slot,[(actor,"u",2,4,"v4")],[turn]),
        "different_revision": (slot,[(actor,"u",1,5,"v4")],[turn]),
    }
    events = {}

    def state(db):
        return (db.execute("SELECT * FROM slot").fetchall(),
                db.execute("SELECT * FROM receipts ORDER BY rowid").fetchall(),
                db.execute("SELECT * FROM turns ORDER BY generation").fetchall())

    for label,(value,receipts,turns) in variants.items():
        with closing(sqlite3.connect(":memory:",isolation_level=None)) as db:
            source.backup(db)
            db.execute("DELETE FROM slot")
            db.execute("INSERT INTO slot VALUES (?,?,?,?,?,?,?,?,?,?)",value)
            db.executemany("INSERT INTO receipts VALUES (?,?,?,?,?)",receipts)
            db.executemany("INSERT INTO turns VALUES (?,?,?,?,?)",turns)
            before = state(db)
            ok = finish(db,key,(4,"v4"),lambda point,conn: None)
            require(not db.in_transaction and ok is (label=="complete"),(actor,label))
            if label=="complete":
                require(state(db)==([slot[:8]+("AVAILABLE","COMMITTED")],[receipt],
                                     [SEED,key+("CONFIRMED","AVAILABLE")]),"positive")
                events[label]="FINALIZED"
            else:
                require(state(db)==before,("unexpected change",actor,label))
                events[label]="DECLINED_UNCHANGED"
    return events


if __name__=="__main__":
    require(sys.flags.isolated and sys.dont_write_bytecode,"python3 -I -B")
    lab = runpy.run_path(str(ROOT/"finish.py"))
    matrix = admission(lab["unavailable"])
    with tempfile.TemporaryDirectory(prefix="finish-check-") as tmp:
        lab["seed"](Path(tmp))
        with closing(sqlite3.connect((Path(tmp)/lab["DB"]).as_uri()+"?mode=ro",uri=True)) as seed:
            results = {a:check_transition(seed,lab["finalize"],a) for a in ("A","B")}
    require(not Path(tmp).exists(),"cleanup")
    pins = {f:sha256((ROOT/f).read_bytes()).hexdigest()
            for f in ("publication.py","finish.py","check_finish.py")}
    print(json.dumps(dict(schema="normal-b23-checks/1",harness_verdict="COMPLETED",
                          result_class="OBSERVED_REVIEW_REQUIRED",product_state="NOT_TESTED",
                          sha256=pins,admission=matrix,transition=results),indent=2))

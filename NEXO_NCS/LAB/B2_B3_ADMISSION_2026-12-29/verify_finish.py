"""Offline acceptance checks. Never imports the writer or opens a database."""
from copy import deepcopy
from hashlib import sha256
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent
# cut: (actual transaction open, resource lock still held, coordinator held)
CUTS = {"held": (False, True, True), "unlocked": (False, False, True),
        "logged": (False, False, True), "prepared": (True, False, True),
        "finalized": (False, False, True), "free": (False, False, False)}
ORDER = ["normal", *CUTS, "lost_ack", "wrong_owner", "wrong_receipt"]
SEED = [0, "-", "-", "NONE", "AVAILABLE"]


def check(test, why):
    if not test:
        raise ValueError(why)


def same(actual, expected, label):
    dump = lambda x: json.dumps(x, sort_keys=True, allow_nan=False)
    check(dump(actual) == dump(expected), (label, actual, expected))


def pairs(items):
    check(len(dict(items)) == len(items), "duplicate key")
    return dict(items)


def business(actor, other, advanced, phase):
    receipts = [[actor,"u",1,4,"v4"]]
    slot = ["fixture-v1","I","S",1,actor,"u",4,"v4",phase,"COMMITTED"]
    if advanced:
        receipts.append([other,"v",2,5,"v5"])
        slot = ["fixture-v1","I","S",2,other,"v",5,"v5","AVAILABLE","COMMITTED"]
    return [[slot], receipts]


def verify_case(case, mode, first, second):
    pids = set()

    def process(event, expected):
        pid = event["pid"]
        check(type(pid) is int and pid > 0 and pid not in pids, "process separation")
        pids.add(pid)
        same(event, dict(pid=pid, **expected), (mode,first))

    def client(event, actor, op, verdict, prior, previous=None):
        process(event, dict(actor=actor, op=op, decision=verdict, entry=prior,
                            store=previous is not None, previous=previous))

    opened = mode in ("normal","finalized","free")
    release = "PENDING" if mode in ("held","unlocked") else (
        "UNKNOWN" if mode=="lost_ack" else "CONFIRMED")
    phase = "AVAILABLE" if opened else ("BLOCKED" if mode=="lost_ack" else "OWNED")
    old = [SEED,[1,first,"u",release,phase]]
    final = old + [[2,second,"v","CONFIRMED","AVAILABLE"]] if opened else old
    before = business(first,second,False,"AVAILABLE")
    after = business(first,second,opened,"OWNED")
    blocked = "STOP_" + phase
    same(sorted(case), sorted(["mode","first","writer","during","next","audit",
                               "replays","end","cleaned"]), "case keys")
    same([case["mode"],case["first"],case["cleaned"]], [mode,first,True], "coverage")
    if mode in CUTS:
        txn, lease, guard = CUTS[mode]
        process(case["writer"],dict(point=mode, transaction=txn, exit=-9, replyBytes=0,
                                    resourceHeld=lease))
        if guard:
            client(case["during"],second,"v","STOP_BUSY",None)
        else:
            client(case["during"],first,"u","STOP_REPLAY",old)
    else:
        same(case["during"],None,"no barrier")
        verdict = {"normal":"FINISHED","lost_ack":"STOP_UNCERTAIN",
                   "wrong_owner":"STOP_PROOF","wrong_receipt":"STOP_PROOF"}[mode]
        client(case["writer"], first, "u", verdict, [SEED],
               [[["fixture-v1","I","S",0,None,"-",3,"v3","AVAILABLE","NONE"]],[]])
    client(case["next"],second,"v","FINISHED" if opened else blocked,old,
           before if opened else None)
    for name in ("audit","end"):
        process(case[name],dict(turns=final,business=after,integrity="ok"))
    requests = [(first,"u"),(second,"u")] + ([(second,"v")] if opened else [])
    same(len(case["replays"]),len(requests),"replay count")
    for event, (who,op) in zip(case["replays"],requests):
        client(event,who,op,"STOP_REPLAY" if opened else blocked,final)


def verify(r):
    same(sorted(r),sorted(["schema","harness_verdict","result_class","product_state",
                           "runtime","sha256","cases"]), "keys")
    same([r["schema"],r["harness_verdict"],r["result_class"],r["product_state"]],
         ["normal-b23/1","COMPLETED","OBSERVED_REVIEW_REQUIRED","NOT_TESTED"],"scope")
    check(r["runtime"]["system"]=="Linux" and all(type(r["runtime"][k]) is str
          and r["runtime"][k] for k in ("python","sqlite","arch")),"runtime")
    same(r["sha256"], {n:sha256((ROOT/n).read_bytes()).hexdigest() for n in
                       ["publication.py","finish.py","run_finish.py","verify_finish.py"]},"sources")
    plan = [(mode,a,b) for mode in ORDER for a,b in ("AB","BA")]
    same(len(r["cases"]),len(plan),"case count")
    for case, spec in zip(r["cases"],plan):
        verify_case(case,*spec)


def negative_controls(receipt):
    mutations = [
        lambda c: c.pop(),
        lambda c: c[0]["next"].update(decision="STOP_OWNED"),
        lambda c: c[1]["audit"]["business"][1].pop(),
        lambda c: c[2]["writer"].update(resourceHeld=False),
        lambda c: c[4]["next"].update(store=True),
        lambda c: c[6]["next"].update(decision="FINISHED"),
        lambda c: c[8]["writer"].update(transaction=False),
        lambda c: c[9]["next"]["entry"][1].__setitem__(4,"AVAILABLE"),
        lambda c: c[10]["during"].update(decision="FINISHED"),
        lambda c: c[11]["writer"].update(replyBytes=1),
        lambda c: c[12]["replays"][1].update(decision="FINISHED"),
        lambda c: c[13]["end"]["business"][1].append(["A","u",3,6,"v6"]),
        lambda c: c[14]["audit"]["turns"][1].__setitem__(3,"CONFIRMED"),
        lambda c: c[15]["next"].update(decision="FINISHED"),
        lambda c: c[16]["writer"].update(decision="FINISHED"),
        lambda c: c[18]["end"].update(pid=c[18]["next"]["pid"]),
        lambda c: c[19].update(cleaned=False),
    ]
    for index, mutate in enumerate(mutations):
        copy = deepcopy(receipt)
        mutate(copy["cases"])
        try:
            verify(copy)
        except ValueError:
            continue
        raise ValueError(("alteration accepted",index))
    return len(mutations)


if __name__=="__main__":
    check(len(sys.argv)==2,"supply JSON path")
    raw = Path(sys.argv[1]).read_bytes()
    report = json.loads(raw,object_pairs_hook=pairs)
    verify(report)
    print(json.dumps(dict(result="TRANSCRIPT_CONSISTENT",cases=len(report["cases"]),
                          rejected=negative_controls(report),sha256=sha256(raw).hexdigest())))

"""Offline oracle for the two fixed histories. No worker or SQLite imports."""
from copy import deepcopy
from hashlib import sha256
import json
from pathlib import Path
import sys

HERE = Path(__file__).resolve().parent
BASE = "f7b0d4327883b708c90a5cbdea9178d8894364f0"
PARENT = "a7f14a16b747115bc07cd88f30382671a60759316761a978a7f68d126efcc3a1"


def require(ok, reason):
    if not ok:
        raise ValueError(reason)


def exact(x):
    return json.dumps(x,sort_keys=True,separators=(",",":"),allow_nan=False).encode()


def digest(value):
    return sha256(exact(value)).hexdigest()


def unique(items):
    require(len(items)==len(dict(items)), "duplicate key")
    return dict(items)


# label, actual projection, reported projection, reference, notice, local, comparison
# Codes are expanded here, separately from the comparator and the experiment.
PLAN = """
current        one one one clear E MATCH_ONLY
latest         two two two clear R STOP_REPLAY
old            one one two clear E STOP_MISMATCH
joint          one one one clear E MATCH_ONLY
declared       one one one known E STOP_RESTORE
suspected      one one one suspected E STOP_RESTORE
no_signal      one one one unknown E STOP_UNKNOWN
absent         one one none clear E STOP_NO_REFERENCE
malformed      one one malformed clear E STOP_UNKNOWN
reserved       one one hold clear E STOP_HOLD
domain         one one domain clear E STOP_MISMATCH
instance       one one instance clear E STOP_MISMATCH
store          one one store clear E STOP_MISMATCH
generation     one one generation clear E STOP_MISMATCH
revision       one one revision clear E STOP_MISMATCH
other_history  peer peer one clear E STOP_MISMATCH
other_content  different different one clear E STOP_MISMATCH
cached         different one one clear E MATCH_ONLY
missing_suffix short short two clear E STOP_MISMATCH
owned          held held held clear O STOP_OWNED
blocked        blocked blocked blocked clear B STOP_BLOCKED
"""
LOCAL = dict(E="ELIGIBLE",R="STOP_REPLAY",O="STOP_OWNED",B="STOP_BLOCKED")


def expected(actor,other):
    genesis = [0,"-","-","NONE","AVAILABLE"]

    def first(a, release="CONFIRMED", phase="AVAILABLE", value="v4"):
        status = "AVAILABLE" if phase=="AVAILABLE" else "OWNED"
        return [[genesis,[1,a,"u",release,phase]],
                [[["fixture-v1","I","S",1,a,"u",4,value,status,"COMMITTED"]],
                 [[a,"u",1,4,value]]]]

    one = first(actor)
    two = [one[0]+[[2,other,"v","CONFIRMED","AVAILABLE"]],
           [[["fixture-v1","I","S",2,other,"v",5,"v5","AVAILABLE","COMMITTED"]],
            [[actor,"u",1,4,"v4"],[other,"v",2,5,"v5"]]]]
    images = dict(one=one,two=two,peer=first(other),different=first(actor,value="alt4"),
                  short=[one[0],two[1]],held=first(actor,"PENDING","OWNED"),
                  blocked=first(actor,"UNKNOWN","BLOCKED"))
    refs = {}
    for name,view in images.items():
        refs[name] = ["fixture-v1","I","S",view[0][-1][0],view[1][0][0][6],
                      view[0][-1][4],digest(view)]
    refs.update(none=None,hold="HOLD")
    for name,index,value in [("malformed",3,True),("domain",0,"other"),("instance",1,"J"),
                             ("store",2,"T"),("generation",3,2),("revision",4,5)]:
        refs[name] = list(refs["one"])
        refs[name][index] = value
    samples = []
    for spec in PLAN.strip().splitlines():
        label,actual,reported,ref,notice,local,verdict = spec.split()
        obs = [images[actual][0],"v",refs[reported],refs[ref],notice]
        samples.append(dict(case=label,image=actual,reported=reported,reference=ref,
                            notice=notice,inputSha256=digest(obs),local=LOCAL[local],
                            comparison=verdict))
    # These are cut points of an abstract schedule, not additional process tests.
    order = ["initial","reserve","publish","release","local_finish","reference_finish"]
    schedule = [[p,"MATCH_ONLY" if i<5 else "STOP_MISMATCH",
                 "MATCH_ONLY" if i==0 else ("STOP_HOLD" if i<5 else "STOP_MISMATCH")]
                for i,p in enumerate(order)]
    return dict(actor=actor,images=images,references=refs,samples=samples,schedule=schedule)


def verify(report):
    require(report["base"]==BASE,"parent")
    require(report["schema"]=="fresh-b23/1","schema")
    require([report["harness_verdict"],report["product_state"],report["result_class"]]
            ==["COMPLETED","NOT_TESTED","OBSERVED_REVIEW_REQUIRED"],"scope")
    pins = {n:sha256((HERE/n).read_bytes()).hexdigest() for n in
            ("finish.json","finish.py","publication.py","fresh_compare.py",
             "run_freshness.py","verify_freshness.py")}
    require(pins["finish.json"]==PARENT and report["sha256"]==pins,"pins")
    require(exact(report["series"])==exact([expected("A","B"),expected("B","A")]),"observations")
    for row in report["series"]:
        h = {r["case"]:r["inputSha256"] for r in row["samples"]}
        require(h["current"]==h["joint"]==h["cached"]!=h["old"],"observation pairs")


def challenge(r):
    mutations = [
        lambda x:x["samples"].pop(),
        lambda x:x["samples"][2].update(comparison="MATCH_ONLY"),
        lambda x:x["samples"][3].update(comparison="STOP_MISMATCH"),
        lambda x:x["samples"][4].update(notice="clear"),
        lambda x:x["samples"][7].update(comparison="MATCH_ONLY"),
        lambda x:x["samples"][17].update(reported="different"),
        lambda x:x["images"]["two"][1][1].pop(),
        lambda x:x["references"]["malformed"].__setitem__(3,1),
        lambda x:x["schedule"][1].__setitem__(2,"MATCH_ONLY"),
        lambda x:x["schedule"][4].__setitem__(1,"STOP_MISMATCH"),
    ]
    for i,change in enumerate(mutations):
        copy = deepcopy(r)
        change(copy["series"][i%2])
        try:
            verify(copy)
        except ValueError:
            continue
        raise ValueError(("accepted altered evidence",i))
    return len(mutations)


if __name__=="__main__":
    require(len(sys.argv)==2,"supply evidence")
    raw = Path(sys.argv[1]).read_bytes()
    data = json.loads(raw,object_pairs_hook=unique)
    verify(data)
    print(json.dumps(dict(result="TRANSCRIPT_CONSISTENT",observations=42,
                          rejected=challenge(data),sha256=sha256(raw).hexdigest())))

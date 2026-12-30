"""Check a joint-b23/1 transcript without loading any experiment code or database."""
from copy import deepcopy
from hashlib import sha256
import json
from pathlib import Path
import sys


def require(ok, label):
    if not ok:
        raise ValueError(label)


def unique(pairs):
    require(len(pairs) == len(dict(pairs)), "duplicate key")
    return dict(pairs)


def encode(value):
    return json.dumps(value, sort_keys=True, allow_nan=False)


def verify(record):
    require(set(record) == {"schema","system","arch","python","sqlite","sha256","cases"}, "keys")
    require(record["schema"] == "joint-b23/1" and record["system"] == "Linux", "profile")
    for field in ("arch","python","sqlite"):
        require(type(record[field]) is str and record[field], field)
    root = Path(__file__).resolve().parent
    sources = ("joint.py","fixture.py","publication.py")
    require(record["sha256"] == {n:sha256((root/n).read_bytes()).hexdigest() for n in sources},
            "input hashes")
    required = [(m,a) for m in ("normal","before","after") for a in ("A","B")]
    require(len(record["cases"]) == len(required), "coverage")
    for case, (mode, actor) in zip(record["cases"],required):
        worker = case["writer"]
        author = worker if mode == "normal" else worker["barrier"]
        # Only PID values come from the observations. They play no role in admission.
        reader_ids = [r["pid"] for r in case["reads"]]
        client_ids = [p["pid"] for p in case["probes"]]
        pids = [author["pid"]] + reader_ids + client_ids
        require(len(reader_ids)==3 and len(client_ids)==2 and len(set(pids))==6
                and all(type(i) is int and i>0 for i in pids), "process separation")
        if mode=="normal":
            writer = dict(pid=author["pid"],actor=actor,decision="COMMITTED",liveLock=True)
        else:
            writer = {"barrier":{"pid":author["pid"],"point":mode,"open":mode=="before"},
                      "exit":-9,"replyBytes":0}
        prefix = ["fixture-v1","I","S",1,actor,"u"]
        if mode=="before":
            rows = [[prefix+[3,"v3","OWNED","PENDING"]], []]
        else:
            rows = [[prefix+[4,"v4","OWNED","COMMITTED"]], [[actor,"u",1,4,"v4"]]]
        order = "AB" if actor=="A" else "BA"
        expected = dict(mode=mode,actor=actor,writer=writer,cleaned=True,
                        reads=[dict(pid=i,state=rows) for i in reader_ids],
                        probes=[dict(pid=i,actor=a,decision="STOP_OWNED",liveLock=True)
                                for i,a in zip(client_ids,order)])
        require(encode(case)==encode(expected), (mode, actor))


def controls(original):
    mutations = [
        lambda c: c.pop(),
        lambda c: c[0]["writer"].update(decision="DECLINED"),
        lambda c: c[1]["probes"][0].update(liveLock=False),
        lambda c: c[2]["writer"]["barrier"].update(open=False),
        lambda c: c[2]["reads"][0]["state"][1].append(["A","u",1,4,"v4"]),
        lambda c: c[3]["writer"].update(replyBytes=1),
        lambda c: c[3]["probes"][1].update(decision="COMMITTED"),
        lambda c: c[4]["reads"][0]["state"][1].clear(),
        lambda c: c[4]["reads"][1]["state"][1].append(["A","u",1,4,"v4"]),
        lambda c: c[4]["reads"][2]["state"][0][0].__setitem__(6, 5),
        lambda c: c[5]["reads"][1].update(pid=c[5]["reads"][0]["pid"]),
        lambda c: c[5].update(cleaned=False),
    ]
    for i, mutate in enumerate(mutations):
        altered = deepcopy(original)
        mutate(altered["cases"])
        try:
            verify(altered)
        except ValueError:
            continue
        raise ValueError(("missed alteration",i))
    return len(mutations)


if __name__=="__main__":
    require(len(sys.argv)==2, "supply transcript path")
    data = Path(sys.argv[1]).read_bytes()
    receipt = json.loads(data,object_pairs_hook=unique)
    verify(receipt)
    print(json.dumps({"result":"TRANSCRIPT_CONSISTENT","cases":len(receipt["cases"]),
                      "alterationsRejected":controls(receipt),"sha256":sha256(data).hexdigest()}))

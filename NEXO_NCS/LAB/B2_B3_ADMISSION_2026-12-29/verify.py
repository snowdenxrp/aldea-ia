"""Offline evidence check. No subprocess, SQLite or Nexo dependency."""
import copy
import hashlib
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent
PLAN = ["available","reserved","committed","blocked","unlocked","missing","unreadable_format",
        "empty","ambiguous","other_domain","stale_generation","unexpected","inconsistent"]
FRESH = ["fixture-v1","AVAILABLE",0,None,"NONE","NONE"]


def require(cond, label):
    if not cond:
        raise ValueError(label)


def unique(pairs):
    obj = dict(pairs)
    require(len(obj) == len(pairs), "duplicate JSON key")
    return obj


def read(p):
    return json.loads(p.read_bytes(), object_pairs_hook=unique)


def expected_seed(case):
    if case == "missing":
        return "MISSING"
    if case == "unreadable_format":
        return "INVALID_FORMAT"
    rows = {
        "empty": [], "ambiguous":[FRESH, FRESH],
        "other_domain":[["fixture-other", *FRESH[1:]]],
        "stale_generation":[["fixture-v1","AVAILABLE",-1,None,"NONE","NONE"]],
        "unexpected":[["fixture-v1","UNRECOGNIZED",0,None,"NONE","NONE"]],
        "inconsistent":[["fixture-v1","AVAILABLE",0,None,"COMMITTED","NONE"]]
    }
    return dict(registry=rows.get(case,[FRESH]), ledger=[])


def check_probe(p, request, row, verdict):
    require(type(p["pid"]) is int and p["pid"] > 0 and p["request"] == request, "client")
    require(p["live"] is True and p["observed"] == row and p["decision"] == verdict, "admission")
    if verdict == "CONTROL_COMMIT":
        require(p["ledgerAccess"] > 0 and p["writes"] == 1 and p["sameFiles"] is False, "positive")
    else:
        require(p["ledgerAccess"] == p["writes"] == 0, "store I/O")
        if "sameFiles" in p:
            require(p["sameFiles"] is True, "changed file")


def verify(data):
    require(data["schema"]=="B23-LOCAL/1" and data["scope"]=="SYNTHETIC_ONLY", "scope")
    require(data["product_state"]=="NOT_TESTED" and data["harness_verdict"]=="COMPLETED"
            and data["result_class"]=="OBSERVED_REVIEW_REQUIRED", "classification")
    require(data["sources"] == {p:hashlib.sha256((ROOT/p).read_bytes()).hexdigest()
                               for p in ("fixture.py","run.py","verify.py")}, "sources")
    require([r["case"] for r in data["cases"]] == PLAN, "case list")
    for i,r in enumerate(data["cases"]):
        name = PLAN[i]
        require(r["cleanup"]=="OK" and r["seed"]==expected_seed(name), "seed")
        paths = {"fixture-only","coord"}
        if name != "missing":
            paths.add("test.sqlite")
        require(set(r["baseline"]) == paths, "inventory")
        require(len(r["probes"]) == (1 if i==0 else 2), "probe count")
        ids = [p["pid"] for p in r["probes"]]
        if i==0:
            require(r["before"]==r["seed"], "control before")
            check_probe(r["probes"][0],"B",FRESH,"CONTROL_COMMIT")
            require(r["after"]==dict(registry=[["fixture-v1","OWNED",1,"B","COMMITTED","UNCONFIRMED"]],
                                     ledger=[["B",1,"sample"]]), "control after")
            continue
        require(r["before"]==r["after"], "changed state")
        if 1 <= i <= 4:
            first = r["barrier"]
            ids.append(first["pid"])
            require(first["stage"] == name and first["transactionOpen"] is False, "barrier")
            require(r["wait"] == -9 and r["lockFreeAfter"] is True and
                    r["lockFreeBefore"] is (i==4), "reap/lock")
            phase = "BLOCKED" if i==3 else "OWNED"
            row = ["fixture-v1",phase,1,"A","PENDING" if i==1 else "COMMITTED","UNCONFIRMED"]
            ledger = [] if i==1 else [["A",1,"sample"]]
            require(r["before"]==dict(registry=[row],ledger=ledger), "after crash")
            require(first["receipt"]==row and first["published"]==len(ledger), "producer")
            verdict = "STOP_"+phase
            if i==4:
                ids.append(r["whileAlive"]["pid"])
                check_probe(r["whileAlive"],"B",row,verdict)
        else:
            require(r["before"]==r["seed"], "invalid control")
            verdict = "STOP_UNKNOWN"
            row = r["seed"]["registry"][0] if i>=10 else None
        require(len(ids)==len(set(ids)), "process evidence")
        for request,p in zip(("A","B"), r["probes"]):
            require(p["sameFiles"] is True, "inventory changed")
            check_probe(p,request,row,verdict)
    return True


def controls(data):
    mutations = [
        ("no positive",0,["probes",0,"decision"],"STOP_UNKNOWN"),
        ("wrong barrier",1,["barrier","stage"],"committed"),
        ("not reaped",2,["wait"],0),
        ("busy only",2,["lockFreeAfter"],False),
        ("wrong phase",3,["probes",1,"decision"],"STOP_OWNED"),
        ("false positive",3,["probes",0,"decision"],"CONTROL_COMMIT"),
        ("no free lock",4,["lockFreeBefore"],False),
        ("repeated business",4,["after","ledger"],[["A",1,"sample"]]*2),
        ("created registry",5,["probes",0,"sameFiles"],False),
        ("dirty cleanup",6,["cleanup"],"PENDING"),
        ("ledger read",7,["probes",1,"ledgerAccess"],1),
        ("same client",8,["probes",1,"pid"],data["cases"][8]["probes"][0]["pid"]),
    ]
    for label, index, keys, value in mutations:
        altered = copy.deepcopy(data)
        target = altered["cases"][index]
        for key in keys[:-1]:
            target = target[key]
        target[keys[-1]] = value
        try:
            verify(altered)
        except ValueError:
            continue
        raise ValueError("undetected alteration: "+label)
    return len(mutations)


if __name__ == "__main__":
    require(len(sys.argv) == 2, "supply one recorded JSON file")
    path = Path(sys.argv[1])
    data = read(path)
    verify(data)
    print("Verified", path.name, hashlib.sha256(path.read_bytes()).hexdigest())
    print("13 scenarios, 4 reaped writers, 8 post-stop and 16 invalid-state refusals,",
          "1 live refusal, 1 positive, rejected altered receipts:",controls(data))

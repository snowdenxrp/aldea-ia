"""Check aggregate evidence against an independent finite specification. No SQL."""
import hashlib
import itertools
import json
from pathlib import Path

BASE = Path(__file__).resolve().parent
FIELDS = "domain instance store generation holder operation revision content phase outcome".split()


def ensure(condition, label):
    if not condition:
        raise ValueError(label)


def unique(rows):
    result = dict(rows)
    ensure(len(result) == len(rows), "duplicate key")
    return result


def review(doc):
    ensure(doc["schema"] == "B2-MEMORY/1" and doc["scope"] == "SYNTHETIC_ONLY", "scope")
    ensure(doc["product_state"] == "NOT_TESTED" and doc["harness_verdict"] == "COMPLETED"
           and doc["result_class"] == "OBSERVED_REVIEW_REQUIRED", "claims")
    ensure(doc["sourceSha256"] == hashlib.sha256((BASE / "publication.py").read_bytes()).hexdigest(), "source")
    ensure(doc["fields"] == FIELDS and len(doc["runs"]) == 2, "coverage")
    for case, actor, prior in zip(doc["runs"], "AB", "BA"):
        initial = ["D","I","S",7,actor,"u",3,"v3","OWNED","PENDING"]
        other = ["E","J","T",6,prior,"t",2,"w3","BLOCKED","COMMITTED"]
        ensure(case["current"] == actor and case["candidate"] == "v4", "actor")
        ensure(case["stored"] == initial and case["alternative"] == other, "matrix input")
        accepted, declines = [], 0
        for selection in itertools.product(*zip(initial, other)):
            differences = [n for n, value in enumerate(selection) if value != initial[n]]
            if (selection[:8] == tuple(initial[:8])
                    and selection[8:] == ("OWNED","PENDING")):
                accepted.append(sum(2 ** n for n in differences))
            else:
                declines += 1
        ensure(case["accepted"] == accepted and case["unchangedDeclines"] == declines
               and case["other"] == [], "matrix summary")
        ensure(case["singleChanges"] == dict.fromkeys(FIELDS,"declined_unchanged"), "single changes")
        ensure(case["cancellations"] == [
            dict(point=p,slotUnchanged=True,receipts=0) for p in ("before_receipt","before_commit")
        ], "cancellation")
        ensure(len(case["schedules"]) == 2, "missing order")
        for schedule, order in zip(case["schedules"],("previous-first","current-first")):
            ensure(schedule["order"] == order, "order")
            requests = ["current","previous"] if order=="current-first" else ["previous","current"]
            trace = []
            receipts = []
            for who in requests + ["repeat"]:
                if who=="current" and not receipts:
                    receipts.append([actor,"u",7,4,"v4"])
                    result = "COMMITTED"
                else:
                    result = "DECLINED"
                trace.append([who,result,3+len(receipts),len(receipts)])
            final = initial[:6] + [4,"v4","OWNED","COMMITTED"]
            ensure(schedule["steps"] == trace and schedule["after"] == [[final],receipts], "sequence")


if __name__ == "__main__":
    raw = (BASE / "publication.json").read_bytes()
    review(json.loads(raw,object_pairs_hook=unique))
    print("Checked matrix summaries, 4 sequences and 4 cancellations",hashlib.sha256(raw).hexdigest())

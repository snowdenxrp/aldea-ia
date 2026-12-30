"""Read-only verification. No Nexo imports or subprocesses."""
from pathlib import Path
import runpy

base = runpy.run_path(str(Path(__file__).with_name("verify.py")))
require, read, digest, expected = [base[k] for k in ("require", "read", "digest", "expected")]
doc = read("windows.json")
base["sources"](doc, "windows.mjs")
require(doc["readerSha256"] == digest((base["HERE"] / "first-use.mjs").read_bytes()), "reader")
require(doc["schema"] == "C11-WINDOWS/1" and doc["status"] == "OBSERVED", "report")
plan = [(m, s) for m in ("open", "late") for s in ("AB", "BA")]
require([(r["mode"], r["sendOrder"]) for r in doc["runs"]] == plan, "plan")
for r in doc["runs"]:
    require(r["status"] == "OBSERVED" and r["cleanup"] == "OK", "status")
    w = r["winner"]
    require(w in {"A","B"}, "winner")
    l = "B" if w == "A" else "A"
    seq = r["trace"]
    require(sorted(seq[:2]) == ["A:ready","B:ready"], "ready")
    require(sorted(seq[4:6]) == ["A:result","B:result"], "result")
    require(seq[6:] == ["writers-exited","R:read"], "order")
    require(set(r["pids"]) == set(r["exits"]) == {"A","B","R"}, "actors")
    require(len(set(r["pids"].values())) == 3 and r["pids"][w] == r["ownerPid"], "owner")
    require(r["pids"]["R"] == r["reader"]["pid"] and all(x == 0 for x in r["exits"].values()), "exit")
    buf, state = expected("distinct",w)
    if r["mode"] == "open":
        require(set(seq[2:4]) == {w+":before",l+":occupied"}, "overlap")
        require(r["atCollision"] == "ABSENT", "early")
    else:
        require(seq[2:4] == [w+":published",l+":occupied"] and w == r["sendOrder"][0], "late")
        require(r["atCollision"] == digest(buf), "during publication")
    win, lose = r["writers"][w], r["writers"][l]
    require(win["result"] == dict(status="committed",storeRevision=0,snapshot=state), "commit")
    require(lose["result"] == dict(status="conflict",code="NEXO_CONTINUITY_STORE_ALREADY_EXISTS"), "conflict")
    require(win["copies"] == win["acquired"] == lose["acquired"] == 1, "acquisition")
    require(lose["busy"] >= 1 and lose["copies"] == win["busy"] == 0, "contention")
    obs = r["reader"]
    require(obs["raw"].encode() == buf and obs["size"] == len(buf) and obs["sha256"] == digest(buf), "read")
    require(obs["names"] == ["continuity.json"] and buf != expected("distinct",l)[0], "identity")
    print(r["mode"],r["sendOrder"],w,digest(buf))
print("C11 additional receipt checks OK (4/4)")

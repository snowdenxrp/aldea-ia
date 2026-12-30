"""Offline cross-check of the recorded C11 observation. Never executes Nexo."""
import hashlib
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
PRODUCT = "80534d5dfbfe862b78db4727c225aa7bc789365d"
TREE = "82ec5dc03611911120c8302571442c05a570460d"


def require(condition, label):
    if not condition:
        raise ValueError(label)


def pairs(items):
    result = dict(items)
    require(len(result) == len(items), "duplicate key")
    return result


def read(name):
    return json.loads((HERE / name).read_bytes(), object_pairs_hook=pairs)


def digest(buf):
    return hashlib.sha256(buf).hexdigest()


def expected(kind, actor):
    missions = []
    if kind == "distinct":
        missions = [{"missionId": "sample-" + actor, "steps": [{"id": "s", "action": "noop"}]}]
    state = dict(schema="NEXO_OPERATIONAL_CONTINUITY", schemaVersion=1,
                 missions=missions, attempts=[], doNotRepeat=[], executions=[], effectJournal=[])
    obj = dict(schema="NEXO_CONTINUITY_STORE", schemaVersion=1, storeRevision=0, snapshot=state)
    return (json.dumps(obj, ensure_ascii=False, indent=2) + "\n").encode(), state


def sources(report, script):
    manifest = read("inputs.json")
    require(manifest["product"] == report["product"] == PRODUCT, "product")
    require(manifest["tree"] == report["tree"] == TREE, "tree")
    require(digest((HERE / script).read_bytes()) == report["scriptSha256"], "runner")
    require(digest((HERE / "inputs.json").read_bytes()) == report["inputsSha256"], "manifest")
    files = manifest["blobs"]
    require(len(files) == report["before"] == report["after"] == 16, "inputs")
    require(files["src/nexo/core/continuity-store-internal.mjs"] ==
            "440870f546b2ce8e4c497b348945ca3b71253872", "store")
    for name, blob in files.items():
        source = (ROOT / name).resolve()
        require(ROOT in source.parents, "path")
        buf = source.read_bytes()
        git = b"blob %d\x00" % len(buf) + buf
        require(hashlib.sha1(git).hexdigest() == blob, name)


def case(r, kind, first):
    second = "B" if first == "A" else "A"
    require((r["kind"], r["first"], r["second"]) == (kind, first, second), "case")
    require(r["status"] == "OBSERVED" and r["cleanup"] == "OK", "status")
    require(r["ownerMatchesFirst"] is True and r["absentAtCollision"] is True, "collision")
    seq = r["events"]
    require(sorted(seq[:2]) == ["A:at-lock", "B:at-lock"], "entered")
    require(seq[2:4] == [first + ":before-copy", second + ":occupied"], "overlap")
    require(sorted(seq[4:6]) == ["A:result", "B:result"], "results")
    require(seq[6:] == ["writers-exited", "R:read"], "read order")
    require(set(r["exits"]) == {"A", "B", "R"} and
            all(type(x) is int and x == 0 for x in r["exits"].values()), "exit")
    require(set(r["writers"]) == {"A", "B"}, "actors")
    win, lose, reader = r["writers"][first], r["writers"][second], r["read"]
    pids = {x["pid"] for x in (win, lose, reader)}
    require(len(pids) == 3 and all(type(x) is int and x > 0 for x in pids), "processes")
    raw, state = expected(kind, first)
    require(win["result"] == dict(status="committed", storeRevision=0, snapshot=state), "commit")
    require(lose["result"] == dict(status="conflict", code="NEXO_CONTINUITY_STORE_ALREADY_EXISTS"), "conflict")
    require(win["io"] == dict(mkdir=1, busy=0, acquired=1, copies=1, copied=1), "winner I/O")
    count = lose["io"]["busy"]
    require(type(count) is int and count >= 1 and
            lose["io"] == dict(mkdir=count+1, busy=count, acquired=1, copies=0, copied=0), "loser I/O")
    require(reader["names"] == ["continuity.json"], "residue")
    require(reader["raw"].encode() == raw and reader["size"] == len(raw), "bytes")
    require(reader["sha256"] == digest(raw), "hash")
    alternate = expected(kind, second)[0]
    require((raw == alternate) == (kind == "empty") and len(raw) == len(alternate), "contrast")
    return (kind, first, len(raw), digest(raw))


def verify(report):
    require(report["schema"] == "NEXO-C11-FIRST-USE/1" and report["status"] == "OBSERVED", "schema")
    require(report["scope"] == "LOCAL_SYNTHETIC" and len(report["runs"]) == 4, "scope")
    controls = report["controls"]
    require(controls["referenceAccepted"] is True and len(set(controls["rejected"])) == 12, "controls")
    sources(report, "first-use.mjs")
    plan = [("empty", "A"), ("empty", "B"), ("distinct", "A"), ("distinct", "B")]
    return [case(obs, *step) for obs, step in zip(report["runs"], plan)]


if __name__ == "__main__":
    for row in verify(read("receipt.json")):
        print(*row)
    print("C11 offline receipt checks OK (4/4)")

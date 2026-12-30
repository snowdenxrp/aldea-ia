"""Check the captured receipt without importing or running Nexo."""
from pathlib import Path
import hashlib, json
root = Path(__file__).resolve().parent
def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()
expected_hashes = {
 "probe.mjs": "80d7530efaac4673d6e92ea7416262bf1022abca2475851b0c4453498051f2d1",
 "inputs.json": "62793c71dbf568f8026924a8f9a9c6114437496b4da66121d0e86c18478f2010",
 "receipt.json": "8037f9a9cd6b0ef778274d76c889bac4a7ec2c66a4543a86f5eb2eb4fb491943",
 "stderr.txt": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
 "exit-code.txt": "4355a46b19d348dc2f57c046f8ef63d4538ebb936000f3c9ee954a27460dd865"
}
for name, h in expected_hashes.items():
    assert sha(root/name) == h, name
r=json.loads((root/"receipt.json").read_bytes())
assert r["rc5"] == "80534d5dfbfe862b78db4727c225aa7bc789365d"
assert r["runtime"]=="v24.24.0" and r["platform"]=="linux" and r["arch"]=="x64"
assert (root/"exit-code.txt").read_text()=="1\n"
assert (root/"stderr.txt").read_bytes()==b""
assert [c["id"] for c in r["cases"]]==[
 "confirmed-settlement-unsafe-handoff", "observation-commit-response-unknown"]
for c, want in zip(r["cases"], [True, "UNKNOWN"]):
    supplied=c["suppliedReceipt"]; actual=c["actual"]
    assert supplied["journalSettled"] is want if isinstance(want,bool) else supplied["journalSettled"]==want
    assert actual["reconciliation"]==supplied
    assert actual["journalSettled"] is False
    assert actual["status"]=="unknown" and actual["code"]==supplied["code"]
    assert actual["preparedCommitted"] is True and actual["lineageCommitted"]=="UNKNOWN"
    for k in ["dispatchAttempted","redispatchAuthorized","terminalOutcomeRecorded"]:
        assert actual[k] is False
    assert c["trace"]==["loadCurrent","reconcilePrepared"]
    assert (c["calls"]["loadCurrent"],c["calls"]["reconcilePrepared"])==(1,1)
    assert all(c["calls"][k]==0 for k in ["recordPrepared","recordExecutionLineage","recordOutcome","executePrepared"])
    req=c["reconcileRequest"]
    assert req["expectedRevision"]==5 and req["operation"]["idempotencyKey"]=="synthetic-c13-r1:step-1"
    assert req["operation"]["action"]=="chronicle_append"
    # These flags are harness observations, not independently repeated here.
    assert c["pathValid"] and c["unchangedFixture"] and c["noFurtherCalls"]
    assert c["interpretation"]=="CONTRACT_MISMATCH"
    mismatches=[f["key"] for f in c["fields"] if not f["match"]]
    assert mismatches==["journalSettled"]
m=json.loads((root/"inputs.json").read_bytes())
assert m["rc5"]==r["rc5"] and len(m["files"])==8
if (root/"rc5").exists():
    expected_paths={f["path"] for f in m["files"]}
    actual_paths={p.relative_to(root/"rc5").as_posix() for p in (root/"rc5").rglob("*") if p.is_file()}
    assert actual_paths==expected_paths
    for f in m["files"]:
        d=(root/"rc5"/f["path"]).read_bytes()
        assert len(d)==f["bytes"]
        assert hashlib.sha1(b"blob "+str(len(d)).encode()+b"\0"+d).hexdigest()==f["gitBlob"]
        assert hashlib.sha256(d).hexdigest()==f["sha256"]
    print("8/8 exact product blobs preserved")
print("Receipt verified: 2/2 mismatches; no new dispatch/outcome calls in recorded trace; exit 1")

// Run from the root of the verified RC1 source copy. Only temporary synthetic files.
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";
const fromRoot = p => import(pathToFileURL(path.resolve(p)).href);
const { createNexoChronicleStore: chronicle } = await fromRoot("src/nexo/core/chronicle-store.mjs");
const { createNexoContinuityStoreForTest: continuity } = await fromRoot("tests/nexo/support/continuity-test-support.mjs");
const { NEXO_CONTINUITY_SCHEMA, assertNexoContinuitySnapshot } = await fromRoot("src/nexo/core/continuity-snapshot.mjs");
const serialize = obj => Buffer.from(JSON.stringify(obj, null, 2) + "\n");
const empty = () => ({ schema: NEXO_CONTINUITY_SCHEMA, schemaVersion: 1, missions: [],
  attempts: [], doNotRepeat: [], executions: [], effectJournal: [] });
const wrap = (snapshot, storeRevision) => ({ schema: "NEXO_CONTINUITY_STORE", schemaVersion: 1, storeRevision, snapshot });
const journal = entries => ({ schema: "NEXO_CHRONICLE", schemaVersion: 1, storeRevision: entries.length, entries });
const limitC = "NEXO_CONTINUITY_STORE_RESOURCE_LIMIT_EXCEEDED";
const limitJ = "NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED";
const row = i => ({ operationKey: "sample-" + i, content: "x" });
function scratch(name, check) {
  test(name, async () => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), "rc1-d14-"));
    const filePath = path.join(dir, "fixture.json");
    try {
      await check(filePath);
      assert.deepEqual(await fs.readdir(dir), ["fixture.json"]);
    } finally { await fs.rm(dir, { recursive: true, force: true }); }
  });
}
async function verify(filePath, store, revision, expected) {
  assert.ok((await fs.readFile(filePath)).equals(expected), "canonical bytes differ");
  assert.equal((await store.loadCurrent()).storeRevision, revision);
}
const counts = { missions: 10000, attempts: 20000, doNotRepeat: 20000, executions: 10000, effectJournal: 20000 };
for (const [key, max] of Object.entries(counts)) {
  scratch("Continuity " + key + " " + max + " and +1", async filePath => {
    const store = continuity({filePath});
    assert.equal((await store.initialize(empty())).status, "committed");
    const item = i => key === "missions" ? {missionId: "sample-" + i, steps: [{ id: "s", action: "noop" }]} : {sampleIndex: i};
    const at = {...empty(), [key]: Array.from({length:max}, (_,i) => item(i))};
    const over = {...at, [key]: [...at[key], item(max)]};
    assertNexoContinuitySnapshot(over);
    assert.ok(serialize(wrap(over, 2)).length < 16777216);
    assert.equal((await store.commitIfCurrent(0, at)).status, "committed");
    const bytes = serialize(wrap(at, 1));
    await verify(filePath, store, 1, bytes);
    const result = await store.commitIfCurrent(1, over);
    assert.equal(result.status, "failed");
    assert.equal(result.code, limitC);
    await verify(filePath, store, 1, bytes);
  });
}
scratch("Continuity envelope 16777216 and 16777217 bytes", async filePath => {
  const store = continuity({filePath});
  assert.equal((await store.initialize(empty())).status, "committed");
  const at = {...empty(), doNotRepeat: [{payload:""}]};
  at.doNotRepeat[0].payload = "x".repeat(16777216 - serialize(wrap(at,1)).length);
  const bytes = serialize(wrap(at,1));
  assert.equal(bytes.length, 16777216);
  assert.equal((await store.commitIfCurrent(0,at)).status, "committed");
  await verify(filePath,store,1,bytes);
  const over = {...at, doNotRepeat:[{payload:at.doNotRepeat[0].payload + "y"}]};
  assertNexoContinuitySnapshot(over);
  assert.equal(serialize(wrap(over,2)).length, 16777217);
  const result = await store.commitIfCurrent(1,over);
  assert.equal(result.status, "failed");
  assert.equal(result.code, limitC);
  await verify(filePath,store,1,bytes);
});
scratch("Chronicle 10000 and 10001 entries", async filePath => {
  const entries = Array.from({length:9999}, (_, i) => row(i));
  await fs.writeFile(filePath, serialize(journal(entries)), {flag:"wx"});
  const store = chronicle({filePath});
  assert.equal((await store.append(row(9999))).status, "committed");
  const bytes = serialize(journal([...entries,row(9999)]));
  await verify(filePath,store,10000,bytes);
  assert.ok(serialize(journal([...entries,row(9999),row(10000)])).length < 33554432);
  const result = await store.append(row(10000));
  assert.equal(result.status,"blocked");
  assert.equal(result.code,limitJ);
  await verify(filePath,store,10000,bytes);
});
scratch("Chronicle document 33554432 and 33554433 bytes from same base", async filePath => {
  const entries = Array.from({length:127}, (_,i) => ({...row(i), content:"x".repeat(262144)}));
  const before = serialize(journal(entries));
  await fs.writeFile(filePath,before,{flag:"wx"});
  const store = chronicle({filePath});
  const last = {...row(127), content:""};
  const gap = 33554432 - serialize(journal([...entries,last])).length;
  assert.ok(gap > 0 && gap + 1 <= 262144);
  const over = {...last, content:"y".repeat(gap+1)};
  assert.equal(serialize(journal([...entries,over])).length,33554433);
  const result = await store.append(over);
  assert.equal(result.status,"blocked");
  assert.equal(result.code,limitJ);
  await verify(filePath,store,127,before);
  last.content = "y".repeat(gap);
  const expected = serialize(journal([...entries,last]));
  assert.equal(expected.length,33554432);
  assert.equal((await store.append(last)).status,"committed");
  await verify(filePath,store,128,expected);
});
for (const [label,make,max,code] of [["Continuity",continuity,16777216,limitC],["Chronicle",chronicle,33554432,limitJ]]) {
  scratch(label + " oversized input preserves every byte", async filePath => {
    const bytes = Buffer.alloc(max+1, 32);
    bytes.write("{}");
    await fs.writeFile(filePath,bytes,{flag:"wx"});
    await assert.rejects(make({filePath}).loadCurrent(), {code});
    assert.ok((await fs.readFile(filePath)).equals(bytes));
  });
}

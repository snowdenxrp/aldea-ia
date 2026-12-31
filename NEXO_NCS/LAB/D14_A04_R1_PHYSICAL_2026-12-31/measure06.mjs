import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';

const {createNexoContinuityStoreForTest} =
  await import(pathToFileURL(path.join(
    process.cwd(),
    'tests/nexo/support/continuity-test-support.mjs'
  )).href);

const root = process.argv[2];
const filePath = path.join(root, 'continuity.json');

const store = createNexoContinuityStoreForTest({
  filePath
});

async function measure(phase, revision) {
  const info = await fs.stat(filePath);

  console.log(JSON.stringify({
    phase,
    revision,
    logicalBytes: info.size,
    allocatedBytes: info.blocks * 512,
    memory: process.memoryUsage(),
    maxRssKiB: process.resourceUsage().maxRSS
  }));
}

const empty = {
  schema: 'NEXO_OPERATIONAL_CONTINUITY',
  schemaVersion: 1,
  missions: [],
  attempts: [],
  doNotRepeat: [],
  executions: [],
  effectJournal: []
};

const filesystem = await fs.statfs(root);

console.log(JSON.stringify({
  mission: 'D14-A04-RC5-CONTINUITY-UPDATE-06',
  date: new Date().toISOString(),
  node: process.version,
  filesystem: filesystem.type.toString(16),
  blockSize: filesystem.bsize,
  baseline: process.memoryUsage()
}));

const initial = await store.initialize(empty);
assert.equal(initial.status, 'committed');
assert.equal(initial.storeRevision, 0);

await measure('initial-reference', 0);

let revision = 0;
let candidate;

for (const count of [10, 100, 1000]) {
  candidate = {
    ...empty,
    doNotRepeat: Array.from(
      {length: count},
      (_, i) => ({
        action: 'synthetic_measurement',
        target: `lab-${i}`
      })
    )
  };

  const result = await store.commitIfCurrent(
    revision,
    candidate
  );

  assert.equal(result.status, 'committed');
  revision++;
  assert.equal(result.storeRevision, revision);

  await measure(`update-${count}`, revision);
}

const reopened = createNexoContinuityStoreForTest({
  filePath
});

const loaded = await reopened.loadCurrent();

assert.equal(loaded.status, 'loaded');
assert.equal(loaded.storeRevision, revision);
assert.deepEqual(loaded.snapshot, candidate);

await measure('final-readback', revision);
console.log('FUNCTIONAL_ASSERTIONS_COMPLETE');

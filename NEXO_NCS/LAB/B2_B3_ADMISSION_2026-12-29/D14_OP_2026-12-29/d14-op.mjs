// D14-OP: functional capacity check against a verified, isolated RC5 source copy.
// Run from the verified product copy, with a new empty TMPDIR and HOME.
// No real data, credentials, network, protected effect, or automatic retry.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

const self = fileURLToPath(import.meta.url);
const product = '80534d5dfbfe862b78db4727c225aa7bc789365d';
const schema = 'D14-OP/1';
const sha = b => createHash('sha256').update(b).digest('hex');
const encode = value => Buffer.from(JSON.stringify(value, null, 2) + '\n');
const missionId = 'd14-op-synthetic';
const stepId = 's1';
const content = 'D14 synthetic local Chronicle content';
const collections = ['missions', 'attempts', 'doNotRepeat', 'executions', 'effectJournal'];
const limit = 10_000;
const lockWaitMs = 30_000;
const importProduct = p => import(pathToFileURL(path.resolve(p)).href);

function fixture(missions, entries) {
  const snapshot = {
    schema: 'NEXO_OPERATIONAL_CONTINUITY', schemaVersion: 1,
    missions: Array.from({length: missions}, (_, i) => ({
      missionId: 'fixture-' + i, steps: [{id: 's', action: 'noop'}]
    })),
    attempts: [], doNotRepeat: [], executions: [], effectJournal: []
  };
  return {
    continuity: {schema: 'NEXO_CONTINUITY_STORE', schemaVersion: 1, storeRevision: 0, snapshot},
    chronicle: {
      schema: 'NEXO_CHRONICLE', schemaVersion: 1, storeRevision: entries,
      entries: Array.from({length: entries}, (_, i) => ({operationKey: 'fixture-' + i, content: 'synthetic'}))
    }
  };
}
// Reader uses only ordinary file reads and JSON parsing outside the tested process.
async function observe(dir) {
  const files = {};
  for (const name of ['continuity', 'chronicle']) {
    const data = await fs.readFile(path.join(dir, name + '.json'));
    const doc = JSON.parse(data);
    const counts = name === 'continuity'
      ? Object.fromEntries(collections.map(k => [k, doc.snapshot[k].length]))
      : {entries: doc.entries.length};
    const targetPresent = name === 'continuity'
      ? doc.snapshot.missions.some(m => m.missionId === missionId)
      : doc.entries.some(e => e.operationKey === missionId + ':' + stepId);
    files[name] = {data, record: {bytes: data.length, sha256: sha(data), revision: doc.storeRevision, counts, targetPresent}};
  }
  return {files, listing: (await fs.readdir(dir)).sort()};
}

const publicKeys = ['status','code','authorization','dispatchAttempted','redispatchAuthorized',
  'missionAdmissionCommitted','preparedCommitted','lineageCommitted','journalSettled',
  'terminalOutcomeRecorded','phase','writeStarted','storeRevision','lockRelease','lockAcquisitionCode'];

if (process.argv[2] === 'worker') {
  // Only the parent-created private scratch directory is accepted.
  const dir = process.env.D14_OP_FIXTURE;
  assert.ok(dir && path.isAbsolute(dir));
  assert.equal(path.dirname(dir), process.env.D14_OP_RECENT_ROOT);
  assert.equal(await fs.realpath(dir), dir);
  const paths = {
    continuityPath: path.join(dir, 'continuity.json'),
    chroniclePath: path.join(dir, 'chronicle.json')
  };
  const {NEXO_RESOURCE_LIMITS} = await importProduct('src/nexo/core/resource-limits.mjs');
  const {createNexoContinuityStore} = await importProduct('src/nexo/core/continuity-store.mjs');
  const {createNexoChronicleStore} = await importProduct('src/nexo/core/chronicle-store.mjs');
  const {runNexoChronicleAppend} = await importProduct('src/nexo/application/chronicle-append.mjs');
  assert.equal(NEXO_RESOURCE_LIMITS.chronicleEntries, limit);
  assert.equal(NEXO_RESOURCE_LIMITS.continuityCollections.missions, limit);
  // Verify both synthetic fixtures load via the real product before the operation.
  const c = await createNexoContinuityStore({filePath: paths.continuityPath, lockWaitMs}).loadCurrent();
  const j = await createNexoChronicleStore({filePath: paths.chroniclePath, lockWaitMs}).loadCurrent();
  const preflight = {
    continuity: {revision: c.storeRevision, missions: c.snapshot.missions.length},
    chronicle: {revision: j.storeRevision, entries: j.entries.length}
  };
  const result = await runNexoChronicleAppend({
    ...paths, missionId, stepId, content, initializeContinuity: false,
    initializeChronicle: false, lockWaitMs
  });
  const summary = Object.fromEntries(publicKeys.filter(k => Object.hasOwn(result,k)).map(k => [k,result[k]]));
  console.log(JSON.stringify({preflight, result: summary}));
} else {
  assert.equal(process.argv.length, 2, 'No input paths accepted');
  const tmp = await fs.realpath(os.tmpdir());
  assert.ok(process.env.TMPDIR && await fs.realpath(process.env.TMPDIR) === tmp);
  assert.deepEqual(await fs.readdir(tmp), [], 'Use a new empty TMPDIR');
  const root = await fs.mkdtemp(path.join(tmp, 'nexo-d14-op-'));
  const report = {schema, product, platform: process.platform, arch: process.arch, node: process.version,
    scope: 'LOCAL_SYNTHETIC_ONLY', lockWaitMs, cases:[], cleanup:'NOT_STARTED'};
  const plan = [
    {id:'J-AVAILABLE', missions:0, entries:limit-1, positive:true},
    {id:'J-FULL', missions:0, entries:limit, positive:false},
    {id:'C-AVAILABLE', missions:limit-1, entries:0, positive:true},
    {id:'C-FULL', missions:limit, entries:0, positive:false}
  ];
  try {
    for (const item of plan) {
      const dir = path.join(root, item.id);
      await fs.mkdir(dir, {mode:0o700});
      const input = fixture(item.missions, item.entries);
      await fs.writeFile(path.join(dir,'continuity.json'), encode(input.continuity), {flag:'wx', mode:0o600});
      await fs.writeFile(path.join(dir,'chronicle.json'), encode(input.chronicle), {flag:'wx', mode:0o600});
      const before = await observe(dir);
      const start = Date.now();
      const child = spawnSync(process.execPath, [self,'worker'], {
        cwd:process.cwd(), encoding:'utf8', timeout:90_000, maxBuffer:64*1024,
        env:{PATH:process.env.PATH, HOME:process.env.HOME, TMPDIR:tmp, LANG:'C.UTF-8',
          D14_OP_FIXTURE:dir, D14_OP_RECENT_ROOT:root}
      });
      const after = await observe(dir);
      let receipt = null;
      try { receipt = JSON.parse(child.stdout); } catch {}
      const preflightOk = receipt?.preflight?.continuity?.revision === 0 &&
        receipt?.preflight?.continuity?.missions === item.missions &&
        receipt?.preflight?.chronicle?.revision === item.entries &&
        receipt?.preflight?.chronicle?.entries === item.entries;
      const continuityUnchanged = before.files.continuity.data.equals(after.files.continuity.data);
      const chronicleUnchanged = before.files.chronicle.data.equals(after.files.chronicle.data);
      const noResidue = JSON.stringify(before.listing)===JSON.stringify(after.listing);
      const result = receipt?.result;
      // API dispatchAttempted is a reported value, not independent observation.
      const valid = child.status === 0 && !child.signal && !child.error && !child.stderr &&
        preflightOk && result?.authorization === 'NOT_EVALUATED' && result?.redispatchAuthorized === false && noResidue;
      const positiveOk = valid && result.status === 'completed' && result.dispatchAttempted === true &&
        after.files.chronicle.record.counts.entries === item.entries + 1 &&
        after.files.chronicle.record.revision === item.entries + 1 &&
        after.files.continuity.record.counts.missions === item.missions + 1 &&
        after.files.chronicle.record.targetPresent && after.files.continuity.record.targetPresent;
      const noMutationRejection = valid && result.status === 'blocked' && result.dispatchAttempted === false &&
        continuityUnchanged && chronicleUnchanged;
      report.cases.push({id:item.id, positive:item.positive, initial:{missions:item.missions,entries:item.entries},
        preflightOk, child:{exit:child.status, signal:child.signal, error:child.error?.code??null, stderrBytes:Buffer.byteLength(child.stderr??'')},
        elapsedMs:Date.now()-start, receipt,
        before:{continuity:before.files.continuity.record,chronicle:before.files.chronicle.record,listing:before.listing},
        after:{continuity:after.files.continuity.record,chronicle:after.files.chronicle.record,listing:after.listing},
        comparison:{continuityUnchanged,chronicleUnchanged,noResidue},
        verdict:!valid?'INVALID_OR_UNKNOWN':item.positive?(positiveOk?'CONTROL_OK':'CONTROL_FAILED'):
          (noMutationRejection?'REJECTED_NO_PERSISTENCE':'OBSERVED_CONTRACT_REVIEW_REQUIRED')});
      // An invalid matched control leaves its negative experiment uninterpretable.
      if(item.positive && !positiveOk) break;
      if (!valid) break;
    }
  } catch(e) {
    report.failure = {code:e?.code??'ERROR',name:e?.name??'Error'};
  } finally {
    // Preserve evidence in report; remove only this uniquely created scratch root.
    try { await fs.rm(root,{recursive:true,force:false}); report.cleanup='OK'; }
    catch(e) { report.cleanup=e?.code??'UNKNOWN'; }
  }
  report.complete = report.cases.length === plan.length && !report.failure && report.cleanup === 'OK';
  console.log(JSON.stringify(report,null,2));
}

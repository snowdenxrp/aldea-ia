// C11: independent processes, real files, synthetic data. Run only this lab entrypoint.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { constants } from 'node:fs';
import { fork } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import path from 'node:path';

const script = fileURLToPath(import.meta.url);
const checkout = fileURLToPath(new URL('../../../', import.meta.url));
const inputs = new URL('./inputs.json', import.meta.url);
const fileName = 'continuity.json';
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const envelope = snapshot => Buffer.from(JSON.stringify({
  schema: 'NEXO_CONTINUITY_STORE', schemaVersion: 1, storeRevision: 0, snapshot
}, null, 2) + '\n');
const snapshot = (kind, id) => ({
  schema: 'NEXO_OPERATIONAL_CONTINUITY', schemaVersion: 1,
  missions: kind === 'empty' ? [] : [{ missionId: 'sample-' + id, steps: [{ id: 's', action: 'noop' }] }],
  attempts: [], doNotRepeat: [], executions: [], effectJournal: []
});

async function checkInputs(manifest) {
  assert.equal(manifest.product, '80534d5dfbfe862b78db4727c225aa7bc789365d');
  assert.equal(manifest.tree, '82ec5dc03611911120c8302571442c05a570460d');
  assert.equal(Object.keys(manifest.blobs).length, 16);
  for (const [name, expected] of Object.entries(manifest.blobs)) {
    assert.match(name, /^(src\/nexo\/core\/[a-z-]+|tests\/nexo\/support\/continuity-test-support)\.mjs$/);
    const data = await fs.readFile(path.join(checkout, name));
    const actual = createHash('sha1').update('blob ' + data.length + '\0').update(data).digest('hex');
    assert.equal(actual, expected, 'unexpected input ' + name);
  }
}

// Only the parent creates a temporary working directory. No user-supplied store path.
function send(type, data = {}) {
  process.send({ type, pid: process.pid, ...data });
}
function barrier(event, expected) {
  return new Promise((resolve, reject) => {
    process.once('message', command => command === expected ? resolve() : reject(new Error('protocol')));
    send(event);
  });
}

async function writer(id, kind) {
  assert.ok(['A', 'B'].includes(id) && ['empty', 'distinct'].includes(kind));
  const { createNexoContinuityStoreForTest } =
    await import('../../../tests/nexo/support/continuity-test-support.mjs');
  const filePath = path.join(process.cwd(), fileName);
  const lockPath = filePath + '.lock';
  const io = { mkdir: 0, busy: 0, acquired: 0, copies: 0, copied: 0 };
  const observed = {
    ...fs,
    async mkdir(target, ...args) {
      assert.equal(target, lockPath);
      if (++io.mkdir === 1) await barrier('at-lock', 'enter');
      try {
        const result = await fs.mkdir(target, ...args);
        io.acquired++;
        return result;
      } catch (err) {
        if (err.code === 'EEXIST' && ++io.busy === 1) send('occupied');
        throw err;
      }
    },
    async copyFile(from, to, mode) {
      assert.equal(to, filePath);
      assert.equal(mode, constants.COPYFILE_EXCL);
      io.copies++;
      await barrier('before-copy', 'publish');
      const result = await fs.copyFile(from, to, mode);
      io.copied++;
      return result;
    }
  };
  const store = createNexoContinuityStoreForTest({ filePath, fsModule: observed });
  const result = await store.initializeExclusive(snapshot(kind, id));
  send('result', { result, io });
}

// No product import, writer receipt, schedule or expected value is passed to the reader.
async function reader() {
  const names = (await fs.readdir('.')).sort();
  const st = await fs.lstat(fileName);
  assert.ok(st.isFile() && st.size <= 4096);
  const bytes = await fs.readFile(fileName);
  send('read', { names, size: bytes.length, sha256: sha256(bytes), raw: bytes.toString('utf8') });
}

async function child(role, id, kind) {
  assert.ok(process.send && process.connected);
  assert.ok(path.basename(process.cwd()).startsWith('nexo-c11-'));
  try {
    if (role === 'writer') await writer(id, kind);
    else if (role === 'reader') await reader();
    else throw new Error('role');
  } finally {
    process.disconnect();
  }
}

function evaluate(r) {
  const { kind, first, second, writers, read } = r;
  const win = writers[first], other = writers[second];
  assert.ok(first !== second && ['A','B'].includes(first) && ['A','B'].includes(second));
  assert.equal(new Set([win.pid, other.pid, read.pid]).size, 3);
  assert.equal(r.ownerMatchesFirst, true);
  assert.equal(r.absentAtCollision, true);
  assert.deepEqual(r.events.slice(0, 2).sort(), ['A:at-lock','B:at-lock']);
  assert.deepEqual(r.events.slice(2, 4), [first + ':before-copy', second + ':occupied']);
  assert.deepEqual(r.events.slice(4, 6).sort(), ['A:result','B:result']);
  assert.deepEqual(r.events.slice(6), ['writers-exited','R:read']);
  assert.deepEqual(r.exits, {A: 0, B: 0, R: 0});
  const expected = snapshot(kind, first);
  assert.deepEqual(win.result, {status:'committed', storeRevision:0, snapshot:expected});
  assert.deepEqual(other.result, {status:'conflict', code:'NEXO_CONTINUITY_STORE_ALREADY_EXISTS'});
  assert.deepEqual(win.io, {mkdir:1, busy:0, acquired:1, copies:1, copied:1});
  assert.ok(other.io.busy >= 1);
  assert.deepEqual(other.io, {mkdir:other.io.busy+1, busy:other.io.busy, acquired:1, copies:0, copied:0});
  const bytes = envelope(expected);
  assert.deepEqual(read.names, [fileName]);
  assert.equal(read.size, bytes.length);
  assert.equal(read.sha256, sha256(bytes));
  assert.deepEqual(Buffer.from(read.raw), bytes);
  assert.equal(JSON.parse(read.raw).storeRevision, 0);
  if (kind === 'distinct') assert.notDeepEqual(bytes, envelope(snapshot(kind, second)));
}

async function scenario(r) {
  const directory = await fs.mkdtemp(path.join(tmpdir(), 'nexo-c11-'));
  const children = [];
  const failure = Promise.withResolvers();
  const timer = setTimeout(() => failure.reject(new Error('TIMEOUT')), 15000);
  let stopped = false;
  function start(id) {
    assert.ok(!stopped);
    const args = id === 'R' ? ['reader'] : ['writer', id, r.kind];
    const cp = fork(script, args, {
      cwd:directory, execArgv:[], env:{ HOME:directory, TMPDIR:directory, NODE_OPTIONS:'' },
      stdio:['ignore','ignore','pipe','ipc']
    });
    const sequence = id === 'R' ? ['read'] :
      ['at-lock', id === r.first ? 'before-copy' : 'occupied', 'result'];
    const signals = Object.fromEntries(sequence.map(name => [name, Promise.withResolvers()]));
    let index = 0, stderr = false;
    cp.stderr.on('data', () => { stderr = true; });
    cp.on('error', error => failure.reject(error));
    cp.on('message', msg => {
      r.events.push(id + ':' + msg.type);
      if (msg.pid !== cp.pid || msg.type !== sequence[index++]) {
        failure.reject(new Error('EVENT_ORDER'));
        return;
      }
      if (msg.type === 'result') r.writers[id] = msg;
      if (msg.type === 'read') r.read = msg;
      signals[msg.type].resolve();
    });
    const done = new Promise(resolve => cp.once('close', (code, signal) => {
      r.exits[id] = code;
      if (code !== 0 || signal || stderr || index !== sequence.length) {
        failure.reject(new Error('CHILD_' + id));
      }
      resolve();
    }));
    const item = {cp, done, wait: event => signals[event].promise,
      go: command => { assert.ok(!stopped && cp.connected); cp.send(command); }};
    children.push(item);
    return item;
  }
  async function coordinate() {
    assert.deepEqual(await fs.readdir(directory), []);
    const pair = { A:start('A'), B:start('B') };
    const leader = pair[r.first], follower = pair[r.second];
    await Promise.all([leader.wait('at-lock'), follower.wait('at-lock')]);
    assert.deepEqual(await fs.readdir(directory), []);
    leader.go('enter');
    await leader.wait('before-copy');
    follower.go('enter');
    await follower.wait('occupied');
    const target = path.join(directory, fileName);
    await assert.rejects(fs.lstat(target), {code:'ENOENT'});
    r.absentAtCollision = true;
    const owner = JSON.parse(await fs.readFile(path.join(target + '.lock','owner.json'),'utf8'));
    assert.equal(owner.pid, leader.cp.pid);
    r.ownerMatchesFirst = true;
    leader.go('publish');
    await Promise.all([leader.done, follower.done]);
    r.events.push('writers-exited');
    await start('R').done;
  }
  try {
    await Promise.race([coordinate(), failure.promise]);
    r.status = 'MISMATCH';
    evaluate(r);
    r.status = 'OBSERVED';
  } finally {
    stopped = true;
    clearTimeout(timer);
    for (const {cp} of children) {
      if (cp.exitCode === null && cp.signalCode === null) cp.kill('SIGKILL');
    }
    await Promise.all(children.map(item => item.done));
    await fs.rm(directory, {recursive:true, force:false});
    await assert.rejects(fs.lstat(directory), {code:'ENOENT'});
    r.cleanup = 'OK';
  }
}

// Pure controls. No child process or filesystem operation is started here.
function oracleChecks() {
  const bytes = envelope(snapshot('distinct','A'));
  const reference = {
    first:'A', second:'B', kind:'distinct', ownerMatchesFirst:true, absentAtCollision:true,
    events:['B:at-lock','A:at-lock','A:before-copy','B:occupied','A:result','B:result','writers-exited','R:read'],
    writers:{
      A:{pid:1, result:{status:'committed',storeRevision:0,snapshot:snapshot('distinct','A')},
         io:{mkdir:1,busy:0,acquired:1,copies:1,copied:1}},
      B:{pid:2, result:{status:'conflict',code:'NEXO_CONTINUITY_STORE_ALREADY_EXISTS'},
         io:{mkdir:2,busy:1,acquired:1,copies:0,copied:0}}
    },
    exits:{A:0,B:0,R:0},
    read:{pid:3, names:[fileName], size:bytes.length, sha256:sha256(bytes), raw:bytes.toString('utf8')}
  };
  evaluate(reference);
  const negative = {
    sameProcess:r => r.writers.B.pid = 1,
    noCollision:r => r.events.splice(3,1),
    wrongOwner:r => r.ownerMatchesFirst = false,
    earlyFile:r => r.absentAtCollision = false,
    twoCommits:r => r.writers.B.result = r.writers.A.result,
    wrongConflict:r => r.writers.B.result.code = 'UNKNOWN',
    loserCopied:r => r.writers.B.io.copied++,
    wrongRevision:r => r.writers.A.result.storeRevision++,
    loserBytes:r => {
      const alt = envelope(snapshot('distinct','B'));
      assert.equal(alt.length,bytes.length);
      r.read.raw = alt.toString('utf8');
      r.read.sha256 = sha256(alt);
    },
    changedByte:r => r.read.raw = r.read.raw.slice(0,-1) + ' ',
    residue:r => r.read.names.push('continuity.json.lock'),
    childFailed:r => r.exits.A = 1
  };
  for (const [name, change] of Object.entries(negative)) {
    const altered = structuredClone(reference);
    change(altered);
    assert.throws(() => evaluate(altered), {code:'ERR_ASSERTION'}, name);
  }
  return {referenceAccepted:true, rejected:Object.keys(negative)};
}

async function main() {
  const result = { schema:'NEXO-C11-FIRST-USE/1', status:'INVALID', scope:'LOCAL_SYNTHETIC',
    node:process.version, platform:process.platform, arch:process.arch, runs:[] };
  try {
    assert.equal(process.argv.length,2);
    const raw = await fs.readFile(inputs);
    const manifest = JSON.parse(raw);
    result.product = manifest.product;
    result.tree = manifest.tree;
    result.inputsSha256 = sha256(raw);
    result.scriptSha256 = sha256(await fs.readFile(script));
    await checkInputs(manifest);
    result.before = Object.keys(manifest.blobs).length;
    result.controls = oracleChecks();
    for (const kind of ['empty','distinct']) {
      for (const first of ['A','B']) {
        const r = {kind, first, second:first==='A'?'B':'A', events:[], writers:{}, exits:{},
          status:'UNKNOWN', cleanup:'PENDING'};
        result.runs.push(r);
        await scenario(r);
      }
    }
    await checkInputs(manifest);
    result.after = Object.keys(manifest.blobs).length;
    result.status = 'OBSERVED';
  } catch (err) {
    const last = result.runs.at(-1);
    result.status = last?.status === 'MISMATCH' ? 'MISMATCH' : last ? 'UNKNOWN' : 'INVALID';
    result.error = err.code ?? err.message;
    process.exitCode = 1;
  }
  console.log(JSON.stringify(result,null,2));
}

if (process.send) await child(...process.argv.slice(2));
else await main();

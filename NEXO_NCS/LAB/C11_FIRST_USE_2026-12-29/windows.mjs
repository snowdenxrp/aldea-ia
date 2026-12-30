// Additional C11 schedules. Keep the original runner and receipt immutable.
import fs from 'node:fs/promises';
import { constants } from 'node:fs';
import { fork } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, basename } from 'node:path';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';

const sha = b => createHash('sha256').update(b).digest('hex');
const name = 'continuity.json';
const fixture = id => ({
  schema:'NEXO_OPERATIONAL_CONTINUITY', schemaVersion:1,
  missions:[{missionId:'sample-'+id, steps:[{id:'s',action:'noop'}]}],
  attempts:[], doNotRepeat:[], executions:[], effectJournal:[]
});
const bytes = id => Buffer.from(JSON.stringify({
  schema:'NEXO_CONTINUITY_STORE',schemaVersion:1,storeRevision:0,snapshot:fixture(id)
}, null, 2)+'\n');

async function writer(id, mode) {
  assert.ok(basename(process.cwd()).startsWith('nexo-c11-'));
  const {createNexoContinuityStoreForTest} =
    await import('../../../tests/nexo/support/continuity-test-support.mjs');
  const filePath = join(process.cwd(), name);
  let attempts=0, busy=0, acquired=0, copies=0;
  function stop(event) {
    return new Promise(resolve => {
      process.once('message', resolve);
      process.send({event});
    });
  }
  const fsModule = {
    ...fs,
    async mkdir(p,...args) {
      assert.equal(p,filePath+'.lock');
      if (++attempts===1) await stop('ready');
      try {
        const value=await fs.mkdir(p,...args);
        acquired++;
        return value;
      } catch (err) {
        if (err.code==='EEXIST' && ++busy===1) await stop('occupied');
        throw err;
      }
    },
    async copyFile(a,b,flags) {
      assert.equal(b,filePath);
      assert.equal(flags,constants.COPYFILE_EXCL);
      if (mode==='open') await stop('before');
      const value=await fs.copyFile(a,b,flags);
      copies++;
      if (mode==='late') await stop('published');
      return value;
    }
  };
  const result=await createNexoContinuityStoreForTest({filePath,fsModule}).initializeExclusive(fixture(id));
  process.send({event:'result',result,attempts,busy,acquired,copies});
  process.disconnect();
}

async function run(row) {
  const dir=await fs.mkdtemp(join(tmpdir(),'nexo-c11-'));
  const all=[];
  const abort=Promise.withResolvers();
  const timer=setTimeout(()=>abort.reject(new Error('TIMEOUT')),15000);
  let ended=false;
  function spawn(id) {
    assert.ok(!ended);
    const reading=id==='R';
    const child=fork(reading?new URL('first-use.mjs',import.meta.url):new URL(import.meta.url),
      reading?['reader']:[id,row.mode],{cwd:dir,execArgv:[],env:{HOME:dir,TMPDIR:dir,NODE_OPTIONS:''},
        stdio:['ignore','ignore','pipe','ipc']});
    const events=reading?['read']:['ready','barrier','result'];
    const signals=events.map(()=>Promise.withResolvers());
    let index=0;
    child.on('message',msg=>{
      row.trace.push(id+':'+(msg.event??msg.type));
      const key=events[index];
      if (key===undefined || (key==='barrier'? !['before','published','occupied'].includes(msg.event)
            : key!==(msg.event??msg.type))) return abort.reject(new Error('PROTOCOL'));
      signals[index++].resolve(msg);
    });
    child.stderr.on('data',()=>abort.reject(new Error('STDERR')));
    child.on('error',err=>abort.reject(err));
    const done=new Promise(resolve=>child.once('close',(code,signal)=>{
      row.exits[id]=code;
      if (code!==0 || signal || index!==signals.length) abort.reject(new Error('CHILD'));
      resolve();
    }));
    const item={child,done,wait:n=>signals[n].promise,go:()=>{assert.ok(!ended);child.send('resume');}};
    all.push(item);
    row.pids[id]=child.pid;
    return item;
  }

  async function coordinate() {
    const ids=['A','B'];
    const pair={A:spawn('A'),B:spawn('B')};
    await Promise.all(ids.map(i=>pair[i].wait(0)));
    assert.deepEqual(await fs.readdir(dir),[]);
    const [start,next]=row.sendOrder;
    pair[start].go();
    if(row.mode==='late') assert.equal((await pair[start].wait(1)).event,'published');
    pair[next].go();
    const marks=await Promise.all(ids.map(i=>pair[i].wait(1).then(m=>m.event)));
    const expected=row.mode==='open'?'before':'published';
    assert.deepEqual([...marks].sort(),['occupied',expected].sort());
    const winner=ids[marks.indexOf(expected)], other=ids[marks.indexOf('occupied')];
    row.winner=winner;
    const file=join(dir,name);
    const owner=JSON.parse(await fs.readFile(join(file+'.lock','owner.json'),'utf8'));
    assert.equal(owner.pid,row.pids[winner]);
    row.ownerPid=owner.pid;
    const wanted=bytes(winner);
    if(row.mode==='open') {
      await assert.rejects(fs.lstat(file),{code:'ENOENT'});
      row.atCollision='ABSENT';
    } else {
      assert.equal(winner,start);
      const actual=await fs.readFile(file);
      assert.deepEqual(actual,wanted);
      row.atCollision=sha(actual);
    }
    // Preserve the real EEXIST. The contender resumes before the holder.
    pair[other].go();
    pair[winner].go();
    await Promise.all(ids.map(i=>pair[i].done));
    row.trace.push('writers-exited');
    row.writers={A:await pair.A.wait(2),B:await pair.B.wait(2)};
    const reader=spawn('R');
    await reader.done;
    const read=row.reader=await reader.wait(0);
    assert.equal(read.pid,row.pids.R);
    assert.equal(new Set(Object.values(row.pids)).size,3);
    assert.deepEqual(row.exits,{A:0,B:0,R:0});
    const w=row.writers[winner], l=row.writers[other];
    assert.deepEqual(w.result,{status:'committed',storeRevision:0,snapshot:fixture(winner)});
    assert.deepEqual(l.result,{status:'conflict',code:'NEXO_CONTINUITY_STORE_ALREADY_EXISTS'});
    assert.deepEqual([w.copies,l.copies,w.acquired,l.acquired,w.busy,w.attempts],[1,0,1,1,0,1]);
    assert.ok(l.busy>=1 && l.attempts===l.busy+1);
    assert.deepEqual(read.names,[name]);
    assert.deepEqual(Buffer.from(read.raw),wanted);
    assert.equal(read.sha256,sha(wanted));
    assert.notEqual(read.sha256,sha(bytes(other)));
    assert.equal(read.size,wanted.length);
    if(row.mode==='late') assert.equal(read.sha256,row.atCollision);
    row.status='OBSERVED';
  }
  try {
    await Promise.race([coordinate(),abort.promise]);
  } finally {
    ended=true;
    clearTimeout(timer);
    for(const {child} of all) if(child.exitCode===null && child.signalCode===null) child.kill('SIGKILL');
    await Promise.all(all.map(c=>c.done));
    await fs.rm(dir,{recursive:true,force:false});
    await assert.rejects(fs.lstat(dir),{code:'ENOENT'});
    row.cleanup='OK';
  }
}

async function main() {
  const local=key=>fs.readFile(new URL(key,import.meta.url));
  const manifest=await local('inputs.json');
  const {product,tree,blobs}=JSON.parse(manifest);
  async function verify() {
    assert.equal(product,'80534d5dfbfe862b78db4727c225aa7bc789365d');
    assert.equal(Object.keys(blobs).length,16);
    for(const [p,blob] of Object.entries(blobs)) {
      const buf=await local('../../../'+p);
      assert.equal(createHash('sha1').update('blob '+buf.length+'\0').update(buf).digest('hex'),blob);
    }
  }
  const report={schema:'C11-WINDOWS/1',product,tree,node:process.version,platform:process.platform,
    arch:process.arch,status:'UNKNOWN',runs:[],inputsSha256:sha(manifest),
    readerSha256:sha(await local('first-use.mjs')),scriptSha256:sha(await local('windows.mjs'))};
  try {
    assert.equal(report.inputsSha256,'d975bb8aad5b072bec82070d01ac2eeb2cfe3d2f86cd246b5b2a7bbb31f6b12a');
    assert.equal(report.readerSha256,'6f46f195e51240de1282dbdc1c51f2e7552688c1811d6c74cb971045e6c5eced');
    await verify();
    report.before=16;
    for(const mode of ['open','late']) for(const sendOrder of ['AB','BA']) {
      const row={mode,sendOrder,trace:[],exits:{},pids:{},status:'UNKNOWN'};
      report.runs.push(row);
      await run(row);
    }
    await verify();
    report.after=16;
    report.status='OBSERVED';
  } catch(err) {
    report.error=err.code??err.message;
    process.exitCode=1;
  }
  console.log(JSON.stringify(report,null,2));
}

if(process.send) await writer(...process.argv.slice(2));
else await main();

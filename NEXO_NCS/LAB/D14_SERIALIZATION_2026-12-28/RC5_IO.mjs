// RC5 lab only. From a clean RC5 checkout, run this external file with Node 24.
// Stores receive fresh synthetic paths. No real installation or network access.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';

const fromRoot = p => import(pathToFileURL(path.resolve(p)).href);
const { createNexoChronicleStore: chronicle } = await fromRoot('src/nexo/core/chronicle-store.mjs');
const { createNexoContinuityStoreForTest: continuity } = await fromRoot('tests/nexo/support/continuity-test-support.mjs');
const { NEXO_RESOURCE_LIMITS: limits } = await fromRoot('src/nexo/core/resource-limits.mjs');
assert.deepEqual([limits.chronicleEntries, limits.chronicleEntryBytes,
  limits.chronicleDocumentBytes, limits.continuityDocumentBytes], [10000,262144,33554432,16777216]);
const sum = b => createHash('sha256').update(b).digest('hex');
const bytes = doc => Buffer.from(JSON.stringify(doc, null, 2)+'\n');
const root = await fs.mkdtemp(path.join(os.tmpdir(), 'rc5-io-'));
const result = { scope:'LOCAL_SYNTHETIC_ONLY', node:process.version, platform:process.platform, reads:[], lastSlot:[] };
const over = 'NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED';

async function oversized(name, make, max, code, short) {
  const dir = await fs.mkdtemp(path.join(root,'file-'));
  const filePath = path.join(dir,'data.json');
  const marker = '{"lab":"rc5-bounded-input"}';
  const fixture = Buffer.alloc(max+131073, 32);
  fixture.write(marker);
  await fs.writeFile(filePath,fixture,{flag:'wx',mode:0o600});
  const facts = {name,max,size:fixture.length,shortReadLimit:short,reads:0,returned:0,
    largestRequest:0,closed:0,parsesOfFixture:0,wholeFileRequests:0};
  const io = {
    ...fs,
    async readFile(p,...args){
      if(p===filePath)facts.wholeFileRequests++;
      return fs.readFile(p,...args);
    },
    async open(p,...args){
      const handle = await fs.open(p,...args);
      if(p!==filePath)return handle;
      return {
        async read(buffer,off,len,pos) {
          facts.largestRequest = Math.max(facts.largestRequest,len);
          assert.ok(len>0 && len<=65536 && len<=max+1-facts.returned);
          const real = await handle.read(buffer,off,Math.min(len,short??len),pos);
          facts.returned += real.bytesRead;
          facts.reads++;
          return real;
        },
        async close(){await handle.close();facts.closed++;}
      };
    }
  };
  // Count only parses of our padded document, preserving the original parser.
  const parse = JSON.parse;
  try {
    JSON.parse = function(raw,...args){
      if(typeof raw==='string' && raw.startsWith(marker))facts.parsesOfFixture++;
      return parse(raw,...args);
    };
    await assert.rejects(make({filePath,fsModule:io}).loadCurrent(),{code});
  } finally { JSON.parse = parse; }
  assert.deepEqual([facts.returned,facts.closed,facts.parsesOfFixture,facts.wholeFileRequests],
                   [max+1,1,0,0]);
  assert.deepEqual(await fs.readdir(dir),['data.json']);
  assert.ok((await fs.readFile(filePath)).equals(fixture));
  result.reads.push({...facts,code,unread:fixture.length-facts.returned,unchanged:true});
}

async function lastSlot(first,second){
  const dir=await fs.mkdtemp(path.join(root,'count-'));
  const filePath=path.join(dir,'data.json'), lock=filePath+'.lock';
  const entries=Array.from({length:9999},(_,i)=>({operationKey:'seed:'+i,content:'s'}));
  const doc={schema:'NEXO_CHRONICLE',schemaVersion:1,storeRevision:9999,entries};
  const initial=bytes(doc);
  await fs.writeFile(filePath,initial,{flag:'wx',mode:0o600});
  const ready=Promise.withResolvers(), resume=Promise.withResolvers(), observed=Promise.withResolvers();
  let firstRenames=0, secondWrites=0, secondRenames=0, secondRevision;
  const firstIO={...fs,async rename(src,dst){
    assert.equal(dst,filePath);
    firstRenames++;
    ready.resolve();
    await resume.promise;
    return fs.rename(src,dst);
  }};
  const secondIO={...fs,
    async mkdir(p,...args){
      try{return await fs.mkdir(p,...args);}
      catch(e){if(p===lock&&e.code==='EEXIST')observed.resolve();throw e;}
    },
    async open(p,...args){
      if(p===filePath){
        const names=await fs.readdir(path.join(lock,'owner.json'));
        assert.equal(names.length,1);
        assert.match(names[0],/^v2-[1-9][0-9]*-[a-f0-9]{32}$/);
        secondRevision=JSON.parse(await fs.readFile(p,'utf8')).storeRevision;
      }
      return fs.open(p,...args);
    },
    async writeFile(...args){secondWrites++;return fs.writeFile(...args);},
    async rename(...args){secondRenames++;return fs.rename(...args);}
  };
  const run=(io,entry)=>chronicle({filePath,fsModule:io,lockWaitMs:5000}).append(entry);
  const early=()=>{throw new Error('append ended before the scheduled observation');};
  const pending=[run(firstIO,first)];
  let pair;
  try {
    await Promise.race([ready.promise,pending[0].then(early)]);
    pending.push(run(secondIO,second));
    await Promise.race([observed.promise,pending[1].then(early)]);
    assert.ok((await fs.readFile(filePath)).equals(initial));
  } finally {
    resume.resolve();
    pair=await Promise.allSettled(pending);
  }
  assert.ok(pair.every(x=>x.status==='fulfilled'));
  assert.equal(pair[0].value.status,'committed');
  assert.equal(pair[0].value.storeRevision,10000);
  assert.deepEqual(pair[1].value,{status:'blocked',code:over,storeRevision:10000});
  assert.deepEqual([firstRenames,secondWrites,secondRenames,secondRevision],[1,0,0,10000]);
  const after=await fs.readFile(filePath);
  assert.ok(after.equals(bytes({...doc,storeRevision:10000,entries:[...entries,first]})));
  assert.deepEqual(await fs.readdir(dir),['data.json']);
  result.lastSlot.push({first:first.operationKey,second:second.operationKey,initial:9999,
    contenderSawOccupiedLock:true,secondRevision,firstRenames,secondWrites,secondRenames,
    firstStatus:pair[0].value.status,secondStatus:pair[1].value.status,code:pair[1].value.code,
    canonicalSha256:sum(after),exactBytes:true});
}
try {
  for (const readSize of [null,8191]) {
    await oversized('Chronicle',chronicle,33554432,over,readSize);
    await oversized('Continuity',continuity,16777216,'NEXO_CONTINUITY_STORE_RESOURCE_LIMIT_EXCEEDED',readSize);
  }
  const a={operationKey:'append:a',content:'á'}, b={operationKey:'append:b',content:'β'};
  await lastSlot(a,b);
  await lastSlot(b,a);
  const dir=await fs.mkdtemp(path.join(root,'early-'));
  const filePath=path.join(dir,'data.json');
  const ioCalls=[];
  const io=new Proxy(fs,{get(target,k){
    const value=target[k];
    return typeof value!=='function'?value:(...args)=>{ioCalls.push(String(k));return value(...args);};
  }});
  const content='é'.repeat(131072)+'!';
  assert.equal(Buffer.byteLength(content),262145);
  const rejected=await chronicle({filePath,fsModule:io}).append({operationKey:'reject:early',content});
  assert.deepEqual(rejected,{status:'blocked',code:over});
  assert.deepEqual(ioCalls,[]);
  assert.deepEqual(await fs.readdir(dir),[]);
  result.entry={bytes:Buffer.byteLength(content),fsModuleCalls:ioCalls.length,...rejected};
} finally {
  await fs.rm(root,{recursive:true,force:false});
  await assert.rejects(fs.lstat(root),{code:'ENOENT'});
  result.cleanup='OK';
}
console.log(JSON.stringify(result,null,2));

// Linux-only compatibility check. No project writes. Two pinned input stores,
// plus three sources extracted as data from the verified directory lab kit.
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';

assert.equal(process.platform,'linux');
assert.equal(process.argv.length,4,'node interop.mjs RC4_STORE LINK_STORE');
const here=path.dirname(fileURLToPath(import.meta.url));
const kit=await fs.readFile(path.join(here,'r1-dir.mjs'));
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const blob=bytes=>createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
assert.equal(hash(kit),'ffd1af6675d1cf62e59df8302880f352ba056d0845e2c6243d7af4076f097814');
const payload=JSON.parse(kit.toString().split('\nconst payload = ')[1].split(';\nawait main();')[0]);
const source=name=>Buffer.from(payload['src/nexo/core/'+name+'.mjs'].content);
const stores={rc4:await fs.readFile(process.argv[2]),link:await fs.readFile(process.argv[3]),dir:source('chronicle-store')};
const blobs=Object.fromEntries(Object.entries(stores).map(([name,b])=>[name,blob(b)]));
assert.deepEqual(blobs,{rc4:'59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a',
  link:'9b0f3f3b2c043e61caafd81fe860b99724141dc4',dir:'38e08728d2ff8e14282b5d7f1c1d941281d5b883'});
const dependencies={'lock-deadline':'60f80eeb5f213fff539f5e4224a387898899d668',
  'resource-limits':'e0aff457211a8e533f0ec102080d202b49c197a9'};
const unknown='NEXO_CHRONICLE_LOCK_STATE_UNKNOWN';
const timeout='NEXO_CHRONICLE_LOCK_ACQUISITION_TIMEOUT';
const rows=[
  ['rc4','ready','dir',timeout],['link','ready','dir',timeout],
  ['link','staged','dir',unknown],['link','linked','dir',unknown],
  ['dir','slot','rc4',unknown],['dir','ready','rc4',unknown],
  ['dir','slot','link',unknown],['dir','ready','link',unknown]
];
const report={scope:'LINUX_LAB_ONLY',node:process.version,kit:hash(kit),blobs,dependencies,rows:[]};
const make={};
const root=await fs.mkdtemp(path.join(os.tmpdir(),'chronicle-interop-'));
async function snapshot(dir){
  const records=[];
  for (const name of (await fs.readdir(dir,{recursive:true})).sort()){
    const file=path.join(dir,name);
    const s=await fs.lstat(file,{bigint:true});
    assert.ok(s.isDirectory()||s.isFile());
    records.push({name,dev:s.dev,ino:s.ino,links:s.nlink,bytes:s.isFile()?await fs.readFile(file):null});
  }
  return records;
}
async function exercise([holder,point,other,expected]){
  const dir=await fs.mkdtemp(path.join(root,'case-'));
  const filePath=path.join(dir,'chronicle.json'),lock=filePath+'.lock',slot=path.join(lock,'owner.json');
  const one={operationKey:'a:1',content:'synthetic first'};
  const two={operationKey:'b:2',content:'synthetic second'};
  assert.equal((await make[holder]({filePath}).initialize()).status,'committed');
  const row={holder,point,other};
  let visits=0,probeError;
  async function probe(){
    visits++;
    const before=await snapshot(dir);
    assert.equal(JSON.parse(await fs.readFile(filePath,'utf8')).storeRevision,0);
    assert.deepEqual((await fs.readdir(dir)).sort(),['chronicle.json','chronicle.json.lock']);
    const entries=await fs.readdir(lock);
    if(point==='staged'||point==='linked'){
      const staged=entries.filter(x=>x.startsWith('.owner-')&&x.endsWith('.tmp'));
      assert.equal(staged.length,1);
      assert.equal(entries.length,point==='staged'?1:2);
      if(point==='linked')assert.equal((await fs.stat(slot)).ino,(await fs.stat(path.join(lock,staged[0]))).ino);
    }else{
      assert.deepEqual(entries,['owner.json']);
      if(holder==='dir'){
        const markers=await fs.readdir(slot);
        assert.equal(markers.length,point==='slot'?0:1);
        if(point==='ready')assert.match(markers[0],/^v2-[1-9][0-9]*-[0-9a-f]{32}$/);
      }else assert.equal(JSON.parse(await fs.readFile(slot,'utf8')).pid,process.pid);
    }
    // Both public methods see exactly the same paused writer.
    for(const method of ['initialize','append']){
      const reader=make[other]({filePath,lockWaitMs:200});
      const got=await Promise.allSettled([method==='initialize'?reader.initialize():reader.append(two)]);
      const [outcome]=got;
      if(expected===unknown && method==='append'){
        assert.equal(outcome.status,'rejected');
        assert.equal(outcome.reason?.code,unknown);
        row[method]='rejected:'+unknown;
      }else{
        assert.equal(outcome.status,'fulfilled');
        assert.deepEqual(outcome.value,{status:'blocked',code:expected,
          ...(expected===timeout?{phase:'lock_acquisition',writeStarted:false}:{})});
        row[method]='blocked:'+expected;
      }
      assert.deepEqual(await snapshot(dir),before);
    }
    row.activeSnapshotUnchanged=true;
  }
  // Observation failures propagate even when the store normalizes an IO failure.
  async function pause(at){
    if(point!==at)return;
    try{await probe();}catch(e){probeError=e;throw e;}
  }
  const io={...fs,
    async mkdir(name,...args){
      await fs.mkdir(name,...args);
      if(name===slot)await pause('slot');
    },
    async writeFile(name,...args){
      if(name===filePath+'.tmp')await pause('ready');
      await fs.writeFile(name,...args);
      if(path.dirname(name)===lock&&name!==slot)await pause('staged');
    },
    async link(from,to){
      await fs.link(from,to);
      if(to===slot)await pause('linked');
    }
  };
  const writer=make[holder]({filePath,fsModule:io,lockWaitMs:10000});
  const first=await Promise.allSettled([writer.append(one)]);
  if(probeError)throw probeError;
  assert.equal(visits,1);
  assert.equal(first[0].value?.status,'committed');
  assert.deepEqual(await fs.readdir(dir),['chronicle.json']);
  const beforeSwitch=await fs.readFile(filePath);
  const next=make[other]({filePath});
  assert.equal((await next.append(one)).status,'already_present');
  assert.deepEqual(await fs.readFile(filePath),beforeSwitch);
  assert.equal((await next.append(two)).status,'committed');
  const after=JSON.parse(await fs.readFile(filePath,'utf8'));
  assert.equal(after.storeRevision,2);
  assert.deepEqual(after.entries,[one,two]);
  for(const version of [holder,other]){
    assert.deepEqual(await make[version]({filePath}).loadCurrent(),{status:'loaded',storeRevision:2,entries:[one,two]});
  }
  assert.deepEqual(await fs.readdir(dir),['chronicle.json']);
  row.sequential={duplicate:'already_present',second:'committed',readBackBoth:2};
  report.rows.push(row);
}
try{
  report.fsMagic=(await fs.statfs(root,{bigint:true})).type.toString(16);
  for(const [name,id] of Object.entries(dependencies)){
    const bytes=source(name);
    assert.equal(blob(bytes),id);
    await fs.writeFile(path.join(root,name+'.mjs'),bytes,{flag:'wx',mode:0o600});
  }
  for(const [name,bytes] of Object.entries(stores)){
    const file=path.join(root,name+'.mjs');
    await fs.writeFile(file,bytes,{flag:'wx',mode:0o600});
    make[name]=(await import(pathToFileURL(file).href)).createNexoChronicleStore;
  }
  for(const row of rows)await exercise(row);
  assert.equal(report.rows.length,8);
}finally{
  await fs.rm(root,{recursive:true,force:false});
  await assert.rejects(fs.lstat(root),{code:'ENOENT'});
  report.cleanup='OK';
}
console.log(JSON.stringify(report,null,2));

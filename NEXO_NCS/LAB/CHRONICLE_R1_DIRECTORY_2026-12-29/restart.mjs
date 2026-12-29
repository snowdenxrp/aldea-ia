// Isolated Linux lab. A child exits at a specified boundary without unwinding.
// The parent checks raw bytes and retries a synthetic key using a fresh store.
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const digest = b => createHash('sha256').update(b).digest('hex');
const manifest = JSON.parse(await fs.readFile(path.join(here,'manifest.json'),'utf8'));
const kit = await fs.readFile(path.join(here,'r1-dir.mjs'),'utf8');
assert.equal(digest(kit),manifest.kit);
const payload = JSON.parse(kit.split('\nconst payload = ')[1].split(';\nawait main();')[0]);
const names = ['chronicle-store','lock-deadline','resource-limits'];
const boundaries = ['lock','slot','marker','rename','remove-marker','remove-slot','remove-lock'];
const entry = {operationKey:'restart:one',content:'synthetic'};
const result = {scope:'LAB_ONLY',node:process.version,kit:manifest.kit,results:[]};
const child = [
  "import fs from 'node:fs/promises';",
  "import path from 'node:path';",
  "const [moduleUrl,filePath,point,raw] = process.argv.slice(1);",
  "const {createNexoChronicleStore} = await import(moduleUrl);",
  "const lock=filePath+'.lock', slot=path.join(lock,'owner.json');",
  "function observe(name) { if(name===point)process.exit(73); }",
  "const io={...fs,",
  " async mkdir(p,...args){await fs.mkdir(p,...args);",
  "   if(p===lock)observe('lock');",
  "   if(p===slot)observe('slot');",
  "   if(path.dirname(p)===slot)observe('marker');},",
  " async rename(src,dst){await fs.rename(src,dst);if(dst===filePath)observe('rename');},",
  " async rmdir(p,...args){await fs.rmdir(p,...args);",
  "   if(path.dirname(p)===slot)observe('remove-marker');",
  "   if(p===slot)observe('remove-slot');if(p===lock)observe('remove-lock');}};",
  "await createNexoChronicleStore({filePath,fsModule:io}).append(JSON.parse(raw));",
  "process.exitCode=1;"
].join('\n');
const root = await fs.mkdtemp(path.join(os.tmpdir(),'nexo-restart-'));
try {
  result.fsMagic=(await fs.statfs(root,{bigint:true})).type.toString(16);
  for (const base of names) {
    const file=base+'.mjs', p='src/nexo/core/'+file, b=payload[p].content;
    assert.equal(digest(b),manifest.files[p].sha256);
    await fs.writeFile(path.join(root,file),b,{flag:'wx',mode:0o600});
  }
  const moduleUrl=pathToFileURL(path.join(root,'chronicle-store.mjs')).href;
  const {createNexoChronicleStore:make}=await import(moduleUrl);
  for(const [i,point] of boundaries.entries()){
    const dir=await fs.mkdtemp(path.join(root,'case-'));
    const filePath=path.join(dir,'data.json'),lock=filePath+'.lock',slot=path.join(lock,'owner.json');
    assert.equal((await make({filePath}).initialize()).status,'committed');
    const initial=await fs.readFile(filePath);
    const p=spawnSync(process.execPath,['--input-type=module','-e',child,moduleUrl,filePath,point,JSON.stringify(entry)],
      {cwd:dir,env:{HOME:dir,TMPDIR:dir},timeout:10000,encoding:'utf8',maxBuffer:65536});
    assert.equal(p.status,73,p.stderr);
    assert.equal(p.signal,null);
    const before=await fs.readFile(filePath);
    const doc=JSON.parse(before);
    assert.equal(doc.storeRevision,i<3?0:1);
    assert.deepEqual(doc.entries,i<3?[]:[entry]);
    if(i<3)assert.deepEqual(before,initial);
    const layout=async()=>{
      const snapshot=(await fs.readdir(dir,{recursive:true})).sort();
      assert.equal(snapshot.includes('data.json.tmp'),false);
      if(i===0||i===5)assert.deepEqual(await fs.readdir(lock),[]);
      if(i===1||i===4)assert.deepEqual(await fs.readdir(slot),[]);
      if(i===2||i===3){
        const names=await fs.readdir(slot);
        assert.equal(names.length,1);
        assert.match(names[0],/^v2-[1-9][0-9]{0,9}-[a-f0-9]{32}$/);
        assert.deepEqual(await fs.readdir(path.join(slot,names[0])),[]);
      }
      assert.equal(snapshot.length,[2,3,4,4,3,2,1][i]);
      return snapshot;
    };
    const entries=await layout();
    const next=await make({filePath,lockWaitMs:i<6?120:2000}).append(entry);
    if(i<6)assert.deepEqual(next,{status:'blocked',code:'NEXO_CHRONICLE_LOCK_ACQUISITION_TIMEOUT',
      phase:'lock_acquisition',writeStarted:false});
    else assert.equal(next.status,'already_present');
    assert.deepEqual(await fs.readFile(filePath),before);
    assert.deepEqual(await layout(),entries);
    result.results.push({point,childExit:p.status,revision:doc.storeRevision,retry:next.status,
      bytesUnchanged:true,pathsUnchanged:true});
  }
} finally {
  await fs.rm(root,{recursive:true,force:false});
  await assert.rejects(fs.access(root),{code:'ENOENT'});
  result.cleanup='OK';
}
console.log(JSON.stringify(result,null,2));

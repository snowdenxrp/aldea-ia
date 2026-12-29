// Linux only, using two fresh temporary directories and wholly synthetic entries.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import path from 'node:path';
import {createNexoChronicleStore as make} from './candidate/src/nexo/core/chronicle-store.mjs';
import {createNexoChronicleStore as prior} from './original/src/nexo/core/chronicle-store.mjs';
for (const parent of [process.cwd(), '/dev/shm']) {
  const root = await fs.mkdtemp(path.join(parent, 'nexo-dir-'));
  const filePath = path.join(root, 'data.json');
  const stat = await fs.statfs(root,{bigint:true});
  const tally = {fsMagic:stat.type.toString(16),pairs:0,distinct:0,same:0,committed:0,already_present:0,linkCalls:0};
  assert.equal(tally.fsMagic, parent==='/dev/shm'?'1021994':'ef53');
  try {
    // Existing bytes from the reference implementation. Never mix active locks.
    const legacy = prior({filePath});
    assert.equal((await legacy.initialize()).status,'committed');
    const entries = [{operationKey:'start:0',content:'initial'}];
    assert.equal((await legacy.append(entries[0])).status,'committed');
    const initial = await fs.readFile(filePath);
    const io = {...fs,link:async()=>{tally.linkCalls++;throw Object.assign(new Error(),{code:'EACCES'});}};
    const one = make({filePath,fsModule:io}), two = make({filePath,fsModule:io});
    assert.equal((await one.loadCurrent()).storeRevision,1);
    assert.deepEqual(await fs.readFile(filePath),initial);
    for(let i=0;i<128;i++){
      const a={operationKey:'a:'+i,content:'first '+i};
      const b=i%2?a:{operationKey:'b:'+i,content:'second '+i};
      const pair = await Promise.allSettled([one.append(a),two.append(b)]);
      assert.ok(pair.every(r=>r.status==='fulfilled'),JSON.stringify(pair));
      const actual=pair.map(r=>r.value.status).sort();
      assert.deepEqual(actual,i%2?['already_present','committed']:['committed','committed']);
      for(const x of actual)tally[x]++;
      entries.push(a);
      if(i%2)tally.same++;else{tally.distinct++;entries.push(b);}
      const bytes = JSON.parse(await fs.readFile(filePath,'utf8'));
      assert.deepEqual(new Map(bytes.entries.map(e=>[e.operationKey,e.content])),
        new Map(entries.map(e=>[e.operationKey,e.content])));
      assert.equal(bytes.storeRevision,entries.length);
      assert.equal(bytes.entries.length,entries.length);
      assert.deepEqual(await fs.readdir(root),['data.json']);
      tally.pairs++;
    }
    const reread = await legacy.loadCurrent();
    assert.equal(reread.storeRevision,193);
    assert.deepEqual(reread.entries,JSON.parse(await fs.readFile(filePath,'utf8')).entries);
    assert.equal(tally.linkCalls,0);
    tally.legacyReadBackRevision=reread.storeRevision;
  } finally {
    await fs.rm(root,{recursive:true,force:false});
    await assert.rejects(fs.lstat(root),{code:'ENOENT'});
    tally.cleanup='OK';
  }
  console.log(JSON.stringify(tally));
}

import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
const root = await fs.mkdtemp(path.join(os.tmpdir(), 'nexo-compare-'));
try {
  for (const tree of ['original','candidate']) {
    const {createNexoChronicleStore} = await import('./'+tree+'/src/nexo/core/chronicle-store.mjs');
    let calls = 0;
    const io = { ...fs, link: async () => {
      calls++;
      throw Object.assign(new Error('synthetic link denial'),{code:'EACCES',syscall:'link'});
    } };
    const filePath = path.join(root, tree+'.json');
    const result = await createNexoChronicleStore({filePath, fsModule:io}).initialize();
    const lock = await fs.lstat(filePath+'.lock').then(x=>x.isDirectory(),e=>{if(e.code==='ENOENT')return false;throw e;});
    const rev = await fs.readFile(filePath,'utf8').then(x=>JSON.parse(x).storeRevision,e=>{if(e.code==='ENOENT')return null;throw e;});
    const observed = {tree,calls,result,lock,rev};
    console.log(JSON.stringify(observed));
    if (tree==='original') assert.deepEqual(observed,{tree,calls:1,result:{status:'blocked',code:'NEXO_CHRONICLE_LOCK_STATE_UNKNOWN'},lock:true,rev:null});
    else assert.deepEqual(observed,{tree,calls:0,result:{status:'committed',storeRevision:0,entries:[]},lock:false,rev:0});
  }
} finally {await fs.rm(root,{recursive:true,force:false});}

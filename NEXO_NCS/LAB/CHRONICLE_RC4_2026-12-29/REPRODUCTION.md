# Procedimiento local de reproducción en RC4

Usar una copia desechable del árbol bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5 con Node 24.24.0. El código siguiente se ejecutó desde la raíz de una copia parcial con las fuentes originales. Las identidades de los archivos constan en [RECEIPT.json](RECEIPT.json). Guardar el bloque JavaScript como `observe.mjs` en la raíz de esa copia. Los datos se crean con mkdtemp y las rutas son sintéticas. Usar un TMPDIR dedicado porque se conservan los residuos de limpieza fallida. La prueba no requiere credenciales, acceso a red ni instalación de paquetes.

```sh
set -eu
run_dir=$(mktemp -d)
export TMPDIR="$run_dir"
for mode in pause published
do
  timeout 30s node observe.mjs "$mode" 10 > "$run_dir/$mode.jsonl"
done
timeout 120s node observe.mjs immediate 700 > "$run_dir/immediate-obs.jsonl" &
p1=$!
timeout 120s node observe.mjs drain 700 > "$run_dir/drain-obs.jsonl" &
p2=$!
timeout 120s node observe.mjs plain 700 > "$run_dir/plain-obs.jsonl" &
p3=$!
wait "$p1"
wait "$p2"
wait "$p3"
tail -n 1 "$run_dir"/*.jsonl
```

Los modos plain e immediate limpian al primer rechazo para observar el comportamiento del ensayo original. Plain utiliza directamente el sistema de archivos del store. Immediate y drain registran los tamaños de lectura y la publicación mediante la opción fsModule. Drain espera ambas operaciones incluso tras un rechazo. Las observaciones de tiempos son relativas a cada ronda.

Pause crea el archivo vacío con open y retrasa la escritura hasta que el contendiente termina. Published inicia la segunda operación tras finalizar la escritura del propietario. Ambos controles esperan la resolución del par. Estos controles fijan el orden para contrastar una hipótesis. No representan la frecuencia de fallos espontáneos.

Cada línea de detalle incluye una ronda excepcional o un control. La última línea contiene el resumen. El exit code del observador señala si completó la medición. Consultar rejected y cleanupFailures para conocer los resultados de los ensayos. El observador no es un sustituto del gate. Los eventos open y read usan un índice de apertura, result y reject usan un índice de operación. atError observa al capturar el error de limpieza y residue después de que ambas promesas terminen. Las instantáneas del directorio no son atómicas.

Los dos pilotos anteriores al observador se conservan únicamente como antecedentes en el recibo. El primero usó el prefijo de la prueba hasta antes del lector independiente con dos series secuenciales de 300. El segundo registró el resultado temporal de cada promesa y ejecutó cuatro procesos de 500 rondas, tres con limpieza inmediata y uno con espera. Ambos pilotos miraron el residuo tras completarse las promesas. No disponían de la captura inmediata atError.

## Observador de la serie principal y controles

```js
// Run from the root of an isolated RC4 checkout with Node 24.
// No changes to the product, existing tests or control decisions.
import fs from 'node:fs/promises';
import { readdirSync,readFileSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {performance} from 'node:perf_hooks';
import {createNexoChronicleStore} from './src/nexo/core/chronicle-store.mjs';
const [mode,raw] = process.argv.slice(2);
const rounds=Number(raw);
assert(['immediate','drain','pause','published','plain'].includes(mode));
assert(Number.isInteger(rounds)&&rounds>=1&&rounds<=1000);
const unknown='NEXO_CHRONICLE_LOCK_STATE_UNKNOWN';
const code=e=>e?.code??e?.name;
const record=e=>e?{code:code(e),lines:e.stack.split('\n').filter(l=>l.includes('chronicle-store.mjs:')).map(l=>l.split('/').at(-1))}:null;
const digest=b=>createHash('sha256').update(b).digest('hex');
function snapshot(dir){
  try{return readdirSync(dir).map(name=>{
    try{const b=readFileSync(path.join(dir,name));return {name,bytes:b.length,sha256:digest(b)}}
    catch(e){return {name,error:code(e)}}
  })}catch(e){return [{error:code(e)}]}
}
async function trial(i) {
  const root=await fs.mkdtemp(path.join(os.tmpdir(),'nexo-chronicle-'));
  const start=performance.now(),events=[];
  const mark=(...x)=>events.push([+(performance.now()-start).toFixed(3),...x]);
  const gate=Promise.withResolvers(), ready=Promise.withResolvers();
  const controlled=mode==='pause'||mode==='published';
  let active=false,pair=[],primary=null,cleanup=null,atError,settled,preCleanup,saved;
  let firstOwner=true,readId=0,ownerPath;
  const io={...fs,
    async writeFile(p,data,...opts){
      if(!active || p!==ownerPath) return fs.writeFile(p,data,...opts);
      mark('owner_write_begin');
      if(mode==='pause' && firstOwner){
        firstOwner=false;
        const h=await fs.open(p,'w');
        try{
          mark('empty_visible'); ready.resolve();
          await gate.promise;
          await h.writeFile(data,...opts);
        }finally{await h.close()}
      }else await fs.writeFile(p,data,...opts);
      mark('owner_write_end');ready.resolve();
    },
    async open(p,...opts){
      if(!active || p!==ownerPath)return fs.open(p,...opts);
      const id=++readId;
      let h;
      try{h=await fs.open(p,...opts)}catch(e){mark('open',id,code(e));throw e}
      return {
        async read(...args){const r=await h.read(...args);mark('read',id,r.bytesRead);return r},
        close:()=>h.close()
      };
    }
  };
  try {
    const filePath = path.join(root, "chronicle.json");
    ownerPath = filePath + ".lock/owner.json";
    const store = createNexoChronicleStore(mode==="plain"?{filePath}:{filePath,fsModule:io});
    assert.equal((await store.loadCurrent().catch(error => ({ code: error.code }))).code, "NEXO_CHRONICLE_NOT_FOUND");
    assert.equal((await store.append({ operationKey: "mission-1:step-1", content: "record" })).status, "blocked");
    const unavailableParentStore = createNexoChronicleStore({
      filePath: path.join(root, "missing-parent", "chronicle.json")
    });
    assert.deepEqual(
      await unavailableParentStore.append({ operationKey: "mission-missing-parent:step-1", content: "must not write" }),
      { status: "blocked", code: "NEXO_CHRONICLE_PARENT_PATH_UNAVAILABLE" },
      "append must normalize a missing parent before any Chronicle write"
    );
    const fileAsParent = path.join(root, "not-a-directory");
    await fs.writeFile(fileAsParent, "file blocks directory traversal", "utf8");
    const invalidParentStore = createNexoChronicleStore({ filePath: path.join(fileAsParent, "chronicle.json") });
    assert.deepEqual(
      await invalidParentStore.initialize(),
      { status: "blocked", code: "NEXO_CHRONICLE_PARENT_PATH_UNAVAILABLE" },
      "initialize must normalize ENOTDIR as an unavailable parent path"
    );
    assert.deepEqual(
      await invalidParentStore.append({ operationKey: "mission-invalid-parent:step-1", content: "must not write" }),
      { status: "blocked", code: "NEXO_CHRONICLE_PARENT_PATH_UNAVAILABLE" },
      "append must normalize ENOTDIR as an unavailable parent path"
    );
    assert.equal((await store.initialize()).status, "committed");
    assert.equal((await store.initialize()).status, "conflict");
  
    // Abandoned temporaries from a prior interrupted write/version are reconciled
    // under the existing lock before reusing the one stable temp path.
    await fs.writeFile(filePath + ".tmp-old-process-1", "abandoned", "utf8");
    await fs.writeFile(filePath + ".tmp", "abandoned stable temp", "utf8");
    active=true;
    const append=()=>store.append({operationKey:'mission-1:step-1',content:'record'});
    pair.push(append());
    if(controlled)await Promise.race([ready.promise,pair[0].then(()=>{throw Error('writer ended before owner')})]);
    pair.push(append());
    const aggregate=Promise.all(pair);
    pair.forEach((p,k)=>p.then(v=>mark('result',k,v.status,v.code??null,v.persistenceStatus??null),e=>mark('reject',k,code(e))));
    const writes=await aggregate;
    assert.equal(writes.filter(v=>v.status==='committed').length,1);
    assert.deepEqual((await fs.readdir(root)).filter(name=>name.startsWith('chronicle.json.tmp')),[]);
    assert.equal(writes.filter(v=>v.status==='already_present').length,1);
  }catch(e){primary=e;mark('primary',code(e))}
  finally{
    gate.resolve();
    if(!['plain','immediate'].includes(mode)){
      settled=await Promise.allSettled(pair);
      if(primary||controlled){
        preCleanup=snapshot(root);
        try{
          const doc=JSON.parse(await fs.readFile(path.join(root,'chronicle.json'),'utf8'));
          saved={revision:doc.storeRevision,count:doc.entries.length,key:doc.entries[0]?.operationKey};
        }catch(e){saved={error:code(e)}}
      }
    }
    mark('cleanup_begin');
    try{await fs.rm(root,{recursive:true,force:true});mark('cleanup_end')}
    catch(e){cleanup=e;mark('cleanup_error',code(e));atError=snapshot(root)}
  }
  settled??=await Promise.allSettled(pair);
  const states=settled.map(s=>s.status==='fulfilled'?s.value.status:code(s.reason));
  const residue=cleanup?snapshot(root):undefined;
  if(primary||cleanup||controlled)console.log(JSON.stringify({mode,i,primary:record(primary),cleanup:record(cleanup),states,events,atError,residue,preCleanup,saved}));
  if(controlled){
    assert.equal(cleanup,null);
    assert.equal(saved.revision,1);assert.equal(saved.count,1);assert.equal(saved.key,'mission-1:step-1');
    assert.equal(preCleanup.some(x=>x.name.endsWith('.lock')||x.name.endsWith('.tmp')),false);
    if(mode==='pause'){
      assert.equal(primary?.code,unknown);
      assert.deepEqual(states,['committed',unknown]);
      assert.deepEqual(events.filter(e=>e[1]==='read').slice(0,2).map(e=>e[3]),[0,0]);
    }else{
      assert.equal(primary,null);assert.deepEqual(states,['committed','already_present']);
    }
  }
  return [Number(!!primary),Number(!!cleanup)];
}
let rejected=0,cleanupFailures=0;
for(let i=1;i<=rounds;i++){const [p,c]=await trial(i);rejected+=p;cleanupFailures+=c}
console.log(JSON.stringify({mode,rounds,rejected,cleanupFailures}));
```

// D14-OP follow-up: ordinary synthetic concurrent requests and bounded lifecycle
// Run only from a verified source copy with private, empty TMPDIR. No retry loop.
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import {fork} from "node:child_process";
import {fileURLToPath, pathToFileURL} from "node:url";
import {createHash} from "node:crypto";
const self = fileURLToPath(import.meta.url);
const product = "fe515d7a4fddf26ed5465218a50c42958e81cab8";
const budget = 16 * 1024 * 1024;
const limit = 10000;
const encode = x => Buffer.from(JSON.stringify(x, null, 2) + "\n");
const hash = b => createHash("sha256").update(b).digest("hex");
const content = "D14 follow-up synthetic local record";
const keys = ["missions","attempts","doNotRepeat","executions","effectJournal"];
const imports = p => import(pathToFileURL(path.resolve(p)).href);
const paths = d => ({continuityPath:path.join(d,"continuity.json"),chroniclePath:path.join(d,"chronicle.json")});
const mission = id => ({missionId:id,status:"planned",objective:"chronicle_append",steps:[{id:"s1",action:"chronicle_append",target:{content},status:"planned",dependsOn:[]}]});
function fixture(entries,padding=null) {
 return {
  continuity: {schema:"NEXO_CONTINUITY_STORE",schemaVersion:1,storeRevision:0,snapshot:{
   schema:"NEXO_OPERATIONAL_CONTINUITY",schemaVersion:1,missions:[],attempts:[],doNotRepeat:padding===null?[]:[{payload:padding}],executions:[],effectJournal:[]}},
  chronicle:{schema:"NEXO_CHRONICLE",schemaVersion:1,storeRevision:entries,entries:Array.from({length:entries},(_,i)=>({operationKey:"fixture-"+i,content:"synthetic"}))}
 };
}
async function observe(dir,ids) {
 const out={};
 for(const name of ["continuity","chronicle"]) {
  const b=await fs.readFile(path.join(dir,name+".json"));const f=JSON.parse(b);
  out[name]={bytes:b.length,sha256:hash(b),revision:f.storeRevision,
    counts:name==="continuity"?Object.fromEntries(keys.map(k=>[k,f.snapshot[k].length])):{entries:f.entries.length}};
  out[name].targets=Object.fromEntries(ids.map(id=>[id,name==="continuity"?
    {mission:f.snapshot.missions.some(m=>m.missionId===id),journal:f.snapshot.effectJournal.filter(e=>e.missionId===id).map(e=>e.status),lineage:f.snapshot.executions.filter(e=>e.missionId===id).length,outcome:f.snapshot.attempts.filter(e=>e.missionId===id).map(e=>e.status)}
    :f.entries.filter(e=>e.operationKey===id+":s1").length]));
 }
 out.listing=(await fs.readdir(dir)).sort();
 return out;
}
async function worker() {
 const dir=process.env.FOLLOWUP_FIXTURE;
 assert.equal(path.dirname(dir),process.env.FOLLOWUP_ROOT);
 assert.equal(await fs.realpath(dir),dir);
 const {runNexoChronicleAppend}=await imports("src/nexo/application/chronicle-append.mjs");
 const {NEXO_RESOURCE_LIMITS}=await imports("src/nexo/core/resource-limits.mjs");
 assert.equal(NEXO_RESOURCE_LIMITS.chronicleEntries,limit);
 assert.equal(NEXO_RESOURCE_LIMITS.continuityDocumentBytes,budget);
 process.once("message",async ({id,mode})=>{
  try {
   let value;
   if(mode==="calibrate") {
    const {openNexoContinuityOwner}=await imports("src/nexo/core/continuity-service.mjs");
    const {owner,current}=await openNexoContinuityOwner({filePath:paths(dir).continuityPath,lockWaitMs:30000});
    const bytes=async()=>(await fs.stat(paths(dir).continuityPath)).size;
    const start=await bytes();
    const m=await owner.recordMission({expectedRevision:current.storeRevision,mission:mission(id)});
    const admitted=await bytes();
    assert.equal(m.status,"committed");
    const p=await owner.recordPrepared({expectedRevision:m.storeRevision,operation:{
     idempotencyKey:id+":s1",missionId:id,stepId:"s1",action:"chronicle_append",target:{content}}});
    assert.equal(p.status,"committed");
    value={start,admitted,prepared:await bytes(),m:m.status,p:p.status};
   } else {
    const result=await runNexoChronicleAppend({...paths(dir),missionId:id,stepId:"s1",content,initializeChronicle:false,initializeContinuity:false,lockWaitMs:30000});
    const fields=["status","code","authorization","dispatchAttempted","redispatchAuthorized","missionAdmissionCommitted","preparedCommitted","lineageCommitted","journalSettled","terminalOutcomeRecorded"];
    value=Object.fromEntries(fields.filter(k=>Object.hasOwn(result,k)).map(k=>[k,result[k]]));
   }
   process.send({kind:"result",value},()=>process.disconnect());
  } catch(e) { process.send({kind:"error",code:e?.code??e?.name??"ERROR"},()=>process.disconnect()); }
 });
 process.send({kind:"ready"});
}
async function main(){
 const tmp=await fs.realpath(os.tmpdir());assert.equal(tmp,await fs.realpath(process.env.TMPDIR));assert.deepEqual(await fs.readdir(tmp),[]);
 const root=await fs.mkdtemp(path.join(tmp,"d14-followup-"));
 const report={product,node:process.version,platform:process.platform,scope:"LOCAL_SYNTHETIC_ONLY",budget,limit,lockWaitMs:30000,barrier:"workers ready before a common start; internal scheduling is unforced",cases:[],cleanup:"NOT_STARTED"};
 async function seed(name,entries,padding=null) {
  const dir=path.join(root,name);await fs.mkdir(dir,{mode:0o700});const x=fixture(entries,padding);
  for(const [k,v] of Object.entries(x)) await fs.writeFile(path.join(dir,k+".json"),encode(v),{flag:"wx",mode:0o600});
  return dir;
 }
 async function group(dir,ids,mode="run") {
  const workers=ids.map(id=>{
   const ch=fork(self,["worker"],{cwd:process.cwd(),execArgv:[],silent:true,env:{PATH:process.env.PATH,HOME:process.env.HOME,TMPDIR:tmp,LANG:"C.UTF-8",FOLLOWUP_FIXTURE:dir,FOLLOWUP_ROOT:root}});
   let value,ready=false,stderrBytes=0,stdoutBytes=0;
   ch.stderr.on("data",b=>stderrBytes+=b.length);ch.stdout.on("data",b=>stdoutBytes+=b.length);
   let markReady;
   const started=new Promise(r=>markReady=r);
   const finished=new Promise(resolve=>{
     const timer=setTimeout(()=>ch.kill(),100000);
     ch.on("message",m=>{if(m.kind==="ready"){ready=true;markReady(true)}else value=m});
     ch.once("error",()=>markReady(false));
     ch.once("close",(exit,signal)=>{clearTimeout(timer);if(!ready)markReady(false);resolve({id,exit,signal,stderrBytes,stdoutBytes,value})});
   });
   return {id,ch,started,finished};
  });
  const ready=await Promise.all(workers.map(w=>w.started));
  if(ready.every(Boolean)) for(const w of workers)w.ch.send({id:w.id,mode});
  else for(const w of workers)w.ch.kill();
  return await Promise.all(workers.map(w=>w.finished));
 }
 const valid=x=>x.exit===0&&!x.signal&&!x.stderrBytes&&!x.stdoutBytes&&x.value?.kind==="result";
 try{
  for(const [name,entries] of [["two-slots",limit-2],["last-slot",limit-1]]){
   const dir=await seed(name,entries);
   const ids=["ordinary-a","ordinary-b"];
   const before=await observe(dir,ids);
   const receipts=await group(dir,ids);
   const after=await observe(dir,ids);
   report.cases.push({name,before,receipts,after,valid:receipts.every(valid)});
  }
  // Calibrate actual admission and PREPARED byte growth on an empty synthetic
  // store. No dispatch takes place in calibration. Use the measured sizes to
  // choose two ordinary storage budgets, keeping the payload and identity equal.
  const id="partial";
  const cal=await seed("calibration",0,"");
  const cr=(await group(cal,[id],"calibrate"))[0];
  report.calibration={receipt:cr,after:await observe(cal,[id])};
  assert.ok(valid(cr),"calibration must succeed");
  const m=cr.value.value;
  const growthAdmission=m.admitted-m.start;
  const growthPrepared=m.prepared-m.admitted;
  assert.ok(growthAdmission>0&&growthPrepared>0);
  for(const [name,slack] of [["admission-fits",growthAdmission+1],["prepared-fits",growthAdmission+growthPrepared+1]]){
   const padding="x".repeat(budget-m.start-slack);
   const dir=await seed(name,0,padding);
   const before=await observe(dir,[id]);
   assert.equal(before.continuity.bytes,budget-slack);
   const receipts=await group(dir,[id]);
   const after=await observe(dir,[id]);
   // One explicit repeat of the same identity to evaluate recovery semantics.
   // Do not resubmit automatically or change capacity/history.
   let recovery=null;
   if(receipts.every(valid)&&after.continuity.targets[id].mission){
    const replay=await group(dir,[id]);const postReplay=await observe(dir,[id]);
    recovery={receipts:replay,after:postReplay,valid:replay.every(valid)};
   }
   report.cases.push({name,slack,before,receipts,after,recovery,valid:receipts.every(valid)});
  }
 }catch(e){report.failure={code:e?.code??e?.name??"ERROR",message:e?.message?.slice(0,240)}}
 finally{try{await fs.rm(root,{recursive:true,force:false});report.cleanup="OK"}catch(e){report.cleanup=e?.code??"UNKNOWN"}}
 report.complete=report.cases.length===4&&!report.failure&&report.cleanup==="OK";
 console.log(JSON.stringify(report,null,2));
}
if(process.argv[2]==="worker")await worker();else{assert.equal(process.argv.length,2);await main()}

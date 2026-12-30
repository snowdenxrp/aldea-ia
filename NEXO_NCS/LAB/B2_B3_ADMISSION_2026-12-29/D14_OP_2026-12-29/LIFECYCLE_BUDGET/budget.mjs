// Synthetic, non-production lifecycle sizing. Run from verified candidate copy.
// Requires an empty private TMPDIR. No external network or protected effects.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const product='fe515d7a4fddf26ed5465218a50c42958e81cab8';
const imp=p=>import(pathToFileURL(path.resolve(p)).href);
const {runNexoChronicleAppend}=await imp('src/nexo/application/chronicle-append.mjs');
const {NEXO_RESOURCE_LIMITS:L,serializedUtf8Bytes}=await imp('src/nexo/core/resource-limits.mjs');
const {assertNexoMissionAdmission}=await imp('src/nexo/core/mission-admission-contract.mjs');
const MAX=Number.MAX_SAFE_INTEGER, T='+275760-09-13T00:00:00.000Z';
const keys=['missions','attempts','doNotRepeat','executions','effectJournal'];
const action='chronicle_append', source='nexo-chronicle-store';
const enc=x=>Buffer.from(JSON.stringify(x,null,2)+'\n','utf8');
const size=x=>enc(x).length;
const esc=x=>Buffer.byteLength(JSON.stringify(x),'utf8')-2;
const cDoc=rev=>({schema:'NEXO_CONTINUITY_STORE',schemaVersion:1,storeRevision:rev,snapshot:{schema:'NEXO_OPERATIONAL_CONTINUITY',schemaVersion:1,...Object.fromEntries(keys.map(k=>[k,[]]))}});
const jDoc=rev=>({schema:'NEXO_CHRONICLE',schemaVersion:1,storeRevision:rev,entries:[]});
function records(m,s,x){
 const k=m+':'+s,target={content:x};
 const mission={missionId:m,version:4,status:'planned',objective:action,parentMissionId:null,replanReason:null,uncertainty:null,evidenceCount:null,observedAgentCount:null,admission:null,steps:[{id:s,action,target,status:'planned',dependsOn:[]}],at:T};
 const prepared={idempotencyKey:k,missionId:m,stepId:s,action,target,status:'prepared',at:T};
 const settled={...prepared,status:'settled_observed',settlement:{status:'applied',observedRevision:MAX,source,evidence:{kind:'persisted-chronicle-entry',operationKey:k,content:x},observedAt:T}};
 const absent={...prepared,status:'reconciled_observed',reconciliation:{status:'not_applied',observedRevision:MAX,source,evidence:{kind:'chronicle-operation-absence',operationKey:k,observedRevision:MAX,matchCount:0},observedAt:T}};
 const details={storeStatus:'already_present',storeRevision:MAX};
 const execution={idempotencyKey:k,missionId:m,stepId:s,action,target,result:{status:'completed',verified:true,action,target,evidence:{verified:true,kind:'effect-postcondition',action,target,beforeVersion:null,afterVersion:null,details},effectResult:{status:'completed',verified:false,details}},at:T};
 const outcome={missionId:m,stepId:s,action,target,status:'completed',evidence:{verified:true,kind:'nexo-chronicle-persisted-invariant',source,observedRevision:MAX},parentMissionId:null,replanReason:null,at:T};
 return {mission,prepared,settled,absent,execution,outcome,entry:{operationKey:k,content:x}};
}
function contribution(key,record){
 const d=cDoc(MAX), base=size(d);d.snapshot[key].push(record);
 return size(d)-base; // Singleton collection insertion: conservative for nonempty lists.
}
function budget(m,s,x){
 const r=records(m,s,x);
 const a=contribution('missions',r.mission);
 const p=contribution('effectJournal',r.prepared);
 const t=contribution('effectJournal',r.settled);
 const n=contribution('effectJournal',r.absent);
 const e=contribution('executions',r.execution);
 const o=contribution('attempts',r.outcome);
 const j=jDoc(MAX), j0=size(j);j.entries.push(r.entry);
 return {mission:a,prepared:p,settled:t,notApplied:n,execution:e,outcome:o,
  cSuccess:a+t+e+o,cKnownObservationEnvelope:a+Math.max(t,n)+e+o,
  jEntry:size(j)-j0,
  afterPreparedSuccess:t-p+e+o,
  afterPreparedKnownObservationEnvelope:Math.max(t,n)-p+e+o};
}
const b0=budget('','','');
const deltaProbe=budget('m','s','x');
assert.equal(deltaProbe.cSuccess-b0.cSuccess,21);
assert.equal(deltaProbe.jEntry-b0.jEntry,3);
function verifyFormula(m,s,x,b){
 const z=esc(m)+esc(s)+esc(x);
 assert.equal(b.cSuccess,b0.cSuccess+7*z);
 assert.equal(b.jEntry,b0.jEntry+z);
}
function verifyShape(actual,record,key,rev){
 const v=structuredClone(actual);
 const stamp=t=>{assert.equal(new Date(t).toISOString(),t);assert.ok(t.length<=T.length);return T;};
 v.at=stamp(v.at);
 if(key==='effectJournal'){
  v.settlement.observedAt=stamp(v.settlement.observedAt);
  assert.equal(v.settlement.observedRevision,rev);v.settlement.observedRevision=MAX;
 }
 if(key==='executions'){
  for(const detail of [v.result.evidence.details,v.result.effectResult.details]){
   assert.equal(detail.storeRevision,rev); detail.storeRevision=MAX;
   assert.equal(detail.storeStatus,'committed');detail.storeStatus='already_present';
  }
 }
 if(key==='attempts'){assert.equal(v.evidence.observedRevision,rev);v.evidence.observedRevision=MAX;}
 assert.deepEqual(v,record);
}
const tmp=await fs.realpath(os.tmpdir());
assert.equal(tmp,await fs.realpath(process.env.TMPDIR));assert.deepEqual(await fs.readdir(tmp),[]);
const root=await fs.mkdtemp(path.join(tmp,'d14-sizing-'));
const cp=path.join(root,'continuity.json'),jp=path.join(root,'chronicle.json');
const samples=[
 ['plain','m-plain','s','D14 follow-up synthetic local record'],
 ['unicode','m-ñ-🧪','s-Ω','México, 漢字, 🧪'],
 ['escaping','m-"quoted"','s-\\','line 1\nline 2\t"quoted" \\ end'],
 ['long-identities','m-'+'é'.repeat(2048),'s-'+'"'.repeat(2048),'synthetic'],
 ['max-content','m-max','s-max','\u0001'.repeat(L.chronicleEntryBytes-1)+'x']
];
const report={product,node:process.version,platform:process.platform,arch:process.arch,scope:'ORDINARY_SYNTHETIC_SUCCESS_SIZE_ONLY',template:{maxRevision:MAX,maxTimestamp:T,constants:b0,coefficients:{continuitySuccess:{missionId:7,stepId:7,content:7},chronicle:{missionId:1,stepId:1,content:1}},singletonPolicy:'first insertion overhead; conservative for later insertions',globalRevisionWidthGrowth:15},cases:[],cleanup:'NOT_STARTED'};
try{
 // Independent synthetic seed, near maximum revision; five operations * five C mutations.
 await fs.writeFile(cp,enc(cDoc(MAX-5*samples.length)),{flag:'wx',mode:0o600});
 await fs.writeFile(jp,enc(jDoc(MAX-samples.length)),{flag:'wx',mode:0o600});
 for(const [name,m,s,x] of samples){
  const beforeC=await fs.readFile(cp),beforeJ=await fs.readFile(jp);
  const oldC=JSON.parse(beforeC),oldJ=JSON.parse(beforeJ);
  const b=budget(m,s,x);verifyFormula(m,s,x,b);
  const result=await runNexoChronicleAppend({continuityPath:cp,chroniclePath:jp,missionId:m,stepId:s,content:x,initializeContinuity:false,initializeChronicle:false,lockWaitMs:30000});
  assert.equal(result.status,'completed');
  assert.equal(result.authorization,'NOT_EVALUATED');assert.equal(result.redispatchAuthorized,false);
  const afterC=await fs.readFile(cp),afterJ=await fs.readFile(jp);
  const C=JSON.parse(afterC),J=JSON.parse(afterJ);
  assert.equal(C.storeRevision,oldC.storeRevision+5);
  assert.equal(J.storeRevision,oldJ.storeRevision+1);
  assert.equal(afterC.length,size(C));assert.equal(afterJ.length,size(J));
  assert.equal(afterC.length,serializedUtf8Bytes(C));assert.equal(afterJ.length,serializedUtf8Bytes(J));
  const r=records(m,s,x);
  for(const [key,record] of [['missions',r.mission],['effectJournal',r.settled],['executions',r.execution],['attempts',r.outcome]]){
   assert.equal(C.snapshot[key].length,oldC.snapshot[key].length+1);
   assert.deepEqual(C.snapshot[key].slice(0,-1),oldC.snapshot[key]);
   verifyShape(C.snapshot[key].at(-1),record,key,J.storeRevision);
  }
  assert.deepEqual(C.snapshot.doNotRepeat,oldC.snapshot.doNotRepeat);
  assert.deepEqual(J.entries.slice(0,-1),oldJ.entries);assert.deepEqual(J.entries.at(-1),r.entry);
  const dc=afterC.length-beforeC.length,dj=afterJ.length-beforeJ.length;
  assert.ok(dc<=b.cSuccess);assert.ok(dj<=b.jEntry);
  report.cases.push({name,inputRaw:[m,s,x].map(t=>Buffer.byteLength(t)),inputEscaped:[m,s,x].map(esc),budget:b,
    continuity:{before:beforeC.length,after:afterC.length,growth:dc,margin:b.cSuccess-dc,revision:C.storeRevision},
    chronicle:{before:beforeJ.length,after:afterJ.length,growth:dj,margin:b.jEntry-dj,revision:J.storeRevision},
    shapeMatched:true,receipt:{status:result.status,authorization:result.authorization,redispatchAuthorized:result.redispatchAuthorized}});
 }
 assert.deepEqual((await fs.readdir(root)).sort(),['chronicle.json','continuity.json']);
 // No writing or dispatch for the full per-string upper-envelope projection.
 const m='\u0001'.repeat(L.chronicleEntryBytes),s=m,x=m;
 assertNexoMissionAdmission({missionId:m,status:'planned',objective:action,steps:[{id:s,action,target:{content:x},status:'planned',dependsOn:[]}]});
 const b=budget(m,s,x);verifyFormula(m,s,x,b);
 report.fullInputEnvelope={missionAdmissionInputShapeAccepted:true,productOperationExecuted:false,bytesPerString:Buffer.byteLength(x),escapedPerString:esc(x),cSuccess:b.cSuccess,jEntry:b.jEntry,cLimit:L.continuityDocumentBytes,jLimit:L.chronicleDocumentBytes,emptyCWithBound:size(cDoc(MAX))+b.cSuccess,emptyJWithBound:size(jDoc(MAX))+b.jEntry};
} finally {
 await fs.rm(root,{recursive:true,force:false});
 assert.deepEqual(await fs.readdir(tmp),[]);
 report.cleanup='OK';
}
console.log(JSON.stringify(report,null,2));

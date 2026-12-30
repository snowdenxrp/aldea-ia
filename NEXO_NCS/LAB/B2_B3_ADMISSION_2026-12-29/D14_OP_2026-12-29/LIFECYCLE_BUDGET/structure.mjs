// Independent sizing template and structural accounting; no product invocation.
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

function meter(value){
 let nodes=0,raw=0,maxDepth=0;
 function visit(x,depth){
  if(typeof x==='string'){raw+=Buffer.byteLength(x);return;}
  if(!x||typeof x!=='object')return;
  nodes++;maxDepth=Math.max(depth,maxDepth);
  if(Array.isArray(x)){for(const y of x)visit(y,depth+1);return;}
  for(const [k,y] of Object.entries(x)){raw+=Buffer.byteLength(k);visit(y,depth+1);}
 }
 visit(value,0);
 return {nodes,raw,maxObjectDepth:maxDepth};
}
const r=records('','','');
const meterByRecord=Object.fromEntries(Object.entries(r).map(([k,v])=>[k,meter(v)]));
const s=keys=>keys.reduce((a,k)=>({nodes:a.nodes+meterByRecord[k].nodes,raw:a.raw+meterByRecord[k].raw}),{nodes:0,raw:0});
const base=s(['mission','settled','execution','outcome']);
const snapshot=cDoc(MAX).snapshot;
console.log(JSON.stringify({scope:'PERSISTED_CANONICAL_SUCCESS_SHAPE_ONLY',meterByRecord,successContribution:base,
 coefficientRawStringBytes:7,snapshotBase:meter(snapshot),memoryProjectionBase:meter({version:4,nexo:Object.fromEntries(keys.map(k=>[k,[]]))}),
 uncertainty:'no dynamic failure-text envelope; source guard counts unique object identity, this model conservatively counts JSON occurrences'},null,2));

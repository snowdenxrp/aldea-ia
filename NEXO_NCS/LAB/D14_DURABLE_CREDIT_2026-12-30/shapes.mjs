// Only the record constructors from 56385e37, budget.mjs blob 70b0012833b792522964016d8dbe766509190f29.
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

const m='lab-u',s='step',x='A☀\n"\\\u0000.🛡️';
const r=records(m,s,x);
const c=cDoc(MAX-5),j=jDoc(MAX-1);
const steps=[];
function emit(){steps.push({c:enc(c).toString(),j:enc(j).toString()});}
emit();
c.snapshot.missions.push(r.mission); c.storeRevision++;emit();
c.snapshot.effectJournal.push(r.prepared);c.storeRevision++;emit();
j.entries.push(r.entry);j.storeRevision++;emit();
c.snapshot.executions.push(r.execution);c.storeRevision++;emit();
c.snapshot.effectJournal[0]=r.settled;c.storeRevision++;emit();
c.snapshot.attempts.push(r.outcome);c.storeRevision++;emit();
const z=esc(m)+esc(s)+esc(x),raw=Buffer.byteLength(m+s+x);
const ceiling=[Math.max(2846+7*z,2911+7*z-esc(x))+512,62+z,1,1,1,1,1,5,1,22,1102+7*raw+32+512,22,1102+7*raw+32+512];
console.log(JSON.stringify({steps,ceiling,z,raw,op:m+':'+s}));

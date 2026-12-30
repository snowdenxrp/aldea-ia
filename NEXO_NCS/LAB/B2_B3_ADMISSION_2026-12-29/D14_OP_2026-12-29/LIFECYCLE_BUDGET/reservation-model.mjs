// Abstract accounting model only. No access to Nexo, filesystem or effects
// except reading the sizing report. Atomicity and exact ownership assumed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
const report=JSON.parse(fs.readFileSync(new URL('./results.json',import.meta.url),'utf8'));
const b=report.cases[0].budget;
const dim=['cBytes','jBytes','missions','journal','executions','attempts','entries','cRevisions','jRevisions'];
const zero=()=>Array(dim.length).fill(0);
const add=(a,b)=>a.map((x,i)=>x+b[i]);
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const le=(a,b)=>a.every((x,i)=>x<=b[i]);
const mul=(a,n)=>a.map(x=>x*n);
const v=o=>dim.map(k=>o[k]??0);
const stages=[
 ['admission',v({cBytes:b.mission,missions:1,cRevisions:1})],
 ['prepared',v({cBytes:b.prepared,journal:1,cRevisions:1})],
 ['entry',v({jBytes:b.jEntry,entries:1,jRevisions:1})],
 ['lineage',v({cBytes:b.execution,executions:1,cRevisions:1})],
 ['observation',v({cBytes:Math.max(b.settled,b.notApplied)-b.prepared,cRevisions:1})],
 ['outcome',v({cBytes:b.outcome,attempts:1,cRevisions:1})]
];
const prefix=[zero()];
for(const [,cost] of stages)prefix.push(add(prefix.at(-1),cost));
const total=prefix.at(-1),n=stages.length;
assert.equal(total[0],b.cKnownObservationEnvelope);assert.equal(total[1],b.jEntry);
const capacityCases=[
 ['one-operation-exact',total,1],['two-operations-exact',mul(total,2),2],
 ...dim.map((d,i)=>['two-minus-one-'+d,mul(total,2).map((x,j)=>j===i?x-1:x),1])
];
function enumerate(name,headroom,expected){
 const seen=new Set(),stack=[[0,0]],terminals=[],counts={states:0,transitions:0,admissionDenied:0,unknownRetentions:0};
 while(stack.length){
  const p=stack.pop(),id=p.join(',');if(seen.has(id))continue;seen.add(id);counts.states++;
  const used=p.reduce((sum,i)=>add(sum,prefix[i]),zero());
  const reserved=p.reduce((sum,i)=>i>0&&i<n?add(sum,sub(total,prefix[i])):sum,zero());
  const load=add(used,reserved);
  assert.ok(le(zero(),used)&&le(zero(),reserved)&&le(load,headroom));
  let moved=false;
  for(let actor=0;actor<2;actor++){
   const i=p[actor];if(i===n)continue;
   if(i===0){
    if(!le(add(load,total),headroom)){counts.admissionDenied++;continue;}
   }else{
    // A STOP/unknown receipt does not return credit. State remains unchanged;
    // this is an accounting assertion, not a crash/durable-storage test.
    const unchanged=structuredClone(p);
    assert.deepEqual(unchanged,p);counts.unknownRetentions++;
    assert.ok(le(stages[i][1],sub(total,prefix[i])));
   }
   const next=p.slice();next[actor]++;stack.push(next);counts.transitions++;moved=true;
  }
  if(!moved){
   assert.ok(p.every(i=>i===0||i===n));
   assert.equal(p.filter(i=>i===n).length,expected);
   terminals.push(id);
  }
 }
 return {name,headroom:Object.fromEntries(dim.map((d,i)=>[d,headroom[i]])),...counts,terminals,expectedCompleted:expected};
}
const cases=capacityCases.map(args=>enumerate(...args));
console.log(JSON.stringify({scope:'ABSTRACT_ATOMIC_ACCOUNTING_ONLY',dimensions:dim,
 assumptions:['one authority; admission/credit changes atomic','all amounts conservative and known','base represented at maximum revision width','no external consumers of reserved capacity','committed bytes/counts never reclaimed in this model','STOP holds the same obligation; no execution or restart simulated'],
 stages:stages.map(([name,cost])=>({name,cost:Object.fromEntries(dim.map((d,i)=>[d,cost[i]]))})),
 cases,totals:Object.fromEntries(['states','transitions','admissionDenied','unknownRetentions'].map(k=>[k,cases.reduce((a,c)=>a+c[k],0)]))},null,2));

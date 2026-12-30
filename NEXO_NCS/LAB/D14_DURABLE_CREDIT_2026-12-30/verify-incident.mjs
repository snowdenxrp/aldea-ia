import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const data=f=>JSON.parse(readFileSync(f,'utf8'));
const m=data('incident.json'), normal=data('results.json').cases.find(t=>t.kind==='exact');
assert.deepEqual(m.before,normal.trace[3]);
assert.equal(m.diagnosticBytes,1048576);
const unknown='02080600000000000001000200000000'+'ff'.repeat(16);
assert.deepEqual(m.after,{...m.before,p:9,slots:m.before.slots.slice(0,448)+unknown});
const expected=[
  ['lost-before',2,0,0,0,2],['lost-after',2,0,0,0,2],
  ['confirmed',2,3,1,1,1],['negative',2,3,2,2,1],
  ['oversized',2,3,1,2,1],['unclassified',0,0,0,3,0],['contradiction',0,0,0,0,0]
];
assert.equal(m.samples.length,expected.length);
for(let i=0;i<expected.length;i++){
  const [label,dispatch,lock,fact,quality,reason]=expected[i],s=m.samples[i];
  assert.equal(s.label,label);
  const bytes=Buffer.from(s.frame,'hex');
  assert.equal(bytes.length,32);
  assert.deepEqual([...bytes.subarray(0,16)],[2,8,6,dispatch,0,0,lock,0,fact,1,0,quality,0,reason,0,0]);
  assert(bytes.subarray(16).every(v=>v===255));
  const encoded=JSON.stringify({status:'blocked',verified:false,code:'NEXO_LAB_STOP',diagnostic:s.frame},null,2);
  assert.equal(Buffer.byteLength(encoded),s.jsonBytes);
  assert(s.jsonBytes+5*32<=512);
}
console.log(JSON.stringify({verified:m.samples.length,incidentCreditRetained:true,frameBytes:32,jsonBytes:m.samples[0].jsonBytes}));

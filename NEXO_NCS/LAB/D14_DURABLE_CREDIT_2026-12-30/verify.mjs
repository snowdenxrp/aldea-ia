// Independent of SQLite and Python. Rebuild all expected state and frame bytes.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const read=f=>JSON.parse(readFileSync(f,'utf8'));
const {steps}=read('shapes.json'),d=read('results.json'),race=read('race.json');
const names=['C_bytes','J_bytes','missions','effectJournal','executions','attempts','entries','C_revisions','J_revisions','snapshot_nodes','snapshot_raw','projection_nodes','projection_raw'];
assert.deepEqual(d.vector,names);
const sha=x=>createHash('sha256').update(x).digest('hex');
const M=Number.MAX_SAFE_INTEGER, key='lab-u:step';
function metric(x){
  let nodes=0,raw=0;
  const todo=[x];
  while(todo.length){
    const v=todo.pop();
    if(typeof v==='string')raw+=Buffer.byteLength(v);
    else if(v&&typeof v==='object'){
      nodes++;
      if(!Array.isArray(v))for(const k of Object.keys(v))raw+=Buffer.byteLength(k);
      todo.push(...Object.values(v));
    }
  }
  return [nodes,raw];
}
const rows=steps.map(({c,j},i)=>{
  const C=JSON.parse(c),J=JSON.parse(j),s=C.snapshot;
  assert.equal(c,JSON.stringify(C,null,2)+'\n');assert.equal(j,JSON.stringify(J,null,2)+'\n');
  assert.equal(C.storeRevision,M-5+[0,1,2,2,3,4,5][i]);
  assert.equal(J.storeRevision,M-1+Number(i>=3));
  const counts=[s.missions,s.effectJournal,s.executions,s.attempts,J.entries].map(a=>a.length);
  assert.deepEqual(counts,[1,2,4,6,3].map(i0=>Number(i>=i0)));
  if(i>=2)assert.equal(s.effectJournal[0].status,i>=5?'settled_observed':'prepared');
  if(i>=3)assert.equal(J.entries[0].operationKey,key);
  if(i>=5)assert.equal(s.effectJournal[0].settlement.observedRevision,M);
  assert.deepEqual(s.doNotRepeat,[]);
  const {schema,schemaVersion,...nexo}=s;
  return [Buffer.byteLength(c),Buffer.byteLength(j),...counts,C.storeRevision,J.storeRevision,...metric(s),...metric({version:4,nexo})];
});
const text=JSON.parse(steps[6].j).entries[0].content;
const z=Buffer.byteLength(JSON.stringify(text))-2+9;
const charge=1102+7*(9+Buffer.byteLength(text))+32+512;
const reserve=[Math.max(2846+7*z,2911+7*z-(z-9))+512,62+z,1,1,1,1,1,5,1,22,charge,22,charge];
assert.deepEqual(reserve,d.reserve);assert.deepEqual(rows[0],d.base);
const cap=reserve.map((n,i)=>n+rows[0][i]);
let seen=0;
function check(s,p,who='A',short=-1,debt=0){
  const i=Math.max(0,Math.min(6,p-1)), u=rows[i], op=who==='A'?'lab-u':'lab-v';
  assert.equal(s.p,p);assert.equal(s.debt,debt);
  assert.deepEqual(s.b,['root-one','instance-one','C-one','J-one',7,who,op+':step','v1']);
  assert.deepEqual(s.sha,[steps[i].c,steps[i].j].map(x=>sha(x.replaceAll('lab-u',op))));
  assert.deepEqual(s.lim,cap.map((v,k)=>v-Number(k===short)));
  assert.deepEqual(s.u,u);
  assert.deepEqual(s.r,cap.map((v,k)=>p<2?0:v-u[k]));
  assert(s.u.every((v,k)=>s.r[k]>=0&&s.r[k]<=s.lim[k]-v));
  const buf=Buffer.from(s.slots,'hex');
  assert.equal(buf.length,256);
  for(let a=1;a<=8;a++){
    const q=buf.subarray(32*(a-1),32*a);
    if(a>p){assert(q.every(x=>x===0));continue;}
    const ok=Number(a>=2&&a<=7);
    assert.deepEqual([...q.subarray(0,16)],[1,a,1,0,ok,ok,0,0,Number(a===6),Number(a===8),0,0,0,0,0,0]);
    for(let j=0;j<2;j++)assert.equal(q.readBigUInt64BE(16+8*j),a===1?2n**64n-1n:BigInt(rows[Math.min(6,a-1)][7+j]));
  }
  seen++;
}
assert.equal(d.cases.length,32);
let at=0;
for(let p=1;p<=8;p++)for(let side of ['pre','post']){
  let c=d.cases[at++],n=p-Number(side==='pre');
  assert.equal(c.kind,'cut');assert.deepEqual(c.hit.slice(1),[p,side]);assert.equal(c.exit,-9);
  if(n>0){assert.equal(c.contender[1],'STOP_STATE');assert.notEqual(c.contender[0],c.hit[0]);}else assert.equal(c.contender,null);
  check(c.state,n);
}
for(let i=0;i<names.length;i++){
  const c=d.cases[at++];assert.equal(c.dimension,names[i]);assert.equal(c.result,'STOP_CAPACITY');
  check(c.state,1,'A',i);
}
const debt=d.cases[at++];assert.equal(debt.result,'STOP_DEBT');check(debt.state,0,'A',-1,1);
const e=d.cases[at++];assert.equal(e.rejectedWrongOwner,7);assert.equal(e.trace.length,8);e.trace.forEach((s,i)=>check(s,i+1));
const x=d.cases[at++];assert.equal(x.whilePending[1],'BUSY');assert.equal(x.after[1],'STOP_STATE');check(x.state,2);
assert.deepEqual(race.map(r=>r.winner),['A','B']);
for(const r of race){
  assert.notEqual(r.winner,r.other);assert.notEqual(...r.pids);
  assert.equal(r.concurrent,'BUSY'); assert.equal(r.subsequent,'STOP_STATE');
  check(r.admission,2,r.winner);check(r.final,8,r.winner);
}
const mutations=[s=>s.r[0]++,s=>s.u[1]--,s=>s.lim[2]++,s=>s.slots='00'.repeat(256),s=>s.b[5]='B',s=>s.sha.reverse(),s=>s.p=7,s=>s.debt=1];
for(const edit of mutations){const m=structuredClone(e.trace[3]);edit(m);assert.throws(()=>check(m,4),assert.AssertionError);}
console.log(JSON.stringify({verified:seen,cuts:16,short:13,distinctOperationSchedules:2,mutationsRejected:mutations.length,remainingAfterAppend:e.trace[3].r,remainingAtStop:e.trace[7].r}));

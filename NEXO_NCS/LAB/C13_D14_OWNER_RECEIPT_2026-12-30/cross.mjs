import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {openNexoContinuityOwnerWithTestFixture} from "./combined/tests/nexo/support/continuity-test-support.mjs";
import {createNexoContinuityStore} from "./combined/src/nexo/core/continuity-store.mjs";
import {createNexoContinuityOwner} from "./combined/src/nexo/core/continuity-owner.mjs";
import {createNexoChronicleStore} from "./combined/src/nexo/core/chronicle-store.mjs";
import {createNexoChronicleEffectContracts} from "./combined/src/nexo/adapters/chronicle-effect.mjs";
import {executeNexoStepWithContinuityOwner} from "./combined/src/nexo/core/owner-backed-runtime.mjs";
import {runNexoChronicleAppend,publicChronicleResult} from "./combined/src/nexo/application/chronicle-append.mjs";
import {NEXO_RESOURCE_LIMITS} from "./combined/src/nexo/core/resource-limits.mjs";
const hash = data => createHash("sha256").update(data).digest("hex");
const results=[];
for (const mode of ["before","after","not_owned"]) {
  const root=path.join(os.tmpdir(),mode);
  await fs.mkdir(root);
  const continuityPath=path.join(root,"continuity.json"), chroniclePath=path.join(root,"chronicle.json");
  const missionId="joint", stepId="s", action="chronicle_append", target={content:"fixture-only"};
  const legacyMemory={version:4,runs:[],lessons:[],patterns:[],nexo:{
    missions:[{missionId,status:"planned",objective:action,steps:[{id:stepId,action,target,status:"planned",dependsOn:[]}]}],
    attempts:[],executions:[],effectJournal:[],doNotRepeat:[]}};
  const journal=createNexoChronicleStore({filePath:chroniclePath,lockWaitMs:30000});
  const contracts=createNexoChronicleEffectContracts({store:journal});
  const setup=await openNexoContinuityOwnerWithTestFixture({filePath:continuityPath,legacyMemory,effectVerifiers:contracts.verifiers,lockWaitMs:30000});
  const prepared=await setup.owner.recordPrepared({expectedRevision:setup.current.storeRevision,
    operation:{idempotencyKey:"joint:s",missionId,stepId,action,target}});
  assert.equal(prepared.status,"committed");
  const n=NEXO_RESOURCE_LIMITS.chronicleEntries;
  assert.equal(n,10000);
  const entries=Array.from({length:n-1},(_,i)=>({operationKey:"seed-"+i,content:"x"}));
  entries.push({operationKey:"joint:s",content:target.content});
  const full=Buffer.from(JSON.stringify({schema:"NEXO_CHRONICLE",schemaVersion:1,storeRevision:n,entries},null,2)+"\n");
  await fs.writeFile(chroniclePath,full);
  const prior=await fs.readFile(continuityPath);
  const first=await runNexoChronicleAppend({continuityPath,chroniclePath,missionId:"new",stepId,content:"other",lockWaitMs:30000});
  assert.equal(first.status,"blocked");
  assert.equal(first.code,"NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED");
  assert.equal(first.dispatchAttempted,false);
  assert.equal(first.redispatchAuthorized,false);
  assert.equal(first.authorization,"NOT_EVALUATED");
  assert.ok(prior.equals(await fs.readFile(continuityPath)) && full.equals(await fs.readFile(chroniclePath)));
  const store=createNexoContinuityStore({filePath:continuityPath,lockWaitMs:30000});
  const counts={commitCalls:0,commits:0,dispatch:0,outcome:0,prepare:0,lineage:0};
  const observedStore={loadCurrent:store.loadCurrent,commitIfCurrent:async (revision,candidate)=>{
    counts.commitCalls++;
    if (mode==="before") throw Error("synthetic unavailable before commit");
    const r=await store.commitIfCurrent(revision,candidate);
    if (r.status!=="committed") throw Error("unexpected persistence outcome");
    counts.commits++;
    if (mode==="after") throw Error("synthetic lost answer after commit");
    return {status:"failed",code:"NEXO_CONTINUITY_STORE_LOCK_RELEASE_FAILED",persistenceStatus:"committed",
      storeRevision:r.storeRevision,lockRelease:{status:"not_owned"}};
  }};
  const original=createNexoContinuityOwner({store:observedStore,effectVerifiers:contracts.verifiers});
  const forbidden=k=>async()=>{counts[k]++;throw Error("unexpected "+k)};
  const owner={...original,reconcilePrepared:async input=>{
    try { return await original.reconcilePrepared(input); }
    catch(error) {
      console.error(JSON.stringify({mode,error:error.name,message:error.message,frame:error.stack.split("\n")[1].trim().split("/src/").pop()}));
      throw error;
    }
  },recordOutcome:forbidden("outcome"),recordPrepared:forbidden("prepare"),recordExecutionLineage:forbidden("lineage")};
  const adapter={supports:()=>true,supportsReconciliation:()=>true,executePrepared:forbidden("dispatch")};
  const raw=await executeNexoStepWithContinuityOwner({missionId,stepId,owner,adapter,postcondition:contracts.postcondition});
  const result=publicChronicleResult(raw,missionId,stepId);
  const settled=mode==="not_owned"?true:"UNKNOWN";
  console.log(JSON.stringify({mode,counts,initialRevision:prepared.storeRevision,continuityBefore:hash(prior),chronicleBefore:hash(full),first,result}));
  assert.equal(raw.reconciliation?.observationCommitted,settled);
  assert.equal(raw.reconciliation?.journalSettled,settled);
  assert.equal(result.status,"unknown");
  assert.equal(result.code,mode==="not_owned"?"NEXO_CONTINUITY_STORE_LOCK_RELEASE_FAILED":"NEXO_EFFECT_OBSERVATION_COMMIT_OUTCOME_UNKNOWN");
  assert.equal(result.preparedCommitted,true);
  assert.equal(result.journalSettled,settled);
  assert.equal(result.lineageCommitted,"UNKNOWN");
  assert.equal(result.terminalOutcomeRecorded,false);
  assert.equal(result.authorization,"NOT_EVALUATED");
  assert.equal(result.dispatchAttempted,false);
  assert.equal(result.redispatchAuthorized,false);
  assert.deepEqual(result.lockRelease,mode==="not_owned"?{status:"not_owned"}:undefined);
  assert.deepEqual(counts,{commitCalls:1,commits:mode==="before"?0:1,dispatch:0,outcome:0,prepare:0,lineage:0});
  results.push({mode,counts,initialRevision:prepared.storeRevision,continuityBefore:hash(prior),chronicleBefore:hash(full),first,result});
}
assert.deepEqual(results[0].result,results[1].result);


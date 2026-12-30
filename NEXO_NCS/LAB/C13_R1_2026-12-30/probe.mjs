import { createHash } from "node:crypto";
import { executeNexoStepWithContinuityOwner } from "./rc5/src/nexo/core/owner-backed-runtime.mjs";

const hash = x => createHash("sha256").update(JSON.stringify(x)).digest("hex");
const missionId = "synthetic-c13-r1";
const stepId = "step-1";
const target = { content: "synthetic laboratory data" };
const operation = { idempotencyKey: missionId + ":" + stepId, missionId, stepId,
  action: "chronicle_append", target };
const baseline = {
  storeRevision: 5, snapshot: {
    missions: [{ missionId, status: "planned", objective: "chronicle_append",
      steps: [{id: stepId, action: "chronicle_append", target, status: "planned", dependsOn: []}] }],
    effectJournal: [{ ...operation, status: "prepared" }]
  }
};
const cases = [
  {
    id: "confirmed-settlement-unsafe-handoff",
    receipt: {
      status: "failed", code: "NEXO_CONTINUITY_STORE_LOCK_RELEASE_FAILED",
      persistenceStatus: "committed", storeRevision: 6,
      lockRelease: { status: "failed", code: "EACCES", initialCode: "EACCES" },
      preparedCommitted: false, observationCommitted: true, journalSettled: true,
      observation: "applied", observedRevision: 1, source: "nexo-chronicle-store",
      causalAttribution: "NOT_ESTABLISHED", redispatchAuthorized: false,
      authorization: "NOT_EVALUATED"
    },
    expectedJournalSettled: true
  },
  {
    id: "observation-commit-response-unknown",
    receipt: {
      status: "blocked", code: "NEXO_EFFECT_OBSERVATION_COMMIT_OUTCOME_UNKNOWN",
      storeRevision: 5, preparedCommitted: false,
      observationCommitted: "UNKNOWN", journalSettled: "UNKNOWN",
      uncertainty: "effect_observation_commit_outcome_unknown", authorization: "NOT_EVALUATED"
    },
    expectedJournalSettled: "UNKNOWN"
  }
];
const results = [];
for (const scenario of cases) {
  const calls = { loadCurrent: 0, reconcilePrepared: 0, recordPrepared: 0,
    recordExecutionLineage: 0, recordOutcome: 0, executePrepared: 0,
    supportsReconciliation: 0, adapterSupports: 0, adapterSupportsReconciliation: 0 };
  const trace = [];
  const initial = structuredClone(baseline);
  const initialHash = hash(initial);
  const receiptHash = hash(scenario.receipt);
  let reconcileRequest = null;
  const forbidden = name => async () => {
    calls[name]++;
    trace.push(name);
    throw new Error("Unexpected call: " + name);
  };
  const owner = {
    loadCurrent: async () => { calls.loadCurrent++; trace.push("loadCurrent"); return structuredClone(initial); },
    recordPrepared: forbidden("recordPrepared"),
    recordExecutionLineage: forbidden("recordExecutionLineage"),
    recordOutcome: forbidden("recordOutcome"),
    supportsReconciliation: () => { calls.supportsReconciliation++; return true; },
    reconcilePrepared: async request => {
      calls.reconcilePrepared++;
      trace.push("reconcilePrepared");
      reconcileRequest = structuredClone(request);
      return structuredClone(scenario.receipt);
    }
  };
  const adapter = {
    executePrepared: forbidden("executePrepared"),
    supports: () => { calls.adapterSupports++; return true; },
    supportsReconciliation: () => { calls.adapterSupportsReconciliation++; return true; }
  };
  const actual = await executeNexoStepWithContinuityOwner({ missionId, stepId, owner, adapter });
  const expected = { status: "unknown", dispatchAttempted: false,
    preparedCommitted: true, lineageCommitted: "UNKNOWN",
    journalSettled: scenario.expectedJournalSettled, terminalOutcomeRecorded: false,
    redispatchAuthorized: false };
  const fields = Object.keys(expected).map(key => ({key, expected: expected[key], actual: actual[key],
    match: Object.is(expected[key], actual[key])}));
  const pathValid = calls.loadCurrent === 1 && calls.reconcilePrepared === 1 &&
    JSON.stringify(trace) === JSON.stringify(["loadCurrent", "reconcilePrepared"]) &&
    reconcileRequest?.expectedRevision === 5 &&
    JSON.stringify(reconcileRequest?.operation) === JSON.stringify(operation);
  const noFurtherCalls = ["recordPrepared","recordExecutionLineage","recordOutcome","executePrepared"]
    .every(k => calls[k] === 0);
  const unchangedFixture = initialHash === hash(initial) && receiptHash === hash(scenario.receipt);
  const guards = pathValid && noFurtherCalls && unchangedFixture;
  results.push({id:scenario.id, suppliedReceipt: scenario.receipt, expected, actual, fields,
    calls, trace, reconcileRequest, pathValid, noFurtherCalls, unchangedFixture,
    interpretation: !guards ? "INVALID" : fields.every(f => f.match) ? "CONFORMING" : "CONTRACT_MISMATCH"});
}
const result = { scope: "C13-R1 synthetic returned-receipt experiment, no filesystem stores or effect adapters",
  rc5: "80534d5dfbfe862b78db4727c225aa7bc789365d", runtime: process.version,
  platform: process.platform, arch: process.arch,
  cases: results };
console.log(JSON.stringify(result, null, 2));
process.exitCode = results.some(r=>r.interpretation === "INVALID") ? 2 :
  results.some(r=>r.interpretation === "CONTRACT_MISMATCH") ? 1 : 0;

import assert from "node:assert/strict";
import { executeNexoStepWithContinuityOwner } from "../../src/nexo/core/owner-backed-runtime.mjs";

const missionId = "synthetic-c13-r1";
const stepId = "step-1";
const target = { content: "synthetic laboratory data" };
const operation = {
  idempotencyKey: missionId + ":" + stepId, missionId, stepId,
  action: "chronicle_append", target
};
const baseline = {
  storeRevision: 5, snapshot: {
    missions: [{
      missionId, status: "planned", objective: "chronicle_append",
      steps: [{ id: stepId, action: "chronicle_append", target, status: "planned", dependsOn: [] }]
    }],
    effectJournal: [{ ...operation, status: "prepared" }]
  }
};
const cases = [{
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
}, {
  id: "observation-commit-response-unknown",
  receipt: {
    status: "blocked", code: "NEXO_EFFECT_OBSERVATION_COMMIT_OUTCOME_UNKNOWN",
    storeRevision: 5, preparedCommitted: false,
    observationCommitted: "UNKNOWN", journalSettled: "UNKNOWN",
    uncertainty: "effect_observation_commit_outcome_unknown", authorization: "NOT_EVALUATED"
  },
  expectedJournalSettled: "UNKNOWN"
}];

// Exercise the real runtime through its owner/adapter boundary, with no store or
// real handler. Both returned receipts describe an unresolved recovery handoff.
const failures = [];
for (const scenario of cases) {
  const calls = [];
  const initial = structuredClone(baseline);
  let request;
  const forbidden = name => async () => {
    calls.push(name);
    throw new Error("Unexpected call: " + name);
  };
  const owner = {
    loadCurrent: async () => { calls.push("loadCurrent"); return structuredClone(initial); },
    recordPrepared: forbidden("recordPrepared"),
    recordExecutionLineage: forbidden("recordExecutionLineage"),
    recordOutcome: forbidden("recordOutcome"),
    supportsReconciliation: () => true,
    reconcilePrepared: async input => {
      calls.push("reconcilePrepared");
      request = structuredClone(input);
      return structuredClone(scenario.receipt);
    }
  };
  const adapter = {
    executePrepared: forbidden("executePrepared"),
    supports: () => true,
    supportsReconciliation: () => true
  };
  const actual = await executeNexoStepWithContinuityOwner({ missionId, stepId, owner, adapter });
  assert.deepEqual(calls, ["loadCurrent", "reconcilePrepared"], scenario.id);
  assert.deepEqual(request, { expectedRevision: 5, operation }, scenario.id);
  assert.deepEqual(initial, baseline, scenario.id);
  assert.deepEqual(actual.reconciliation, scenario.receipt, scenario.id);
  assert.equal(actual.status, "unknown", scenario.id);
  assert.equal(actual.code, scenario.receipt.code, scenario.id);
  assert.equal(actual.dispatchAttempted, false, scenario.id);
  assert.equal(actual.preparedCommitted, true, scenario.id);
  assert.equal(actual.lineageCommitted, "UNKNOWN", scenario.id);
  assert.equal(actual.terminalOutcomeRecorded, false, scenario.id);
  assert.equal(actual.redispatchAuthorized, false, scenario.id);
  if (!Object.is(actual.journalSettled, scenario.expectedJournalSettled)) {
    failures.push({ case: scenario.id, expected: scenario.expectedJournalSettled, actual: actual.journalSettled });
  }
}
assert.deepEqual(failures, [], "C13-R1 recovery must preserve confirmed/unknown settlement without new dispatch or outcome");
console.log("C13-R1 recovery receipts: 2/2 preserved, no new dispatch or outcome");

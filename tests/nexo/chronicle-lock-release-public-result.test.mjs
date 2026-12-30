import assert from "node:assert/strict";
import { publicChronicleResult } from "../../src/nexo/application/chronicle-append.mjs";

const code = "NEXO_CONTINUITY_STORE_LOCK_RELEASE_FAILED";
const input = { status: "blocked", code, dispatchAttempted: false,
  preparedCommitted: true, redispatchAuthorized: false };
const mission = "synthetic-c13-r2";
const step = "step-1";
const failures = [];

function check(label, result, expected) {
  const output = publicChronicleResult(result, mission, step);
  assert.equal(output.status, result.status, label);
  assert.equal(output.code, code, label);
  assert.equal(output.authorization, "NOT_EVALUATED", label);
  assert.equal(output.redispatchAuthorized, false, label);
  assert.equal(output.dispatchAttempted, false, label);
  assert.equal(output.preparedCommitted, true, label);
  assert.equal(output.missionId, mission, label);
  assert.equal(output.stepId, step, label);
  if (expected === undefined) {
    assert.equal(Object.hasOwn(output, "lockRelease"), false, label);
  } else if (!Object.hasOwn(output, "lockRelease")) {
    failures.push({ label, expected, actual: "omitted" });
  } else {
    assert.deepEqual(output.lockRelease, expected, label);
  }
}

// Both native stores report not_owned with no code. The result is a receipt,
// not an authorization or a successful handoff.
check("native top-level", { ...input, lockRelease: { status: "not_owned" } },
  { status: "not_owned" });
check("native nested prepared", { ...input, prepared: {
  status: "failed", code, persistenceStatus: "committed", storeRevision: 6,
  lockRelease: { status: "not_owned" }
} }, { status: "not_owned" });
check("projection excludes additional data", { ...input, lockRelease: {
  status: "not_owned", privateDetail: "synthetic-private"
} }, { status: "not_owned" });

// Keep previously supported failed receipts and the descriptor guard.
check("existing failed receipt", { ...input, lockRelease: { status: "failed", code: "EACCES" } },
  { status: "failed", code: "EACCES" });
check("failed without code", { ...input, lockRelease: { status: "failed" } }, undefined);
check("unknown status without code", { ...input, lockRelease: { status: "unrecognized" } }, undefined);
check("not_owned with explicit undefined", { ...input, lockRelease: {
  status: "not_owned", code: undefined
} }, undefined);
check("not_owned with invalid code", { ...input, lockRelease: {
  status: "not_owned", code: 123
} }, undefined);
const hiddenCode = { status: "not_owned" };
Object.defineProperty(hiddenCode, "code", { value: "EACCES", enumerable: false });
check("not_owned with hidden code", { ...input, lockRelease: hiddenCode }, undefined);
let getterCalls = 0;
const accessorCode = { status: "not_owned" };
Object.defineProperty(accessorCode, "code", {
  enumerable: true, get() { getterCalls++; throw new Error("must not execute"); }
});
check("not_owned with accessor code", { ...input, lockRelease: accessorCode }, undefined);
assert.equal(getterCalls, 0);
const descriptorFailure = new Proxy({ status: "not_owned" }, {
  getOwnPropertyDescriptor(target, key) {
    if (key === "code") throw new Error("descriptor unavailable");
    return Reflect.getOwnPropertyDescriptor(target, key);
  }
});
check("not_owned with unavailable descriptor", { ...input, lockRelease: descriptorFailure }, undefined);

assert.deepEqual(failures, [], "C13-R2 native not_owned receipt must remain visible without authorizing another operation");
console.log("C13-R2 lock-release projection: 3/3 native cases, 8/8 controls preserved");

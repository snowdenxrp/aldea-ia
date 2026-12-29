// D14: synthetic, in-memory serialization-budget unit tests.
// Deliberately not an application/store integration test or a security test.
// Run only this file from the isolated D14 laboratory branch.
import test from "node:test";
import assert from "node:assert/strict";
import {
  NEXO_RESOURCE_LIMITS,
  serializedUtf8Bytes,
  assertChronicleResourceLimits,
  assertContinuityResourceLimits
} from "../../../src/nexo/core/resource-limits.mjs";

const encoder = new TextEncoder();
const MiB = 1024 * 1024;
const oracleBytes = value => encoder.encode(JSON.stringify(value, null, 2) + "\n").byteLength;

// Spread synthetic Unicode text across ordinary-sized in-memory records.
// No store APIs, persistence, filesystem writes, external services or effects.
function fillRows(rows, field, measure, targetBytes) {
  const padding = targetBytes - measure();
  assert.ok(padding >= 0);
  const perRow = Math.floor(padding / rows.length);
  const extra = padding % rows.length;
  for (let index = 0; index < rows.length; index++) {
    const byteCount = perRow + (index < extra ? 1 : 0);
    rows[index][field] = "\u00e9".repeat(Math.floor(byteCount / 2)) + "x".repeat(byteCount % 2);
    assert.equal(encoder.encode(rows[index][field]).byteLength, byteCount);
    assert.ok(byteCount <= 256 * 1024, "individual text field remains within 256 KiB");
  }
  assert.equal(measure(), targetBytes, "independent UTF-8 oracle confirms exact serialization size");
}

function chronicleFixture(targetBytes) {
  const document = {
    schema: "D14_SYNTHETIC_CHRONICLE_FIXTURE",
    entries: Array.from({ length: 160 }, (_, index) => ({
      label: "synthetic-" + index,
      content: ""
    }))
  };
  assert.ok(document.entries.length <= NEXO_RESOURCE_LIMITS.chronicleEntries);
  fillRows(document.entries, "content", () => oracleBytes(document), targetBytes);
  return {
    value: document,
    canonical: () => document,
    check: () => assertChronicleResourceLimits(document)
  };
}

function continuityFixture(targetBytes) {
  const snapshot = {
    missions: Array.from({ length: 80 }, (_, index) => ({
      label: "synthetic-" + index,
      note: ""
    })),
    attempts: [],
    doNotRepeat: [],
    executions: [],
    effectJournal: []
  };
  const envelope = () => ({
    schema: "NEXO_CONTINUITY_STORE",
    schemaVersion: 1,
    storeRevision: 0,
    snapshot
  });
  assert.ok(snapshot.missions.length <= NEXO_RESOURCE_LIMITS.continuityCollections.missions);
  fillRows(snapshot.missions, "note", () => oracleBytes(envelope()), targetBytes);
  return {
    value: snapshot,
    canonical: envelope,
    check: () => assertContinuityResourceLimits(snapshot, 0)
  };
}

// The approved profile is used independently of the production constants.
for (const spec of [
  {
    label: "Continuity",
    cap: 16 * MiB,
    declared: NEXO_RESOURCE_LIMITS.continuityDocumentBytes,
    fixture: continuityFixture,
    errorCode: "NEXO_CONTINUITY_STORE_RESOURCE_LIMIT_EXCEEDED"
  },
  {
    label: "Chronicle",
    cap: 32 * MiB,
    declared: NEXO_RESOURCE_LIMITS.chronicleDocumentBytes,
    fixture: chronicleFixture,
    errorCode: "NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED"
  }
]) {
  for (const delta of [-1, 0, 1]) {
    const target = spec.cap + delta;
    test(`${spec.label} serialization ${delta === 0 ? "exact" : delta < 0 ? "below" : "above"} cap`, () => {
      assert.equal(spec.declared, spec.cap, "configured limit matches accepted profile");
      const fixture = spec.fixture(target);
      assert.equal(oracleBytes(fixture.canonical()), target);
      assert.equal(serializedUtf8Bytes(fixture.canonical()), target);
      if (delta <= 0) {
        assert.doesNotThrow(fixture.check);
      } else {
        assert.throws(fixture.check, { code: spec.errorCode });
      }
      assert.equal(oracleBytes(fixture.canonical()), target, "fixture's serialized byte count is preserved");
      console.log(`D14_RESULT collection=${spec.label} limit=${spec.cap} measured=${target} expected=${delta <= 0 ? "accepted" : "rejected"} result=PASS`);
    });
  }
}

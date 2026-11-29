import fs from "node:fs/promises";
import { createNexoContinuityStoreInternal } from "../../../src/nexo/core/continuity-store-internal.mjs";
import { bootstrapNexoContinuityStoreInternal } from "../../../src/nexo/core/continuity-bootstrap-internal.mjs";
import { openNexoContinuityOwner } from "../../../src/nexo/core/continuity-service.mjs";
import { NEXO_CONTINUITY_SCHEMA, projectNexoContinuitySnapshot } from "../../../src/nexo/core/continuity-snapshot.mjs";

/** Test-only access to real filesystem store primitives for scratch fixtures. */
export const createNexoContinuityStoreForTest = createNexoContinuityStoreInternal;
export const createNexoContinuityStore = createNexoContinuityStoreInternal;
export const bootstrapNexoContinuityStoreForTest = bootstrapNexoContinuityStoreInternal;

/** Seed only temporary test fixtures, then exercise the production load-only owner API. */
export async function openNexoContinuityOwnerWithTestFixture(options = {}) {
  const { filePath, legacyMemory, allowEmptyInitialization, effectVerifiers, lockDeadline, lockWaitMs } = options;
  let missing = false;
  try { await fs.access(filePath); }
  catch (error) { if (error?.code === "ENOENT") missing = true; else throw error; }
  let snapshot;
  if (missing && legacyMemory !== undefined && legacyMemory !== null) {
    snapshot = projectNexoContinuitySnapshot(legacyMemory);
  } else if (missing && allowEmptyInitialization === true) {
    snapshot = { schema: NEXO_CONTINUITY_SCHEMA, schemaVersion: 1, missions: [], attempts: [], doNotRepeat: [], executions: [], effectJournal: [] };
  }
  if (snapshot) {
    const result = await createNexoContinuityStoreInternal({ filePath, lockDeadline, lockWaitMs }).initialize(snapshot);
    if (result.status !== "committed" && result.status !== "conflict") {
      const error = new Error(result.code ?? "NEXO_TEST_CONTINUITY_FIXTURE_SEED_FAILED");
      error.code = result.code ?? "NEXO_TEST_CONTINUITY_FIXTURE_SEED_FAILED";
      throw error;
    }
  }
  return openNexoContinuityOwner({ filePath, effectVerifiers, lockDeadline, lockWaitMs });
}

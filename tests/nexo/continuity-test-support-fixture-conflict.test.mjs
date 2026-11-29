import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { recordNexoMissionInSnapshot } from "../../src/nexo/core/continuity-operations.mjs";
import {
  createNexoContinuityStoreForTest,
  openNexoContinuityOwnerWithTestFixture
} from "./support/continuity-test-support.mjs";

const root = await fs.mkdtemp(path.join(os.tmpdir(), "nexo-fixture-conflict-"));
const filePath = path.join(root, "continuity.json");
const legacyMemory = {
  version: 4,
  runs: [],
  lessons: [],
  patterns: [],
  nexo: { missions: [], attempts: [], doNotRepeat: [], executions: [], effectJournal: [] }
};
const emptySnapshot = {
  schema: "NEXO_OPERATIONAL_CONTINUITY",
  schemaVersion: 1,
  missions: [],
  attempts: [],
  doNotRepeat: [],
  executions: [],
  effectJournal: []
};
const competingSnapshot = recordNexoMissionInSnapshot(emptySnapshot, {
  missionId: "competing-writer",
  status: "planned",
  steps: [{ id: "step-a", action: "inspect_input", target: "external-fixture", status: "planned", dependsOn: [] }]
});

try {
  await assert.rejects(
    openNexoContinuityOwnerWithTestFixture({
      filePath,
      legacyMemory,
      beforeFixtureInitialize: async ({ filePath: target }) => {
        const seeded = await createNexoContinuityStoreForTest({ filePath: target }).initialize(competingSnapshot);
        assert.equal(seeded.status, "committed");
      }
    }),
    error => error?.code === "NEXO_TEST_CONTINUITY_FIXTURE_CONFLICT_MISMATCH",
    "a conflicting destination that differs from the expected fixture must fail setup"
  );
  const persisted = await createNexoContinuityStoreForTest({ filePath }).loadCurrent();
  assert.equal(persisted.status, "loaded");
  assert.deepEqual(persisted.snapshot, competingSnapshot,
    "fixture mismatch handling must preserve the competing writer's persisted snapshot");
} finally {
  await fs.rm(root, { recursive: true, force: true });
}
console.log("Nexo test fixture conflict mismatch is rejected and competing state is preserved.");

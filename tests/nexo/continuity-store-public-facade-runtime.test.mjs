import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createNexoContinuityStore } from "../../src/nexo/core/continuity-store.mjs";

const root = await fs.mkdtemp(path.join(os.tmpdir(), "nexo-public-store-facade-"));
const filePath = path.join(root, "continuity.json");
try {
  const store = createNexoContinuityStore({ filePath });
  assert.deepEqual(
    Object.keys(store).sort(),
    ["commitIfCurrent", "loadCurrent"],
    "the production facade must expose exactly the two permitted store methods"
  );
  assert.equal(Object.isFrozen(store), true, "the production facade must be frozen");
  assert.equal(typeof store.loadCurrent, "function");
  assert.equal(typeof store.commitIfCurrent, "function");
  assert.equal(Object.hasOwn(store, "initialize"), false);
  assert.equal(Object.hasOwn(store, "initializeExclusive"), false);
  await assert.rejects(fs.access(filePath), { code: "ENOENT" },
    "constructing the public facade must not create or initialize continuity state");
} finally {
  await fs.rm(root, { recursive: true, force: true });
}
console.log("Nexo production continuity store facade runtime contract passed.");

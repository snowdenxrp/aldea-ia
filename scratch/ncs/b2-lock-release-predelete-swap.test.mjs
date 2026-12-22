import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createNexoContinuityStoreInternal } from "../../src/nexo/core/continuity-store-internal.mjs";
import { NEXO_CONTINUITY_SCHEMA } from "../../src/nexo/core/continuity-snapshot.mjs";

const directory = await fs.mkdtemp(path.join(os.tmpdir(), "ncs-b2-predelete-swap-"));
const filePath = path.join(directory, "continuity.json");
const lockPath = filePath + ".lock";
const ownerPath = path.join(lockPath, "owner.json");
const successorToken = "B-successor-token";
const emptySnapshot = {
  schema: NEXO_CONTINUITY_SCHEMA,
  schemaVersion: 1,
  missions: [],
  attempts: [],
  doNotRepeat: [],
  executions: [],
  effectJournal: []
};

let swapped = false;
const fsWithOwnerReadSwap = {
  ...fs,
  open: async (target, ...args) => {
    const handle = await fs.open(target, ...args);
    if (String(target) !== ownerPath) return handle;
    return {
      read: (...readArgs) => handle.read(...readArgs),
      close: async () => {
        await handle.close();
        if (swapped) return;
        swapped = true;

        // Simulate explicit recovery/replacement after A has read its token,
        // but before A performs its path-based recursive rm.
        await fs.rm(lockPath, { recursive: true, force: true });
        await fs.mkdir(lockPath);
        await fs.writeFile(ownerPath, JSON.stringify({
          pid: process.pid,
          token: successorToken,
          createdAt: Date.now()
        }), "utf8");
      }
    };
  }
};

try {
  const storeA = createNexoContinuityStoreInternal({
    filePath,
    fsModule: fsWithOwnerReadSwap
  });
  const result = await storeA.initialize(emptySnapshot);
  const successorOwner = await fs.readFile(ownerPath, "utf8")
    .then(JSON.parse)
    .catch(error => {
      if (error?.code === "ENOENT") return null;
      throw error;
    });
  assert.equal(successorOwner?.token, successorToken,
    "A must not remove B's successor lock after the owner-token read and before rm");
  assert.equal(result.status, "failed",
    "A must not report successful handoff after its observed lock owner was replaced");
  console.log("PASS: successor lock survived replacement between owner read and release.");
} finally {
  await fs.rm(directory, { recursive: true, force: true });
}

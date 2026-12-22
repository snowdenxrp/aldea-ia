import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createNexoContinuityStoreInternal } from "../../src/nexo/core/continuity-store-internal.mjs";
import { NEXO_CONTINUITY_SCHEMA } from "../../src/nexo/core/continuity-snapshot.mjs";

const directory = await fs.mkdtemp(path.join(os.tmpdir(), "ncs-b2-successor-race-"));
const filePath = path.join(directory, "continuity.json");
const lockPath = filePath + ".lock";
const ownerPath = path.join(lockPath, "owner.json");
const emptySnapshot = {
  schema: NEXO_CONTINUITY_SCHEMA,
  schemaVersion: 1,
  missions: [],
  attempts: [],
  doNotRepeat: [],
  executions: [],
  effectJournal: []
};

let signalBRelease;
const bReleaseReached = new Promise(resolve => { signalBRelease = resolve; });
let unblockBRelease;
const bReleaseGate = new Promise(resolve => { unblockBRelease = resolve; });
let bInitializePromise;
let observedSuccessorToken = null;
let firstARm = true;

const fsForB = {
  ...fs,
  rm: async (target, options) => {
    if (String(target) === lockPath) {
      signalBRelease();
      await bReleaseGate;
    }
    return fs.rm(target, options);
  }
};
const storeB = createNexoContinuityStoreInternal({ filePath, fsModule: fsForB });

const fsForA = {
  ...fs,
  rm: async (target, options) => {
    if (String(target) === lockPath && firstARm) {
      firstARm = false;

      // A's first rm really removes A's lock, then reports an ambiguous error.
      await fs.rm(target, options);

      // B now acquires the same pathname through the real internal store.
      bInitializePromise = storeB.initialize(emptySnapshot);
      await bReleaseReached;

      // Capture proof that B owns the replacement before A's retry runs.
      observedSuccessorToken = JSON.parse(await fs.readFile(ownerPath, "utf8")).token;
      const error = new Error("injected post-removal failure");
      error.code = "EACCES";
      throw error;
    }
    return fs.rm(target, options);
  }
};
const storeA = createNexoContinuityStoreInternal({ filePath, fsModule: fsForA });

try {
  const aResult = await storeA.initialize(emptySnapshot);
  assert.equal(aResult.status, "committed");
  assert.equal(aResult.lockRelease?.status, "released_after_retry");
  assert.equal(aResult.lockRelease?.initialCode, "EACCES");

  // Observe the successor lock before allowing B's own release to proceed.
  const successorLockPresentAfterARetry = await fs.access(lockPath)
    .then(() => true)
    .catch(error => {
      if (error?.code === "ENOENT") return false;
      throw error;
    });

  unblockBRelease();
  const bResult = await bInitializePromise;
  assert.equal(bResult.status, "conflict");
  assert.equal(observedSuccessorToken !== null, true, "B must have published its owner token before A retries");

  assert.equal(
    successorLockPresentAfterARetry,
    true,
    "A's retry must not delete the successor lock acquired by B"
  );

  console.log("PASS: successor lock remained intact across A's retry.");
} finally {
  unblockBRelease();
  if (bInitializePromise) await bInitializePromise.catch(() => {});
  await fs.rm(directory, { recursive: true, force: true });
}

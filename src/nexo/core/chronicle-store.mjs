import fs from "node:fs/promises";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { NEXO_RESOURCE_LIMITS, readUtf8FileBounded, serializedUtf8Bytes, assertUtf8ByteLimit, assertChronicleResourceLimits } from "./resource-limits.mjs";
import { NEXO_DEFAULT_LOCK_WAIT_MS, resolveNexoLockDeadline, remainingNexoLockWaitMs, nexoLockDeadlineExpired } from "./lock-deadline.mjs";

export const NEXO_CHRONICLE_SCHEMA = "NEXO_CHRONICLE";
export const NEXO_CHRONICLE_VERSION = 1;
const LOCK_RETRY_MS = 10;
const LOCK_STALE_MS = 60_000;

function fail(code) {
  const error = new Error(code);
  error.code = code;
  return error;
}

function validEntry(entry) {
  return entry && typeof entry === "object" && !Array.isArray(entry) &&
    typeof entry.operationKey === "string" && entry.operationKey.trim() !== "" &&
    typeof entry.content === "string" && entry.content.trim() !== "";
}

function validateDocument(document) {
  if (!document || typeof document !== "object" || Array.isArray(document) ||
      document.schema !== NEXO_CHRONICLE_SCHEMA ||
      document.schemaVersion !== NEXO_CHRONICLE_VERSION ||
      !Number.isSafeInteger(document.storeRevision) || document.storeRevision < 0 ||
      !Array.isArray(document.entries) || !document.entries.every(validEntry)) {
    throw fail("NEXO_CHRONICLE_SCHEMA_UNKNOWN");
  }
  const keys = new Set();
  for (const entry of document.entries) {
    if (keys.has(entry.operationKey)) throw fail("NEXO_CHRONICLE_DUPLICATE_OPERATION_KEY");
    keys.add(entry.operationKey);
  }
  assertChronicleResourceLimits(document);
  return document;
}

function lockPath(filePath) { return `${filePath}.lock`; }

function processIsAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try { process.kill(pid, 0); return true; }
  catch (error) { return error?.code === "EPERM"; }
}

// Directory experiment. All operations assume cooperating writers in a trusted
// private parent. No concurrent mixed versions or automatic lock recovery.
function unknownOwner() { return fail("NEXO_CHRONICLE_LOCK_STATE_UNKNOWN"); }

// A directory contains zero or one entry. Stop at the first contradiction.
// A null result represents an absent name, never a usable owner.
async function onlyEntry(fsModule, name) {
  const dir = await fsModule.opendir(name, { bufferSize: 1 });
  try {
    const first = await dir.read();
    if (first && await dir.read()) throw unknownOwner();
    return first;
  } finally {
    await dir.close();
  }
}

async function readLockOwner(fsModule, lock) {
  if (!(await fsModule.lstat(lock)).isDirectory()) throw unknownOwner();
  const slot = await onlyEntry(fsModule, lock);
  if (!slot) throw fail("ENOENT");
  if (slot.name !== "owner.json") throw unknownOwner();
  const owner = path.join(lock, "owner.json");
  if (slot.isFile()) {
    // Legacy data is diagnostic only. Ignore any supplied format discriminator.
    const legacy = JSON.parse(await readUtf8FileBounded(
      fsModule, owner, NEXO_RESOURCE_LIMITS.lockOwnerBytes,
      "NEXO_CHRONICLE_LOCK_STATE_UNKNOWN"
    ));
    return { pid: legacy?.pid, token: legacy?.token, directory: false };
  }
  if (!slot.isDirectory()) throw unknownOwner();
  const marker = await onlyEntry(fsModule, owner);
  if (!marker) throw fail("ENOENT");
  const match = /^v2-([1-9][0-9]{0,9})-([a-f0-9]{32})$/.exec(marker.name);
  if (!marker.isDirectory() || !match || match[0] !== marker.name ||
      Number(match[1]) > 2147483647 ||
      Buffer.byteLength(marker.name) > NEXO_RESOURCE_LIMITS.lockOwnerBytes) throw unknownOwner();
  if (await onlyEntry(fsModule, path.join(owner, marker.name))) throw unknownOwner();
  return { pid: Number(match[1]), token: marker.name.slice(3), directory: true };
}

async function publishLockOwner(fsModule, lock, token) {
  const owner = path.join(lock, "owner.json");
  try {
    // Reserve the fixed slot exclusively, including against a legacy file.
    await fsModule.mkdir(owner, { mode: 0o700 });
  } catch (error) {
    if (error?.code === "EEXIST" || error?.code === "ENOENT") throw unknownOwner();
    // Only a provably empty outer directory can be removed here.
    try { await fsModule.rmdir(lock); }
    catch { throw unknownOwner(); }
    throw fail("NEXO_CHRONICLE_LOCK_ACQUISITION_FAILED");
  }
  try {
    // The entire identity is a single name. Never build it byte by byte.
    await fsModule.mkdir(path.join(owner, "v2-" + token), { mode: 0o700 });
    const published = await readLockOwner(fsModule, lock);
    if (!published.directory || published.token !== token) throw unknownOwner();
  } catch {
    // Ambiguous responses and collisions are never outer mkdir contention.
    throw unknownOwner();
  }
}

async function waitForLockRetry(deadlineAt, timeoutCode) {
  const remainingMs = remainingNexoLockWaitMs(deadlineAt);
  if (remainingMs <= 0) throw fail(timeoutCode);
  await new Promise(resolve => setTimeout(resolve, Math.min(LOCK_RETRY_MS, remainingMs)));
}

async function acquireLock(fsModule, filePath, deadlineAt, timeoutCode) {
  const lock = lockPath(filePath);
  const token = String(process.pid) + "-" + randomBytes(16).toString("hex");
  while (true) {
    if (nexoLockDeadlineExpired(deadlineAt)) throw fail(timeoutCode);
    try {
      await fsModule.mkdir(lock, { mode: 0o700 });
      await publishLockOwner(fsModule, lock, token);
      const release = async () => {
        const owner = await readLockOwner(fsModule, lock).catch(() => null);
        if (!owner?.directory || owner.token !== token) return { status: "not_owned" };
        try {
          // No recursive deletion or retry after an ambiguous result.
          const slot = path.join(lock, "owner.json");
          await fsModule.rmdir(path.join(slot, "v2-" + token));
          await fsModule.rmdir(slot);
          await fsModule.rmdir(lock);
          return { status: "released" };
        } catch (error) {
          return {
            status: "failed",
            code: error?.code ?? "NEXO_CHRONICLE_LOCK_RELEASE_FAILED"
          };
        }
      };
      if (nexoLockDeadlineExpired(deadlineAt)) {
        const timeout = fail(timeoutCode);
        timeout.lockRelease = await release();
        throw timeout;
      }
      return release;
    } catch (error) {
      if (error?.code !== "EEXIST") throw error;
      let owner;
      try {
        owner = await readLockOwner(fsModule, lock);
      } catch (readError) {
        // Only an absent slot or marker may be in transition. Never
        // retry a present but empty, malformed, oversized or unreadable owner.
        if (readError?.code !== "ENOENT") throw fail("NEXO_CHRONICLE_LOCK_STATE_UNKNOWN");
        await waitForLockRetry(deadlineAt, timeoutCode);
        continue;
      }
      if (!owner || typeof owner !== "object" || Array.isArray(owner) ||
          !Number.isSafeInteger(owner.pid) || owner.pid <= 0 ||
          typeof owner.token !== "string" || !owner.token.trim()) {
        throw fail("NEXO_CHRONICLE_LOCK_STATE_UNKNOWN");
      }
      let age;
      try { age = Date.now() - (await fsModule.stat(lock)).mtimeMs; }
      catch (error) {
        // The owner may have released the lock after mkdir returned EEXIST.
        // Retry that race; other inspection errors make lock state unknown.
        if (error?.code === "ENOENT") continue;
        throw fail("NEXO_CHRONICLE_LOCK_STATE_UNKNOWN");
      }
      const stale = age > LOCK_STALE_MS && (!owner || !processIsAlive(Number(owner.pid)));
      if (stale) {
        // Reclaiming by check-then-rm is racy: another process may replace the
        // lock between the stale check and removal. Fail closed and require
        // explicit operator recovery rather than deleting a possibly new lock.
        throw fail("NEXO_CHRONICLE_LOCK_STALE_RECOVERY_REQUIRED");
      }
      await waitForLockRetry(deadlineAt, timeoutCode);
    }
  }
}

async function readDocument(fsModule, filePath) {
  let raw;
  try { raw = await readUtf8FileBounded(fsModule, filePath, NEXO_RESOURCE_LIMITS.chronicleDocumentBytes, "NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED"); }
  catch (error) {
    throw fail(error?.code === "ENOENT" ? "NEXO_CHRONICLE_NOT_FOUND" : error?.code === "NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED" ? error.code : "NEXO_CHRONICLE_READ_FAILED");
  }
  let parsed;
  try { parsed = JSON.parse(raw); }
  catch { throw fail("NEXO_CHRONICLE_INVALID_JSON"); }
  return validateDocument(parsed);
}

async function removeStaleTemporaryFiles(fsModule, filePath) {
  const directory = path.dirname(filePath);
  const baseName = path.basename(filePath);
  const legacyPrefix = `${baseName}.tmp-`;
  const stableTempName = `${baseName}.tmp`;
  const temporaryPaths = [];
  let entryCount = 0;
  let directoryHandle;
  try {
    directoryHandle = await fsModule.opendir(directory);
    for await (const entry of directoryHandle) {
      entryCount += 1;
      if (entryCount > NEXO_RESOURCE_LIMITS.temporaryDirectoryEntries) {
        throw fail("NEXO_TEMPORARY_DIRECTORY_ENTRY_LIMIT_EXCEEDED");
      }
      if (!entry.isFile() || (entry.name !== stableTempName && !entry.name.startsWith(legacyPrefix))) continue;
      temporaryPaths.push(path.join(directory, entry.name));
      if (temporaryPaths.length > NEXO_RESOURCE_LIMITS.staleTemporaryFiles) {
        throw fail("NEXO_STALE_TEMPORARY_FILE_LIMIT_EXCEEDED");
      }
    }
  } finally {
    if (directoryHandle) await directoryHandle.close().catch(() => {});
  }
  // Finish the bounded scan before deleting any candidate.
  for (const temporaryPath of temporaryPaths) {
    await fsModule.rm(temporaryPath, { force: true });
  }
}

async function writeDocument(fsModule, filePath, document) {
  assertChronicleResourceLimits(document);
  if (serializedUtf8Bytes(document) > NEXO_RESOURCE_LIMITS.chronicleDocumentBytes) {
    throw fail("NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED");
  }
  const temp = `${filePath}.tmp`;
  let tempWriteStarted = false;
  try {
    await removeStaleTemporaryFiles(fsModule, filePath);
    tempWriteStarted = true;
    await fsModule.writeFile(temp, JSON.stringify(document, null, 2) + "\n", "utf8");
    await fsModule.rename(temp, filePath);
  } catch (error) {
    if (tempWriteStarted) await fsModule.rm(temp, { force: true }).catch(() => {});
    throw error;
  }
}

/**
 * Nexo-owned durable history, separate from the operational continuity journal.
 * This local store does not claim fsync/power-loss durability or rollback protection.
 * Missing state is never silently initialized by read or append.
 * filePath is trusted configuration, not a sandbox boundary: callers must use a
 * trusted local directory and prevent untrusted processes from mutating paths or
 * lock entries. Symlink/path-attack resistance is not claimed.
 */
export function createNexoChronicleStore(options = {}) {
  if (!options || typeof options !== "object" || Array.isArray(options)) throw fail("NEXO_CHRONICLE_PATH_REQUIRED");
  let optionsPrototype;
  const optionValues = {};
  try {
    optionsPrototype = Object.getPrototypeOf(options);
    for (const key of ["filePath", "fsModule", "lockDeadline", "lockWaitMs"]) {
      const descriptor = Object.getOwnPropertyDescriptor(options, key);
      if (!descriptor) continue;
      if (!descriptor.enumerable || !("value" in descriptor)) throw fail(key === "filePath" ? "NEXO_CHRONICLE_PATH_REQUIRED" : "NEXO_STORE_OPTIONS_INVALID");
      optionValues[key] = descriptor.value;
    }
  } catch (error) {
    if (error?.code === "NEXO_CHRONICLE_PATH_REQUIRED" || error?.code === "NEXO_STORE_OPTIONS_INVALID") throw error;
    throw fail("NEXO_STORE_OPTIONS_INVALID");
  }
  if (optionsPrototype !== Object.prototype && optionsPrototype !== null) throw fail("NEXO_STORE_OPTIONS_INVALID");
  const filePath = optionValues.filePath;
  const fsModule = optionValues.fsModule === undefined ? fs : optionValues.fsModule;
  const lockDeadline = optionValues.lockDeadline === undefined ? null : optionValues.lockDeadline;
  const lockWaitMs = optionValues.lockWaitMs === undefined ? NEXO_DEFAULT_LOCK_WAIT_MS : optionValues.lockWaitMs;
  if (typeof filePath !== "string" || !filePath.trim()) throw fail("NEXO_CHRONICLE_PATH_REQUIRED");
  if (lockDeadline == null && (typeof lockWaitMs !== "number" || !Number.isFinite(lockWaitMs) || lockWaitMs <= 0)) {
    throw fail("NEXO_LOCK_WAIT_BUDGET_INVALID");
  }

  async function loadCurrent() {
    const document = await readDocument(fsModule, filePath);
    return { status: "loaded", storeRevision: document.storeRevision, entries: structuredClone(document.entries) };
  }

  async function initialize() {
    const deadlineAt = resolveNexoLockDeadline(lockDeadline, lockWaitMs);
    let release;
    try {
      release = await acquireLock(fsModule, filePath, deadlineAt, "NEXO_CHRONICLE_LOCK_ACQUISITION_TIMEOUT");
    } catch (error) {
      if (error?.code === "NEXO_CHRONICLE_LOCK_ACQUISITION_TIMEOUT") {
        return { status: "blocked", code: error.code, phase: "lock_acquisition", writeStarted: false, ...(error.lockRelease ? { lockRelease: error.lockRelease } : {}) };
      }
      // Lock acquisition happens before any Chronicle initialization write.
      // Normalize filesystem failures at the store boundary instead of leaking
      // raw OS codes through the public Nexo application result.
      if (error?.code === "ENOENT" || error?.code === "ENOTDIR") {
        return { status: "blocked", code: "NEXO_CHRONICLE_PARENT_PATH_UNAVAILABLE" };
      }
      return {
        status: "blocked",
        code: error?.code ?? "NEXO_CHRONICLE_LOCK_ACQUISITION_FAILED"
      };
    }
    let result;
    let lockRelease;
    try {
      result = await (async () => {
        try {
          await fsModule.access(filePath);
          return { status: "conflict", code: "NEXO_CHRONICLE_ALREADY_EXISTS" };
        } catch (error) {
          if (error?.code !== "ENOENT") return { status: "unknown", code: "NEXO_CHRONICLE_ACCESS_UNKNOWN" };
        }
        const document = { schema: NEXO_CHRONICLE_SCHEMA, schemaVersion: NEXO_CHRONICLE_VERSION, storeRevision: 0, entries: [] };
        try {
          await writeDocument(fsModule, filePath, document);
          return { status: "committed", storeRevision: 0, entries: [] };
        } catch {
          try {
            const observed = await readDocument(fsModule, filePath);
            if (observed.storeRevision === 0 && observed.entries.length === 0) return { status: "committed", storeRevision: 0, entries: [] };
          } catch {}
          return { status: "unknown", code: "NEXO_CHRONICLE_INITIALIZE_OUTCOME_UNKNOWN" };
        }
      })();
    } finally {
      lockRelease = await release();
    }
    if (lockRelease?.status === "failed" || lockRelease?.status === "not_owned") {
      return {
        status: "blocked",
        code: "NEXO_CHRONICLE_LOCK_RELEASE_FAILED",
        persistenceStatus: result?.status ?? "unknown",
        ...(Number.isSafeInteger(result?.storeRevision) ? { storeRevision: result.storeRevision } : {}),
        lockRelease
      };
    }
    return result;
  }

  async function append({ operationKey, content } = {}) {
    if (typeof operationKey !== "string" || !operationKey.trim() ||
        typeof content !== "string" || !content.trim()) {
      return { status: "blocked", code: "NEXO_CHRONICLE_ENTRY_INVALID" };
    }
    try { assertUtf8ByteLimit(content, NEXO_RESOURCE_LIMITS.chronicleEntryBytes, "NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED"); }
    catch (error) { return { status: "blocked", code: error?.code ?? "NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED" }; }
    const deadlineAt = resolveNexoLockDeadline(lockDeadline, lockWaitMs);
    let release;
    try {
      release = await acquireLock(fsModule, filePath, deadlineAt, "NEXO_CHRONICLE_LOCK_ACQUISITION_TIMEOUT");
    } catch (error) {
      if (error?.code === "NEXO_CHRONICLE_LOCK_ACQUISITION_TIMEOUT") {
        return { status: "blocked", code: error.code, phase: "lock_acquisition", writeStarted: false, ...(error.lockRelease ? { lockRelease: error.lockRelease } : {}) };
      }
      if (error?.code === "ENOENT" || error?.code === "ENOTDIR") {
        return { status: "blocked", code: "NEXO_CHRONICLE_PARENT_PATH_UNAVAILABLE" };
      }
      throw error;
    }
    let result;
    let lockRelease;
    try {
      result = await (async () => {
        let current;
        try { current = await readDocument(fsModule, filePath); }
        catch (error) { return { status: "blocked", code: error?.code ?? "NEXO_CHRONICLE_READ_FAILED" }; }

        const existing = current.entries.find(entry => entry.operationKey === operationKey);
        if (existing) {
          if (existing.content !== content) return { status: "conflict", code: "NEXO_CHRONICLE_OPERATION_CONTENT_CONFLICT" };
          return { status: "already_present", storeRevision: current.storeRevision, entry: structuredClone(existing) };
        }

        if (current.storeRevision === Number.MAX_SAFE_INTEGER) {
          return {
            status: "blocked",
            code: "NEXO_CHRONICLE_REVISION_EXHAUSTED",
            storeRevision: current.storeRevision
          };
        }

        const candidate = {
          schema: NEXO_CHRONICLE_SCHEMA,
          schemaVersion: NEXO_CHRONICLE_VERSION,
          storeRevision: current.storeRevision + 1,
          entries: [...current.entries, { operationKey, content }]
        };
        try { assertChronicleResourceLimits(candidate); }
        catch (error) {
          return {
            status: "blocked",
            code: error?.code ?? "NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED",
            storeRevision: current.storeRevision
          };
        }
        try {
          await writeDocument(fsModule, filePath, candidate);
          return { status: "committed", storeRevision: candidate.storeRevision, entry: { operationKey, content } };
        } catch {
          try {
            const observed = await readDocument(fsModule, filePath);
            const matches = observed.entries.filter(entry => entry.operationKey === operationKey);
            if (observed.storeRevision === candidate.storeRevision &&
                JSON.stringify(observed.entries) === JSON.stringify(candidate.entries)) {
              return {
                status: "committed",
                storeRevision: observed.storeRevision,
                entry: structuredClone(matches[0]),
                recoveredAfterWriteError: true
              };
            }
            if (matches.length === 1 && matches[0].content !== content) {
              return { status: "conflict", code: "NEXO_CHRONICLE_OPERATION_CONTENT_CONFLICT" };
            }
            return { status: "unknown", code: "NEXO_CHRONICLE_APPEND_OUTCOME_UNKNOWN" };
          } catch {}
          return { status: "unknown", code: "NEXO_CHRONICLE_APPEND_OUTCOME_UNKNOWN" };
        }
      })();
    } finally {
      lockRelease = await release();
    }
    if (lockRelease?.status === "failed" || lockRelease?.status === "not_owned") {
      return {
        status: "blocked",
        code: "NEXO_CHRONICLE_LOCK_RELEASE_FAILED",
        persistenceStatus: result?.status ?? "unknown",
        ...(Number.isSafeInteger(result?.storeRevision) ? { storeRevision: result.storeRevision } : {}),
        lockRelease
      };
    }
    return result;
  }

  return Object.freeze({ initialize, loadCurrent, append });
}

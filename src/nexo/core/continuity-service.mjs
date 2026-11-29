import { createNexoContinuityStore } from "./continuity-store.mjs";
import { NEXO_DEFAULT_LOCK_WAIT_MS } from "./lock-deadline.mjs";
import { createNexoContinuityOwner } from "./continuity-owner.mjs";

/**
 * Open the independent Nexo operational store.
 *
 * Legacy memory is imported only when the separate store does not exist.
 * Once the store exists, it is the canonical operational-continuity source;
 * legacy copies are not merged or dual-written. Empty bootstrap is permitted
 * only when the caller has independently established that no prior world-state
 * file exists.
 */
function continuityServiceError(code) {
  const error = new Error(code);
  error.code = code;
  return error;
}

function readContinuityServiceOptions(options) {
  if (options === undefined) options = {};
  if (!options || typeof options !== "object" || Array.isArray(options)) {
    throw continuityServiceError("NEXO_CONTINUITY_STORE_PATH_REQUIRED");
  }
  let prototype;
  try { prototype = Object.getPrototypeOf(options); }
  catch { throw continuityServiceError("NEXO_STORE_OPTIONS_INVALID"); }
  if (prototype !== Object.prototype && prototype !== null) throw continuityServiceError("NEXO_STORE_OPTIONS_INVALID");
  const allowed = ["filePath", "effectVerifiers", "lockDeadline", "lockWaitMs"];
  let keys;
  try { keys = Reflect.ownKeys(options); }
  catch { throw continuityServiceError("NEXO_STORE_OPTIONS_INVALID"); }
  if (keys.some(key => typeof key !== "string" || !allowed.includes(key))) throw continuityServiceError("NEXO_STORE_OPTIONS_INVALID");
  const values = Object.create(null);
  for (const key of allowed) {
    let descriptor;
    try { descriptor = Object.getOwnPropertyDescriptor(options, key); }
    catch { throw continuityServiceError("NEXO_STORE_OPTIONS_INVALID"); }
    if (!descriptor) continue;
    if (!descriptor.enumerable || !("value" in descriptor)) {
      throw continuityServiceError(key === "filePath" ? "NEXO_CONTINUITY_STORE_PATH_REQUIRED" : "NEXO_STORE_OPTIONS_INVALID");
    }
    values[key] = descriptor.value;
  }
  return {
    filePath: values.filePath,
    effectVerifiers: values.effectVerifiers === undefined ? {} : values.effectVerifiers,
    lockDeadline: values.lockDeadline === undefined ? null : values.lockDeadline,
    lockWaitMs: values.lockWaitMs === undefined ? NEXO_DEFAULT_LOCK_WAIT_MS : values.lockWaitMs
  };
}

export { preflightNexoContinuityBootstrap } from "./continuity-bootstrap-contract.mjs";

export async function openNexoContinuityOwner(options = {}) {
  const { filePath, effectVerifiers, lockDeadline, lockWaitMs } = readContinuityServiceOptions(options);
  const store = createNexoContinuityStore({ filePath, lockDeadline, lockWaitMs });
  let current;
  try {
    current = await store.loadCurrent();
  } catch (error) {
    if (error?.code === "NEXO_CONTINUITY_STORE_NOT_FOUND") {
      throw continuityServiceError("NEXO_CONTINUITY_INITIAL_STATE_UNKNOWN");
    }
    throw error;
  }
  return Object.freeze({ store, owner: createNexoContinuityOwner({ store, effectVerifiers }), current });
}

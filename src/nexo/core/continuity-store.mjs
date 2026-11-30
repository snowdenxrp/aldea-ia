import { createNexoContinuityStoreInternal } from "./continuity-store-internal.mjs";
export { NEXO_CONTINUITY_STORE_SCHEMA, NEXO_CONTINUITY_STORE_VERSION } from "./continuity-store-internal.mjs";

function storeFacadeError(code) {
  const error = new Error(code);
  error.code = code;
  return error;
}

function readStoreFacadeOptions(options) {
  if (options === undefined) options = {};
  if (!options || typeof options !== "object" || Array.isArray(options)) {
    throw storeFacadeError("NEXO_CONTINUITY_STORE_PATH_REQUIRED");
  }
  let prototype;
  try { prototype = Object.getPrototypeOf(options); }
  catch { throw storeFacadeError("NEXO_STORE_OPTIONS_INVALID"); }
  if (prototype !== Object.prototype && prototype !== null) {
    throw storeFacadeError("NEXO_STORE_OPTIONS_INVALID");
  }
  const allowed = new Set(["filePath", "lockDeadline", "lockWaitMs"]);
  const values = Object.create(null);
  let keys;
  try { keys = Reflect.ownKeys(options); }
  catch { throw storeFacadeError("NEXO_STORE_OPTIONS_INVALID"); }
  for (const key of keys) {
    if (typeof key !== "string" || !allowed.has(key)) {
      throw storeFacadeError("NEXO_STORE_OPTIONS_INVALID");
    }
    let descriptor;
    try { descriptor = Object.getOwnPropertyDescriptor(options, key); }
    catch { throw storeFacadeError("NEXO_STORE_OPTIONS_INVALID"); }
    if (!descriptor || !descriptor.enumerable || !("value" in descriptor)) {
      throw storeFacadeError(key === "filePath"
        ? "NEXO_CONTINUITY_STORE_PATH_REQUIRED"
        : "NEXO_STORE_OPTIONS_INVALID");
    }
    values[key] = descriptor.value;
  }
  return values;
}

/** Production facade: load/commit only; filesystem injection remains test-internal. */
export function createNexoContinuityStore(options = {}) {
  const safeOptions = readStoreFacadeOptions(options);
  const store = createNexoContinuityStoreInternal(safeOptions);
  return Object.freeze({ loadCurrent: store.loadCurrent, commitIfCurrent: store.commitIfCurrent });
}

import fs from "node:fs/promises";
import path from "node:path";
function continuityServiceError(code) {
  const error = new Error(code);
  error.code = code;
  return error;
}
function readBootstrapOptions(options) {
  if (!options || typeof options !== "object" || Array.isArray(options)) throw continuityServiceError("NEXO_CONTINUITY_BOOTSTRAP_OPTIONS_INVALID");
  let prototype;
  try { prototype = Object.getPrototypeOf(options); } catch { throw continuityServiceError("NEXO_CONTINUITY_BOOTSTRAP_OPTIONS_INVALID"); }
  if (prototype !== Object.prototype && prototype !== null) throw continuityServiceError("NEXO_CONTINUITY_BOOTSTRAP_OPTIONS_INVALID");
  const allowed = new Set(["root", "relativePath", "expectedDestination", "lockDeadline", "lockWaitMs"]);
  const values = Object.create(null);
  let keys;
  try { keys = Reflect.ownKeys(options); } catch { throw continuityServiceError("NEXO_CONTINUITY_BOOTSTRAP_OPTIONS_INVALID"); }
  for (const key of keys) {
    if (typeof key !== "string" || !allowed.has(key)) throw continuityServiceError("NEXO_CONTINUITY_BOOTSTRAP_OPTIONS_INVALID");
    let descriptor;
    try { descriptor = Object.getOwnPropertyDescriptor(options, key); } catch { throw continuityServiceError("NEXO_CONTINUITY_BOOTSTRAP_OPTIONS_INVALID"); }
    if (!descriptor || !descriptor.enumerable || !("value" in descriptor)) throw continuityServiceError("NEXO_CONTINUITY_BOOTSTRAP_OPTIONS_INVALID");
    values[key] = descriptor.value;
  }
  return values;
}

export async function resolveNexoContinuityBootstrapInputs(options) {
  const values = readBootstrapOptions(options);
  const root = values.root;
  const relativePath = values.relativePath;
  if (typeof root !== "string" || !root.trim() || !path.isAbsolute(root) || root.includes(String.fromCharCode(0))) {
    throw continuityServiceError("NEXO_CONTINUITY_BOOTSTRAP_ROOT_INVALID");
  }
  if (typeof relativePath !== "string" || !relativePath.trim() || path.isAbsolute(relativePath) ||
      relativePath.includes(String.fromCharCode(0)) || path.normalize(relativePath) !== relativePath ||
      relativePath === "." || relativePath === ".." || relativePath.startsWith(".." + path.sep)) {
    throw continuityServiceError("NEXO_CONTINUITY_BOOTSTRAP_RELATIVE_PATH_INVALID");
  }
  const lexicalRoot = path.resolve(root);
  let rootStat;
  try { rootStat = await fs.lstat(lexicalRoot); } catch { throw continuityServiceError("NEXO_CONTINUITY_BOOTSTRAP_ROOT_UNAVAILABLE"); }
  if (rootStat.isSymbolicLink()) throw continuityServiceError("NEXO_CONTINUITY_BOOTSTRAP_PATH_SYMLINK");
  if (!rootStat.isDirectory()) throw continuityServiceError("NEXO_CONTINUITY_BOOTSTRAP_ROOT_INVALID");
  let resolvedRoot;
  try { resolvedRoot = await fs.realpath(lexicalRoot); } catch { throw continuityServiceError("NEXO_CONTINUITY_BOOTSTRAP_ROOT_UNAVAILABLE"); }
  const relativeDirectory = path.dirname(relativePath);
  let parentDirectory = resolvedRoot;
  if (relativeDirectory !== ".") {
    for (const segment of relativeDirectory.split(path.sep)) {
      parentDirectory = path.join(parentDirectory, segment);
      let parentStat;
      try { parentStat = await fs.lstat(parentDirectory); } catch { throw continuityServiceError("NEXO_CONTINUITY_BOOTSTRAP_PARENT_STATE_UNKNOWN"); }
      if (parentStat.isSymbolicLink()) throw continuityServiceError("NEXO_CONTINUITY_BOOTSTRAP_PATH_SYMLINK");
      if (!parentStat.isDirectory()) throw continuityServiceError("NEXO_CONTINUITY_BOOTSTRAP_PARENT_STATE_UNKNOWN");
    }
  }
  const filePath = path.resolve(resolvedRoot, relativePath);
  const relativeDestination = path.relative(resolvedRoot, filePath);
  if (!relativeDestination || relativeDestination === ".." || relativeDestination.startsWith(".." + path.sep) || path.isAbsolute(relativeDestination)) {
    throw continuityServiceError("NEXO_CONTINUITY_BOOTSTRAP_DESTINATION_OUTSIDE_ROOT");
  }
  const baseName = path.basename(filePath);
  let parentEntries;
  try { parentEntries = await fs.readdir(parentDirectory, { withFileTypes: true }); }
  catch { throw continuityServiceError("NEXO_CONTINUITY_BOOTSTRAP_PARENT_STATE_UNKNOWN"); }
  if (parentEntries.some(entry => entry.name === baseName + ".tmp" || entry.name.startsWith(baseName + ".tmp-"))) {
    throw continuityServiceError("NEXO_CONTINUITY_BOOTSTRAP_TEMPORARY_STATE_UNKNOWN");
  }
  return { values, destination: Object.freeze({ root: resolvedRoot, relativePath, filePath }) };
}

/**
 * Read-only preflight. It neither creates nor reserves filesystem objects.
 * Bootstrap resolves and validates the same root/path contract again before
 * calling the store's exclusive initializer.
 */
export async function preflightNexoContinuityBootstrap(options = {}) {
  const { destination } = await resolveNexoContinuityBootstrapInputs(options);
  try {
    await fs.lstat(destination.filePath);
    throw continuityServiceError("NEXO_CONTINUITY_BOOTSTRAP_DESTINATION_EXISTS");
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }
  try {
    await fs.lstat(destination.filePath + ".lock");
    throw continuityServiceError("NEXO_CONTINUITY_BOOTSTRAP_LOCK_STATE_UNKNOWN");
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }
  return Object.freeze({ status: "prepared", destination });
}


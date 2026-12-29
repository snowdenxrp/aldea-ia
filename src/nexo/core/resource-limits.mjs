import fs from "node:fs/promises";

export const NEXO_RESOURCE_LIMITS = Object.freeze({
  chronicleEntryBytes: 256 * 1024,
  chronicleEntries: 10_000,
  chronicleDocumentBytes: 32 * 1024 * 1024,
  continuityCollections: Object.freeze({
    missions: 10_000,
    attempts: 20_000,
    doNotRepeat: 20_000,
    executions: 10_000,
    effectJournal: 20_000
  }),
  continuityDocumentBytes: 16 * 1024 * 1024,
  stdinBytes: 256 * 1024,
  missionPreviewInputBytes: 4 * 1024 * 1024,
  lockOwnerBytes: 4 * 1024,
  temporaryDirectoryEntries: 10_000,
  staleTemporaryFiles: 4_096
});

function limitError(code) {
  const error = new Error(code);
  error.code = code;
  return error;
}

/**
 * Read at most maxBytes + 1 raw bytes before UTF-8 decoding. The extra byte
 * distinguishes an exact-limit file from an oversized one without loading the
 * rest of an untrusted file into memory.
 */
export async function readUtf8FileBounded(fsModule = fs, filePath, maxBytes, limitCode) {
  if (!Number.isSafeInteger(maxBytes) || maxBytes < 0) {
    throw limitError("NEXO_RESOURCE_LIMIT_CONFIGURATION_INVALID");
  }
  const chunks = [];
  let total = 0;
  let handle;
  try {
    handle = await fsModule.open(filePath, "r");
    while (true) {
      const remainingWithSentinel = maxBytes + 1 - total;
      const buffer = Buffer.alloc(Math.min(64 * 1024, remainingWithSentinel));
      const { bytesRead } = await handle.read(buffer, 0, buffer.length, null);
      if (bytesRead === 0) break;
      total += bytesRead;
      if (total > maxBytes) throw limitError(limitCode);
      chunks.push(Buffer.from(buffer.subarray(0, bytesRead)));
    }
  } finally {
    if (handle) await handle.close();
  }
  return Buffer.concat(chunks, total).toString("utf8");
}

// Match JSON.stringify(value, null, 2) plus LF for the stores' plain data.
// Keep only ancestor frames and object keys. Never encode the whole candidate
// to find out whether it fits. The writer still owns the final serialization.
function measureStoreJson(value, maxBytes, limitCode) {
  let bytes = 0;
  const stack = [];
  const active = new Set();

  function add(size) {
    bytes += size;
    if (bytes > maxBytes) throw limitError(limitCode);
  }

  function quoted(text) {
    add(2); // enclosing quotes
    for (let start = 0; start < text.length;) {
      let end = Math.min(start + 4096, text.length);
      // A split pair would become two escaped lone surrogates.
      if (end < text.length) {
        const last = text.charCodeAt(end - 1);
        if (last >= 0xd800 && last <= 0xdbff) end--;
      }
      const part = JSON.stringify(text.slice(start, end));
      add(Buffer.byteLength(part, "utf8") - 2);
      start = end;
    }
  }

  function omitted(item) {
    return item === undefined || typeof item === "function" || typeof item === "symbol";
  }

  function visit(item) {
    if (typeof item === "string") return quoted(item);
    if (item === null || typeof item !== "object") {
      // JSON scalars other than strings contain ASCII only.
      return add(JSON.stringify(item).length);
    }
    if (active.has(item)) throw new TypeError("Circular store data");
    const array = Array.isArray(item);
    const prototype = Object.getPrototypeOf(item);
    if ((!array && prototype !== Object.prototype && prototype !== null) ||
        typeof item.toJSON === "function") {
      throw new TypeError("Expected plain JSON store data");
    }
    add(2); // opening and closing bracket or brace
    active.add(item);
    const keys = array ? null : Object.keys(item);
    stack.push({ item, keys, length: array ? item.length : keys.length, index: 0, first: true });
  }

  add(1); // final LF
  if (omitted(value)) return bytes + "undefined".length;
  visit(value);
  while (stack.length) {
    const frame = stack[stack.length - 1];
    if (frame.index === frame.length) {
      active.delete(frame.item);
      stack.pop();
      continue;
    }
    const index = frame.index++;
    const key = frame.keys ? frame.keys[index] : index;
    const child = frame.item[key];
    if (frame.keys && omitted(child)) continue;
    if (frame.first) {
      add(1 + 2 * (stack.length - 1)); // newline and indent before closing delimiter
      frame.first = false;
    } else {
      add(1); // comma
    }
    add(1 + 2 * stack.length); // newline and indent before each member
    if (frame.keys) {
      quoted(key);
      add(2); // colon and space
    }
    visit(omitted(child) ? null : child);
  }
  return bytes;
}

export function serializedUtf8Bytes(value) {
  return measureStoreJson(value, Infinity);
}

export function assertUtf8ByteLimit(value, maxBytes, code) {
  if (Buffer.byteLength(value, "utf8") > maxBytes) throw limitError(code);
}

export function assertContinuityResourceLimits(snapshot, storeRevision = 0) {
  for (const [key, max] of Object.entries(NEXO_RESOURCE_LIMITS.continuityCollections)) {
    if (!Array.isArray(snapshot?.[key]) || snapshot[key].length > max) {
      throw limitError("NEXO_CONTINUITY_STORE_RESOURCE_LIMIT_EXCEEDED");
    }
  }
  measureStoreJson({
    schema: "NEXO_CONTINUITY_STORE",
    schemaVersion: 1,
    storeRevision,
    snapshot
  }, NEXO_RESOURCE_LIMITS.continuityDocumentBytes, "NEXO_CONTINUITY_STORE_RESOURCE_LIMIT_EXCEEDED");
}

export function assertChronicleResourceLimits(document) {
  if (!Array.isArray(document?.entries) ||
      document.entries.length > NEXO_RESOURCE_LIMITS.chronicleEntries) {
    throw limitError("NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED");
  }
  measureStoreJson(document, NEXO_RESOURCE_LIMITS.chronicleDocumentBytes, "NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED");
}

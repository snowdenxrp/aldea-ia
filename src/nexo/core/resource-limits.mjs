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

/**
 * Read a bounded lock-owner record while preserving the distinction between
 * an absent path at open time and every other I/O failure. ENOENT is
 * not_found only when open() itself confirms that the owner record is absent;
 * read/close/size failures remain unknown.
 */
export async function readUtf8FileBoundedWithOpenDisposition(
  fsModule = fs, filePath, maxBytes, limitCode
) {
  if (!Number.isSafeInteger(maxBytes) || maxBytes < 0) {
    return { status: "unknown", code: "NEXO_RESOURCE_LIMIT_CONFIGURATION_INVALID" };
  }

  let handle;
  try {
    handle = await fsModule.open(filePath, "r");
  } catch (error) {
    return error?.code === "ENOENT"
      ? { status: "not_found" }
      : { status: "unknown", code: error?.code ?? "NEXO_RESOURCE_READ_FAILED" };
  }

  const chunks = [];
  let total = 0;
  let readFailed = false;
  let readFailureCode;
  try {
    while (true) {
      const remainingWithSentinel = maxBytes + 1 - total;
      const buffer = Buffer.alloc(Math.min(64 * 1024, remainingWithSentinel));
      const { bytesRead } = await handle.read(buffer, 0, buffer.length, null);
      if (bytesRead === 0) break;
      total += bytesRead;
      if (total > maxBytes) {
        readFailed = true;
        readFailureCode = limitCode;
        break;
      }
      chunks.push(Buffer.from(buffer.subarray(0, bytesRead)));
    }
  } catch (error) {
    readFailed = true;
    readFailureCode = error?.code ?? "NEXO_RESOURCE_READ_FAILED";
  }

  let closeFailed = false;
  let closeFailureCode;
  try {
    await handle.close();
  } catch (error) {
    closeFailed = true;
    closeFailureCode = error?.code ?? "NEXO_RESOURCE_CLOSE_FAILED";
  }

  if (readFailed || closeFailed) {
    return {
      status: "unknown",
      code: readFailureCode ?? closeFailureCode ?? "NEXO_RESOURCE_READ_FAILED"
    };
  }

  return { status: "read", value: Buffer.concat(chunks, total).toString("utf8") };
}

export function serializedUtf8Bytes(value) {
  return Buffer.byteLength(JSON.stringify(value, null, 2) + "\n", "utf8");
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
  if (serializedUtf8Bytes({
    schema: "NEXO_CONTINUITY_STORE",
    schemaVersion: 1,
    storeRevision,
    snapshot
  }) > NEXO_RESOURCE_LIMITS.continuityDocumentBytes) {
    throw limitError("NEXO_CONTINUITY_STORE_RESOURCE_LIMIT_EXCEEDED");
  }
}

export function assertChronicleResourceLimits(document) {
  if (!Array.isArray(document?.entries) ||
      document.entries.length > NEXO_RESOURCE_LIMITS.chronicleEntries ||
      serializedUtf8Bytes(document) > NEXO_RESOURCE_LIMITS.chronicleDocumentBytes) {
    throw limitError("NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED");
  }
}

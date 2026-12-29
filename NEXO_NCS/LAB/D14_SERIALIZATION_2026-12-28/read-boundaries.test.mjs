import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import {
  NEXO_RESOURCE_LIMITS,
  readUtf8FileBounded
} from "../../../src/nexo/core/resource-limits.mjs";

// Isolated UTF-8 text fixtures; no runtime, store or user data.
const hash = value => createHash("sha256").update(value, "utf8").digest("hex");
const limitCode = "D14_SYNTHETIC_FILE_LIMIT_EXCEEDED";
const profiles = [
  ["Continuity-size", 16 * 1024 * 1024, NEXO_RESOURCE_LIMITS.continuityDocumentBytes],
  ["Chronicle-size", 32 * 1024 * 1024, NEXO_RESOURCE_LIMITS.chronicleDocumentBytes]
];

for (const [name, expectedLimit, actualLimit] of profiles) {
  for (const delta of [-1, 0, 1]) {
    const size = expectedLimit + delta;
    test(`${name}: ${size} bytes (limit ${expectedLimit})`, async () => {
      assert.equal(actualLimit, expectedLimit);
      const dir = await fs.mkdtemp(path.join(os.tmpdir(), "d14-read-fixture-"));
      const file = path.join(dir, "sample.txt");
      try {
        // Two-byte UTF-8 characters plus an ASCII byte when needed.
        const sample = "é".repeat(Math.floor(size / 2)) + (size % 2 ? "x" : "");
        assert.equal(Buffer.byteLength(sample, "utf8"), size);
        await fs.writeFile(file, sample, { encoding: "utf8", flag: "wx" });
        assert.equal((await fs.stat(file)).size, size);
        if (delta <= 0) {
          const actual = await readUtf8FileBounded(fs, file, actualLimit, limitCode);
          assert.equal(Buffer.byteLength(actual, "utf8"), size);
          assert.equal(hash(actual), hash(sample));
        } else {
          await assert.rejects(
            readUtf8FileBounded(fs, file, actualLimit, limitCode),
            { code: limitCode }
          );
        }
      } finally {
        await fs.rm(dir, { recursive: true, force: true });
      }
    });
  }
}

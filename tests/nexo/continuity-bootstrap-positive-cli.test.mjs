import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const scriptProbe = spawnSync("sh", ["-c", "command -v script"], { encoding: "utf8" });
if (scriptProbe.status !== 0) {
  assert.equal(process.env.CI, undefined,
    "CI must provide util-linux script so the positive foreground CLI protocol is actually exercised");
  console.log("Nexo positive foreground CLI protocol test skipped: util-linux script is unavailable.");
} else {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "nexo-bootstrap-positive-cli-"));
  try {
    const launcher = fileURLToPath(new URL("../../scripts/nexo-continuity-bootstrap.mjs", import.meta.url));
    const quote = value => "'" + String(value).replace(/'/g, "'\\''") + "'";
    const command = [process.execPath, launcher, "--root", root, "--relative-path", "continuity.json"].map(quote).join(" ");
    const child = spawn("script", ["-q", "-e", "-c", command, "/dev/null"], {
      stdio: ["pipe", "pipe", "pipe"]
    });
    let output = "";
    let errorOutput = "";
    let approvalSent = false;
    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", chunk => {
      output += chunk;
      const match = output.match(/PUBLICAR ([a-f0-9]{64})/);
      if (match && !approvalSent) {
        approvalSent = true;
        child.stdin.write("PUBLICAR " + match[1] + "\n");
        child.stdin.end();
      }
    });
    child.stderr.on("data", chunk => { errorOutput += chunk; });
    const exit = await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        child.kill("SIGKILL");
        reject(new Error("positive foreground CLI protocol timed out"));
      }, 15000);
      child.once("error", error => { clearTimeout(timeout); reject(error); });
      child.once("close", (code, signal) => {
        clearTimeout(timeout);
        resolve({ code, signal });
      });
    });
    assert.equal(approvalSent, true, "CLI must display the exact operation digest before requesting confirmation");
    assert.deepEqual(exit, { code: 0, signal: null }, "exact digest confirmation must complete the real foreground CLI");
    const resultLine = output.split(/\r?\n/).map(line => line.trim()).filter(line => line.startsWith('{"status"')).at(-1);
    assert.ok(resultLine, "CLI must emit a machine-readable publication result; stderr: " + errorOutput);
    const result = JSON.parse(resultLine);
    assert.equal(result.status, "committed");
    assert.equal(result.authorization, "NOT_EVALUATED");
    assert.equal(result.continuation, "STOPPED");
    const persisted = JSON.parse(await fs.readFile(path.join(root, "continuity.json"), "utf8"));
    assert.equal(persisted.schema, "NEXO_CONTINUITY_STORE");
    assert.equal(persisted.storeRevision, 0);
    assert.deepEqual(persisted.snapshot, {
      schema: "NEXO_OPERATIONAL_CONTINUITY",
      schemaVersion: 1,
      missions: [],
      attempts: [],
      doNotRepeat: [],
      executions: [],
      effectJournal: []
    });
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }

  // Expire the approval window only after the real CLI has displayed the
  // digest. The process still receives the exact digest, so this isolates
  // expiry enforcement from confirmation-mismatch handling.
  const expiryRoot = await fs.mkdtemp(path.join(os.tmpdir(), "nexo-bootstrap-expired-cli-"));
  try {
    const launcher = fileURLToPath(new URL("../../scripts/nexo-continuity-bootstrap.mjs", import.meta.url));
    const preloadPath = path.join(expiryRoot, "expire-after-prompt.mjs");
    await fs.writeFile(preloadPath, `
const realNow = Date.now.bind(Date);
let expired = false;
Date.now = () => expired ? realNow() + 6 * 60 * 1000 : realNow();
const originalWrite = process.stdout.write.bind(process.stdout);
process.stdout.write = (chunk, ...args) => {
  const result = originalWrite(chunk, ...args);
  if (String(chunk).includes("Para confirmar esta única operación")) expired = true;
  return result;
};
`, "utf8");
    const quote = value => "'" + String(value).replace(/'/g, "'\\''") + "'";
    const command = [process.execPath, "--import", preloadPath, launcher, "--root", expiryRoot, "--relative-path", "expired.json"].map(quote).join(" ");
    const child = spawn("script", ["-q", "-e", "-c", command, "/dev/null"], {
      stdio: ["pipe", "pipe", "pipe"]
    });
    let output = "";
    let approvalSent = false;
    child.stdout.setEncoding("utf8");
    child.stdout.on("data", chunk => {
      output += chunk;
      const match = output.match(/PUBLICAR ([a-f0-9]{64})/);
      if (match && !approvalSent) {
        approvalSent = true;
        child.stdin.write("PUBLICAR " + match[1] + "\n");
        child.stdin.end();
      }
    });
    const exit = await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        child.kill("SIGKILL");
        reject(new Error("expired foreground CLI protocol timed out"));
      }, 15000);
      child.once("error", error => { clearTimeout(timeout); reject(error); });
      child.once("close", (code, signal) => {
        clearTimeout(timeout);
        resolve({ code, signal });
      });
    });
    assert.equal(approvalSent, true, "expired CLI test must submit the exact displayed digest");
    assert.deepEqual(exit, { code: 1, signal: null });
    const resultLine = output.split(/\r?\n/).map(line => line.trim()).filter(line => line.startsWith('{"status"')).at(-1);
    assert.ok(resultLine, "expired CLI must emit its blocked result");
    const result = JSON.parse(resultLine);
    assert.equal(result.status, "blocked");
    assert.equal(result.code, "NEXO_CONTINUITY_BOOTSTRAP_APPROVAL_WINDOW_EXPIRED");
    assert.equal(result.writeAttempted, false);
    await assert.rejects(fs.access(path.join(expiryRoot, "expired.json")), { code: "ENOENT" },
      "an expired approval must not publish the continuity store");
  } finally {
    await fs.rm(expiryRoot, { recursive: true, force: true });
  }

  const mismatchRoot = await fs.mkdtemp(path.join(os.tmpdir(), "nexo-bootstrap-mismatch-cli-"));
  try {
    const launcher = fileURLToPath(new URL("../../scripts/nexo-continuity-bootstrap.mjs", import.meta.url));
    const quote = value => "'" + String(value).replace(/'/g, "'\\''") + "'";
    const command = [process.execPath, launcher, "--root", mismatchRoot, "--relative-path", "mismatch.json"].map(quote).join(" ");
    const child = spawn("script", ["-q", "-e", "-c", command, "/dev/null"], {
      stdio: ["pipe", "pipe", "pipe"]
    });
    let output = "";
    let approvalSent = false;
    child.stdout.setEncoding("utf8");
    child.stdout.on("data", chunk => {
      output += chunk;
      const match = output.match(/PUBLICAR ([a-f0-9]{64})/);
      if (match && !approvalSent) {
        approvalSent = true;
        child.stdin.write("PUBLICAR " + "0".repeat(64) + "\n");
        child.stdin.end();
      }
    });
    const exit = await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        child.kill("SIGKILL");
        reject(new Error("mismatched foreground CLI protocol timed out"));
      }, 15000);
      child.once("error", error => { clearTimeout(timeout); reject(error); });
      child.once("close", (code, signal) => {
        clearTimeout(timeout);
        resolve({ code, signal });
      });
    });
    assert.equal(approvalSent, true, "mismatch CLI test must wait until the real digest is displayed");
    assert.deepEqual(exit, { code: 1, signal: null });
    const resultLine = output.split(/\\r?\\n/).map(line => line.trim()).filter(line => line.startsWith('{"status"')).at(-1);
    assert.ok(resultLine, "mismatched CLI must emit its blocked result");
    const result = JSON.parse(resultLine);
    assert.equal(result.status, "blocked");
    assert.equal(result.code, "NEXO_CONTINUITY_BOOTSTRAP_CONFIRMATION_NOT_MATCHED");
    assert.equal(result.writeAttempted, false);
    await assert.rejects(fs.access(path.join(mismatchRoot, "mismatch.json")), { code: "ENOENT" },
      "a mismatched confirmation must not publish the continuity store");
  } finally {
    await fs.rm(mismatchRoot, { recursive: true, force: true });
  }
}
console.log("Nexo positive, expired, and mismatched foreground bootstrap CLI protocol tests completed.");

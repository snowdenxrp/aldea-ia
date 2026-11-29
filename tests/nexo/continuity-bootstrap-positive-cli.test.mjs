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
}
console.log("Nexo positive foreground bootstrap CLI protocol test completed.");

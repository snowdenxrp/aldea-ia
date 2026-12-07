import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { createInitialAgents } from "../src/agents.js";
import { world } from "../src/world.js";

const repoRoot = fileURLToPath(new URL("../", import.meta.url));
const sourceDirectory = path.join(repoRoot, "src");
const assistantsLauncher = path.join(repoRoot, "scripts", "assistants.mjs");
const simulateLauncher = path.join(repoRoot, "scripts", "simulate.mjs");
const luminaWorkflow = path.join(repoRoot, ".github", "workflows", "lumina-simulation.yml");

function runCommand(command, args, options) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, options);
    let stdout = "";
    let stderr = "";
    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", chunk => { stdout += chunk; });
    child.stderr.on("data", chunk => { stderr += chunk; });
    child.once("error", reject);
    child.once("close", (code, signal) => resolve({ code, signal, stdout, stderr }));
  });
}

async function createSandbox() {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), "ncs-assistant-cli-"));
  await fs.cp(sourceDirectory, path.join(directory, "src"), { recursive: true });
  await fs.mkdir(path.join(directory, "scripts"), { recursive: true });
  await fs.copyFile(assistantsLauncher, path.join(directory, "scripts", "assistants.mjs"));
  await fs.copyFile(simulateLauncher, path.join(directory, "scripts", "simulate.mjs"));
  await fs.writeFile(path.join(directory, "package.json"), JSON.stringify({
    type: "module",
    scripts: { assistants: "node scripts/assistants.mjs" }
  }));
  return directory;
}

function cleanEnvironment() {
  return Object.fromEntries(Object.entries(process.env).filter(([key]) =>
    !["NEXO_LUMINA_MEMORY_PATH", "NEXO_STATE_PATH", "NEXO_CONTINUITY_PATH"].includes(key)
  ));
}

async function writeStateFixture(statePath, stateRevision = 0) {
  await fs.writeFile(statePath, JSON.stringify({
    version: 5,
    stateRevision,
    savedAt: Date.now(),
    day: 1,
    hour: 8,
    world: structuredClone(world),
    agents: structuredClone(createInitialAgents()),
    events: []
  }));
}

async function invoke(directory, launcher, env) {
  return launcher === "npm"
    ? runCommand("npm", ["run", "--silent", "assistants"], { cwd: directory, env, stdio: ["ignore", "pipe", "pipe"] })
    : runCommand(process.execPath, ["scripts/assistants.mjs"], { cwd: directory, env, stdio: ["ignore", "pipe", "pipe"] });
}

test("assistants CLI keeps Lúmina memory ephemeral and never touches the historical file", async t => {
  const validOpaqueMemory = Buffer.from(JSON.stringify({
    runs: [{ legacy: true }],
    lessons: [],
    patterns: [],
    nexo: {
      sentinel: "__NCS_OPAQUE_NEXO_SENTINEL__",
      unknown: { nested: [null, 7, { state: "UNKNOWN", bytes: "keep-exactly" }] }
    }
  }, null, 2) + "\n");
  const malformedMemory = Buffer.from('{ "runs": [broken JSON and Nexo bytes must remain untouched');
  const scenarios = [
    { name: "existing valid memory with opaque Nexo payload", bytes: validOpaqueMemory },
    { name: "existing malformed memory", bytes: malformedMemory },
    { name: "absent memory file", bytes: null }
  ];

  for (const launcher of ["direct", "npm"]) {
    for (const scenario of scenarios) {
      await t.test(`${launcher} invocation: ${scenario.name}`, async () => {
        const directory = await createSandbox();
        try {
          const statePath = path.join(directory, "world-state.json");
          const memoryPath = path.join(directory, ".lumina-assistant-memory.json");
          const continuityPath = path.join(directory, ".nexo-continuity.json");
          await writeStateFixture(statePath);
          if (scenario.bytes) await fs.writeFile(memoryPath, scenario.bytes);

          const result = await invoke(directory, launcher, cleanEnvironment());
          assert.equal(result.code, 0, `assistant launcher failed (signal=${result.signal}). stderr: ${result.stderr}`);
          const output = JSON.parse(result.stdout);
          assert.equal(output.stateRevision, 1, "The isolated simulation state must advance.");
          assert.equal(output.learning.persistence, "disabled", "The report must disclose disabled memory persistence.");

          const persistedState = JSON.parse(await fs.readFile(statePath, "utf8"));
          assert.equal(persistedState.stateRevision, 1, "Only the disposable simulation state may be persisted.");

          if (scenario.bytes) {
            assert.deepEqual(await fs.readFile(memoryPath), scenario.bytes,
              "Existing Lúmina memory bytes, including opaque Nexo data, must remain exactly untouched.");
          } else {
            await assert.rejects(fs.access(memoryPath), { code: "ENOENT" },
              "The launcher must not create a Lúmina memory file.");
          }
          await assert.rejects(fs.access(continuityPath), { code: "ENOENT" },
            "The assistant launcher must not create a Continuity store.");
        } finally {
          await fs.rm(directory, { recursive: true, force: true });
        }
      });
    }
  }
});

test("assistants CLI rejects NEXO_LUMINA_MEMORY_PATH before state or memory I/O", async t => {
  for (const launcher of ["direct", "npm"]) {
    for (const value of ["/tmp/forbidden-lumina-memory.json", ""]) {
      await t.test(`${launcher} invocation rejects ${JSON.stringify(value)}`, async () => {
        const directory = await createSandbox();
        try {
          const statePath = path.join(directory, "must-not-be-created.json");
          const memoryPath = path.join(directory, "must-not-be-created-memory.json");
          const env = cleanEnvironment();
          env.NEXO_LUMINA_MEMORY_PATH = value;

          const result = await invoke(directory, launcher, env);
          assert.notEqual(result.code, 0, "A present memory-path override must fail closed.");
          assert.match(result.stderr, /NEXO_LUMINA_MEMORY_PATH is prohibited/,
            "The launcher must report the prohibited override.");
          await assert.rejects(fs.access(statePath), { code: "ENOENT" },
            "The guard must run before state filesystem access.");
          await assert.rejects(fs.access(memoryPath), { code: "ENOENT" },
            "The launcher must not create the supplied memory path.");
        } finally {
          await fs.rm(directory, { recursive: true, force: true });
        }
      });
    }
  }
});

test("Lúmina Actions workflow never invokes or publishes assistant memory", async () => {
  const workflow = await fs.readFile(luminaWorkflow, "utf8");
  assert.doesNotMatch(workflow, /npm run assistants/,
    "Actions must not invoke the Lúmina assistant memory writer.");
  assert.doesNotMatch(workflow, /\.lumina-assistant-memory\.json/,
    "Actions must not stage or publish Lúmina assistant memory.");
  assert.match(workflow, /git add world-state\.json/,
    "The existing simulation-state persistence path remains separate.");
});

test("assistants CLI ignores NEXO_STATE_PATH and persists only beside its launcher", async () => {
  const directory = await createSandbox();
  const outside = await fs.mkdtemp(path.join(os.tmpdir(), "ncs-assistant-raw2-"));
  try {
    const launcherState = path.join(directory, "world-state.json");
    const redirectedState = path.join(outside, "redirected-world-state.json");
    await writeStateFixture(launcherState);
    const sentinel = Buffer.from(JSON.stringify({ sentinel: "RAW2_REDIRECTION_MUST_NOT_CHANGE", stateRevision: 41 }) + "\\n");
    await fs.writeFile(redirectedState, sentinel);

    const env = cleanEnvironment();
    env.NEXO_STATE_PATH = redirectedState;
    const result = await invoke(directory, "direct", env);
    assert.equal(result.code, 0, `assistant launcher failed (signal=${result.signal}). stderr: ${result.stderr}`);

    const localState = JSON.parse(await fs.readFile(launcherState, "utf8"));
    assert.equal(localState.stateRevision, 1, "The launcher-relative sandbox state must advance.");
    assert.deepEqual(await fs.readFile(redirectedState), sentinel,
      "NEXO_STATE_PATH must not redirect or mutate an external target.");
  } finally {
    await fs.rm(directory, { recursive: true, force: true });
    await fs.rm(outside, { recursive: true, force: true });
  }
});

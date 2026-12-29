import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { world } from "../../src/world.js";
import { createInitialAgents } from "../../src/agents.js";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

function fixtureState() {
  const agents = createInitialAgents();
  const alex = agents.find(agent => agent.id === "alex");
  assert.ok(alex, "fixture must contain alex");
  alex.position = { x: "invalid", z: 2 };
  return {
    version: 5,
    stateRevision: 0,
    savedAt: Date.now(),
    day: 1,
    hour: 8,
    world: structuredClone(world),
    agents,
    events: [],
    nexoMemory: {
      version: 4, runs: [], lessons: [], patterns: [],
      nexo: { missions: [], attempts: [], doNotRepeat: [], executions: [], effectJournal: [] }
    }
  };
}

async function runIsolated({ repair, override }) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "nexo-assistants-cli-"));
  try {
    // The launcher resolves world-state.json relative to itself.
    await fs.cp(path.join(repoRoot, "src"), path.join(root, "src"), { recursive: true });
    await fs.mkdir(path.join(root, "scripts"));
    for (const file of ["package.json", "scripts/assistants.mjs", "scripts/simulate.mjs"]) {
      await fs.copyFile(path.join(repoRoot, file), path.join(root, file));
    }

    const statePath = path.join(root, "world-state.json");
    const redirected = path.join(root, "redirected.json");
    const initialState = fixtureState();
    const bytes = JSON.stringify(initialState);
    await fs.writeFile(statePath, bytes);
    await fs.writeFile(redirected, "must remain untouched");

    const env = {
      ...process.env,
      NEXO_STATE_PATH: redirected,
      NEXO_CONTINUITY_PATH: path.join(root, "nexo-continuity.json")
    };
    delete env.NEXO_LUMINA_MEMORY_PATH;
    if (override === "path") env.NEXO_LUMINA_MEMORY_PATH = path.join(root, "lumina-memory.json");
    if (override === "empty") env.NEXO_LUMINA_MEMORY_PATH = "";

    const args = ["scripts/assistants.mjs"];
    if (repair) args.push("--nexo-repair-once");
    const child = spawnSync(process.execPath, args, {
      cwd: root, env, encoding: "utf8", timeout: 30_000,
      stdio: ["ignore", "pipe", "pipe"]
    });
    assert.ifError(child.error);
    assert.equal(child.signal, null);
    assert.equal(await fs.readFile(redirected, "utf8"), "must remain untouched");
    for (const name of ["nexo-continuity.json", ".nexo-continuity.json",
      "lumina-memory.json", ".lumina-assistant-memory.json"]) {
      await assert.rejects(fs.lstat(path.join(root, name)), { code: "ENOENT" }, name);
    }
    const persisted = await fs.readFile(statePath, "utf8");
    if (override !== "absent") {
      assert.equal(child.status, 1);
      assert.match(child.stderr, /NEXO_LUMINA_MEMORY_PATH is prohibited/);
      assert.equal(child.stdout, "");
      assert.equal(persisted, bytes, "configuration rejection must preserve state");
      return;
    }

    assert.ok(child.stdout.trim(), child.stderr || "missing CLI report");
    const report = JSON.parse(child.stdout);
    assert.equal(child.status, report.status === "error" ? 1 : 0, child.stderr || child.stdout);
    assert.equal(report.learning.persistence, "disabled");
    assert.equal("nexoRuntimeSession" in report, false);
    assert.equal(report.stateRevision, 1);
    const state = JSON.parse(persisted);
    assert.equal(state.stateRevision, 1);
    assert.deepEqual(state.nexoMemory, initialState.nexoMemory,
      "The launcher must preserve opaque legacy Nexo memory.");
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }
}

for (const repair of [false, true]) {
  for (const override of ["absent", "empty", "path"]) {
    await runIsolated({ repair, override });
    console.log("Isolated assistants CLI passed", { repair, override });
  }
}

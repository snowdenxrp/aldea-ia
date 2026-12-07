import fs from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { world as defaultWorld } from "../src/world.js";
import { createInitialAgents } from "../src/agents.js";
import { createSimulation } from "../src/simulation.js";
import { tick } from "../src/simulation.js";
import { loadState, loadStateStrict, applyState, persistState } from "./simulate.mjs";
import { setMovementTarget, moveAgent } from "../src/movement.js";
import { runDebugger, runTester, analyzeLumina, buildAssistantReport } from "../src/assistants/index.js";
import { createLearningMemory, learnFromReports } from "../src/assistants/memory.js";
import { runAssistantSquad } from "../src/assistants/squad.js";

// The memory-path override is prohibited even when empty. Reject it before
// any state/store filesystem access; no production test bypass is provided.
if (Object.hasOwn(process.env, "NEXO_LUMINA_MEMORY_PATH")) {
  process.stderr.write("NEXO_LUMINA_MEMORY_PATH is prohibited while Lúmina memory persistence is disabled.\n");
  process.exit(1);
}

const STATE_PATH = process.env.NEXO_STATE_PATH
  ? pathToFileURL(resolve(process.env.NEXO_STATE_PATH))
  : new URL("../world-state.json", import.meta.url);
function normalizeCoreAgents(agents) {
  const initial = createInitialAgents();
  for (const fallback of initial) {
    let agent = agents.find(item => item?.id === fallback.id);
    if (!agent) { agents.push(structuredClone(fallback)); agent = agents[agents.length - 1]; }
    agent.currentActivity = agent.alive === false ? "dead" : (agent.currentActivity ?? "idle");
    agent.needs ??= structuredClone(fallback.needs);
    if (!Number.isFinite(Number(agent.needs.health))) agent.needs.health = 100;
    for (const key of ["hunger", "thirst", "energy", "social", "safety"]) {
      if (!Number.isFinite(Number(agent.needs[key]))) agent.needs[key] = 80;
      agent.needs[key] = Math.max(0, Math.min(100, Number(agent.needs[key])));
    }
    agent.needs.health = Math.max(0, Math.min(100, Number(agent.needs.health)));
  }
}

let stateExists = true;
try { await fs.access(STATE_PATH); } catch (error) { if (error?.code === "ENOENT") stateExists = false; else throw error; }
const persisted = stateExists ? await loadStateStrict(STATE_PATH) : await loadState(STATE_PATH);
const simulation = applyState(persisted);
normalizeCoreAgents(simulation.agents);

const codeFiles = {};
for (const path of ["src/main.js", "src/main-stable.js", "src/simulation.js", "src/movement.js", "src/agents.js", "src/needs.js", "src/actions.js", "src/world.js", "src/decision.js", "src/perception.js", "src/discovery.js", "src/memory.js", "src/relationships.js", "src/random.js"]) {
  try { codeFiles[path] = await fs.readFile(new URL("../" + path, import.meta.url), "utf8"); } catch {}
}

// C is enforced here: learning is ephemeral. No Lúmina memory file is opened,
// read, created, rewritten, repaired, or used as a fallback.
const memory = createLearningMemory();
const debuggerReport = runDebugger({ files: codeFiles, simulation });
const testerReport = runTester({ simulation, tick, moveAgent, setMovementTarget });
const analystReport = analyzeLumina({
  simulation,
  debuggerReport,
  testerReport,
  learnedRules: memory.lessons
});
const structuralFindings = [];
for (const agent of simulation.agents) {
  if (agent.alive === false && agent.needs?.health > 0) structuralFindings.push({ severity: "warning", code: "DEAD_WITH_HEALTH", message: agent.name + " está muerto pero conserva salud > 0." });
  if (agent.alive === false && agent.currentActivity !== "dead") structuralFindings.push({ severity: "error", code: "DEAD_STATE_MISMATCH", message: agent.name + " está muerto pero su actividad no es dead." });
}
const structuralReport = {
  assistant: "StateAuditor",
  status: structuralFindings.some(f => f.severity === "error") ? "error" : structuralFindings.length ? "warning" : "ok",
  summary: structuralFindings.length ? `${structuralFindings.length} hallazgo(s) de consistencia de estado` : "Estado estructural consistente.",
  findings: structuralFindings
};
const squadReport = runAssistantSquad({ simulation });
const report = buildAssistantReport({ debuggerReport, testerReport, analystReport, structuralReport });
report.assistantSquad = squadReport;
const learned = learnFromReports(
  memory,
  [debuggerReport, testerReport, analystReport],
  { day: simulation.day, hour: simulation.hour, agents: simulation.agents.length }
);

const nextRevision = Number(persisted.stateRevision ?? 0) + 1;
await persistState(STATE_PATH, simulation, Date.now(), { expectedRevision: Number(persisted.stateRevision ?? 0), stateRevision: nextRevision });

console.log(JSON.stringify({
  ...report,
  learning: {
    runs: learned.runs.length,
    lessons: learned.lessons.length,
    patterns: learned.patterns.length,
    persistence: "disabled"
  },
  stateRevision: nextRevision
}, null, 2));

if (report.status === "error") process.exitCode = 1;

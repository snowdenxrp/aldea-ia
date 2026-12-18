import fs from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { createNexoChronicleStore } from "/tmp/d2-exp/repo/src/nexo/core/chronicle-store.mjs";
import { NEXO_RESOURCE_LIMITS } from "/tmp/d2-exp/repo/src/nexo/core/resource-limits.mjs";

const t0 = Date.now();
const now = () => Date.now() - t0;
const log = [];
const root = await fs.mkdtemp("/tmp/d2-exp/data-");
const filePath = path.join(root, "concurrent-document-limit.json");
const doc = {
  schema: "NEXO_CHRONICLE", schemaVersion: 1, storeRevision: 126,
  entries: Array.from({ length: 126 }, (_, i) => ({
    operationKey: `concurrent-budget-base-${i}`,
    content: "x".repeat(NEXO_RESOURCE_LIMITS.chronicleEntryBytes)
  }))
};
await fs.writeFile(filePath, JSON.stringify(doc, null, 2) + "\n", "utf8");
log.push({ event: "setup_done", t_ms: now(), initial_bytes: (await fs.stat(filePath)).size });

// Polling externo del directorio lock + token owner (instrumentación no invasiva)
const lock = filePath + ".lock";
let lastState = "absent";
const transitions = [];
const poller = setInterval(() => {
  let state = "absent";
  try {
    if (existsSync(lock)) {
      try { state = "held:" + JSON.parse(readFileSync(path.join(lock, "owner.json"), "utf8")).token; }
      catch { state = "held:owner-unreadable"; }
    }
  } catch { state = "error"; }
  if (state !== lastState) { transitions.push({ t_ms: now(), from: lastState, to: state }); lastState = state; }
}, 2);

const store = createNexoChronicleStore({ filePath });
async function timed(label, key, ch) {
  const start = now();
  const result = await store.append({ operationKey: key, content: ch.repeat(NEXO_RESOURCE_LIMITS.chronicleEntryBytes) });
  const end = now();
  return { label, operationKey: key, start_ms: start, end_ms: end, duration_ms: end - start, result };
}
log.push({ event: "launch", t_ms: now() });
const results = await Promise.all([
  timed("a", "concurrent-budget-a", "a"),
  timed("b", "concurrent-budget-b", "b")
]);
clearInterval(poller);
const observed = await store.loadCurrent();
const finalBytes = await fs.readFile(filePath);
console.log(JSON.stringify({
  root, filePath, limits: NEXO_RESOURCE_LIMITS, log, transitions, results,
  final: {
    storeRevision: observed.storeRevision,
    entries: observed.entries.length,
    has_a: observed.entries.some(e => e.operationKey === "concurrent-budget-a"),
    has_b: observed.entries.some(e => e.operationKey === "concurrent-budget-b"),
    serialized_bytes: finalBytes.length
  }
}, null, 2));

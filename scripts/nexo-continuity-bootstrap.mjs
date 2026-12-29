import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
import { createInterface } from "node:readline/promises";
import { bootstrapNexoContinuityStoreInternal } from "../src/nexo/core/continuity-bootstrap-internal.mjs";
import { preflightNexoContinuityBootstrap } from "../src/nexo/core/continuity-bootstrap-contract.mjs";
import { NEXO_CONTINUITY_SCHEMA, NEXO_CONTINUITY_SCHEMA_VERSION } from "../src/nexo/core/continuity-snapshot.mjs";

export function parseNexoContinuityBootstrapArguments(argv) {
  if (!Array.isArray(argv) || argv.some(value => typeof value !== "string")) return { status: "blocked", code: "NEXO_CONTINUITY_BOOTSTRAP_ARGUMENTS_INVALID" };
  let root;
  let relativePath;
  for (let i = 0; i < argv.length; i += 1) {
    const option = argv[i];
    const value = argv[i + 1];
    if ((option !== "--root" && option !== "--relative-path") || typeof value !== "string" || !value.trim() || value.startsWith("--")) return { status: "blocked", code: "NEXO_CONTINUITY_BOOTSTRAP_ARGUMENTS_INVALID" };
    if (option === "--root") {
      if (root !== undefined) return { status: "blocked", code: "NEXO_CONTINUITY_BOOTSTRAP_ARGUMENTS_INVALID" };
      root = value;
    } else {
      if (relativePath !== undefined) return { status: "blocked", code: "NEXO_CONTINUITY_BOOTSTRAP_ARGUMENTS_INVALID" };
      relativePath = value;
    }
    i += 1;
  }
  if (typeof root !== "string" || typeof relativePath !== "string") return { status: "blocked", code: "NEXO_CONTINUITY_BOOTSTRAP_ARGUMENTS_INVALID" };
  return { status: "ready", root, relativePath };
}

function operationDigest(destination, windowStartedAt, expiresAt) {
  const operation = {
    operation: "NEXO_M0_CONTINUITY_FIRST_PUBLICATION",
    root: destination.root,
    relativePath: destination.relativePath,
    destination: destination.filePath,
    snapshot: { schema: NEXO_CONTINUITY_SCHEMA, schemaVersion: NEXO_CONTINUITY_SCHEMA_VERSION, missions: [], attempts: [], doNotRepeat: [], executions: [], effectJournal: [] },
    window: { scope: "single-foreground-invocation", startedAt: windowStartedAt, expiresAt }
  };
  return createHash("sha256").update(JSON.stringify(operation), "utf8").digest("hex");
}

async function runNexoContinuityBootstrapCli(argv, { stdin, stdout }) {
  const parsed = parseNexoContinuityBootstrapArguments(argv);
  if (parsed.status !== "ready") {
    stdout.write(JSON.stringify(parsed) + "\n");
    return 1;
  }
  if (!stdin.isTTY || !stdout.isTTY) {
    stdout.write(JSON.stringify({ status: "blocked", code: "NEXO_CONTINUITY_BOOTSTRAP_INTERACTIVE_TERMINAL_REQUIRED", writeAttempted: false }) + "\n");
    return 1;
  }
  try {
    const preflight = await preflightNexoContinuityBootstrap({ root: parsed.root, relativePath: parsed.relativePath });
    const destination = preflight.destination;
    const windowStartedAt = new Date().toISOString();
    const expiresAt = Date.now() + 5 * 60 * 1000;
    const digest = operationDigest(destination, windowStartedAt, new Date(expiresAt).toISOString());
    stdout.write([
      "NCS M0 — primera publicación restringida de Continuity",
      "No establece ROOT_READY, autoridad constitucional, commissioning ni efectos protegidos.",
      "La operación termina inmediatamente después de la inicialización.",
      "",
      "Raíz canónica: " + destination.root,
      "Ruta relativa: " + destination.relativePath,
      "Destino efectivo: " + destination.filePath,
      "Snapshot: NEXO_CONTINUITY v1 vacío (todos los arrays vacíos)",
      "Ventana foreground: " + windowStartedAt + " hasta " + new Date(expiresAt).toISOString() + " (máximo 5 minutos).",
      "SHA-256 de la operación exacta: " + digest,
      "",
      "Para confirmar esta única operación, escribe exactamente: PUBLICAR " + digest
    ].join("\n") + "\n");
    const prompt = createInterface({ input: stdin, output: stdout });
    let answer;
    try { answer = await prompt.question("> "); } finally { prompt.close(); }
    if (Date.now() > expiresAt) {
      stdout.write(JSON.stringify({ status: "blocked", code: "NEXO_CONTINUITY_BOOTSTRAP_APPROVAL_WINDOW_EXPIRED", writeAttempted: false }) + "\n");
      return 1;
    }
    if (answer !== "PUBLICAR " + digest) {
      stdout.write(JSON.stringify({ status: "blocked", code: "NEXO_CONTINUITY_BOOTSTRAP_CONFIRMATION_NOT_MATCHED", writeAttempted: false }) + "\n");
      return 1;
    }
    const result = await bootstrapNexoContinuityStoreInternal({ root: parsed.root, relativePath: parsed.relativePath, expectedDestination: destination.filePath });
    stdout.write(JSON.stringify({ ...result, authorization: "NOT_EVALUATED", continuation: "STOPPED" }) + "\n");
    return result.status === "committed" ? 0 : 1;
  } catch (error) {
    stdout.write(JSON.stringify({ status: "blocked", code: error && error.code ? error.code : "NEXO_CONTINUITY_BOOTSTRAP_FAILED", writeAttempted: "UNKNOWN" }) + "\n");
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = await runNexoContinuityBootstrapCli(process.argv.slice(2), {
    stdin: process.stdin,
    stdout: process.stdout
  });
}

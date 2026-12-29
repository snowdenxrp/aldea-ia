# RC3 · Propuesta local para el ensayo aislado del lanzador

Base e9c68b92e8b2ccee6d52cea7b7759058e827638a · 29 de diciembre de 2026 · Solo revisión documental

El [informe de D16](D16_RC3_EXTRA.md) conserva el fallo de RC3. El cambio de prueba siguiente mantiene el rechazo de la variable prohibida. Usa los lanzadores reales en copias temporales, conserva el caso de memoria histórica y comprueba que el estado redirigido permanezca intacto. No modifica el runtime, la política, la suite de npm ni los workflows.

## Verificación realizada

Se comprobó la aplicación del diff con git apply --check y se aplicó a otra copia temporal Linux x86_64 de 248 archivos. Se cotejó el archivo resultante con el propuesto. Solo difirió el ensayo previsto. Node 24.24.0 ejecutó los seis archivos de prueba y las dos comprobaciones de sintaxis del flujo, sin repetir npm install. El resultado es local. No acredita el entorno de Actions, el comportamiento completo de R1 ni la ausencia de accesos transitorios al filesystem.

```text
repair-settlement-crash-cuts=0
continuity-migration=0
repair-owner-lifecycle=0
repair-session=0
syntax=0
assistants-runtime-cli=0
repair-mission-verification=0
Isolated assistants CLI passed { repair: false, override: 'absent' }
Isolated assistants CLI passed { repair: false, override: 'empty' }
Isolated assistants CLI passed { repair: false, override: 'path' }
Isolated assistants CLI passed { repair: true, override: 'absent' }
Isolated assistants CLI passed { repair: true, override: 'empty' }
Isolated assistants CLI passed { repair: true, override: 'path' }
```

## Diff propuesto sin aplicar a GitHub como prueba ejecutable

```diff
--- a/tests/nexo/assistants-runtime-cli.test.mjs
+++ b/tests/nexo/assistants-runtime-cli.test.mjs
@@ -8,7 +8,6 @@
 import { createInitialAgents } from "../../src/agents.js";
 
 const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
-const scriptPath = path.join(repoRoot, "scripts/assistants.mjs");
 
 function fixtureState() {
   const agents = createInitialAgents();
@@ -31,57 +30,72 @@
   };
 }
 
-async function runIsolated({ repair }) {
+async function runIsolated({ repair, override }) {
   const root = await fs.mkdtemp(path.join(os.tmpdir(), "nexo-assistants-cli-"));
   try {
+    // The launcher resolves world-state.json relative to itself.
+    await fs.cp(path.join(repoRoot, "src"), path.join(root, "src"), { recursive: true });
+    await fs.mkdir(path.join(root, "scripts"));
+    for (const file of ["package.json", "scripts/assistants.mjs", "scripts/simulate.mjs"]) {
+      await fs.copyFile(path.join(repoRoot, file), path.join(root, file));
+    }
+
     const statePath = path.join(root, "world-state.json");
-    const memoryPath = path.join(root, "lumina-memory.json");
-    const continuityPath = path.join(root, "nexo-continuity.json");
+    const redirected = path.join(root, "redirected.json");
     const initialState = fixtureState();
-    await fs.writeFile(statePath, JSON.stringify(initialState), "utf8");
-    const args = [scriptPath];
+    const bytes = JSON.stringify(initialState);
+    await fs.writeFile(statePath, bytes);
+    await fs.writeFile(redirected, "must remain untouched");
+
+    const env = {
+      ...process.env,
+      NEXO_STATE_PATH: redirected,
+      NEXO_CONTINUITY_PATH: path.join(root, "nexo-continuity.json")
+    };
+    delete env.NEXO_LUMINA_MEMORY_PATH;
+    if (override === "path") env.NEXO_LUMINA_MEMORY_PATH = path.join(root, "lumina-memory.json");
+    if (override === "empty") env.NEXO_LUMINA_MEMORY_PATH = "";
+
+    const args = ["scripts/assistants.mjs"];
     if (repair) args.push("--nexo-repair-once");
     const child = spawnSync(process.execPath, args, {
-      cwd: repoRoot,
-      encoding: "utf8",
-      timeout: 30_000,
-      env: {
-        ...process.env,
-        NEXO_STATE_PATH: statePath,
-        NEXO_LUMINA_MEMORY_PATH: memoryPath,
-        NEXO_CONTINUITY_PATH: continuityPath
-      }
+      cwd: root, env, encoding: "utf8", timeout: 30_000,
+      stdio: ["ignore", "pipe", "pipe"]
     });
-    assert.equal(child.error, undefined, child.error?.message);
+    assert.ifError(child.error);
+    assert.equal(child.signal, null);
+    assert.equal(await fs.readFile(redirected, "utf8"), "must remain untouched");
+    for (const name of ["nexo-continuity.json", ".nexo-continuity.json",
+      "lumina-memory.json", ".lumina-assistant-memory.json"]) {
+      await assert.rejects(fs.lstat(path.join(root, name)), { code: "ENOENT" }, name);
+    }
+    const persisted = await fs.readFile(statePath, "utf8");
+    if (override !== "absent") {
+      assert.equal(child.status, 1);
+      assert.match(child.stderr, /NEXO_LUMINA_MEMORY_PATH is prohibited/);
+      assert.equal(child.stdout, "");
+      assert.equal(persisted, bytes, "configuration rejection must preserve state");
+      return;
+    }
+
+    assert.ok(child.stdout.trim(), child.stderr || "missing CLI report");
     const report = JSON.parse(child.stdout);
     assert.equal(child.status, report.status === "error" ? 1 : 0, child.stderr || child.stdout);
-    const state = JSON.parse(await fs.readFile(statePath, "utf8"));
+    assert.equal(report.learning.persistence, "disabled");
+    assert.equal("nexoRuntimeSession" in report, false);
+    assert.equal(report.stateRevision, 1);
+    const state = JSON.parse(persisted);
+    assert.equal(state.stateRevision, 1);
     assert.deepEqual(state.nexoMemory, initialState.nexoMemory,
-      "Lúmina must preserve legacy Nexo memory as opaque data without rewriting it");
-    let continuityExists = true;
-    try {
-      await fs.access(continuityPath);
-    } catch (error) {
-      if (error?.code === "ENOENT") continuityExists = false;
-      else throw error;
-    }
-    assert.equal(continuityExists, false,
-      "Lúmina assistant launcher must not create Nexo Continuity");
-    assert.equal("nexoRuntimeSession" in report, false,
-      "Lúmina assistant launcher must not invoke Nexo runtime");
-    return { report, state, continuityExists };
+      "The launcher must preserve opaque legacy Nexo memory.");
   } finally {
     await fs.rm(root, { recursive: true, force: true });
   }
 }
 
-const defaultRun = await runIsolated({ repair: false });
-assert.equal(defaultRun.state.stateRevision, 1);
-assert.equal(defaultRun.continuityExists, false);
-
-const optInRun = await runIsolated({ repair: true });
-assert.equal(optInRun.state.stateRevision, 1);
-assert.equal(optInRun.continuityExists, false);
-assert.ok(optInRun.state.nexoMemory, "opaque legacy Nexo payload remains present");
-
-console.log("Lúmina assistants CLI: no Nexo runtime invocation or Continuity creation, including the legacy repair flag.");
+for (const repair of [false, true]) {
+  for (const override of ["absent", "empty", "path"]) {
+    await runIsolated({ repair, override });
+    console.log("Isolated assistants CLI passed", { repair, override });
+  }
+}
```

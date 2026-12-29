# Propuesta local de diagnóstico para el ensayo de Chronicle

Base RC4 bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5. Esta propuesta sigue fuera del producto y de CI. Solo afecta a `tests/nexo/chronicle-store.test.mjs`.

Esperar la resolución de los cuatro pares antes de limpiar el directorio compartido. Si falla una operación se vuelve a lanzar su error original. Si fallan dos, se conservan ambas causas en el orden de las operaciones. Si también falla la limpieza, se conserva la excepción de prueba como causa y la de limpieza en la lista de errores. La espera puede durar más si una operación no termina. Se mantuvo un límite externo de 120 segundos para la ejecución local.

No se cambian las aserciones, los límites, el tratamiento de un propietario desconocido ni el store. Este ajuste mejora el diagnóstico. Por sí solo no elimina la posibilidad de recibir UNKNOWN durante la publicación. Ese resultado debe seguir haciendo fallar el ensayo de concurrencia hasta resolver el contrato.

## Validación realizada

- Comprobación de aplicación del diff y sintaxis correctas en una copia de RC4.
- Una ejecución del archivo completo con Node 24.24.0, salida 0. Blob de prueba propuesto `1c01476dc5152cae1684d45cabcc5640212c5fd9`.
- Cinco controles de la espera y propagación de errores en el bloque extraído. Se comprobaron éxito, error primario, error de limpieza, ambos errores y dos operaciones rechazadas. Las cinco comprobaciones pasaron. El fallo simulado de limpieza se genera después de retirar el directorio sintético.

## Diff de ensayo sin aplicar al producto

```diff
--- a/tests/nexo/chronicle-store.test.mjs
+++ b/tests/nexo/chronicle-store.test.mjs
@@ -8,6 +8,16 @@
 import { observeChronicleOperation } from "../../src/nexo/adapters/chronicle-observation.mjs";
 import { createNexoChronicleEffectContracts } from "../../src/nexo/adapters/chronicle-effect.mjs";
 
+// Fail the same assertions, but never tear down a directory under a pending writer.
+async function awaitPair(tasks) {
+  const results = await Promise.allSettled(tasks);
+  const failures = results.filter(result => result.status === "rejected").map(result => result.reason);
+  if (failures.length === 1) throw failures[0];
+  if (failures.length > 1) throw new AggregateError(failures, "Chronicle operations failed");
+  return results.map(result => result.value);
+}
+
+const testErrors = [];
 const root = await fs.mkdtemp(path.join(os.tmpdir(), "nexo-chronicle-"));
 try {
   const filePath = path.join(root, "chronicle.json");
@@ -43,7 +53,7 @@
   await fs.writeFile(filePath + ".tmp-old-process-1", "abandoned", "utf8");
   await fs.writeFile(filePath + ".tmp", "abandoned stable temp", "utf8");
 
-  const writes = await Promise.all([
+  const writes = await awaitPair([
     store.append({ operationKey: "mission-1:step-1", content: "record" }),
     store.append({ operationKey: "mission-1:step-1", content: "record" })
   ]);
@@ -84,7 +94,7 @@
   })).status, "unknown");
 
   // Independent operations written concurrently must not overwrite each other.
-  await Promise.all([
+  await awaitPair([
     reopened.append({ operationKey: "mission-1:step-2", content: "second" }),
     reopened.append({ operationKey: "mission-1:step-3", content: "third" })
   ]);
@@ -116,7 +126,7 @@
       });
     });
   }
-  const crossProcessResults = await Promise.all([
+  const crossProcessResults = await awaitPair([
     appendInChild("cross-process-a", "entry A"),
     appendInChild("cross-process-b", "entry B")
   ]);
@@ -606,7 +616,7 @@
   assert.doesNotThrow(() => assertChronicleResourceLimits(nearLimitPersistedDocument));
   await fs.writeFile(concurrentLimitPath, JSON.stringify(nearLimitPersistedDocument, null, 2) + "\n", "utf8");
   const concurrentLimitStore = createNexoChronicleStore({ filePath: concurrentLimitPath });
-  const concurrentLimitResults = await Promise.all([
+  const concurrentLimitResults = await awaitPair([
     concurrentLimitStore.append({
       operationKey: "concurrent-budget-a",
       content: "a".repeat(NEXO_RESOURCE_LIMITS.chronicleEntryBytes)
@@ -709,8 +719,18 @@
     store: reopened, idempotencyKey: "mission-1:step-1", missionId: "mission-1",
     stepId: "step-1", action: "chronicle_append", target: { content: "record" }
   })).status, "unknown");
+} catch (error) {
+  testErrors.push(error);
 } finally {
-  await fs.rm(root, { recursive: true, force: true });
+  try {
+    await fs.rm(root, { recursive: true, force: true });
+  } catch (error) {
+    testErrors.push(error);
+  }
+}
+if (testErrors.length === 1) throw testErrors[0];
+if (testErrors.length > 1) {
+  throw new AggregateError(testErrors, "Chronicle test and cleanup failed", { cause: testErrors[0] });
 }
 console.log("Nexo Chronicle store contract tests passed");
 
```

## Controles aislados

```js
import assert from "node:assert/strict";
import realFs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
async function awaitPair(tasks) {
  const results = await Promise.allSettled(tasks);
  const failures = results.filter(result => result.status === "rejected").map(result => result.reason);
  if (failures.length === 1) throw failures[0];
  if (failures.length > 1) throw new AggregateError(failures, "Chronicle operations failed");
  return results.map(result => result.value);
}


const first = new Error("primary");
const second = new Error("secondary");
const removal = new Error("cleanup");
async function simulate(errors, teardown) {
const events=[];
const fs={...realFs, async rm(...a) {
  events.push("rm");
  await realFs.rm(...a);
  assert.deepEqual(events,["settled","rm"]);
  if(teardown)throw removal;
}};
const testErrors = [];
const root = await fs.mkdtemp(path.join(os.tmpdir(), "nexo-chronicle-"));
try {

  const vals=await awaitPair([
    errors>0?Promise.reject(first):Promise.resolve(1),
    new Promise((resolve,reject)=>setImmediate(()=>{events.push("settled"); if(errors>1)reject(second); else resolve(2)}))
  ]);
  assert.deepEqual(vals,[1,2]);
} catch (error) {
  testErrors.push(error);
} finally {
  try {
    await fs.rm(root, { recursive: true, force: true });
  } catch (error) {
    testErrors.push(error);
  }
}
if (testErrors.length === 1) throw testErrors[0];
if (testErrors.length > 1) {
  throw new AggregateError(testErrors, "Chronicle test and cleanup failed", { cause: testErrors[0] });
}

}
await simulate(0,false);
await assert.rejects(simulate(1,false),e=>e===first);
await assert.rejects(simulate(0,true),e=>e===removal);
await assert.rejects(simulate(1,true),e=>e instanceof AggregateError&&e.cause===first&&e.errors[0]===first&&e.errors[1]===removal);
await assert.rejects(simulate(2,false),e=>e instanceof AggregateError&&e.errors[0]===first&&e.errors[1]===second);
console.log("5/5 controls OK");
```

# NCS M0 — Paquete de revisión adversarial Claude: B2-N1 / B2-R2

**Fecha:** 2026-12-28
**Repositorio:** snowdenxrp/aldea-ia
**Rama snapshot:** ncs-m0-claude-adversarial-audit-2026-12-28
**Naturaleza:** evidencia estática. No se ejecutaron pruebas ni se modificó runtime. Sin autorización de implementación.

## 1. Encargo exacto para Claude

Revisa adversarialmente solo los archivos y anclas de este paquete. No propongas ni escribas una corrección. Deriva tus conclusiones del código literal, no del resumen.

**Pregunta B2-N1:** ¿Puede un titular A, cuyo lock haya sido retirado/sustituido mientras A sigue ejecutando, continuar hasta escribir/confirmar un candidato después de que B haya adquirido el mismo lock y haya hecho commit? Determina si commitIfCurrent está realmente cercado por autoridad vigente en el instante de escritura, o si comprueba revisión/lock en fases separadas.

**Pregunta B2-R2:** ¿La corrección actual del retry de release resuelve solo la carrera de reintento, dejando abierta la sustitución entre readLockOwner() y el primer rm(lockPath)? Examina el probe predelete-swap contra el código actual. No afirmes que pasa o falla: no se ejecutó aquí.

**Requisitos:**
1. Separar hechos literales, inferencias y condiciones no demostradas.
2. Trazar intercalación A/B concreta: A adquiere; un actor retira/sustituye lock; B adquiere y comitea; A reanuda.
3. Identificar comprobaciones de autoridad/revisión antes de persistir y si hay comprobación atómica en el punto de persistencia.
4. Distinguir persistencia de release. Explicar si devolver status failed después de escribir A previene una sobrescritura (no confundir detección posterior con prevención).
5. Explicar por qué dos llamadas cooperativas concurrentes no prueban el caso del titular desplazado.
6. Separar retry race B2-R1 de pre-delete race B2-R2.
7. Enumerar hooks/oráculos mínimos para una prueba focalizada real, sin ejecutarla.
8. No extrapolar a R1/Termux, POSIX universal, crash/power-loss o actores no modelados.
9. No cambiar gates ni autorizar implementación.

## 2. Snapshot y blobs

| Archivo | Blob SHA |
|---|---|
| src/nexo/core/continuity-store-internal.mjs | 440870f546b2ce8e4c497b348945ca3b71253872 |
| scratch/ncs/b2-lock-release-predelete-swap.test.mjs | 3352e08e5d7f2e70a2988f6cc33dacbd24b1d325 |
| scratch/ncs/b2-lock-release-successor-race.test.mjs | 264e695ad7dda5ed4a47ebac9c15fc26e062040d |
| tests/nexo/continuity-store.test.mjs | 83793b4f86db9ec070d6d2669032bed25f80216a |

## 3. Código lock/release (extracto literal; aprox. líneas 40–116)

```js

async function acquireLock(fsModule, filePath, deadlineAt, timeoutCode) {
  const lockPath = lockPathFor(filePath);
  if (lockReleaseFailures.has(lockPath)) {
    try {
      await fsModule.access(lockPath);
      throw storeError("NEXO_CONTINUITY_STORE_LOCK_RELEASE_FAILED");
    } catch (error) {
      if (error?.code !== "ENOENT") throw error;
      // Explicit external cleanup removed the previously failed lock.
      lockReleaseFailures.delete(lockPath);
    }
  }
  const token = `${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const owner = { pid: process.pid, token, createdAt: Date.now() };
  while (true) {
    if (nexoLockDeadlineExpired(deadlineAt)) throw storeError(timeoutCode);
    try {
      await fsModule.mkdir(lockPath);
      try {
        await fsModule.writeFile(path.join(lockPath, "owner.json"), JSON.stringify(owner), "utf8");
      } catch (error) {
        // This process created the lock directory; remove its incomplete lock
        // before propagating owner-record creation failure.
        await fsModule.rm(lockPath, { recursive: true, force: true }).catch(() => {});
        throw error;
      }
      const release = async () => {
        const current = await readLockOwner(fsModule, lockPath);
        if (current?.token !== token) return { status: "not_owned" };
        try {
          await fsModule.rm(lockPath, { recursive: true, force: true });
          lockReleaseFailures.delete(lockPath);
          return { status: "released" };
        } catch (firstError) {
          // rm may have removed this lock before reporting an error. The path
          // may now belong to a successor, so never retry a destructive removal.
          // Preserve the failure and require explicit recovery if our lock remains.
          lockReleaseFailures.add(lockPath);
          return {
            status: "failed",
            code: firstError?.code ?? "NEXO_CONTINUITY_STORE_LOCK_RELEASE_FAILED",
            initialCode: firstError?.code ?? "NEXO_CONTINUITY_STORE_LOCK_RELEASE_FAILED"
          };
        }
      };
      if (nexoLockDeadlineExpired(deadlineAt)) {
        const timeout = storeError(timeoutCode);
        timeout.lockRelease = await release();
        throw timeout;
      }
      return release;
    } catch (error) {
      if (error?.code !== "EEXIST") throw error;
      let current = await readLockOwner(fsModule, lockPath);
      if (!current) {
        let rawOwner;
        try {
          rawOwner = await readUtf8FileBounded(
            fsModule,
            path.join(lockPath, "owner.json"),
            NEXO_RESOURCE_LIMITS.lockOwnerBytes,
            "NEXO_CONTINUITY_STORE_LOCK_STATE_UNKNOWN"
          );
        } catch (error) {
          // A lock creator may still be writing owner.json; retry only when absent.
          if (error?.code === "ENOENT") continue;
          throw storeError("NEXO_CONTINUITY_STORE_LOCK_STATE_UNKNOWN");
        }
        try { current = JSON.parse(rawOwner); }
        catch { throw storeError("NEXO_CONTINUITY_STORE_LOCK_STATE_UNKNOWN"); }
      }
      if (!current || typeof current !== "object" || Array.isArray(current) ||
          !Number.isSafeInteger(current.pid) || current.pid <= 0 ||
          typeof current.token !== "string" || !current.token.trim()) {
        throw storeError("NEXO_CONTINUITY_STORE_LOCK_STATE_UNKNOWN");
      }
```

## 4. Código commitIfCurrent (extracto literal; aprox. líneas 479–570)

```js
  async function commitIfCurrent(expectedRevision, candidate) {
    if (!Number.isSafeInteger(expectedRevision) || expectedRevision < 0) {
      return { status: "failed", code: "NEXO_CONTINUITY_STORE_EXPECTED_REVISION_INVALID" };
    }
    try {
      assertNexoContinuitySnapshot(candidate);
      assertContinuityResourceLimits(candidate, expectedRevision + 1);
    } catch (error) { return { status: "failed", code: error?.code ?? "NEXO_CONTINUITY_SNAPSHOT_INVALID" }; }

    const deadlineAt = resolveNexoLockDeadline(lockDeadline, lockWaitMs);
    let releaseLock;
    try {
      releaseLock = await acquireLock(fsModule, filePath, deadlineAt, "NEXO_CONTINUITY_STORE_LOCK_ACQUISITION_TIMEOUT");
    } catch (error) {
      if (error?.code === "NEXO_CONTINUITY_STORE_LOCK_ACQUISITION_TIMEOUT") {
        return { status: "failed", code: error.code, phase: "lock_acquisition", writeStarted: false, ...(error.lockRelease ? { lockRelease: error.lockRelease } : {}) };
      }
      if (error?.code === "ENOENT" || error?.code === "ENOTDIR") {
        return { status: "failed", code: "NEXO_CONTINUITY_STORE_PARENT_PATH_UNAVAILABLE" };
      }
      // Keep the store's public result contract consistent with initialize():
      // do not leak OS-specific lock-acquisition exceptions to callers.
      return {
        status: "failed",
        code: typeof error?.code === "string" && error.code.startsWith("NEXO_CONTINUITY_STORE_")
          ? error.code
          : "NEXO_CONTINUITY_STORE_LOCK_ACQUISITION_FAILED",
        phase: "lock_acquisition",
        writeStarted: false
      };
    }
    let result;
    let lockRelease;
    try {
      result = await (async () => {
      let current;
      try { current = await readEnvelope(fsModule, filePath); }
      catch (error) { return { status: "unknown", code: error?.code ?? "NEXO_CONTINUITY_STORE_READ_FAILED" }; }
      if (current.storeRevision !== expectedRevision) {
        return { status: "conflict", code: "NEXO_CONTINUITY_STORE_REVISION_CONFLICT", storeRevision: current.storeRevision };
      }
      // The persisted envelope requires a safe integer revision. Never write a
      // snapshot whose next revision cannot be represented by that contract.
      if (current.storeRevision === Number.MAX_SAFE_INTEGER) {
        return { status: "failed", code: "NEXO_CONTINUITY_STORE_REVISION_EXHAUSTED", storeRevision: current.storeRevision };
      }

      const next = {
        schema: NEXO_CONTINUITY_STORE_SCHEMA,
        schemaVersion: NEXO_CONTINUITY_STORE_VERSION,
        storeRevision: current.storeRevision + 1,
        snapshot: structuredClone(candidate)
      };
      try {
        await writeEnvelope(fsModule, filePath, next);
        return { status: "committed", storeRevision: next.storeRevision, snapshot: structuredClone(next.snapshot) };
      } catch {
        // Rename/write errors are not promoted to success. Read-after-error only
        // distinguishes a visibly committed candidate; otherwise preserve UNKNOWN.
        try {
          const observed = await readEnvelope(fsModule, filePath);
          if (observed.storeRevision === next.storeRevision &&
              JSON.stringify(observed.snapshot) === JSON.stringify(next.snapshot)) {
            return { status: "committed", storeRevision: observed.storeRevision, snapshot: structuredClone(observed.snapshot) };
          }
          if (observed.storeRevision === current.storeRevision) {
            return { status: "failed", code: "NEXO_CONTINUITY_STORE_WRITE_FAILED" };
          }
        } catch {}
        return { status: "unknown", code: "NEXO_CONTINUITY_STORE_COMMIT_OUTCOME_UNKNOWN" };
      }
      })();
    } finally {
      lockRelease = await releaseLock();
    }
    if (lockRelease?.status === "failed" || lockRelease?.status === "not_owned") {
      // Persistence may have committed, but the store transaction is not safe
      // to hand off as a successful operation while its lock remains unresolved.
      // Keep the persisted fact explicit while forcing callers to stop dispatch.
      return {
        status: "failed",
        code: "NEXO_CONTINUITY_STORE_LOCK_RELEASE_FAILED",
        persistenceStatus: result?.persistenceStatus ?? result?.status ?? "unknown",
        ...(Number.isSafeInteger(result?.storeRevision) ? { storeRevision: result.storeRevision } : {}),
        lockRelease
      };
    }
    return result;
  }

  return Object.freeze({ loadCurrent, initialize, initializeExclusive, commitIfCurrent });
}
```

## 5. Probe pre-delete-swap B2-R2 (archivo completo; no ejecutado)

```js
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createNexoContinuityStoreInternal } from "../../src/nexo/core/continuity-store-internal.mjs";
import { NEXO_CONTINUITY_SCHEMA } from "../../src/nexo/core/continuity-snapshot.mjs";

const directory = await fs.mkdtemp(path.join(os.tmpdir(), "ncs-b2-predelete-swap-"));
const filePath = path.join(directory, "continuity.json");
const lockPath = filePath + ".lock";
const ownerPath = path.join(lockPath, "owner.json");
const successorToken = "B-successor-token";
const emptySnapshot = {
  schema: NEXO_CONTINUITY_SCHEMA,
  schemaVersion: 1,
  missions: [],
  attempts: [],
  doNotRepeat: [],
  executions: [],
  effectJournal: []
};

let swapped = false;
const fsWithOwnerReadSwap = {
  ...fs,
  open: async (target, ...args) => {
    const handle = await fs.open(target, ...args);
    if (String(target) !== ownerPath) return handle;
    return {
      read: (...readArgs) => handle.read(...readArgs),
      close: async () => {
        await handle.close();
        if (swapped) return;
        swapped = true;

        // Simulate explicit recovery/replacement after A has read its token,
        // but before A performs its path-based recursive rm.
        await fs.rm(lockPath, { recursive: true, force: true });
        await fs.mkdir(lockPath);
        await fs.writeFile(ownerPath, JSON.stringify({
          pid: process.pid,
          token: successorToken,
          createdAt: Date.now()
        }), "utf8");
      }
    };
  }
};

try {
  const storeA = createNexoContinuityStoreInternal({
    filePath,
    fsModule: fsWithOwnerReadSwap
  });
  const result = await storeA.initialize(emptySnapshot);
  const successorOwner = await fs.readFile(ownerPath, "utf8")
    .then(JSON.parse)
    .catch(error => {
      if (error?.code === "ENOENT") return null;
      throw error;
    });
  assert.equal(successorOwner?.token, successorToken,
    "A must not remove B's successor lock after the owner-token read and before rm");
  assert.equal(result.status, "failed",
    "A must not report successful handoff after its observed lock owner was replaced");
  console.log("PASS: successor lock survived replacement between owner read and release.");
} finally {
  await fs.rm(directory, { recursive: true, force: true });
}

```

## 6. Probe retry-successor B2-R1 (archivo completo; no ejecutado en este snapshot)

```js
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createNexoContinuityStoreInternal } from "../../src/nexo/core/continuity-store-internal.mjs";
import { NEXO_CONTINUITY_SCHEMA } from "../../src/nexo/core/continuity-snapshot.mjs";

const directory = await fs.mkdtemp(path.join(os.tmpdir(), "ncs-b2-successor-race-"));
const filePath = path.join(directory, "continuity.json");
const lockPath = filePath + ".lock";
const ownerPath = path.join(lockPath, "owner.json");
const emptySnapshot = {
  schema: NEXO_CONTINUITY_SCHEMA,
  schemaVersion: 1,
  missions: [],
  attempts: [],
  doNotRepeat: [],
  executions: [],
  effectJournal: []
};

let signalBRelease;
const bReleaseReached = new Promise(resolve => { signalBRelease = resolve; });
let unblockBRelease;
const bReleaseGate = new Promise(resolve => { unblockBRelease = resolve; });
let bInitializePromise;
let observedSuccessorToken = null;
let firstARm = true;

const fsForB = {
  ...fs,
  rm: async (target, options) => {
    if (String(target) === lockPath) {
      signalBRelease();
      await bReleaseGate;
    }
    return fs.rm(target, options);
  }
};
const storeB = createNexoContinuityStoreInternal({ filePath, fsModule: fsForB });

const fsForA = {
  ...fs,
  rm: async (target, options) => {
    if (String(target) === lockPath && firstARm) {
      firstARm = false;

      // A's first rm really removes A's lock, then reports an ambiguous error.
      await fs.rm(target, options);

      // B now acquires the same pathname through the real internal store.
      bInitializePromise = storeB.initialize(emptySnapshot);
      await bReleaseReached;

      // Capture proof that B owns the replacement before A's retry runs.
      observedSuccessorToken = JSON.parse(await fs.readFile(ownerPath, "utf8")).token;
      const error = new Error("injected post-removal failure");
      error.code = "EACCES";
      throw error;
    }
    return fs.rm(target, options);
  }
};
const storeA = createNexoContinuityStoreInternal({ filePath, fsModule: fsForA });

try {
  const aResult = await storeA.initialize(emptySnapshot);
  assert.deepEqual(aResult, {
    status: "failed",
    code: "NEXO_CONTINUITY_STORE_LOCK_RELEASE_FAILED",
    persistenceStatus: "committed",
    storeRevision: 0,
    lockRelease: { status: "failed", code: "EACCES", initialCode: "EACCES" }
  }, "A must report ambiguous release as failed without retrying against the lock pathname");

  // A's failed release must leave B's successor owner intact.
  const successorOwnerAfterA = JSON.parse(await fs.readFile(ownerPath, "utf8"));
  assert.equal(successorOwnerAfterA.token, observedSuccessorToken);
  const successorLockPresentAfterA = await fs.access(lockPath)
    .then(() => true)
    .catch(error => {
      if (error?.code === "ENOENT") return false;
      throw error;
    });

  unblockBRelease();
  const bResult = await bInitializePromise;
  assert.equal(bResult.status, "conflict");
  assert.notEqual(observedSuccessorToken, null, "B must publish its owner token before A's release returns");
  assert.equal(successorLockPresentAfterA, true,
    "A must not delete B's successor lock after an ambiguous rm error");

  console.log("PASS: successor lock remained intact after A's ambiguous release failure.");
} finally {
  unblockBRelease();
  if (bInitializePromise) await bInitializePromise.catch(() => {});
  await fs.rm(directory, { recursive: true, force: true });
}

```

## 7. Cobertura concurrente existente (tests/nexo/continuity-store.test.mjs, líneas 840–925)

```js
    initialCode: "EACCES"
  }
});
await assert.rejects(() => fs.access(lateReleaseFailurePath), error => error?.code === "ENOENT");
await fs.rm(lateReleaseFailureLock, { recursive: true, force: true });

// Oversized but structurally valid candidate must be rejected before mutation.
const oversizedCandidateDirectory = path.join(directory, "oversized-candidate-no-mutation");
await fs.mkdir(oversizedCandidateDirectory);
const oversizedCandidatePath = path.join(oversizedCandidateDirectory, "continuity.json");
const oversizedCandidateStore = createNexoContinuityStore({ filePath: oversizedCandidatePath });
assert.equal((await oversizedCandidateStore.initialize(emptySnapshot)).status, "committed");
const oversizedCandidateBytesBefore = await fs.readFile(oversizedCandidatePath);
const oversizedValidSnapshot = {
  ...emptySnapshot,
  doNotRepeat: [{ payload: "x".repeat(NEXO_RESOURCE_LIMITS.continuityDocumentBytes) }]
};
const oversizedCandidateResult = await oversizedCandidateStore.commitIfCurrent(0, oversizedValidSnapshot);
assert.deepEqual(oversizedCandidateResult, {
  status: "failed",
  code: "NEXO_CONTINUITY_STORE_RESOURCE_LIMIT_EXCEEDED"
}, "oversized valid snapshot candidate must fail with a known capacity result");
assert.deepEqual(await fs.readFile(oversizedCandidatePath), oversizedCandidateBytesBefore,
  "oversized candidate must preserve the canonical file byte-for-byte");
assert.equal((await oversizedCandidateStore.loadCurrent()).storeRevision, 0,
  "oversized candidate must not advance the canonical revision");

// Two valid near-limit candidates racing on the same revision cannot both be admitted.
const concurrentCapacityDirectory = path.join(directory, "concurrent-near-limit-capacity");
await fs.mkdir(concurrentCapacityDirectory);
const concurrentCapacityPath = path.join(concurrentCapacityDirectory, "continuity.json");
const concurrentCapacityStore = createNexoContinuityStore({ filePath: concurrentCapacityPath });
assert.equal((await concurrentCapacityStore.initialize(emptySnapshot)).status, "committed");
const nearLimitPayloadBytes = 14 * 1024 * 1024;
const nearLimitCandidateA = {
  ...emptySnapshot,
  doNotRepeat: [{ payload: "a".repeat(nearLimitPayloadBytes) }]
};
const nearLimitCandidateB = {
  ...emptySnapshot,
  doNotRepeat: [{ payload: "b".repeat(nearLimitPayloadBytes) }]
};
assert.doesNotThrow(() => assertContinuityResourceLimits(nearLimitCandidateA, 1));
assert.doesNotThrow(() => assertContinuityResourceLimits(nearLimitCandidateB, 1));
const concurrentCapacityOutcomes = await Promise.all([
  concurrentCapacityStore.commitIfCurrent(0, nearLimitCandidateA),
  concurrentCapacityStore.commitIfCurrent(0, nearLimitCandidateB)
]);
assert.equal(concurrentCapacityOutcomes.filter(result => result.status === "committed").length, 1,
  "exactly one near-limit concurrent candidate may commit against the same revision");
assert.equal(concurrentCapacityOutcomes.filter(result => result.status === "conflict").length, 1,
  "the losing near-limit candidate must observe a revision conflict");
const concurrentCapacityFinal = await concurrentCapacityStore.loadCurrent();
assert.equal(concurrentCapacityFinal.storeRevision, 1,
  "concurrent near-limit writes must advance the revision exactly once");
const concurrentCapacityWinner = concurrentCapacityOutcomes.find(result => result.status === "committed");
assert.ok(concurrentCapacityWinner, "one concurrent capacity candidate must report a committed result");
assert.equal(concurrentCapacityWinner.storeRevision, concurrentCapacityFinal.storeRevision,
  "the reported committed revision must match the revision reloaded from disk");
assert.deepEqual(concurrentCapacityWinner.snapshot, concurrentCapacityFinal.snapshot,
  "the reported committed snapshot must match the canonical snapshot reloaded from disk");
const concurrentCapacityRaw = await fs.readFile(concurrentCapacityPath, "utf8");
const concurrentCapacityExpectedRaw = JSON.stringify({
  schema: "NEXO_CONTINUITY_STORE",
  schemaVersion: 1,
  storeRevision: concurrentCapacityFinal.storeRevision,
  snapshot: concurrentCapacityFinal.snapshot
}, null, 2) + "\n";
assert.equal(concurrentCapacityRaw, concurrentCapacityExpectedRaw,
  "persisted bytes must exactly encode the confirmed committed revision and snapshot");
assert.ok(
  Buffer.byteLength(JSON.stringify({
    schema: "NEXO_CONTINUITY_STORE",
    schemaVersion: 1,
    storeRevision: concurrentCapacityFinal.storeRevision,
    snapshot: concurrentCapacityFinal.snapshot
  }, null, 2) + "\\n", "utf8") <= NEXO_RESOURCE_LIMITS.continuityDocumentBytes,
  "the committed envelope must remain within the serialized byte budget"
);
assert.ok(
  ["a", "b"].includes(concurrentCapacityFinal.snapshot.doNotRepeat[0].payload[0]),
  "the final snapshot must equal one complete candidate, never a merged or partial write"
);

const oversizedContinuityPath = path.join(directory, "oversized-existing-continuity.json");
await fs.writeFile(oversizedContinuityPath, Buffer.alloc(NEXO_RESOURCE_LIMITS.continuityDocumentBytes + 1, 0x20));
```

Analiza qué propiedad demuestra este caso cooperativo y qué intercalación de desplazamiento de titular no cubre.

## 8. Restricciones de autoridad

- NCS M0 INCOMPLETE.
- B2/O4 UNKNOWN/BLOCKING; P07-C UNKNOWN/BLOCKING.
- authorization: NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP.
- Esta revisión no autoriza cambios de código, pruebas, workflows, stores, dispositivo, ramas protegidas ni merge.
- No seleccionar mecanismo ni afirmar cierre de B2/B3/M0.

## 9. Formato esperado

- B2-N1: CONFIRMED / CONDITIONAL / PLAUSIBLE / NOT DEMONSTRATED / REFUTED, con justificación.
- B2-R2: clasificación separada y límite de evidencia.
- Intercalación mínima A/B, con pausa y efecto exactos.
- Qué demuestra la cobertura existente y qué no.
- Prueba mínima necesaria: hooks, pausas y oráculos, sin implementar.
- Dependencias/condiciones restantes y conclusión de alcance.

No uses APPROVE para sugerir autorización de implementación. Tu rol es revisión consultiva adversarial.
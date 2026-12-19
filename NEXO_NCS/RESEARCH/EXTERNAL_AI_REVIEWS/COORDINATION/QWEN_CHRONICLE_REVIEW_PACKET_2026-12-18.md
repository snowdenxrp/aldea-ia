# Qwen — paquete de revisión verificable del oráculo Chronicle

**Propósito:** resolver la limitación de acceso reportada por Qwen. El archivo se recuperó directamente de la rama indicada y su blob remoto coincide exactamente con el objetivo solicitado. Este paquete incluye el bloque relevante con numeración original y el contrato documental pertinente. No es una sustitución del archivo completo.

## Anclas verificadas

- Repositorio: `snowdenxrp/aldea-ia`
- Rama: `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`
- HEAD de rama al recuperar los archivos: `063016411fe233f30892577b28fb886a10669efa`
- Test: `tests/nexo/chronicle-store.test.mjs`
- Blob del test recuperado: `cef642f262b4456f2a3c39626781ba359c611650` — coincide con el blob esperado.
- Handoff: `NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-12-18_CHRONICLE_ORACLE_ADJUDICATION.md`
- Blob del handoff recuperado: `f166b377a94e8ec086bdabdb8f0200e2b0585064`
- Fuente de lectura persistida: `src/nexo/core/chronicle-store.mjs`
- Blob de la fuente: `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`

## Extracto literal del test — líneas 595–655

```js
595:   // Two concurrent appends at the serialized-document frontier cannot both overcommit capacity.
596:   const concurrentLimitPath = path.join(root, "concurrent-document-limit.json");
597:   const nearLimitPersistedDocument = {
598:     schema: "NEXO_CHRONICLE",
599:     schemaVersion: 1,
600:     storeRevision: 126,
601:     entries: Array.from({ length: 126 }, (_, index) => ({
602:       operationKey: `concurrent-budget-base-${index}`,
603:       content: "x".repeat(NEXO_RESOURCE_LIMITS.chronicleEntryBytes)
604:     }))
605:   };
606:   assert.doesNotThrow(() => assertChronicleResourceLimits(nearLimitPersistedDocument));
607:   await fs.writeFile(concurrentLimitPath, JSON.stringify(nearLimitPersistedDocument, null, 2) + "\\n", "utf8");
608:   const concurrentLimitStore = createNexoChronicleStore({ filePath: concurrentLimitPath });
609:   const concurrentLimitResults = await Promise.all([
610:     concurrentLimitStore.append({
611:       operationKey: "concurrent-budget-a",
612:       content: "a".repeat(NEXO_RESOURCE_LIMITS.chronicleEntryBytes)
613:     }),
614:     concurrentLimitStore.append({
615:       operationKey: "concurrent-budget-b",
616:       content: "b".repeat(NEXO_RESOURCE_LIMITS.chronicleEntryBytes)
617:     })
618:   ]);
619:   assert.equal(concurrentLimitResults.filter(result => result.status === "committed").length, 1,
620:     "only one concurrent append may commit below the document cap");
621:   assert.equal(concurrentLimitResults.filter(result => result.status === "blocked").length, 1,
622:     "the other concurrent append must be explicitly blocked");
623:   const concurrentBlockedResult = concurrentLimitResults.find(result => result.status === "blocked");
624:   assert.ok([
625:     "NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED",
626:     "NEXO_CHRONICLE_LOCK_ACQUISITION_TIMEOUT"
627:   ].includes(concurrentBlockedResult.code),
628:   "the concurrent append may be blocked by the document cap or the documented lock-wait budget");
629:   const concurrentCommittedResult = concurrentLimitResults.find(result => result.status === "committed");
630:   const committedOperationKey = concurrentCommittedResult.entry?.operationKey;
631:   assert.ok(["concurrent-budget-a", "concurrent-budget-b"].includes(committedOperationKey),
632:     "the committed result must identify exactly one of the concurrent operations");
633:   const rejectedOperationKey = committedOperationKey === "concurrent-budget-a"
634:     ? "concurrent-budget-b" : "concurrent-budget-a";
635:   const concurrentLimitObserved = await concurrentLimitStore.loadCurrent();
636:   assert.equal(concurrentLimitObserved.entries.length, 127);
637:   assert.equal(concurrentLimitObserved.storeRevision, 127);
638:   const persistedConcurrentKeys = concurrentLimitObserved.entries
639:     .filter(entry => ["concurrent-budget-a", "concurrent-budget-b"].includes(entry.operationKey))
640:     .map(entry => entry.operationKey);
641:   assert.deepEqual(persistedConcurrentKeys, [committedOperationKey],
642:     "exactly the committed concurrent operation must be persisted");
643:   const afterSingleCommitBytes = await fs.readFile(concurrentLimitPath);
644:   assert.deepEqual(await concurrentLimitStore.append({
645:     operationKey: rejectedOperationKey,
646:     content: rejectedOperationKey.endsWith("-a")
647:       ? "a".repeat(NEXO_RESOURCE_LIMITS.chronicleEntryBytes)
648:       : "b".repeat(NEXO_RESOURCE_LIMITS.chronicleEntryBytes)
649:   }), {
650:     status: "blocked",
651:     code: "NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED",
652:     storeRevision: 127
653:   });
654:   assert.deepEqual(await fs.readFile(concurrentLimitPath), afterSingleCommitBytes,
655:     "the sequential over-limit rejection must not mutate bytes or revision");
```

## Extracto contractual del handoff

El handoff confirma expresamente:
- El bloqueo concurrente admite exclusivamente `NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED` o `NEXO_CHRONICLE_LOCK_ACQUISITION_TIMEOUT`.
- Se exigen exactamente un `committed` y un `blocked`.
- La identidad del ganador se toma del resultado; el documento persistido debe contener exactamente esa operación concurrente, una sola de las dos, con revisión 127 y 127 entradas.
- El reintento secuencial de la operación no persistida debe producir `NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED` y dejar los bytes idénticos.

## Extracto literal de la implementación — lectura persistida

`src/nexo/core/chronicle-store.mjs`, líneas 234–237:

```js
234:   async function loadCurrent() {
235:     const document = await readDocument(fsModule, filePath);
236:     return { status: "loaded", storeRevision: document.storeRevision, entries: structuredClone(document.entries) };
237:   }
```

Esto demuestra que `loadCurrent()` invoca `readDocument(fsModule, filePath)`; no es una simple lectura de una vista en memoria. El test usa el mismo objeto store, pero la operación vuelve a leer el archivo de la ruta.

## Nota sobre el criterio preliminar de Qwen

La condición de línea 627 usa `[].includes(value)` sobre un array literal con exactamente dos códigos contractuales. Eso implementa pertenencia a un conjunto cerrado; no es por sí mismo una ampliación mediante regex, prefijo o normalización. Evalúa si el conjunto coincide con el contrato, no rechaces `includes` como técnica en abstracto.

La condición de línea 631 también usa un array literal cerrado de dos claves válidas.

## Límites

Este paquete no acredita ejecución ni PASS. El test continúa `IMPLEMENTED / NOT TEST-VERIFIED`; no se ejecutó en esta recuperación. No modifica gates ni M0. Qwen debe emitir un dictamen estático sobre el blob identificado, separar hechos e inferencias y señalar cualquier defecto concreto con línea y razonamiento reproducible.

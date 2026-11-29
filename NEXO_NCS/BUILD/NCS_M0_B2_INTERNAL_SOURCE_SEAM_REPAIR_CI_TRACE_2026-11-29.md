# NCS M0 — Traza de fuente interna, repair protocol, seams de rename y CI B2

**Fecha:** 2026-11-29  
**Rama:** `ncs-m0-b2-claude-delta-reconciliation-2026-11-29`  
**Base exacta verificada:** `61cefc3954e694e2ed603469dc072de5fd5bb7b3`  
**Tipo:** revisión estática focalizada de fuente/tests/workflows; sin ejecución.

## 1. Dictamen

La inspección del módulo interno confirma operaciones filesystem name-bound en la ruta de persistencia Continuity y confirma que la suite actual prueba errores/respuestas perdidas de rename, pero **no demuestra la intercalación de sustitución adversarial inmediatamente antes del rename real**. Existe un punto de inyección candidato mediante `fsModule.rename`; todavía no está validado como seam P07 V2.3 ni acredita R-OBJ/R-NAME.

B2/P07-C continúa UNKNOWN/BLOCKING. No se altera el estado de ningún gate.

## 2. Continuity: implementación interna exacta

Fuente: `src/nexo/core/continuity-store-internal.mjs`, blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7`. La fachada `src/nexo/core/continuity-store.mjs`, blob `b573d1dc73292dcc07e4742c8ad1a95a64e80d41`, pasa options a la implementación interna.

Observaciones estáticas:
- `lockPathFor(filePath)` deriva un lock por nombre `${filePath}.lock`; la adquisición usa `mkdir(lockPath)` y owner record en `owner.json`.
- `removeStaleTemporaryFiles` enumera entradas del directorio, guarda nombres candidatos y posteriormente llama `fsModule.rm(temporaryPath)`. El scan y la eliminación son operaciones separadas por nombre.
- `writeEnvelope` escribe `${filePath}.tmp` y después llama `fsModule.rename(tempPath, filePath)`. No aparece en esa función un `fstat(fd)` que vincule el destino existente a APP-OWNER/R-OBJ antes del rename.
- El handler de error de `writeEnvelope` elimina `tempPath` mediante `fsModule.rm(tempPath)` si la escritura temporal había comenzado.
- `writeInitialEnvelope` abre un temporal único con `wx`, publica con `copyFile(tempPath, filePath, COPYFILE_EXCL)` y después lo elimina mediante `unlink(tempPath)`; si la publicación no se completa, también intenta unlink por nombre.
- La implementación declara explícitamente que `filePath` es trusted configuration, no sandbox boundary, y que no reclama resistencia a symlink/path attacks.

Consecuencia: se confirma la existencia estática de seams name-bound para publicación y cleanup. No se demuestra que el objeto inspeccionado sea el objeto afectado por la operación destructiva, ni continuidad temporal del nombre, ni atribución APP-OWNER del destino. La lectura estática no demuestra que una carrera se haya producido.

## 3. Tests existentes y punto de inyección candidato

Fuentes:
- `tests/nexo/continuity-store.test.mjs`, blob `5c622a3c3bd95ba996b57e7ee7037f43e33f06da`.
- `tests/nexo/chronicle-store.test.mjs`, blob `8e182932ae98ad40c3655f6be3bf5e0585bfac26`.

La suite Continuity inyecta `fsModule` y prueba, entre otros:
- fallo simulado antes de persistencia/rename (línea 216);
- fallo simulado antes de reemplazo (línea 516);
- respuesta perdida después de ejecutar `fs.rename(from,to)` (línea 538);
- resultado UNKNOWN cuando falla rename y no puede leerse el estado canónico (línea 581).

La suite Chronicle también prueba respuestas perdidas después de rename y cambios posteriores para clasificar un resultado ambiguo. En los casos inspeccionados, los wrappers relevantes ejecutan primero `fs.rename` y luego alteran/lanzan el resultado, o simulan el fallo sin realizar la sustitución.

**No se encontró en estas rutas de test** una intercalación que:
1. conserve un B-sentinel independiente;
2. sustituya el destino protegido después de la última verificación relevante;
3. haga que el wrapper invoque el `fs.rename` real del producto después de esa sustitución;
4. mida R-OBJ por descriptor y R-NAME/namespace, incluido el resultado del objeto realmente afectado.

El parámetro `fsModule` es un punto de inyección dentro de la llamada de producto a `fsModule.rename`. Es un candidato útil para investigar un control determinista con filesystem real, pero **no se declara seam válido** hasta probar que la intercalación ocurre en el punto correcto, que la operación real sigue ejecutándose y que las observaciones cumplen P07 V2.3. Un fake filesystem o un hook externo que no ejecute la operación efectiva no basta.

## 4. Repair protocol: ruta, exclusión M0 y clasificación

Fuentes inspeccionadas:
- `scripts/nexo-repair-protocol.mjs`, blob `aff2cf14a30d49668a30167476c34a51400874d9`.
- `scripts/nexo-repair-dispatch.mjs`, blob `6dbb6595377918c1bec34f841e182053be773c5b`.
- `scripts/nexo-repair-entrypoint.mjs`, blob `7ba81095e4727d9764f96ae6bfa0888f20431517`.
- `scripts/nexo-repair-session.mjs`, blob `77ab3bdb293b5fd470c7e3b4aea2dc1e122c7aa3`.
- `scripts/nexo-runtime-session.mjs`, blob `f67b6fbe1b6f0098ebf23b35055cc668f96df991`.
- `scripts/nexo-repair-preparation.mjs`, blob `29e0d55fd251a2cfaacee56a55b01c2d5949c298`.

Hallazgos:
- El protocolo recibe `statePath`, `loadStateStrict` y `persistState` como dependencias inyectadas; llama a `loadStateStrict(statePath)` y, en una rama de reparación convergente, a `persistState(statePath,...)`.
- Los wrappers públicos de dispatch, entrypoint y repair-session verifican `assertM0OptionAEffectAllowed` antes de llamar al protocolo; cuando el gate excluye la operación devuelven BLOCKED.
- `runNexoRuntimeRepairSession()` devuelve directamente `NEXO_M0_OPTION_A_EFFECT_EXCLUDED` y no despacha.
- Esta exclusión de efectos Option A en los entrypoints examinados es evidencia de una barrera M0 para esas rutas; no demuestra que todo caller interno/directo esté ausente ni clasifica por sí sola al actor filesystem.
- El módulo de protocolo no ejecuta por sí mismo la syscall de persistencia: depende de la implementación inyectada.

**Clasificación:** `UNCLASSIFIABLE` para el claim B2 hasta trazar todos los callers/factories y la implementación concreta que se inyecta. No etiquetar el protocolo como RAW por aceptar un path, ni como COVERED porque use owner/store. La ruta pública examinada está bloqueada por Option A; pruebas/direct imports deben separarse como subcasos, sin inferir que son actores activos en producto.

## 5. Chronicle/P09: verificación del pre-read

Fuente: `src/nexo/application/chronicle-append.mjs`, blob `898c5af1e93734666e2924a675503739ed17e9bf`; `src/nexo/core/continuity-service.mjs`, blob `8dbb81a21139bff03b8887ae9686d19b690deb04`.

En `runNexoChronicleAppend`, tras validar la entrada y crear los stores, la aplicación llama:
1. `chronicleStore.loadCurrent()`;
2. `continuityStore.loadCurrent()`;
3. solo después llama a `openNexoContinuityOwner(...)`.

La apertura del owner vuelve a crear el store y llama a `store.loadCurrent()`. Esto confirma en la fuente de la rama el pre-read anterior a la apertura del owner, ya identificado en el checkpoint P09. No es una nueva auditoría de callers: se registra como verificación puntual de la fuente actual. P09 pre-read sigue OPEN/NOT ENFORCED; no se cambia su estado.

## 6. Workflows CI inspeccionados

| Workflow | Blob SHA | Push branches | Runtime / ejecución |
|---|---|---|---|
| `.github/workflows/nexo-deterministic-tests.yml` | `16c855ad89850a37a1131156f8bddddb86bbedb8` | `main`, `ncs-clean-architecture`, `ncs-m0-p01g-no-bypass-implementation-2026-11-28` | Node 22; `npm test`, guard P01-G y cleanup regression |
| `.github/workflows/nexo-m0-acceptance.yml` | `288859bd7e125598b310172f15338d884f64d619` | `ncs-clean-architecture`, `ncs-lumina-decoupling-2026-10-29`, rama P01-G | Node 22; contratos M0, Chronicle, crash cuts y repair |
| `.github/workflows/nexo-m0-chronicle.yml` | `ee92feb6b2e767424643656680a96f06ae758dcd` | `ncs-clean-architecture`, rama P01-G | Node 22; Chronicle store/runtime/entrypoint |
| `.github/workflows/nexo-m0-repair-crash-cuts.yml` | `004d848ad4b814c88d64f42ca1a56aeeb02a9400` | `ncs-clean-architecture`, `ncs-lumina-decoupling-2026-10-29`, rama P01-G | Node 22; repair crash cuts/lifecycle |

La rama B2 `ncs-m0-b2-claude-delta-reconciliation-2026-11-29` no aparece en los triggers push de estos cuatro workflows. Tienen `workflow_dispatch`, pero esta revisión no los despachó ni afirma que exista un run para el SHA actual. Por tanto:
- no hay CI exact-SHA demostrado para esta rama/este checkpoint;
- CI Node 22 no acredita Node 26.4/libuv/Android/Termux del target R1;
- no se hereda el CI de P01-G ni se usa para cerrar B2.

## 7. Disposición y siguiente paso

- B2/P07-C: UNKNOWN/BLOCKING. El source confirma operaciones name-bound y un punto de inyección candidato; no confirma R-OBJ, R-NAME temporal, APP-OWNER ni seam validado.
- P07-18a: las fuentes Continuity/Chronicle contienen llamadas rename; visibilidad de rename no se ha caracterizado con lector solapado.
- P07-18b: el destino preexistente puede ser desplazado por rename usual; la protección del destino no está demostrada.
- P07-19: cleanup de temporales permanece name-bound; Node/libuv exacto y atribución A-temp/Library-temp/B-sentinel siguen pendientes.
- Repair protocol: UNCLASSIFIABLE hasta cerrar caller/factory trace; sus entrypoints públicos Option A están bloqueados en M0.
- P09 pre-read: OPEN/NOT ENFORCED, confirmado en fuente.
- CI: sin run exact-SHA para esta rama; workflows examinados usan Node 22 y no incluyen la rama en push triggers.
- B3/P05: GAP/UNKNOWN/OPEN; no se selecciona almacenamiento/mecanismo ni se ejecutan crash/power-loss tests.

**Siguiente trabajo permitido:** diseñar una prueba determinista focalizada alrededor del punto de inyección `fsModule.rename` que determine si puede satisfacer el seam P07 V2.3 sin falsear la operación real; en paralelo, completar el trace de callers/factories de repair protocol. No ejecutar aún la prueba ni modificar runtime/tests hasta documentar sus precondiciones, observables R-OBJ/R-NAME y controles negativos.

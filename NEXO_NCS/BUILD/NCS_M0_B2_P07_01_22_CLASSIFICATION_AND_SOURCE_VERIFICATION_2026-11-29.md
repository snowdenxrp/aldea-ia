# NCS M0 — Clasificación P07-01…P07-22 y verificación focalizada de fuentes B2

**Fecha:** 2026-11-29  
**Rama:** `ncs-m0-b2-claude-delta-reconciliation-2026-11-29`  
**Base exacta:** `d2c0267a5c63d93a046e33daec199c032004247c`  
**Tipo:** reconciliación documental y lectura estática de fuentes; no ejecución ni cierre de gate.  
**Límites:** no runtime, tests, CI, R1, Termux/POCO, stores, cleanup, readmission, commissioning ni efectos protegidos.

## 1. Dictamen

Se completa la clasificación documental explícita de los 22 escenarios P07 para el alcance B2, aplicando V2.2 matriz + V2.3 oráculos y el addendum adversarial. **La clasificación de aplicabilidad no equivale a ejecución ni a PASS.**

- 21 escenarios: **APPLICABLE** al análisis B2, con ejecución o evidencia de producto aún bloqueada donde se indica.
- P07-20: **NOT_APPLICABLE al gate B2** porque su objeto directo es fsync/durabilidad de archivo/directorio; permanece relevante para P07-D/B3 y no se elimina del expediente M0.
- Ningún escenario se marca PASS ni PASS_GATE.
- B2/P07-C: **UNKNOWN / BLOCKING**. B3/P05: **GAP / UNKNOWN / OPEN**. Mecanismo: **NONE**.
- `authorization: NOT_EVALUATED`; commissioning/protected effects: **STOP**; NCS M0: **INCOMPLETE**.

## 2. Matriz P07-01…22

La columna “disposición B2” indica aplicabilidad al claim B2, no el resultado de una ejecución.

| Escenario | Disposición B2 | Razón y límite |
|---|---|---|
| P07-01 | APPLICABLE | La política de alias de raíz/ancestro afecta R-NAME y el contexto de resolución. No confundir hardlinks de archivos, que se prueban en P07-21. |
| P07-02 | APPLICABLE | Symlink final/intermedio puede redirigir resolución durante el intervalo protegido. Se requiere separar subcasos COVERED/RAW; sin seam observable, UNKNOWN. |
| P07-03 | APPLICABLE | Tipo inesperado en objeto/temporal puede invalidar atribución y cleanup. El tipo inesperado exige STOP sin cleanup destructivo. |
| P07-04 | APPLICABLE | APP-OWNER y FS-OWNER son capas independientes; los estados ausente/parcial/ilegible/corrupto/ajeno afectan autoridad de cleanup. |
| P07-05 | APPLICABLE — BLOCKED | Escenario central de sustitución entre última verificación y operación destructiva. El seam interno real no está demostrado. |
| P07-06 | APPLICABLE — BLOCKED | Handlers de fallo y cleanup con fd/no-fd/foreign-fd pueden afectar sustitutos. Se requiere atribución y seam exacto. |
| P07-07 | APPLICABLE — BLOCKED | Impide adoptar temporales preexistentes/huérfanos por nombre, PID, token o hash. Sin APP-OWNER verificable, retener. |
| P07-08 | APPLICABLE — BLOCKED | Caracteriza límite frente a writer RAW y separa control cooperativo COVERED. No permite reclamar enforcement frente a RAW. |
| P07-09 | APPLICABLE — BLOCKED | Crash durante publicación/cleanup puede dejar temporales o estados parciales; crash de proceso no demuestra power-loss. Su parte de durabilidad sigue dependencia P05/B3/P07-D. |
| P07-10 | APPLICABLE — BLOCKED | Disponibilidad de syscalls/bindings solo puede clasificarse en target y para primitivas concretas; no hay mecanismo seleccionado ni fingerprint R1 vigente en esta revisión. |
| P07-11 | APPLICABLE | Distingue fd del objeto original y apertura posterior por el nombre sustituido; evidencia de caracterización, no gate por sí sola. |
| P07-12 | APPLICABLE — BLOCKED | Sustitución del nombre del lock puede separar el objeto bloqueado del nombre protegido. No hay mecanismo/objeto de coordinación seleccionado. |
| P07-13 | APPLICABLE — BLOCKED | Ciclo de vida de locks es pertinente si se usa SERIALIZATION. No se ha seleccionado ni probado flock/F_SETLK/OFD en target. |
| P07-14 | APPLICABLE — BLOCKED | SIGSTOP permite distinguir proceso detenido de proceso terminado y lock liberado. Relevante a la semántica de coordinación; mecanismo no seleccionado. |
| P07-15 | APPLICABLE | fstat(fd) y stat(path) deben mantenerse separados para R-OBJ/R-NAME. Caracterización estática/documental no prueba seam destructivo. |
| P07-16 | APPLICABLE — BLOCKED | Sustitución de raíz/ancestro puede conservar R-OBJ y romper R-NAME. Detección+STOP es DETECTION_ONLY, nunca PASS_GATE. |
| P07-17 | APPLICABLE — BLOCKED | La suficiencia de SERIALIZATION depende de semántica exacta de flock/F_SETLK/OFD y referencias. Sin primitiva seleccionada ni target, no ejecutable. |
| P07-18a | APPLICABLE — BLOCKED | Caracterización de visibilidad de rename separada del gate de destino. Fuentes actuales contienen llamadas rename, pero no existe prueba de lector solapado ni seam runtime. |
| P07-18b | APPLICABLE — BLOCKED | El rename sobre destino preexistente puede desplazar B-sentinel; es directamente pertinente a B2. No se ha demostrado protección del destino ni seam. |
| P07-19 | APPLICABLE — BLOCKED | Cleanup de temporal tras fallo exige distinguir A-temp, Library-temp y B-sentinel, e identificar el cleanup owner real. Node/libuv target y seam permanecen UNKNOWN. |
| P07-20 | NOT_APPLICABLE al gate B2 | El escenario caracteriza fsync(file)/fsync(dir) y niveles de durabilidad, no identidad replacement-safe del objeto afectado. Mantenerlo en P07-D/B3; no inferir durabilidad desde estado final. |
| P07-21 | APPLICABLE — BLOCKED | Hardlinks n1/n2 requieren identidad del objeto y autoridad sobre cada nombre por separado; nlink no autoriza cleanup. |
| P07-22 | APPLICABLE — BLOCKED | El claim B2 requiere clase de actor previa y límites R1; RAW no queda cubierto por advisory lock. Actores no clasificables => UNKNOWN-STOP. |

### Regla de interpretación

“APPLICABLE — BLOCKED” significa que el escenario contribuye al claim o a una dependencia necesaria, pero la evidencia disponible no permite ejecutarlo válidamente o satisfacer su oráculo. No es NOT_APPLICABLE ni PASS. Para todo subcaso con actor B, fijar antes de ejecutar exactamente COVERED, RAW, PRIVILEGED o UNCLASSIFIABLE; sin B, NOT_PRESENT. Si se requieren varias clases, separar subcasos.

## 3. Verificación focalizada de fuentes en la rama

Los siguientes blobs se recuperaron desde la rama indicada y se inspeccionaron estáticamente:

| Fuente | Blob SHA | Observación verificable | Disposición |
|---|---|---|---|
| `scripts/assistants.mjs` | `5d773332acf1f762ea9e2eb48dfcf5a5267470d6` | `MEMORY_PATH` puede derivarse de `NEXO_LUMINA_MEMORY_PATH`; la ruta escribe mediante `fs.writeFile(MEMORY_PATH,...)`, separada de `persistState()`. | Capacidad RAW-1 estática en este snapshot; no demuestra activación en producción ni que el path configurado alcance el objeto protegido. |
| `scripts/simulate.mjs` | `ec322cdff76392d7c99a4f45bf35f76a8b91b667` | `persistState(statePath,...)` normaliza un path; usa lock path-based, temporal `.tmp-…`, `writeFile`, `rename(tempPath, normalizedStatePath)` y cleanup `rm(tempPath)`. El stale-lock path también elimina por nombre. | Capacidad RAW-2 distinta de RAW-1; la función acepta path y no demuestra por sí sola caller/activación/solapamiento con el store protegido en producción. |
| `scripts/nexo-repair-protocol.mjs` | `aff2cf14a30d49668a30167476c34a51400874d9` | El protocolo recibe `statePath`, `loadStateStrict` y `persistState` por inyección; llama a esas funciones, pero el archivo inspeccionado no implementa directamente la syscall/filesystem de persistencia. | **UNCLASSIFIABLE** hasta trazar factories, callers e implementación inyectada; no etiquetar RAW ni COVERED por el nombre del módulo. |
| `src/nexo/core/chronicle-store.mjs` | `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a` | Hay barrido de temporales por nombre con `fsModule.rm(path)`; publicación con `writeFile(temp)` + `rename(temp,filePath)`; handler de error elimina `temp` por nombre. | Operaciones name-bound candidatas para P07-18a/18b/19. La clasificación de actor/admisión y el seam real siguen UNKNOWN. |
| `src/nexo/core/continuity-store.mjs` | `b573d1dc73292dcc07e4742c8ad1a95a64e80d41` | La fachada pública exporta `loadCurrent` y `commitIfCurrent`; el archivo es un wrapper hacia implementación interna. | No atribuir el comportamiento de cleanup a la fachada; inspeccionar el módulo interno exacto y su ruta de ejecución antes de claims. |

**RAW-1 / RAW-2 quedan separados.** RAW-1 es la escritura configurable de memoria de asistentes. RAW-2 es la persistencia de simulación mediante `persistState(statePath)`. No se infiere que cualquiera esté activa en la sesión actual ni que las variables UNSET en una captura excluyan su capacidad.

## 4. Pendientes de fuente no resueltos

1. **CI:** no se identificó en esta pasada el workflow exacto que corresponda a cada escenario B2; no inferir que un workflow CI escribe directamente el store protegido ni clasificarlo PRIVILEGED sin evidencia.
2. **Repair protocol:** seguir la inyección desde callers hasta `persistState`, `loadStateStrict`, owner/store y rutas efectivas; determinar si la operación toca el activo protegido o solo estado de simulación.
3. **RAW-1/RAW-2:** cotejar rutas configurables, grafo de callers y el activo protegido exacto; la evidencia actual es capacidad estática, no activación de despliegue.
4. **P07-18a/18b:** confirmar el módulo interno y la operación de publicación que corresponde al store protegido, junto con source/destination filesystem y tipos; no extrapolar desde una llamada `rename` aislada.
5. **APP-OWNER/O6 §7 y D6:** revisar el texto normativo completo antes de fijar estados/atribución como hechos.
6. **Oráculo integrado:** incorporar el overlay correctivo al cuerpo del oráculo, completar las referencias por escenario y someterlo a revisión focalizada final.

## 5. Consecuencias para B2/B3 y siguiente paso

- B2 no se cierra con P07-01…22 clasificados: faltan seam real, R-OBJ fd-based en T3, R-NAME temporal, APP-OWNER, actor coverage, fingerprint y dependencias.
- P07-20 permanece en la ruta B3/P07-D; su exclusión del claim B2 no elimina la obligación de evaluarlo para durabilidad.
- B3 continúa diferido: no hay mecanismo de BLOCKED durable, observable por proceso independiente, anti-reinitialization y crash consistency demostrado.
- No se selecciona mecanismo; no se modifica runtime/tests/workflows; no se ejecuta CI/R1/Termux/POCO ni operación protegida.

**Siguiente tarea focalizada:** inspeccionar el módulo interno de Continuity y el grafo de inyección/callers de repair protocol; identificar el workflow CI exacto; cotejar P07-18a/18b contra la ruta real del store. Registrar solo hallazgos nuevos y actualizar el oráculo integrado, sin repetir caller census ni inventario de removedores de locks.

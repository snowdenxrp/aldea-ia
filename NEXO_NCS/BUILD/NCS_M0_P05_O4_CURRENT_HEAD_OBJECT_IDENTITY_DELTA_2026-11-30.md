# NCS M0 — O4: reconciliación current-HEAD de identidad del objeto removido

**Fecha:** 2026-11-30  
**Rama:** `ncs-m0-b2-chronicle-lock-release-race-2026-11-29`  
**HEAD remoto evaluado:** `a5ca635dfa41efc0b623177707a74a3aaf1d56c5`  
**Tipo:** revisión delta-only de fuente/tests; sin cambios ejecutables ni experimentos.

## 1. Resultado

**O4: CONTRADICTED-CODE / GAP en los seams path-based inspeccionados.**  
**B2/P07-C: UNKNOWN / BLOCKING.**

El objeto cuya identidad se lee o se valida no queda vinculado al objeto que posteriormente resuelve y elimina la operación por pathname. El código actual sigue usando `fsModule.rm(path, ...)` y `fsModule.unlink(path)` después de verificaciones separadas por nombre/token. No hay descriptor del objeto eliminado ni evidencia de continuidad R-NAME hasta la operación destructiva.

Esto es una conclusión de suficiencia de fuente: no demuestra que un actor haya explotado la carrera en una ejecución real.

## 2. Baseline exacto current HEAD

Los blobs actuales coinciden con los ya registrados en la reconciliación O9; no hubo delta de código/tests que justifique repetir sus auditorías:

| Archivo | Blob actual |
|---|---|
| `src/nexo/core/continuity-store-internal.mjs` | `c13cfc2b14d46880307b73179bac9f9134dae894` |
| `src/nexo/core/chronicle-store.mjs` | `a239e50a1d9420337864d84f22c31391858cb820` |
| `tests/nexo/continuity-store.test.mjs` | `b434443a3ff970e100273ddfa6f5fabc0c1fbe4f` |
| `tests/nexo/chronicle-store.test.mjs` | `de93c0e84cba9da1eb7ba6cfa8a5342ce1460c84` |

Se reutilizaron el inventario R1–R5, el crosswalk O1–O9 y la revisión adversarial existente del seam `fsModule.rename`; no se repitió el censo de removedores ni el crash-cut analysis.

## 3. O4: objeto validado frente a objeto afectado

### 3.1 Continuity lock release

En `continuity-store-internal.mjs`:

- `readLockOwner(fsModule, lockPath)` lee `owner.json` por ruta y devuelve el contenido del owner.
- `release()` compara el token leído con el token local.
- Después ejecuta `fsModule.rm(lockPath, { recursive: true, force: true })`; si falla, repite la misma operación por pathname.

La comparación del token establece una relación lógica con el contenido leído, pero no conserva un fd del directorio de lock ni demuestra que el directorio resuelto por el `rm` sea el mismo objeto cuyo owner se leyó. La segunda llamada por pathname tampoco queda anclada al primer objeto.

**R-OBJ:** no demostrado.  
**R-NAME:** no demostrado entre lectura de owner y eliminación.  
**APP-OWNER:** token/owner record no demuestra por sí solo atribución del inode realmente afectado.  
**FS-OWNER:** no se acredita en esta ruta y permanece separado de APP-OWNER.

### 3.2 Continuity temporary cleanup

Se mantienen tres familias de limpieza por nombre:

- `removeStaleTemporaryFiles()` enumera entradas por prefijo `.tmp`/`.tmp-...`, conserva sus pathnames y después ejecuta `rm(temporaryPath)`. La enumeración no prueba propiedad/rol APP-OWNER del objeto que ocupa el nombre al momento del remove.
- `writeEnvelope()` elimina `tempPath` por pathname después de un fallo de write/rename.
- `writeInitialEnvelope()` crea el temporal con `open(..., "wx")`, cierra el descriptor y luego usa `unlink(tempPath)`; el pathname no queda ligado por identidad al inode eliminado.

El límite de cantidad y el scan completo previo a borrar controlan recursos, no sustitución entre enumeración/verificación y eliminación.

### 3.3 Chronicle

La fuente actual conserva el mismo patrón de release: lectura del owner record y posterior `fsModule.rm(lockPath, { recursive: true, force: true })`. También barre temporales por nombre y limpia el temporal por pathname tras errores de publicación. El token/owner read no es una prueba fd-based del directorio que elimina la llamada posterior.

## 4. Pruebas existentes: alcance real

Los tests actuales cubren errores de lectura de owner, token distinto, fallos/reintentos de cleanup, persistencia separada de release y un interleaving de Chronicle en la brecha durante la que falta `owner.json`. El test Chronicle pausa el wrapper `fsModule.rm` y comprueba que el contender espera; no reemplaza el directorio de lock por un objeto independiente entre la última validación y la eliminación real.

Las pruebas Continuity de `notOwnedRelease` alteran el resultado de la lectura de `owner.json`; no sustituyen el directorio después de esa lectura y antes de que Node ejecute la eliminación recursiva. La inyección `fsModule.rm` permanece en el límite de API: no observa las operaciones internas `lstat/readdir/unlink/rmdir` de Node.

No se afirma que los tests sean inútiles: sí prueban contratos de error/handoff y caracterización API-level. No prueban O4 replacement-safe.

## 5. Reconciliación del seam `fsModule.rename`

El artefacto `NCS_M0_B2_RENAME_SEAM_VALIDATION_DESIGN_2026-11-29.md`, blob `1cbcc2a6f92cd7624f2516730e48c702d02eaa55`, ya contiene la revisión adversarial:

**VALID WITH CONDITIONS**, únicamente para caracterizar la operación de publicación `rename(tempPath,filePath)` de P07-18a/18b.

La misma revisión declara expresamente que no es un seam suficiente para cleanup/release de locks R1–R5. La razón es estructural: las cinco operaciones removederas son llamadas `fsModule.rm(...)` en rutas distintas; un wrapper de `rename` no las intercepta. Tampoco aporta evidencia para P07-19 cleanup, ni R-OBJ/R-NAME de esos `rm`.

Por tanto, reutilizar el seam rename para O4 sería una extrapolación inválida. Su validez condicionada para P07-18a/18b se conserva sin promoción a B2.

## 6. Evidencia que falta para O4

1. Un seam interno que observe la operación destructiva real que afecta al objeto, no solo el wrapper externo `fsModule.rm`.
2. R-OBJ fd-based del objeto exacto afectado, ligado a la operación y al rol APP-OWNER.
3. R-NAME/namespace continuo desde la última verificación hasta la operación efectiva, incluyendo cambios transitorios y sustitución de ancestros.
4. FS-OWNER separado por objeto/proceso, además de APP-OWNER.
5. Interleaving adversarial reproducible y atribución previa del actor como COVERED/RAW/PRIVILEGED/UNCLASSIFIABLE.
6. Cobertura de cada operación destructiva aplicable R1–R5 y de participantes del claim; no extrapolar desde un solo seam.
7. Fingerprint/runtime/target vinculados a la evidencia cuando el claim dependa de la semántica real Node/libuv/filesystem.

La política vigente ante incertidumbre sigue siendo conservar el residuo y STOP. No se selecciona mecanismo ni se propone una segunda limpieza por pathname.

## 7. Actividad y estado

Solo se recuperaron blobs/fuentes y se compararon contra el inventario ya preservado. No se modificó código/tests/workflows; no se ejecutaron tests, CI, Node, R1, Termux/POCO, stores, cleanup, readmission, tracing, commissioning ni efectos protegidos.

- O4: CONTRADICTED-CODE / GAP en los seams actuales.
- B2/P07-C: UNKNOWN / BLOCKING; mecanismo NONE SELECTED.
- B3/P05: GAP / UNKNOWN / OPEN.
- P09: OPEN / NOT ENFORCED; externos/dinámicos UNKNOWN.
- O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL.
- `authorization: NOT_EVALUATED`; commissioning/protected effects STOP.
- **NCS M0: INCOMPLETE.**

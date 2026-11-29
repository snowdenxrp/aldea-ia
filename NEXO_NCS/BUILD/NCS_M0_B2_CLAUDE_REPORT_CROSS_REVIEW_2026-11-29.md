# NCS M0 — Cross-review del informe adversarial Claude B2

**Fecha:** 2026-11-29  
**Rama:** `ncs-m0-p09-pre-read-admission-implementation-2026-11-29`  
**Base documental consultada:** checkpoint P09, crosswalk B2/B3 ratificado y fuentes de código de la rama.  
**Tipo:** revisión estática focalizada; no implementación, no pruebas, no cierre de gate.

## 1. Veredicto

El informe de Claude es técnicamente útil y conserva correctamente la distinción entre presencia estática de una ventana y alcanzabilidad runtime. Sus hallazgos sobre release por path, retry sin revalidación y clasificación de errores Chronicle quedan corroborados por el código consultado.

**B2 permanece UNKNOWN/BLOCKING.** No se selecciona mecanismo. No se autoriza cleanup, reclaim, bootstrap, readmission, tests destructivos ni operación R1. La propuesta `flock` sin unlink queda como hipótesis no ratificada.

## 2. Fuentes primarias verificadas

- `src/nexo/core/continuity-store-internal.mjs`, blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7`.
- `src/nexo/core/chronicle-store.mjs`, blob `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`.
- `NEXO_NCS/BUILD/NCS_M0_B2_B3_RATIFIED_DECISIONS_TO_EVIDENCE_CROSSWALK_2026-11-29.md`, blob `4eff5909770e88fd3457ad9b2003f32c1bbbd442`.
- `NEXO_NCS/BUILD/NCS_M0_P09_PRE_READ_ADMISSION_DEPENDENCY_CHECKPOINT_2026-11-29.md`, blob `d4cf2c8568465b656ff6b592e4ffedcb28b4647f`.
- `NEXO_NCS/DECISIONS/NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md`, blob ratificado `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94` (recuperado por blob; ruta no está presente en esta rama).
- `NEXO_NCS/DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md`, blob ratificado `6cc5b21448abc3d31e284aebda0d1b7be3e32514` (recuperado por blob; ruta no está presente en esta rama).
- CI workflows consultados: `.github/workflows/nexo-m0-acceptance.yml` y `.github/workflows/nexo-m0-repair-crash-cuts.yml`, ambos configuran Node.js **22**. El entorno R1 documentado usa Node.js **26.4**. Son versiones distintas; no extrapolar semántica/ABI del target desde CI.

## 3. Confirmación y corrección de hallazgos Claude

### 3.1 Continuity

Código completo confirma:

- `acquireLock`: `mkdir(lockPath)` seguido por `writeFile(owner.json)`.
- Si falla la escritura del owner, se ejecuta `rm(lockPath, { recursive:true, force:true })` sin volver a fijar/validar identidad del directorio.
- `release`: lee owner y compara token; luego `rm(lockPath)`.
- Si el primer `rm` falla, el retry ejecuta otro `rm(lockPath)` sin revalidar token ni identidad.
- En la rama de lock existente, si el lock es stale, el código NO lo elimina: devuelve `NEXO_CONTINUITY_STORE_LOCK_STALE_RECOVERY_REQUIRED`. Esto es fail-closed y no debe describirse como reclaim automático.

**Hallazgo adicional al informe Claude:** el cleanup del directorio incompleto dentro del catch de `writeFile(owner.json)` también es un removedor por nombre, separado de release. Si el namespace fuese sustituible por un actor concurrente, podría afectar el directorio que ahora ocupe ese nombre. La alcanzabilidad depende del modelo de actores y del seam; no está demostrada.

### 3.2 Chronicle

Código completo confirma:

- `mkdir(lock)` seguido por `writeFile(owner.json)`.
- Si falla la escritura de owner, cleanup recursivo por path sin revalidación.
- `release` lee owner/token y ejecuta `rm(lock)` por path sin una operación atómica que ate el nombre al objeto leído.
- `readLockOwner` captura cualquier error y devuelve `null`; en release, eso se traduce en `not_owned`.
- En acquire, si no se lee owner, se vuelve a intentar lectura acotada; ENOENT permite retry, otros errores producen UNKNOWN. Por tanto, la crítica de Claude aplica directamente a la ruta release, pero no debe generalizarse como si todo error de acquire se clasificara como un lock ajeno.
- El camino stale tampoco hace reclaim: devuelve `NEXO_CHRONICLE_LOCK_STALE_RECOVERY_REQUIRED`.

### 3.3 Inventario de removedores relacionados con lock

| Módulo | Operación | Contexto | Resultado estático |
|---|---|---|---|
| Continuity | `rm(lockPath)` | fallo al escribir owner después de mkdir | cleanup de lock incompleto, path-based |
| Continuity | `rm(lockPath)` | release normal | después de token check path-based |
| Continuity | `rm(lockPath)` | retry de release | sin segundo token check |
| Chronicle | `rm(lock)` | fallo al escribir owner después de mkdir | cleanup de lock incompleto, path-based |
| Chronicle | `rm(lock)` | release normal | después de token check path-based |
| Ambos | no hay `rm` | stale detection | exige recuperación explícita; no reclaim automático |

Las otras operaciones `rm/unlink/rename` en estos módulos que se observaron pertenecen a temporales de documentos, no al directorio `.lock`; no deben mezclarse con el inventario de removedores de lock.

## 4. Precisiones al informe Claude

1. **N1/C1:** son ventanas check-then-act reales en el código. Su explotación/alcanzabilidad no está demostrada. Los módulos declaran que `filePath` es configuración confiable y que el caller debe impedir que procesos no confiables muten rutas o lock entries; también declaran que no reclaman resistencia a symlink/path attacks. La frontera exacta de actores R1 debe gobernar el análisis.
2. **COVERED/RAW:** el crosswalk no define esas categorías como una taxonomía completa. La ratificación P07 V2.2/V2.3 indica que ningún participante concreto se declara COVERED sin evidencia de que P-03/P-04 controle efectivamente su ruta. La decisión APP-OWNER/O6 también dice que RAW-1 no se declara COVERED sin evidencia de admisión/exclusión. Claude hizo bien en pedir la definición/fuente primaria y no asumirla.
3. **D6:** no debe usarse para declarar imposible toda sustitución. Solo limita el modelo de amenaza aprobado; no prueba que todos los escritores relevantes estén cubiertos ni que no existan rutas de limpieza internas.
4. **dirfd:** la objeción de Claude es correcta: descriptor estable no equivale a compare-and-unlink. El crosswalk ratificado ya registra esa limitación y exige el seam destructivo real y un oráculo R-OBJ/R-NAME.
5. **fs.rm:** el código pasa un path string a la API de Node; no pasa un descriptor. CI usa Node 22 y R1 documenta Node 26.4. No se ejecutó comprobación de syscall/libuv/FS del POCO. La conclusión path-based se limita a la interfaz observada; la syscall efectiva del target sigue UNKNOWN.
6. **B2/B3:** no hay cambio de estado. El crosswalk ya establece B2 UNKNOWN/BLOCKING y B3 GAP/UNKNOWN. Ningún fragmento ni informe sustituye evidencia del seam real.

## 5. Respuestas a los cuatro pedidos de Claude

1. **Inventario de removedores:** completado estáticamente para ambos módulos; incluye también cleanup de lock incompleto en acquire. No se encontró reclaim automático de stale locks en los fragmentos completos de estos dos módulos.
2. **Continuity readLockOwner/acquireLock:** recuperados completos en el archivo fuente. `readLockOwner` devuelve null ante errores; acquire trata ENOENT como posible ventana mkdir→owner y reintenta, mientras que errores no-ENOENT elevan UNKNOWN. Lock stale exige recuperación explícita.
3. **Definiciones R1/COVERED/RAW:** R1 está documentado en el handoff/crosswalk: Android sandbox, HOME privado Termux, foreground manual, sin root; POCO X7 Pro Android 16/API36, Termux F-Droid 0.119.0-beta.3, Node 26.4, Git 2.55; fingerprint efectivo kernel/filesystem pendiente. No se obtuvo en esta rama una definición normativa completa de COVERED/RAW; las actas recuperadas confirman que no se puede declarar COVERED sin evidencia de control/admisión/exclusión. No inventar definición restante.
4. **Node CI:** los workflows M0 consultados usan Node.js 22; R1 usa Node 26.4. Esto no demuestra por sí solo semántica de fs/libuv del dispositivo ni la syscall/FS efectiva.

## 6. Estado y siguiente paso

- B2: **UNKNOWN / BLOCKING**.
- B3: **UNKNOWN / BLOCKING**, fuera de esta revisión focalizada.
- Mecanismo P07: **NONE seleccionado**.
- Cleanup real/reclaim/readmission: **NO AUTORIZADO**.
- `authorization: NOT_EVALUATED`; commissioning y protected effects STOP.
- NCS M0 sigue INCOMPLETO.

Siguiente trabajo permitido: revisar la matriz de evidencia contra el inventario anterior y localizar la definición normativa completa de COVERED/RAW si es necesaria para clasificar actores. No repetir el caller census, no ejecutar experimentos destructivos, y no seleccionar `flock` ni otra primitiva sin propuesta y ratificación del propietario.

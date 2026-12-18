# 03 — Ataques adversariales y contraejemplos

**Misión:** SNOW — NCS M0 Independent Closure Intelligence (Kevin, 2026-12-17 20:10 CST). **Método:** solo lectura sobre clon local `~/workspace/nexo-ncs/aldea-ia`, rama `ncs-m0-p01g-template-interpolation-fix-2026-12-05`, HEAD `14419197c3529cef744705eac3c3dc2615bb3578`; refs locales sin fetch; sin ejecutar código del repo ni `npm test`; sin R1/stores/main/PR#110. **Etiquetas:** EVIDENCIA (fuente primaria citada) / PROPUESTA / HIPÓTESIS / UNKNOWN. Ningún PASS/CLOSED/CI-VERIFIED nuevo se declara en esta misión; los PASS citados son registros documentales previos en su alcance y SHA exactos. `authorization: NOT_EVALUATED`; efectos protegidos STOP; UNKNOWN-STOP se conserva. **M0 sigue INCOMPLETE.**


## Síntesis: dónde están los falsos PASS más peligrosos (EVIDENCIA de áreas A–E)

1. **CI de otro alcance/SHA como cierre de gate:** CI #4641 (RAW-1, `ac01c1f…`) no demuestra B2/B3/O7/P09/P05; CI #4636 no cierra P01-G; runs adyacentes STEP4/5 no ejecutan el guard. Transferir PASS entre SHA o alcances es el falso PASS recurrente del expediente.
2. **Token correcto ⇒ objeto correcto (B2):** falso. Leer token por path y luego `rm` recursivo por path admite swap del directorio lock entre check y borrado: se borra el sustituto y se reporta `released`.
3. **Stale fabricado ⇒ crash demostrado (B3):** falso. PID imposible + `utimes` no es SIGKILL del dueño con reaping y descubrimiento independiente; el Set process-local muere con el proceso.
4. **Destino fijo ⇒ separación física (O7):** falso. Symlink de directorio padre/bind/hardlink de auxiliares/copia del árbol reubican el destino «fijo»; rename sobre symlink de archivo no lo sigue, pero los auxiliares sí caen dentro del perímetro.
5. **Guard de launcher ⇒ perímetro cerrado:** falso con preload `NODE_OPTIONS`, import directo ESM, loaders computados, queries pre-read y divergencia de main.
6. **«Ya hay --root» ⇒ P08 implementado:** falso. No hay resolver común y append inicializa Chronicle en la misma invocación contra la decisión ratificada.
7. **Ratificación ⇒ cierre:** falso en P05-C, P08, P09 alcance, LP-1…6, RAW-2 política. Decisión ≠ mecanismo ≠ evidencia.
8. **Snapshot puntual ⇒ control sostenido (E2/E3/O8):** falso. Capturas de procesos/servicios no prueban ventana; fingerprint histórico no es invocation-bound.
9. **Lockfile+PID / lease sin fencing / O_NOFOLLOW como contención de árbol:** falsas soluciones de literatura (fragmento 07): PID reuse, suspensión Android rompe leases, O_NOFOLLOW solo componente final.
10. **Ausencia ⇒ AVAILABLE:** el ataque central B3/P05: ENOENT que borra marca y readmite, bootstrap que recrea revisión 0, `loadState` fail-open revisión 0 (RAW-2b). Todo lo no-AVAILABLE-durable debe bloquear.

Los contraejemplos concretos, aplicables al diseño real leído y ninguno ejecutado en esta misión, están en los anexos por área siguientes (15 en A, serie alias/superficie en B, falsos PASS P05 en C, contraejemplos P08 en D, falsos PASS transversales en E/02, falsas soluciones en literatura/06).

---


---

# Área A — P07-C (B2/B3): identidad de objeto, sustitución TOCTOU, liberación de ownership, crash del propietario y descubrimiento durable

**Misión:** NCS M0 Closure Intelligence (Kevin, 2026-12-17). **Método:** SOLO LECTURA; refs locales; sin fetch/push, sin ejecutar código del repo ni `npm test`, sin R1/stores. **Repo:** `~/workspace/nexo-ncs/aldea-ia`, HEAD `14419197c3529cef744705eac3c3dc2615bb3578`, rama `ncs-m0-p01g-template-interpolation-fix-2026-12-05` (árbol limpio al inspeccionar). **Estado que se conserva:** M0 INCOMPLETE; P07-C **UNKNOWN/BLOCKING**; `authorization: NOT_EVALUATED`; protected effects STOP. Nada en este fragmento declara PASS/CLOSED ni decide por el propietario.

**Etiquetas:** EVIDENCIA = verificable en ruta+línea/blob citados; PROPUESTA = opción de diseño, no decisión; HIPÓTESIS = posibilidad no medida; UNKNOWN = no resuelto, con el faltante explicitado.

---

## 1. Definiciones precisas

### 1.1 P07-C y su contrato

- EVIDENCIA: P07 V2.2 (base) + V2.3 (delta) están **ratificados como contrato documental** por el propietario el 2026-11-27 (`NEXO_NCS/DECISIONS/NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md`, blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`, §§1–3). La ratificación **no** selecciona mecanismo, **no** declara COVERED a ningún participante concreto sin evidencia P-03/P-04, **no** cierra P05/P07/P09/O7 y **no** autoriza implementación por sí sola (§2).
- EVIDENCIA: decisiones ratificadas aplicables (`NEXO_NCS/BUILD/NCS_M0_B2_B3_VERIFIABLE_DESIGN_PACKAGE_2026-11-28.md`, blob `23d37c07686342b74734729d46856eb95d909274`, §2): **P07-A** raíz única explícita; symlink/bind-mount/alias/resolución ambigua ⇒ STOP/UNKNOWN salvo clasificación expresa; hardlinks = clase separada. **O6/G5** reclasificación de BLOCKED solo manual, por incidente, con expediente y decisión expresa previa a cleanup/readmisión; ningún PID/token/TTL/timestamp/ausencia reclasifica. **APP-OWNER** atribución estricta objeto exacto ↔ operación admitida ↔ rol ↔ lifecycle; token/nombre/PID/antigüedad/hash/FS-OWNER aislados no bastan; sin atribución demostrada se conserva el residuo y queda UNKNOWN/BLOCKED. **Residuos:** retención indefinida en M0, sin TTL/cuota/purga automática.
- EVIDENCIA: semántica de admisión adjudicada 2026-12-06: solo un estado durable `AVAILABLE` explícitamente aprobado permite admisión; todo otro estado (OWNED/IN_PROGRESS, incompleto, corrupto, ausente, ilegible, sustituido) bloquea / UNKNOWN-STOP; el estado persistido no necesita llamarse literalmente `BLOCKED`; O6 es la única vía manual de restaurar `AVAILABLE`; ninguna recuperación automática, inferencia stale, test PID/token/edad, liberación de lock o salida de proceso restaura admisión (`NEXO_NCS/BUILD/NCS_M0_CONTINUITY_HANDOFF_2026-12-04.md`:770–815; STATUS 2026-12-06, §«PRECEDENCIA — P07-C B2/B3», líneas 59–79 del blob HEAD `fc713a1add9c9a98861029485274fdff55a324d0`).
- EVIDENCIA (C3, resuelto normativamente, no técnicamente): cualquier desplazamiento temporal del nombre protegido o modificación de `nlink` de un inode protegido cuenta como afectación aunque se restaure; eliminar un hardlink propio al inode protegido es afectación; rol del inode desconocido/ambiguo ⇒ UNKNOWN/BLOCKED sin cleanup (`NEXO_NCS/BUILD/NCS_M0_D2_P07_C3_HARDLINK_NLINK_RECONCILIATION_2026-11-25.md`, blob `bf22a8b1f2d319994100d40c0698f1ec8a370cf1`, §§1–3). La reversibilidad posterior no neutraliza la afectación (STATUS:575–580).

### 1.2 B2 / O4 — cleanup/release replacement-safe (identidad de objeto + sustitución TOCTOU)

- EVIDENCIA (definición): «cleanup/release solo afecta al objeto exacto atribuido a la operación; sustituto protegido intacto; APP-OWNER y seam interno real» (`NCS_M0_B2_B3_CANDIDATE_SUFFICIENCY_REVIEW_2026-11-28.md`, blob `e5e828c92132eac56f21cd5d2d73277a36175a3b`, §1). O4: «Release/cleanup solo afecta el objeto adquirido», con sustitución entre el fallo inyectado y la syscall destructiva (no barrera externa), centinela con fd/nombre/identidad/nlink, y el sustituto no se elimina (matriz O1–O9 reconciliada, `NCS_M0_D2_P05_P07_O1_O9_VERIFICATION_MATRIX_2026-11-25_RECONCILED_2026-11-26.md`:28).
- Sub-brechas B2:
  1. **Atribución APP-OWNER** objeto↔operación↔rol↔lifecycle en el seam real, inmediatamente antes de la operación destructiva efectiva (design package §4). PID/token/hash/nombre/inode aislado no la prueban (crash-cut C9, `NCS_M0_COMPOSED_ADMISSION_CRASH_CUT_ANALYSIS_2026-11-28.md`, blob `1c700c023061239819e52c8a6a48a5d11a37747c`, §5).
  2. **R-OBJ:** identidad del objeto *realmente afectado* por la syscall destructiva, vinculada atómicamente a la precondición comprobada. Check de I1 seguido de `unlinkat(name)` puede eliminar I2 tras sustitución; dirfd no es compare-and-unlink (crash-cut C5; composición NO-GO 366b945d §3, fila R-OBJ).
  3. **R-NAME:** continuidad nombre/namespace en el instante destructivo; desplazamiento temporal del nombre protegido = afectación (C3/G2).
  4. **Identidad estable del objeto de coordinación** entre invocaciones (O3): `st_dev`/`st_ino` observados sin tratarlos como eternos; sustitución del nombre del lock divide participantes entre inodes (crash-cut C6).
  5. **Seam interno real** en la ruta del producto (P07-19), no hook externo ni barrera del harness; syscall efectiva identificada; oráculo fd/R-OBJ/R-NAME/nlink/centinelas antes/después (design package §4; matriz O4).
  6. **Alcance de actores:** serialización solo vale para COVERED demostrados; RAW se caracteriza, no se le atribuye prevención; UNCLASSIFIABLE ⇒ STOP (sufficiency review §3; composición NO-GO §3).

### 1.3 B3 / O1+O2+O5 (+O6, O9) — BLOCKED durable y descubrimiento

- EVIDENCIA (definición): «BLOCKED persiste fuera del proceso y sobrevive a su terminación; nueva invocación descubre el estado sin inferir por PID/edad/ausencia; pérdida/sustitución/ilegibilidad/ENOENT nunca readmite» (sufficiency review §1). O1: estado en almacenamiento independiente del proceso, SIGKILL del dueño tras escribir BLOCKED y antes del release, lectura por proceso separado con reaping confirmado (matriz:25). O2: descubrimiento sin inferir por PID/edad/ausencia; el resultado depende solo del estado persistido (matriz:26). O5: sin readmisión por pérdida/sustitución/ilegibilidad/desaparición; ENOENT no habilita adquisición (matriz:29). O6: salida solo por procedimiento aprobado (matriz:30). O9a/b/c: commit de negocio, resultado de release y readmisión separados; el resultado de release no autoriza nueva adquisición (matriz:35–41).
- Sub-brechas B3:
  1. **Orden de persistencia:** estado no-disponible durablemente confirmado *antes* de store I/O/dispatch; si el dueño muere antes de ese commit, no debió despachar (crash-cut §3 pasos 3–4, §4).
  2. **Supervivencia a muerte del dueño** (SIGKILL/crash) y **descubrimiento por invocación independiente** en el mismo namespace, sin predicado PID/edad/ausencia.
  3. **Anti-reinitialization:** registro ausente/corrupto/ilegible/sustituido/ENOENT ⇒ STOP/UNKNOWN; bootstrap jamás recrea `AVAILABLE` (crash-cut C7; composición NO-GO §3).
  4. **Exclusión compartida linealizable:** sin CAS/transacción, dos lectores de `AVAILABLE` pueden admitirse ambos (crash-cut C2); lock vivo y cuarentena durable son estados distintos: flock/fcntl/OFD se libera al morir el proceso y no conserva BLOCKED (sufficiency review §4; crash-cut C1).
  5. **Durabilidad declarada con precisión:** process-crash ≠ restart ≠ FS recovery ≠ power-loss; fsync(file) ≠ fsync(directory) ≠ durabilidad física; sidecars/WAL/VFS/mount propios (design package §5; composición NO-GO fila O8: UNKNOWN, sin evidencia target).
  6. **Separación O9:** negocio/release/readmisión como campos y decisiones independientes.

### 1.4 Estado documental vigente (no repetir)

- EVIDENCIA: STATUS HEAD (líneas 59–79) reconcilia B2/B3 al HEAD `7113e407…` con blobs idénticos a los del HEAD actual en los archivos de lock (ver §2): **B2/O4 UNKNOWN/BLOCKING** (el token leído no demuestra que el objeto alcanzado por el `rm` posterior sea el atribuido por APP-OWNER; sin seam interno real, syscall/objeto afectado ni oráculo R-OBJ/R-NAME/centinelas); **B3/O1/O2/O5 GAP/UNKNOWN** (Set process-local; PID/edad no autoritativos; sin crash real del dueño + reaping + persistencia sincronizada + lectura independiente de BLOCKED). Instrucción de no repetición: no repetir barrido `d8b5ca8`, matriz O1–O9, comparación de familias, tests owner malformed/stale/contender/retry ni CI #4641 mientras los blobs sean idénticos; no implementar B2/B3 sin mecanismo elegido y autorización explícita aplicable a P07 V2.3.
- EVIDENCIA: la composición candidata (admisión viva + registro persistente + resolución anclada) fue evaluada **INSUFICIENTE / NO SELECCIONABLE** con la evidencia actual, sin declarar imposibilidad universal (`origin/ncs-m0-b2-b3-composition-sufficiency-2026-11-29` = `366b945d62f700f76fcd07cf088452594d25d75c`, doc `NCS_M0_B2_B3_COMPOSITION_SUFFICIENCY_NO_GO_2026-11-29.md` §§3–6; no es ancestro de HEAD). Ningún candidato individual (Node path-based, dirfd/openat2, flock/fcntl/OFD, lock file PID/token/TTL, SQLite) demuestra B2+B3+dependencias (sufficiency review §2).

---

## 2. Mecanismos existentes en el código (antes de proponer nada)

### 2.1 Blobs y divergencia entre ramas (verificado localmente)

| Archivo | HEAD `14419197` | `366b945d` composición | `72fb60e3` chronicle-race | `501964b0` claude-delta | `602afee4`/`c8bc045f`/`ed8397b6`/`eef5e98d` |
|---|---|---|---|---|---|
| `src/nexo/core/continuity-store-internal.mjs` | `129ece5a…` | `129ece5a…` (igual) | `c13cfc2b…` | `c13cfc2b…` | ausente (pre-split) |
| `src/nexo/core/chronicle-store.mjs` | `59d2fdeb…` | `59d2fdeb…` (igual) | `a239e50a…` | `3b29a920…` | `59d2fdeb…` (igual) |
| `src/nexo/core/continuity-store.mjs` (facade) | `4a325311…` | `b573d1dc…` | `b573d1dc…` | `b573d1dc…` | `c1eb81bf…` |
| `src/nexo/core/resource-limits.mjs` | `98355d5d…` | — | `a15fa2f7…` | `a15fa2f7…` | — |
| `tests/nexo/continuity-store.test.mjs` | `5c622a3c…` | `5c622a3c…` (igual) | `b434443a…` | `b434443a…` | `1219b88a…` |
| `tests/nexo/chronicle-store.test.mjs` | `8e182932…` | `8e182932…` (igual) | `de93c0e8…` | `e70f989a…` | `8e182932…` |

- EVIDENCIA: `602afee4` (o7-p07c-traceability), `ed8397b6` (p07-c3) y `eef5e98d` (writer-reader-inventory) son ancestros de HEAD; `366b945d`, `72fb60e3`, `501964b0`, `c8bc045f` **no** lo son (merge-base de las tres B2 = `b2e4238f…`). Es decir: la corrección de contrato de lectura de owner y la corrección de carrera Chronicle de las ramas B2 **no están en HEAD**; HEAD conserva el código que STATUS 2026-12-06 ya dictaminó insuficiente. La facade HEAD (`continuity-store.mjs`:44–48) expone solo `loadCurrent`/`commitIfCurrent` y rechaza `fsModule` (inyección solo test-internal); eso acota la superficie pública pero no cambia la semántica del lock interno.
- EVIDENCIA: qué cambia la rama `72fb60e3` respecto de HEAD (diff de código): `readLockOwner` distingue `not_found` / `unknown` / `read` vía `readUtf8FileBoundedWithOpenDisposition`; release devuelve `unknown` (antes todo error/ausencia/malformado colapsaba a `not_owned`) y los wrappers tratan `unknown` como release fallido; en Chronicle, ante `owner.json` ausente con directorio presente, el contender hace `stat` y espera acotado en vez de reintentar `mkdir` de inmediato. **No** cambia: token+`rm(lockPath,{recursive:true,force:true})` por path, predicado stale PID+edad, Set process-local, ausencia de fsync/dirfd/flock/nlink/ino. En Continuity de esa misma rama, el contender ante owner ausente sigue con `continue` inmediato (sin el `stat`+espera de Chronicle): asimetría persistente incluso en la rama corregida.

### 2.2 Diseño real del lock en HEAD (ambos stores, casi gemelos)

Continuity: `src/nexo/core/continuity-store-internal.mjs` blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7`. Chronicle: `src/nexo/core/chronicle-store.mjs` blob `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`.

- **Adquisición:** `mkdir(lockPath)` donde `lockPath = filePath + ".lock"` (Continuity:21–23,58; Chronicle:40,65) — exclusión cooperativa por existencia de directorio, resolución por path en cada operación. Sin modo explícito (umask), sin fd retenido sobre el directorio, sin `O_NOFOLLOW`, sin dirfd.
- **Owner record:** `writeFile(lockPath/owner.json, {pid, token[, createdAt]})` (Continuity:53–60; Chronicle:67; Chronicle no guarda `createdAt`). Token = `` `${pid}-${Date.now()}-${Math.random().toString(36).slice(2)}` `` (Continuity:53; Chronicle:61): no criptográfico, predecible en estructura, legible por quien lea `owner.json` (modo por defecto). Si `writeFile` falla, cleanup `rm(lockPath,{recursive,force})` por path (Continuity:64; Chronicle:71).
- **Contención:** ante `EEXIST`, lee owner (bounded, `readUtf8FileBounded` abre por path `open(filePath,"r")`, `resource-limits.mjs`:33–55, blob `98355d5d…`); owner ausente (`ENOENT`) ⇒ `continue` inmediato sin espera (Continuity:112–114; Chronicle:106–108); owner malformado/oversized/schema inválida ⇒ `LOCK_STATE_UNKNOWN` fail-closed y lock preservado (Continuity:115–124; Chronicle:109–119); edad = `Date.now() - stat(lockPath).mtimeMs`; **stale** = edad > 60 000 ms **y** `!processIsAlive(pid)` (`process.kill(pid,0)`, `EPERM` = vivo) ⇒ `LOCK_STALE_RECOVERY_REQUIRED`, sin reclaim automático (Continuity:125–140; Chronicle:120–132). En caso contrario espera 10 ms hasta deadline.
- **Liberación:** relee owner por path; si `current?.token !== token` ⇒ `{status:"not_owned"}` sin borrar (Continuity:67–69; Chronicle:75–77). En HEAD, *todo* fallo de lectura (ausente, malformado, oversized, EACCES, JSON inválido) colapsa a `null` en `readLockOwner` (Continuity:30–39; Chronicle:48–57) y por tanto a `not_owned`: se pierde la distinción token-distinto vs estado-no-verificable (diagnóstico ya registrado en la reconciliación delta `501964b0` §3). Si el token coincide: `rm(lockPath,{recursive:true,force:true})` por path (Continuity:71; Chronicle:78). Continuity reintenta una vez ante fallo y, si persiste, añade `lockPath` a `lockReleaseFailures`, un **`Set` en memoria del proceso** (Continuity:13,74–92); Chronicle no reintenta ni registra nada.
- **Descubrimiento de release fallido (solo Continuity, solo mismo proceso):** `acquireLock` consulta el Set; si el path sigue existiendo ⇒ `LOCK_RELEASE_FAILED`; si `access` da `ENOENT` ⇒ borra la marca y **readmite** («Explicit external cleanup removed the previously failed lock», Continuity:43–52). Chronicle carece incluso de eso.
- **Wrappers:** release `failed`/`not_owned` convierte el resultado en fallo/bloqueo preservando `persistenceStatus` separado (Continuity:387–390, 470–481, 561–572; Chronicle:281–293, 376–388) — separación O9a parcial real. Continuity `loadCurrent` **toma el lock** (crea directorio `.lock` para leer; un crash durante la lectura deja huérfano que bloquea escritores); Chronicle `loadCurrent` **no** toma lock ni consulta estado de admisión (Chronicle:238–241): lee a través de un lock stale/bloqueado sin señalarlo.
- **Publicación:** temporal de nombre estable `${filePath}.tmp`, `writeFile` por path (sigue symlinks, trunca hardlink destino), `rename(temp, filePath)` por path (Continuity:208–218; Chronicle:186–197). `removeStaleTemporaryFiles` escanea el directorio y borra por path todo `*.tmp`/`*.tmp-*` que sea `entry.isFile()` (Continuity:173–201; Chronicle:155–183): un symlink temporal no es `isFile()` en el Dirent, se salta en el escaneo y luego `writeFile(temp)` lo sigue. `initializeExclusive` (Continuity:255–315) es el único seam más fuerte: temporal único con `open(wx,0o600)` + `copyFile(...,COPYFILE_EXCL)`; pero su cleanup es `unlink(tempPath)` por path (268, 310) y la copia no es visibilidad atómica (comentario 258–261).
- **Bootstrap:** `initialize` hace `access(filePath)`; `ENOENT` ⇒ escribe revisión 0 (Continuity:435–455; Chronicle:262–280). No hay tombstone/registro de admisión: si el store desaparece, se recrea como nuevo. Anti-reinitialization (O5) no existe como mecanismo.
- **Declaraciones honestas en el propio código:** «does not claim fsync/power-loss durability… filePath is trusted configuration, not a sandbox boundary… Symlink/path-attack resistance is not claimed» (Continuity:323–327; Chronicle:202–206). EVIDENCIA: en `src/nexo` + `scripts` de HEAD no hay `fsync`/`datasync`/`flock`/`fcntl`/`openat`/`O_NOFOLLOW`/`nlink`/`ino` (grep; únicos hits son los comentarios de no-claim y `unlink`). Todos los seams destructivos son `rm`/`unlink`/`rename` por path: Continuity 64/71/78/199/214/216/268/310; Chronicle 71/78/178/193/195; más `scripts/simulate.mjs` (blob `ec322cdf…`, idéntico en HEAD y `72fb60e3`):63,74,246,251,253 — lock hermano con token y, si clasifica stale, **elimina el lock por nombre y continúa** (STATUS líneas 42–46), es decir un tercer removedor con reclaim automático que los stores no tienen; pertenece al perímetro RAW-2/O7 pero comparte namespace potencial.

---

## 3. Qué demuestran realmente los tests existentes (y qué no)

Tests HEAD: `tests/nexo/continuity-store.test.mjs` blob `5c622a3c…` (1010 líneas), `tests/nexo/chronicle-store.test.mjs` blob `8e182932…` (721 líneas). Son scripts de aserciones secuenciales con `fsModule` inyectado; no se ejecutaron en esta misión (prohibido); se describe lo que *probarían si pasan*, según su texto.

**Demuestran (parcial, valioso, no repetir):**
- Owner malformado / schema inválida (`42`) / oversized ⇒ `LOCK_STATE_UNKNOWN`, lock preservado, sin inicializar (Continuity test:259–297; Chronicle test:179–215).
- Lock stale fabricado (pid `2147483647`, `utimes` −120 s) ⇒ `LOCK_STALE_RECOVERY_REQUIRED` en commit y en `loadCurrent` Continuity; owner intacto; reanudación solo tras `rm` explícito del test (Continuity:299–328). Chronicle: append rechazado, pero `loadCurrent` devuelve entradas a través del lock stale (Chronicle:217–232) — confirma la asimetría de lectura.
- Contender interproceso: hijo real (`spawn`) espera mientras existe lock con pid vivo y **reanuda tras retirada explícita** del lock por el padre; commit solo después (Continuity:330–406). Es espera cooperativa + retirada externa, no crash del dueño ni BLOCKED durable (STATUS:69).
- Release: fallo transitorio de `rm` inyectado ⇒ `released_after_retry` con resultado de persistencia separado; fallo persistente ⇒ `failed` + `persistenceStatus:"committed"` + lock remanente + **mismo proceso** rechazado por el Set; tras `rm` externo el test termina (Continuity:408–505 aprox.). Chronicle: token distinto inyectado vía `open` falso ⇒ `not_owned`, handoff bloqueado, lock no borrado; fallo de `rm` ⇒ `failed` (Chronicle:234–330 aprox.).
- Fallo de escritura de owner ⇒ no queda directorio lock (Continuity:122–141; Chronicle:129–146); errores OS de adquisición normalizados (Continuity:143–176; Chronicle stat-failure:148–177).

**No demuestran (huecos exactos):**
- Ningún caso de **sustitución entre lectura de token y `rm`** (rename/symlink/hardlink del lock, de `owner.json`, del temporal o del store) en ninguno de los dos tests: el `not_owned` de Chronicle se inyecta falsificando `open`, sin intercambiar el objeto; no hay centinelas, fd retenido, `st_dev/st_ino`, `nlink` ni R-OBJ/R-NAME.
- Ningún **crash real del dueño** (SIGKILL a un proceso que posee el lock, reaping confirmado) seguido de descubrimiento por proceso independiente; el único `SIGKILL` es el timeout que mata al *contender* (Continuity:396). `repair-settlement-crash-cuts.test.mjs` (blob `475ae54e…` citado en STATUS:70) prueba cortes de settlement de negocio, no crash del dueño del lock.
- Ninguna persistencia sincronizada: sin fsync en código, ningún test puede demostrar durabilidad ante power-loss/FS recovery; los tests corren en tmpdir del runner, no en R1/Termux.
- La rama `72fb60e3` añade (no en HEAD): test determinista de carrera de liberación Chronicle (pausa tras borrar `owner.json`, contender observa directorio sin owner, ambos appends commitean, revisión 2) y escenarios owner-read `unknown` vs `not_owned` (+87 líneas Continuity, +173 Chronicle). Su CI exact-SHA `74452d98…` SUCCESS está registrada en el doc de la rama, con alcance explícito: no prueba R1, B2/P07-C ni B3. Aun integrada, no tocaría identidad de objeto ni durabilidad.

---

## 4. Contraejemplos adversariales concretos (solo aplicables al diseño real leído)

Actor supuesto: proceso con escritura en el directorio del store (RAW o COVERED que se desvía); el propio código declara que no resiste mutación de paths/lock entries por procesos no confiables (Continuity:325–327). Frente a COVERED cooperativos puros varias secuencias no ocurren; el punto B2 es que la cobertura COVERED no está demostrada (P09/O7 abiertos) y el contrato exige atribución, no confianza.

### B2 — identidad/sustitución
1. **Swap del directorio lock entre token-check y `rm` recursivo** (Continuity:68–71; Chronicle:76–78): A lee owner con su token; B `rename(lock, lock.bak)` y `rename(sustituto, lock)` donde sustituto contiene centinela/protegido; A ejecuta `rm(lock,{recursive,force})` y borra el árbol sustituto, reportando `released`. El token validó un objeto; el `rm` afectó otro. Sin fd/inode vinculado, indistinguible en el resultado. El reintento de Continuity (78) abre una segunda ventana idéntica.
2. **Swap entre `mkdir` y `writeFile(owner.json)`** (Continuity:58–60): B sustituye el directorio recién creado por un symlink a un directorio protegido o por un directorio con `owner.json` symlink a un archivo protegido; `writeFile` sigue el symlink y **trunca/escribe** el destino con JSON de owner. Idem en cleanup tras fallo de owner (64): `rm` recursivo sobre el sustituto.
3. **Temporal estable symlink/hardlink** (Continuity:188,213; Chronicle:170,192): B pre-crea `${file}.tmp` como symlink a protegido (el escaneo lo salta por no ser `isFile()`) o como hardlink al inode protegido; `writeFile(temp)` trunca el contenido protegido (afectación de contenido y, si luego `removeStaleTemporaryFiles`/`rm(temp)` borra el nombre hardlink, decremento de `nlink`: afectación C3 aunque el contenido se restaure). `rename(temp,filePath)` después publica sobre el nombre del store.
4. **Sustitución del store entre validación y `rename`** (Continuity commit: readEnvelope/revisión → writeEnvelope rename 214; initialize: access ENOENT → rename): B reemplaza `filePath` por otro objeto (o hardlink al protegido) tras la comprobación de revisión/ausencia; el `rename` desplaza el nombre sustituto — desplazamiento del nombre protegido = afectación C3 — y el commit «condicional» deja de ser condicional sobre el objeto leído (lost update / publicación sobre objeto no validado).
5. **`removeStaleTemporaryFiles` por prefijo de nombre** (Continuity:188–200): borra todo `*.tmp-*` regular del directorio sin atribución APP-OWNER; un temporal ajeno/protegido con ese prefijo (o hardlink a protegido) se elimina/decrementa `nlink` bajo el lock del store, sin seam ni centinela. Igual `scripts/simulate.mjs`:246 por prefijo.
6. **Carrera contender vs liberación en curso (HEAD, ambos stores):** owner ausente durante el `rm` recursivo de liberación ⇒ contender `continue` y reintenta `mkdir` de inmediato (Continuity:114; Chronicle:107); si recrea el directorio mientras el `rm` anterior sigue recorriendo el path, el `rm` puede borrar el lock/owner del nuevo dueño (ambos creen poseer; o `ENOTEMPTY`/residuo). Diagnosticado y corregido solo para Chronicle en `72fb60e3`; en HEAD sigue presente en ambos, y en Continuity incluso en la rama.
7. **Token forjable/copiable:** token predecible en estructura y legible en `owner.json`; quien lo lea puede fabricar un lock con el token esperado o un owner que haga pasar el check sobre un objeto sustituto. El token autentica conocimiento de una cadena, no APP-OWNER ni identidad del objeto (sufficiency §3).
8. **PID reuse / predicado stale:** (a) pid del dueño muerto reutilizado por proceso vivo ajeno + edad >60 s ⇒ nunca stale: timeout perpetuo (pérdida de viveza, fail-closed). (b) pid en otro namespace (contenedor/Termux reiniciado) inexistente o ajeno ⇒ clasificación sin relación con el dueño real. (c) zombie no reapado: `kill(pid,0)` tiene éxito ⇒ «vivo». (d) edad desde `mtime` del directorio: cambia al crear/borrar `owner.json`, manipulable con `utimes`, sensible a skew de reloj (`Date.now()` vs mtime). `createdAt` se guarda (Continuity) pero no se usa en el predicado. O2 prohíbe que este predicado sea autoritativo; hoy es el único clasificador stale.
9. **`not_owned` colapsado (HEAD):** EACCES/oversized/malformado/ausencia al releer owner en release ⇒ `not_owned`, handoff bloqueado pero residuo sin registro durable ni distinción diagnóstica; un operador/test que solo mire `status` puede tratarlo como «otro dueño legítimo» y retirar el lock manualmente sin expediente O6.

### B3 — crash/descubrimiento/readmisión
10. **Crash tras `mkdir`, antes de `owner.json`:** queda directorio vacío; todo contender lee `ENOENT` y hace `continue` en bucle (con deadline) sin clasificar stale ni BLOCKED: bloqueo indistinguible de «creador lento», sin descubrimiento durable; solo timeout. Crash tras owner pero antes/durante store I/O: queda lock con pid muerto; el siguiente proceso espera hasta que edad>60 s y entonces exige recuperación explícita por predicado PID/edad (prohibido como autoritativo) — no hay estado BLOCKED registrado antes del I/O que descubrir.
11. **Crash tras `rename` de publicación, antes/durante release:** negocio commiteado, lock huérfano; nueva invocación no puede distinguir «commit hecho, release incierto» de «nada hecho» salvo inferir por revisión del store (O9b/O9c sin registro). Reintento puede duplicar negocio o readmitir sin O6.
12. **Release fallido + crash del proceso:** el Set de Continuity muere con el proceso; proceso nuevo solo ve un directorio lock y aplica espera/stale PID-edad. Chronicle ni siquiera tiene Set: el mismo proceso puede reintentar append y esperar/timeout/stale. No hay BLOCKED que sobreviva (O1 contradicho por diseño process-local; matriz O1 GAP, O5 CONTRADICTED-CODE).
13. **Readmisión por ENOENT:** mismo proceso Continuity: si el lock desaparece (cleanup externo, otro actor, FS), la marca se borra y se readmite sin expediente (43–52). Proceso nuevo: ausencia de lock = adquisición normal. Si desaparece el *store*, `initialize` recrea revisión 0 (bootstrap AVAILABLE): C7/O5 fail-open directo.
14. **Power-loss / FS recovery:** sin fsync de archivo ni de directorio en mkdir/writeFile/rename/rm, tras corte de energía pueden resucitar lock borrado, perderse rename commiteado o aparecer owner parcial; el diseño no declara ni prueba ningún nivel (O8 UNKNOWN). SIGKILL en CI no demostraría esto.
15. **Lectura que muta / lectura que ignora:** Continuity `loadCurrent` crea lock para leer (crash ⇒ huérfano bloqueante; dos lectores se serializan y pueden timeout); Chronicle `loadCurrent` ignora lock/BLOCKED y puede entregar estado como si hubiera admisión válida. Ninguna de las dos es «descubrimiento de estado bloqueado».

---

## 5. Falsos PASS potenciales

- CI exact-SHA #4641 SUCCESS (`ac01c1f3…`) y CI de la rama race (`74452d98…`): prueban la suite configurada en ese árbol; STATUS y el doc de rama dicen explícitamente que no demuestran B2/B3. Transferirlos a P07-C sería falso PASS.
- Test stale con pid imposible + `utimes`: demuestra la rama del predicado, no descubrimiento durable ni corrección del predicado bajo PID reuse/namespace/reloj.
- Test interproceso que reanuda tras `rm` explícito: demuestra espera cooperativa; leído como «recuperación tras muerte del dueño» sería falso (el dueño nunca existió como proceso; la retirada fue manual sin O6).
- `not_owned` inyectado y retry de `rm` inyectado: demuestran clasificación de resultados con fs falso; no demuestran que el objeto real afectado sea el atribuido.
- `persistenceStatus:"committed"` + `lockRelease` separado: O9a parcial real; no implica O9b/O9c ni readmisión segura.
- Chronicle `loadCurrent` a través de lock stale devolviendo entradas: puede leerse como «descubrimiento», pero es ausencia de chequeo.
- Token coincidente / `released` / ausencia final de `.lock` en tests: compatible con haber borrado un sustituto (contraejemplo 1); sin centinelas no discrimina.
- Blobs idénticos entre HEAD y un SHA con CI: reutiliza evidencia de *ese* árbol; no eleva el claim ni cubre R1/Node 26.4/Termux (target distinto de CI Node 22).

## 6. Separación de garantías: software / SO / físico

- **Software (este código):** exclusión cooperativa entre participantes que usan el mismo path y respetan el protocolo; fail-closed ante owner malformado/stale clasificado; separación negocio/release en el resultado; límites de recursos al leer owner/store. No aporta: atribución APP-OWNER, identidad de objeto en la syscall, estado durable de admisión, anti-reinitialization, ni resistencia a actores que mutan el namespace (declarado en el propio código).
- **SO/filesystem (si se usaran las primitivas, hoy no usadas):** `mkdir` es atómico como creación de nombre; `rename` es atómico en visibilidad dentro del mismo FS; un fd retenido fija el objeto abierto; flock/fcntl/OFD serializan sobre el mismo inode abierto mientras vive el proceso; dirfd/openat2 ancla resolución de componentes. Ninguna de estas, sola, da compare-and-unlink, cuarentena tras muerte, ni atribución de aplicación (sufficiency §2; crash-cut §1). Su disponibilidad/semántica en R1 (Android/Termux, Node/libuv, FS/mount) es UNKNOWN sin fingerprint autorizado (O8).
- **Físico:** durabilidad ante power-loss depende de fsync(file)+fsync(directory), caché de escritura del dispositivo, FS y mount; nada de eso está invocado ni medido. Cualquier claim debe nombrar el nivel exacto (process-crash / restart / FS recovery / power-loss) y probarse en el target; extrapolar de CI Linux a POCO/Termux es inválido según el expediente.

## 7. Evidencia faltante (UNKNOWN, con el faltante)

1. UNKNOWN: seam interno real + syscall destructiva identificada + oráculo R-OBJ/R-NAME/fd/nlink/centinelas ejecutado con sustitución entre check y syscall (B2). Falta: diseño del seam, instrumentación en producto, harness con controles positivo/negativo.
2. UNKNOWN: atribución APP-OWNER transportada operación→objeto→efecto. Falta: contrato de emisión/verificación en el seam; hoy solo token por path.
3. UNKNOWN: estado de admisión durable previo a store I/O, descubrimiento por proceso independiente tras SIGKILL+reaping, anti-reinitialization ante ausencia/sustitución/corrupción (B3/O1/O2/O5). Falta: mecanismo (ninguno seleccionado), orden de persistencia y pruebas de crash reales.
4. UNKNOWN: cobertura de actores COVERED/RAW/UNCLASSIFIABLE sobre el namespace real (O7/P09), incluido `scripts/simulate.mjs` con reclaim por nombre y RAW-2. Sin esto, la serialización no puede invocarse contra las sustituciones de §4.
5. UNKNOWN: fingerprint R1 (FS, mount, kernel/API, Node/libuv, disponibilidad de dirfd/openat2/flock/OFD/SQLite y semántica fsync) con autorización expresa; la autorización RAW-1 previa no cubre syscalls/mount/crash injection (composición NO-GO §5.7).
6. UNKNOWN: procedimiento O6 operativo (expediente, autoridad, registro verificable) y su enforcement: hoy la «recuperación explícita» es un `rm` manual sin gate en código.
7. UNKNOWN: si la corrección de ramas B2 (`72fb60e3`/`501964b0`) se integrará o se descarta; en HEAD no está, y su alcance (contrato owner-read + carrera Chronicle) no cierra B2/B3 aunque se integre.

## 8. Propuestas (etiquetadas; ninguna seleccionada ni autorizada)

- PROPUESTA (claim reducido, sin mecanismo nuevo): declarar el lock actual solo como coordinación cooperativa entre participantes confiados en directorio confiable, con cleanup destructivo prohibido ante ambigüedad y retención de residuos; P07-C seguiría UNKNOWN/BLOCKING para el claim completo. Es la salida honesta si no se demuestra más (sufficiency §6.6).
- PROPUESTA (oráculo antes que mecanismo): diseñar primero el oráculo B2 (seam, centinelas, R-OBJ/R-NAME/nlink, controles) y el oráculo B3 (cortes SIGKILL, proceso independiente, matriz ausencia/sustitución/corrupción, niveles de durabilidad separados) como documentos verificables; cualquier mecanismo candidato se juzga contra ellos. Ya esbozado en design package §§4–5 y crash-cut §6; falta convertirlo en criterio ejecutable aprobado.
- PROPUESTA (familias a evaluar, no elegir): composición admisión viva + registro persistente + resolución anclada solo como hipótesis a falsar contra los oráculos (ya evaluada insuficiente *como descripción*; composición NO-GO §5 lista las 8 condiciones para reabrir selección). No inferir SQLite/flock/dirfd/marker/journal por conveniencia (STATUS:75).
- No se propone implementar P07 V2.3 ni tocar código/tests en esta misión: prohibido por el encargo y por el gate vigente.

## 9. Criterio objetivo de aceptación y condición exacta de cierre

P07-C solo puede salir de UNKNOWN/BLOCKING cuando **todas** estas condiciones tengan evidencia admisible ligada a SHA exacto y target declarado (síntesis de design package §§4–6, crash-cut §6, composición NO-GO §5, matriz O1–O9):

1. Claim acotado por escrito: actores COVERED/RAW/UNCLASSIFIABLE, namespace/root, efectos incluidos; RAW caracterizado sin atribuirle prevención; UNCLASSIFIABLE ⇒ STOP.
2. B2: APP-OWNER liga objeto/operación/rol/lifecycle; seam interno real entre última verificación y syscall destructiva; oráculo demuestra con sustitución inyectada en esa ventana que el sustituto/centinela queda intacto (R-OBJ, R-NAME, nlink según rol C3) o que no se ejecuta cleanup y se retiene el residuo. Token/stat-antes-de-unlink/dirfd solo/inspección posterior no bastan.
3. B3: estado no-disponible durable confirmado antes de store I/O; SIGKILL real del dueño con reaping confirmado; proceso independiente descubre el estado y falla cerrado sin predicado PID/edad/ausencia; ausencia/corrupción/sustitución/ilegibilidad/ENOENT ⇒ STOP/UNKNOWN y bootstrap no recrea AVAILABLE; O9a/b/c separados.
4. O6: salida de BLOCKED solo con expediente por incidente y decisión manual expresa previa a cleanup/readmisión, con enforcement demostrado (ninguna ruta autónoma: TTL, PID, edad, ENOENT, restart, release).
5. Durabilidad: nivel reclamado nombrado y probado en el target (process-crash/restart/FS-recovery/power-loss por separado; fsync archivo+directorio/sidecars según mecanismo).
6. Dependencias resueltas o claim reducido en consecuencia: O7/P09 cobertura, O8 fingerprint R1, P05 enforcement, P08 root/resolver si el claim lo requiere.
7. Revisión adversarial independiente de código y tests; CI exact-SHA del árbol final; resultados ligados a SHA/comando/entorno. Sin evidencia target, el claim se reduce o permanece BLOCKED/UNKNOWN.

Si alguna condición no se cumple: P07-C permanece UNKNOWN/BLOCKING, M0 INCOMPLETE, sin PASS parcial que lo oculte.

## 10. Dependencias y autorización requerida

- Dependencias: P05 (política ratificada, enforcement OPEN), O6/G5 operativo, O7/P09 (RAW-1/RAW-2, `simulate.mjs`), O8/E2-E3 (fingerprint R1), P08 (root física/resolver, DECIDED/RATIFIED — IMPLEMENTATION PENDING), APP-OWNER/FS-OWNER, retención indefinida de residuos.
- Autorización requerida (del propietario, expresa y acotada, antes de cada paso): (a) elegir/reducir el claim y autorizar diseño de oráculos; (b) fingerprint R1 de syscalls/FS si el claim lo exige; (c) seleccionar mecanismo solo tras suficiencia demostrada contra oráculos; (d) implementar en rama hija aislada con revisión independiente de tests; (e) ejecutar crash injection / pruebas destructivas solo en sandbox autorizado, nunca sobre stores reales ni R1 sin ventana expresa. La ratificación V2.2+V2.3 y la semántica non-AVAILABLE ya están decididas: no re-solicitarlas.

## 11. Siguiente acción mínima

Una sola: que el coordinador/propietario decida el **alcance del claim P07-C** (claim completo con oráculos B2/B3 + fingerprint R1 autorizado, o claim reducido cooperativo con P07-C UNKNOWN/BLOCKING conservado) y autorice expresamente el diseño documental del oráculo B2/B3 contra el criterio de §9. Sin esa decisión, la siguiente acción de runtime es NINGUNA: no repetir auditorías B2/B3, no integrar las ramas B2 como si cerraran el gate, no implementar mecanismo por inferencia.


---

# Área B — O7/P09 (RAW-1/RAW-2, separación de almacenamiento, censo de escritores)

Misión NCS M0 Closure Intelligence, 2026-12-17. **Solo lectura**: refs locales, sin fetch/push/modificación del repo, sin ejecutar código/tests, sin R1/stores reales. Repo `~/workspace/nexo-ncs/aldea-ia`, HEAD verificado localmente `14419197c3529cef744705eac3c3dc2615bb3578`, worktree limpio. No se declara PASS/CLOSED ni se decide por el propietario. Etiquetas: **EVIDENCIA** (fuente primaria identificable), **PROPUESTA**, **HIPÓTESIS**, **UNKNOWN**.

**Veredicto en una línea (EVIDENCIA):** RAW-1 está mitigado en esta rama por guard + no-persistencia con CI exact-SHA documental #4641 sobre `ac01c1f3…`; RAW-2 (sentido env) está implementado en el seam `assistants` con revisión estática y **cero runs para `3475013e…`**, pero el delta local `3475013e…→HEAD` es solo documental (ver §3.3), así que la ruta `workflow_dispatch` de `nexo-deterministic-tests.yml` es viable con autorización expresa; aun con ese PASS, O7/P09 **no cierran**: quedan pre-read admission no enforced, loaders/consumidores externos UNKNOWN, alias físico (symlink de directorio padre/bind/case/TOCTOU) no probado, `persistState` como API arbitraria con fail-open de revisión (RAW-2 sentido H2) intacto, y divergencia con `main`.

---

## 1. Definiciones con cita

### 1.1 O7 — cobertura de actores/escritores
- **EVIDENCIA:** «O7 — CALLER COVERAGE: todo caller/writer cubierto respeta la frontera. Su oráculo requiere P09 cerrado para el universo acotado y fixtures de bypass» (`origin/ncs-p09-o5-o7-writer-census-2026-11-26:NEXO_NCS/RESEARCH/NCS_M0_P09_O5_O7_WRITER_CENSUS_RECONCILIATION_2026-11-26.md:35`, blob `1c96f7c11e6823d9c1b03611f6282bbdfa17aa22`).
- **EVIDENCIA:** Contrato A: O7 prueba «todos los actores capaces de afectar el objeto protegido están cubiertos o excluidos con evidencia suficiente»; no prueba resistencia a crash/cleanup (`NEXO_NCS/BUILD/NCS_M0_O7_P07C_P05_CONTRACTS_COVERAGE_AND_ENFORCEMENT_2026-11-26.md:22`, blob `43f83749350705c1e1cfc698032652b27228acf4`). Criterios A1–A5 ibid. L31–84: alcance R1 explícito, inventario reproducible, aliases controlados, enforcement común, ningún actor sin clasificar; si el universo no se acota, UNKNOWN/STOP (L75). **Nota:** ese contrato es «PROPOSAL / CONTRACT FOR REVIEW, no DECIDED» (L189 aprox., §7); la trazabilidad lo usa como marco, no como ratificación.
- **EVIDENCIA:** Perímetro protegido **ratificado por el propietario** 2026-11-27: (1) archivo Continuity primario, (2) locks/objetos de coordinación, (3) temporales/publicación, (4) directorio raíz/namespace, (5) Chronicle separado pero protegido contra interferencia/colisión; cualquier capacidad Lúmina/alias/launcher de afectar ese perímetro entra en O7; capacidad ≠ uso observado (`NEXO_NCS/DECISIONS/NCS_M0_O7_P07_PROTECTED_ASSET_PERIMETER_OWNER_RATIFICATION_2026-11-27.md:11-24`, blob `ddb026275b64027f9fc95aab3861ed0614143c34`). Estado tras ratificación: O7 UNKNOWN/OPEN, P09 OPEN/UNKNOWN (L42-43).
- **EVIDENCIA:** Estado vigente: O7 **UNKNOWN/OPEN** («activo» es histórico) — `NEXO_NCS/STATUS.md:36,49` (blob `fc713a1add9c9a98861029485274fdff55a324d0`); confirmado en `NCS-SNOW-001_CONTINUACION_2026-12-11.md:71,85`.

### 1.2 P09 — cobertura de callers Nexo en universo declarado
- **EVIDENCIA:** P09 prueba «todos los callers/consumidores Nexo incluidos en el alcance atraviesan la admisión requerida»; **no** prueba ausencia de escritores no-Nexo/RAW (contrato ibid. L21). «Ninguna evidencia de P09 puede elevar O7 automáticamente» (L27).
- **EVIDENCIA:** Universo declarado ratificado: repositorio/package, entrypoints, procesos hijos, workflows y launchers declarados; loaders dinámicos y consumidores externos no identificados = UNKNOWN, sin claim universal (`NEXO_NCS/BUILD/NCS_M0_O7_P07C_P05_TRACEABILITY_EVALUATION_2026-11-27.md:21`).
- **EVIDENCIA:** P09 exige resolver consumidores externos, cargas dinámicas y aristas indirectas; solo se cierran aristas concretas contra snapshot (`NEXO_NCS/BUILD/NCS_M0_P09_CALLER_COVERAGE_RECONCILIATION_2026-11-07.md:10-12`, snapshot `d8b5ca8…`). Estado: **OPEN/UNKNOWN en cobertura** (`STATUS.md:36`; continuación NCS-SNOW-001 L84).

### 1.3 RAW-1 — memoria Lúmina redirigible por entorno
- **EVIDENCIA (histórico, snapshot `d8b5ca8…`):** `NEXO_LUMINA_MEMORY_PATH` resolvía `MEMORY_PATH` y `fs.writeFile(MEMORY_PATH,…)` sobrescribía sin admisión Continuity; Claude reportó reproducción dinámica en scratchpad, ruta estática confirmada por lectura independiente (`NEXO_NCS/BUILD/NCS_M0_CLAUDE_ADVERSARIAL_O7_P09_DELTA_2026-11-26.md:12-16,20-26`, blob `fcb9d0e1c816a5a0e5574aae642d00eab9e9aab7`; trazabilidad L214-224: precondición JSON parseable compatible con envelope Continuity). Clasificación entonces: claim amplio O7 CONTRADICTED; uso en R1 NOT OBSERVED (captura Termux UNSET solo prueba ese shell/instante).
- **EVIDENCIA (política ratificada):** LP-1…LP-6: presencia de la variable ⇒ rechazo fail-closed antes de I/O; destino único en namespace Lúmina (sin path físico seleccionado); identidad/separación verificadas antes de I/O, alias/symlink/traversal ambiguo ⇒ STOP; cobertura directa+indirecta; separación de stores; fallo sin efectos parciales (`NEXO_NCS/BUILD/NCS_M0_O7_RAW1_LUMINA_LAUNCH_POLICY_PROPOSAL_2026-12-06.md:5-11`). Postura C (persistencia deshabilitada) provisional + A (raíz dedicada) permanente; entornos R1/Actions/local (`…ENVIRONMENT_ANCHOR_MATRIX_2026-12-06.md:9-13,21-25`).
- **EVIDENCIA (HEAD):** guard en `scripts/assistants.mjs:14-16` (blob `37d9f902a197aa757807e4af4520527a69459395`): `Object.hasOwn(process.env,"NEXO_LUMINA_MEMORY_PATH")` ⇒ throw, incluso vacío; aprendizaje efímero, `persistence:"disabled"` (L48-50,88). Ya no hay lectura/escritura de `.lumina-assistant-memory.json` en el launcher.

### 1.4 RAW-2 — dos sentidos que no deben fusionarse
- **Sentido (a) env/world-state (uso vigente en STATUS):** `NEXO_STATE_PATH` permitía redirigir el destino de `persistState` desde `assistants` (trazabilidad L226-232; `STATUS.md:42-53`). Precisión importante: sobreescribir el envelope Continuity **existente** por esa ruta **no quedó demostrado**, porque `loadStateStrict` exige esquema de simulación (version≥3, `world`, `agents`, `stateRevision` seguro) antes de persistir (`scripts/simulate.mjs:103-140`, blob `ec322cdff76392d7c99a4f45bf35f76a8b91b667`). Es capacidad de path arbitrario, no escritura directa probada al primario.
- **Sentido (b) H2/fail-open de API:** `loadState()` captura todo error y devuelve estado por defecto `stateRevision:0` (`simulate.mjs:158-182`); `persistState(statePath,…)` lo usa por defecto como `loadCurrentState` (L215,220-226), de modo que ilegibilidad/ausencia/esquema ajeno puede tratarse como revisión 0 y publicar por rename (L243-251). Claude: CONTRADICTED para «ilegibilidad no autoriza» a nivel API; exposición desde caller de producción PARTIAL/UNKNOWN (delta Claude L29-37). **Este sentido no lo toca el fix RAW-2(a)** (`STATUS.md:5286-5297`: «No se modificaron persistState(), simulate.mjs…»).
- **EVIDENCIA (decisión propietario 2026-12-07):** launcher de producción no acepta `NEXO_STATE_PATH`; destino fijo `world-state.json` relativo a `scripts/assistants.mjs` (y default de `simulate.mjs`); API interna `persistState` y normalización opción B intactas; tests CLI con sandbox copiado; identidad física symlink/hardlink/montaje/alias/TOCTOU **no** resuelta (`STATUS.md:14-25`).
- **EVIDENCIA (HEAD):** `scripts/assistants.mjs:20` `STATE_PATH = new URL("../world-state.json", import.meta.url)`; única persistencia L80. `simulate.mjs:9` mismo default fijo; su CLI nunca leyó la variable (grep local en HEAD: la variable solo aparece en tests; `scripts/assistants.mjs` solo referencia `NEXO_LUMINA_MEMORY_PATH`).

### 1.5 Separación de almacenamiento (diseño real en HEAD)
- **EVIDENCIA:** Continuity: fachada pública solo `loadCurrent`/`commitIfCurrent` (`src/nexo/core/continuity-store.mjs:43-48`); interno con lock `${filePath}.lock`, temporales `${filePath}.tmp`, rename (`continuity-store-internal.mjs:21-22,173-216`, blob `129ece5a…`), publicación inicial `open(wx,0o600)`+`COPYFILE_EXCL` (L259-282). Declara: lock cooperativo, **no** fsync/durabilidad power-loss, **no** resistencia symlink/path, `filePath` configuración confiable (L320-327).
- **EVIDENCIA:** Chronicle: lock/temp derivados de path, rename (`chronicle-store.mjs:40,152-195`, blob `59d2fdeb…`); misma declaración trusted/no-sandbox/no-fsync (L202-206). `loadCurrent` de Chronicle no toma lock (L208+ aprox.); el de Continuity sí adquiere lock antes de leer (interno L360+ aprox.) ⇒ «solo lectura» muta namespace de coordinación (delta Claude H6, L67-73).
- **EVIDENCIA:** Bootstrap: `lstat`+`realpath` de raíz y contención léxica (`continuity-bootstrap-contract.mjs:41-86`), pero sin dirfd/openat2 ni no-follow de toda la cadena; TOCTOU entre chequeo y publicación reconocido (`NCS_M0_CONTINUITY_STORE_WRITER_AND_PATH_BOUNDARY_DELTA_2026-11-01.md` §3-4).
- **EVIDENCIA:** P08 mapping lógico root→Continuity/Chronicle ratificado, resolver/path físico de producción **pendientes** (`STATUS.md:3,11,23`). Sin resolver común, cada caller sigue suministrando paths (ver §2.4).

---

## 2. Estado y evidencia existente: qué prueba y qué NO

### 2.1 RAW-1
| Evidencia | Prueba | No prueba |
|---|---|---|
| Guard `assistants.mjs:14-16` + efímero L48-50 (EVIDENCIA estática HEAD) | La variable presente (incluso vacía) aborta antes del I/O de estado del launcher; sin variable no se abre/crea memoria Lúmina en esa ruta | Imports se evalúan antes del guard (L1-10): side-effects de módulos importados/`NODE_OPTIONS --import` no censados; otros launchers/copias del árbol; `main` (ver §2.5) |
| `tests/assistant-cli-decoupling.test.mjs:69-148` (blob `c257cd56…`): directo+npm × memoria válida opaca/malformada/ausente, bytes intactos, no crea Continuity; rechazo de variable no-vacía/vacía | Contrato C en sandbox copiado, centinelas de bytes | Alias físico del `world-state.json` del sandbox, R1, launchers no declarados, workflow real |
| Workflow test L150-158: regex sobre `lumina-simulation.yml` (blob `dde40bd6…`) | Ese YAML no contiene `npm run assistants` ni `.lumina-assistant-memory.json`; conserva `git add world-state.json` | Que Actions no ejecute otra ruta escritora; regex ≠ semántica (p. ej. invocación indirecta vía script) |
| CI #4641 run `47736651085` SUCCESS sobre `ac01c1f3…`, `npm test`+guard P01-G+cleanup (documental, `STATUS.md:100-104`; continuación L102) | Árbol código/tests de ese SHA, incl. test RAW-1 con blob `d3af7ed9…` | RAW-2 (test posterior), O7 completo, R1, separación física. **No reverificado por mí** (sin fetch; evidencia documental) |

### 2.2 RAW-2(a)
- **EVIDENCIA:** runtime `c1addf63…` blob `37d9f902…`, test `3475013e…` blob `c257cd56…` (`STATUS.md:5288-5295`). Test L160-183: sandbox + centinela externo absoluto existente; con `NEXO_STATE_PATH` al centinela, avanza solo el estado local (rev 0→1) y el centinela queda byte-idéntico.
- **Qué NO prueba ese test (lectura):** invocación npm (solo `direct`, L172); variable vacía/relativa/`file:` URL (irrelevante si se ignora, pero no ejercitado); `simulate` CLI con variable (nunca la leyó; `tests/simulate-cli-decoupling.test.mjs` blob `62beefcc…` no la inyecta y hereda `process.env` L71); alias del destino fijo; `persistState` API; R1.
- **EVIDENCIA:** cero runs/checks para `3475013e…` según STATUS L5295,5308 e informes NCS-SNOW-001. **Sin validación dinámica. UNKNOWN** si algún run posterior no registrado existe (no consultado: prohibido fetch).

### 2.3 Ruta de validación cuestionada — reconciliación local nueva
- **EVIDENCIA (local, solo lectura):** `git rev-list --left-right --count 3475013e…HEAD` = `0 4`; `git diff 3475013e…HEAD` toca solo `NEXO_NCS/STATUS.md` y `NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-11-07_M0_CONTINUITY_CORRECTED.md` (57+/1-). Blobs idénticos entre `3475013e…` y HEAD para `scripts/assistants.mjs` (`37d9f902…`), `scripts/simulate.mjs` (`ec322cdf…`), `tests/assistant-cli-decoupling.test.mjs` (`c257cd56…`), `package.json` (`3e3c5c2b…`) y `.github/workflows/nexo-deterministic-tests.yml` (`16c855ad…`).
- **EVIDENCIA:** ese workflow declara `workflow_dispatch` (L6), Node 22, `npm install`, `npm test` (L21-28); `package.json:9` incluye `tests/assistant-cli-decoupling.test.mjs` en la cadena `test`. Ya corrió en esta rama (#4640/#4641 documental). La conclusión «ruta bloqueada» de `STATUS.md:5308-5310` solo consideró `ncs-lumina-decoupling-validation.yml` (push a otra rama / PR a `ncs-clean-architecture`, blob `354188c3…` L3-38) y no este dispatch (continuación NCS-SNOW-001 L72).
- **Conclusión acotada:** un dispatch autorizado sobre HEAD probaría el **mismo árbol código/tests/workflow** que `3475013e…`, con `head_sha=14419197…`. Atribuirlo a `3475013e…` exige registrar la equivalencia de blobs anterior; no es el mismo SHA y no debe etiquetarse como run de ese SHA. Requiere autorización expresa (escritura sobre Actions).

### 2.4 P09 / censo de escritores en HEAD (delta, sin repetir censo histórico)
Superficies write-capable o de admisión visibles por lectura/grep local (no exhaustivo universal):
1. **Launchers Lúmina:** `assistants` (escribe solo `world-state.json` fijo + lock/temp hermanos vía `persistState`), `simulate` CLI fijo L262-273. `package.json:6-8`: `simulate`, `assistants`, `nexo:continuity:bootstrap`.
2. **`persistState` exportada** (`simulate.mjs:215`): path absoluto/`file:` arbitrario del caller, lock hermano, limpieza de temporales por prefijo (L245-246), rename. Callers en repo: `assistants:80`, repair protocol (`scripts/nexo-repair-protocol.mjs:126` y wrappers), adapter `createPersistStateConditionalCommit` (`src/nexo/adapters/conditional-commit-persist-state.mjs:30-60`, path del caller), tests. Caller de producción del adapter: **UNKNOWN** (delta Claude H2).
3. **APIs Nexo path-based sin admisión común:** 5 queries (`continuity-queries.mjs:5,33,99,197,263`, blob `e1915e94…`) aceptan `continuityPath` string no vacío (relativo permitido: cwd-dependiente) y llaman `loadCurrent()` directo; Chronicle append construye stores por path y hace pre-read de ambos antes de abrir owner (`chronicle-append.mjs:312-336`, blob `898c5af1…`); `application/index.mjs` reexporta (blob `fd2f219f…`). CLI `scripts/nexo.mjs` acepta `--continuity <path>` (L25-124) y despacha Chronicle a proceso hijo `spawnSync` (L188-189); `nexo-chronicle-session.mjs` ejecutable directo con `--continuity/--chronicle`. ⇒ **P09 pre-read: OPEN/NOT ENFORCED** (reconciliación P09 delta 2026-11-29 L206-223; checkpoint rama pre-read blob `d4cf2c85…` L44-51,67-68).
4. **Stores:** Continuity/Chronicle/bootstrap (§1.5). Fachada P01-G acota primera creación en raíces declaradas; guard `p01g-continuity-no-bypass-guard.test.mjs` blob `aca865e7…` es escáner léxico de formas soportadas, no parser JS completo. `m0-import-graph-guard.test.mjs` blob `9a4e2a3e…` solo imports/reexports literales e `import("literal")` (L56-60): no resuelve `import(expr)`, `createRequire`, eval, manifiestos (reconciliación P09 §4).
5. **Workflows escritores:** `lumina-simulation.yml` cron 5 min + `contents: write` + `npm run simulate` + commit/push `world-state.json` a `main` (L4-67); `ab65-gate.yml` `contents: write` + commit/push de output. Son actores de repo, **no** escritores demostrados del store R1; exclusión de R1 debe ser explícita, no inferida (delta Claude H3).
6. **Test huérfano:** `tests/nexo/assistants-runtime-cli.test.mjs:44-54` inyecta `NEXO_STATE_PATH`+`NEXO_LUMINA_MEMORY_PATH` esperando el comportamiento antiguo y **no** está en `package.json` test (grep local: 0 ocurrencias). Si alguien lo ejecuta suelto contra HEAD, fallará por el guard RAW-1 — falso negativo de harness, y evidencia de superficie no censada por la suite.

### 2.5 Divergencia con `main` (refs locales)
- **EVIDENCIA:** `origin/main=49495f81…`; `scripts/assistants.mjs` blob `ecacf579…` ≠ HEAD: escribe memoria en path fijo `../.lumina-assistant-memory.json` con `fs.writeFile` (L14,78) y `world-state.json` fijo (L13) — sin override env en ese blob, pero **con persistencia Lúmina activa** y sin guard; test de desacoplamiento **ausente** en main; `lumina-simulation.yml` blob `e11a11b5…` ejecuta `npm run assistants` y stagea memoria. ⇒ La mitigación RAW-1/RAW-2 de esta rama **no está desplegada**; cualquier claim sobre «el producto» que incluya main/Actions programado queda fuera de la evidencia de la rama. Integración = decisión/autorización separada, no inferible.

### 2.6 Ramas citadas (refs locales, sin fetch)
| Rama | Tip local | Relación con HEAD | Aporte único relevante |
|---|---|---|---|
| `ncs-m0-p09-pre-read-admission-implementation-2026-11-29` | `9430fb68…` | 196 solo-HEAD / 11 solo-rama | Checkpoint dependencia pre-read, blob `d4cf2c85…`: bloqueado por P05/P07-C/P08-resolver/externos |
| `ncs-m0-raw1-r1-environment-capture-2026-11-29` | `1ec3928b…` | 196/108 | Reconciliación capturas R1, blob `3bf8f065…`: evidencia **no** invocation-bound; preflight no-ejecutor solo diseño |
| `ncs-m0-raw1-r1-evidence-criteria-2026-11-26` | `f4ef18fd…` | 302/8 | Criterios evidencia RAW-1 R1, blob `39e72919…`: unidad de observación, no ejecutar escritor |
| `ncs-p09-o5-o7-writer-census-2026-11-26` | `17b4905a…` | 324/24 | Censo+errata, blob `1c96f7c1…`: definiciones O5/O7; assistants/simulate = Lúmina, no Nexo |
| `ncs-m0-o7-p07c-traceability-2026-11-27` | `602afee4…` | ancestro de HEAD (297/0) | Trazabilidad ya integrada en HEAD |

Ninguna rama aporta enforcement nuevo sobre HEAD; son evidencia documental histórica. `NON_REPETITION_PROTOCOL.md` blob `0b96b840…` sigue propuesta PR #111 no integrada canónicamente (su propio L3; `STATUS.md:4969`): disciplina de continuidad, no autoridad.

---

## 3. Evidencia faltante (por sub-bloqueo)
1. **RAW-2(a) dinámico:** run exacto (dispatch HEAD con equivalencia de blobs registrada, o entorno autorizado sobre `3475013e…`) con run ID/head_sha/job/pasos/entorno. Hoy: cero runs registrados para el SHA objetivo.
2. **RAW-2(b)/H2:** adjudicación de si `persistState`+`loadState` fail-open entra en el claim O7/P09 o queda API interna confiable; caller de producción del adapter UNKNOWN; sin fixture que demuestre no-sobrescritura ante estado ajeno/ilegible con `expectedRevision=0`.
3. **Alias físico del destino fijo:** ninguna prueba symlink (archivo/padre), hardlink, bind mount, case-insensitive, `..`/relativo, cwd distinto, copia del árbol, en sandbox ni R1. LP-T6 (ataques de path) sin ejecutar para RAW-1; para RAW-2 ni siquiera hay criterio equivalente ratificado.
4. **Pre-read admission P09:** queries/Chronicle/CLI hijo sin contexto admitido; depende de P05 enforcement, P07-C B2/B3, resolver P08 (checkpoint `d4cf2c85…`).
5. **Universo externo:** loaders computados, consumidores de paquete, launchers instalados, `NODE_OPTIONS`/preload, jobs/servicios R1, procesos mismo-UID: UNKNOWN por diseño del alcance; sin inventario reproducible del despliegue R1 ligado a SHA (O8).
6. **Continuidad/crash:** sin fsync en stores ni en `persistState` (writeFile+rename sin sync de archivo/directorio); BLOCKED durable B3 y cleanup replacement-safe B2 UNKNOWN/BLOCKING (área P07-C, pero bloquea cierre O7 vía enforcement común).
7. **Despliegue:** main/Actions divergentes (§2.5); sin decisión de integración ni evidencia de qué corre en R1 (checkout dirty histórico, blobs no ligados a invocación: reconciliación R1 blob `3bf8f065…` §2).

---

## 4. Contraejemplos adversariales aplicables al diseño real
Formato: escenario → por qué el diseño actual no lo excluye → qué claim rompe. Todos en sandbox hipotético; **ninguno ejecutado aquí**. Amenaza mismo-UID/hostil: fuera del claim R1 aceptado salvo que el propietario lo incluya (contrato A1); se listan porque el perímetro ratificado incluye namespace/auxiliares y la separación física se afirma a veces sin ese límite.

1. **Directorio padre symlink (RAW-2a):** `repo/` es symlink a dir del perímetro protegido (o el checkout vive dentro de él). `world-state.json` fijo resuelve dentro del namespace protegido: se crean `world-state.json.lock/owner.json`, temporales y rename allí; la limpieza por prefijo `world-state.json.tmp-` (`simulate.mjs:245-246`) puede borrar temporales ajenos con ese prefijo. Rompe «destino fijo ⇒ separación física». El rename sobre symlink de *archivo* no sigue el enlace (reemplaza la entrada), así que el contraejemplo fuerte es padre/bind, no archivo.
2. **Bind mount / mismo directorio por dos rutas:** dos checkouts (o Termux HOME vs shared storage) montados sobre el mismo dir: lock cooperativo solo serializa si ambos usan idéntico string de path para derivar `.lock`; con alias de directorio, `A/world-state.json.lock` y `B/world-state.json.lock` son el mismo objeto solo si el FS lo resuelve — el lock por mkdir sí colisiona físicamente, pero la identidad de objeto no se verifica y el cleanup por nombre puede actuar sobre el lock ajeno tras sustitución (TOCTOU §4.5).
3. **Hardlink:** `world-state.json` hardlink al primario: lectura a través del enlace; `persistState` publica por rename ⇒ el primario conserva inode viejo (no sobrescrito), pero el launcher **leyó** el envelope protegido como si fuera estado de simulación y, si el esquema no valida, `loadStateStrict` aborta (fail-closed accidental por esquema, no por identidad). Si el hardlink es del *temporal* o del lock `owner.json`, la escritura sí alcanza el objeto enlazado. Claim roto: «no puede afectar el perímetro» sin análisis de auxiliares.
4. **Case-insensitive (local dev Windows/macOS, shared storage Android):** `World-State.json` vs `world-state.json`, o paths Continuity/Chronicle que difieren solo en caso, aliasan el mismo archivo mientras locks/temporales derivados por string difieren en caso y pueden o no colisionar según FS. `normalizePersistencePath` (`simulate.mjs:18-38`) normaliza léxicamente, no case-fold ni realpath. CI ubuntu (case-sensitive) no detecta esto: falso PASS por entorno.
5. **TOCTOU check→uso:** bootstrap hace `lstat/realpath` y luego publica por nombre; stores leen token de lock y luego `rm(lockPath,{recursive})` por nombre (`continuity-store-internal.mjs:67-79`; `simulate.mjs:61-74` stale: edad+PID y `rm` por nombre). Sustitución del directorio/lock entre chequeo y `rm/rename` ⇒ cleanup sobre sustituto. Ya reconocido: lock cooperativo ≠ fencing/TOCTOU (delta 2026-11-01 §3; STATUS L12).
6. **Escritura por superficie no censada:** (i) import directo de `persistState`/`createNexoContinuityStore({filePath})`/queries path-based desde script fuera del repo con acceso al árbol — ESM no encapsula; guard solo raíces declaradas y sintaxis literal. (ii) `NODE_OPTIONS=--import=…` o preload que escribe antes del guard RAW-1 (imports L1-10 ya corrieron). (iii) Workflow con `contents: write` que commitea `world-state.json` a main y un checkout R1 que hace pull: puente repo→R1 no evidenciado ni excluido. (iv) Test huérfano §2.4.6 como síntoma de superficie fuera de suite.
7. **RAW-2(b) fail-open:** caller con `expectedRevision=0` sobre path cuyo contenido es envelope Continuity/ilegible: `loadState` devuelve revisión 0 ⇒ comparación pasa ⇒ rename sobrescribe. Requiere caller que suministre ese path (adapter/repair/tests lo hacen con paths de caller); exposición productiva UNKNOWN, capacidad de API EVIDENCIA estática.
8. **Crash/continuidad:** crash tras `writeFile(temp)` sin fsync y antes/después de `rename`: en F2FS/ext4 el rename puede persistir sin datos, o perderse el directorio; lock huérfano con PID reutilizado/edad>60s en `simulate` se borra automáticamente (L70-75) mientras Continuity exige recuperación explícita — dos políticas de stale incompatibles sobre namespaces que podrían aliasar. Sin BLOCKED durable, una nueva invocación puede readmitir (B3).
9. **Relativo/cwd:** queries/CLI `--continuity relativo` resuelven contra cwd del proceso; mismo comando desde otro cwd apunta a otro store (o a uno dentro del perímetro) sin que el path textual cambie. `persistState` rechaza relativos, las queries no.
10. **Copia del árbol = reubicación silenciosa:** el propio test demuestra que copiar `scripts+src` a otro dir mueve el destino fijo. En R1, un checkout/copia en shared storage cambia el anclaje sin cambiar código: «fijo relativo al launcher» ≠ anclaje físico aprobado (LP-2 sigue sin path).

## 5. Falsos PASS a evitar
- CI #4641 (RAW-1, `ac01c1f3…`) ⇒ RAW-2/O7/P09/M0. No: SHA y alcance distintos.
- Futuro dispatch verde en HEAD ⇒ «run de `3475013e…`» o cierre O7. Solo valida árbol equivalente + casos del test (direct, centinela absoluto).
- Test RAW-2 verde ⇒ separación física. No ejercita alias alguno (§4.1-4.4).
- Regex de workflow verde ⇒ Actions no escribe memoria por ninguna ruta.
- Guard import-graph/P01-G verde ⇒ no existen loaders/consumidores externos. Alcance: raíces declaradas, sintaxis soportada.
- UNSET en captura Termux / ausencia de proceso ⇒ capacidad inexistente (contrato A3-A4).
- `npm test` verde en ubuntu/Node22 ⇒ comportamiento R1 Android/Termux/Node26, FS case/mount/fsync equivalentes. Entornos no equivalentes (matriz anclajes §1).
- Lock presente/token correcto ⇒ exclusión de escritor RAW o cleanup replacement-safe.

## 6. Garantías por capa
- **Software (esta rama, EVIDENCIA estática):** RAW-1 env rechazado y memoria no persistida en `assistants`; RAW-2(a) env ignorado por `assistants`/`simulate` CLI; `persistState` exige path absoluto/`file:` y revisión esperada si el caller la pasa; fachada Continuity sin initialize; bootstrap con contención léxica+realpath de raíz. Nada de esto es sandbox: APIs path-based siguen importables.
- **SO/FS (HIPÓTESIS condicionada, no probada en R1):** rename dentro del mismo directorio es atómico en POSIX; mkdir de lock es excluyente; `COPYFILE_EXCL`/`wx` evitan sustitución en creación. Sin fsync no hay durabilidad power-loss; symlink/hardlink/bind/case dependen del mount; Android sandbox/Termux HOME privado limita otros UID, no procesos del mismo UID ni shared storage.
- **Físico:** ninguna garantía: sin anclaje de root Lúmina/Nexo seleccionado, sin fingerprint de target ligado a ejecución, sin evidencia de qué checkout corre en R1. UNKNOWN.

## 7. Propuestas (solo las necesarias; ninguna autorizada aquí)
- **PROPUESTA P-B1:** registrar en STATUS la equivalencia de blobs `3475013e…↔HEAD` (§2.3) como delta documental, para que un dispatch futuro sea atribuible sin fingir SHA. No requiere código.
- **PROPUESTA P-B2:** antes de cualquier claim de separación física, fixture sandbox de alias (padre symlink, bind si el entorno lo permite, case-variant donde aplique, hardlink de auxiliares, cwd relativo en queries) con centinelas en perímetro simulado; nunca contra stores reales. Criterio tipo LP-T6 extendido a RAW-2.
- **PROPUESTA P-B3:** adjudicar RAW-2(b) explícitamente: o `persistState` pasa a loader estricto por defecto para callers no-simulación, o se documenta como API confiable fuera del claim con caller census cerrado. Sin esto, O7 queda con capacidad fail-open sin clasificar.
- No se propone mecanismo de lock/primitiva ni path físico: decisiones del propietario/áreas P07-C/P08.

## 8. Criterio objetivo de aceptación y condición exacta de cierre
**RAW-2(a) sub-bloqueo — aceptación:** run registrado (ID, `head_sha`, job, pasos, Node/OS) de `nexo-deterministic-tests.yml` por `workflow_dispatch` sobre HEAD `14419197…` (o SHA posterior con blobs código/tests/workflow idénticos a los de §2.3) con `npm test` SUCCESS, **más** nota de equivalencia de blobs frente a `3475013e…`. Eso cierra solo «validación dinámica RAW-2(a) en alcance del test».
**O7 — cierre exacto (conjunción, contrato A5 + perímetro ratificado):** (1) alcance R1/entornos declarado por el propietario incl. si main/Actions están dentro; (2) inventario reproducible de actores del universo declarado sin filas UNKNOWN (incl. adapter caller, workflows escritores, launchers/preload, procesos hijos); (3) RAW-1 y RAW-2(a) con evidencia dinámica exact-SHA y RAW-2(b) adjudicado/cerrado; (4) alias físico probado o excluido con evidencia por entorno (LP-T6 o equivalente) para destino fijo y paths de stores; (5) todo escritor incluido bajo enforcement común o impedido de alcanzar el perímetro; (6) despliegue real (main/R1) reconciliado con la rama evidenciada. Falta cualquiera ⇒ UNKNOWN/OPEN.
**P09 — cierre exacto:** (1) pre-read admission enforced en queries/Chronicle/CLI padre+hijo con fixtures negativos; (2) grafo de callers del universo declarado cerrado con sintaxis/loaders soportados declarados y fail-closed ante no soportados; (3) consumidores externos/launchers del despliegue inventariados o claim explícitamente acotado aceptado por el propietario; (4) evidencia exact-SHA. Hoy (1) NOT ENFORCED y (3) UNKNOWN ⇒ OPEN/UNKNOWN.

## 9. Dependencias, autorización requerida y siguiente acción mínima por sub-bloqueo
| Sub-bloqueo | Dependencias | Autorización requerida | Siguiente acción mínima |
|---|---|---|---|
| RAW-2(a) dinámico | Equivalencia blobs §2.3 (hecha, local) | Expresa de Kevin para `workflow_dispatch` (escritura Actions) sobre esta rama | Registrar equivalencia (P-B1) y pedir autorización de dispatch con `head_sha` esperado `14419197…` |
| RAW-2(b) H2 | Adjudicación de alcance API; census caller adapter | Decisión propietario sobre claim; implementación solo con autorización separada | Documento corto de adjudicación con caller census exacto (solo lectura) |
| Alias físico | Criterio LP-T6 extendido; sandbox | Autorización para crear fixtures/tests (sin stores reales/R1) | Diseñar matriz de fixtures §4.1-4.4,9-10 en papel; ejecutar solo tras autorización |
| P09 pre-read | P05 enforcement, P07-C B2/B3, resolver P08 | Implementación: autorización específica post-dependencias | Ninguna implementación; mantener checkpoint y no repetir censo |
| Universo externo/R1 | O8 fingerprint, ventana R1 | Autorización R1 específica, no-ejecutora según criterios blob `39e72919…` | No repetir capturas; solo preflight diseñado y aprobado si Kevin lo pide |
| Divergencia main | Decisión integración | Propietario (merge/PR/main intocable sin orden) | Declarar en el claim si main/Actions quedan fuera; no integrar por inferencia |
| Crash/BLOCKED | Área P07-C/P05 | Mecanismo seleccionado + autorización | Sin acción en área B; O7 no cierra antes |

**Estado final área B:** RAW-1 mitigado en rama con CI documental acotado; RAW-2(a) implementado, validación dinámica pendiente pero ruta dispatch viable y equivalencia de árbol demostrada localmente; RAW-2(b), alias físico, pre-read P09, universo externo y despliegue abiertos. **O7 UNKNOWN/OPEN; P09 OPEN/UNKNOWN; M0 INCOMPLETE; `authorization: NOT_EVALUATED`.**


---

# Área C — P05 (NCS M0 Closure Intelligence, 2026-12-17)

**Alcance/método:** SOLO LECTURA, refs locales. Repo `~/workspace/nexo-ncs/aldea-ia` HEAD `14419197c3529cef744705eac3c3dc2615bb3578` (verificado localmente). Sin fetch/push/modificación, sin ejecutar código/tests, sin R1/stores. Etiquetas: **EVIDENCIA** (fuente primaria identificable), **PROPUESTA**, **HIPÓTESIS**, **UNKNOWN**. Ningún PASS/CLOSED se declara aquí; P05 sigue **OPEN**.

## 1. Qué es P05 exactamente

**EVIDENCIA — definición:** P05 (P-05) es el gate de *release incierto y readmisión* de una operación admitida: qué debe estar demostrado antes de volver a admitir una operación tras un resultado de liberación de lock incierto. No es protocolo global de shutdown/ACK ni sustituye bootstrap (`NEXO_NCS/BUILD/NCS_M0_D2_P05_TECHNICAL_CLOSURE_PROPOSAL_2026-11-03.md` L20, blob `589280b67d974874841002cee76f7ed5da1ad555`; spec original `NCS_M0_D2_P05_RELEASE_UNCERTAINTY_AND_READMISSION_EVIDENCE_SPEC_2026-10-25.md` L9, blob `5c4b74ecb3924682e5cf3c93275ea40d64be4f8c`).

Tres dimensiones que nunca deben colapsarse (spec L22–28): (1) resultado de negocio/persistencia, (2) resultado de release, (3) readmisión. Prohibido inferir fallo de negocio desde fallo de release, readmitir por ausencia de path, o reejecutar negocio para «arreglar» el lock.

**EVIDENCIA — política ratificada, no cierre:** el propietario ratificó **P05-C** el 2026-11-07: conservar `UNKNOWN/BLOCKED` sin recuperación automática; si no se demuestra enforcement durable/interproceso, la instancia permanece STOP y M0 no se declara completo; desbloqueo futuro exige decisión expresa posterior + procedimiento concreto demostrado; prohibido borrar/reemplazar manualmente el lock como recuperación por defecto; reclasificación con evidencia verificable sin convertir diagnóstico D2 en readmisión (`NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md` L151–182, blob `97e24c03d2c63dbab025a8a9912d788a63d9c125`; `NEXO_NCS/STATUS.md` L4124–4134, blob `fc713a1add9c9a98861029485274fdff55a324d0`; handoff 2026-12-11 L52: «P05: OPEN; P05-C tiene política ratificada, no cierre»).

**EVIDENCIA — distinción crítica política≠mecanismo:** C define el resultado ante incertidumbre, pero no define cómo una invocación futura descubre la incertidumbre tras crash, desaparición/sustitución/ilegibilidad del lock path, o reanudación de un actor previo; «dejar UNKNOWN en memoria» no garantiza bloqueo interproceso (Policy-C L12–16, L50–56). Inventar marcador/tombstone/epoch/daemon/journal sería decisión adicional sujeta a P07 y autorización (L16).

**EVIDENCIA — estado vigente:** STATUS L36/L79: `P05 OPEN` junto a P07-C UNKNOWN/BLOCKING, P09 OPEN/UNKNOWN, O7 UNKNOWN/OPEN, O8 UNKNOWN, O9/E2/E3 PARTIAL, `authorization: NOT_EVALUATED`, M0 INCOMPLETE. NCS-SNOW-001 (2026-12-11) concuerda: falta enforcement durable/interproceso y evidencia; la ratificación no es cierre.

## 2. Criterios de cierre declarados (cuatro capas, no una)

No existe un único checklist canónico consolidado; hay cuatro capas solapadas con distinto estatus normativo. Esta es la principal fuente de ambigüedad (ver §5).

| Capa | Fuente (blob) | Estatus | Contenido |
|---|---|---|---|
| Gate §7 (7 ítems) | Spec 2026-10-25 L79–88 (`5c4b74ec…`) | **PROPUESTA** no ratificada como documento; ítem 1 satisfecho en parte por ratificación C | (1) política ratificada o bloqueo formal sin mecanismo automático; (2) modelo procesos/filesystem y límites escritos; (3) identidad/propiedad del lock en release/cleanup resuelta para ese modelo; (4) E1–E9 aplicables con tests deterministas + competencia, tras autorización; (5) cada test/ejecución ligado a SHA exacto; (6) contrato separa persistencia/release/readmisión; (7) no inferir autoridad constitucional desde lock/raíz/filesystem |
| E1–E9 | Spec L51–67; matriz `NCS_M0_D2_P05_E1_E9_ACCEPTANCE_MATRIX_2026-11-03.md` (`a678e721…`) L26–40, criterios por escenario L44–165 | **DISEÑADOS**, ninguno implementado/ejecutado/PASS (matriz L193, delta L208–210) | Casos de aceptación observables con setup/intercalación/oráculo/«no concluye» por caso |
| O1–O9 (+G1–G5 propuestos) | `NCS_M0_D2_P05_P07_CRASH_PERSISTENCE_AND_ADMISSION_PROOF_OBLIGATIONS_2026-11-07.md` L43–53 (blob `7af04a84…`); matriz reconciliada `NCS_M0_D2_P05_P07_O1_O9_VERIFICATION_MATRIX_2026-11-25_RECONCILED_2026-11-26.md` (`44559bd8…`) L21–68 | **Ratificadas como criterios de aceptación 2026-11-07** (matriz L21); ninguna fila PASS ni con evidencia de ejecución (L68) | Obligaciones de prueba para cualquier mecanismo futuro |
| Contrato B (B1–B6) | `NCS_M0_O7_P07C_P05_CONTRACTS_COVERAGE_AND_ENFORCEMENT_2026-11-26.md` (`43f83749…`) L86–140; trazabilidad `NCS_M0_O7_P07C_P05_TRACEABILITY_EVALUATION_2026-11-27.md` (`b9e31dbf…`) L82–140 | **PROPUESTA / CONTRACT FOR REVIEW**, no ratificada (contratos L6, L189; trazabilidad L13) | B1 identidad, B2 cleanup replacement-safe, B3 BLOCKED durable, B4 reclasificación, B5 crash consistency, B6 salida CLOSED exige B1–B5 + O7 cubierto (L137) |

**EVIDENCIA — O6 parcialmente resuelto a nivel política:** el 2026-11-27 el propietario ratificó revisión manual por incidente para reclasificación (expediente con identidad/namespace, causa, procesos/ventana R1, residuos, APP-OWNER, SHA exacto, límites; decisión expresa registrada antes de readmisión/cleanup; sin evidencia → BLOCKED) (`NEXO_NCS/DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md` L29–37, blob `6cc5b214…`). La misma decisión declara: no demuestra implementación/enforcement, no selecciona primitiva, no cierra P05 (L59–67, L81–82). Esto supersede el «B4/O6 GAP sin procedimiento» de la trazabilidad en lo normativo, no en lo evidencial.

## 3. Qué está demostrado (no repetir) y qué no

### 3.1 Demostrado / cerrado en su alcance — reutilizar, no repetir

- **EVIDENCIA:** ratificación P05-C (2026-11-07) y sus 4 condiciones + invariantes (Policy-C L155–170). No reabrir A/B/C.
- **EVIDENCIA:** ratificación O6/G5 autoridad manual por incidente + P07-A aliases raíz única + APP-OWNER estricto + retención indefinida de residuos (decisiones 2026-11-27 L19–54). No re-decidir.
- **EVIDENCIA:** P03/P04 D1–D6 ratificadas (frontera normativa de admisión); enforcement pendiente (closure proposal delta L185–198). La dependencia normativa P03/P04 está resuelta; la evidencial no.
- **EVIDENCIA (estática, snapshot `d8b5ca8`):** seams de lock/release de ambos stores ya inspeccionados y reconciliados contra P05-C (`NCS_M0_D2_CURRENT_SOURCE_LOCK_RELEASE_AND_P05C_RECONCILIATION_2026-11-07.md`, blob `e6546c03…`, L23–55, L93–111). **No repetir esa inspección mientras los seams sean idénticos** (ver §3.3: lo son en HEAD).
- **EVIDENCIA (parcial, no PASS):** separación `persistenceStatus`/`lockRelease` en rutas de fallo observadas = O9a PARTIAL (matriz O1–O9 L39; reconciliación L89–91: «no se eleva O9 a PASS global»). Rechazo fail-closed de lock stale (edad>60s + PID muerto → `*_LOCK_STALE_RECOVERY_REQUIRED`, sin auto-reap) en ambos stores: conducta parcial, no prueba O1–O5 (reconciliación L33, L43, L52).
- **EVIDENCIA (estática, tests existentes):** cobertura parcial fail-closed ya inventariada: owner malformado/oversized → UNKNOWN y lock preservado; stale fail-closed; competidor cross-process espera mientras existe lock y reanuda tras borrado explícito del test; retry transitorio de cleanup; fallo persistente de release reporta persistencia separada y bloquea adquisición posterior **en el mismo proceso** (trazabilidad delta L290–303). No describir la suite como «sin tests de lock/release», ni como PASS de B2/B3.

### 3.2 No demostrado — el núcleo abierto

**EVIDENCIA:** ningún E1–E9 está en PASS; ningún O1–O9 está verificado (matriz L68, L82; E-matrix delta L208). Estado por obligación (matriz reconciliada L57–66; trazabilidad L142–154):

- **CONTRADICTED-CODE:** O2 (predicado PID+edad), O4 (cleanup por nombre tras validar token), O5 (ENOENT borra marca process-local y readmite). Es decir: el código actual no solo no demuestra P05-C, en estos seams la contradice.
- **GAP:** O1 (BLOCKED durable tras muerte del dueño), O6-evidencia (procedimiento ratificado, sin implementación/registro demostrado), G1/G4/G5, O9b/O9c.
- **UNKNOWN:** O7 (cobertura writers, vía P09), O8 (fingerprint R1), O3-target real (escenarios P07-12/15/16 definidos-no-ejecutados).
- **PARTIAL:** O9/O9a/G3.

Por caso E (closure proposal L80–88; Policy-C L62–72): E1 parcial, E2 no demostrado, E3/E4 no cubiertos con riesgo estático confirmado, E5 parcial/ambiguo, E6 no demostrado/gap, E7 no cubierto para P05, E8 no implementado (y bajo C no debe implementarse recovery implícito), E9 parcial.

**EVIDENCIA — mecanismo:** ninguno seleccionado; harness no implementado; pruebas de aceptación P05: ninguna ejecutada (matriz L88–89). B2/B3 = CONTRADICTED-CODE/GAP; B1 UNKNOWN/PARTIAL; B5 UNKNOWN/GAP (trazabilidad L92–140).

### 3.3 Verificación de no-repetición en HEAD (esta pasada, solo lectura)

- **EVIDENCIA:** `src/nexo/core/chronicle-store.mjs` en HEAD tiene blob `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`, **idéntico** al snapshot inspeccionado `d8b5ca8`. Toda la evidencia estática Chronicle se reutiliza sin repetir.
- **EVIDENCIA:** `continuity-store.mjs` cambió de blob (`c1eb81bf…` → `4a325311…`) por la división facade/internal de P01-G, pero `continuity-store-internal.mjs` (blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7`) difiere del antiguo store en **una sola línea** (renombre de la función exportada, L329); los seams P05 son textualmente los mismos: `lockReleaseFailures` Set process-local (internal L13), ENOENT borra marca y readmite (L43–51), `readLockOwner` colapsa todo error a `null` (L30–39), release token→`rm(lockPath, recursive)` con segundo `rm` sin revalidar identidad (L67–93), cleanup recursivo por path tras fallo de escritura de owner absorbiendo el error (L61–65), stale PID+edad (L133–140). Conclusión: la evidencia estática P05 de `d8b5ca8` **sigue vigente en HEAD**; el cambio de blob no es evidencia nueva de P05 ni justifica re-auditar, pero tampoco permite citar el blob antiguo como si fuera el actual — la cita correcta en HEAD es internal `129ece5a…`.
- **EVIDENCIA — ramas locales P05/P07 (solo lectura, sin tocar el `.bundle`):** `ncs-p05-p07-matrix-g2-reconciliation-2026-11-26` (`5e999d26…`) es ancestro de HEAD (0 ahead): su contenido ya está integrado; no aporta evidencia nueva. `ncs-p05-p07-bundle-inbox-2026-11-26` (`40ab50a4…`, 6 ahead) y `ncs-p05-p07-ai-evidence-consolidation-2026-11-26` (`ed2793d5…`, 10 ahead) solo añaden `INBOX/IA_RESPONSES/*` (Claude/Gemini/Perplexity/Snow), una consolidación y un audit H2, más STATUS en la segunda; **ningún código, test ni evidencia ejecutada**. La consolidación misma declara: P05 OPEN por falta de enforcement, no PASS/no cierre (consolidación L49, L148–159, L222–229). El análisis Gemini se autoclasifica PROPUESTA sin acceso al repo ni a blobs normativos: estructura analítica, no sustituye O1–O6 canónicas (encabezado del archivo). **UNKNOWN:** el `.bundle` en INBOX no fue inspeccionado (no extraer/ejecutar); su contenido no se usa como evidencia.

## 4. Tabla criterio → evidencia → faltante → aceptación → cierre

| Criterio | Evidencia existente (alcance exacto) | Evidencia exacta faltante | Aceptación objetiva | Condición de cierre |
|---|---|---|---|---|
| Política de readmisión (gate §7.1) | **EVIDENCIA:** P05-C ratificada 2026-11-07 + O6 manual 2026-11-27 | Ninguna normativa; falta todo lo evidencial | Decisión registrada con condiciones (cumplido) | Cerrado **como política**; no cierra P05 |
| Modelo actores/filesystem + límites (gate §7.2; O8) | R1 aceptado como límite; capturas Termux puntuales; perímetro activo ratificado 2026-11-27 (trazabilidad delta L196–249) | Fingerprint reproducible R1 ligado a SHA; ventana/actores sostenidos; semántica FS/kernel/Node del POCO | Fingerprint + modelo escrito con exclusiones justificadas (contrato A1, propuesta) | O8 deja de ser UNKNOWN; sin esto todo PASS es de laboratorio |
| Identidad lock en release/cleanup (gate §7.3; O3/O4; E3/E4; B1/B2) | **CONTRADICTED-CODE:** token→`rm(path)` en ambos stores en HEAD (internal L67–93; chronicle blob idéntico); escenarios P07 definidos-no-ejecutados | Mecanismo replacement-safe seleccionado/autorizado + seam instrumentado + intercalación determinista con sustitución real y centinela intacto (E-matrix L70–98) | Centinela (identidad/nlink/contenido) intacto tras cleanup con sustitución entre validación y syscall; sin segunda limpieza por path sin identidad | O4/E3/E4/B2 PASS en SHA exacto y modelo declarado |
| BLOCKED durable/interproceso (O1/O2/O5; E6/E7; B3) | **CONTRADICTED-CODE:** marca process-local + readmisión por ENOENT (internal L13, L43–51); lock presente rechaza adquisición mientras exista | Estado BLOCKED independiente del proceso, descubrible por invocación nueva sin inferir PID/edad/ausencia, superviviente a SIGKILL/crash y a desaparición/sustitución/ilegibilidad del path | Crash real del dueño + reaping confirmado + proceso separado lee BLOCKED y falla cerrado antes de store I/O, sin recovery automática (matriz O1 L25) | O1/O2/O5/E6/E7/B3 PASS; es el corazón de P05 |
| Separación persistencia/release/readmisión (gate §7.6; O9; E1/E2/E9) | O9a PARTIAL: campos separados en rutas observadas; E1 parcial (Continuity) | Matriz completa E1/E2/E9 en **ambos** stores; O9b (release no autoriza readquisición), O9c (readmisión solo por procedimiento) | Resultados por dimensión + contador dispatch=1 + segunda invocación bloqueada antes de store I/O (E-matrix L44–68, L154–165) | O9 completo, no solo O9a |
| Owner ilegible ≠ ausencia/token ajeno (E5) | Adquisición: malformado→UNKNOWN (tests estáticos); release: colapsa a `not_owned` (internal L38, L69) | Distinción observable OWNER_UNREADABLE / OWNER_MISMATCH / PATH_ABSENT en release y diagnóstico, fixtures por clase | Matriz de resultados por fixture, cero cleanup destructivo, cero store I/O en bloqueados (E-matrix L100–111) | E5 PASS en ambos stores |
| Reclasificación (O6/G5; E8; B4) | **EVIDENCIA:** autoridad/procedimiento normativo ratificado 2026-11-27 | Implementación/registro verificable del expediente y la transición; prueba negativa: D2 solo no desbloquea; evidencia insuficiente/contradictoria conserva BLOCKED | Expediente completo + decisión expresa registrada previa a readmisión/cleanup; sin ella, BLOCKED (decisiones L31–35) | O6/E8/B4 PASS; E8 positivo solo vía este procedimiento |
| Cobertura writers (O7 vía P09; B6) | Inventarios/capturas parciales; RAW-1 escritor condicional estático confirmado, exclusión no demostrada (trazabilidad L58, L224) | Inventario reproducible del universo declarado, aliases/RAW controlados o excluidos con evidencia positiva, loaders dinámicos/externos resueltos o claim acotado | Contrato A1–A5 (propuesta) o equivalente ratificado; ningún actor relevante sin clasificar | O7 cerrado **o** claim P05 explícitamente acotado excluyéndolo (decisión del propietario, ver §5) |
| Evidencia ligada a SHA (gate §7.4–5) | CI exact-SHA de P01-G/RAW-1 en su alcance (STATUS L85–87: «no cierra… P05») | Tests deterministas + competencia apropiada ejecutados tras autorización, cada uno con SHA/runtime/escenario/raíz aislada/barreras/estado antes-después (E-matrix L22–24) | PASS = observables = esperado sin limitación invalidante (E-matrix L176–185); sleeps no como sincronización primaria | Acta criterio por criterio sobre SHA congelado |
| No inferir autoridad constitucional (gate §7.7) | Declarado en spec y ratificaciones | Nada, salvo mantenerlo en el acta de cierre | Revisión documental del acta | Cumplido si el acta no lo viola |

## 5. ¿Criterios objetivos o ambiguos?

**Objetivos donde importa:** E1–E9 y O1–O9 tienen oráculos observables y «no concluye» explícitos (E-matrix §3; matriz O1–O9 columnas intercalación/oráculo/evidencia). La clasificación de evidencia DESIGNED/IMPLEMENTED/TESTED/PASS/NOT DEMONSTRATED/BLOCKED BY DECISION (E-matrix L176–185) y la regla «ningún PASS aislado sustituye el conjunto» (crash obligations L53) son verificables. Los contraejemplos de falso PASS ya están enumerados (§6).

**Ambiguos / sin resolver (UNKNOWN normativo, no técnico):**

1. **Qué conjunto cierra P05:** ¿gate §7 (propuesta) + E1–E9 + O1–O9, o también B1–B6 (propuesta no ratificada, cuyo B6 exige además O7 cerrado)? B6 L137 hace depender P05 de O7/P09 completos; la spec original no. Sin ratificación que fije el conjunto, «P05 cerrado» no tiene definición única. **PROPUESTA:** el propietario ratifica un único checklist de cierre (p. ej. O1–O6+O9+E1–E9 aplicables para el mecanismo, con O7/O8 como condiciones del claim de despliegue) o declara P05 cerrado solo junto a P07-C/O7.
2. **«E1–E9 aplicables»** (spec L85): quién decide aplicabilidad y con qué registro. E8 bajo C es negativo (no debe existir recovery automático) salvo vía O6: su «PASS» es ausencia demostrada + procedimiento manual, no un test positivo ordinario.
3. **Alcance de «durable»:** crash de proceso vs pérdida de energía/fsync de directorio. Los módulos declaran no reclamar fsync/power-loss (reconciliación L65, L70); ningún criterio ratificado fija si P05 exige power-loss o solo muerte de proceso + nueva invocación. B5 (propuesta) exige enumerar crash windows sin presumir durabilidad de directorio (contratos L122–133).
4. **Modelo de actores:** cooperantes vs hostiles mismo UID/root/filesystem remoto/alias-symlink: excluidos en propuestas (closure L146; E-matrix L139) pero el modelo final no está ratificado como documento único (gate §7.2 pendiente).
5. **Doble store:** ¿deben Continuity y Chronicle cumplir idéntico contrato P05, o basta el store del perímetro protegido ratificado? La evidencia trata ambos y advierte no copiar semántica entre ellos (closure L74, L161).
6. **ID reutilizados:** E1–E9 de P05 colisionan con otros E1–E9/E2/E3 del expediente (STATUS L2280 propone cualificar `P05-E1` etc.); citar sin cualificar es riesgo de falso PASS por confusión documental.

## 6. Contraejemplos / falsos PASS (conclusiones que exceden la prueba)

**EVIDENCIA — ya catalogados en fuentes, no repetir como descubrimientos:**

- Mock que hace fallar `rm` sin tocar filesystem; lock path presente tras fallo; borrar manualmente el path y ver al competidor continuar; token distinto sin sustitución entre validación y borrado; segundo intento que limpia sin competidor; error estructurado sin probar no-readmisión de otro proceso (closure L94–100).
- Test same-process de `lockReleaseFailures` → no prueba BLOCKED durable/interproceso (trazabilidad L298). Test cross-process «espera y reanuda tras borrado explícito» → prueba exclusión viva, no cuarentena tras crash (L292–298). `notOwnedRelease` con owner distinto en la lectura → no prueba replacement-safety entre check y `rm` (L297).
- Lock cooperativo → no cubre escritor RAW que lo ignora; path canónico → no obliga a quien tiene path configurable; token → correlación lógica, no identidad del inode eliminado; lock efímero → no BLOCKED tras crash; captura UNSET/ausencia de proceso → no inexistencia de actor (contratos L142–155; writer frontier L35, L60).
- Ratificación documental (C, O6, D1–D6, C3) → no implementación ni enforcement (decisiones L59–64). CI exact-SHA P01-G/RAW-1 → no cierra P05 (STATUS L87). Consolidación multi-IA / análisis Gemini sin acceso al repo → no evidencia ejecutada ni sustituto de O1–O9 (ramas §3.3). Stale fail-closed → no O1–O5 (reconciliación L43). Separación de campos O9a → no O9 global (matriz L39–41).

**HIPÓTESIS de falso PASS futuro a vigilar:** un mecanismo que persista BLOCKED pero cuya lectura previa a admisión no esté en **todas** las fronteras públicas (P03/P04 enforcement pendiente) pasaría tests del seam y seguiría permitiendo readmisión por otra API; igualmente, PASS en VM/CI (x86_64) no transfiere a R1 (O8) sin fingerprint.

## 7. Dependencias

- **P07-C (UNKNOWN/BLOCKING):** dependencia dura. E3/E4/O3/O4/B1/B2 exigen identidad de objeto y cleanup replacement-safe; P05 no puede cerrar su enforcement sin mecanismo P07 seleccionado y demostrado. P07 V2.2+V2.3 y C3/G2 están ratificados como contrato/decisión; primitiva: ninguna (STATUS L517, L620–622).
- **O7/P09 (UNKNOWN/OPEN):** dependencia de cobertura. Aunque el mecanismo sea perfecto, un escritor RAW/dinámico/externo no cubierto puede ignorar la cuarentena (writer frontier L60). Si B6 se ratifica, es condición de cierre; si no, debe acotarse el claim.
- **O8/E2/E3 (UNKNOWN/PARTIAL):** dependencia de entorno: sin fingerprint R1, la garantía no corresponde al POCO real.
- **P03/P04:** normativa ratificada, enforcement pre-read pendiente; sin él, BLOCKED puede no consultarse antes del primer I/O.
- **P08/P01:** raíz única/aliases (P07-A ratificado) y raíz constitucional pendiente afectan qué objeto protege P05; no bloquean diseñar el mecanismo, sí el claim final.
- **NON_REPETITION_PROTOCOL** (`NEXO_NCS/OPERATIONS/NON_REPETITION_PROTOCOL.md`, blob `0b96b840…`): propuesta en PR #111, no integrada canónicamente (L3); operativamente se aplica su regla: reutilizar evidencia con blob idéntico, reabrir solo con delta verificable (L38–48). En HEAD, el delta Continuity es solo renombre (§3.3): no reabrir la auditoría estática P05.

## 8. Autorización requerida y siguiente acción mínima

**EVIDENCIA:** `authorization: NOT_EVALUATED`; ninguna ratificación P05 autoriza implementación, tests, CI, R1, cleanup ni readmisión (Policy-C L182; decisiones L66–67). Seleccionar primitiva (marcador/tombstone/epoch/journal/daemon/flock/OFD/dirfd…) exige decisión del propietario + autorización específica; Snow no decide arquitectura ni amplía alcance (handoff 2026-12-11).

**Siguiente acción mínima (sin ejecutar nada):** que Kevin/NEXO fijen por escrito el **checklist único de cierre P05** resolviendo las ambigüedades §5.1–5.5 (conjunto de criterios, aplicabilidad E, alcance de «durable», modelo de actores, stores incluidos, y si O7/O8 son condición de cierre o del claim). Es documental, no requiere código ni R1, y sin ella cualquier mecanismo futuro se evaluará contra un blanco móvil. Después, en orden: (a) diseño de mecanismo candidato contra O1–O6/O9 sin recovery implícito (crash obligations L79–84), para ratificación; (b) solo tras autorización expresa, harness determinista E/O en sandbox con SHA exacto; (c) fingerprint R1 autorizado para O8. Hasta entonces: P05 **OPEN**, UNKNOWN-STOP, sin workaround.


---

# Área D — P08: decisión ratificada ↔ root lógica ↔ Continuity/Chronicle ↔ implementación

**Alcance/método:** SOLO LECTURA, refs locales, sin fetch/push/modificar repo, sin ejecutar código/tests, sin R1/stores. Repo `~/workspace/nexo-ncs/aldea-ia`, HEAD verificado localmente `14419197c3529cef744705eac3c3dc2615bb3578`. Etiquetas: **EVIDENCIA** (fuente primaria identificable en HEAD/refs locales), **PROPUESTA** (diseño/criterio no ratificado), **HIPÓTESIS** (posibilidad no medida), **UNKNOWN** (no resuelto; no elevar por inferencia). No se declara PASS/CLOSED. No se decide D-01–D-12 ni ninguna decisión del propietario.

**Dictamen denso:** **EVIDENCIA** — P08 está **DECIDED/RATIFIED — IMPLEMENTATION PENDING**: el mapping lógico está ratificado, pero en HEAD no existe resolver común root→stores en operación normal, los entrypoints siguen aceptando rutas independientes `--continuity`/`--chronicle`, y append **sí puede inicializar Chronicle en la misma invocación** (`--initialize-chronicle`), en divergencia directa con la ratificación. Lo único ya alineado en código es la separación de inicialización de *Continuity* dentro de append (guard) y el bootstrap dedicado de Continuity con root+relativePath canonicalizada — ninguno de los dos es el resolver P08. Path físico de producción: **no ratificado** (UNKNOWN-STOP para cualquier afirmación de destino real).

---

## 1. Cadena de correspondencia (eslabón por eslabón)

### 1.1 Decisión ratificada — texto exacto, quién, cuándo

**EVIDENCIA** — `NEXO_NCS/STATUS.md` blob `fc713a1add9c9a98861029485274fdff55a324d0`, L526–537:

> `## DELTA PRIORITARIA — RATIFICACIONES P08/P09 DEL PROPIETARIO (2026-11-09; REGISTRADAS 2026-11-12)` (L526)
> «**Fuente de procedencia:** handoff maestro NCS fechado 2026-11-10, suministrado por el propietario en esta conversación el 2026-11-12. La fecha de decisión consignada es 2026-11-09. Esta entrada transcribe el contenido declarado; no inventa SHA-256 para el handoff conversacional.» (L528)
> - «**DECIDED — RATIFICADA POR EL PROPIETARIO (2026-11-09).**» (L532)
> - «Una única root canónica deriva los destinos normales: `<root>/.nexo-continuity.json` y `<root>/.nexo-chronicle.json`.» (L533)
> - «En operación normal no se aceptan rutas independientes para esos stores ni fallback ambiental.» (L534)
> - «La inicialización de Chronicle es una operación separada, con su propia admisión y autorización del destino.» (L535)
> - «Append no inicializa Chronicle. Inicialización y append no comparten una misma invocación.» (L536)
> - «**No implica implementación:** el resolver común, la admisión y la separación efectiva init/append siguen pendientes de implementación y pruebas…» (L537)

Límites de la propia ratificación (L551–552): supersede estados históricos `P08 OPEN/LAYOUT UNSELECTED`; no cierra G-4/G-5, no declara IMPLEMENTED/TESTED/CI-VERIFIED, no modifica `authorization: NOT_EVALUATED`, ROOT_READY, commissioning ni efectos protegidos STOP.

**EVIDENCIA (procedencia débil, declarada):** no hay documento en `NEXO_NCS/DECISIONS/` que contenga la ratificación P08. Listado completo de DECISIONS/ (53 archivos): los únicos que mencionan P08 son `NCS_M0_O7_RAW1_GITHUB_ACTIONS_MEMORY_PERSISTENCE_DECISION_2026-12-06.md` (L82, L106: «P08 OPEN / LAYOUT UNSELECTED») y `NCS_M0_O7_RAW1_LUMINA_MEMORY_NAMESPACE_OWNER_DECISION_2026-12-06.md` (L20, L50–52, L155: «P08 OPEN/LAYOUT UNSELECTED / NO LAYOUT RATIFIED», pareja candidata no ratificada) — ambos **históricos/supersedidos** por la precedencia correctiva. La fuente primaria de la decisión es una transcripción en STATUS de un handoff conversacional sin hash (L528). Esto no invalida la ratificación registrada, pero la cadena de custodia documental es: decisión del propietario (2026-11-09, sin artefacto con hash) → handoff maestro 2026-11-10 → transcripción STATUS 2026-11-12 → precedencia correctiva 2026-12-07. **UNKNOWN:** contenido literal íntegro del handoff maestro; si contenía condiciones adicionales (p. ej. sobre sidecars, migración, excepciones de test) no transcritas.

### 1.2 Precedencia y estado vigente

**EVIDENCIA** — STATUS L3 y L11 (corrección de precedencia 2026-12-07): «P08 está DECIDED/RATIFIED — IMPLEMENTATION PENDING. El mapping lógico root→Continuity/Chronicle está ratificado; el path físico de producción y la implementación del resolver siguen pendientes. RAW-2 (`NEXO_STATE_PATH` / world-state) es una decisión de contrato separada y no se resuelve por la ratificación P08.» Repetido en L516, L5260 (sección «PRECEDENCIA CORRECTIVA — P08/P09 OWNER RATIFICATION (2026-12-07)», L5256–5264) y en el handoff canónico `NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-11-07_M0_CONTINUITY_CORRECTED.md` blob `e9694e101855d9d69b667410afa3b2a37a5d05c8`, L45, L78–82, L137, L278. Confirmado externamente por handoff/informes 2026-12-11 (`HANDOFF_NEXO_NCS_2026-12-11.md` L58; `NCS-SNOW-001_INFORME_2026-12-11.md` L58; `NCS-SNOW-001_CONTINUACION_2026-12-11.md` L83, L104, L114) y por `~/memory/topics/nexo-ncs.md` (M0 INCOMPLETE, sin PASS sin evidencia del SHA exacto).

**EVIDENCIA — contradicción documental residual (no vigente si se respeta precedencia, pero activa como riesgo):** STATUS conserva decenas de frases históricas «P08 OPEN/LAYOUT UNSELECTED» (p. ej. en deltas de diciembre anteriores a la corrección, y en el checkpoint L5240–5254 fechado 2026-12-07 que aún dice «P08 sigue OPEN / LAYOUT UNSELECTED» y «mientras P08 siga OPEN…»), además de los dos DECISIONS RAW-1 citados. La precedencia correctiva (L5256–5264, al final del archivo) y la corrección L3 las superseden expresamente. Citar cualquier delta intermedio sin L3/L5256 produce un estado falso. El protocolo de no repetición (`NEXO_NCS/OPERATIONS/NON_REPETITION_PROTOCOL.md` blob `0b96b8402b9db092b31841d6000723dac047e450`, L3–4: «propuesta documental en PR #111; vigente operativamente solo después de integrar») exige reutilizar esta evidencia y no reabrir la ratificación; su §2/§5 impone UNKNOWN-STOP ante contradicción entre ramas/snapshots.

### 1.3 Mapping a root lógica — qué significa exactamente lo ratificado

**EVIDENCIA** — Lo ratificado es un **mapping lógico**, no un destino físico:
- Una sola root canónica (valor no fijado) deriva dos nombres fijos: `.nexo-continuity.json`, `.nexo-chronicle.json` (STATUS L533).
- Prohibición en operación normal: rutas independientes por store y fallback ambiental (L534).
- Chronicle init: operación separada, admisión y autorización de destino propias (L535); append nunca inicializa; init y append no comparten invocación (L536).
- Explícitamente **no** ratificado: path físico de producción (STATUS L3, L5260), resolver/admisión implementados (L537), contrato RAW-2/world-state (L3, L5264), root Lúmina (DECISIONS Lúmina L50–52: la pareja P08 «no es un root Lúmina»).

**EVIDENCIA — origen del candidato:** `NEXO_NCS/BUILD/NCS_M0_P08_ROOT_TO_STORE_MAPPING_AND_CHRONICLE_INIT_RECONCILIATION_2026-11-07.md` blob `1ced1d0d9c435db9d224a5d347e16ea0d89af237` (idéntico en HEAD y en las tres ramas locales revisadas, §1.6). Antes de la ratificación era candidato no ratificado (L28–49): root `--root` explícita/existente/canonicalizada, Continuity preserva el objeto ya publicado `$HOME/.nexo-continuity.json`, Chronicle nombre nuevo no creado. Sus condiciones asociadas (L41–47) son **PROPUESTA** del addendum, no texto ratificado: root existente/directorio y no creada por operaciones normales; único resolver; rechazo de flags legacy antes de I/O persistente; symlink/tipo inesperado/corrupción/sidecar/colisión ⇒ UNKNOWN/STOP; child Chronicle valida root por sí mismo con admisión propia; no alterar formatos per-store. La ratificación del 09-11 adoptó el mapping y la separación init/append; **UNKNOWN** si adoptó también cada condición L41–47 (la transcripción L532–537 no las enumera). Tratarlas como exigencias ratificadas sería elevar PROPUESTA a EVIDENCIA.

**EVIDENCIA — MASTER/CORE no aportan mapping:** `NEXO_NCS/MASTER/README.md` blob `a369465f43e7a6f12cefe277b17b3b995d0d6f4f` (L18: Nexo es «persistent identity/continuity/authority system») y `NEXO_NCS/CORE/README.md` blob `82db0ac21edcb9a9bdcbb2760da8f48c7ad3ca36` (L8: Core protege identidad/Constitución/autoridad/integridad/continuidad; capacidades superiores usan las fronteras, no las saltan) fijan principio de no-bypass, sin root, nombres ni resolver. La directiva estratégica (`MASTER/NEXO_STRATEGIC_VISION_AND_AUTONOMY_DIRECTIVE.md` blob `86957c4692c081b2cd002c7e3792424cf21c6882`) no menciona root/Chronicle/P08. Correspondencia: P08 es la instanciación documental de ese principio para dos stores; MASTER/CORE no lo verifican.

### 1.4 Qué exige de Continuity/Chronicle (lectura estricta + dependencias declaradas)

De la ratificación (EVIDENCIA): (a) ambos stores cuelgan de la misma root con nombres fijos; (b) ningún caller normal puede apuntar un store a otro sitio ni por flag ni por entorno; (c) crear Chronicle es acto separado, admitido y autorizado sobre el destino derivado, que termina sin append; (d) append ante Chronicle ausente debe bloquear sin crear nada.

Dependencias declaradas en la reconciliación 07-11 (EVIDENCIA documental, §6 L85–102): P03/P04 enforcement pre-read; P05 mecanismo durable (P05-C ratificada, P05 OPEN); P07 identidad de root/target y cleanup replacement-safe (P07-C UNKNOWN/BLOCKING); P09 cobertura de callers (alcance ratificado 09-11, cobertura OPEN/UNKNOWN, STATUS L541–544); E2/E3 PARTIAL. Orden propuesto allí: ratificar mapping (hecho 09-11) → resolver P05/P07 → implementar resolver+enforcement con autorización específica → pruebas negativas → cerrar P09/E2/E3 con CI del SHA final. **PROPUESTA** ese orden; lo que sí es EVIDENCIA es que STATUS/handoff mantienen P05 OPEN y P07-C UNKNOWN/BLOCKING, luego la admisión que P08 presupone («su propia admisión», L535) depende de mecanismos aún no seleccionados/demostrados. P08 no puede compensar ni rebajar esos gates (reconciliación L98).

### 1.5 Implementación en HEAD — qué hay, qué falta, divergencias

Blobs HEAD verificados localmente:

| Pieza | Ruta | Blob | Estado frente a P08 |
|---|---|---|---|
| Entrypoint padre | `scripts/nexo.mjs` | `e471eb478a09aa8a9a8323795583e198cdf0a127` | Divergente: queries aceptan `--continuity <path>` independiente (L27, L43–48, L65–70, L87–92, L109–114); `chronicle-append` reenvía args crudos al hijo vía `spawnSync` (L23–25 y bloque dispatch final). Sin `--root`. |
| Entrypoint hijo Chronicle | `scripts/nexo-chronicle-session.mjs` | `30a53de2f108aa255a1dfd61ce78c19788de160b` | Divergente: acepta `--continuity`/`--chronicle` independientes y flags `--initialize-continuity`/`--initialize-chronicle` (L13–14, L32–38). Sin `--root`, sin validación de mapping. |
| Caso de uso append | `src/nexo/application/chronicle-append.mjs` | `898c5af1e93734666e2924a675503739ed17e9bf` | Mixto (ver abajo). |
| Queries Continuity | `src/nexo/application/continuity-queries.mjs` | `e1915e94e53e71d37a37952fead37ba62bdae79a` | Divergente: factories path-based `createNexoContinuityStore({filePath: continuityPath})` (L10, L41, L107, L215, L272), sin root/admisión común. |
| Servicio Continuity | `src/nexo/core/continuity-service.mjs` | `8dbb81a21139bff03b8887ae9686d19b690deb04` | Path-based: `openNexoContinuityOwner({filePath,...})` (L25, L51–53). Reexportado por `scripts/nexo-continuity.mjs` blob `91cac013baa7ea06f112632f549e99fc079928b2` L2 (superficie pública path-based). |
| Store Chronicle | `src/nexo/core/chronicle-store.mjs` | `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a` | Factory `filePath` libre (L209–229); `initialize()` crea documento v1 rev.0 si ausente, conflicto si existe (L240–295 aprox.; access→`NEXO_CHRONICLE_ALREADY_EXISTS` L265, escritura L269–278). Sin ligadura a root ni a autorización de destino; el propio comentario (L205–207) no reclama resistencia a symlink/path-attack. |
| Store Continuity | `src/nexo/core/continuity-store.mjs` | `4a32531175ca42ea2bc34513d7be0fce640abd8c` | Factory path-based (mismo patrón). |
| Bootstrap Continuity | `scripts/nexo-continuity-bootstrap.mjs` blob `865459620a77f78b7848e64fceca848bef588663`; contrato `src/nexo/core/continuity-bootstrap-contract.mjs` blob `84f357f8b91642b3ac09b8cc5c0137e0a915c2d7` | Parcialmente alineado en espíritu, no es P08: exige `--root` absoluta + `--relative-path` (launcher L15–28), TTY, confirmación `PUBLICAR <sha256>` con ventana 5 min, termina tras inicializar; contrato rechaza root symlink/no-directorio, canonicaliza con `realpath`, contiene el destino bajo la root (L31–69) y preflight de destino/lock (L80–91). Pero: solo Continuity, relativePath libre (no fija `.nexo-continuity.json`), no deriva ni admite Chronicle, no es el resolver de operación normal. |
| Tests entrypoint | `tests/nexo/entrypoint.test.mjs` | `9556c88a68a233dbd1e0a95ca33640ef5090b400` | Fijan el contrato divergente: `--continuity continuity.json` aceptado (L76–93), append con `--continuity`+`--chronicle` separados (L126–139), `--initialize-continuity` presente en fixture (L156–160). Un cambio P08 los rompe por diseño: habrá que reescribirlos, no «pasarán solos». |

**Divergencias decisión↔implementación (EVIDENCIA, HEAD):**
1. **Sin resolver común.** Búsqueda en `scripts/`, `src/nexo/`, `tests/`, `package.json` de HEAD: ninguna derivación `.nexo-chronicle.json` desde root, ningún `resolveNexoRoot` (los únicos «resolver» son el guard P01-G y policy-context, ajenos). `package.json` solo expone `nexo:continuity:bootstrap` (L8); no hay launcher normal root-based ni init de Chronicle separado.
2. **Rutas independientes aceptadas** en padre, hijo, queries y APIs (tabla). Exactamente lo prohibido por STATUS L534 en operación normal. **Matiz:** no se encontró fallback ambiental en los entrypoints Nexo revisados (`process.env` ausente en `scripts/nexo*.mjs`, application y stores citados) — esa mitad de L534 está cumplida por ausencia en esas superficies; **UNKNOWN** para el universo P09 completo (loaders dinámicos/consumidores externos).
3. **Append inicializa Chronicle** (divergencia central): `chronicle-append.mjs` acepta `initializeChronicle` en su contrato de opciones (L31, L38–39 default false, L279, L289), preflight de ambos stores (L312–330), y si Chronicle falta y la flag está activa, tras abrir el owner de Continuity llama `chronicleStore.initialize()` y **continúa la misma invocación** hacia admisión de misión/append (L343–365). STATUS L535–536 exige lo contrario. Cambiar el default a false no basta (ya es false): la capacidad sigue expuesta en CLI y API.
4. **Continuity sí está separada en append** (alineado, pero no es lo que P08 ratificó sobre Chronicle): `initializeContinuity=true` ⇒ bloqueo `NEXO_M0_CONTINUITY_BOOTSTRAP_OPERATION_SEPARATION_REQUIRED` antes de abrir stores (L293–298), y Continuity ausente sin flag ⇒ `NEXO_CONTINUITY_INITIAL_STATE_UNKNOWN` (L330). Asimetría: la separación implementada protege Continuity; la ratificada para Chronicle no está implementada.
5. **Admisión/autorización de destino de Chronicle init: ausente.** No hay caso de uso init separado, ni presentación de destino, ni confirmación; `initialize()` del store solo exige ausencia previa. Y `authorization: NOT_EVALUATED` se mantiene en resultados (chronicle-append L12, L92–93, L372): ningún append/init actual constituye autorización evaluada.
6. **Sidecars no cubiertos por el mapping ratificado:** locks `${filePath}.lock` (chronicle-store L40; continuity-store-internal L22) y temporales `.tmp`/`.tmp-*` (chronicle-store L155–156, L187; continuity-store-internal L176–177, L208, L262) derivan del filePath libre. Si el resolver fija los dos nombres, los sidecars quedan determinados por derivación, pero la ratificación no los nombra: colisión/alias de sidecar sigue **UNKNOWN** como criterio (la reconciliación L51–56 lo pedía inventariar; propuesta, no ratificado).
7. **Objeto real preexistente:** `$HOME/.nexo-continuity.json` publicado históricamente en R1 con root `/data/data/com.termux/files/home` (STATUS L667–718; reconciliación L23, L58–63: muestreo de primer nivel, 0600, 283 bytes, sin `.nexo-chronicle.json` observado entonces). **EVIDENCIA histórica, no estado actual** (sin acceso R1 en esta misión): no prueba que esa sea la root física de producción ratificada — STATUS L3/L5260 dicen expresamente que no hay path físico ratificado — ni que Chronicle exista/esté ausente hoy. **UNKNOWN-STOP** para cualquier afirmación sobre stores reales.

### 1.6 Ramas locales relevantes

**EVIDENCIA** (refs locales, sin fetch):
- `origin/ncs-strategic-vision-preservation-2026-11-05` @ `0ba10bdee61e34e8592fa3138499f5e6337d3b0a`: STATUS anterior a la transcripción; P08 solo como gap/candidato (reconciliación 07-11 presente, blob idéntico `1ced1d0d…`). Es la base documental de PR #111 (protocolo no integrado canónicamente).
- `origin/ncs-m0-p07-v22-v23-final-ratification-review-2026-11-27` @ `c8bc045f1eabd584090f99e9c8092f80df433b60` y `origin/ncs-m0-active-closure-2026-11-28` @ `ae6f52ad1bd4ff5b275b9fb379177d9049810ab3`: ya contienen la ratificación 09-11 en STATUS (mapping L85–88 / L70–73 respectivamente) junto a frases históricas OPEN posteriores en el mismo archivo — mismo patrón de precedencia que HEAD.
- Código: `scripts/nexo-chronicle-session.mjs` (`30a53de2…`) y `scripts/nexo.mjs` (`e471eb47…`) idénticos en HEAD y las tres ramas; `chronicle-append.mjs` difiere: HEAD `898c5af1…` vs `c1964467d68043d06e035ad59720f8cec2e52e52` en las tres ramas (el blob que la reconciliación L68 inspeccionó). Es decir: la divergencia init-en-append existe en todas; HEAD añadió el guard de Continuity sin retirar el init de Chronicle. Ninguna rama local contiene resolver P08 (búsqueda P08 en BUILD/DECISIONS/HANDOFF/STATUS sin artefacto de implementación).

---

## 2. Brechas y contradicciones

1. **UNKNOWN-STOP — path físico de producción.** Root lógica ratificada, valor físico no. Cualquier diseño que asuma `$HOME`, CWD, repo o Termux home como root canónica excede la evidencia. Afecta a: admisión, autorización de destino, migración del objeto publicado, E2/E3.
2. **UNKNOWN-STOP — alcance exacto de la ratificación.** Transcripción sin hash de la fuente; condiciones L41–47 de la reconciliación (root no creada por operaciones normales, rechazo pre-I/O de flags legacy, symlink⇒STOP, child valida root, sidecars) son PROPUESTA hasta que el propietario las ratifique o una fuente primaria las incluya. Implementarlas como «ya decididas» o descartarlas como «no exigidas» son ambos errores simétricos.
3. **Contradicción vigente código↔decisión** (§1.5.1–1.5.5): no es brecha de interpretación; el comportamiento actual permite lo prohibido. Mientras siga así, P08 no puede pasar de IMPLEMENTATION PENDING aunque existan tests verdes del contrato viejo.
4. **Contradicción documental residual** (§1.2): deltas históricos OPEN dentro del mismo STATUS y en DECISIONS RAW-1. Mitigada por precedencia, no eliminada; riesgo de falsa reapertura o de citar «no ratificado» para bloquear trabajo ya decidido (y viceversa).
5. **Dependencia circular aparente admisión↔P05/P07:** P08 exige admisión propia para init y (por L534) un dominio único de admisión; P05/P07-C siguen OPEN/UNKNOWN-BLOCKING sin mecanismo seleccionado. **HIPÓTESIS:** puede implementarse el resolver+separación init/append (superficie CLI/API) antes de P05/P07, dejando la admisión fuerte como gate posterior; pero entonces «admisión propia» de L535 quedaría parcialmente satisfecha y no debe declararse cierre P08. La secuencia contraria (esperar P05/P07) es la propuesta en reconciliación L96–102. Elegir secuencia es decisión de alcance del propietario/NEXO, no de esta área.
6. **Excepciones no definidas:** la ratificación habla de «operación normal» (L533–534) sin definir qué es anormal admisible: fixtures de test con rutas temporales, bootstrap de Continuity con relativePath libre, queries de solo lectura, repair, migración legacy. **UNKNOWN** si cada una debe pasar por root, por excepción explícita o desaparecer. Sin esa tabla, un resolver estricto romperá tests/herramientas o dejará bypasses con nombre de excepción.
7. **Identidad de root vs nombre de root:** nada ratificado sobre canonicalización (realpath, symlink de root, bind mounts, case-insensitivity, hardlinks de store, sustitución entre resolución y apertura TOCTOU). El bootstrap de Continuity sí canonicaliza y rechaza root symlink (contrato L41–45), pero ese contrato no fue ratificado como el del resolver P08 ni cubre Chronicle. RAW-2 ya advierte que destino fijo no prueba aislamiento físico contra alias (STATUS L22).

## 3. Contraejemplos que el criterio de aceptación debe derrotar

- **Root sustituida:** root válida al resolver; entre resolución y apertura, el directorio se renombra y otro ocupa el nombre (o symlink intermedio cambia). Resolver por nombre + apertura por nombre admite stores de otra instancia. Derrotarlo exige ligar admisión a identidad de objeto, no solo a string canonicalizado — dependencia P07.
- **Chronicle divergente:** Continuity en root A, Chronicle preexistente en root B (o `.nexo-chronicle.json` en A creado por otra instancia/época con revisiones incompatibles). El mapping por nombres no detecta divergencia de pareja; append debe bloquear ante pareja no admitida, no «adoptar» el Chronicle que haya.
- **Alias de root:** dos roots lógicamente distintas (`$HOME` vs ruta real, symlink, `..`, bind mount, doble slash) derivan los mismos archivos: dos «instancias» comparten stores sin compartir admisión; o al revés, misma root lógica con dos canonicalizaciones crea dos parejas. También alias de store: `.nexo-chronicle.json` como symlink/hardlink a Continuity o a world-state (RAW-2) — escritura cruzada con nombres correctos.
- **Recuperación:** Chronicle ausente/corrupto con Continuity íntegra (o viceversa) tras crash: la tentación operativa es reinicializar el ausente en el siguiente append — exactamente lo prohibido. La recuperación admisible (init separado autorizado, restauración, cuarentena UNKNOWN) no está definida; sin ella, el primer incidente reintroduce init-en-append por la puerta de «repair».
- **Init encubierto:** flag renombrada, variable de entorno, default «si falta, crear», fixture que crea Chronicle en setup de producción, o API interna `initialize()` alcanzable desde append por otro caller (P09). Retirar `--initialize-chronicle` del CLI sin cerrar la API no satisface L536.
- **Pareja correcta, contenido ajeno:** ambos nombres correctos bajo root correcta, pero documentos de otra identidad/Constitución. P08 (mapping) no lo resuelve; no debe venderse como que lo resuelve (ROOT_READY/authorization siguen NOT_EVALUATED).

## 4. Falsos PASS a rechazar

- Tests verdes actuales de entrypoint/chronicle: fijan el contrato divergente (§1.5); PASS sobre ellos prueba el comportamiento prohibido, no P08.
- «Ya hay `--root`» (bootstrap Continuity) ⇒ P08 implementado: falso, §1.5 tabla.
- «Append no inicializa por defecto» ⇒ separación cumplida: falso, la capacidad con flag/API sigue expuesta (L343–365).
- «Sin fallback ambiental en entrypoints Nexo» ⇒ L534 cumplida: solo mitad, y solo en superficies inspeccionadas; rutas independientes siguen aceptadas.
- CI exact-SHA de otros gates (p. ej. RAW-1 #4641 sobre `ac01c1f3…`, STATUS precedencia 2026-12-06) ⇒ evidencia P08: falso, alcance distinto; ningún run citado prueba resolver/init-separado.
- Objeto `$HOME/.nexo-continuity.json` publicado ⇒ root física ratificada o pareja completa: falso (§1.5.7); Chronicle no observado entonces, estado actual UNKNOWN.
- Ratificación registrada en tres ramas ⇒ implementada/integrada: falso; es el mismo texto documental, código divergente en todas (§1.6).
- Resolver que deriva nombres pero admite flags legacy «por compatibilidad» o excepciones sin tabla ratificada: mapping cosmético, bypass intacto.

## 5. Criterio objetivo de aceptación y condición exacta de cierre (PROPUESTA)

**PROPUESTA** — P08 solo podría declararse implementado/probado (no «cerrado M0») cuando, sobre un SHA exacto identificado, se demuestre todo lo siguiente con evidencia ligada a ese SHA (comando, entorno, run):
1. **Resolver único:** toda operación normal (queries, append, init) recibe root explícita, la canonicaliza según contrato ratificado y deriva exactamente `.nexo-continuity.json`/`.nexo-chronicle.json`; ningún flag/env/API pública normal acepta rutas de store independientes (rechazo antes de I/O persistente, demostrado con centinelas).
2. **Init Chronicle separado:** caso de uso propio con admisión y autorización de destino sobre la ruta derivada mostrada; termina sin append; append ante Chronicle ausente bloquea sin crear archivo/sidecar/envelope; `--initialize-chronicle` e `initializeChronicle` inalcanzables desde append (CLI y API), no solo default false.
3. **Pareja y alias:** contraejemplos de §3 (root sustituida, Chronicle divergente, alias de root/store, sidecar colisionante, symlink en componente final/intermedio) bloquean UNKNOWN/STOP sin sobrescribir/renombrar/borrar; alcance de identidad demostrado declarado sin extenderlo (si P07 sigue abierto, el límite se declara y P08 no se cierra por encima de él).
4. **Excepciones cerradas:** tabla ratificada de superficies no-normales (tests, bootstrap, repair, migración) con su vía de admisión o exclusión; guard de no-bypass (estilo P01-G/P09) cubre el universo declarado sin claim universal.
5. **Sin regresión de contrato:** tests reescritos al contrato root (los actuales de entrypoint actualizados), suite y CI exact-SHA verdes sobre el SHA final; revisión independiente del diff.
6. **Registro:** STATUS/handoff actualizados en el mismo cambio con blobs/SHA y límites; frases históricas OPEN no reutilizadas.

**Condición exacta de cierre de P08 (PROPUESTA):** 1–6 cumplidos **y** path físico de producción ratificado por el propietario para cada entorno admitido (o declaración ratificada de que P08 cierra solo como mapping+resolver sin destino físico, con el destino como gate separado nombrado). Sin esa disyunción resuelta por el propietario, «P08 CLOSED» es ambiguo y no debe declararse. Cierre de P08 ≠ cierre de M0 (P05/P07-C/P09/O7/E2/E3 siguen sus gates).

## 6. Dependencias, autorización requerida, siguiente acción mínima

**Dependencias:** P05 (enforcement durable), P07-C (identidad/cleanup), P09 (cobertura de callers del universo declarado), P03/P04 (enforcement pre-read), RAW-2 (alias world-state↔stores; contrato separado, STATUS L5264), E2/E3 (control de launchers/writers en entorno real). Ninguna se resuelve por P08; P08 tampoco debe bloquearse documentalmente por ellas para preparar el diseño del resolver.

**Autorización requerida (EVIDENCIA de límites vigentes):** la ratificación no autoriza implementación (STATUS L537, L552); NON_REPETITION §7: documentos de continuidad no autorizan tests/CI/bootstrap/escrituras/efectos protegidos. Implementar resolver/init-separado exige autorización explícita y acotada del propietario (superficies, tests, CI exact-SHA), sin tocar stores reales/R1 salvo autorización específica adicional. Esta misión no la concede ni la presupone.

**Siguiente acción mínima (PROPUESTA):** paquete de decisión único al propietario — sin código — con: (a) tabla de excepciones «operación normal» (§2.6), (b) si las condiciones de reconciliación L41–47 se ratifican como parte de P08, (c) disyunción de cierre §5 (con/sin path físico), (d) secuencia frente a P05/P07 (§2.5). Con eso resuelto, diseño del resolver+init separado reutilizando la reconciliación 07-11 (no repetir inventario P08, NON_REPETITION §4) y autorización de implementación acotada.

## 7. Decisiones del propietario implicadas (sin decidirlas)

No se localizó en HEAD/DECISIONS una correspondencia verificable entre P08 y la numeración D-01–D-12; **UNKNOWN** ese mapeo — no se inventa. Decisiones implicadas por contenido, con opciones y consecuencias:

1. **Path físico de root por entorno** (R1/Termux, desarrollo local, Actions): fijar / declarar fuera de P08 / prohibir operación hasta fijarlo. Consecuencia: sin fijar, admisión y autorización de destino quedan abstractas; fijar mal (p. ej. `$HOME` con el objeto ya publicado) obliga a migración o a convivir con sidecars ajenos.
2. **Condiciones L41–47** (root no creada, rechazo pre-I/O, symlink⇒STOP, child valida, sidecars): ratificar todas / subconjunto / ninguna. Consecuencia: define si el resolver es cosmético o frontera; cada condición no ratificada es un contraejemplo de §3 aceptado a sabiendas.
3. **Ceremonia de init Chronicle** (confirmación interactiva tipo bootstrap Continuity vs autorización programática): consecuencia en usabilidad R1 y en qué significa «autorización del destino» (L535) sin evaluar `authorization` constitucional.
4. **Recuperación ante pareja rota** (init separado autorizado / restauración / cuarentena permanente): sin decidirla, el incidente fuerza improvisación contra L536.
5. **Compatibilidad CLI/API** (romper `--continuity/--chronicle` de inmediato vs periodo de rechazo con mensaje): consecuencia en tests, workflows y callers P09; «compatibilidad» que sigue aceptando rutas = no-cierre.
6. **Secuencia vs P05/P07** (§2.5): resolver primero con admisión parcial declarada vs esperar mecanismo durable. Consecuencia: riesgo de falso cierre si lo parcial se etiqueta como total.
7. **Destino del objeto Continuity ya publicado** si la root física elegida no es `$HOME`: migración autorizada separada / adopción como root / abandono con cuarentena. Nunca mover/borrar por inferencia del mapping.

---

**Resumen para el orquestador:** cadena íntegra y sin eslabón de implementación: candidato 07-11 (blob `1ced1d0d…`) → ratificación propietario 09-11 transcrita en STATUS L526–537 (blob `fc713a1a…`), precedencia correctiva 07-12 (L3, L5256–5264) → mapping lógico root→`.nexo-continuity.json`+`.nexo-chronicle.json`, sin rutas independientes/fallback, init Chronicle separado, append nunca inicializa. HEAD `14419197…` diverge en lo esencial: sin resolver, flags independientes en padre/hijo/queries/APIs, append inicializa Chronicle con flag (chronicle-append `898c5af1…` L31/L343–365); solo Continuity está separada en append y existe bootstrap root-based parcial. Path físico, excepciones, alias/identidad y recuperación: UNKNOWN-STOP. Cierre exige resolver+init separado+contraejemplos derrotados+CI exact-SHA+disyunción de path físico resuelta por el propietario (§5, PROPUESTA). No PASS/CLOSED declarado.

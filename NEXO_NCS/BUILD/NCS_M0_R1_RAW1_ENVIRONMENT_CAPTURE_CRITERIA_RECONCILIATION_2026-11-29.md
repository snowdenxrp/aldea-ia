# NCS M0 — Reconciliación normativa de R1/RAW-1 tras capturas ambientales 1/3–3/3

**Fecha:** 2026-11-29  
**Rama:** ncs-m0-raw1-r1-environment-capture-2026-11-29  
**Base:** `4bdf71a774f03db5dfc253634c7c323d4361a387`  
**Tipo:** reconciliación documental/read-only; no es autorización de ejecución, prueba, implementación ni cierre de gate.

## 1. Pregunta y autoridad aplicable

La pregunta no es si Termux/Node expone primitivas suficientes. La pregunta probatoria formal es si una invocación R1 concreta puede vincularse a: (a) launcher y SHA/blob exactos; (b) valor efectivo de NEXO_LUMINA_MEMORY_PATH en el proceso que ejecutaría el entrypoint; (c) destino resuelto en ese mismo contexto; y (d) comparación con el perímetro protegido, todo ello sin ejecutar la ruta escritora.

Fuente normativa de evidencia: blob `39e72919864f273f9ba60fd2e088ea4588675a2f`, especificación `NCS_M0_RAW1_R1_EFFECTIVE_PATH_EVIDENCE_CRITERIA_2026-11-26.md`, §§1–7.

El perímetro de comparación está ratificado: Continuity primario, locks/objetos de coordinación, temporales/publicación/reemplazo asociados, directorio raíz/namespace relevante y protección de Chronicle contra interferencias/colisiones. Nexo y Lúmina conservan stores separados. Fuente: `NCS_M0_O7_P07_PROTECTED_ASSET_PERIMETER_OWNER_RATIFICATION_2026-11-27.md`, blob `ddb026275b64027f9fc95aab3861ed0614143c34`.

**Precedencia normativa corregida:** P07 V2.2 + V2.3 sí quedó ratificado como contrato documental limitado el 2026-11-27. La ratificación no selecciona mecanismo, no declara actores COVERED, no cierra P05/P07/P09/O7/E2/E3 y no cambia `authorization: NOT_EVALUATED`. Acta primaria: blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`. Cualquier artefacto anterior que describa V2.3 como no ratificado queda supersedido únicamente en ese punto.

## 2. Reconciliación requisito por requisito

| Criterio de evidencia RAW-1 §2 | Evidencia ahora disponible | Resultado |
|---|---|---|
| Ventana R1, fecha/hora y contexto | Captura ambiental 1/3 registra 2026-11-29T20:38:43-06:00, Termux, HOME/repositorio; §9 registra preflight anterior. | PARCIAL; las observaciones no están todas ligadas a una sola invocación/proceso. |
| Dispositivo y contexto R1 | Android API 36, ARM64, UID/GID 10378, SELinux untrusted_app, mount namespace mnt:[4026536101], HOME privado Termux. | OBSERVED; consistente con el contexto R1 declarado, sin probar por sí solo la ventana de exclusividad. |
| SHA exacto de producto y blobs de launcher/entrypoint/store | §9 reporta checkout local main HEAD 1834182a… y worktree DIRTY; el source trace usa snapshot d8b5ca8… y blobs específicos. No hay demostración de que esos blobs correspondan al checkout/invocación capturados. | UNKNOWN / NOT INVOCATION-BOUND. |
| Launcher realmente utilizado y cadena padre/hijo | El launcher previsto fue mostrado como node scripts/assistants.mjs, pero NO EJECUTADO. Se registró PID/PPID del proceso de preflight 569/24834, no de RAW-1. | NOT ESTABLISHED. |
| Variable efectiva en el proceso que ejecutaría el entrypoint | NEXO_LUMINA_MEMORY_PATH UNSET fue observado en un proceso Node separado de preflight y en capturas de shell anteriores; no en un proceso RAW-1 que ejecutara el entrypoint. | NOT INVOCATION-BOUND. |
| Ruta absoluta/candidata | Se calculó el default lexical /data/data/com.termux/files/home/aldea-ia/.lumina-assistant-memory.json, con base en el source snapshot revisado. | CANDIDATE PATH ONLY. |
| Symlinks/componentes/objeto final y comparación con Continuity | §9 registró lstat/realpath/stat y comparación de metadatos: candidato regular dev 65109 inode 546133 nlink 1; Continuity regular dev 65109 inode 626506 nlink 1; ambos 0600, UID/GID 10378/10378. | PRE-FLIGHT: objetos distintos en el instante observado; no prueba la resolución del proceso RAW-1. |
| Metadata de namespace/mount y límites | Captura 1/3 registra mount namespace; 2/3 registra / EROFS y /data F2FS rw, HOME/repo bajo /data, fsync_mode=nobarrier entre opciones reportadas truncadas. | OBSERVED; no demuestra continuidad de nombre, durabilidad ni ausencia de aliases no inspeccionados. |
| Hash/integridad del paquete | Hash previo e4c492… cubre la huella ambiental inicial; no se ha producido un paquete único y canónico que vincule la ventana, el launcher, el proceso y la comparación §9. | PARCIAL; no atribuir integridad al conjunto combinado. |

## 3. Qué aportan las capturas 1/3–3/3 y qué no

### Hechos ambientales establecidos

1. El contexto observado es Android API 36 / ARM64, UID/GID 10378, SELinux `u:r:untrusted_app_27:s0:c122,c257,c512,c768`, mount namespace `mnt:[4026536101]`.
2. HOME y repositorio se encuentran bajo `/data`; el montaje raíz se reportó EROFS read-only y `/data` F2FS read-write.
3. Se reportó `fsync_mode=nobarrier`; las opciones completas de /data estaban truncadas en el resumen. No inferir comportamiento de hardware, caché o pérdida de energía.
4. Node 26.4.0, modules ABI 147, libuv 1.52.1 y V8 14.6.202.34-node.21, plataforma android/arm64.
5. Se observó la presencia de APIs fs.open/lstat/stat/realpath/link/unlink/rename/opendir y child_process.spawn/execFile, además de fs.watch/watchFile. O_NOFOLLOW/O_DIRECTORY/O_EXCL/O_SYNC/O_DSYNC se exponen; O_CLOEXEC no aparece en fs.constants.

### No demostrado

La presencia de funciones y flags no demuestra semántica de syscall, garantías contra TOCTOU, compare-and-unlink, atomicidad, durabilidad, fsync ordering, crash consistency, exclusión mutua, entrega fiable de watchers ni aislamiento de namespaces. Ninguna de esas operaciones se probó en esta captura.

Las capturas ambientales no satisfacen los campos de launcher/proceso/env efectivo exigidos por el criterio RAW-1. Tampoco convierten el preflight §9 en observación de la invocación real.

## 4. Reconciliación de la comparación §9

El resultado de §9 se conserva literalmente en su alcance:

- El candidato calculado y el archivo Continuity conocido fueron dos objetos filesystem distintos en el instante de la observación (mismo st_dev, inodos distintos, nlink=1 cada uno).
- No se observó alias directo por ruta, symlink ni hardlink entre esos dos objetos en las cadenas inspeccionadas.
- El proceso que calculó la ruta y consultó metadatos fue un preflight separado.
- `node scripts/assistants.mjs` no fue ejecutado.
- La comparación no cubre todos los objetos protegidos del perímetro, todas las configuraciones, mount namespaces, launchers ni procesos posibles.

Clasificación que permanece: **PRE-FLIGHT: DISTINCT FROM THE KNOWN CONTINUITY OBJECT — INVOCATION-BOUNDED STATUS NOT ESTABLISHED**.

No promover a `NO ALIAS OBSERVED — INVOCATION-BOUNDED`, ni a ausencia global de alias.

## 5. ¿Puede cerrarse la pregunta RAW-1 con la evidencia actual?

**No.** El criterio de evidencia pide vinculación con una invocación concreta, pero simultáneamente prohíbe ejecutar la ruta escritora si el destino puede alcanzar el perímetro protegido. La evidencia actual no tiene una captura del proceso hijo/entrypoint; solo preflight separado y análisis estático.

Esto no significa que debamos ejecutar el escritor para obtener evidencia. El propio criterio ordena detenerse antes de la invocación si el destino efectivo resuelve a un objeto protegido. La siguiente vía, si se autoriza específicamente, debe ser un preflight de lanzamiento que capture launcher/argv, cwd, identidad y el valor de la variable en el contexto de entorno que se entregaría al hijo, sin transferir el control al entrypoint ni ejecutar su writer. Antes de proponer comandos concretos hay que demostrar documentalmente que el wrapper/preflight no evalúa ni importa el entrypoint y no cruza el perímetro. Si no puede demostrarse, UNKNOWN-STOP.

**Autorización:** la autorización documentada en §9 cubrió identificar el valor efectivo para el contexto manual foreground, calcular el candidato sin invocar el writer y comparar únicamente metadatos con el objeto Continuity conocido, deteniéndose antes del writer. No se interpreta como autorización para lanzar RAW-1, ejecutar tests o ampliar la observación a efectos protegidos. Esta reconciliación no amplía esa autorización.

## 6. Efecto sobre O7, P09 y P07-C/P05

Esta unidad RAW-1 solo puede responder la configuración de una invocación/ventana. Incluso una clasificación invocation-bounded no cerraría O7 completo ni P09, ni B2/B3.

- RAW-1 static conditional writer: CONFIRMED para el snapshot y blobs citados en el checkpoint.
- Alias de RAW-1 en la invocación R1: UNKNOWN / NOT ESTABLISHED.
- Runtime write a Continuity: NOT OBSERVED.
- O7: UNKNOWN / OPEN; el perímetro ratificado incluye cualquier capacidad Lúmina/configurable que pueda afectar Continuity.
- P09: OPEN / UNKNOWN en el universo declarado; no equiparar callers Nexo con todos los actores que pueden afectar el filesystem.
- P07-C/B2: UNKNOWN / BLOCKING; la comparación de path no demuestra cleanup replacement-safe.
- P05/B3: OPEN / GAP; las capturas de filesystem y API no prueban BLOCKED durable/interproceso ni recuperación autorizada.
- P07 V2.2+V2.3: RATIFICADO como contrato documental limitado; no implica implementación ni PASS.
- `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

## 7. Siguiente acción documental exacta

No repetir inventarios ni capturas ambientales. El siguiente trabajo permitido es revisar el diseño de un preflight de lanzamiento no-ejecutor frente a cada límite de RAW-1 §2–§3, y verificar por inspección estática que:
1. no importa ni ejecuta `scripts/assistants.mjs`;
2. no llama a writer, bootstrap, store, cleanup, readmission ni tests;
3. obtiene el entorno que se entregaría al hijo sin imprimir variables ajenas;
4. calcula la ruta según el mismo cwd/configuración del lanzamiento previsto;
5. inspecciona únicamente el candidato y los objetos de perímetro que la autorización permita;
6. se detiene antes de cualquier ejecución si el destino es protegido, ambiguo o no verificable.

Si no existe una manera de satisfacer simultáneamente la vinculación requerida y la prohibición de ejecutar el writer, registrar formalmente la imposibilidad de esta vía y conservar UNKNOWN/STOP; no relajar el criterio ni inventar una excepción.

## 8. Estado final de esta reconciliación

**R1 environmental inventory: CAPTURED.**  
**R1/RAW-1 invocation-bound evidence: NOT ESTABLISHED.**  
**No runtime writer/test/protected effect was executed.**  
**No PASS, CI-VERIFIED, authorization, commissioning, or gate closure is inferred.**

## 9. Candidate non-executing, process-bound preflight design — documentary assessment

### 9.1 Candidate mechanism

Node's CLI supports a preload module through --import; the official Node CLI documentation describes this as preloading a module at startup. Reference: https://nodejs.org/download/release/v26.3.1/docs/api/cli.html (section --import=module). This is compatible in principle with a pre-entrypoint observer:

- Start a Node process in the exact intended working directory with the intended entrypoint supplied as the program argument and a minimal, inert preload supplied through --import.
- The preload reads only the relevant environment variable, cwd, argv/entrypoint path, PID/PPID, and exact source revision/blob identifiers supplied from the read-only Git inspection.
- It computes the candidate using the same lexical rule as the reviewed entrypoint: configured path uses pathToFileURL(resolve(process.env.NEXO_LUMINA_MEMORY_PATH)); unset uses new URL('../.lumina-assistant-memory.json', import.meta.url) relative to the intended entrypoint.
- It performs only the separately authorized metadata checks against the candidate and known protected path.
- It terminates the process from the preload before application entrypoint code is allowed to run. It must not import the entrypoint, its modules, the store, bootstrap, tests, or any writer.

This is a design candidate, not an approved command or proven Node/Termux behavior. Official documentation establishes preload support, but the precise abort-before-entrypoint behavior and Android Node 26.4 behavior have not been independently demonstrated in this repository/device context.

### 9.2 Mandatory safety gates before any device use

1. First validate the ordering/termination behavior using a disposable fixture in a non-protected environment. The fixture's entrypoint must contain an unmistakable marker side effect; the preload must exit; the marker must remain absent. This test must not use the NCS repository, Continuity, Chronicle, or any protected namespace.
2. Prove the exact Node CLI argument order and the preload's process.argv interpretation for Node 26.4.0. Do not assume argv[1] or import timing without the fixture result.
3. Treat non-empty NODE_OPTIONS as BLOCKED unless every preload/option is independently accounted for. Preloads injected through NODE_OPTIONS may run before the command-line preload and could have side effects; do not dump its contents.
4. No shell wrapper, npm lifecycle hook, dotenv file, shell profile, or alternate launcher may silently change the environment. The capture must record the actual intended launch form and cwd.
5. The preloader must have no dynamic imports, no import of product modules, no writes, no temp files, no store access, and no calls into application code.
6. If the preloader cannot prove it will terminate before entrypoint evaluation, do not use it. UNKNOWN-STOP.
7. If the candidate is protected, ambiguous, inaccessible, symlink/mount-ambiguous, or not safely comparable, terminate before any application entrypoint is evaluated.
8. Even a successful pre-entrypoint capture is classified only for that exact launch attempt and environment. It does not establish universal absence of RAW-1 aliases or O7 coverage.

### 9.3 Important qualification

The proposed command would contain the intended entrypoint as a program argument, but the application entrypoint must not be evaluated. The evidence should be named PRE-ENTRYPOINT PROCESS-BOUND PREFLIGHT, not an executed RAW-1 invocation. Whether this is admissible as the invocation-bounded unit required by RAW-1 §2 remains a criterion interpretation question; do not promote it without resolving that wording explicitly.

### 9.4 Disposition

The candidate is promising because it can observe environment, cwd, argv and process identity inside the Node process that is poised to load the target entrypoint, while stopping before application code. It is not yet proven safe or criterion-sufficient.

**No device command is authorized by this design note.** The existing owner authorization is not silently expanded. Before any Termux use, the owner must explicitly approve this exact pre-entrypoint preflight scope after reviewing the safety gates above. No RAW-1 writer, launcher execution, tests in the repository, bootstrap, cleanup, readmission, or protected effect is authorized.
### 9.5 Isolated preload-order experiment — non-target container (2026-11-29)

A disposable fixture was executed in the assistant's isolated temporary container, outside the repository and outside the NCS/Continuity/Chronicle perimeter. Runtime: Node v22.16.0 (not the owner's Android Node v26.4.0).

Fixture design: a preload module printed only phase/PID/argv/cwd and called process.exit(0); the separate entrypoint would create a marker file immediately upon evaluation.

Observed output:
```text
{"phase":"preload","pid":333,"argv":["/opt/nvm/versions/node/v22.16.0/bin/node","/tmp/tmp.SiDm4qXSis/entry.mjs"],"cwd":"/tmp/tmp.SiDm4qXSis"}
exit_code=0
marker=ABSENT
```

Result: **PASS for the isolated Node 22.16.0 fixture only**. The preload ran first, saw the intended entrypoint path in argv, exited zero, and the entrypoint marker was not created. This supports the design candidate's control-flow premise in that runtime.

Limits: this does not validate Node 26.4.0, Android/Termux, the owner's actual CLI/NODE_OPTIONS, the NCS source tree, or the RAW-1 evidence criterion. It is not device evidence, not a RAW-1 invocation, not CI-VERIFIED, and not a gate PASS. The temporary fixture was removed after the experiment. No NCS repository or protected object was touched.
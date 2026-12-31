## DELTA LAB — JAVET 6.0.5: TAG EXACTO Y BARRERAS LOADER/SETTLEMENT (2026-12-28)

Base `8ba377de4145b33687e45f5fbfc05393c0e9a8ea`, §23. Javet candidato anterior: tag público 6.0.5 GitHub API commit `3e341887da8272f465efd58288f41c5fd8a927e9`, árbol `9692c403ca4b2514435cdc80efdd4591bffa68c3`, release 13-dic, GitHub verified; 15 blobs Java cotejados tag; AAR/POM/hash/ABI real aún UNKNOWN, no descarga. HJ1 flag builtInModuleResolution default false; true bifurca resolución/ModuleWrap, tests upstream fs/path toleran JavetExecutionException (no garantía de import), loader Node real obligatorio; require(esm) no sirve con TLA. HJ2 IV8Executor.setResourceName ajusta globals/require/cwd, catch Throwable sólo log y retorna; no inferir cwd/permiso aplicado. HJ3 NodeFlags global sellado tras primer runtime, setters sin mutación tras sello; no pool ni reutilizar política. HJ4 await boolean tareas no settlement, exigir promesa exacta y finally; HJ5 cierre/callback crash documentado, no purgar/abortar como PASS. Propuesta J1…J5 microcontroles sólo papel. No se seleccionó host ni se integró Javet en A0; P1a/E1/E2 de §22 pendientes. Próximo corte: auditoría externa R1/R2 y testigo R3, o con disposición explícita verificar disponibilidad/bytes/pins y host de P1a sin ejecutar. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP; R3 BLOCKING/UNKNOWN, P0/P1 NOT-RUN; sin promoción.

---

## DELTA LAB — P1a: DEPENDENCIAS EXACTAS Y LÍMITES DE ORÁCULO (2026-12-28)

Base `cfc851a17cb7d2d153e35d6026ee6d4b9be765a2`, expediente §22. Cierre léxico de 2 tests P1a: P1a-1 10 archivos (9 prod), P1a-2 15 (14 prod), unión 16 y 9 prod compartidos, 8 builtins cada uno, 0 relativos faltantes, sin carga dinámica literal detectada; no AST/ejecución. Ambos cargan contracts.mjs TextEncoder global a top-level; P1a-2 reexporta bootstrap-contract sin invocarlo. P1a-1 construcción fachada, 2 access y cleanup; P1a-2 5 rechazos de opciones + ruta válida ausente que nominalmente crea lock/owner, open ausente, relee/libera lock. **P1a-E2 condicional:** error ENOENT/ENOTDIR de adquisición se convierte en STORE_NOT_FOUND→INITIAL_STATE_UNKNOWN antes de lectura, y access ausente/force rm pueden satisfacer test sin recorrer lock nominal. E1 cleanup elimina restos de root sin inventario antes; E3 import/global no implica cobertura; E4 parent tmp/entorno no acreditados. No fallo de Core demostrado ni cambio de test; requisito de evidencia independiente al root y host/recinto/pins verificados, top-level await settlement, evitar preload/shims. P1a NOT-RUN/no runner. O0-R3 BLOCKING/UNKNOWN; paquete externo §21 preparado, sin informe nuevo. M0 INCOMPLETE, authorization NOT_EVALUATED, protected effects STOP, UNKNOWN-STOP; gates sin cambio. Sólo docs.

---

## DELTA LAB — PAQUETE DE AUDITORÍA EXTERNA PREPARADO (2026-12-28)

Base `7fb1df5a48da2de0f578833e448407cab99ff2ca`, §21. Paquete autocontenido `NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/NCS_M0_TH01B_P0_R1_R2_REVIEW_PACKET_2026-12-28.md`: dos Java+dos XML+README íntegros por blob, huellas SHA-256 y SHA-1 Git recalculadas; 5/5 coinciden árbol remoto, 5 anexos exactos, contrato §§15.2–15.5 y contexto separado R3 (§19.2/20.4/20.5); encargo externo con veredictos separados y citas a blobs/líneas, sin repetir Core/Chronicle/B2/B3. Preparado para que propietario adjunte archivo completo al revisor; **no enviado ni auditado externamente**. Siguiente: recibir informe, corroborar bytes/alcance, adjudicar cada hallazgo antes de propuesta de cualquier cambio. No promover por recepción o recomendación consultiva. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. R3 BLOCKING/UNKNOWN; R1/R2 fuente candidata no ejecutada; P0/P1 NOT-RUN. Cuatro docs únicamente.

---

## DELTA LAB — RECETA DOCUMENTAL CLI / CALIBRACIÓN O0 / HANDOFF EXTERNO (2026-12-28)

Base `7b7dbec716caec9bd56a41e99aa7ab323c7e7989`. Expediente §20: inventario remoto 5 blobs del lab, 4 entradas de build y README; ruta candidata SDK CLI AAPT2 → javac → D8 → APK sin firma → zipalign → inspección y firma sólo ulterior autorizada. Sin Gradle/Maven/Core/Node, no seleccionada ni probada. API 36 platform y Build-Tools 36.0.0 candidatos documentados, JDK17 familia pendiente de pin/huellas/procedencia, compatibilidad API33 y metadata de versión pendientes. Scratch x86_64 con java/zip/unzip en PATH; javac/jar/SDK herramientas/emulator ausentes en PATH, directorios SDK comunes y /dev/kvm ausentes; no es Codespace/POCO. Checklist de APK empaquetado, identidad/version/SDK, manifest/XML/DEX y custodia; firma no equivale a fuente ni autoridad. Calibración O0-C1…6 propuesta con recibos, controles pérdidas y separación IPC/fs; no build/runner/testigo implementado ni selección. Encargo de revisión externa §20.6 listo por blobs, no enviado ni realizado. R3 sigue BLOCKING/UNKNOWN, R1/R2 source candidate, P0/P1 NOT-RUN. Próximo: recursos reales y revisión independiente, pins/receta ejecutable sólo con disposición explícita. M0 INCOMPLETE, authorization NOT_EVALUATED, protected effects STOP, UNKNOWN-STOP. Sólo documentos, gates sin cambio.

---

## DELTA LAB — O0/R3: TESTIGO INDEPENDIENTE Y PREFLIGHT P1 (2026-12-28)

Base `b7f91d120107e038e736aa76fa5bb38bd3c7ddb2` rama lab. Expediente §19. Hallazgo: A0 intacto + salida T0 no distinguen intento denegado vs nunca ocurrido; un acceso de lectura exitoso no tiene por qué mutar. Perfetto documenta syscall tracing Android userdebug; FileObserver/inotify no atribuye UID/proceso, fanotify no privilegiado limitado, bugreport y SecurityLog no son recibo de operación. POCO sin medición nueva, observador no seleccionado. Propuesta O0 I/A/P/O/C/W (independencia, actor, objeto/ruta, evento/resultado, controles, ventana), no relajar §15.5 ni pedir privilegios. Calibración userdebug controlada no se transfiere a HyperOS. Scratch x86_64 sin /dev/kvm y emulator/aapt2 no en PATH; no es POCO/Codespace. P1 preflight: los 8 blobs exactos iguales §15.6, 5 necesitan child_process/CLI; primero candidatos facade-runtime 64 líneas y service-options-input-guard 71 líneas (segundo adquiere/libera lock real); continuity-contract usa bootstrap de test, diferido. No se ejecutaron pruebas ni se seleccionó host/runner. Próximo corte: factibilidad O0 y revisión independiente fuente, después con disposición explícita receta aislada y criterios P1a, no build por inferencia. R1/R2 source candidate, R3 BLOCKING/UNKNOWN; P0/P1 NOT-RUN. TH-01 B RATIFICADA, viabilidad UNKNOWN. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. Gates y código sin cambios.

---

## DELTA LAB — CORRECCIONES FUENTE P0-R1/R2 (2026-12-28)

Autorización explícita «Autorizo» para R1/R2 sólo. Base `9d8db008550f5ac2f07c91d442bc71eceeec3447`, rama laboratorio `ncs-m0-th01-b-p0-lab-source-2026-12-28`. Expediente §18: dos Java cambiados, manifest/reglas sin cambio. R1 padre framework identificado con condición conservadora 0771/subconjunto, recinto hijo propio 0700 sólo mkdir explícito seed; root vacío existente/legacy directo/error STOP, sin chmod/reinit. R2 capacidad efímera vinculada al seed confirmado del mismo proceso, consumo antes de I/O y sin rearmar; UI y store la exigen, un seed recargado es observación sin avance. SOURCE CORRECTION CANDIDATE / revisión estática, no build/test/CI/dispositivo, ningún PASS material. O0/P0-R3 continúa BLOCKING/UNKNOWN, P0-00…09 NOT-RUN, P1 no implementado. Siguiente: evidencia independiente P0-R3 y revisión fuente antes de autorizar receta build, no repetir inspección sin delta. TH-01 B RATIFICADA, viabilidad UNKNOWN; M0 INCOMPLETE, authorization NOT_EVALUATED, protected effects STOP, UNKNOWN-STOP. Gates sin promoción.

---

## DELTA LAB — REVISIÓN ADVERSARIAL P0 / CHANGES REQUESTED (2026-12-28)

Base fuente congelada `070e1cee2f71f313b76322bd35ac2bb347916896`, rama laboratorio. Ver expediente §17. P0-R1: AOSP Android16 QPR2 ContextImpl blob `a1cbb22021fcf7d24b737a94534b0cb5899d026f` crea `no_backup` con modo 0771 en su camino de inicialización; FixtureStore 230–245 exige sin bits de grupo/otros → bloqueo de fixture si tal modo. Incompatibilidad estática/resultado POCO no observado. P0-R2: si desaparece evento conservando seed y muere proceso, LAB_SEEDED puede permitir nueva acción; condicional no demostrado como T0, precisada pérdida parcial. Propuesta corregir raíz estricta de laboratorio 0700 bajo padre identificado y capacidad de avance efímera sólo tras seed propio en mismo proceso; no chmod padre/reseed ni rollback. P0-R3 testigo T0 sigue UNKNOWN (ComponentCaller API35 sólo lanzamiento con identidad visible, PackageManager asociación UID, log acceso restringido), no nueva interfaz ni privilegio. Segunda revisión mismo asistente, no auditor independiente; CHANGES REQUESTED antes del build. No se editó código, no build/tests/CI/dispositivo. Siguiente decisión explícita: corrección fuente limitada R1/R2 en lab, sin implementar observador, sin otros cambios. M0 INCOMPLETE, authorization NOT_EVALUATED, protected effects STOP, UNKNOWN-STOP. Gates sin promoción; P0/P1 NOT-RUN.

---

## DELTA LAB — P0 FUENTE PREPARADA, NO COMPILADA/NO EJECUTADA (2026-12-28)

Propietario «Autorizo» fase de preparación fuente aislada tras §15. Rama laboratorio `ncs-m0-th01-b-p0-lab-source-2026-12-28` desde `47c0bee21ab140dc08de4d0588e2c1d59b4d5497`; rama auditoría conserva §15. Ver expediente §16 y `NEXO_NCS/LAB/TH01_B_P0_ANDROID/README.md`. Cinco archivos fuente/documento (A0 Android nativo Java, sin dependencias externas, dos fixtures privados de creación única, observación y confirmación explícita, manifest sin permisos). Revisión estática limitada de superficies/estructura XML, ningún build/test/CI/instalación ni acceso al dispositivo, sin Core/M1/gates/main/keys. No build recipe, signer, APK, UID real ni testigo independiente T0; modo/owner real, compatibilidad y runtime UNKNOWN. P0-00…09 NOT-RUN; P1 no implementado. Siguiente: revisión independiente de fuente y brecha O0 antes de autorizar receta de build. No repetir §§10–16, grafo o captura R1 sin delta. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. No promover gates.

---

## DELTA — DISEÑO DOCUMENTAL LAB-TH-P0/P1 (2026-12-28)

Autorización del propietario «Si lo recomiendas, claro que autorizo» aplicada sólo al diseño documental solicitado tras §14. Base remota `b9e6e20f534030c8bb815bf2739d1a9f9058442f`. Expediente del 28-dic §15: propuesta P0 aislada (identidad/fixture Android distinto de UID Termux, no Core/M1, 10 casos P0-00…09 y testigos); P1 host/paridad independiente (8 candidatos de tests y 24 módulos previos). Conciliación A-01 consultiva: P0 sin IPC ni MED/SUP real no revoca A-01; cualquier mecanismo operativo requiere decisión futura. Distinción clave: estado sin cambio no prueba intento ni negación de lectura; observador independiente de T0 aún no materializado, sin oráculo suficiente => UNKNOWN. Diseño documental terminado para revisión, no tecnología/build seleccionados. Todo NOT-RUN, sin prototipo ni dispositivo tocado. Siguiente: decisión explícita sobre preparar código mínimo P0 en rama de laboratorio nueva y separada (no build/CI, tests, instalación, Core/M1, datos reales, keys, gates ni main). M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. TH-01 B ratificada, viabilidad UNKNOWN; gates históricos sin promoción.

---

## DELTA — FACTIBILIDAD TH-01 B / HOST ANDROID INDEPENDIENTE (2026-12-28)

TH-01 B ratificada y publicada en `e637796afc4d58bad3d30eba72f4dc03cfc1c25d`. Expediente de auditoría del 28-dic §14: se reutilizó investigación de host Android del 13–14 oct y fuentes M1 (NO autoridad), se inventarió por blob el alcance estático de cinco raíces actuales del Core (24 módulos, seis builtins Node; no cierre P09 ni prueba de paridad), y se distinguió código/estado/decisión/publicación protegidos de cliente UID Termux. Javet Node Android sigue candidato de investigación no seleccionado, sin ejecución/instalación; app titular distinta es hipótesis. El aislamiento de archivos sin autoridad sobre decisión y evidencia no resuelve W-N6. H0–H4 son etapas propuestas y NO gates; siguiente autorización recomendada: diseño documental de plan de prueba mínima no operativa, sin modificar código, pruebas/workflows, dispositivo, data, ancla, rutas, gates o main. No repetir §10–13, octubre, captura R1 ni grafo sin cambio de blobs. TH-01 B RATIFICADA / VIABILIDAD UNKNOWN; M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. Gates históricos sin promoción.

---

## DELTA — TH-01 B RATIFICADA POR EL PROPIETARIO (2026-12-28)

El propietario respondió «De acuerdo avanzamos con B» tras las opciones TH-01 del expediente de auditoría §12.7. **TH-01 B DECIDED/RATIFICADA:** objetivo de cierre M0 incluye actor hostil UID Termux (T-TERMUX), evaluar frontera independiente local/offline; ya no basta el claim R1 restringido histórico. No equivale a ratificar T-MED, compromiso OS/root, A-08 B histórica completa, ancla, rollback, tecnología ni implementación. R1/A-08 A históricos conservados; reconciliar A-01 con la frontera nueva. F-TH-01…08 propuestas de evidencia, no gates oficiales. Ver expediente NCS_M0_CLAUDE_ADVERSARIAL_CLOSURE_AUDIT_2026-12-28.md §13. Siguiente: evaluación documental de viabilidad; no repetir §10–12 ni captura R1. M0 INCOMPLETE; autorización NOT_EVALUATED; protected effects STOP; todos los gates conservan estado. Sólo documentos autorizados.

---

## DELTA — FRONTERA DE AMENAZA R1 / UID TERMUX Y DECISIÓN TH-01 (2026-12-28)

Se reconcilió §12 de `NEXO_NCS/BUILD/NCS_M0_CLAUDE_ADVERSARIAL_CLOSURE_AUDIT_2026-12-28.md` contra R1, A-01/A-04/A-06/A-08, D-RB ratificadas, P07 V2.3, P08/P09, G-08 y captura R1 histórica, sin merge ni reejecución. Anclas: rama arquitectura HEAD `3875ca36c8b7cfd8a26db393c2c6297b1f0e3fbc`, rama captura R1 HEAD `1ec3928b47dc4af5535343052239fa6d10c51b88`. Archivo R1 conocido y checkout tenían históricamente propietario Termux; no demuestra capacidad efectiva de todo adversario ni ataque real. A-08 A excluye hostiles mismo UID en R1 histórico; investigar no revoca la ratificación. Diferenciar T-TERMUX del UID de la autoridad T-MED y del compromiso OS/global. Se formularon F-TH-01…08 como obligaciones de evaluación propuestas, sin mecanismo elegido. Documentación primaria Android respalda evaluar frontera local e IPC; no prueba POCO ni selecciona app/llave. **TH-01 PENDING OWNER DECISION**: A conservar claim restringido, B exigir resistencia T-TERMUX (recomendación consultiva), C exigir T-MED más fuerte. No confundir TH-01 B con A-08 B histórica ni inferir ratificación. A-08 A sigue aplicable hasta decisión expresa.

**Sin promoción:** M0 INCOMPLETE; P05 OPEN; B2/O4 y P07-C UNKNOWN/BLOCKING; B3 sin demostración suficiente; P08 RATIFIED/IMPLEMENTATION PENDING; P09/O7 OPEN/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. Sólo documentación autorizada, no implementación, pruebas, CI, dispositivo, main, REC, ancla ni rollback.

---

## DELTA — MATRIZ A–E CHRONICLE, W-N6 Y CI HISTÓRICO (2026-12-28)

Checkpoint de análisis estático incorporado por autorización explícita del propietario, limitada a documentación en la rama `ncs-m0-claude-adversarial-audit-2026-12-28`. Expediente `NEXO_NCS/BUILD/NCS_M0_CLAUDE_ADVERSARIAL_CLOSURE_AUDIT_2026-12-28.md`, §11; base inspeccionada `1f7bc8e41e96632f8639208e189f35bfb933c020`.

- A: defensa cooperativa PREPARED/restart trazada en fuente y tests existentes; no afirmación de verificación adversarial R1. W-N6: replay de settlement estructuralmente válido sin observación fresca de Chronicle, con consecuencia hostil condicionada a capacidad de alterar evidencia. B/D/E delimitados; no demostración de efecto protegido duplicado.
- Identificado adaptador real Chronicle y su cadena PREPARED→dispatch→lineage→settlement→outcome; no repetir §11.3–11.7 mientras blobs no cambien. Distinguir journal canónico sin poda observada del legacy/simulación.
- Tres CI históricos success exact-SHA `00525243e01bf0c82bc8b42b6441caee6faba8ef`: runs 50574467181, 50574467054, 50574467052; no guard P01-G ni npm test completo entre pasos verificados. Árbol posterior difiere en store Continuity y su test; no transferir PASS. Confirmados blobs idénticos del store y probes al experimento B2 del 25-dic; no repetir.
- Siguiente frontera: reconciliar actor hostil mismo UID con el límite R1 históricamente aceptado y decisiones ya ratificadas; exigir evidencia de una frontera de autoridad efectiva antes de seleccionar mecanismos. Claude pendiente de revisión independiente de archivos completos.

**Sin promoción ni ejecución:** M0 INCOMPLETE; P05 OPEN; B2/O4 y P07-C UNKNOWN/BLOCKING; B3 sin demostración suficiente; P08 RATIFIED/IMPLEMENTATION PENDING; P09/O7 OPEN/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. Ningún código, test, workflow, main ni dispositivo modificado.

---

## DELTA — PAQUETE DE FUENTE PARA REVISIÓN CLAUDE B2-N1 / B2-R2 (2026-12-28)

Se preparó un paquete de revisión consultiva, con extractos literales y blobs del snapshot, en:
`NEXO_NCS/RESEARCH/NCS_M0_CLAUDE_B2_N1_SOURCE_REVIEW_PACKET_2026-12-28.md`.

Commit de creación del paquete: `f23f921652a24ba0fee3c6e91e4005565406ea3b`.
El paquete incorpora fuente actual `continuity-store-internal.mjs` blob `440870f546b2ce8e4c497b348945ca3b71253872`, probe pre-delete-swap blob `3352e08e5d7f2e70a2988f6cc33dacbd24b1d325`, probe retry-successor blob `264e695ad7dda5ed4a47ebac9c15fc26e062040d` y extracto de suite blob `83793b4f86db9ec070d6d2669032bed25f80216a`.

**Pregunta prioritaria:** B2-N1 — posible commit por titular A desplazado después de que B adquiera y comitee. Pregunta secundaria: B2-R2 — sustitución entre lectura de owner y primer rm. El paquete pide separar detección posterior de prevención, y no confundir la carrera del retry con pre-delete-swap.

**Estado:** paquete documental preparado; revisión Claude pendiente; no se ejecutó ningún test al prepararlo. No se modificó runtime, test, workflow, store ni dispositivo. No se promueve ningún gate. M0 INCOMPLETE; B2/O4 UNKNOWN/BLOCKING; P07-C UNKNOWN/BLOCKING; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP.

---
## DELTA — AUDITORÍA ADVERSARIAL CLAUDE M0 ARCHIVADA (2026-12-28)

Se archivó el informe adversarial externo recibido el 2026-12-28 en:
`NEXO_NCS/BUILD/NCS_M0_CLAUDE_ADVERSARIAL_CLOSURE_AUDIT_2026-12-28.md`.

Rama documental: `ncs-m0-claude-adversarial-audit-2026-12-28`.
Commit de archivo: `de0e16facfdf091d44bed58f4bf0de3b716451a0`.
Blob del informe verificado: `c276131a21db743cde75f77d88395650cb34093e`.

El informe es consultivo: Claude no inspeccionó GitHub ni ejecutó pruebas. No se promovió ningún gate ni se autorizó implementación. Se registran como principales hallazgos condicionales B2-N1 (titular desplazado que aún podría hacer commit), B3-N1 (ceremonia de primera creación como posible readmisión), y los restantes escenarios B2/B3/P05/P07/P01-G/P09/O7/O8/O9/E2/E3/P08 descritos en el expediente. El documento conserva las discrepancias de clasificación y registra la duplicación editorial del material recibido.

No se modificaron runtime, tests, workflows, stores ni dispositivo. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. La rama documental se mantiene aislada; no se hizo merge.

---

## DELTA MÁS RECIENTE — B2 SEGUNDA CARRERA TOCTOU REPRODUCIDA EN MÓDULO REAL (2026-12-25)

**Estado:** B2/O4 UNKNOWN/BLOCKING; M0 INCOMPLETE. No declarar corrección ni cierre.

En la rama de evidencia ncs-m0-b2-lock-release-race-reproduction-2026-12-22, el propietario ejecutó el probe focalizado `scratch/ncs/b2-lock-release-predelete-swap.test.mjs` sobre HEAD `05b0d4ec7c0d0244fc4ebd125fa8f74622d65e3d`, Codespaces / Node v24.22.2. El test terminó con AssertionError en línea 62: `actual: undefined`, `expected: 'B-successor-token'`. El módulo real leyó/validó el owner de A; el wrapper sustituyó el directorio por el lock de B antes del primer `rm(lockPath)`; A eliminó por nombre de ruta el lock sucesor. **Segunda carrera TOCTOU reproducida contra createNexoContinuityStoreInternal() real con filesystem temporal/inyección de fsModule.** No demuestra alcanzabilidad en R1/Termux ni B3/durabilidad.

Esta carrera es distinta de §19/§19.1 del BUILD: allí el primer rm ambiguo de A precede a la adquisición de B y el segundo rm de A borra al sucesor. La prueba anterior `b2-lock-release-successor-race.test.mjs` y `tests/nexo/continuity-store.test.mjs` pasaron en el checkout previo `aa7c81a1...`; no atribuir esas ejecuciones al SHA `05b0d4ec...`. El pull fue fast-forward `aa7c81a1..05b0d4ec`, añadió solo el probe nuevo. No se ejecutó npm test ni CI; no declarar CI-VERIFIED.

**Artefactos actualizados en esta rama:**
- BUILD `NEXO_NCS/BUILD/NCS_M0_B2_B3_CANDIDATE_SUFFICIENCY_REVIEW_2026-11-28.md`, §19.2, commit documental `aa696ac715deaa43d208cc21b3417df688eb36b9`.
- HANDOFF `NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-12-19_CONTINUITY_CHECKPOINT.md`, §9, commit documental `d76a4c55199c5ad3f0069d4a615caee1ca1e9213`.
- Probe creado en `ec618b6a24ccc14e381e3422e8b6b9defa652b0c`, assertion order ajustado en `05b0d4ec7c0d0244fc4ebd125fa8f74622d65e3d`.

**No repetición / siguiente frontera:** reutilizar BUILD §4–6 y §19–19.2; no repetir harness source-equivalent, probe de retry, suite principal ni probe pre-delete-swap mientras blobs/implementación no cambien. No usar doble token-check + rm. No hay mecanismo seleccionado: dirfd/openat2, flock/fcntl/OFD y estado durable transaccional siguen siendo familias candidatas con límites documentados, no soluciones aprobadas. En conversación se propuso solo investigar flock sobre archivo persistente; el usuario aún no ejecuta `command -v flock; flock --version` en Termux. No instalar paquetes ni tocar R1/dispositivo. Cualquier implementación exige decisión/autorización específica y revisión independiente.

Último estado conocido de worktree antes del pull: `?? package-lock.json`; no se mostró status posterior. No borrar/agregar/modificarlo.

**Gates:** B2/O4 UNKNOWN/BLOCKING; B3/O1/O2/O5 GAP/UNKNOWN; B2+B3 y P07-C UNKNOWN/BLOCKING; P05 OPEN; P09/O7 OPEN/UNKNOWN; M0 INCOMPLETE. `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP.

**Punto de entrada del siguiente chat:** leer STATUS → MASTER/README + directiva → CORE/README → este handoff → BUILD §4–6 y §19–19.2; confirmar HEAD remoto antes de actuar. No crear otro informe para esta misma causa.

---

## DELTA MÁS RECIENTE — B2 RELEASE RETRY PUEDE BORRAR LOCK SUCESOR (2026-12-22)

Se verificó el snapshot `ncs-m0-p01g-contextual-loader-classifier-2026-12-19` / `00525243e01bf0c82bc8b42b6441caee6faba8ef`. En `continuity-store-internal.mjs` blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7`, `release()` comprueba el token antes del primer `rm`, pero el segundo `rm` del catch no revalida. El test existente blob `5c622a3c3bd95ba996b57e7ee7037f43e33f06da` cubre retry sin propietario sucesor real.

Un harness local source-equivalent (Node v22.16.0, filesystem temporal real y `fsModule` inyectado) reprodujo: A elimina su lock y reporta EACCES; B adquiere el mismo nombre con token distinto; el retry de A elimina el lock de B. **REPRODUCIDO en harness source-equivalent; integración contra el módulo real NO EJECUTADA.** No se modificó código/tests ni se ejecutó suite/CI. Detalles, anclas y límites: `NEXO_NCS/BUILD/NCS_M0_B2_B3_CANDIDATE_SUFFICIENCY_REVIEW_2026-11-28.md` §19 y handoff `NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-12-19_CONTINUITY_CHECKPOINT.md` §8.

Rama documental creada desde el snapshot exacto: `ncs-m0-b2-lock-release-race-reproduction-2026-12-22`. Commits documentales: BUILD `f259db7aea04f47a4c4472894a4f1c833bbc9e4e`; HANDOFF `a41c3a9b46c90c454cc32b40f9375d146f2dff20`. STATUS se actualizará en este checkpoint y se verificará el HEAD remoto al terminar.

**Siguiente acción única:** ejecutar `node scratch/ncs/b2-lock-release-successor-race.test.mjs` desde el checkout de esta rama. Probe remoto blob `28db08b32fd8529bb48c492e0140895fb608199d`, commit de creación `d0ab61a5a5f3d4b0613c2709117f3b49e256d9f6`. Usa `createNexoContinuityStoreInternal()` real con A y B como instancias separadas y el oráculo de que el lock sucesor B permanece intacto. Está PREPARADO / NO EJECUTADO. No repetir el harness source-equivalent. No modificar `src/`, workflows, package scripts, Core, stores reales ni dispositivo; no lanzar una batería de tests fuera del alcance autorizado.

Gates sin cambio: **B2/O4 UNKNOWN/BLOCKING; B3/O1/O2/O5 GAP/UNKNOWN; B2+B3 UNKNOWN/BLOCKING; M0 INCOMPLETE**. `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP.

---


## DELTA — RECUPERACIÓN DE ACCESO PARA REVISIÓN QWEN (2026-12-18)

Qwen se detuvo correctamente al no poder acceder al repositorio; no emitió juicio sobre el test. Se recuperó desde GitHub y verificó el blob esperado del test Chronicle: `cef642f262b4456f2a3c39626781ba359c611650`, en HEAD de referencia `063016411fe233f30892577b28fb886a10669efa`. Se preparó un paquete de revisión con extracto literal líneas 595–655, contrato del handoff y verificación de que `loadCurrent()` lee desde archivo:
`NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/COORDINATION/QWEN_CHRONICLE_REVIEW_PACKET_2026-12-18.md`.

La revisión Qwen sigue PENDIENTE. No se ejecutó el test ni se cambió su estado: IMPLEMENTED / NOT TEST-VERIFIED. M0 sigue INCOMPLETE; ningún gate se promueve.

Handoff: `NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-12-18_CHRONICLE_ORACLE_ADJUDICATION.md`.

---

## DELTA — COORDINACIÓN CONTROLADA DE IAs EXTERNAS (2026-12-18)

Plan detallado: `NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/COORDINATION/NCS_M0_EXTERNAL_AI_WORK_ALLOCATION_2026-12-18.md`.

- Qwen: revisión independiente/read-only del oráculo Chronicle corregido; no ejecutar pruebas ni repetir D1/D2.
- DeepSeek: buscar únicamente delta adversarial nuevo para P07-C B2/B3; no repetir la arquitectura ni hallazgos anteriores. Sin SHA/blob nuevo: NO DELTA — NO REOPEN.
- Snow: única ejecución directa del test Chronicle ya asignada; resultado pendiente. No duplicar.
- Gemini: no repetir D2/P03/P04/P05 ya cubiertos.

Estas asignaciones no autorizan implementación ni amplían permisos. IAs externas = evaluadores, no autoridad de proyecto. Ningún gate cambia por asignar trabajo. M0 INCOMPLETE; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP.

Handoff: `NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-12-18_CHRONICLE_ORACLE_ADJUDICATION.md`.

---

## DELTA DE AUTORIZACIÓN — RAW-2 / NO DUPLICAR DOCUMENTOS (2026-12-06)

**Corrección de precedencia (2026-12-07):** esta entrada conserva la autorización documental RAW-2 y sus límites, pero sus frases históricas que clasifican P08 como OPEN/LAYOUT UNSELECTED quedan supersedidas por la ratificación P08 ya registrada en este STATUS y en el handoff canónico. P08 está DECIDED/RATIFIED — IMPLEMENTATION PENDING. El mapping lógico root→Continuity/Chronicle está ratificado; el path físico de producción y la implementación del resolver siguen pendientes. RAW-2 (`NEXO_STATE_PATH` / world-state) es una decisión de contrato separada y no se resuelve por la ratificación P08.

El propietario autoriza preparar la política RAW-2 y el cambio mínimo propuesto **solo bajo condición de no alterar el comportamiento ni afectar stores, datos, workflows o dispositivo**. Esta autorización no se interpreta como permiso para implementar cambios de runtime ni para habilitar persistencia, bootstrap, cleanup, readmission o efectos protegidos.

### Reconciliación con decisiones ya existentes
- No crear un documento nuevo: reutilizar este STATUS/handoff y los expedientes existentes.
- La política general de frontera `persistState()` opción B ya está ratificada en `NEXO_NCS/BUILD/NCS_M0_PERSISTENCE_PATH_POLICY_RATIFICATION_2026-10-26.md`: string nativo o URL `file:`, normalización única a ruta absoluta, rechazo de relativos/tipos/esquemas no admitidos y misma ruta para operaciones auxiliares. No volver a solicitar ni duplicar esa ratificación.
- El paquete LP-1…LP-6 de RAW-1 ya está ratificado en `NEXO_NCS/BUILD/NCS_M0_O7_RAW1_LUMINA_LAUNCH_POLICY_PROPOSAL_2026-12-06.md`; no confundirlo con RAW-2 (`NEXO_STATE_PATH` / world-state).
- P08 está DECIDED/RATIFIED — IMPLEMENTATION PENDING: root canónica y mapping lógico Continuity/Chronicle ratificados; resolver y path físico de producción aún no implementados/aprobados. No reabrir la ratificación ni confundirla con el contrato RAW-2.
- El delta de writer boundary del 2026-11-01 ya advierte que el lock cooperativo no es sandbox, fencing token ni protección TOCTOU contra un writer que manipule el filesystem.

### Decisión del propietario — contrato RAW-2 (2026-12-07)

El propietario delegó expresamente la elección de la política técnica. Se adopta la alternativa conservadora siguiente:

1. **El launcher de producción no aceptará `NEXO_STATE_PATH` como selector ambiental de destino.** El destino de la simulación queda fijo en el archivo `world-state.json` relativo a `scripts/assistants.mjs` (y, para `scripts/simulate.mjs`, el destino predeterminado relativo a ese launcher). La variable de entorno no será una autoridad para redirigir escrituras.
2. **No se cambia el contrato de la API interna `persistState(statePath,...)` ni la normalización opción B ya ratificada.** La capacidad de pasar una ruta explícita permanece disponible a los callers internos autorizados; no convierte al entorno del proceso en autoridad para el CLI.
3. Los tests CLI deberán usar una copia temporal/sandbox del árbol y colocar allí su propio `world-state.json`; no dependerán de `NEXO_STATE_PATH`. Los tests de API pueden seguir inyectando rutas temporales por la interfaz programática existente.
4. El workflow de simulación conserva su destino de repositorio `world-state.json`; esta decisión no cambia sus permisos, concurrencia, publicación ni ramas.
5. No se declara resuelta la identidad física contra symlinks, hardlinks, montajes, alias o TOCTOU. El destino fijo relativo al launcher reduce la superficie de redirección ambiental, pero **no prueba por sí solo** aislamiento físico respecto de stores Nexo. No apuntar a stores reales ni realizar pruebas de alias contra ellos.
6. P08 permanece DECIDED/RATIFIED — IMPLEMENTATION PENDING. Esta decisión no elige ni implementa la root física de Nexo, no habilita memoria Lúmina y no promueve O7/P09 a PASS.

**Estado de autorización:** la delegación resuelve la decisión de política/documentación RAW-2. La autorización previa sigue excluyendo cambios de runtime/tests/workflow y cualquier efecto sobre stores, datos, R1/Termux o dispositivo. Por tanto, esta entrada **no autoriza todavía implementar** el cambio del launcher ni reescribir fixtures. La implementación mínima requiere autorización separada y revisión del impacto de tests; mientras tanto el comportamiento actual sigue siendo configurable y RAW-2/O7 permanecen OPEN.

### Política futura de implementación (sin ejecución)
- Cambiar solo el seam del CLI para ignorar/rechazar la variable `NEXO_STATE_PATH` y usar el destino fijo predeterminado.
- Reescribir exclusivamente las fixtures CLI afectadas para crear el archivo de estado dentro del sandbox copiado. Mantener intactas las pruebas de `persistState` que prueban inyección programática.
- No modificar `persistState()`, sus locks/temporales, el workflow, package scripts, stores reales ni R1/Termux.
- Añadir pruebas que demuestren que el launcher no puede ser redirigido por la variable y que opera solo sobre el fixture del sandbox. Revisión independiente de tests y CI exact-SHA serán obligatorios.

### No repetición y límites
No repetir la política opción B, el inventario de callers, la matriz P08 ni el inventario Termux ya existentes. No crear archivos nuevos ni duplicar propuestas. Esta nota no cambia código/tests/workflows ni CI y no convierte la autorización documental en D1 implementation authorization.

Gates: RAW-2 UNKNOWN/OPEN; O7 UNKNOWN/OPEN; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05 OPEN; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.

---

## PRECEDENCIA — O7/P09: RAW-2 SIGUE SIENDO UNA CAPACIDAD DE ESCRITURA CONFIGURABLE (2026-12-06)

Reconciliación estática del HEAD anterior `5e8ac4cf8bb87221868fe2621d1e24831da3b25b`, sin repetir el inventario P09/Termux de `d8b5ca8`:

- `scripts/assistants.mjs` blob `258d5cdefabf62a4f83ad49bf5a9e228acd0cc2a`, líneas 20–22 y 82: el guard nuevo rechaza `NEXO_LUMINA_MEMORY_PATH`, pero sigue aceptando `NEXO_STATE_PATH` para resolver el destino de world-state y luego llamar `persistState(STATE_PATH,...)`.
- `scripts/simulate.mjs` blob `ec322cdff76392d7c99a4f45bf35f76a8b91b667`, líneas 215–217 y su helper `acquireStateLock`: `persistState(statePath,...)` acepta un path del caller; usa lock hermano, token/PID/edad y, si clasifica stale, elimina el lock por nombre antes de continuar. La publicación usa temporal y `rename` al path suministrado.
- `tests/assistant-cli-decoupling.test.mjs` blob `d3af7ed9cbbd6e6f9c3c15b47adfde88d5aaae23`, líneas 44–49 y 71–121: configura deliberadamente `NEXO_STATE_PATH` a un archivo sandbox y comprueba la persistencia normal de world-state. La prueba de guard cubre `NEXO_LUMINA_MEMORY_PATH`, no la colisión de `NEXO_STATE_PATH` con Continuity.
- `package.json` blob `3e3c5c2b950ef6539a6de2e94268c38190ba5a8d` conserva los entrypoints `assistants`, `simulate` y `nexo:continuity:bootstrap`.

**Clasificación:** RAW-1 memoria Lúmina queda bloqueado por el guard del launcher y CI exact-SHA #4641 para el código/tests de ese SHA. RAW-2 continúa como capacidad estática configurable; alias activo al store Continuity NO OBSERVADO/UNKNOWN. Esto mantiene O7 UNKNOWN/OPEN y P09 OPEN/UNKNOWN; no es prueba de que el alias esté activo en R1.

**Límite de no repetición:** no repetir el inventario de escritores, el censo de Termux ni las pruebas de memoria RAW-1. No inferir que el PASS de #4641 cubre la colisión RAW-2: la prueba actual usa un path sandbox legítimo y no prueba exclusión del path protegido.

**Siguiente decisión necesaria:** antes de modificar RAW-2, el propietario debe ratificar el contrato de path de world-state (por ejemplo, si se prohíbe el override de launcher, se conserva solo una raíz Lúmina fija o se admite una allowlist explícita). No hay raíz física canónica P08 implementada ni autorización específica para cambiar ese contrato. No cambiar aún `NEXO_STATE_PATH`, `persistState`, pruebas ni workflow; no tocar R1/Termux ni stores reales. Tras la decisión, corregir solo el seam autorizado y probar en sandbox.

Gates: O7 UNKNOWN/OPEN; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05 OPEN; P08 decided/implementation pending; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.

---

## PRECEDENCIA — P07-C B2/B3: RECONCILIACIÓN DEL CÓDIGO Y TESTS DEL HEAD (2026-12-06)

Esta reconciliación actualiza la evidencia del snapshot histórico `d8b5ca8` al HEAD de trabajo `7113e4075e0df92a94d48e2df9bd76e7f675a638`. Los seis blobs indicados abajo fueron comprobados idénticos entre ese HEAD y el SHA CI exacto `ac01c1f31ac663a8f35b4cffbd6bf0f4afeba056`; no se repite CI ni la suite.

### Evidencia actual, reutilizable
- `src/nexo/core/continuity-store-internal.mjs` blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7`: `acquireLock` guarda PID/token/createdAt; la liberación lee token y ejecuta `rm(lockPath, { recursive: true, force: true })`. `lockReleaseFailures` es un `Set` en memoria del proceso. La rama stale usa edad + `processIsAlive(pid)` y detiene con `LOCK_STALE_RECOVERY_REQUIRED`; no recupera automáticamente.
- `src/nexo/core/continuity-store.mjs` blob `4a32531175ca42ea2bc34513d7be0fce640abd8c`; `continuity-service.mjs` blob `8dbb81a21139bff03b8887ae9686d19b690deb04`; `chronicle-append.mjs` blob `898c5af1e93734666e2924a675503739ed17e9bf`.
- `tests/nexo/continuity-store.test.mjs` blob `5c622a3c3bd95ba996b57e7ee7037f43e33f06da`: cubre owner malformado/oversized, stale lock fail-closed, espera interproceso, cleanup retry y resultado de persistencia separado de release. El caso interproceso permite reanudar al contender tras retirada explícita del lock; no es crash del dueño ni prueba de BLOCKED durable. No se encontró en este test un caso de sustitución adversarial entre lectura de token y `rm`.
- `tests/nexo/repair-settlement-crash-cuts.test.mjs` blob `475ae54ec814250261c82966ec9cc98b246b547b` prueba cortes de settlement del efecto/negocio; no sustituye una prueba de crash del dueño del lock y descubrimiento durable por proceso independiente.
- CI #4641, run `47736651085`, SUCCESS sobre SHA exacto `ac01c1f31ac663a8f35b4cffbd6bf0f4afeba056`. Los seis blobs anteriores son idénticos en ese SHA y en el HEAD actual. Este PASS no demuestra B2/B3.

### Dictamen conservador
- **B2/O4: UNKNOWN/BLOCKING.** El token leído no demuestra que el objeto alcanzado por el `rm` posterior sea el objeto atribuido por APP-OWNER. No se ha demostrado seam interno real, syscall/objeto afectado ni oráculo R-OBJ/R-NAME/centinelas para sustitución entre check y operación destructiva.
- **B3/O1/O2/O5: GAP / UNKNOWN.** El `Set` process-local no sobrevive al proceso; PID/edad no pueden ser el predicado autoritativo de descubrimiento; no hay evidencia de crash real del dueño, reaping confirmado, persistencia sincronizada y lectura independiente de un estado BLOCKED. La existencia del lock directory/owner.json y pruebas de espera no equivalen a esa demostración.
- Las pruebas existentes no se descartan ni se repiten: se conservan como evidencia parcial de fail-closed/coordination. No hay mecanismo seleccionado. No inferir SQLite, flock/fcntl/OFD, dirfd/openat2, marker, journal ni otra primitiva.
- No se modificó runtime, tests, workflow, PR #110, Termux/R1 ni stores reales. No se ejecutaron syscalls, cleanup ni readmission.

### No repetir / siguiente frontera
No repetir el barrido del snapshot `d8b5ca8`, la matriz O1–O9, la comparación de familias, las pruebas de owner malformed/stale/contender/retry ni CI #4641 mientras los blobs permanezcan idénticos. No implementar B2/B3 hasta que exista mecanismo elegido y autorización explícita aplicable a P07 V2.3. Continuar con la siguiente brecha independiente O7/P09/RAW-2 usando solo deltas verificables respecto del inventario ya preservado.

Gates sin cambio: P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.

---

## PRECEDENCIA ACTUAL — RAW-1 / O7 CI EXACT-SHA #4641 (2026-12-06)

Esta nota supersede cualquier frase histórica más abajo que indique que el CI final de modo C sigue pendiente o que los tests finales no están CI-verified. GitHub Actions run #4641 ([47736651085](https://github.com/snowdenxrp/aldea-ia/actions/runs/47736651085)) terminó SUCCESS sobre el SHA exacto `ac01c1f31ac663a8f35b4cffbd6bf0f4afeba056`, en la rama `ncs-m0-p01g-template-interpolation-fix-2026-12-05`. El job `tests`, `npm test`, el guard P01-G independiente y la regresión de limpieza temporal terminaron SUCCESS. El árbol de código/tests probado contiene el blob corregido `d3af7ed9cbbd6e6f9c3c15b47adfde88d5aaae23`; los commits posteriores al fix y anteriores al SHA probado solo cambiaron documentación.

**Alcance:** CI exact-SHA PASS para ese árbol aislado y esas verificaciones. No cierra O7 completo, P07-C/B2/B3, P05, P09 ni M0. No autoriza despliegue en `main`, PR #110, R1/Termux, stores reales ni efectos protegidos. Gates conservadores permanecen vigentes.

---

## DELTA — IMPLEMENTACIÓN MODO C AUTORIZADA Y PARCIALMENTE COMMITED (2026-12-06)

**Autorización:** el propietario autorizó explícitamente la implementación mínima, condicionada a no afectar el cierre de M0. Alcance: guard del launcher, pruebas asociadas y verificación de que el workflow Lúmina no invoque/publique memoria. No autoriza despliegue en `main`, PR #110, R1/Termux, stores reales, ni efectos protegidos.

### Cambios actuales en la rama aislada
- `scripts/assistants.mjs`: blob `258d5cdefabf62a4f83ad49bf5a9e228acd0cc2a`; commit final del archivo `2ad7d719441ba903eaa1b7b61cdc74f616cd0eaf`. Rechaza `NEXO_LUMINA_MEMORY_PATH` incluso vacío antes de filesystem I/O; elimina resolución, lectura y escritura del archivo de memoria Lúmina; el aprendizaje queda efímero y la salida declara `persistence: disabled`.
- `tests/assistant-cli-decoupling.test.mjs`: blob `7c08b5e82e0c2acabe444b3301b5f53fa182ff9d`; commit `9de1d1199ff4c82b32fecdf577f56cc52c3b12b1`. Cubre invocación directa y npm, memoria existente válida/malformada/ausente, override no vacío/vacío, ausencia de Continuity y guard del workflow.
- `tests/assistant-squad-audit.test.mjs`: blob `f427224d80023f65063767ba5afed419cb21f406`; commit `9f99e8584d59932503083ffcca52ea4b3eecee42`. Sustituye aserciones obsoletas de lectura persistente por el contrato C.
- Workflow Lúmina: blob existente `dde40bd6f0be1426d8402a5d3744c3ba26a21887`; ya no invoca `npm run assistants` ni stagea/publica `.lumina-assistant-memory.json`; el test ahora protege esta condición. No requirió cambio adicional.
- Workflow determinista NCS quedó sin cambio neto (blob restaurado `16c855ad89850a37a1131156f8bddddb86bbedb8)); no se amplió su allowlist de ramas.

### CI y corrección
- Run #4637, ID `47734997293`, ejecutado sobre SHA `907b15bce5ddf0d1448f09679a7aae9aab7189a5`, falló en `npm test` porque `tests/assistant-squad-audit.test.mjs` aún esperaba la antigua lectura de `MEMORY_PATH`. Ese contrato obsoleto fue corregido en commit `9f99e858...`.
- La comprobación de Actions no devuelve todavía un run para el HEAD corregido. El intento de añadir temporalmente esta rama al trigger del workflow NCS no produjo run y fue revertido para no ampliar el alcance de CI sin efecto.
- Por tanto: **tests finales NO CI-VERIFIED**; no declarar PASS. No se obtuvo ejecución local: el clone de GitHub falló por DNS en el entorno de trabajo.

### No impacto en M0
- Diff desde `40abc93d57d672afaabffeb398b37ed4a8e7b899`: 74 ahead / 0 behind.
- Los únicos cambios de runtime/tests de esta fase son `scripts/assistants.mjs`, `tests/assistant-cli-decoupling.test.mjs` y `tests/assistant-squad-audit.test.mjs`. Sin cambios en `src/`, `tests/nexo/`, guard P01-G, P07-C, P05 ni package scripts.
- No se tocó `main`, PR #110, R1/Termux ni stores reales.
- HEAD de trabajo después de la reversión del trigger temporal: `6e3ce9ef18b8e23751a2e100f856c6979b64db66`. Rama aislada, no desplegada.

**Estado:** implementación de modo C parcial, revisión/CI exact-SHA pendiente. O7 permanece UNKNOWN/OPEN; RAW-1 enforcement NOT DEMONSTRATED hasta validar tests y CI exact-SHA. NCS M0 INCOMPLETE; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; P08 OPEN/LAYOUT UNSELECTED; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP.

### Siguiente acción
Obtener CI exact-SHA mediante un mecanismo autorizado sin tocar `main` ni alterar el alcance de CI protegido. Si el entorno actual no permite dispararlo, conservar explícitamente el bloqueo y no declarar PASS. Revisar cualquier fallo nuevo y corregir solo la causa demostrada; no repetir pruebas históricas P01-G ni auditorías no afectadas.

---

## DELTA — PLAN MÍNIMO RAW-1 LP-1…LP-6 PREPARADO (2026-12-06)

- Política LP-1…LP-6 RATIFICADA por el propietario. Ratificación y límites registrados en propuesta, decisión de propietario, STATUS y handoff; read-back remoto verificado.
- Plan: `NEXO_NCS/BUILD/NCS_M0_O7_RAW1_LP1_LP6_MINIMAL_IMPLEMENTATION_AND_VERIFICATION_PLAN_2026-12-06.md`; commit `a005b0428f58d314ef7d99156dc292013ee2f5a3`; blob `f47df76525a8d33e2875a49dd7eda6a27a0480ce`. Define guard fail-closed, fixtures sin override productivo, pruebas, workflow sin persistencia y CI exact-SHA.
- Plan documental únicamente. No se modificó runtime/tests/package/workflow; no se ejecutaron pruebas, CI, R1/Termux, filesystem operativo ni I/O de stores.
- LP-T5 sigue BLOCKED hasta anclaje físico aprobado; no es necesario para mantener C. Actions no persiste memoria entre runs; R1/Termux y desarrollo local siguen sin persistencia.
- No hay autorización de implementación. Requiere autorización explícita acotada a scripts/assistants.mjs, tests asociados y workflow aislado; main/PR #110, R1, stores reales, permisos protegidos y efectos protegidos permanecen excluidos.
- Gates: O7 UNKNOWN/OPEN; RAW-1 enforcement NOT DEMONSTRATED; P08 OPEN/LAYOUT UNSELECTED; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05 OPEN; NCS M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP.

## DELTA DE ESTADO — LP-1…LP-6 RATIFICADAS (2026-12-06)

El propietario ratificó LP-1…LP-6 como política normativa para RAW-1. La persistencia Lúmina permanece deshabilitada y fail-closed (opción C); la raíz dedicada (opción A) es objetivo permanente, sin path físico seleccionado. Actions conserva no persistencia entre ejecuciones; R1/Termux y desarrollo local no persisten hasta anclaje aprobado. La ratificación no autoriza implementación, cambios runtime/tests/package/workflow, operaciones R1 ni I/O de stores. Próximo paso: plan mínimo de implementación y pruebas LP-T1…LP-T10, solo documental, para autorización separada. O7 UNKNOWN/OPEN; P08 OPEN/LAYOUT UNSELECTED; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05 OPEN; NCS M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP.


## DELTA DE CORRECCIÓN — P01-G CI, REVISIÓN Y O7 RECONCILIADOS (2026-12-06)

### Corrección de continuidad — supersede entradas superiores obsoletas

Esta entrada prevalece sobre los párrafos iniciales anteriores que todavía pedían la segunda revisión de Claude o dejaban pendiente el CI determinista P01-G. No se repiten pruebas, revisión ni comparación de blobs.

**P01-G — evidencia ya disponible**
- Claude emitió **APPROVE**, limitado a la especificidad de las aserciones E1–E8, sobre el commit de código/tests `40abc93d57d672afaabffeb398b37ed4a8e7b899`, blob del guard `aca865e7fdc13f2375fb46cc1c9db775e7e22dca`. La aprobación no se extiende a otros hallazgos.
- GitHub Actions run [47587724371](https://github.com/snowdenxrp/aldea-ia/actions/runs/47587724371), #4636, `workflow_dispatch`, terminó `completed / success` sobre el SHA exacto `58c8683df8d28b72164e1826195ef16a23cb49d2`. El job ejecutó `npm test`, el guard P01-G independiente y `temporary-cleanup-bounds`; los tres pasos terminaron SUCCESS.
- La comparación ya registrada de `40abc93...` a `58c8683...` fue 11 ahead / 0 behind, con cuatro archivos documentales únicamente y sin cambios de código/tests/workflow. Por ello el run valida el mismo árbol de código/tests aprobado, no un SHA documental posterior.
- En el HEAD documental consultado `584e480ece35e48f607f3aa2b9cb4fb18336432c`, el blob del guard sigue siendo exactamente `aca865e7fdc13f2375fb46cc1c9db775e7e22dca`. El compare desde `40abc93...` no muestra cambios posteriores en archivos de código/tests; el cambio de workflow observado es el de simulación Lúmina, no el workflow determinista NCS.
- **No repetir** E1–E8 review, guard enfocado, `npm test`, cleanup regression, run #47587724371 ni la comparación de ancestry, salvo nuevo SHA de código/tests o contradicción concreta.
- **Adjudicación conservadora:** la validación determinista P01-G está PASS en el alcance ejecutado y el follow-up review E1–E8 está APPROVED. No declarar automáticamente P01-G CLOSED ni M0 CLOSED: reconciliar la evidencia contra los criterios canónicos restantes; no ampliar el universo demostrado de loaders/callers.

**O7 / RAW-1 — decisión del propietario ya registrada**
- El propietario ratificó C como protección provisional (persistencia Lúmina deshabilitada, fail-closed, sin fallback ni escrituras) y A como arquitectura permanente (raíz dedicada, propiedad exclusiva Lúmina, separada del perímetro Nexo); B no se adopta.
- El propietario confirmó los tres entornos dentro del alcance de política: R1/Termux, GitHub Actions y desarrollo local. La postura C aplica en los tres. GitHub Actions conserva la decisión específica de no persistir entre ejecuciones, por lo que el contrato actual no requiere una raíz durable allí. Un anclaje físico solo es requisito para R1/Termux y desarrollo local si se pretende habilitar persistencia futura; no inferir rutas.
- No se ha elegido un path físico ni se han ratificado LP-1…LP-6 por inferencia. P08 sigue OPEN / LAYOUT UNSELECTED; LP-2 BLOCKED. No ejecutar R1, stores, runtime, workflow ni cambios de código sin la autorización aplicable.
- La automatización de `main` aún conserva la superficie de persistencia histórica descrita en el informe O7. La corrección aislada no está desplegada en `main`; la divergencia impide usarla como base de integración segura.

### Siguiente acción única
Adjudicar LP-1…LP-6 usando la matriz y propuesta existentes. Mantener GitHub Actions sin persistencia entre ejecuciones; no seleccionar una raíz durable para ese contrato. Solicitar anclaje físico solo para R1/Termux y desarrollo local si el propietario desea habilitar persistencia futura; hasta entonces mantener C. No pedir rutas innecesarias para conservar la no-persistencia. No repetir el inventario RAW-1/P09, la captura R1 anterior, la revisión P01-G ni el análisis de writers/locks ya registrado. Cualquier implementación u observación R1 requiere autorización específica.

### Gates y límites
NCS M0 **INCOMPLETE**; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 OPEN/LAYOUT UNSELECTED; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP. M0-only.


## DELTA — P01-G SECOND REVIEW ADJUDICATED; E1–E8 ASSERTIONS STRENGTHENED (2026-12-05)

- Independent reviewer Claude returned **REQUEST CHANGES** on exact code/test SHA `d347443639cfb62a257c437dbe01944ce343b822` (base `1322a8e8a4a0ff4964c11f242c0f8a9b4f75d94c`). Review found E1–E8 used `assert.throws(fn, undefined)`, which accepts any exception and does not lock the expected lexical failure.
- Claude independently executed the focused guard on both base and target exports (Node v22.23.5): both exited 0. It separately probed E1–E8, R–U, H-3 and H-4, and used two scratchpad scanner mutants to test R–U sensitivity. It did **not** execute full `npm test` or CI.
- Confirmed reported E1–E8 messages: E1 template literal; E2 template interpolation; E3 JavaScript string literal; E4 block comment; E5 regex literal; E6 template interpolation; E7 template literal; E8 template interpolation.
- Minimal code/test correction committed on this isolated branch: `40abc93d57d672afaabffeb398b37ed4a8e7b899`; test blob `aca865e7fdc13f2375fb46cc1c9db775e7e22dca`. Each E1–E8 assertion now matches its expected lexical error message. No runtime, workflow, dependency, or production caller changed.
- GitHub read-back verified the branch file has the new blob and exact assertion block. This is a remote content/commit verification, **not** test execution.
- R–U, H-2, H-3, H-4 and regression conclusions from Claude are retained. H-3 remains pre-existing and unchanged; H-4 remains fail-closed by propagated RangeError at the observed depth. Do not reopen these items without new contradictory evidence.
- **Current disposition:** P01-G OPEN; second review applies to old SHA `d3474436...`, not the new SHA. Request a narrow follow-up review of `40abc93...` covering the E1–E8 expected-error assertions and confirming no collateral diff. Then execute the focused guard and required broader suite on the corrected exact SHA, followed by applicable exact-SHA CI. Do not claim tests/CI passed until actually observed.
- NCS M0 remains INCOMPLETE. P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 active; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 implementation pending; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP. M0-only; no M1, STEP 7, YubiKey, commissioning, or protected effects.

## DELTA — P01-G EXACT-SHA ADJACENT CI SIGNALS RECORDED (2026-12-05)

- Código/tests bajo revisión: commit `1322a8e8a4a0ff4964c11f242c0f8a9b4f75d94c`, blob `39eb72bf60ce042d77bc420fe5a1918a7a449aac`.
- GitHub devolvió tres workflow runs asociados al push del SHA exacto, todos `completed / success`:
  - `47578659939` STEP 4 semantic validation: `final-semantic-validator.test.mjs`.
  - `47578659914` STEP 5 outcome classification: outcome-classifier, restart-reconstruction y protected-transition.
  - `47578659877` bounded mission admission and restart continuity: orchestrator/runtime/effect-adapter/restart, continuity-contract/store/migration y chronicle tests.
- **Límite:** ninguno de esos tres workflows ejecuta `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs` ni `npm test` completo. Son señales de regresión adyacentes, no aceptación del fix.
- El test enfocado y la suite completa siguen pendientes. No hay PASS de P01-G.
- El documento de revisión independiente fue actualizado para reflejar correctamente estos runs. Claude sigue pendiente de revisar y aprobar el diff exacto; el propietario ya autorizó expresamente su designación.
- Próximo paso: completar revisión independiente exact-SHA; atender observaciones si existen; después ejecutar el guard enfocado y la suite correspondiente, y obtener CI exact-SHA. No repetir pruebas ya ejecutadas por los tres workflows anteriores.

---

## DELTA — P01-G TEMPLATE INTERPOLATION FIX PREPARED; INDEPENDENT REVIEW PENDING (2026-12-05)

### Isolated branch and exact code checkpoint
- Nueva rama aislada: `ncs-m0-p01g-template-interpolation-fix-2026-12-05`, creada desde `b7f6dba6cb3272c4ae4a9151e731653728901fd8`; no se tocó `main` ni la rama de trabajo anterior.
- Commit exacto de código/tests: `1322a8e8a4a0ff4964c11f242c0f8a9b4f75d94c`.
- Archivo único modificado: `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`.
- Blob del archivo en el commit de código: `39eb72bf60ce042d77bc420fe5a1918a7a449aac`.
- El commit de código reemplaza el tratamiento opaco del template literal por un escaneo recursivo de expresiones `${...}`; el texto raw permanece opaco; cada interpolación lleva profundidad de llaves y contexto léxico propios.
- Se agregaron regresiones para import literal, import/require calculados, template anidado, texto raw no ejecutable, llaves en objeto/string, comentario y regex.
- El compare GitHub desde la base confirma únicamente el archivo guard/test como cambio de código en este checkpoint. No se tocaron runtime, workflows ni dependencias.

### Revisión y verificación pendientes
- El propietario designó expresamente a Claude como revisor/aprobador independiente bajo V2.1.
- Solicitud exact-SHA guardada en `NEXO_NCS/BUILD/NCS_M0_P01G_TEMPLATE_INTERPOLATION_INDEPENDENT_REVIEW_REQUEST_2026-12-05.md`, commit documental `f040276f03d6f3c6f5a751379c2f1c75a3d8ad11`.
- Claude aún no ha revisado este nuevo diff; no hay aprobación independiente registrada.
- No se ejecutó el test local ni la suite, y no se inició CI para el nuevo SHA. El entorno local disponible no pudo resolver `github.com`; no atribuirle una prueba ejecutada.
- El CI histórico `47481071757` sigue ligado a `d59e2b14f5870470da7dc72d9b5a42a75ad7f263` y no es evidencia para esta corrección.
- No declarar PASS, cierre de P01-G ni cierre de M0. Tras aprobación independiente: ejecutar test enfocado y pruebas circundantes; luego CI exact-SHA del árbol corregido.

### No repetición y límites
- No repetir la adjudicación del defecto original, F1–F3, regex fixtures, R-TEST-10/11, grep de callers ni inventarios previos.
- No mezclar este fix con la brecha de bootstrap API/P09; no seleccionar ni implementar diseños para esa brecha por inferencia.
- M0 únicamente; no M1, STEP 7, dispositivo/Termux/POCO, YubiKey, commissioning ni protected effects.
- Mantener `authorization: NOT_EVALUATED`, UNKNOWN-STOP y gates globales: P01-G OPEN; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; E2/E3 PARTIAL; NCS M0 INCOMPLETE.

---

## DELTA — CONTINUIDAD POST-ADJUDICACIÓN Y PREPARACIÓN DE CORRECCIÓN P01-G (2026-12-05)

### Estado remoto y no repetición
- Rama inspeccionada: `ncs-m0-p01g-f1-f3-correction-2026-11-30`.
- HEAD remoto verificado directamente: `134c701b0c20dad6e03684347172111fc7e5490b`.
- El guard permanece sin cambios: `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`, blob `a5e5d2e6ec1ed17d6b561471ca68a3075c9f0265`, código/tests SHA `890195980ceac813b4ae7cccd07136589f842250`.
- GitHub compare de `89019598...` a `134c701...`: 26 commits ahead, cero behind; los cambios enumerados son exclusivamente documentos BUILD/STATUS, sin cambios del guard, runtime, tests adicionales ni workflows. Por tanto, la adjudicación de template interpolation sigue referida al mismo blob exacto.
- PR #111 fue consultado de nuevo: OPEN, DRAFT, NOT MERGED. El protocolo se aplica como disciplina, no se afirma integración canónica.
- Se releyeron STATUS, NCS README, MASTER README, directiva estratégica, CORE README, protocolo, handoff y solicitud adversarial. La autorización V2.1 ratificada en el registro `7d89f37f14f81c9eb25e051515a91d3e931cd13d` permite trabajo técnico M0 acotado (código/tests/workflows/CI) y exige revisión/aprobación independiente de modificaciones de tests; no autoriza M1, STEP 7, dispositivo, commissioning ni efectos protegidos.

### Trabajo conocido — NO REPETIR
- F1–F3, regex-tokenizer y reparación de fixtures: no repetir.
- R-TEST-10/R-TEST-11 y su revisión: no repetir.
- Template interpolation: hallazgo y revisión de Claude ya adjudicados CONFIRMADO sobre SHA `89019598...`, blob `a5e5d2e6...`; no repetir tokenizer diagnosis, A–K, grep de callers ni análisis del mismo blob.
- CI run `47481071757` permanece ligado a `d59e2b14...`; no transferirlo al SHA `89019598...` ni a un futuro SHA de corrección.
- No hay modificación de código/tests en este checkpoint ni se ejecutaron tests/CI.

### Siguiente acción técnica única
Preparar una corrección delimitada en una rama aislada, sin tocar el worktree local desconocido ni mover la rama existente: tokenizar el código ejecutable dentro de `${...}`, preservar el texto literal del template, cubrir templates/llaves/strings/comentarios/regex anidados y mantener fail-closed para loaders calculados. Después ejecutar pruebas enfocadas y circundantes en un entorno de trabajo reproducible; solicitar revisión independiente expresa del diff de tests conforme a V2.1; solo entonces considerar CI exact-SHA y aceptación. No modificar la rama principal/local del propietario ni afirmar PASS antes de esa evidencia.

### Gates conservadores
P01-G OPEN; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.

## DELTA — ADJUDICACIÓN DE REVISIÓN ADVERSARIAL P01-G: TEMPLATE INTERPOLATION (2026-12-05)

La revisión externa read-only de Claude fue recibida y contrastada contra el archivo exacto de código/tests:
- Target: `890195980ceac813b4ae7cccd07136589f842250`.
- Archivo: `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`.
- Blob: `a5e5d2e6ec1ed17d6b561471ca68a3075c9f0265`.
- HEAD remoto al iniciar la adjudicación, leído directamente en GitHub: `7a9c26f9e0e4796e2c937e554bb95c4900335d64`; su padre es `53c41988e256edcf4ed7fb921629ed0675f21c17`. Tras preservar esta adjudicación en tres documentos, el HEAD remoto final quedó verificado en `05cc17e77f518338c74b54725fb48b1eeaef5e3d`. Ambos son checkpoints documentales; ninguno debe confundirse con el SHA de código `89019598`.
- CI run `47481071757` corresponde a `d59e2b14f5870470da7dc72d9b5a42a75ad7f263`; no es CI ejecutado sobre el SHA `89019598`. No se repitió CI.

**Adjudicación:** CONFIRMADO. En el SHA exacto, `tokenize()` consume cada template literal completo como token opaco (`template`), sin tokenizar las sustituciones `${...}`; `specifiers()` y `hasComputedLoader()` recorren ese flujo y no ven los loaders interiores. Los ejemplos ``${import("./module.mjs")}``, ``${import(target)}`` y ``${require(target)}`` muestran omisión de aristas/detección. El archivo fue leído directamente desde GitHub en el SHA solicitado y confirma la rama opaca en líneas 163–173 y el consumo de tokens en 207–254.

**Alcance probatorio:** defecto del scanner confirmado; falsos negativos de imports/loaders en interpolaciones reproducidos por Claude mediante funciones aisladas; bypass arquitectónico potencial; ningún caller productivo afectado fue encontrado en la búsqueda reportada. No se demuestra bypass productivo activo. El caso con backtick dentro de interpolación que lanza excepción debe tratarse como fallo conservador/falso positivo del prototipo aislado, no como bypass silencioso. La suite completa no fue ejecutada por Claude.

**Disposición:** P01-G permanece OPEN. No repetir F1–F3, regex-tokenizer, R-TEST-10/11, fixture repair, análisis de interpolaciones, ni el grep de callers productivos salvo nuevo SHA o evidencia contradictoria. No tocar código ni ejecutar CI en esta adjudicación.

**Criterios mínimos para una corrección delimitada futura (no implementada aquí):**
1. Tokenizar expresiones `${...}` como código JavaScript, con profundidad de llaves y soporte de templates anidados, strings, comentarios, regex y escapes; no analizar el texto literal fuera de sustituciones.
2. Extraer loaders literales dentro de interpolaciones y activar fail-closed para loaders calculados (`import(x)`, `require(x)`, y otras formas que el guard ya declare).
3. Conservar comportamiento de texto literal de template: `import("./text-only.mjs")` dentro del texto no genera arista ni detección.
4. Casos de llaves `}` dentro de strings/comentarios/objetos y backticks anidados no deben truncar la sustitución ni lanzar error para JavaScript válido.
5. Añadir fixtures de regresión para A–K y los casos de aceptación enumerados en la revisión; probar falsos positivos/negativos y mantener F1–F3/regex.
6. Ejecutar únicamente el test enfocado y pruebas circundantes pertinentes; después obtener CI exact-SHA para el nuevo commit de código/tests. No transferir el run `47481071757` a un SHA futuro.

**Restricciones conservadas:** no M1, STEP 7, YubiKey, commissioning, protected effects ni operaciones de dispositivo. `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP. P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; E2/E3 PARTIAL; NCS M0 INCOMPLETE.

## DELTA PRIORITARIA — P01-G: BRECHA DE TEMPLATE INTERPOLATION Y REVISIÓN INDEPENDIENTE PENDIENTE (2026-12-05)

La rama `ncs-m0-p01g-f1-f3-correction-2026-11-30` tiene HEAD remoto `7a9c26f9e0e4796e2c937e554bb95c4900335d64` (verificado directamente en GitHub; commit documental cuyo padre es `53c41988e256edcf4ed7fb921629ed0675f21c17`). El guard de código/tests sigue en el blob `a5e5d2e6ec1ed17d6b561471ca68a3075c9f0265` del commit `890195980ceac813b4ae7cccd07136589f842250`; los commits hasta el HEAD actual son documentales. CI run `47481071757` SUCCESS corresponde exactamente a `d59e2b14...`, con el mismo árbol de código/tests, no al SHA `89019598...`.

Revisión estática preliminar: `tokenize()` trata template literals completos como tokens opacos (líneas 163–173) y no inspecciona `${...}`. Así, `import("./module.mjs")` dentro de una sustitución puede omitirse del grafo y `import(target)` no entrar en `computed`. Es brecha potencial del guard, no caller productivo ni bypass activo demostrado. Se registró §7 en el documento existente de gaps R-TEST-10/11 y se preparó una solicitud de revisión adversarial exact-SHA en `BUILD/NCS_M0_P01G_EXACT_SHA_ADVERSARIAL_REVIEW_REQUEST_2026-12-05.md`.

**No repetir:** F1–F3, regex-tokenizer, fixture repair, R-TEST-10/11, reconciliación de blobs y CI exact-SHA ya completados. La solicitud previa dirigida a SHA `412a062...` no satisface la revisión del código corregido. La revisión independiente del SHA actual sigue PENDIENTE. El checkpoint de la rama limita la corrección a F1–F3; no se amplía el código sin delimitación expresa del propietario.

Estado: P01-G OPEN; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE. No se ejecutaron código/tests/CI/runtime/dispositivo ni efectos.

---

## DELTA — P01-G DETERMINISTIC CI VERIFIED ON CURRENT BRANCH HEAD (2026-12-05)

GitHub Actions run [47481071757](https://github.com/snowdenxrp/aldea-ia/actions/runs/47481071757):
- Workflow: `Nexo — deterministic persistence tests`; event: `workflow_dispatch`; run #4635.
- Branch: `ncs-m0-p01g-f1-f3-correction-2026-11-30`.
- Exact `head_sha` reported by GitHub: `d59e2b14f5870470da7dc72d9b5a42a75ad7f263`.
- Current remote branch HEAD was independently read from GitHub and equals that same SHA.
- Run status/conclusion: `completed / success`.
- Job `tests`: `completed / success`.
- Steps all completed successfully: Checkout, Node.js setup, Install, `npm test`, independent P01-G architecture guard, bounded temporary cleanup regression, and post-job cleanup.

**SHA boundary:** the prior local checkpoint `1207d091637bc781879a6c15154f0f8fdfbb4652` is an ancestor of `d59e2b14...`. GitHub compare reports four commits ahead and zero behind; the four-commit diff touches only `NEXO_NCS/STATUS.md` and `NEXO_NCS/BUILD/NCS_M0_CONTINUITY_HANDOFF_2026-12-04.md` (no code/test/workflow paths). Therefore the deterministic suite is verified on the current branch HEAD `d59e2b14...`; do **not** describe run #47481071757 as an exact-`1207d091` run. The current HEAD includes the same code/test tree as `1207d091...`, plus documentary updates.

**Disposition:** the three required deterministic CI stages are PASS on exact branch HEAD `d59e2b14...`. This resolves the previously pending CI evidence for the current P01-G branch snapshot. Do not infer universal loader coverage or close P09: P01-G's claim remains limited to declared product roots and recognized syntax; external/reflective/calculated consumers remain outside demonstrated coverage. Keep P01-G OPEN pending any remaining independent-review/acceptance criteria recorded in its canonical BUILD evidence. Global M0 remains INCOMPLETE; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 active; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 implementation pending; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP.

**No-repeat:** do not rerun tokenizer diagnosis, F1–F3, regex fixture repair, R-TEST-10/11, local/remote blob comparison, or the three deterministic CI steps absent a new SHA or contradictory evidence. Next work must move to the next recorded M0 blocker after resolving P01-G's remaining acceptance item(s), not reopen completed work.

---

## DELTA — FAST-FORWARD DOCUMENTAL LOCAL CONFIRMADO (2026-12-04)

El propietario confirmó en Termux la sincronización local segura de la rama `ncs-m0-p01g-f1-f3-correction-2026-11-30`:
- Antes de sincronizar: local HEAD `c0482758c0819137be9a371a13ba8f8e5ec8253a`; FETCH_HEAD remoto `c5a46430a5c889f42b672b685921b76ad35f12cf`.
- Rama correcta; worktree `CLEAN`; `git merge-base --is-ancestor HEAD FETCH_HEAD` confirmó `FAST_FORWARD_ONLY=YES`.
- `git merge --ff-only FETCH_HEAD` terminó correctamente; HEAD local resultante `c5a46430a5c889f42b672b685921b76ad35f12cf`.
- El fast-forward incorporó únicamente dos archivos documentales: `NEXO_NCS/BUILD/NCS_M0_CONTINUITY_HANDOFF_2026-12-04.md` y `NEXO_NCS/STATUS.md` (36 inserciones, 2 archivos). Worktree final `CLEAN`.
- `git log -2`: `c5a46430` (`docs(ncs): update STATUS with verified P01-G checkpoint`) y `79c2e08d` (`docs(ncs): record verified P01-G fast-forward checkpoint`).

La consulta directa de GitHub confirmó que la rama remota estaba en `c5a46430a5c889f42b672b685921b76ad35f12cf`; la comparación contra el anterior `c0482758...` fue idéntica (sin commits divergentes). La lectura remota de STATUS y del handoff confirmó los blobs de esos documentos en ese HEAD.

**Alcance y límites:** esto confirma sincronización documental local/remota, no una nueva prueba de código ni CI. Se reutiliza la evidencia focalizada P01-G previamente reportada para el checkout `c0482758...`; no se ejecutó de nuevo. La batería completa, tests circundantes y CI determinista exact-SHA de la corrección siguen pendientes. No promover P01-G a CLOSED ni transferir CI de otros SHAs. NCS M0 permanece **INCOMPLETE**; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 active; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 implementation pending; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP.

**Siguiente acción técnica:** continuar desde el gap M0 ya registrado, sin repetir F1–F3, el diagnóstico/reparación del fixture ni esta sincronización. Antes de cualquier cambio, volver a verificar rama/HEAD/worktree y mantener el alcance M0.

---

## DELTA — FAST-FORWARD LOCAL Y PRUEBA FOCALIZADA P01-G (2026-12-04)

La rama `ncs-m0-p01g-f1-f3-correction-2026-11-30` fue verificada directamente en GitHub contra `c0482758c0819137be9a371a13ba8f8e5ec8253a`: comparación `identical`, ahead 0 / behind 0.

El propietario confirmó en Termux:
- Fast-forward desde `2213084ed284a03318f7418e4ff165ba9ce89aa3` a `c0482758c0819137be9a371a13ba8f8e5ec8253a`, incorporando 12 commits.
- Worktree limpio y rama alineada con su tracking ref.
- `node --check tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`: PASS.
- `node tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`: PASS para imports estáticos, dinámicos literales y CommonJS literales dentro de los product roots declarados.
- Blob del test: `a5e5d2e6ec1ed17d6b561471ca68a3075c9f0265`.

El primer fast-forward se detuvo de forma segura porque el índice local contenía el blob anterior `c7320939...` aunque el archivo de trabajo coincidía con el blob remoto. Tras verificarlo, se actualizó únicamente el índice con `git add`; el fast-forward posterior fue exitoso.

**Límites:** no se ejecutaron la batería completa ni tests circundantes; no se verificó CI exact-SHA para `c0482758...`. P01-G no se declara cerrado y NCS M0 permanece **INCOMPLETE**. Mantener P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 active; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 implementation pending; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP.

Siguiente acción: retomar el siguiente gap documentado sin repetir el diagnóstico F1–F3, la reparación del fixture ni la sincronización ya completada.

---

## DELTA — P01-G REGEX FIXTURE REPAIR, FOCUSED TEST PASS, AND REMOTE PRESERVATION (2026-12-04)

Se actualizó el guard P01-G en la rama aislada `ncs-m0-p01g-f1-f3-correction-2026-11-30`:
- Código/tests commit: `890195980ceac813b4ae7cccd07136589f842250`.
- Archivo: `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`.
- Blob: `a5e5d2e6ec1ed17d6b561471ca68a3075c9f0265`.
- El cambio conserva `canStartRegex(tokens)`, el branch de regex-literal dentro de `tokenize()` y el fixture de regresión. La reparación de delimitadores/slash fue exclusiva del fixture; el tokenizer no se alteró durante esa reparación.

El propietario confirmó en Termux: `node --check tests/nexo/p01g-continuity-no-bypass-guard.test.mjs` PASS (`NODE_CHECK_EXIT=0`); `git diff --check` PASS (`DIFF_CHECK_EXIT=0`); y `node tests/nexo/p01g-continuity-no-bypass-guard.test.mjs` PASS (`P01G_TEST_EXIT=0`), con el mensaje de éxito del architecture guard para imports estáticos, dinámicos literales y CommonJS literales dentro de los product roots declarados.

La instrucción omitida del propietario quedó incorporada y actualizada en [NCS_M0_CONTINUITY_HANDOFF_2026-12-04.md](BUILD/NCS_M0_CONTINUITY_HANDOFF_2026-12-04.md), commit `d0eb9cf7a2b3b89a835f69f5ea345514ecaf9412` (handoff actualizado con la instrucción original completa). La instrucción limitaba la reparación al fixture; el script original esperaba 4 delimitadores escapados, pero el diagnóstico read-only encontró 6 y 2 patrones de slash duplicada. El script original se detuvo sin escribir; la corrección con precondición 6/2 se aplicó y se verificó.

**Límites:** no se ejecutó la batería completa ni los tests circundantes. No hay status/check-run CI de P01-G para `89019598...`; las ejecuciones de workflows devueltas para el push no son evidencia de la prueba determinista P01-G. No transferir CI de otros SHAs. El trabajo local de Termux aún debe compararse byte a byte con el blob remoto antes de sincronizarlo; no descartar ni restaurar el archivo local.

El estado global no cambia: P01-G tiene validación local enfocada, pero exact-SHA CI y validación más amplia siguen pendientes; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; **NCS M0 INCOMPLETE**.

---

## DELTA — SOLICITUD DE REVISIÓN ADVERSARIAL P01-G R-TEST-10/R-TEST-11 (2026-11-30)

Se preparó un encargo read-only para Claude sobre la corrección del scanner en código/tests SHA `412a062b74f03b2662b34d5011887fcccaf8ba2c`. Alcance: trivia/comentarios de loaders literales, canonicalización URL, self-tests, límites de parser y claim P09. No autoriza cambios ni operaciones de dispositivo.

Solicitud: [NCS_M0_P01G_RTEST10_RTEST11_INDEPENDENT_REVIEW_REQUEST_2026-11-30.md](BUILD/NCS_M0_P01G_RTEST10_RTEST11_INDEPENDENT_REVIEW_REQUEST_2026-11-30.md), commit `773a5a4309da31e11978ad18b86925d2e99dd749`.

CI exact-SHA 9/9 SUCCESS ya está verificada para el SHA objetivo. R-TEST-10/11 corregidos técnicamente; revisión adversarial externa posterior al cambio PENDIENTE. No se afirma PASS independiente de Claude. P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

---

## DELTA — P01-G R-TEST-10/R-TEST-11 CORREGIDOS + CI EXACT-SHA (2026-11-30)

Se corrigió el scanner P01-G para reconocer comentarios de bloque/línea entre loaders y paréntesis, y canonicalizar URL imports con query, fragment y segmentos percent-encoded. Se añadieron self-tests para formas literales y calculadas. No hubo cambios de runtime/producto.

- Código/tests SHA: `412a062b74f03b2662b34d5011887fcccaf8ba2c`.
- Guard blob: `ccb3cdc4db5b3af51d43edf25b8dd36c2101b340`.
- Informe actualizado: [NCS_M0_P01G_RTEST10_RTEST11_LITERAL_IMPORT_SCANNER_GAPS_2026-11-30.md](BUILD/NCS_M0_P01G_RTEST10_RTEST11_LITERAL_IMPORT_SCANNER_GAPS_2026-11-30.md), commit `94b39806016116e742298bd2a4d1a98a147600db`.
- GitHub Actions: **9/9 check-runs SUCCESS**, todos con `head_sha` exacto `412a062b74f03b2662b34d5011887fcccaf8ba2c`.
- Job determinista `tests` run `46521183256`, job `142210148180`: `npm test`, guard P01-G independiente y cleanup acotado, todos SUCCESS; log contiene el mensaje de éxito del guard y de los tests CLI.
- Workflow integrado run `46521183437`: SUCCESS en el mismo SHA.

**Disposición:** R-TEST-10 RESOLVED; R-TEST-11 RESOLVED en ese SHA. P01-G CI-VERIFIED dentro de las raíces declaradas y sintaxis reconocida. No se amplía a loaders reflectivos/aliasados arbitrarios, eval/código generado, procesos externos ni consumidores fuera del universo P09. P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

No se ejecutó runtime local, Termux/POCO, R1, stores, bootstrap, cleanup, readmission, tracing, commissioning ni efectos protegidos.

---

## DELTA — P01-G R-TEST-10/R-TEST-11: HUECOS DEL SCANNER DE IMPORTS LITERALES (2026-11-30)

La revisión estática independiente del guard en el SHA de código/tests `860062859b95b59265e6f1f8d0c9a3bec736a791` (blob `6cfd21fc9d1f1b8bbd5c30aa85d60b8eaff48bd8`) encontró dos huecos adicionales:

- **R-TEST-10 OPEN:** imports/require literales válidos con comentarios entre el loader y los paréntesis no son extraídos; tampoco activan de forma consistente el detector de loaders calculados.
- **R-TEST-11 OPEN:** imports ESM con query/fragment (y rutas URL percent-encoded) pueden resolver al archivo privado en Node, pero el resolver basado en `path.resolve`/ `stat` los trata como path literal y omite la arista al devolver `null`.

No se demostró un importer productivo actual con esas formas. Son huecos del guard, no bypasses activos probados. La CI 9/9 del SHA previo sigue siendo válida solo para ese SHA y las formas reconocidas; no resuelve estos huecos ni permite PASS incondicional de la cobertura estática. Se recomienda una corrección acotada del guard, self-tests de trivia/URL y fallo cerrado ante specifiers locales no resueltos, seguida de CI exact-SHA.

Informe: [NCS_M0_P01G_RTEST10_RTEST11_LITERAL_IMPORT_SCANNER_GAPS_2026-11-30.md](BUILD/NCS_M0_P01G_RTEST10_RTEST11_LITERAL_IMPORT_SCANNER_GAPS_2026-11-30.md), commit `4896bd59b1655d5cffd03d4d70a94f841527edd2`.

Sin cambios de código/tests/workflows ni ejecución local/CI en esta revisión. Gates: P01-G CI-VERIFIED solo para sintaxis reconocida, review condicionada por R-TEST-10/11; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

---

## DELTA — VERIFICACIÓN INDEPENDIENTE DE METADATA CI EXACT-SHA P01-G (2026-11-30)

Se verificó directamente en GitHub la metadata de CI para el SHA exacto de código/tests `860062859b95b59265e6f1f8d0c9a3bec736a791`:

- Check-runs: **9/9 completed SUCCESS**, todos con `head_sha` idéntico.
- Workflow-runs: **9/9 completed SUCCESS**, todos con el mismo `head_sha`.
- Run determinista `46328077992`, job `141551445439`: SUCCESS; metadata de pasos confirma `Run tests`, `Run P01-G architecture guard independently` y `Bounded temporary cleanup regression` en SUCCESS.
- Run integrado `46328078124`: SUCCESS en el mismo SHA.

La verificación recuperó metadata de check-runs, workflow-runs y pasos del job; no descargó ni releyó logs brutos. No ejecutó tests locales ni runtime. No traslada CI a commits documentales posteriores ni a otros gates.

Informe canónico actualizado: [NCS_M0_P01G_RTEST09_INDEPENDENT_REVIEW_2026-11-30.md](BUILD/NCS_M0_P01G_RTEST09_INDEPENDENT_REVIEW_2026-11-30.md), commit `c30173394d1277971c2261577f8c6b9e75513d69`, blob `8b450e1eafc00d824c1e812eb1a18aae5aaec562`.

Disposición sin promoción adicional: R-TEST-09 RESOLVED en el SHA indicado; P01-G CI-VERIFIED dentro del universo declarado y sintaxis cubierta, con revisión PASS WITH CONDITIONS. P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

---

## DELTA — REVISIÓN SUPLEMENTARIA INDEPENDIENTE R-TEST-09 (2026-11-30)

Se realizó una revisión fuente independiente adicional del límite de opciones de la facade pública Continuity en el SHA exacto de código/tests `860062859b95b59265e6f1f8d0c9a3bec736a791`.

Dictamen acotado: **PASS WITH CONDITIONS; R-TEST-09 RESOLVED en ese SHA**. La facade copia únicamente `filePath`, `lockDeadline` y `lockWaitMs` desde descriptores propios de datos hacia un objeto nuevo de prototipo nulo; `fsModule`, símbolos y claves desconocidas se rechazan. La inspección también cubrió los callsites pedidos en `continuity-service.mjs`, `continuity-queries.mjs` y `chronicle-append.mjs`. Un Proxy puede ejecutar traps durante la validación, pero no puede introducir `fsModule` en el objeto proyectado; no se afirma que sus traps carezcan de efectos laterales.

Registro completo: [NCS_M0_P01G_TEST_REVIEW_CHECKPOINT_2026-11-29.md](BUILD/NCS_M0_P01G_TEST_REVIEW_CHECKPOINT_2026-11-29.md), sección “Supplementary independent review — R-TEST-09 facade options boundary”, commit `22d7fa8aee8b48e10ff63d3f3000d32c863f84eb`.

GitHub volvió a confirmar 9/9 check-runs SUCCESS con `head_sha` exacto `860062859b95b59265e6f1f8d0c9a3bec736a791`; se verificaron además los runs determinista `46328077992` e integrado `46328078124` por metadata de ejecución. No se transfirió CI a descendientes documentales.

**Límite de independencia:** el encargo previo identifica a Claude como revisor adversarial designado. Este registro es una revisión suplementaria de ChatGPT, no una respuesta de Claude; queda a decisión del propietario si la acepta como revisión independiente suficiente o requiere además el informe de Claude. No se promueve P09 global ni se cierran P05/P07-C.

Gates sin cambio: P01-G R-TEST-09 corregido y CI-VERIFIED en el SHA indicado; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; NCS M0 INCOMPLETE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP.

---

## DELTA — SOLICITUD DE REVISIÓN ADVERSARIAL INDEPENDIENTE R-TEST-09 (2026-11-29)

Se preparó el encargo acotado para Claude: [NCS_M0_P01G_RTEST09_INDEPENDENT_REVIEW_REQUEST_2026-11-29.md](BUILD/NCS_M0_P01G_RTEST09_INDEPENDENT_REVIEW_REQUEST_2026-11-29.md), commit `a7b08bb9fa35b7a49db18b7b585400c7c480e272`.

Target exacto de revisión: código/tests SHA `860062859b95b59265e6f1f8d0c9a3bec736a791`; no revisar los commits documentales posteriores como si fueran código probado. La revisión debe verificar la allowlist de la facade, todos los callers productivos relevantes, rechazo de `fsModule` y robustez de las pruebas. No se autoriza a Claude a modificar código/tests/workflows ni a operar R1/Termux/POCO.

**Estado:** CI 9/9 PASS en el SHA exacto; R-TEST-09 corregido por el autor, pero la revisión independiente posterior al cambio sigue PENDIENTE. P01-G permanece CI-VERIFIED dentro del universo declarado, sin elevar P09 global ni cerrar M0.

---

## DELTA — P01-G FACADE OPTIONS HARDENING + EXACT-SHA CI (2026-11-29)

R-TEST-09 quedó corregido: la facade productiva `createNexoContinuityStore()` ahora acepta solo `filePath`, `lockDeadline`, `lockWaitMs`; rechaza `fsModule`, claves desconocidas, símbolos y accessors sin evaluarlos. La inyección permanece en el import interno de test support.

- Source commit `adff0478fab1b627802c701e3e2884baaacd30fb`, blob `4a32531175ca42ea2bc34513d7be0fce640abd8c`.
- Test / exact code-test SHA `860062859b95b59265e6f1f8d0c9a3bec736a791`, blob `15d54560f82da85910d7c56ecb7b5530f6d993cb`.
- GitHub Actions: **9/9 SUCCESS**, todos con `head_sha` exacto `860062859b95b59265e6f1f8d0c9a3bec736a791`.
- Deterministic run [46328077992](https://github.com/snowdenxrp/aldea-ia/actions/runs/46328077992): `npm test`, guard P01-G independiente, facade runtime test y cleanup acotado PASS.
- Integrated M0 run [46328078124](https://github.com/snowdenxrp/aldea-ia/actions/runs/46328078124): job completo y pasos 5–9 PASS.

Informe de revisión: [NCS_M0_P01G_TEST_REVIEW_CHECKPOINT_2026-11-29.md](BUILD/NCS_M0_P01G_TEST_REVIEW_CHECKPOINT_2026-11-29.md), commit `62648ecbca225ee376fc0e66ce9d6abc2080f30a`.

**Disposición:** R-TEST-09 RESOLVED en el SHA probado. P01-G first-publication/no-bypass **CI-VERIFIED dentro del universo declarado y sintaxis cubierta**. P09 externo/dinámico sigue UNKNOWN/OPEN; no universalizar el claim. P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; NCS M0 INCOMPLETE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP. Los commits documentales posteriores no se presentan como probados por CI.

---

## DELTA — REVISIÓN INDEPENDIENTE P01-G: OPCIÓN fsModule EN FACADE PÚBLICA (2026-11-29)

Revisión focalizada del SHA de código/tests `68bb9469cac6f186c637f84a0d4a5417655d1446` (CI 9/9 PASS) identificó R-TEST-09, preservado en [NCS_M0_P01G_TEST_REVIEW_CHECKPOINT_2026-11-29.md](BUILD/NCS_M0_P01G_TEST_REVIEW_CHECKPOINT_2026-11-29.md), commit `b7e6b3542d0b358a6036609ca7c080b8597fb741`.

Hallazgo confirmado en fuente: `createNexoContinuityStore(options)` reenvía el objeto completo a `createNexoContinuityStoreInternal`, cuyo parser acepta `fsModule`. Por tanto, la facade de producción acepta actualmente una inyección de filesystem capaz de sustituir operaciones de lock/I/O; el test runtime actual valida métodos de salida, no el allowlist de opciones. No se ha demostrado un caller productivo que use esta opción ni un bypass de primera creación, pero la superficie es incompatible con tratar la inyección como exclusiva de tests.

Corrección acotada propuesta: allowlist descriptor-safe en la facade (`filePath`, `lockDeadline`, `lockWaitMs`); rechazar `fsModule`, claves desconocidas, símbolos y accessors sin evaluarlos; conservar la inyección interna únicamente mediante test support. Implementar en esta rama aislada y ligar tests/CI al nuevo SHA. No cambia la ratificación P01-G ni los límites P05/P07/P09.

Estado: P01-G no-bypass CI-VERIFIED dentro del universo declarado, con R-TEST-09 abierto hasta corregir y revalidar la entrada de la facade; P09 global OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; M0 INCOMPLETE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP.

---

## DELTA — EXPANSIÓN DE DEPENDENCIAS P01-G/P09 (2026-11-28)

Durante la planificación de implementación se detectaron dependencias de pruebas no incluidas en el inventario inicial de ocho archivos. No se repitió la auditoría previa; se amplió el universo con los archivos nuevos, incluidos `continuity-store.test.mjs`, `continuity-migration.test.mjs`, `continuity-contract.test.mjs`, `continuity-bootstrap-launcher.test.mjs` y el guard de imports existente.

Registro y secuencia corregida: [NCS_M0_P01_G_P09_IMPLEMENTATION_DEPENDENCY_EXPANSION_2026-11-28.md](BUILD/NCS_M0_P01_G_P09_IMPLEMENTATION_DEPENDENCY_EXPANSION_2026-11-28.md), commit `cfa77a7dba59bb8c252daefa65c535fb27dc25e9`.

Hallazgo crítico: pruebas existentes inicializan directamente el store y esperan migración/empty-init desde el API productivo. El refactor debe ser atómico entre facade productiva, bootstrap CLI, compat exports, soporte exclusivo de fixtures y pruebas. No se deben borrar/debilitar oráculos. La prueba de migración debe convertirse en prueba negativa del API productivo más seed explícito solo en test support.

Estado: solo inventario adicional; no hubo cambios de código ni tests/runtime/CI. P01-G RATIFICADO / implementación pendiente; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; B1/O8 UNKNOWN; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; **NCS M0 INCOMPLETO**.

---

## DELTA — INICIO DE RAMA HIJA PARA IMPLEMENTACIÓN P01-G (2026-11-28)

Se creó la rama hija `ncs-m0-p01g-no-bypass-implementation-2026-11-28` desde el SHA exacto posterior a la ratificación `d69f1e3b9f97a39a225a0c35a6145ca125c304b5`. PR #110/#111 no se modifican.

Checkpoint y descomposición de implementación: [NCS_M0_P01_G_IMPLEMENTATION_EXECUTION_CHECKPOINT_2026-11-28.md](BUILD/NCS_M0_P01_G_IMPLEMENTATION_EXECUTION_CHECKPOINT_2026-11-28.md), commit `31be0d695e4e6ed06b6b33ef5a949a4c470e7cfa`.

Los ocho blobs fuente del readiness audit fueron recuperados y coinciden exactamente; no repetir esa auditoría. En este checkpoint aún no hay cambios de código, tests, runtime o CI. P01-G enforcement sigue GAP/UNKNOWN; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; B1/O8 UNKNOWN; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; **NCS M0 INCOMPLETO**.

La siguiente unidad es la refactorización acotada descrita en el checkpoint. No se inicia R1 ni se toca el objeto protegido; no se alteran PR #110/#111.

---

## DELTA PRIORITARIA — RATIFICACIÓN DEL MECANISMO P01-G NO-BYPASS (2026-11-28)

El propietario ratificó expresamente el mecanismo de implementación P01-G/P09 documentado en `BUILD/NCS_M0_P01_G_P09_NO_BYPASS_IMPLEMENTATION_READINESS_2026-11-28.md`.

Registro de decisión: [NCS_M0_P01_G_NO_BYPASS_MECHANISM_OWNER_RATIFICATION_2026-11-28.md](DECISIONS/NCS_M0_P01_G_NO_BYPASS_MECHANISM_OWNER_RATIFICATION_2026-11-28.md), commit `75021bacfb745dc3f71fb9b5288d396128f55951`.

**Mecanismo ratificado:** encapsular las primitivas de primera creación; mantener una sola ruta productiva detrás de la ceremonia CLI confirmada por el propietario; hacer load-only la apertura ordinaria; eliminar rutas públicas de bypass/reexports y runner programático no restringido; añadir guard arquitectónico de imports/exports/entrypoints conforme al universo P09; preservar pruebas reales con fixtures y aislar test support del grafo productivo.

**Autoridad:** implementación acotada P01-G/P09 en una rama hija nueva desde esta rama activa, conforme a la autorización M0 V2.1 ya registrada. No modificar PR #110/#111. No cambiar el diseño ratificado sin nueva decisión del propietario.

**Límites:** no autoriza P07 V2.3, nueva ventana/captura R1, acceso o modificación del objeto protegido, bootstrap real, commissioning ni efectos protegidos. No autoriza Lúmina, M1, STEP 7 ni rediseño amplio. No permite debilitar pruebas ni afirmar cobertura universal fuera del universo P09.

**Estado tras ratificación (sin promoción automática):** P01-G mecanismo RATIFICADO / implementación pendiente; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; B1/O8 UNKNOWN; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; **NCS M0 INCOMPLETO**.

La decisión es autorización de implementación, no evidencia de implementación, PASS, TESTED ni CI-VERIFIED.

---

## DELTA — RECONCILIACIÓN C3 / P07-21 HARDLINK-NLINK (2026-11-25)

- C3 **NO ESTÁ PENDIENTE**: la decisión del propietario del 2026-11-07 ya establece que cualquier modificación de `nlink` del objeto protegido constituye afectación, aunque sea reversible.
- Por tanto, eliminar un hardlink propio que apunta al inode protegido también constituye afectación. La propiedad del nombre no concede excepción.
- La regla se aplica al inode cuando su rol es objeto protegido. P07-21 Caso A solo puede caracterizar cleanup propio si el fixture declara un temporal propio no protegido y el contrato permite ese cambio; rol ambiguo => UNKNOWN/BLOCKED.
- Reconciliación y evidencia: [NCS_M0_D2_P07_C3_HARDLINK_NLINK_RECONCILIATION_2026-11-25.md](BUILD/NCS_M0_D2_P07_C3_HARDLINK_NLINK_RECONCILIATION_2026-11-25.md), commit `87decf9ec993b24f88ab2fb38bdeb117f458df3a`.
- No es nueva ratificación ni evidencia de ejecución. P07-C sigue UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; NCS M0 INCOMPLETO. No PASS, TESTED ni CI-VERIFIED.

---

## DELTA DE SESIÓN — PRIORIDAD EXCLUSIVA DE CIERRE NCS M0 (2026-11-25)

- Instrucción explícita del propietario para esta línea de trabajo: la única misión activa es cerrar NEXO NCS M0 con evidencia verificable. No dedicar trabajo a MIUI Backup.apk/BRService ni a sistemas de terceros mientras no exista una dependencia M0 concreta demostrada.
- La investigación de MIUI Backup.apk queda pausada en E177. No se elimina ni se invalida su evidencia; simplemente queda fuera del alcance operativo de esta conversación M0.
- Estado M0 conservador: OPEN / STOP / UNKNOWN; **INCOMPLETO**. No declarar PASS, terminado ni cerrado sin evidencia admisible vinculada al SHA exacto.
- Bloqueos a conservar: P07-C UNKNOWN/BLOCKING; P05 OPEN (P05-C RATIFICADA); E2/E3 PARTIAL/NOT CLOSED; P09 OPEN/UNKNOWN en cobertura efectiva dentro del universo ratificado; CI sin evidencia verificable asociada al SHA exacto evaluado. P08 está DECIDED/RATIFIED en su mapping, con implementación pendiente; no reabrir su decisión.
- Punto técnico prioritario documentado: P07-C. Reutilizar P07 V2.2 como base y aplicar V2.3 como delta; no reiniciar desde V2.1. Evaluar únicamente los oráculos bloqueantes ya enumerados en el handoff y las obligaciones O1–O9 existentes. No seleccionar primitivas ni inventar mecanismos por inferencia.
- Snapshot técnico referido por el handoff vigente: rama de producto `ncs-lumina-decoupling-2026-10-29`, SHA `d8b5ca8720908d926acc18130614cce132a43b5d`. Es un snapshot documentado, no afirmación de HEAD actual de la rama.
- Rama documental consultada para esta actualización: `ncs-continuity-handoff-correction-2026-11-07`. PR #111 fue encontrado OPEN/DRAFT/NOT MERGED en la consulta realizada; esta actualización documental no implica integración en la rama base ni modifica PR #110.
- Evidencia consultada en esta sesión: STATUS, README, CORE/MASTER y protocolo de no repetición; el handoff confirma el orden obligatorio y los gaps ya mapeados. En la consulta de estados de commit y ejecuciones asociadas al SHA `d8b5ca8` no se devolvieron estados ni runs; por tanto CI-VERIFIED permanece UNKNOWN/NO DEMOSTRADO para ese SHA.
- Restricciones operativas reafirmadas: solo lectura salvo autorización explícita; no runtime, tests, CI, workflows, Termux/POCO, bootstrap, instalación, commissioning, stores ni efectos protegidos sin autorización específica. No crear ramas/PR ni modificar código como consecuencia de este registro.
- Esta delta registra la prioridad y la fotografía de trabajo de esta sesión; no cambia decisiones ratificadas, no cierra gates y no constituye evidencia técnica de PASS.

---

## DELTA PRIORITARIA — RATIFICACIONES P08/P09 DEL PROPIETARIO (2026-11-09; REGISTRADAS 2026-11-12)

**Fuente de procedencia:** handoff maestro NCS fechado 2026-11-10, suministrado por el propietario en esta conversación el 2026-11-12. La fecha de decisión consignada es 2026-11-09. Esta entrada transcribe el contenido declarado; no inventa SHA-256 para el handoff conversacional.

### P08 — mapping root→stores

- **DECIDED — RATIFICADA POR EL PROPIETARIO (2026-11-09).**
- Una única root canónica deriva los destinos normales: `<root>/.nexo-continuity.json` y `<root>/.nexo-chronicle.json`.
- En operación normal no se aceptan rutas independientes para esos stores ni fallback ambiental.
- La inicialización de Chronicle es una operación separada, con su propia admisión y autorización del destino.
- Append no inicializa Chronicle. Inicialización y append no comparten una misma invocación.
- **No implica implementación:** el resolver común, la admisión y la separación efectiva init/append siguen pendientes de implementación y pruebas. La reconciliación técnica P08 del 2026-11-07 continúa siendo evidencia del gap del snapshot, no una decisión vigente sobre el layout.

### P09 — universo declarado de callers

- **DECIDED — ALCANCE RATIFICADO POR EL PROPIETARIO (2026-11-09).**
- Universo declarado y acotado: repositorio/package, entrypoints, procesos hijos, workflows y launchers declarados.
- Loaders dinámicos y consumidores externos no identificados permanecen **UNKNOWN**; no se afirma cobertura universal ni ausencia de consumidores fuera del universo declarado.
- **No implica cierre técnico:** P09 permanece OPEN/UNKNOWN para la cobertura efectiva dentro del universo hasta que las aristas y superficies pendientes se clasifiquen y prueben.

### Referencia cruzada y límites

- P01-B=C ya consta en el registro existente `NEXO_NCS/BUILD/NCS_M0_D0_D1_D2_D3_DECISION_REGISTER_2026-10-24.md`, §10.6; no se duplica ni se selecciona launcher.
- DISC-08A/B: **NO LOCALIZADOS** en la búsqueda documental citada por el contrato de cierre §3.1. Esto no demuestra inexistencia. No se inventa su contenido.
- T-01/B-DOC-1 queda **PARTIAL**: P08/P09 ya tienen contenido registrable y P01-B=C está referenciado; falta resolver la constancia DISC-08A/B con una fuente exacta.
- **Precedencia:** esta delta supersede los estados históricos P08 OPEN/LAYOUT UNSELECTED y P09 OPEN/UNKNOWN que aparecen en las deltas anteriores de este archivo. Esos textos conservan valor histórico sobre la evidencia disponible entonces; no describen la decisión del propietario del 09-11.
- Esta ratificación no cierra G-4/G-5, no declara P08/P09 IMPLEMENTED/TESTED/CI-VERIFIED, no altera P05/P07/E2/E3 y no modifica `authorization: NOT_EVALUATED`, ROOT_READY, commissioning ni efectos protegidos STOP.
- Sin cambios de código, tests, workflows, CI, ramas de producto, Termux/POCO, stores o PR.

---

## PROTOCOLO OBLIGATORIO DE CONTINUIDAD — NO REPETICIÓN

Antes de cualquier investigación, auditoría, edición o propuesta, seguir [OPERATIONS/NON_REPETITION_PROTOCOL.md](OPERATIONS/NON_REPETITION_PROTOCOL.md). La secuencia de recuperación está en [NEXO_NCS/README.md](README.md) y el handoff vigente. Un asunto conocido solo se reabre con evidencia nueva verificable; cambiar de chat o de IA no constituye evidencia. No crear otro informe para una causa ya registrada: actualizar el artefacto canónico y continuar desde el siguiente gap abierto.

---

## DELTA — RATIFICACIÓN DEL PROPIETARIO SOBRE CLEANUP ATRIBUIBLE (2026-11-07)

- El propietario ratifica que el producto solo puede ejecutar cleanup sobre objetos cuya atribución a la operación esté demostrada y cuya identidad y nombre estén protegidos por el protocolo.
- Ante cualquier incertidumbre, el residuo se conserva y el estado permanece `UNKNOWN/BLOCKED`.
- Nombre, token, PID o antigüedad, por sí solos, nunca justifican cleanup.
- Esta política no permite readmisión cuando falta evidencia suficiente para atribuir el objeto.
- Alcance: política normativa de cleanup para P05/P07; no demuestra que el mecanismo actual la cumpla, no satisface O4/O5, no cierra P05 ni P07-C y no selecciona una arquitectura.
- No autoriza implementación, harness, tests, CI, POCO/Termux, cleanup real, readmisión, commissioning ni efectos protegidos.
- Gates sin cambio: P05-C RATIFICADA / P05 OPEN; P07-C UNKNOWN / BLOCKING; `authorization: NOT_EVALUATED`; NCS M0 INCOMPLETO.

---

## DELTA — DECISIÓN DEL PROPIETARIO SOBRE AFECTACIÓN REVERSIBLE P07-C (2026-11-07)

- El propietario autoriza la interpretación conservadora: **cualquier desplazamiento temporal del nombre protegido o modificación de `nlink` cuenta como afectación del objeto protegido, aunque después se restaure el estado original**.
- Alcance: criterio semántico para evaluar “afectar” en P07-C; la reversibilidad posterior no neutraliza la afectación ocurrida durante la ventana.
- Esta decisión resuelve únicamente ese punto reservado al propietario en P07 V2.2 §8. No ratifica P07 V2.3 ni el conjunto de V2.2/V2.3; no selecciona mecanismo, no satisface P07-C y no autoriza implementación, harness, tests, CI, POCO/Termux ni cleanup.
- P07-C permanece **UNKNOWN / BLOCKING**; mecanismo seleccionado **NINGUNO**; autorización de ejecución **NOT_EVALUATED**.

---

## DELTA PRIORITARIA — RUTAS Y HANDOFF CANÓNICO CORREGIDOS (2026-11-07)

**Punto de entrada vigente:** [HANDOFF/NCS_NEXT_CHAT_2026-11-07_M0_CONTINUITY_CORRECTED.md](HANDOFF/NCS_NEXT_CHAT_2026-11-07_M0_CONTINUITY_CORRECTED.md).

Correcciones de navegación verificadas en esta rama:
- La ruta física de Core es `NEXO_NCS/CORE/README.md`; no `NEXO_NCS/CORE.md` ni `NEXO_NCS/MASTER/CORE.md`.
- La ruta canónica de estado es `NEXO_NCS/STATUS.md`; no la abreviatura `NCS/STATUS`.
- El handoff solicitado `NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-10-31_D1_CONTINUITY_OPEN_BOOTSTRAP.md` no fue recuperable en la rama estratégica consultada. El handoff del 07-11 lo sustituye como instrucción vigente, sin borrar historia.
- La navegación obligatoria queda: `STATUS → MASTER/README + directiva → CORE/README → handoff vigente → BUILD/tarea`.

Aplicar obligatoriamente el [protocolo permanente de continuidad y no repetición](OPERATIONS/NON_REPETITION_PROTOCOL.md): comprobar el registro conocido antes de investigar; no repetir P08/P09, D4/D5, el guard de separación Lúmina, el inventario estático previo ni el inventario local Termux. Reabrir un asunto solo ante evidencia nueva verificable conforme al protocolo. Consultar el handoff vigente para los UNKNOWN concretos y el orden de cierre.

**Gates sin cambio:** D1–D6 ratificadas; P05-C ratificada/P05 OPEN; P07-C UNKNOWN/BLOCKING; P08 OPEN/LAYOUT UNSELECTED; P09 OPEN/UNKNOWN; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; commissioning/efectos protegidos STOP; **NCS M0 INCOMPLETO**.

Esta delta corrige navegación y continuidad documental únicamente. No cambia runtime, tests, CI, workflows, dispositivo, stores ni autorizaciones.

---

## DIRECTIVA ESTRATÉGICA PERMANENTE — VISIÓN INTEGRAL DE NEXO (2026-11-05)

- Directiva del propietario preservada en [MASTER/NEXO_STRATEGIC_VISION_AND_AUTONOMY_DIRECTIVE.md](MASTER/NEXO_STRATEGIC_VISION_AND_AUTONOMY_DIRECTIVE.md) y enlazada desde [MASTER/README.md](MASTER/README.md).
- Establece que Nexo debe comenzar pequeño y crecer progresivamente; no requiere un motor cognitivo independiente para existir ni para completar M0. Los modelos externos son opcionales e intercambiables, nunca identidad ni dependencia existencial.
- Conserva como visión futura la autonomía intelectual y tecnológica, razonamiento local, memoria y aprendizaje, ingeniería de software, ciberseguridad autorizada, autodesarrollo controlado, resiliencia e independencia de proveedores/Internet.
- **Nexo Labs es un pilar permanente**: investigación, experimentación, ingeniería y desarrollo en entornos aislados, con auditoría, permisos, pruebas reproducibles y reversión. Nexo Core queda protegido; Lúmina permanece separada.
- La reconstrucción de infraestructura física es una aspiración condicionada por materiales, energía, herramientas y capacidades reales.
- Antes del cierre de M0 solo se comprobarán incompatibilidades arquitectónicas demostrables con esta visión. No se implementan ahora Cognition, Labs ni capacidades futuras; no se amplía M0 ni se reabren auditorías sin evidencia nueva.
- Esta directiva no altera los gates ni estados técnicos de M0/P07. Las capacidades futuras no se consideran implementadas ni PASS por estar documentadas.

---

## DELTA VIGENTE — CONSOLIDACIÓN DOCUMENTAL P07 V2.1 (2026-11-03)

- Se consolidó la corrección normativa P07 V2.1 en [NCS_M0_D2_P07_V2_1_NORMATIVE_CORRECTION_2026-11-03.md](BUILD/NCS_M0_D2_P07_V2_1_NORMATIVE_CORRECTION_2026-11-03.md).
- Matriz de escenarios/oráculos P07-01…22: [NCS_M0_D2_P07_V2_1_SCENARIO_MATRIX_AND_TEST_ORACLES_2026-11-03.md](BUILD/NCS_M0_D2_P07_V2_1_SCENARIO_MATRIX_AND_TEST_ORACLES_2026-11-03.md).
- Trazabilidad, suficiencia de primitivas y protocolo de evidencia POCO/Termux: [NCS_M0_D2_P07_V2_1_TRACEABILITY_PLATFORM_AND_EVIDENCE_PROTOCOL_2026-11-03.md](BUILD/NCS_M0_D2_P07_V2_1_TRACEABILITY_PLATFORM_AND_EVIDENCE_PROTOCOL_2026-11-03.md).
- Correcciones principales: `(st_dev, st_ino)` no es identidad eterna ni autoridad; aliases requieren política; `O_NOFOLLOW` solo protege el componente final; stat/fstat seguido de unlink no es compare-and-unlink; SIGKILL no garantiza release si sobreviven descriptores; SIGSTOP conserva referencias/locks; F_SETLK/flock/OFD no son equivalentes; fsync de archivo/directorio, crash de proceso y pérdida de energía se separan.
- P07-C sigue **UNKNOWN / BLOQUEANTE** hasta demostrar operación/cleanup replacement-safe bajo el modelo R1 y la cobertura P09. Si no puede demostrarse, no ejecutar cleanup destructivo por nombre; preservar residuo y fallar cerrado.
- P07-01…22 son escenarios diseñados, no ejecutados. Harness no implementado. Mecanismo seleccionado: NINGUNO. dirfd/openat2 + lock kernel por descriptor sigue siendo candidato de investigación, no decisión.
- P07 V2.1 queda como propuesta documental pendiente de revisión/ratificación; no modifica decisiones de autoridad. P03/P04 D1–D6 permanecen ratificadas; P05 continúa OPEN/NOT RATIFIED (incluida opción C); P09 OPEN/UNKNOWN.
- Trabajo limitado a documentación en esta rama. No runtime, tests, workflows, CI/Actions, comandos Termux, pruebas en POCO ni operaciones sobre `$HOME/.nexo-continuity.json`.
- Gates sin cambio: `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; ROOT_READY no establecido; commissioning STOP; efectos protegidos STOP; NCS M0 INCOMPLETO; PR #110 OPEN / DRAFT / NOT MERGED.

---

## DELTA VIGENTE — RECONCILIACIÓN DOCUMENTAL D1/D2 (2026-11-03)

- Reconciliación publicada: [NCS_M0_D1_D2_CURRENT_STATE_RECONCILIATION_2026-11-03.md](BUILD/NCS_M0_D1_D2_CURRENT_STATE_RECONCILIATION_2026-11-03.md), commit `602fd1867802af5429775a98fe6de469337e06d5`.
- Fotografía de código reconciliada: rama `ncs-lumina-decoupling-2026-10-29`, HEAD local de referencia `99dabcb33be1efef5c4f5e368dc95140e45ff672`; los blobs exactos inspeccionados están enumerados en el documento.
- D1: corte de imports Nexo/Lúmina implementado en el snapshot y cubierto por guardas; root/admission del CLI normal, Chronicle padre/hijo y queries/previews siguen OPEN. Los callers externos/dinámicos no se declaran cerrados.
- D2: P-03/P-04/P-05 continúan OPEN; sus especificaciones son propuestas no ratificadas. No elegir mecanismo de lock/readmisión por inferencia ni unificar locks existentes.
- Estados superiores sin cambio: E2/E3 PARTIAL / NOT CLOSED; E4 REAL-DESTINATION POST-WRITE OBJECT CHECK VERIFIED en alcance limitado; `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; ROOT_READY no establecido; commissioning STOP; efectos protegidos STOP; NCS M0 INCOMPLETO; PR #110 OPEN / DRAFT / NOT MERGED.
- Esta delta y el documento son exclusivamente documentales. No se ejecutaron tests/CI ni comandos Termux; no se tocó la instancia real de Continuity. No repetir bootstrap ni inventarios genéricos.
- Siguiente unidad: resolver P-03, P-04 y P-05 contra los gaps concretos del documento, antes de nuevos cambios de runtime.

---

## DELTA VIGENTE — CRITERIOS DE ACEPTACIÓN E2/E3 Y GAPS RESIDUALES (2026-11-02)

- Propósito: convertir la evidencia R1 ya recibida en criterios verificables de evaluación. Esta delta es documental; no modifica runtime, tests, workflows, configuración del dispositivo ni la instancia real de Continuity.
- **E2 — control de escritores: PARTIAL / NOT CLOSED.** R1 define al propietario como único lanzador autorizado en una sesión Termux interactiva manual y prohíbe otros escritores autorizados durante la ventana. La evidencia puntual previa no demuestra por sí sola exclusividad sostenida.
  - E2.1 Regla de autorización del escritor: R1 ACCEPTED BY OWNER.
  - E2.2 Control de sesiones/procesos relevantes durante una ventana concreta: PARTIAL; las capturas de procesos son instantáneas y no prueban continuidad temporal.
  - E2.3 Rutas heredadas/callers hacia el destino efectivo: PARTIAL; reutilizar la evidencia de desacoplamiento existente, sin repetir auditorías cerradas, y no equiparar separación de imports con prueba completa de exclusividad operacional.
  - E2.4 Actores locales/servicios/automatizadores relevantes: PARTIAL; reutilizar el inventario puntual existente y resolver solo una contradicción o un actor con capacidad concreta de alcanzar el destino.
  - E2.5 Límite de confianza R1: ACCEPTED BY OWNER; excluye OS comprometido/root y procesos maliciosos bajo el mismo UID/dominio Termux. No se exige demostrar un negativo universal fuera de ese límite.
- **E3 — control de relanzadores: PARTIAL / NOT CLOSED.**
  - E3.1 Boot/arranque local: snapshots previos no detectaron ~/.termux/boot; no prueban ausencia sostenida ante cambios posteriores.
  - E3.2 Scheduler/jobs: termux-job-scheduler --pending informó No jobs found en la observación previa; es evidencia puntual, no garantía permanente.
  - E3.3 Automatizadores/integraciones: no se detectaron las aplicaciones consultadas; la visibilidad del inventario fue limitada.
  - E3.4 Servicios: ssh-agent/sshd tenían marcador down y no se observaron procesos en la captura; el estado efectivo del supervisor no quedó demostrado. No declarar esos servicios universalmente inactivos.
  - E3.5 Disparadores indirectos: perfiles/rutas conocidas revisadas sin referencias Nexo; no inferir cobertura de todo mecanismo Android.
  - E3.6 Workflow GitHub Actions: clasificado como remoto; no se observó puente/montaje al HOME privado Termux. No afirmar que el workflow remoto esté inactivo.
- **Criterio de cierre E2:** identificar y clasificar los escritores legítimos relevantes con capacidad de alcanzar el destino efectivo; demostrar que durante la ventana R1 están bajo control del propietario o dentro de exclusiones expresas aceptadas. Actor relevante no clasificado/no controlado => UNKNOWN-STOP. No se exige prueba de inexistencia universal.
- **Criterio de cierre E3:** clasificar los mecanismos relevantes capaces de relanzar un escritor local y disponer de evidencia suficiente de que están controlados o fuera del límite local durante la ventana. Un mecanismo local relevante no clasificado o cuyo estado/capacidad sea materialmente ambiguo => UNKNOWN-STOP.
- **Protocolo para una ventana futura, no autorización de ejecución:** sesión interactiva manual única; preflight read-only; identificar destino/sesión/ventana; mantener control de actores conocidos; cualquier actor inesperado, cambio relevante, reinicio o pérdida de control => STOP; registrar cierre y evidencia. No iniciar otra ventana ni repetir bootstrap como parte de esta delta.
- La publicación real ya completada y la verificación E4 no cierran E2/E3. No tocar, borrar, cambiar permisos ni reinicializar $HOME/.nexo-continuity.json.
- Gates sin cambio: authorization: NOT_EVALUATED; raíz constitucional PENDING/UNKNOWN; ROOT_READY no establecido; commissioning STOP; efectos protegidos STOP; NCS M0 INCOMPLETO; PR #110 OPEN / DRAFT / NOT MERGED.
- Continuación: resolver únicamente gaps concretos contra estos criterios; no repetir el inventario genérico ni reabrir auditorías cerradas.

---

## DELTA VIGENTE — PRIMERA PUBLICACIÓN REAL Y VERIFICACIÓN POST-ESCRITURA (2026-11-02)

- El propietario autorizó explícitamente una única inicialización restringida de Continuity M0 en el destino ratificado `$HOME/.nexo-continuity.json`; no se amplió la autorización a commissioning, autoridad constitucional ni efectos protegidos.
- Sesión: Termux reabierto manualmente; checkout `ncs-lumina-decoupling-2026-10-29`, HEAD local observado `d6b657c81fae518fef214c727b9130ca0a40cac8`, `git status --short` vacío antes de la operación.
- Launcher `scripts/nexo-continuity-bootstrap.mjs --root "$HOME" --relative-path .nexo-continuity.json` presentó raíz canónica `/data/data/com.termux/files/home`, destino efectivo `/data/data/com.termux/files/home/.nexo-continuity.json`, snapshot inicial vacío, ventana `2026-11-02T23:25:28.960Z`–`2026-11-02T23:30:28.968Z` y SHA-256 de operación `2a9114a056eaa483d72dc08243c29f7e7d85b8b8fe194a60c77fda8e81a6d7e9`.
- El propietario introdujo la confirmación exacta `PUBLICAR 2a9114a056eaa483d72dc08243c29f7e7d85b8b8fe194a60c77fda8e81a6d7e9`. El launcher devolvió `status: committed`, `storeRevision: 0`, snapshot `NEXO_OPERATIONAL_CONTINUITY` v1 con arrays vacíos, destino correcto, `authorization: NOT_EVALUATED` y `continuation: STOPPED`.
- Verificación independiente posterior (nuevo proceso Node, solo lectura): `lstat` y `realpath` confirman archivo regular, no symlink, ruta canónica exacta; UID coincide con Termux; permisos `0600`; tamaño 283 bytes; SHA-256 del archivo `3a1d5f25f00c7ba0e030fe8b99dda074b48f9b7950bd80d8a86f46de36236a81`.
- Contenido persistido confirmado: envelope raíz `NEXO_CONTINUITY_STORE`, versión 1, `storeRevision: 0`; propiedad `snapshot` contiene `NEXO_OPERATIONAL_CONTINUITY`, versión 1, con `missions`, `attempts`, `doNotRepeat`, `executions` y `effectJournal` como arrays vacíos. La comprobación inicial que comparó claves/arrays en la raíz fue incorrecta: el snapshot está anidado en el envelope. La inspección JSON completa reconcilia la estructura con la salida del launcher; no se detectó corrupción.
- Evaluación: RE-01/RE-02 IMPLEMENTED / CI-VERIFIED / EXERCISED IN TERMUX; primera publicación restringida COMPLETED; objeto real y permisos post-escritura VERIFICADOS en el alcance observado. E4: REAL-DESTINATION POST-WRITE OBJECT CHECK VERIFIED (ruta, tipo, propietario, modo, tamaño, hash y estructura); no se afirma durabilidad ante pérdida de energía ni resistencia frente a escritores no cooperativos.
- E2/E3 permanecen PARTIAL / NOT CLOSED: el procedimiento R1 y el inventario puntual no prueban exclusión sostenida ni prevención de relanzamiento fuera de la ventana observada. No elevarlos a PASS por el éxito de la escritura.
- Gates sin cambio: `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; `ROOT_READY` no establecido; commissioning STOP; efectos protegidos STOP; no se ejecutó runtime ni continuación posterior. NCS M0 INCOMPLETO; PR #110 OPEN / DRAFT / NOT MERGED.
- No repetir bootstrap ni el inventario genérico. Próximo trabajo: registrar la evidencia, evaluar únicamente el gap residual E2/E3 y mantener STOP para cualquier operación posterior no autorizada.

---

## DELTA VIGENTE — RECONCILIACIÓN FINAL DE EVIDENCIA TERMUX (2026-11-02)

- R1 ACCEPTED BY OWNER; destino candidato ratificado: `$HOME/.nexo-continuity.json`.
- RE-01: IMPLEMENTED / CI-VERIFIED / EXERCISED IN TERMUX.
- RE-02: IMPLEMENTED / CI-VERIFIED / REAL-DESTINATION PREFLIGHT EXERCISED. Launcher presentó raíz canónica `/data/data/com.termux/files/home`, destino `/data/data/com.termux/files/home/.nexo-continuity.json`, snapshot vacío, ventana `2026-11-02T22:59:14.486Z`–`2026-11-02T23:04:14.494Z`, SHA `b8a44d37b957d6e8b91c38df81dcf288dfaf839bbd582e735ff1110452f0d941`. `CANCELAR` produjo `NEXO_CONTINUITY_BOOTSTRAP_CONFIRMATION_NOT_MATCHED`, `writeAttempted:false`.
- La ejecución no intentó escribir. No se creó ni leyó el archivo productivo. RE-02 no es publicación ni verificación post-publicación.
- E2/E3: PARTIAL / NOT CLOSED. R1 está aceptado, pero la ejecución cancelada no demuestra control de actores durante una ventana de publicación.
- E4: PARTIAL / NOT CLOSED — REAL-DESTINATION PREFLIGHT. Ruta resuelta bajo HOME privado; propiedades post-inicialización/durabilidad no verificadas.
- No repetir inventarios genéricos ni launcher. Siguiente unidad: mantener una sola lista de precondiciones R1 para una futura operación concreta; no hay más trabajo técnico útil que pueda cerrar la ventana sin ejecutar la operación autorizada.
- `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; primera publicación, commissioning y efectos protegidos STOP; NCS M0 INCOMPLETO; PR #110 OPEN / DRAFT / NOT MERGED.

Detalle actualizado:
- `NCS_M0_TERMUX_R1_OWNER_ACCEPTANCE_AND_E2_E3_EVIDENCE_2026-11-02.md`
- `NCS_M0_POCO_TERMUX_RESTRICTED_EXECUTION_PROFILE_CANDIDATE_2026-11-01.md`
- `NCS_M0_P01_G_CORE_CONTRACT_RECONCILIATION_RE01_RE02_2026-11-02.md`
- `NCS_NEXT_CHAT_2026-11-02_R1_INVENTORY_CLOSURE.md`

---

## DELTA — PREFLIGHT NO PUBLICADOR DEL DESTINO RATIFICADO (2026-11-02)

- El propietario ejecutó el launcher dedicado en Termux contra `$HOME/.nexo-continuity.json`; presentó raíz canónica `/data/data/com.termux/files/home`, destino efectivo `/data/data/com.termux/files/home/.nexo-continuity.json`, snapshot vacío y SHA-256 `b8a44d37b957d6e8b91c38df81dcf288dfaf839bbd582e735ff1110452f0d941`.
- Ventana presentada: `2026-11-02T22:59:14.486Z`–`2026-11-02T23:04:14.494Z`.
- El propietario introdujo `CANCELAR`; respuesta exacta: `NEXO_CONTINUITY_BOOTSTRAP_CONFIRMATION_NOT_MATCHED`, `writeAttempted:false`.
- Clasificación RE-02 actualizada: **IMPLEMENTED / EXERCISED — REAL-DESTINATION PREFLIGHT; PUBLICATION NOT ATTEMPTED**. La ruta real fue resuelta y presentada; la cancelación bloqueó antes de intentar escritura. No hubo confirmación `PUBLICAR`, ni inicialización ni lectura independiente post-ejecución del archivo.
- Esto no cierra E2/E3 ni E4: no demuestra control sostenido de actores ni admisibilidad operacional completa. `authorization: NOT_EVALUATED`; primera publicación, commissioning y efectos protegidos continúan STOP; NCS M0 INCOMPLETO.
- Detalle y output: [NCS_NEXT_CHAT_2026-11-02_R1_INVENTORY_CLOSURE.md](HANDOFF/NCS_NEXT_CHAT_2026-11-02_R1_INVENTORY_CLOSURE.md), sección 7.
- No se repitió launcher; solo actualización documental.

---

## DELTA — CIERRE DEL INVENTARIO LOCAL Y PROCEDIMIENTO R1 (2026-11-02)

- Inventario puntual de actores/mecanismos locales conocidos: **CLOSED (snapshot)**. Se recibió la lista completa de paquetes Android; `com.termux` permanece instalado y `com.termux.api` ya no aparece. No se detectaron Tasker, MacroDroid, Automate ni Shizuku. La captura `ps -A` mostró solo el propio comando y la shell Bash; `jobs -l` vacío; directorios Termux Boot/Tasker ausentes; `termux-job-scheduler --pending` informó `No jobs found`; `crond/crontab/at` no están disponibles. Las definiciones `ssh-agent`/`sshd` tienen marcador `down` y no se detectaron procesos, pero el estado efectivo del supervisor no se verificó.
- La lista mostró apps IA con UIDs distintos del UID Termux y paquetes `org.nexo.m1.safetest15..18` con UIDs distintos. No hay evidencia de interferencia; no desinstalar ni actuar sobre ellos sin demostrar un puente/acceso concreto.
- Workflow Lúmina clasificado como remoto en GitHub Actions; no se observó puente/montaje al HOME privado de Termux.
- Este cierre solo cubre el inventario puntual visible en esta sesión; no prueba exclusividad global, ausencia sostenida ni prevención de relanzamiento. No repetir el inventario genérico salvo cambio/contradicción.
- Procedimiento R1 documentado: sesión manual única foreground; preflight read-only; destino/SHA/snapshot/ventana coincidentes; control de actores conocidos; autorización específica posterior a la presentación; bootstrap aislado; verificación y cierre de ventana. Cambio/reinicio/UNKNOWN/actor relevante no controlado => STOP.
- Destino candidato ratificado: `$HOME/.nexo-continuity.json`; no creado y sin autorización de publicación. P01-G = RULE RATIFIED BY OWNER, no aprobación de instancia concreta.
- RE-01 IMPLEMENTED/EXERCISED; RE-02 IMPLEMENTED/EXERCISED IN TEMPORARY SCOPE; RE-03/RE-04 PARTIAL; RE-05 CLASSIFIED/PARTIAL; RE-06 PARTIAL/FAIL-CLOSED; RE-07 SOFTWARE CONTRACT IMPLEMENTED/CI-VERIFIED; RE-08 IMPLEMENTED/CI-VERIFIED; RE-09 PARTIAL/TRACEABLE.
- E2/E3 PARTIAL / NOT CLOSED; E4 NOT READY; `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; primera publicación, commissioning y efectos protegidos STOP; NCS M0 INCOMPLETO; PR #110 OPEN / DRAFT / NOT MERGED.
- Detalle y procedimiento: [NCS_NEXT_CHAT_2026-11-02_R1_INVENTORY_CLOSURE.md](HANDOFF/NCS_NEXT_CHAT_2026-11-02_R1_INVENTORY_CLOSURE.md).
- Solo documentación; sin cambios de runtime/tests/workflows/POCO y sin bootstrap/publicación.

---

## DELTA — BRECHA DE PREFLIGHT PREVIO A CONFIRMACIÓN Y CANDIDATO TÉCNICO RE-01/RE-02 (2026-11-02)

- Inspección estática de `continuity-service.mjs`, `continuity-store.mjs` y entrypoints: la API bootstrap existente valida raíz/ruta, canonicaliza raíz, rechaza symlinks en componentes padre, preserva no-overwrite y no devuelve owner.
- Brecha concreta: `bootstrapNexoContinuityStore()` devuelve el destino efectivo **después** de inicializar; no permite mostrar el destino y recibir aprobación humana antes de escribir. Un launcher que calcule el path por separado duplicaría la resolución y podría aprobar un destino distinto.
- Candidato documental: extraer un resolver compartido, preflight read-only para presentar la tupla y launcher M0 aislado/terminal; después de la confirmación, bootstrap vuelve a resolver y validar antes de escribir. No se debe usar el router normal `scripts/nexo.mjs` para mezclar bootstrap y operación.
- El preflight no reserva el destino ni demuestra que permanezca libre; lock cooperativo y `COPYFILE_EXCL` no eliminan TOCTOU ni exclusión de writers no cooperativos. Cualquier diferencia/UNKNOWN => STOP.
- Detalle actualizado en [NCS_M0_P01_G_CORE_CONTRACT_RECONCILIATION_RE01_RE02_2026-11-02.md](BUILD/NCS_M0_P01_G_CORE_CONTRACT_RECONCILIATION_RE01_RE02_2026-11-02.md), commit `06d60ec36991209aab7ec40b93f5fe6ae35767cf`.
- Sin implementación ni pruebas: requiere autorización técnica separada. RE-01/RE-02 siguen UNKNOWN / NOT CLOSED; E2/E3 PARTIAL; E4 NOT READY; raíz legítima PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; bootstrap/publicación STOP; NCS M0 INCOMPLETO.

---

## DELTA — RECONCILIACIÓN P01-G CON CORE Y REQUISITOS RE-01/RE-02 (2026-11-02)

- Contraste documental completado contra Constitution Authority Context, Genesis Trust Foundation, Bootstrap Composition y MASTER.
- El Constitution Authority Context no es reutilizable como autorización para bootstrap L: su contrato lo reserva para reconocer el régimen constitucional desde una base de confianza ya reconocida; la auditoría cerrada no encontró una ruta Core implementada que lo establezca. No crear un contexto falso ni aceptar metadata del caller como autoridad.
- P01-G ratificado es compatible solo como regla de autorización operacional humana para persistencia L no autoritativa. No establece Genesis Trust Foundation, ROOT_READY, autoridad constitucional ni efectos protegidos.
- La ratificación es regla de clase, no aprobación de una instancia concreta. Para cualquier operación futura se requiere confirmación humana posterior a la presentación del objeto, raíz, ruta relativa, destino efectivo, SHA, snapshot y ventana exactos; sin flag/token/campo de autocertificación del caller. Esta ceremonia depende del modelo ambiental R1 y no es autenticación criptográfica.
- RE-01 definido: launcher M0 único, identificable, manual/foreground, terminal, invoca solo la API dedicada, presenta la operación y termina sin owner ni flujo normal.
- RE-02 definido: raíz explícita + ruta relativa permitida; destino derivado una sola vez mediante la misma resolución de escritura y presentado exactamente; discrepancia/ambigüedad/estado previo/error => STOP/UNKNOWN.
- Evidencia y diseño registrados en [NCS_M0_P01_G_CORE_CONTRACT_RECONCILIATION_RE01_RE02_2026-11-02.md](BUILD/NCS_M0_P01_G_CORE_CONTRACT_RECONCILIATION_RE01_RE02_2026-11-02.md), commit `aa15256ddb65adc64f0b88619abdcc45c64751a6`.
- **Estado no elevado:** RE-01/RE-02 UNKNOWN / NOT CLOSED; E2/E3 PARTIAL / NOT CLOSED; E4 NOT READY; raíz legítima PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; bootstrap/publicación STOP; commissioning/efectos protegidos STOP; NCS M0 INCOMPLETO.
- Siguiente paso: preparar propuesta técnica concreta del launcher terminal y cálculo único de destino efectivo; presentar diff para autorización técnica separada. Sin runtime/tests/CI/dispositivo hasta autorización.

---

## DELTA — P01-G RATIFICADO POR EL PROPIETARIO; AUTORIZACIÓN NORMATIVA ACOTADA (2026-11-02)

- El propietario ratificó la regla P01-G: la primera creación de Continuity M0, clasificada L y no autoritativa, puede fundamentarse en autorización operacional humana explícita, única y acotada, separada de la autoridad constitucional.
- Alcance: una instancia, destino efectivo, SHA, snapshot y ventana concretos; invocación manual foreground/terminal; mostrar el destino efectivo antes de escribir; verificar precondiciones; terminar tras inicialización sin owner operacional ni continuación a Chronicle/admisión/dispatch.
- La autorización no se almacena dentro del objeto creado, no se deriva de su ausencia y no se convierte en credential/raíz. No establece ROOT_READY, autoridad constitucional, commissioning ni permiso para efectos protegidos.
- Condición de validez: Core debe admitir decisión humana externa como base normativa suficiente para persistencia local no autoritativa, y la frontera debe reconocerla sin caller self-assertion ni autoridad paralela. Si no puede demostrarse, STOP/UNKNOWN.
- **P01-G = RULE RATIFIED BY OWNER**. Esto no cierra RE-01/RE-02, E2/E3 ni E4; no autoriza implementación, tests/CI, bootstrap, publicación real ni cambios del dispositivo.
- Estado global sin cambio: `authorization: NOT_EVALUATED`; raíz legítima PENDING/UNKNOWN; E2/E3 PARTIAL / NOT CLOSED; E4 NOT READY; primera creación/commissioning/efectos protegidos STOP; NCS M0 INCOMPLETO.
- Siguiente trabajo documental finito: contrastar la regla ratificada con el contrato canónico de Core y congelar los requisitos RE-01/RE-02 (launcher identificable + raíz/destino efectivos). No inventar un flag ni una autoridad paralela.

---

## DELTA — P01-A=L CONSOLIDADO; P01-G REDUCIDO A UNA DECISIÓN NORMATIVA (2026-11-02)

- **P01-A = L** fue aprobado por el propietario el 2026-11-01: Continuity M0 es persistencia operacional local, con influencia acotada sobre el flujo de Nexo, sin establecer identidad/Constitución/autoridad constitucional ni conceder por sí misma permiso para efectos protegidos. Reemplaza el U histórico; no volver a preguntar ni reabrir la clasificación.
- La regla provisional de primera creación aprobada el 2026-10-28 sigue vigente: ausencia/código/éxito técnico no son permiso; propósito/clasificación, regla legítima y precondiciones verificables deben definirse; bootstrap separado; falta/ambigüedad => STOP/UNKNOWN.
- R1 y el criterio operacional delimitado E2/E3 fueron aceptados el 2026-11-02. La evidencia E2/E3 del POCO/Termux sigue PARTIAL / NOT CLOSED; no hay invocación M0 ni destino efectivo identificados.
- **P01-G sigue PENDING/UNKNOWN**, pero la brecha ya está acotada: decidir si la decisión expresa del propietario puede ser la fuente normativa para una inicialización local no autoritativa (sin autoridad constitucional) y cómo la frontera reconoce esa autorización sin caller self-assertion ni autoridad paralela. El Constitution Authority Context no debe ampliarse por analogía.
- RE-01/RE-02 UNKNOWN: falta launcher M0 dedicado y vínculo entre raíz explícita y destino efectivo. P01-B/B2 sigue C — NO SELECCIONAR TODAVÍA; P01-C/D OPEN/UNKNOWN; E4 NOT READY; raíz legítima PENDING/UNKNOWN.
- Expediente de brecha finita: [NCS_M0_P01_G_FINITE_REMAINING_RULE_AND_OWNER_DECISION_2026-11-02.md](BUILD/NCS_M0_P01_G_FINITE_REMAINING_RULE_AND_OWNER_DECISION_2026-11-02.md).
- Sin bootstrap, publicación real, commissioning ni efectos protegidos. `authorization: NOT_EVALUATED`; M0 INCOMPLETO. Solo documentación; no runtime/tests/CI ni cambios de dispositivo.

---

## DELTA — R1 RATIFICADO POR EL PROPIETARIO Y EVIDENCIA OPERACIONAL E2/E3 (2026-11-02)

- R1 pasa de propuesta a **ACCEPTED BY OWNER**. Se acepta la garantía operacional delimitada: propietario como único lanzador manual en una sesión interactiva Termux; ningún otro escritor autorizado durante la ventana; detección de actor relevante no controlado => STOP; riesgos residuales UNKNOWN explícitos; no se exige exclusión universal ni inventario exhaustivo de Android.
- El modelo excluye OS comprometido/root o privilegios equivalentes y procesos maliciosos con el mismo UID/dominio de confianza Termux. La ausencia de prueba universal negativa fuera del ámbito observable no bloquea por sí sola; detectar un actor relevante no controlado sí.
- Nueva evidencia Termux recibida el 2026-11-02: HOME/PREFIX privados con modo 0700 y rutas canónicas sin cambio; captura de procesos solo muestra shell Bash y no observa Node/Nexo; `jobs -l` vacío; perfiles inspeccionados sin referencias; `~/.termux/boot` ausente; Job Scheduler disponible pero `--pending` devuelve `No jobs found`; `termux-wake-lock` disponible; `sv`/servicios no disponibles en PATH; definiciones `ssh-agent`/ `sshd` presentes con marcador `down`, sin estado efectivo verificable; consulta de paquetes sin coincidencias, con visibilidad limitada.
- Evaluación: **E2 PARTIAL / NOT CLOSED; E3 PARTIAL / NOT CLOSED**. La evidencia es puntual y limitada; no acredita exclusión sostenida ni entorno admisible. No repetir el inventario genérico salvo cambio/contradicción.
- E4 NOT READY; RE-01/RE-02 UNKNOWN (launcher M0 dedicado y raíz/destino efectivo no definidos); P01-G PENDING/UNKNOWN; raíz legítima PENDING/UNKNOWN.
- Sin bootstrap, Continuity real, commissioning ni efectos protegidos. `authorization: NOT_EVALUATED`; primera publicación y efectos protegidos STOP; M0 INCOMPLETO.
- Expediente completo: [NCS_M0_TERMUX_R1_OWNER_ACCEPTANCE_AND_E2_E3_EVIDENCE_2026-11-02.md](BUILD/NCS_M0_TERMUX_R1_OWNER_ACCEPTANCE_AND_E2_E3_EVIDENCE_2026-11-02.md).
- Solo documentación; no runtime, tests, workflows, CI ni cambios del dispositivo.

---

## DELTA — GUARDAS DE PATH Y ARTEFACTOS TEMPORALES EN BOOTSTRAP (2026-11-01)

- Cambio de runtime y pruebas añadidas en `a19da46`, `834f77d` y `773d6fd`: el bootstrap rechaza symlink en la raíz explícita y en componentes de directorio relativos; canonicaliza la raíz efectiva; los nombres reservados `.tmp` / `.tmp-*` se tratan como ambiguos sin importar si son archivo, directorio o symlink.
- Pruebas negativas añadidas a `tests/nexo/continuity-contract.test.mjs`; **NOT YET EXECUTED** en estos commits. No declarar PASS ni proyectar el CI histórico de SHA `7a7f3ffa...`.
- Límite: las comprobaciones no eliminan TOCTOU ni excluyen writers no cooperativos. E2/E3 siguen UNKNOWN; E4 NOT READY; P01-G PENDING/UNKNOWN.
- Sin bootstrap real, sin creación de Continuity real, sin commissioning y sin efectos protegidos. `authorization: NOT_EVALUATED`; STOP; M0 INCOMPLETO.
- Detalle: [NCS_M0_BOOTSTRAP_PATH_AND_TEMP_ARTIFACT_GUARD_DELTA_2026-11-01.md](BUILD/NCS_M0_BOOTSTRAP_PATH_AND_TEMP_ARTIFACT_GUARD_DELTA_2026-11-01.md).

---

## DELTA — DECISIÓN DEL PROPIETARIO P01-A = L Y RECONCILIACIÓN ADVERSARIAL (2026-11-01)

- El propietario aprobó P01-A = **L**: Continuity M0 es persistencia operacional local con influencia acotada sobre el flujo de Nexo, sin establecer identidad, Constitución ni autoridad constitucional, y sin conceder por sí misma permiso para efectos protegidos.
- Esta decisión reemplaza la clasificación provisional U de P01-A. No convierte el store en dato inerte y no autoriza primera creación/publicación, commissioning ni efectos protegidos.
- Reconciliación del informe Qwen: su falta de acceso al HEAD actual no invalida evidencia previamente inspeccionada y ligada a SHA; tampoco permite proyectarla al HEAD actual sin verificar cambios. C1 tiene evidencia de API/fixtures y CI en SHA `7a7f3ffa56af116a4f7222d22ff7638c9b470f92`; C2–C4 conservan conclusiones estáticas acotadas, sin declarar cobertura universal.
- No se adoptan automáticamente cuotas/allowlists, hash chain, firma/attestation ni un workflow redundante como gates nuevos. Deben derivarse de una brecha concreta y falsable.
- P01-G permanece PENDING/UNKNOWN: falta cerrar objeto/ruta efectiva, estado previo/UNKNOWN, condiciones de primera escritura y exclusión verificable de escritores/launchers en la ventana concreta.
- P01-C/D OPEN/UNKNOWN; E2/E3 UNKNOWN; E4 NOT READY; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP; M0 INCOMPLETO.
- Detalle: [NCS_M0_P01_OWNER_DECISION_L_AND_QWEN_RECONCILIATION_2026-11-01.md](BUILD/NCS_M0_P01_OWNER_DECISION_L_AND_QWEN_RECONCILIATION_2026-11-01.md).
- Solo documentación; no runtime, tests, CI, bootstrap, Continuity real ni cambios del dispositivo.

---

## ANTECEDENTE SUPERADO — P01-A/P01-G: SEMÁNTICA OPERACIONAL DEL OBJETO CONTINUITY (2026-11-01)

> Esta nota conserva el análisis previo a la decisión del propietario P01-A = L. Su propuesta U y sus estados anteriores son históricos; prevalece el delta superior que registra L como DECIDED BY OWNER.

- Análisis incorporado en [NCS_M0_P01_CONTINUITY_OBJECT_AUTHORITY_SEMANTICS_DELTA_2026-11-01.md](BUILD/NCS_M0_P01_CONTINUITY_OBJECT_AUTHORITY_SEMANTICS_DELTA_2026-11-01.md), commit `dcaede387097e44d7304f5d149bbba2870a0141b`.
- Evidencia estática: Continuity contiene misiones, intentos, `doNotRepeat`, linaje de ejecuciones y `effectJournal`; afecta admisión, planificación, PREPARED y recuperación. No es dato inerte.
- En el código inspeccionado no establece una raíz/credencial constitucional ni evalúa autoridad de efectos: resultados relevantes mantienen `authorization: NOT_EVALUATED`, `redispatchAuthorized: false`; el owner no liquida efectos por una mera afirmación de resultado.
- Distinción propuesta para decisión del propietario: `L) podría significar persistencia operacional local con influencia acotada, pero sin establecer identidad/Constitución/autoridad ni permiso de efectos. Si `L) significa sin influencia operacional, el objeto no satisface esa definición.
- No se altera la elección previa del propietario `U` ni la decisión de mantener STOP. P01-A sigue U/OPEN/UNKNOWN; P01-G PENDING/UNKNOWN; primera creación STOP. La aprobación de la regla provisional no es autorización de escritura ni establece raíz legítima.

---

## DELTA — P01-B: SEPARACIÓN OPERACIONAL IMPLEMENTADA Y CI-VERIFICADA (2026-11-01)

- Reconciliación incorporada a [NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md](BUILD/NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md), commit `09c87f02edb3cf41baf8006476e26701ba26549c`.
- `bootstrapNexoContinuityStore()` acepta raíz/ruta relativa explícitas, no acepta `legacyMemory`, deriva el destino efectivo y devuelve resultado sin owner operacional. `continuity-contract.test.mjs` cubre esos límites y no-overwrite/preservación de estado ambiguo.
- `runNexoChronicleAppend()` bloquea `initializeContinuity: true` antes de abrir stores/admitir/ejecutar; `chronicle-runtime.test.mjs` y `entrypoint.test.mjs` verifican que no se creen stores ni se despache por la ruta combinada.
- Los cinco workflows CI y la suite local están registrados como PASS en SHA exacto `7a7f3ffa56af116a4f7222d22ff7638c9b470f92` en el handoff del 2026-11-01.
- **Límite:** esto demuestra la frontera de separación a nivel de API/fixtures y CI, no una invocación operacional de bootstrap en POCO ni la admisibilidad del entorno. RE-01/RE-02 siguen pendientes; P01-A/G, P01-C/D, P01-E/F y P01-H global siguen abiertos.
- Desambiguación obligatoria: P01-B de la matriz (separación operacional) tiene evidencia implementada/CI-verificada; B2/P01-B del Registro §10.6 conserva la decisión del propietario `C — NO SELECCIONAR TODAVÍA` sobre alternativa de aislamiento. No confundir ni sobrescribir una con otra.
- P-01 sigue OPEN/UNKNOWN; primera creación STOP; M0 INCOMPLETO; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; efectos protegidos STOP.

---

## DELTA — EVIDENCIA TERMUX EVALUADA CONTRA RE-01…RE-09 (2026-11-01)

- Nueva evidencia consolidada en [NCS_M0_TERMUX_E2_E3_OBSERVATION_DELTA_2026-11-01.md](BUILD/NCS_M0_TERMUX_E2_E3_OBSERVATION_DELTA_2026-11-01.md), commit `7af20f45fe6156784293485146d341295728a50a`.
- El checkout local quedó en `7dda703a`, limpio. `ps -A` mostró solo la shell y `ps` en esa captura; el formato previo `-o USER,...` no es compatible con el `ps` disponible.
- `$PREFIX/var/service` contiene definiciones `ssh-agent` y `sshd`; `sv/runsv/runsvdir` no están instalados, por lo que su estado efectivo no se pudo consultar. No se infiere que estén activos.
- `~/.termux/boot` no existe; `termux-job-scheduler --pending` informó `No jobs found`, aunque el scheduler está disponible; tres perfiles de shell revisados no contienen referencias relevantes. Todo ello es evidencia puntual/parcial, no prevención sostenida de nuevos lanzamientos.
- Evaluación exacta RE-01…RE-09 incorporada al delta. RE-03/RE-05/RE-07/RE-08/RE-09 tienen evidencia parcial; RE-01/RE-02/RE-04/RE-06 no están satisfechos o siguen UNKNOWN para una operación concreta. No declarar el entorno admisible.
- E2/E3 permanecen UNKNOWN; E4 NOT READY. P01-C/P01-D OPEN/UNKNOWN; P01-B no tiene PASS end-to-end; P01-A/P01-G PENDING/UNKNOWN; P01-E/P01-F/P01-H conservan estados previos.
- No repetir el inventario local de Termux ni el censo de callers. Siguiente trabajo: P01-A/G y P01-B sobre contratos existentes, sin bootstrap real ni creación de Continuity.

---

## DELTA — EVIDENCIA TERMUX Y LÍMITE ACTUAL DE WRITER/PATH (2026-11-01)

- Termux ya está **instalado y usado para pruebas locales** en el POCO; se corrige la nota previa que decía no presumir su instalación. El expediente actualizado es `BUILD/NCS_M0_POCO_TERMUX_RESTRICTED_EXECUTION_PROFILE_CANDIDATE_2026-11-01.md`.
- La inspección de código actual quedó registrada en `BUILD/NCS_M0_CONTINUITY_STORE_WRITER_AND_PATH_BOUNDARY_DELTA_2026-11-01.md`. El store concentra las escrituras Nexo examinadas y coordina participantes cooperativos; no excluye procesos que ignoren el lock ni resuelve symlink/path TOCTOU.
- La presencia de Termux, Node y tests PASS no acredita prevención de relanzamiento, inventario exhaustivo de writers ni control sostenido de la ventana. E2/E3 siguen UNKNOWN; E4 NOT READY.
- No repetir el inventario de callers ya registrado en P01/E3. No crear store real, no ejecutar bootstrap, no publicar Continuity ni efectos protegidos.
- P01-C/P01-D OPEN/UNKNOWN; P01-A/P01-G PENDING/UNKNOWN; D0/D1/D2/D3 OPEN; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; M0 INCOMPLETO.

---

## DELTA — HANDOFF DE CONTINUIDAD PUBLICADO (2026-11-01)

- Handoff operativo creado: [NCS_NEXT_CHAT_2026-11-01_CONTINUITY_STORE_CI_PASS.md](HANDOFF/NCS_NEXT_CHAT_2026-11-01_CONTINUITY_STORE_CI_PASS.md), commit `f0b090ac360ebdbd7e4e4b362c075b13b5691059`.
- Registra el cierre de la discrepancia de pruebas lock-aware con evidencia local y los cinco workflows CI PASS sobre SHA `7a7f3ffa56af116a4f7222d22ff7638c9b470f92`, además de los límites que mantienen M0 INCOMPLETO.
- La delta de validación técnica precedente se registró en el commit STATUS `caa0653a649eac676b34f81733e499147e2bfd7a`.
- Este commit es documental; no altera runtime, tests ni workflows. PR #110 sigue OPEN / DRAFT / NOT MERGED.

---

## DELTA — CONTINUITY STORE: LOCK-AWARE READS, TERMUX COPYFILE_EXCL Y CI PASS (2026-11-01)

### SHA y cambios
- Rama: `ncs-lumina-decoupling-2026-10-29`; PR #110 continúa OPEN / DRAFT / NOT MERGED.
- SHA de código validado: `7a7f3ffa56af116a4f7222d22ff7638c9b470f92`.
- El commit `38990a7a` sustituyó la publicación por hardlink en `src/nexo/core/continuity-store.mjs` por `copyFile(..., COPYFILE_EXCL)`, que conserva no-overwrite en Termux, donde `fs.link` devolvió EACCES. `loadCurrent()` adquiere el lock del store para coordinar lectores cooperativos con la publicación.
- El commit `7a7f3ffa` modifica solo `tests/nexo/continuity-store.test.mjs`: alinea las expectativas con la semántica lock-aware. Bajo lock stale/live o release bloqueado, las pruebas ya no esperan una lectura que ignore el lock; verifican el error de lock o leen bytes crudos solo como observación de fixture. No modifica runtime.
- Merge local fast-forward confirmado por el propietario; HEAD y FETCH_HEAD coincidían en `7a7f3ffa`; `git status --short` vacío.

### Evidencia local exacta
- `node tests/nexo/continuity-store.test.mjs`: PASS, ejecutado dos veces en el SHA `7a7f3ffa`.
- `npm test`: PASS completo en el mismo SHA; el proceso llegó al prompt sin errores. Últimas pruebas observadas: Continuity service options input guard y Open Loops bounded read-only projection/privacy/UNKNOWN linkage.

### Evidencia CI exacta — los cinco workflows SUCCESS en el SHA indicado
- [Nexo — bounded mission admission and restart continuity](https://github.com/snowdenxrp/aldea-ia/actions/runs/41362046792) — SUCCESS.
- [Nexo M0 — integrated acceptance regression](https://github.com/snowdenxrp/aldea-ia/actions/runs/41362046788) — SUCCESS.
- [NCS Lúmina Decoupling Validation](https://github.com/snowdenxrp/aldea-ia/actions/runs/41362046842) — SUCCESS.
- [Nexo — STEP 4 semantic validation](https://github.com/snowdenxrp/aldea-ia/actions/runs/41362046791) — SUCCESS.
- [Nexo — STEP 5 outcome classification](https://github.com/snowdenxrp/aldea-ia/actions/runs/41362046808) — SUCCESS.
- Los cinco registros devuelven `head_sha=7a7f3ffa56af116a4f7222d22ff7638c9b470f92`, `status=completed`, `conclusion=success`.

### Límites y estado que NO cambian
- `COPYFILE_EXCL` protege frente a reemplazo de destino existente, pero no ofrece publicación atómica visible a lectores externos que no cooperen con el mismo lock. No se afirma fsync, durabilidad ante pérdida de energía, protección frente a escritores arbitrarios/no cooperativos ni cierre de TOCTOU global.
- El hardlink no está disponible en el entorno Termux probado (EACCES). La prueba de APIs filesystem no autoriza symlink como sustituto; no se selecciona symlink por su riesgo de resolución/escape de ruta.
- Evidencia Termux/Node disponible y pruebas ejecutadas en Termux no demuestran exclusión de todos los writers/launchers ni el control del entorno de primera publicación. E2/E3 permanecen UNKNOWN; E4 NOT READY.
- No se ejecutó bootstrap real, primera creación/publicación de Continuity, ni efectos protegidos. No se creó una Continuity operacional.
- PR #110 sigue OPEN / DRAFT / NOT MERGED; no se fusionó.
- Estado global: **NCS M0 INCOMPLETO**. D0/D1/D2/D3 y los pendientes FB/P-01/P-05 permanecen según sus registros; raíz legítima PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; `ROOT_READY` no habilitado; primera publicación y efectos protegidos STOP.
- Esta delta registra PASS de implementación/pruebas/CI en un SHA; no declara cierre global de M0 ni altera autoridad operacional.

---

## DELTA — CANDIDATO CONCRETO PARA E2/E3 DEL POCO (2026-11-01)

- Se creó el perfil `BUILD/NCS_M0_POCO_TERMUX_RESTRICTED_EXECUTION_PROFILE_CANDIDATE_2026-11-01.md`.
- Recomendación técnica: evaluar Termux + Node.js, invocación manual en primer plano y destino dentro del sandbox privado de Termux. No es una selección ratificada ni prueba del entorno.
- Se reutiliza el objetivo ya identificado: POCO X7 Pro / Android. El último estado registrado indicaba que Nexo M1 estaba instalada; el mecanismo M0 de lanzamiento seguía sin configurar/verificar. No se presume que Termux esté instalado ahora.
- Precondiciones propuestas: sin Termux:Boot/Widget/Float, servicios, jobs, cron, Tasker ni relanzadores; sin procesos/sesiones adicionales; destino privado no compartido con M1; Verified Boot green, bootloader bloqueado y ausencia de root; entrypoint dedicado que termine antes de cualquier admisión o efecto.
- E2 y E3 permanecen UNKNOWN hasta obtener evidencia del dispositivo y del modo de lanzamiento real. E4 NOT READY.
- No se instalaron herramientas, no se ejecutaron comandos del POCO, no se seleccionó ruta real, no se creó Continuity y no se ejecutó bootstrap.
- Próximo paso: confirmar el estado actual de Termux en el POCO y, si no está instalado, preparar su instalación oficial antes de recopilar evidencia E2/E3. La instalación no se declara realizada ni se infiere de la autorización técnica.

Gates: M0 INCOMPLETO; raíz legítima PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; `ROOT_READY` no habilitado; primera publicación y efectos protegidos STOP.

---
## DELTA — FRONTERA NEXO/LÚMINA IMPLEMENTADA Y VALIDADA; SIGUIENTE BLOQUE M0 (2026-11-01)

### Autorización y estado del trabajo

- Se aplica la autorización del propietario del 2026-11-01 para cambios técnicos, pruebas y CI necesarios para terminar M0. `D1-IMPLEMENTATION` queda **AUTORIZADA PARA EL TRABAJO TÉCNICO M0**; esto no cambia `authorization: NOT_EVALUATED` como gate de autoridad operacional.
- Rama: `ncs-lumina-decoupling-2026-10-29`; PR [#110](https://github.com/snowdenxrp/aldea-ia/pull/110) sigue OPEN / DRAFT / NOT MERGED.
- HEAD actual de trabajo: `b83534356bac4f398b6d25ff29f4564da0b7cff9`.

### Implementación observada

1. El protocolo genérico de efectos vive en `src/shared/effect-adapter.mjs`; `src/nexo/effect-adapter.js` conserva la API Nexo como re-export. Nexo y Lúmina no importan entre sí para usar esta implementación neutral.
2. `src/lumina/simulation-adapter.mjs` importa la capa compartida, conserva `luminaSimulationRevision` y mantiene `luminaEffectJournal` dentro del objeto de simulación. Ya no acepta journal externo ni callback de persistencia inyectado.
3. `src/lumina/runtime-bridge.mjs` quedó como módulo retirado sin exports. Se eliminaron sus pruebas de integración con memoria/journal Nexo; las pruebas propias del runtime Nexo permanecen.
4. `scripts/nexo-repair-protocol.mjs`, preparación, settlement y verificación ya no importan directamente `src/lumina` ni `scripts/simulate.mjs`. Sus capacidades de lectura/escritura del estado de simulación y su adaptador se inyectan desde un composition helper exclusivo de tests; las entrypoints públicas siguen bloqueadas por Option A.
5. El guard recorre como raíces independientes todos los módulos `src/nexo`, `scripts/nexo*.mjs` y `src/lumina`. Detecta dependencias estáticas relativas hacia el otro dominio y hacia los launchers Lúmina.
6. `tests/nexo/assistants-runtime-cli.test.mjs` verifica que el launcher Lúmina no invoque Nexo ni cree Continuity, incluso con el antiguo flag de reparación; la memoria Nexo heredada se conserva como dato opaco sin reescritura.

### Evidencia CI ligada a SHA

- HEAD `b83534356bac4f398b6d25ff29f4564da0b7cff9`:
  - [NCS Lúmina Decoupling Validation](https://github.com/snowdenxrp/aldea-ia/actions/runs/41281318585) — SUCCESS; regresión focalizada y suite completa `npm test`.
  - [Nexo M0 — repair settlement crash cuts](https://github.com/snowdenxrp/aldea-ia/actions/runs/41281318605) — SUCCESS.
  - [STEP 4 semantic validation](https://github.com/snowdenxrp/aldea-ia/actions/runs/41281318589) — SUCCESS.
  - [STEP 5 outcome classification](https://github.com/snowdenxrp/aldea-ia/actions/runs/41281318630) — SUCCESS.
- SHA `c5a4b9520014003c6cde20fbad98e0d53c27a039`:
  - [Nexo M0 — integrated acceptance regression](https://github.com/snowdenxrp/aldea-ia/actions/runs/41281084398) — SUCCESS; los seis grupos del job, incluidos Continuity, Chronicle, crash cuts/owner recovery y verificación, finalizaron correctamente.
- SHA `00441baa5ef844ea4c0f0bdcf6ca091544af38ba`:
  - [Nexo M0 — effect and settlement contract regressions](https://github.com/snowdenxrp/aldea-ia/actions/runs/41280959645) — SUCCESS.
- No atribuir el SANY PASS anterior del SHA `36c4d119...` al HEAD actual; no se modificó el modelo TLA en este bloque.

### Alcance exacto del cierre parcial

- **PASS:** desacoplamiento estático Nexo/Lúmina en los grafos fuente inspeccionados por el guard; adaptador de simulación con journal propio y sin callback externo; pruebas de launcher; suite completa y workflows indicados.
- **No equivale a:** aislamiento absoluto frente a imports dinámicos computados/aliases no relativos, garantía de filesystem, autoridad de raíz, exclusión ambiental de todos los writers, bootstrap real ni efectos protegidos.
- No se ejecutaron comandos en el POCO, instalaciones, primera publicación de Continuity ni commissioning.

### Siguiente bloque de cierre M0

- Retomar la ruta ya documentada de FB-01/FB-03/FB-04 y P-01: legitimidad de raíz y aplicabilidad del destino real, más evidencia E2/E3 del mecanismo de lanzamiento y control de writers del POCO X7 Pro.
- Reutilizar `NCS_M0_POCO_E2_E3_EVIDENCE_GAP_2026-10-29.md` y el protocolo D3; no repetir censos ni auditorías cerradas.
- E2/E3 siguen UNKNOWN; E4 NOT READY; P-01 y P01-B siguen OPEN/UNKNOWN; P-05 no ratificada; D0–D3 continúan abiertos según sus registros.
- `authorization: NOT_EVALUATED`; raíz legítima PENDING/UNKNOWN; `ROOT_READY` no habilitado; primera publicación y efectos protegidos STOP. **NCS M0 sigue INCOMPLETO.**

---

## DELTA — AUTORIZACIÓN DEL PROPIETARIO PARA CIERRE TÉCNICO NCS M0 (2026-11-01)

El propietario autorizó expresamente: “Queda autorizado todo lo que sea para terminar M0”.

### Alcance de la autorización

- Quedan autorizados los cambios necesarios de implementación en runtime, contratos, entrypoints, adaptadores, pruebas, guardas, workflows de CI y documentación para cerrar los criterios de salida NCS M0.
- Quedan autorizadas la ejecución de pruebas automatizadas, validaciones locales disponibles y workflows/CI necesarios para obtener evidencia ligada al SHA exacto.
- Queda autorizado continuar y corregir PR #110 y otros cambios acotados de la rama M0, preservando historial, migraciones legacy y trazabilidad.
- No se requiere pedir una autorización repetida para cada decisión técnica ordinaria dentro del alcance M0. Las decisiones de autoridad/propietario siguen reservadas al propietario.

### Límites que esta autorización NO modifica

- No establece por sí misma una raíz criptográfica legítima ni cambia su estado PENDING/UNKNOWN.
- No convierte authorization: NOT_EVALUATED en una autorización operacional ni habilita ROOT_READY.
- No autoriza a inferir una ceremonia de génesis, seleccionar hardware/clave, inventar una identidad raíz, ni declarar válida una raíz no demostrada.
- No se considera evidencia de que el entorno POCO X7 Pro/Android esté configurado, que E2/E3 estén resueltos, ni que los escritores/relanzadores relevantes estén excluidos.
- No equivale a ejecutar la primera publicación real de Continuity ni efectos protegidos. Esas operaciones continúan sujetas a sus precondiciones verificables y al estado de autoridad correspondiente.
- No se harán cambios destructivos ni se eliminará el comportamiento de migración legacy por conveniencia.

### Directiva de ejecución

1. Continuar desde el HEAD actual de PR #110 y la ruta M0 ya documentada; no repetir auditorías cerradas.
2. Resolver la frontera Lúmina/Nexo en el alcance ya identificado y añadir pruebas negativas que impidan su regresión.
3. Reconciliar los cambios con los gates FB-01…FB-07, D0…D3 y P-01/P-05; no declarar cierres por documentación o inferencia.
4. Ejecutar las pruebas pertinentes y CI especializado sobre cada SHA candidato; registrar SHA, workflow, run y resultado exacto.
5. Mantener UNKNOWN-STOP: cualquier condición de raíz, entorno, escritor o resultado no demostrada permanece UNKNOWN/BLOCKED.
6. Actualizar este STATUS y el handoff canónico después de cada bloque verificable.

**Estado al emitir esta delta:** PR #110 OPEN / DRAFT / NOT MERGED; HEAD e5add4d3984e5d4d02b5fc657bf174b197d124e2. La autorización amplía el permiso de trabajo técnico, no la evidencia ni el estado operacional. NCS M0 sigue INCOMPLETO hasta satisfacer y demostrar todos sus criterios de salida.

---
## DELTA — GUARD DE GRAFO: ROOTS NEXO CLASIFICADAS Y REGRESIÓN PASS (2026-10-31)

- Se corrigió el hallazgo de cobertura: `tests/nexo/m0-import-graph-guard.test.mjs` ahora descubre todos los archivos `scripts/nexo*.mjs` presentes y compara el inventario real con cuatro categorías explícitas: roots de producto, wrappers de reparación gated, módulos internos de reparación y gate utility. Un nuevo archivo `scripts/nexo*.mjs` sin clasificar hace fallar la prueba.
- Se añadieron como roots Nexo `scripts/nexo-continuity.mjs` y `scripts/nexo-runtime-session.mjs`, además de `scripts/nexo.mjs` y `scripts/nexo-chronicle-session.mjs`. Los roots Lúmina siguen siendo `scripts/assistants.mjs` y `scripts/simulate.mjs`.
- Los tres wrappers públicos de reparación tienen una política propia: solo pueden importar el gate y el protocolo interno; la prueba conductual separada verifica que el gate se ejecuta antes de leer argumentos/dependencias.
- SHA exacto probado: `4f76e5d4879109bdb75c2f84504e9bff42624b71`. Workflow [NCS Lúmina Decoupling Validation](https://github.com/snowdenxrp/aldea-ia/actions/runs/41270387003) — **SUCCESS**; pasos de regresión focalizada y suite completa `npm test` completados. En el mismo SHA, STEP 4 y STEP 5 también reportaron SUCCESS: [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/41270386955), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/41270386968). Los workflows M0 core contracts y SANY del SHA anterior `36c4d119...` no se atribuyen a este SHA nuevo.
- Límite residual del guard: recorre imports/reexports y `import()` con specifier literal y dependencias relativas resolubles; no prueba imports dinámicos computados ni aliases no relativos. La clasificación completa se refiere a los módulos `scripts/nexo*.mjs` del árbol actual, no a todo módulo futuro fuera de ese patrón.
- PR #110 sigue OPEN / DRAFT / NOT MERGED. El commit documental posterior al CI del SHA `0a48acae...` y esta corrección de código quedan en la misma rama; el HEAD de código validado es el SHA indicado arriba.
- Estado global sin cambio: **NCS M0 INCOMPLETO**; `authorization: NOT_EVALUATED`; raíz PENDING/UNKNOWN; primera publicación y efectos protegidos STOP. Esta mejora del guard no cierra gates de bootstrap, autoridad ni Continuity.

---

## DELTA — REVISIÓN ACOTADA DEL GUARD DE GRAFO: COBERTURA DE ROOTS NO EXHAUSTIVA (2026-10-31)

- Revisión del diff de PR #110 posterior al CI PASS: el test `tests/nexo/m0-import-graph-guard.test.mjs` recorre imports relativos estáticamente resolubles desde cinco roots declaradas. La política funciona para esas roots en el SHA de código `36c4d1191ba9b5d670e18799f8fe7ca475c1855d`.
- Hallazgo: `classifiedRoots.size === productRoots.length` solo detecta duplicados dentro de la lista; **no demuestra que el inventario de roots esté completo** ni detecta automáticamente un nuevo entrypoint Nexo/Lúmina no clasificado. El scanner tampoco resuelve imports computados ni aliases no relativos. Por tanto, el guard no debe describirse como cobertura exhaustiva del grafo de producto.
- Este hallazgo **no invalida** los tres workflows PASS del SHA `36c4d1191ba9b5d670e18799f8fe7ca475c1855d`; limita la conclusión a las cinco roots y dependencias relativas resolubles cubiertas por el test.
- El commit `0a48acae9a640b6218d8f18e8e921fc3ee77cbc9` solo actualizó este STATUS. No hay workflows asociados a ese commit documental; no atribuirle CI nuevo. PR #110 sigue OPEN / DRAFT / NOT MERGED.
- Próxima corrección técnica acotada: hacer que el test descubra o inventarie explícitamente todos los entrypoints ejecutables del producto, clasifique también los wrappers/gates internos que deben permanecer accesibles, y falle ante roots nuevas sin política. Mantener separados los grafos Nexo y Lúmina y declarar los límites de resolución de imports. Después ejecutar CI sobre el nuevo SHA.
- Estado global sin cambio: **NCS M0 INCOMPLETO**; `authorization: NOT_EVALUATED`; raíz PENDING/UNKNOWN; primera publicación y efectos protegidos STOP. No se amplía autoridad ni se fusiona PR.

---

## DELTA — EXCLUSIÓN DE EFECTOS LÚMINA EN NCS M0: IMPLEMENTACIÓN Y CI PASS (2026-10-31)

- Rama de trabajo: `ncs-lumina-decoupling-2026-10-29`; PR [#110](https://github.com/snowdenxrp/aldea-ia/pull/110), base `ncs-clean-architecture`; HEAD exacto validado: `36c4d1191ba9b5d670e18799f8fe7ca475c1855d`.
- PR #110 permanece **OPEN / DRAFT / NOT MERGED**. Esta delta registra cambios dentro de esa rama; no promueve ni fusiona el PR.
- Implementación: se añadió `scripts/nexo-m0-gate.mjs`; las APIs públicas `runNexoRepairSession`, `runNexoRepairOnce` y `dispatchPreparedRepair` devuelven bloqueo `NEXO_M0_OPTION_A_EFFECT_EXCLUDED` antes de acceder a argumentos/dependencias. La ruta `runNexoRuntimeRepairSession` conserva su gate preexistente.
- El protocolo operativo de reparación quedó separado en `scripts/nexo-repair-protocol.mjs` para conservar pruebas del protocolo. Las pruebas internas ahora importan ese módulo directamente; esto no lo convierte en una frontera de seguridad contra cualquier importador con acceso al repositorio.
- Se trasladaron `executeLuminaNexoStep` a `src/lumina/runtime-bridge.mjs` y el adaptador a `src/lumina/simulation-adapter.mjs`; `src/nexo/runtime.js` deja de importar el adaptador y de exportar el puente Lúmina. Se eliminó `src/nexo/simulation-adapter.js`.
- Se añadieron `tests/nexo/m0-effect-exclusion.test.mjs` y `tests/nexo/m0-import-graph-guard.test.mjs`; se migraron las pruebas de protocolo/runtime/adaptador afectadas y se registraron en `npm test`.
- **CI PASS ligado al HEAD exacto anterior**:
  - [Nexo — M0 non-authority core contracts](https://github.com/snowdenxrp/aldea-ia/actions/runs/41270005016) — SUCCESS.
  - [Nexo AB104.598 TLA SANY Gate](https://github.com/snowdenxrp/aldea-ia/actions/runs/41270005019) — SUCCESS.
  - [NCS Lúmina Decoupling Validation](https://github.com/snowdenxrp/aldea-ia/actions/runs/41270005046) — SUCCESS; el job completó regresión focalizada y suite completa del repositorio.
- **Alcance de lo demostrado:** las tres API públicas bloqueadas no leen los argumentos instrumentados ni tocan dependencias en las pruebas; las pruebas de protocolo preservan el flujo interno; el grafo recursivo de los entrypoints de producto clasificados satisface las políticas declaradas. No se afirma aislamiento frente a código arbitrario que importe directamente el módulo de protocolo, ni frente a adaptadores genéricos compuestos externamente.
- **No demostrado / no incluido:** aislamiento absoluto de módulos, eliminación de todo vocabulario/acción Lúmina del dominio Nexo, seguridad frente a cualquier importador, autoridad de raíz, exclusión de escritores Continuity, TOCTOU, entorno operativo POCO, bootstrap real o efectos protegidos.
- **Estado global sin cambio:** NCS M0 **INCOMPLETO**; gates D0/D1/D2/D3 y los pendientes ambientales/de raíz continúan según sus estados canónicos; `authorization: NOT_EVALUATED`; raíz legítima PENDING/UNKNOWN; primera publicación y efectos protegidos STOP. CI PASS de esta rama no cierra esos gates.
- **Siguiente paso:** revisión independiente y acotada del diff de PR #110 contra la base, en especial de los nuevos módulos y el guard de grafo. No repetir el inventario previo. Resolver cualquier hallazgo concreto y volver a ejecutar CI sobre el SHA resultante. No fusionar ni declarar M0 cerrado por esta validación.

---

## DELTA — FB-01 CONTRATO DE BOOTSTRAP VALIDADO; GATE AMBIENTAL AÚN ABIERTO (2026-10-29)

- En el SHA de código `86e73525f8c63e143b5860d77f0d191e54213976`, el workflow integrado M0 pasó los tests de contrato/store de Continuity y el test de migración legacy. Evidencia: [integrated acceptance regression](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618309), [bounded admission/restart](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618189).
- Esto valida el contrato automatizado de la API dedicada presente en `src/nexo/core/continuity-service.mjs`: root absoluto + ruta relativa, destino derivado, rechazo de `legacyMemory`, no devolución de owner y stops de preflight probados. No se ejecutó bootstrap real.
- **FB-01 no se cierra globalmente:** legitimidad de la raíz y aplicabilidad de la raíz/destino reales siguen PENDING/UNKNOWN. La carrera TOCTOU del preflight y la exclusión frente a writers no cooperativos tampoco están resueltas; permanecen FB-03/FB-04 OPEN/UNKNOWN.
- Próxima ruta: no volver a auditar el contrato ni repetir los tests ya pasados; avanzar con la evidencia ambiental E2/E3 y la decisión explícita sobre raíz/entorno restringido. Termux + Node.js sigue siendo candidato, no instalación ni entorno demostrado.
- Sin comandos del POCO, instalaciones, bootstrap real ni efectos protegidos. Global **M0 INCOMPLETO**; E2/E3 UNKNOWN; E4 NOT READY; `authorization: NOT_EVALUATED`; primera publicación STOP.

---

## DELTA — FB-02 CERRADO CON EVIDENCIA CI Y REVISIÓN DEL LÍMITE PÚBLICO (2026-10-29)

- **FB-02: PASS / CERRADO** para el alcance “no combinar inicialización de Continuity y operación Chronicle en una misma invocación”.
- SHA de código probado: `86e73525f8c63e143b5860d77f0d191e54213976`. La revisión confirmó que `runNexoChronicleAppend` valida la forma de entrada y aplica el guard antes de validar/abrir stores o ejecutar el flujo; el wrapper `scripts/nexo-chronicle-session.mjs` solo pasa opciones a esa API; `tests/nexo/entrypoint.test.mjs` comprueba tanto el CLI como la llamada directa a la API y el código de bloqueo.
- Evidencia PASS, todo en el SHA probado: [integrated acceptance regression](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618309), [Chronicle native vertical](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618133), [bounded mission admission/restart](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618189), [deterministic persistence](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618328), [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618177), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618334).
- El código de runtime probado no cambió después del SHA validado; los commits posteriores son actualizaciones documentales. La migración legacy se preserva. No se conectó el bootstrap dedicado a un launcher.
- **No confundir este cierre con FB-01 ni con el cierre de M0:** FB-01 sigue OPEN/UNKNOWN; TOCTOU/exclusión de escritores no quedan demostrados por FB-02; FB-03/FB-04 OPEN/UNKNOWN; FB-06/FB-07 OPEN; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; E4 NOT READY; `authorization: NOT_EVALUATED`; primera publicación operacional y efectos protegidos STOP. Global **M0 INCOMPLETO**.
- No se ejecutaron bootstrap real, comandos del POCO, instalaciones ni efectos protegidos.

---

## DELTA — FB-02 VALIDACIÓN CI PASS CON SHA EXACTO (2026-10-29)

- SHA validado: `86e73525f8c63e143b5860d77f0d191e54213976` (rama `ncs-clean-architecture`).
- Workflow integrado **PASS**: [Nexo M0 — integrated acceptance regression](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618309). Los cinco pasos del job terminaron en success: Continuity, reconstrucción/transición protegida, Chronicle/runtime/entrypoints, crash cuts/owner recovery y verificación/clasificación.
- Workflows especializados también **PASS en el mismo SHA**: [Chronicle native vertical](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618133), [bounded mission admission and restart continuity](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618189), [deterministic persistence](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618328), [STEP 4 semantic validation](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618177), [STEP 5 outcome classification](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618334).
- La ejecución reveló fixtures antiguos que aún esperaban bootstrap combinado + append en una invocación. Se corrigieron para exigir bloqueo de FB-02 y para inicializar Continuity de forma independiente en los casos normales; se conserva la migración legacy. Los tests de entrada/recursos ahora verifican no-dispatch y ausencia de escritura de misión en entradas bloqueadas.
- Commits de corrección de fixtures/runtime: `0d5b29169d7c4a4bd6055d44eb8e4991b2f07f6c`, `851cc7ec794a5fb2fac2dcae852c182a6fb67051`, `6e32bcfb15c460e3a27088f7dd411ef78ec861f6`, `de22a7c91bbfa2014b7d651432263306e53ded0c`, `86e73525f8c63e143b5860d77f0d191e54213976`.
- **Clasificación:** evidencia de pruebas y CI para FB-02 = PASS en el SHA indicado. No se cierra automáticamente FB-01 ni otros gates. FB-02 permanece abierto solo hasta completar la revisión final de su contrato/callers y registrar el cierre formal; no hay evidencia de resolución de TOCTOU/exclusión de escritores.
- Sin ejecución de bootstrap real, comandos del POCO, instalaciones ni efectos protegidos. Sin publicación operacional. Estado global **M0 INCOMPLETO**; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; E4 NOT READY; `authorization: NOT_EVALUATED`; efectos protegidos STOP.

---

## DELTA — HANDOFF COMPLETO DE CONTINUIDAD M0 (2026-10-29)

- Handoff preparado para relevo de chat: [NCS_NEXT_CHAT_2026-10-29_COMPLETE_M0_CONTINUITY.md](HANDOFF/NCS_NEXT_CHAT_2026-10-29_COMPLETE_M0_CONTINUITY.md), commit `49b33424697f3878fd6ba4b30bb6a508879e0a70`.
- Punto de continuación: revisión acotada del cambio FB-02 y sus fixtures; no repetir el mapa estático del bypass ni auditorías ya documentadas.
- FB-02 runtime commit `96f2095b76499eea5457443887ad4288380a51f3`; test commit `0750fe48d7d3df336c09c6a003b806416887ec95`. Tests/CI no ejecutados; cambios aún no validados.
- Gates preservados: **M0 INCOMPLETO**; FB-01/FB-02 OPEN/UNKNOWN hasta evidencia; FB-03/FB-04 OPEN/UNKNOWN; P-01 OPEN/UNKNOWN; P01-B=C — NO SELECCIONAR TODAVÍA; P-05 NO RATIFICADA; D0–D3 OPEN; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; E4 NOT READY; `authorization: NOT_EVALUATED`; primera publicación real y efectos protegidos STOP.

---

## DELTA — FB-02: BLOQUEO DE BOOTSTRAP + OPERACIÓN EN LA MISMA INVOCACIÓN (2026-10-29)

- Cambio autorizado por el propietario: `src/nexo/application/chronicle-append.mjs` bloquea `initializeContinuity: true` antes de abrir stores, inicializar, admitir misión o ejecutar pasos, con `NEXO_M0_CONTINUITY_BOOTSTRAP_OPERATION_SEPARATION_REQUIRED`.
- La protección está en el caso de uso público, no solo en el wrapper CLI. Se añadieron pruebas al archivo `tests/nexo/entrypoint.test.mjs` para CLI/API directa y ausencia de escrituras; los fixtures normales preparan Continuity y Chronicle por separado.
- Runtime commit: `96f2095b76499eea5457443887ad4288380a51f3`. Pruebas CLI/API directa: `d154cf257a54c288c55ac2cc5ea49266fba986e5`; ajuste de import del fixture: `0750fe48d7d3df336c09c6a003b806416887ec95`. Handoff actualizado: [NCS_NEXT_CHAT_2026-10-29_FB02_SEPARATE_BOOTSTRAP_OPERATION.md](HANDOFF/NCS_NEXT_CHAT_2026-10-29_FB02_SEPARATE_BOOTSTRAP_OPERATION.md), commit `d07b2f001ca3a19c32cf0ee3a9e15a3b0c329e07`.
- No se ejecutaron pruebas ni CI/Actions, no se ejecutó bootstrap real ni comandos del POCO. Revisión estática de diffs realizada; estado de checks consultado para `0750fe48d7d3df336c09c6a003b806416887ec95` sin checks reportados. Esto no es PASS. El código es candidato implementado, no validado.
- Se preservó la ruta de migración legacy y no se conectó el bootstrap dedicado a un launcher. El guard no resuelve la carrera TOCTOU ni prueba exclusión de escritores.
- Gates: **M0 INCOMPLETO**; FB-02 sigue OPEN/UNKNOWN hasta PASS validado; FB-01 pendiente de validación; FB-03/FB-04 OPEN/UNKNOWN; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; E4 NOT READY; `authorization: NOT_EVALUATED`; publicación real y efectos protegidos STOP.

---

## DELTA — RUTA MÍNIMA DE CIERRE M0 SIN REPETIR AUDITORÍAS (2026-10-29)

- Nuevo artefacto: [NCS_M0_MINIMAL_CLOSURE_ROUTE_2026-10-29.md](BUILD/NCS_M0_MINIMAL_CLOSURE_ROUTE_2026-10-29.md), commit `23cab15454c5a73b725303f2d0ad04de8170db24`.
- Reutiliza la trazabilidad NC-01/NC-02, el mapa estático de no-bypass y la brecha E2/E3 ya documentados. No se repitió el censo de código ni la auditoría de legacy/persistencia.
- Ordena la ruta de cierre por FB-01 → FB-02 → FB-03/FB-04 → FB-05 → FB-06/FB-07, separando trabajo técnico, decisión del propietario y evidencia de ejecución. No afirma que ningún gate esté cerrado.
- Sin cambios ejecutables: no runtime/tests/workflows modificados; no tests, CI/Actions, comandos del POCO, bootstrap real ni efectos protegidos.
- Gates preservados: **M0 INCOMPLETO**; FB-01/FB-02 OPEN/UNKNOWN; FB-03/FB-04 OPEN/UNKNOWN; FB-06/FB-07 OPEN; P01-B=C — NO SELECCIONAR TODAVÍA; P-05 NO RATIFICADA; D0–D3 OPEN; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; E4 NOT READY; `authorization: NOT_EVALUATED`; primera creación operativa y efectos protegidos STOP.

---

## DELTA — BRECHA E2/E3 DEL POCO ACOTADA SIN REPETIR EL CENSO (2026-10-29)

- Nuevo artefacto: [NCS_M0_POCO_E2_E3_EVIDENCE_GAP_2026-10-29.md](BUILD/NCS_M0_POCO_E2_E3_EVIDENCE_GAP_2026-10-29.md), commit `b839cb44d6c44d5548305de1c25d0ab25b46b2e1`.
- Reutiliza los datos ya conocidos: POCO X7 Pro/Android es el destino previsto; la app Nexo M1 instalada no demuestra ser lanzador del bootstrap M0; el mecanismo de lanzamiento del bootstrap sigue sin configurar/verificar.
- E2 sigue UNKNOWN porque no hay evidencia de control que detenga todos los writers/launchers e impida relanzamientos durante toda la ventana. E3 sigue UNKNOWN porque no se ha establecido qué entrypoints del repositorio están instalados/invocables en el POCO ni cuál es el modo real de lanzamiento. Observaciones previas de procesos/paquetes fueron parciales y no se elevan a prueba.
- La brecha concreta ya no es otro censo de código: falta identificar el mecanismo de lanzamiento real, su capacidad de relanzamiento, el control para bloquearlo y la evidencia observable de que permanece activo. No ejecutar comandos del dispositivo ni instalar/configurar software para resolverlo sin autorización específica.
- Gates sin cambio: **M0 INCOMPLETO**; E2/E3 UNKNOWN; E4 NOT READY; FB-01/FB-02 OPEN/UNKNOWN; P01-B=C — NO SELECCIONAR TODAVÍA; P-05 NO RATIFICADA; D0–D3 OPEN; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP.

---

## DELTA — CRITERIO NEGATIVO NC-01/NC-02 PARA NO-CONTINUATION (2026-10-29)

- Trazabilidad actualizada: [NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md](BUILD/NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md), criterio NC-01/NC-02.
- La brecha FB-01/FB-02 permanece: el grafo estático previamente registrado demuestra una ruta Chronicle que puede inicializar Continuity y continuar a admisión/ejecución en la misma invocación; el no-bypass end-to-end no está demostrado.
- NC-01/NC-02 es criterio documental, no prueba implementada ni ejecutada. No se modificaron runtime, tests ni workflows; no se ejecutaron tests, CI/Actions, bootstrap real ni efectos protegidos.
- No repetir el mapa estático salvo evidencia nueva contradictoria. Próximo trabajo permitido sin autorización adicional: evidencia documental concreta de E2/E3 del entorno POCO X7 Pro/Android, reutilizando el protocolo D3 existente; no seleccionar aislamiento por inferencia.
- Gates sin cambio: **M0 INCOMPLETO**; FB-01/FB-02 OPEN/UNKNOWN; P01-B=C — NO SELECCIONAR TODAVÍA; P-05 NO RATIFICADA; FB-03/FB-04 OPEN/UNKNOWN; FB-06/FB-07 OPEN; D0–D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA fuera del alcance limitado; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; E4 NOT READY; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP.

---

## DELTA — MAPA ESTÁTICO DE LLAMADAS Y BRECHA NO-BYPASS FB-01/FB-02 (2026-10-29)

Alcance: lectura estática de los archivos actuales en la rama `ncs-clean-architecture`. No se ejecutaron pruebas, CI/Actions, runtime, bootstrap ni efectos protegidos. Esta delta no cambia ningún gate.

### Mapa de llamadas observado

1. **API dedicada propuesta, sin caller operacional conocido**
   - `src/nexo/core/continuity-service.mjs` exporta `bootstrapNexoContinuityStore({ root, relativePath, lockDeadline?, lockWaitMs? })`.
   - Deriva `filePath` desde raíz absoluta + ruta relativa, rechaza opciones extra (incluido `legacyMemory`), inspecciona el padre/temporales conocidos y llama `store.initialize(emptySnapshot())`.
   - Devuelve resultado + destino; no llama a `openNexoContinuityOwner`, no construye owner y termina ahí.
   - `scripts/nexo-continuity.mjs` solo reexporta ambas APIs. La búsqueda estática en los entrypoints examinados no encontró una llamada a `bootstrapNexoContinuityStore`; exportar no equivale a usar ni a imponerla como frontera.

2. **Ruta Chronicle compuesta: bypass confirmado respecto de la frontera dedicada**
   - `scripts/nexo.mjs` acepta `chronicle-append` y deriva el proceso a `scripts/nexo-chronicle-session.mjs`.
   - `scripts/nexo-chronicle-session.mjs` acepta `--initialize-continuity` y pasa la opción a `runNexoChronicleAppend`.
   - `src/nexo/application/chronicle-append.mjs::runNexoChronicleAppend` preflight-ea los stores; si Continuity falta y `initializeContinuity` es true, llama a `openNexoContinuityOwner({ filePath: continuityPath, allowEmptyInitialization: initializeContinuity, ... })`. Después puede inicializar Chronicle, registrar/admitir misión mediante `opened.owner.recordMission`, ejecutar el paso owner-backed y persistir/reconciliar el resultado dentro de la misma invocación.
   - Por tanto, el CLI histórico `nexo chronicle-append --initialize-continuity` no pasa por la API dedicada y no se detiene en una frontera de bootstrap aislada. El test estático `tests/nexo/entrypoint.test.mjs` contiene un caso que combina `--initialize-continuity` y `--initialize-chronicle` con ejecución/dispatch; **el test no se ejecutó en esta tarea**.
   - Esto es una brecha de arquitectura/no-bypass demostrada por el grafo estático, no prueba de que el comando se haya ejecutado en el dispositivo. No conectar la nueva API a esta ruta ni modificar el CLI sin autorización separada.

3. **Callers legacy/simulación que deben conservarse, pero no pueden considerarse frontera M0**
   - `scripts/assistants.mjs` importa `openNexoContinuityOwner`, pasa `persisted.nexoMemory` como `legacyMemory` y obtiene un owner; después persiste memoria/estado y puede entrar a `runNexoRuntimeRepairSession`.
   - `scripts/simulate.mjs` importa la misma API, pasa `state.nexoMemory` como `legacyMemory` y continúa la simulación/guardado de estado.
   - Estos callers confirman que la API general legacy sigue accesible desde rutas que no son bootstrap M0 aislado. Su comportamiento de migración no se cambia en este alcance. No usar Lúmina/simulación/assistants como launcher de Nexo M0.

4. **Entrypoints de lectura**
   - `scripts/nexo.mjs` expone comandos de estado/consulta con ruta `--continuity`; las consultas de `src/nexo/application/continuity-queries.mjs` se describen como read-only. Esto no hace que las rutas de escritura anteriores sean no-bypass.

### Conclusión de frontera

- **Implementado (estático):** API dedicada de bootstrap; rechaza `legacyMemory`, deriva y devuelve la relación root→destino, no devuelve owner y se detiene tras la llamada de inicialización.
- **Inspeccionado estáticamente:** el export no tiene caller en los entrypoints examinados; la ruta Chronicle compuesta puede inicializar por la API general y continuar a owner/admisión/dispatch; assistants/simulate mantienen rutas legacy.
- **Probado:** no se ejecutaron pruebas en esta tarea; no se afirma PASS.
- **Autorizado:** el cambio dedicado FB-01 fue autorizado en el alcance descrito por el handoff; esta revisión no autoriza conectar el bootstrap, cambiar callers legacy, ejecutar pruebas/CI, crear Continuity real ni activar efectos protegidos.

**Resultado:** no-bypass end-to-end **NO DEMOSTRADO; existe una ruta estática de bypass**. FB-01 y FB-02 siguen OPEN/UNKNOWN; FB-03/FB-04 OPEN/UNKNOWN; FB-05/P-05 NO RATIFICADA; FB-06/FB-07 OPEN; P01-B=C; D0–D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA fuera del alcance limitado; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; E4 NOT READY; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP; M0 INCOMPLETO.

Siguiente acción permitida: conservar esta brecha en la trazabilidad y preparar el criterio negativo de aceptación para una futura prueba de no-continuación, sin escribir ni ejecutar esa prueba hasta autorización separada. No alterar migración legacy, no conectar la API dedicada a CLI/launcher, no seleccionar mecanismo de aislamiento ni repetir el censo del POCO.

---

## DELTA — BOOTSTRAP FB-01: TEMPORALES PREEXISTENTES EN STOP/UNKNOWN (2026-10-29)

La API candidata se endureció para no borrar artefactos temporales ya existentes: si el directorio padre no puede inspeccionarse o hay `<destino>.tmp` / `<destino>.tmp-*`, el bootstrap se detiene antes de llamar a la inicialización general. Evidencia: servicio blob `86b33409ca7150e45846c7c97a2d4b28780121e7`; prueba blob `6f5e706ccb6c242cc32ebc77a11dab011f217b22`. La trazabilidad se actualizó en [NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md](BUILD/NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md), commit `5ccc4b84570bd7132504f657f09fdc2eae24a9fc`, blob `85d12c07128d81b7b8def68e0ec3d63459ab6843`.

Esto evita eliminar temporal preexistente observado, pero no cierra la carrera con escritores no cooperativos ni TOCTOU. FB-03/FB-04 siguen abiertos; no usar esta API para una publicación real hasta que entorno, contrato y evidencia de exclusión estén resueltos. Pruebas no ejecutadas; sin CI/Actions ni bootstrap operativo.

Gates sin cambio: FB-01 OPEN/UNKNOWN; FB-02/P01-B=C; FB-03 OPEN/UNKNOWN; FB-04 OPEN/UNKNOWN; FB-05/P-05 NO RATIFICADA; FB-06/FB-07 OPEN; M0 INCOMPLETO; D0–D3 OPEN; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación operativa y efectos protegidos STOP.

---

## DELTA — API DEDICADA FB-01 IMPLEMENTADA, SIN EJECUCIÓN (2026-10-29)

Tras autorización explícita del propietario se añadió una API de bootstrap Continuity de propósito único. La trazabilidad se actualizó en [NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md](BUILD/NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md), commit `acf8b30c9e4cb4b66e3bd9b72e16cac9383cb502`, blob `5644c5f8aa8dd167ac904545991521f7b1398b96`.

Cambios: `src/nexo/core/continuity-service.mjs` añade `bootstrapNexoContinuityStore`; requiere raíz absoluta existente y ruta relativa normalizada, deriva y devuelve el destino efectivo, rechaza `legacyMemory` y otros argumentos no permitidos, publica solo el snapshot vacío v1 y no devuelve `owner`. `scripts/nexo-continuity.mjs` reexporta la API. `tests/nexo/continuity-contract.test.mjs` añade cobertura de contrato para destino, snapshot vacío, no-owner, no-sobrescritura/conflicto y entradas inválidas; la prueba legacy preexistente permanece intacta.

**Límite de evidencia:** archivos guardados y relectura estática únicamente. Las pruebas no se ejecutaron; no se ejecutaron CI/Actions ni bootstrap operativo. La API no acredita autoridad de raíz, aislamiento sostenido de escritores, resistencia a symlinks/path attacks ni no-bypass end-to-end. No se conectó un launcher/CLI ni se creó Continuity real.

Gates sin cambio: FB-01 OPEN/UNKNOWN (implementación candidata, no PASS); FB-02 OPEN/P01-B=C; FB-03 OPEN/UNKNOWN; FB-04 OPEN/UNKNOWN; FB-05/P-05 NO RATIFICADA; FB-06/FB-07 OPEN; M0 INCOMPLETO; D0–D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA fuera de este alcance limitado; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación operativa y efectos protegidos STOP.

---

## DELTA — BRECHA FB-01 ANCLADA A FUENTE/TEST/WORKFLOW (2026-10-29)

Se verificó una lectura estática específica de servicio, test y workflow y se incorporó a [NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md](BUILD/NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md), commit `4981b5fb6744d2bc8060efcc2507b2568fb59677`, blob verificado `9807030cc5176beeb0cfe42c615e5812d796766d`.

La brecha ejecutable queda acotada: `openNexoContinuityOwner` aún permite proyectar `legacyMemory` cuando falta el store, antes de evaluar `allowEmptyInitialization`, y devuelve un owner después de inicializar. El test existente cubre esa migración como comportamiento actual, pero no prueba exclusión de legacy para un bootstrap M0 dedicado ni no-continuación end-to-end. La sesión Chronicle acepta `--initialize-continuity`; su workflow de aceptación está definido en la rama, pero no fue ejecutado en esta revisión.

Esto identifica una discrepancia de alcance concreta, no autoriza resolverla mediante un parche. El próximo cambio ejecutable requeriría autorización separada y debería ser una operación de bootstrap de propósito único, sin ruta legacy, sin owner operacional y con vínculo verificable raíz explícita→destino; luego pruebas negativas y CI sobre el SHA exacto. No se modifica runtime ni tests ahora.

Gates sin cambio: FB-01 OPEN/UNKNOWN; FB-02 OPEN/P01-B=C; FB-03 OPEN/UNKNOWN; FB-04 OPEN/UNKNOWN; P-05 NO RATIFICADA; FB-06/FB-07 OPEN; M0 INCOMPLETO; D0–D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP. Solo lectura estática/documentación; sin tests, CI/Actions, runtime, bootstrap ni dispositivo.

---

## DELTA — CLASIFICACIÓN DE BLOQUEOS POR TIPO DE CIERRE (2026-10-29)

Se actualizó y releyó [NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md](BUILD/NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md), commit `a2f35018c7489f203963329073f7ff68a12fb3e2`, blob verificado `646762d7768109770e94bcc34d3988a77856219d`. La delta separa para FB-01…FB-07 el trabajo documental admisible de lo que exige decisión del propietario, entorno/evidencia concreta o autorización de verificación.

Resultado: no seguir expandiendo el borrador bootstrap ni repetir el censo del POCO sin contradicción nueva. FB-01 conserva U/UNKNOWN; FB-02 conserva C; FB-03 no puede evaluarse sin entorno concreto; FB-04/FB-05 no se resuelven inventando política; FB-06/FB-07 no permiten declarar cierre sin evidencia ligada al SHA objetivo y autorizaciones específicas.

Gates sin cambio: M0 INCOMPLETO; FB-01…FB-07 abiertos según sus estados; P01-B=C; P-05 NO RATIFICADA; D0–D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP. Solo documentación; sin código, tests, CI/Actions, runtime, bootstrap ni dispositivo.

---

## DELTA — CONTRATO DE PRECONDICIONES DEL ENTORNO RESTRINGIDO (2026-10-29)

La matriz P-01 se actualizó y se volvió a leer desde GitHub: [NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md](BUILD/NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md), commit `6ebceecb9389af87b3298ac63731b373209048a7`, blob `4b7c3128b9c858cfbef640a8eefd23acea84a92f`. La delta traduce la decisión del propietario de permitir un entorno restringido —sin elegir mecanismo— en nueve precondiciones verificables RE-01…RE-09: identidad/frontera de invocación, vínculo raíz→destino, actores escritores, exclusión sostenida, disparadores externos, estado previo, publicación/ambigüedad, no continuación operacional y trazabilidad/vigencia de evidencia.

También se actualizó y verificó [NCS_M0_FINITE_BLOCKERS_AFTER_POCO_INSPECTION_2026-10-28.md](BUILD/NCS_M0_FINITE_BLOCKERS_AFTER_POCO_INSPECTION_2026-10-28.md), commit `09587e6a148215dd23f6589c4c66f601810847b0`, blob `d674a0f807fe57865032d93387076f2676779af7`, para enlazar el avance sin declarar cerrado FB-03.

**Qué se consiguió:** las preguntas que definen el entorno admisible ya están enumeradas y cada una tiene una condición explícita de STOP. **Qué no se consiguió:** no hay aún un entorno concreto evaluado ni evidencia que satisfaga esas precondiciones. No se eligió filesystem, lock, launcher, mecanismo de quiescencia ni opción P01-B; no se presumió actividad/inactividad de workflows. El siguiente paso es contrastar RE-01…RE-09 contra un entorno específico solo cuando exista evidencia/autoridad para evaluarlo; si alguna precondición no puede demostrarse, conservar STOP/UNKNOWN.

Gates sin cambio: M0 INCOMPLETO; FB-01/FB-02 OPEN; FB-03 OPEN; P01-B=C — NO SELECCIONAR TODAVÍA; P01-A OPEN/UNKNOWN; P01-G PENDING/UNKNOWN; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; D0–D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; P-05 NO RATIFICADA; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP. Solo documentación; no código, tests, CI/Actions, runtime, bootstrap ni dispositivo.

---

## DELTA — TRAZABILIDAD FB-01/FB-02 CONTRA FRONTERA PROPUESTA DE BOOTSTRAP (2026-10-28)

La matriz [NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md](BUILD/NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md) se actualizó y verificó: commit `9368dc5da53cfdc2913591e081e62e5d2278e1f7`, blob `2c255a7d3174611285c9c69bf302cea116eabd83`. La nueva delta cruza la sección 10 del borrador FB-01 con los requisitos de aceptación: raíz explícita ligada al `filePath`; exclusión de `legacyMemory` del bootstrap M0; fin del bootstrap antes de owner operacional/Chronicle/admisión/dispatch; estado previo/publicación ambigua; aislamiento sostenido; y verificación reproducible contra SHA exacto.

Conclusión: el diseño candidato está acotado y no conviene seguir reescribiendo la misma propuesta. La evidencia estática todavía no demuestra cumplimiento. El siguiente tramo documental se concentra en FB-01 (aplicabilidad de la regla de primera creación al destino efectivo) y FB-02 (límite de aislamiento, manteniendo P01-B=C — NO SELECCIONAR TODAVÍA). No se selecciona un mecanismo por inferencia.

Gates sin cambio: M0 INCOMPLETO; FB-01/FB-02 OPEN; P01-A OPEN/UNKNOWN; P01-B=C; P01-G PENDING/UNKNOWN; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; D0–D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; P-05 NO RATIFICADA; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP. Solo documentación modificada; no código, tests, CI/Actions, runtime, bootstrap ni dispositivo.

---

## DELTA — FRONTERA PROPUESTA DE BOOTSTRAP CONTINUITY M0 (2026-10-28)

Se amplió el borrador FB-01 con la sección 10, ahora verificada en blob `cbceb420aca3cdfa817ac7904252a935f0c16536`: [NCS_M0_FB01_CONTINUITY_OBJECT_SEMANTIC_CONTRACT_DRAFT_2026-10-28.md](BUILD/NCS_M0_FB01_CONTINUITY_OBJECT_SEMANTIC_CONTRACT_DRAFT_2026-10-28.md), commit `457772f1774463037291dc46e548925e487b23da`.

La propuesta fija siete límites para un futuro bootstrap M0: raíz explícita validada ligada al `filePath`; ausencia distinguida de errores/corrupción; snapshot vacío exacto y versionado; exclusión de `legacyMemory`/migración; publicación sin overwrite ni reintento automático ante conflicto/ambigüedad; terminación antes de devolver owner operacional o entrar en Chronicle/admisión/PREPARED/dispatch/mutaciones; y evidencia reproducible contra un SHA exacto. La tabla adjunta distingue cada requisito, evidencia necesaria y estado actual. Es contrato propuesto, no ratificado ni implementado.

Esta actualización es documental únicamente. No se ejecutaron tests, CI/Actions, runtime, bootstrap ni comandos del dispositivo. No se modificó código ejecutable.

Gates sin cambio: FB-01 OPEN/UNKNOWN; P01-A/P01-G OPEN/PENDING/UNKNOWN; P01-B=C; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; D0–D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; P-05 NO RATIFICADA; M0 INCOMPLETO; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP.

---

## DELTA — ALCANCE M0: MIGRACIÓN LEGACY NO ES BOOTSTRAP APROBADO (2026-10-28)

El contrato FB-01 se precisó en blob verificado `34acc813a1c2339e60179ff011f40065abc19d6c`: el código conoce el snapshot vacío, pero el servicio también proyecta `legacyMemory` si se le suministra y el store falta. Esto entra en tensión con la regla D0/D1 ya registrada: no migración automática, dual-write ni merge heurístico; migración/cutover fuera de M0 hasta identificar y verificar el destino. La rama legacy es evidencia de capacidad existente, no una ruta de bootstrap M0 autorizada.

Recomendación técnica pendiente de implementación: limitar el bootstrap M0 a la inicialización vacía explícita con esquema exacto; dejar la migración legacy para una operación separada, futura y aprobada. No se autoriza código con esta nota. La regla legítima de primera creación, la ruta efectiva vinculada a `--root` y el aislamiento del caller siguen UNKNOWN/STOP. Gates generales sin cambio: M0 INCOMPLETO, D0–D3 OPEN, D1-IMPLEMENTATION NO AUTORIZADA, P01-A/G OPEN/UNKNOWN, P01-B=C, P-05 NO RATIFICADA, E2/E3 UNKNOWN, raíz PENDING/UNKNOWN, authorization NOT_EVALUATED, efectos protegidos STOP. No tests, CI/Actions, runtime ni bootstrap.

---

## DELTA — RECONCILIACIÓN FB-01 CON CONTRATO DE RAÍZ Y CÓDIGO (2026-10-28)

El borrador [NCS_M0_FB01_CONTINUITY_OBJECT_SEMANTIC_CONTRACT_DRAFT_2026-10-28.md](BUILD/NCS_M0_FB01_CONTINUITY_OBJECT_SEMANTIC_CONTRACT_DRAFT_2026-10-28.md) se actualizó con reconciliación estática de raíz y fuentes de código. Commit `0f58c29cb0d871e98fa9a69eab4b4a50aaf052bf`, blob verificado `62cfde7aab5ec7602c2ca9c0060d47814d1233e0`.

Hallazgos concretos: (1) el payload `NEXO_OPERATIONAL_CONTINUITY` v1 y sus cinco colecciones ya están definidos en `continuity-snapshot.mjs` (blob `56cbd1753f1fa3fb67c3592e5a5664b58d96c4c3`); el envelope separado es `NEXO_CONTINUITY_STORE` v1 con revisión local y snapshot (`continuity-store.mjs`, blob `9ffd28930abdbe29f5b041711cc29b74dc99fbae`). (2) El servicio recibe `filePath` directamente y no prueba que provenga de `--root` explícito validado. (3) Si el store falta y `legacyMemory` está presente, `openNexoContinuityOwner` proyecta esa memoria aun cuando `allowEmptyInitialization` sea false; ese flag solo gobierna la alternativa de snapshot vacío. (4) La inicialización devuelve owner y estado cargado; el aislamiento end-to-end respecto a admisión/Chronicle no está demostrado.

Estos hallazgos refinan el diseño, pero no autorizan un cambio de código. El esquema conocido no legitima el objeto ni su caller. FB-01, P01-A/P01-G y la primera creación permanecen OPEN/UNKNOWN/STOP; P01-B=C, P-05 NO RATIFICADA; D0-D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; M0 INCOMPLETO. No se ejecutaron tests, CI/Actions, runtime ni bootstrap.

---

## DELTA — BORRADOR DE CONTRATO SEMÁNTICO CONTINUITY PARA FB-01 (2026-10-28)

Nuevo borrador documental: [NCS_M0_FB01_CONTINUITY_OBJECT_SEMANTIC_CONTRACT_DRAFT_2026-10-28.md](BUILD/NCS_M0_FB01_CONTINUITY_OBJECT_SEMANTIC_CONTRACT_DRAFT_2026-10-28.md), commit `9f7396df4d9b5d442fbbeebfa9956e49ec549fdf`, blob verificado `8a173cc4fcfa3471ec2e1fd7559df4d7c4bd9ac3`.

El borrador convierte la aprobación limitada de la regla provisional y el mapa estático existente en obligaciones semánticas explícitas: el objeto se identifica por el `filePath` efectivo de una invocación concreta; no se presume una ruta universal; el snapshot inicial no puede conferir autoridad; la validez estructural no equivale a legitimidad, admisión ni permiso de dispatch; Continuity no inicializa implícitamente Chronicle; y cualquier incertidumbre de estado o publicación mantiene UNKNOWN/STOP. También separa explícitamente las preguntas de semántica, aislamiento P01-B, escritores/launchers E2/E3, estado previo/publicación incierta y política P-05.

**No está ratificado ni cierra FB-01.** La clasificación U, P01-A OPEN/UNKNOWN, P01-G PENDING/UNKNOWN, P01-B=C, P-05 NO RATIFICADA y primera creación STOP se conservan. El esquema y contenido inicial exactos, el destino efectivo y la regla legítima aplicable aún requieren evidencia; el borrador no crea autoridad paralela ni autoriza implementación, tests, CI/Actions, bootstrap o efectos protegidos.

No se modificaron runtime, tests, workflows, configuración ejecutable, dispositivo ni checkout local. No se ejecutaron tests, CI/Actions ni bootstrap.

---

## DELTA — TRAZABILIDAD DE CRITERIOS DE ACEPTACIÓN M0 (2026-10-28)

Nueva matriz: [NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md](BUILD/NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md), commit `3286aecbfdd8025e307ff97316ced5e17dbd763c`.

La matriz enlaza los criterios obligatorios de la línea de meta M0 con evidencia ya documentada y los bloqueadores finitos FB-01…FB-07. No reabre censos cerrados ni declara PASS por la existencia de documentos. Confirma que no hay base para declarar `M0_BUILD_COMPLETE`: los contratos D0–D3 siguen abiertos, la no-bypass final no está verificada contra el SHA de cierre, E2/E3 son UNKNOWN, P-05 no está ratificada y no existe acta final de aceptación.

Decisiones no volver a preguntar: clasificación del objeto U; regla provisional de primera creación aprobada con límites; P01-B=C. La aplicabilidad de la regla al objeto efectivo sigue PENDING/UNKNOWN. No hay autorización de implementación/tests/CI/bootstrap/efectos protegidos.

Gates intactos: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; P01-A OPEN/UNKNOWN; P01-B C — NO SELECCIONAR TODAVÍA; P01-G PENDING/UNKNOWN; P-05 NO RATIFICADA; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; E2/E3 UNKNOWN; E4 NOT READY; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; primera creación y efectos protegidos STOP. No se ejecutaron código, tests, CI/Actions ni operaciones en dispositivo.

---

## DELTA — FB-01 RECONCILIADO CON DECISIONES YA TOMADAS (2026-10-28)

Nueva nota: [NCS_M0_FB01_DECISION_RECONCILIATION_2026-10-28.md](BUILD/NCS_M0_FB01_DECISION_RECONCILIATION_2026-10-28.md), commit `777e20910b2ef0a6381ce48a5c9207a49023f933`.

No volver a preguntar al propietario la clasificación del objeto: la decisión ya registrada es U. Tampoco tratar la aprobación de la regla provisional de primera creación como autorización de ejecución. El mapa de objeto/campos muestra que el snapshot Continuity influye en reconstrucción/admisión, planificación, intentos, `doNotRepeat`, linaje y journal de efectos; eso impide describirlo como inocuo, pero no demuestra por sí solo que sea raíz constitucional. Ambas propiedades requieren límites contractuales explícitos y evidencia.

FB-01 siguiente paso mínimo: reconciliar la regla provisional con un contrato de semántica/consumidores/prohibiciones de autoridad y separación de la inicialización respecto a admisión/PREPARED/dispatch/Chronicle, ligado a una invocación, `filePath` efectivo y SHA concretos. No inventar una ruta universal, owner paralelo ni primitiva de filesystem. Si no se demuestra la separación, U/STOP persiste.

Gates sin cambio: M0 `INCOMPLETO`; P-01 `OPEN / UNKNOWN`; P01-A `OPEN / UNKNOWN`; P01-B `C — NO SELECCIONAR TODAVÍA`; P01-G `PENDING / UNKNOWN`; alcance U; P-05 `NO RATIFICADA`; D0/D1/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; E2/E3 `UNKNOWN`; E4 `NOT READY`; raíz `PENDING / UNKNOWN`; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos `STOP`. No hubo ejecución de código, tests, CI/Actions, bootstrap ni cambios de dispositivo.

---

## DELTA — BLOQUEADORES FINITOS M0 TRAS INSPECCIÓN POCO (2026-10-28)

Creado el registro finito [NCS_M0_FINITE_BLOCKERS_AFTER_POCO_INSPECTION_2026-10-28.md](BUILD/NCS_M0_FINITE_BLOCKERS_AFTER_POCO_INSPECTION_2026-10-28.md), commit documental `a31fd8a89c3e6d2c1b66894d7cb5ca41e157def4`. La evidencia operacional acotada está en [NCS_M0_POCO_TERMUX_READ_ONLY_INSPECTION_2026-10-28.md](BUILD/NCS_M0_POCO_TERMUX_READ_ONLY_INSPECTION_2026-10-28.md), commit `4d0091eddfc9f3b32cda1616fa2d9f918835aec0`.

La lista finita distingue: (FB-01) clasificación/destino y regla legítima del objeto; (FB-02) aislamiento P01-B, que sigue en C — no seleccionar todavía; (FB-03) control sostenido de writers/launchers E2/E3; (FB-04) estado previo/no sobrescritura/UNKNOWN; (FB-05) política P-05 de release/readmisión no ratificada; (FB-06) coherencia contractual D0–D3 y criterios de línea de meta; (FB-07) trazabilidad/verificación ligada al SHA tras autorizaciones separadas.

La inspección local no resuelve FB-03: el checkout está en `main` con cambios locales que deben preservarse; los permisos/rutas observados no prueban exclusión global ni no-reanudación. No repetir inventarios estáticos ya registrados ni hacer más inspecciones genéricas del teléfono. El mecanismo de lanzamiento sigue D: no configurado/no verificado; no hay mecanismo concreto que pueda validarse todavía.

Orden de trabajo: resolver decisiones contractuales/autoridad y aislamiento sin elegir por inferencia; solo después concretar entorno y evidencia operacional; después resolver P-05/estado ambiguo; por último verificar criterios de M0 sobre el SHA exacto, con autorización específica para implementación/tests/CI. Mantener `M0_BUILD_COMPLETE` separado de `PROTECTED_EFFECTS_AUTHORIZED`.

Gates intactos: M0 `INCOMPLETO`; P-01 `OPEN / UNKNOWN`; P01-B `C — NO SELECCIONAR TODAVÍA`; P-05 `NO RATIFICADA`; D0/D1/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; E1 identificado; E2/E3 `UNKNOWN`; E4 `NOT READY`; raíz `PENDING / UNKNOWN`; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos `STOP`. No se ejecutó Nexo, tests, CI/Actions ni bootstrap; no se modificó el dispositivo ni el checkout local.

---

## DELTA — EVIDENCIA DE SOLO LECTURA DEL POCO/TERMUX (2026-10-28)

Nueva evidencia operacional limitada registrada en [NCS_M0_POCO_TERMUX_READ_ONLY_INSPECTION_2026-10-28.md](BUILD/NCS_M0_POCO_TERMUX_READ_ONLY_INSPECTION_2026-10-28.md), commit documental `4d0091eddfc9f3b32cda1616fa2d9f918835aec0`.

- La copia local inspeccionada está en `/data/data/com.termux/files/home/aldea-ia`; `HOME`, repositorio y `.git` muestran permisos `700`. `world-state.json` tiene permisos `600`, tamaño observado 2,776,627 bytes; no se leyó su contenido.
- La copia local está en `main`, HEAD `1834182a2eaf4b1bfe59f9802ce3e49fc89b2ca7`, con cambios de Lúmina y respaldos sin seguimiento. No se modificó ni limpió; no ejecutar checkout/reset/clean/pull/stash ni cambiar de rama en ese árbol.
- No existen algunas rutas consultadas (`~/.termux/boot`, `~/.termux/tasker`, `~/.profile`, `~/.bashrc`, `~/.zshrc`); `$PREFIX/etc/profile` existe con permisos `600`, sin leer su contenido. La ausencia de estas rutas no es un inventario exhaustivo de launchers ni prueba exclusión/no reanudación.
- Una búsqueda local limitada solo encontró referencias a `world-state.json` en scripts/archivos de la copia antigua `main`; no se usa para invalidar la inspección estática canónica de `ncs-clean-architecture`.
- Interpretación: E2 `UNKNOWN`; E3 `UNKNOWN`; E4 `NOT READY`. E1 sigue identificado como POCO X7 Pro/Android. No se ejecutó Nexo, tests, CI/Actions; no se creó/modificó Continuity ni hubo efectos protegidos.
- Próximo paso: reconciliación documental finita de los bloqueadores P-01/P-05 contra la línea de meta M0, sin reauditar callers ni hacer más inspecciones genéricas del teléfono. Mantener `M0_BUILD_COMPLETE` separado de `PROTECTED_EFFECTS_AUTHORIZED`.

Gates sin cambio: M0 `INCOMPLETO`; P-01 `OPEN / UNKNOWN`; P01-B `C — NO SELECCIONAR TODAVÍA`; P-05 `NO RATIFICADA`; D0/D1/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; raíz `PENDING / UNKNOWN`; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos `STOP`.

---

## DELTA — E3: tercera ruta de inicialización clasificada (2026-10-28)

Una nueva lectura estática de la cadena CLI/Chronicle amplía el mapa de entrypoints: `nexo chronicle-append --initialize-continuity` es una tercera ruta conocida que puede habilitar inicialización de Continuity y luego continuar hacia Chronicle/ejecución owner-backed. También se documenta que `assistants` y `simulate` pasan `allowEmptyInitialization: !stateExists`, con `stateExists` derivado de `world-state.json`. El workflow versionado `.github/workflows/lumina-simulation.yml` declara schedule, workflow_dispatch y push a main para flujos `assistants`/`simulate`; esto no demuestra que esté activo en la rama por defecto ni que se use en el POCO.

Referencias: [entrypoints E3 versionados](BUILD/NCS_M0_E3_VERSIONED_CONTINUITY_ENTRYPOINTS_2026-10-28.md) y [matriz P-01](BUILD/NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md). Es una ampliación de cobertura estática, no evidencia operacional ni inventario exhaustivo. E2/E3 operacionales permanecen `UNKNOWN`; E4 `NOT READY`; P-01 `OPEN / UNKNOWN`; P-05 `NO RATIFICADA`; M0 `INCOMPLETO`; primera creación y efectos protegidos `STOP`. No se ejecutó código, tests, CI/Actions ni dispositivo.

---
## DELTA — RECONCILIACIÓN E3: ENTRYPOINTS VERSIONADOS Y ESTADO DE E1 (2026-10-28)

- E1 permanece IDENTIFICADO: POCO X7 Pro / Android para la operación concreta. La pregunta antigua de “confirmar el entorno” queda resuelta y no debe volver a formularse.
- La inspección estática acotada registrada en [NCS_M0_E3_VERSIONED_CONTINUITY_ENTRYPOINTS_2026-10-28.md](BUILD/NCS_M0_E3_VERSIONED_CONTINUITY_ENTRYPOINTS_2026-10-28.md) identificó dos entrypoints versionados que abren Continuity: `npm run assistants` y `npm run simulate`. Ambos mezclan esa apertura con flujos de simulación/estado persistente; por tanto, no se seleccionan como mecanismo de primera creación M0. Esto no demuestra que estén instalados/activos en el POCO ni que el inventario E3 sea exhaustivo.
- `npm run nexo` es un router más estrecho, pero el parser revisado no expone un comando de primera creación de Continuity. No inventar un comando ni forzar ese entrypoint.
- Siguiente bloqueo verificable: E2/E3 operacionales — mecanismo real de lanzamiento aún D: NO CONFIGURADO/NO VERIFICADO; cobertura de escritores/relanzadores y exclusión sostenida UNKNOWN. No reauditar callers ya examinados; no elegir primitiva técnica; no inspeccionar ni cambiar el dispositivo sin autorización específica.
- Estado intacto: M0 `INCOMPLETO`; P-01 `OPEN/UNKNOWN`; P01-B `C — NO SELECCIONAR TODAVÍA`; P-05 `NO RATIFICADA`; D0/D1/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; raíz `PENDING/UNKNOWN`; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos `STOP`. Solo documentación/lectura estática; no runtime, tests, CI/Actions ni dispositivo.

---

## DELTA — RECONCILIACIÓN DE REGLA APROBADA Y BLOQUEOS P-01 RESTANTES (2026-10-28)

- Reconciliada la aprobación de la regla provisional con el [candidato consolidado del entorno restringido](BUILD/NCS_M0_RESTRICTED_BOOTSTRAP_ENVIRONMENT_CONTRACT_CONSOLIDATED_CANDIDATE_2026-10-27.md), sección 9, commit `2a8de545c383d2c0431e38a5d903835234aea936`, y con la [matriz P-01](BUILD/NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md), delta del 2026-10-28, commit `7abcc583e4d348bc961b6bd38ec10adc0f50c2fb`.
- La regla normativa provisional está aprobada; el contrato consolidado sigue siendo candidato, no está ratificado en su totalidad. No se cerró ningún gate P-01.
- E1 ya está confirmado para esta operación: POCO X7 Pro / Android. No volver a preguntar el entorno objetivo. El siguiente bloqueo no es identificar el dispositivo, sino demostrar E2/E3: control sostenido sobre escritores/launchers y modo real de lanzamiento. El análisis estático versionado identificó `npm run assistants` y `npm run simulate` como entrypoints que abren Continuity, pero mezclan la apertura con flujos de simulación/persistencia; no son candidatos aceptados para bootstrap aislado. Véase `BUILD/NCS_M0_E3_VERSIONED_CONTINUITY_ENTRYPOINTS_2026-10-28.md`. E4 solo después de evidencia suficiente de E2/E3.
- No inferir exclusión por identificar el dispositivo. No seleccionar primitiva técnica, no reauditar callers y no ejecutar cambios/tests/CI/Actions.
- Estado canónico: alcance U; M0 `INCOMPLETO`; P-01 `OPEN / UNKNOWN`; P01-B `C — NO SELECCIONAR TODAVÍA`; P-05 `NO RATIFICADA`; D0/D1/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; raíz `PENDING / UNKNOWN`; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos `STOP`.

---

## DELTA — APROBACIÓN DEL PROPIETARIO DE LA REGLA PROVISIONAL DE PRIMERA CREACIÓN (2026-10-28)

- El propietario aprobó explícitamente: «Apruebo la regla provisional de primera creación!».
- La regla queda registrada en el [registro de decisiones D0–D3](BUILD/NCS_M0_D0_D1_D2_D3_DECISION_REGISTER_2026-10-24.md), sección 10.7, y en la [brecha de regla legítima P-01](BUILD/NCS_M0_P01_FIRST_CREATION_AUTHORITY_RULE_GAP_2026-10-27.md), sección 13. Commits documentales: `018be601fde1b4b6a3440b315440ea0017b6c6b2` y `4a9fe008c22d0343de0130e13ea506779c78dfff`.
- Regla: no inferir permiso por ausencia del archivo, código existente o éxito técnico; antes de permitir la creación deben definirse propósito/clasificación del objeto, regla legítima aplicable y precondiciones verificables del entorno restringido. Bootstrap separado de admisión, PREPARED, dispatch, reconciliación y mutaciones de dominio. Evidencia faltante/ambigua → `STOP / UNKNOWN`.
- La aprobación no autoriza la primera creación real, implementación, pruebas, CI/Actions ni efectos protegidos; no establece una raíz legítima ni crea una autoridad paralela.
- Estado canónico intacto: alcance U; P-01 `OPEN / UNKNOWN`; P01-B `C — NO SELECCIONAR TODAVÍA`; P-05 `NO RATIFICADA`; D0/D1/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; raíz `PENDING / UNKNOWN`; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos `STOP`; M0 `INCOMPLETO`.
- Siguiente paso acotado: reconciliar la regla aprobada con el contrato existente del entorno restringido y listar únicamente las precondiciones verificables aún ausentes. No repetir auditorías generales ni cambiar runtime/tests/workflows/configuración ejecutable.

---

## DELTA — TAREA ACTIVA MOVIDA A CIERRE M0 (2026-10-27)

- Actualizado [AI_TEAM_PROTOCOL_AND_ACTIVE_TASK.md](AI_TEAM_PROTOCOL_AND_ACTIVE_TASK.md), commit `9f54a3f49ac2997804c813be7329a71e6972ac7c`, blob verificado `aec9863fe17cacb7e6b8964fbf784fdc7acfca8c`.
- La revisión general Claude/Gemini del contrato restringido deja de ser la tarea activa: se integraron las respuestas disponibles de Claude, DeepSeek y Qwen con los hallazgos previos de Perplexity. No se pide otra ronda general ni se repiten auditorías.
- La tarea activa ahora es reconciliar puntualmente el candidato consolidado, P-01, P-05 y la línea de meta M0; producir una lista finita de bloqueos reales y avanzar al siguiente cierre verificable.
- Estado canónico sin cambio: M0 `INCOMPLETO`; P-01 `OPEN / UNKNOWN`; P01-B `C — NO SELECCIONAR TODAVÍA`; P-05 `NO RATIFICADA`; D0/D1/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; raíz `PENDING/UNKNOWN`; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos `STOP`.
- Sin cambios ejecutables ni pruebas/CI/Actions.

---

## DELTA — MATRIZ P-01 ENLAZADA Y OPCIONES DESAMBIGUADAS (2026-10-27)

- Actualizada [NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md](BUILD/NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md), commit `86cf65a6f36324227e3c72d2cb906f1a8b65547f`, blob verificado `f06a50892270ff1e03d5be1c3b911774fd593569`.
- Enlaza el candidato consolidado y aclara una posible confusión de etiquetas: “Opción A” de alcance de almacenamiento estrictamente no autoritativo (P01-A) no es la alternativa A de aislamiento B2/P01-B. P01-B permanece en C — no seleccionar todavía.
- Verificación posterior confirmó el enlace, la desambiguación y la conservación de P01-B=C y P-05 no ratificada. Sin cambios de estados ni de artefactos ejecutables.
- M0 `INCOMPLETO`; P-01 `OPEN / UNKNOWN`; D1-IMPLEMENTATION `NO AUTORIZADA`; raíz `PENDING/UNKNOWN`; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos `STOP`. Tests/CI/Actions no ejecutados.

---

## DELTA — CANDIDATO CONSOLIDADO DE CONTRATO DE BOOTSTRAP (2026-10-27)

- Creado [NCS_M0_RESTRICTED_BOOTSTRAP_ENVIRONMENT_CONTRACT_CONSOLIDATED_CANDIDATE_2026-10-27.md](BUILD/NCS_M0_RESTRICTED_BOOTSTRAP_ENVIRONMENT_CONTRACT_CONSOLIDATED_CANDIDATE_2026-10-27.md), commit `8bcc4b3758dc3f722b3abb7ea34163e5b8b7bc2d`, blob verificado `3af18f1df75c687771aa7ceef3fe0d9b232ca45f`.
- Es una versión candidata documental nueva basada en el candidato revisado blob `935bfe80f87e33003524afc39e30b7fc98debed6`; conserva intactos el candidato base, la propuesta mínima y la adenda de Claude.
- Integra: criterio positivo de persistencia confirmada mediante inspección observable antes del fin de la ventana de exclusión; separación entre fin de exclusión y release de lock; readmisión `BLOCKED/UNKNOWN` mientras P-05 no esté ratificada y no exista protocolo aplicable; evidencia de frontera de control/modelo de amenaza como brecha abierta; prohibición expresa de inferir autoridad a partir de PASS/persistencia/éxito de filesystem; resumen explícito P01-B=C y P-05 no ratificada.
- Verificación documental por lectura posterior del archivo: las comprobaciones de presencia de esos seis elementos y de referencia al SHA base pasaron. Esto no es revisión independiente completa, test de runtime ni evidencia operacional.
- No se modificaron runtime, tests, workflows, configuración ejecutable ni dispositivo. Tests/CI/Actions no ejecutados.
- Estado canónico sin cambio: M0 `INCOMPLETO`; P-01 `OPEN / UNKNOWN`; P01-B `C — NO SELECCIONAR TODAVÍA`; P-05 `NO RATIFICADA`; D0/D1/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; raíz legítima `PENDING / UNKNOWN`; `authorization: NOT_EVALUATED`; primera creación de Continuity y efectos protegidos `STOP`.

---

## DELTA — DECISIÓN EXPRESA DEL PROPIETARIO P01-B REGISTRADA (2026-10-27)

- Registrada en el registro existente [NCS_M0_D0_D1_D2_D3_DECISION_REGISTER_2026-10-24.md](BUILD/NCS_M0_D0_D1_D2_D3_DECISION_REGISTER_2026-10-24.md), sección 10.6, la elección expresa del propietario: **C — no seleccionar todavía** para P01-B/B2.
- C no ratifica A ni B, no congela el contrato de aislamiento y no autoriza implementación/bootstrap. P01-B permanece sin PASS; M0 `INCOMPLETO`; P-01 `OPEN / UNKNOWN`; D1-IMPLEMENTATION `NO AUTORIZADA`; primera creación y efectos protegidos `STOP`; raíz `PENDING / UNKNOWN`; `authorization: NOT_EVALUATED`.
- Cambio exclusivamente documental. Runtime, tests, workflows, configuración ejecutable y dispositivo sin cambios; pruebas/CI/Actions no ejecutados.

---

## DELTA — ENCARGO FOCALIZADO PARA CLAUDE Y GEMINI (2026-10-27)

- Preparado el paquete [NCS_M0_RESTRICTED_BOOTSTRAP_CONTRACT_INDEPENDENT_REVIEW_2026-10-27.md](BUILD/NCS_M0_RESTRICTED_BOOTSTRAP_CONTRACT_INDEPENDENT_REVIEW_2026-10-27.md), commit `a027be9b1a9eb20cc350c8414ae34ff7433ab990`.
- Actualizado [AI_TEAM_PROTOCOL_AND_ACTIVE_TASK.md](AI_TEAM_PROTOCOL_AND_ACTIVE_TASK.md), commit `d3908a77a856607a5622c3c13a96d383f95f5a61`, para que la tarea activa sea una revisión documental acotada del contrato restringido: Claude revisa consistencia contractual; Gemini busca contraejemplos. El encargo no repite censos ni auditorías cerradas.
- **No enviado automáticamente:** las herramientas de Codex Tasks reportan cero entornos remotos registrados y cero tareas; no se ha afirmado que Claude/Gemini hayan trabajado. El paquete está listo para entregar en sus aplicaciones, y sus respuestas se integrarán cuando se proporcionen.
- Gates intactos: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP; sin cambios ejecutables; tests/CI/Actions no ejecutados.

---

## DELTA — INTAKE DE ENTORNO REUTILIZADO SIN REPETIR DATOS CONOCIDOS (2026-10-27)

- Se contrastó el borrador con el perfil D3 existente y la especificación P-05. El perfil ya registra POCO X7 Pro/Android como primer entorno de prototipo; ese dato no se vuelve a pedir ni se confunde con prueba de que el bootstrap M0 vaya a ejecutarse allí.
- Añadida la sección 8 a [NCS_M0_RESTRICTED_BOOTSTRAP_ENVIRONMENT_CONTRACT_DRAFT_2026-10-27.md](BUILD/NCS_M0_RESTRICTED_BOOTSTRAP_ENVIRONMENT_CONTRACT_DRAFT_2026-10-27.md), commit `f35057abdad04c9dc2c712191fee2b70b1b4bdd7`. Precisa que las lagunas reales son: confirmar el entorno objetivo de esta operación concreta, capacidad verificable de impedir escritores/relanzadores (E2), inventario de lanzamiento (E3) y solo después almacenamiento relevante (E4).
- No se solicita E1–E6 completos de golpe ni se vuelve a preguntar por la plataforma general del prototipo. No se inventa un supervisor, modo de lanzamiento ni autoridad operacional. Si E2/E3 no se pueden demostrar, P01-C/P01-D continúan UNKNOWN y el bootstrap STOP.
- Gates intactos: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP; sin cambios ejecutables ni tests/CI/Actions.

---

## DELTA — RECONCILIACIÓN DE MATRIZ P-01 CON EL BORRADOR DE ENTORNO RESTRINGIDO (2026-10-27)

- Actualizada la matriz [NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md](BUILD/NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md), commit `ce527bd12e8b581edf16851612b930675dbd192e`, para enlazar el borrador del contrato y dejar explícito el estado conservador de P01-A…P01-H.
- El avance es de especificación documental: no se ha identificado ni demostrado un entorno real, no se ha elegido un mecanismo y no se cierra ningún criterio P-01.
- Próximo paso: comprobar consistencia documental contra el protocolo activo y los owners canónicos relevantes; resolver solo contradicciones concretas. No repetir el inventario general ni reabrir auditorías históricas. Cualquier prueba dinámica, implementación o cambio ejecutable requiere autorización separada.
- Gates intactos: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP; runtime/tests/workflows/configuración ejecutable/dispositivo sin cambios; tests/CI/Actions no ejecutados.

---

## DELTA — BORRADOR DE CONTRATO VERIFICABLE DEL ENTORNO RESTRINGIDO DE BOOTSTRAP (2026-10-27)

- Nuevo borrador documental: [NCS_M0_RESTRICTED_BOOTSTRAP_ENVIRONMENT_CONTRACT_DRAFT_2026-10-27.md](BUILD/NCS_M0_RESTRICTED_BOOTSTRAP_ENVIRONMENT_CONTRACT_DRAFT_2026-10-27.md), commit `cdcc405303ecfeb1305336b696bb378bd4607081`.
- Traduce la decisión ya tomada por el propietario en precondiciones explícitas: entorno/objeto efectivo, clases de escritores, exclusión y no reanudación, aislamiento de la invocación, clasificación de estado previo, no sobrescritura, tratamiento de UNKNOWN y evidencia ligada al SHA exacto.
- Reutiliza la matriz P-01, el mapa de objeto/consumidores, la reconciliación de exclusión, la propuesta de bootstrap y la línea de meta. No repite el censo general ni reabre STEP 7 o Chronicle/PB-08.
- Importante: el contrato es un borrador para revisión documental, no un entorno real identificado ni una demostración de precondiciones. Escritores relevantes desconocidos o evidencia ambigua implican STOP/UNKNOWN. No selecciona primitiva de filesystem, lock, supervisor o protocolo de quiescencia.
- Gates intactos: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; P01-A/B/C/D/E/F/G/H siguen abiertos o no verificados; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP. Runtime/tests/workflows/configuración ejecutable/dispositivo sin cambios; tests/CI/Actions no ejecutados.

---

## DELTA — DECISIÓN DEL PROPIETARIO: ENTORNO RESTRINGIDO PARA PRIMERA PUBLICACIÓN DE CONTINUITY (2026-10-27)

- Decisión registrada en [NCS_M0_OWNER_DECISION_RESTRICTED_BOOTSTRAP_ENVIRONMENT_2026-10-27.md](BUILD/NCS_M0_OWNER_DECISION_RESTRICTED_BOOTSTRAP_ENVIRONMENT_2026-10-27.md), commit documental `7aac3b961c99fd01765b4ac51cd32e86da66effc`.
- El propietario permite que la primera publicación opere bajo un entorno operativo restringido, con precondiciones explícitas y verificables. Esta es una decisión normativa de alcance, pendiente de incorporación canónica completa; no afirma que el entorno o las precondiciones ya estén definidos o demostrados.
- Pendiente documental: especificar el límite del entorno, clases de escritores cubiertas/excluidas, precondiciones verificables y evidencia previa a la publicación. Si no se demuestra cumplimiento, mantener `STOP / UNKNOWN`.
- No se elige mecanismo técnico ni se ratifica D3. No se autoriza implementación, tests/CI/Actions, primera creación real ni efectos protegidos.
- Gates intactos: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; P01-C/D/E/F/H no cerrados; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP. Runtime/tests/workflows/configuración ejecutable/dispositivo sin cambios; tests/CI/Actions no ejecutados.

---

## DELTA — RECONCILIACIÓN DE HALLAZGOS DE PERPLEXITY SOBRE BOOTSTRAP (2026-10-27)

- Nuevo artefacto documental: [NCS_M0_PERPLEXITY_FINDINGS_RECONCILIATION_2026-10-27.md](BUILD/NCS_M0_PERPLEXITY_FINDINGS_RECONCILIATION_2026-10-27.md), commit `edfb7b6eca3506de1047aec91cefd28cf689de07`.
- Contraste directo de fuentes: la decisión de estado ausente declara una regla aceptada de no sobrescritura si otro escritor gana la inicialización, pero su incorporación/verificación canónica sigue pendiente y no define el conjunto de escritores cubiertos.
- Corrección de precisión: el protocolo D3 de quiescencia está marcado como propuesta no aprobada/no implementada/no ejecutada; no presentarlo como procedimiento aprobado ni extenderlo por analogía al bootstrap inicial.
- `assistants.mjs`/`simulate.mjs` permanecen sin contrato de exclusión/bloqueo demostrado (P-HIST-08); no asumir que están bloqueados. La contradicción señalada por Perplexity requiere reconciliar la cita exacta del documento “decisiones vs gates” antes de llamarla contradicción definitiva entre decisiones aceptadas.
- Exclusión requerida frente a escritores no cooperativos: sigue UNKNOWN. Carrera `access`→`rename`: riesgo inferido, no reproducido. Sin runtime/tests/workflows/dispositivo modificados; tests/CI/Actions no ejecutados. Gates intactos: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; primera creación y efectos protegidos STOP.

---

## DELTA — PAQUETE DE REVISIÓN INDEPENDIENTE SOBRE EXCLUSIÓN DE CONTINUITY (2026-10-27)

- Preparada la solicitud [NCS_M0_INDEPENDENT_REVIEW_REQUEST_CONTINUITY_EXCLUSION_2026-10-27.md](BUILD/NCS_M0_INDEPENDENT_REVIEW_REQUEST_CONTINUITY_EXCLUSION_2026-10-27.md), commit `745043f65ecb3e4f7ca26bfc6a0e03b793ad5fc8`.
- Encargo acotado para revisión independiente: comprobar si el alcance aceptado ya determina la cobertura de escritores no cooperativos, separar hechos/inferencias/UNKNOWN y devolver criterios mínimos verificables sin elegir una política ni proponer implementación.
- La solicitud es un paquete listo para compartir; no se afirma que Perplexity, Qwen, Claude u otro modelo lo hayan recibido o revisado. El conector Codex Tasks devolvió cero entornos y cero tareas registradas; no se creó ni envió ninguna tarea remota.
- No reabrir inventarios/auditorías cerradas, STEP 7 ni YubiKey. No modificar runtime ni ejecutar tests/CI/Actions.
- Estado canónico intacto: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; primera creación y efectos protegidos STOP.

---

## DELTA — RECUPERACIÓN DEL CHAT Y HANDOFF ACTUALIZADO (2026-10-27)

- Nuevo handoff: [NCS_M0_HANDOFF_NEXT_CHAT_2026-10-27_RECOVERY_AND_BOOTSTRAP_CLOSE.md](BUILD/NCS_M0_HANDOFF_NEXT_CHAT_2026-10-27_RECOVERY_AND_BOOTSTRAP_CLOSE.md), commit `4fb6f2fbbb68204b2d6c5dc5225a6dea544e1dd9`.
- Recupera el contenido de la conversación, registra la revisión documental PB-08/Chronicle sin convertirla en tarea principal y fija el punto canónico de continuación: cerrar documentalmente el modelo de exclusión/bootstrap de Continuity usando finish-line/P-01 y el inventario Perplexity ya existentes.
- No repetir censo de 188 archivos, clasificación de Chronicle, investigación STEP 7 ni análisis de YubiKey. Esta última queda aparcada hasta que el propietario la retome.
- Primera acción del siguiente chat: leer STATUS → AI_TEAM_PROTOCOL_AND_ACTIVE_TASK → el handoff nuevo; revalidar HEAD y continuar desde la sección 6 del handoff.
- Solo documentación; runtime/tests/workflows/configuración ejecutable/dispositivo sin cambios; tests/CI/Actions no ejecutados. Estado canónico intacto.

---

## DELTA — HANDOFF COMPLETO PARA EL SIGUIENTE CHAT (2026-10-27)

- Nuevo handoff: [NCS_M0_HANDOFF_NEXT_CHAT_2026-10-27_CONTINUITY_AND_BOOTSTRAP.md](BUILD/NCS_M0_HANDOFF_NEXT_CHAT_2026-10-27_CONTINUITY_AND_BOOTSTRAP.md), commit `7f15dd8d5bd86936a5a49805fbad55af2f45b623`.
- Consolida estado canónico, límites de autorización, documentos existentes que deben reutilizarse, trabajo PB-08/Chronicle realizado, evidencia no ejecutada, investigaciones cerradas y el punto exacto de continuación.
- Continuidad inmediata: cerrar documentalmente el modelo de exclusión/bootstrap de Continuity con los artefactos existentes de finish-line/P-01 y el delta de inventario. No repetir censo de 188 archivos ni clasificación Chronicle; no perseguir `executeProtectedTransition` como objetivo principal; no volver a STEP 7 ni a la YubiKey.
- Estado sin cambio: M0 INCOMPLETO; D0/D1-DESIGN/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; authorization NOT_EVALUATED; raíz PENDING/UNKNOWN; primera creación y efectos protegidos STOP. Esta sesión fue lectura estática/documentación: no runtime/tests/workflows/configuración/dispositivo, no tests/CI/Actions.

---

## DELTA — INVENTARIO DE COLECCIONES DE CONTINUITY Y CARRERA DE BOOTSTRAP (2026-10-27)

- Actualizado [NCS_M0_PERPLEXITY_DELTA_REVIEW_2026-10-27.md](BUILD/NCS_M0_PERPLEXITY_DELTA_REVIEW_2026-10-27.md), commit `457dcc6930ffa60875f364fa069bf17d072ce542`.
- Trazadas las cinco colecciones del snapshot: `missions`, `attempts`, `doNotRepeat`, `executions`, `effectJournal`. Se registraron sus consumidores estáticos y si influyen en planificación, admisión/PREPARED/dispatch/reconciliación. El dato de Continuity sigue siendo operacional; no acredita autoridad.
- Confirmado estáticamente: `openNexoContinuityOwner` migra `legacyMemory` si el store falta aunque `allowEmptyInitialization` sea falso; la bandera solo permite snapshot vacío cuando no hay memoria heredada. Se identificaron tres callers directos ya conocidos: Chronicle, `scripts/assistants.mjs` y `scripts/simulate.mjs`.
- Lectura estática de tests: migración cubre proyección de las cinco colecciones, no-fallback ante corrupción y bloqueo de estado ausente sin flag; prueba Chronicle cubre dos invocaciones cooperantes y retry explícito. Ningún test se ejecutó. No se afirma cobertura frente a escritor que ignore el lock.
- Riesgo inferido/UNKNOWN: `continuity-store.initialize` hace lock cooperativo → `access(filePath)` → escritura temporal → `rename(tempPath, filePath)`. El código no demuestra publicación final exclusiva frente a un escritor no cooperativo; la tienda limita explícitamente sus garantías a escritores cooperativos y rutas de confianza. No se reprodujo carrera ni se afirma exploit.
- Próximo cierre documental: reutilizar la propuesta de bootstrap explícito y delimitar el modelo de exclusión que requiere el alcance M0. No inventar la política, no implementar ni ejecutar pruebas sin decisión/autorización específica.
- Solo documentación; runtime/tests/workflows/configuración/dispositivo sin cambios; tests/CI/Actions no ejecutados. Gates canónicos intactos: M0 INCOMPLETO; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; efectos protegidos STOP.

---

## DELTA — PB-08: RUTA CHRONICLE Y RECONCILIACIÓN CON CONTRATOS EXISTENTES (2026-10-27)

- Actualizado [NCS_M0_PB08_EFFECT_BOUNDARY_STATIC_REVIEW_2026-10-27.md](BUILD/NCS_M0_PB08_EFFECT_BOUNDARY_STATIC_REVIEW_2026-10-27.md), commit `fee438d00cc92d05be7ee4ddc9c0a3b03829b3d6`.
- Ruta estática de Chronicle identificada: `src/nexo/application/chronicle-append.mjs` crea los contratos de handler/verifier y llama `executeNexoStepWithContinuityOwner`; el runtime owner-backed confirma PREPARED antes de dispatch y sigue con lineage/reconciliation/outcome. Esto es mutación persistente local, no prueba de autorización constitucional.
- Reconciliado con contratos ya existentes: `NCS_M0_E_CHRONICLE_APPEND_SCOPE_AND_MUTATION_BOUNDARY_2026-10-21.md`, `NCS_M0_GENERIC_EFFECT_CONTRACT_GATE_2026-10-18.md` y `NCS_M0_EFFECT_RECONCILIATION_SETTLEMENT_CONTRACT_2026-10-18.md`. No se debe duplicar esa investigación ni introducir `effectBoundary.prepare` por analogía en la transición genérica.
- PB-08 permanece OPEN/UNKNOWN respecto a la obligación de consumir ese puerto; no se demuestra bypass ni incumplimiento. El resultado refina el alcance, no crea nuevo contrato ni cambia gates.
- Solo documentación; runtime/tests/workflows/configuración/dispositivo sin cambios; tests/CI/Actions no ejecutados. M0 INCOMPLETO; D1-IMPLEMENTATION NO AUTORIZADA; authorization NOT_EVALUATED; raíz PENDING/UNKNOWN; efectos protegidos STOP.

---

## DELTA — PB-08: TRAZA ACOTADA DE INTEGRACIÓN (2026-10-27)

- Se amplió [NCS_M0_PB08_EFFECT_BOUNDARY_STATIC_REVIEW_2026-10-27.md](BUILD/NCS_M0_PB08_EFFECT_BOUNDARY_STATIC_REVIEW_2026-10-27.md), commit `c42debfc241c3785e2e68c696165532606d8d2b7`.
- En seis módulos de integración/consumo identificados por ruta y blob no aparece referencia literal a `executeProtectedTransition`, `protected-transition` ni `effectBoundary.prepare`. Es evidencia negativa limitada a esos seis archivos, no una búsqueda exhaustiva ni prueba de ausencia de integración indirecta.
- Resultado: integración de la transición con esos módulos no demostrada; PB-08 OPEN/UNKNOWN. Próximo paso: inspeccionar los restantes módulos NCS pertinentes solo si el grafo/árbol de imports lo justifica; no repetir el censo general.
- Solo documentación; no runtime/tests/workflows/configuración/dispositivo; no tests/CI/Actions. Gates intactos.

---

## DELTA — PB-08: REVISIÓN ESTÁTICA DE EFFECTBOUNDARY (2026-10-27)

- Nuevo artefacto: [NCS_M0_PB08_EFFECT_BOUNDARY_STATIC_REVIEW_2026-10-27.md](BUILD/NCS_M0_PB08_EFFECT_BOUNDARY_STATIC_REVIEW_2026-10-27.md), commit `9f76af9cc02c49aca2fd94e8ff9135aa086874bb`.
- Hallazgo estático acotado: `createCorePorts` expone `effectBoundary.prepare` con fallback `NOT_IMPLEMENTED`, pero `executeProtectedTransition` no lo invoca antes de `conditionalCommit.commit` (blob de transición `39a602b80cda8f3939b2ffed7e726d06c21b077f`, L79-L205; commit en L194). No se concluye que sea un bypass de producción ni un efecto externo alcanzable; faltan caller/alcance y reconciliación contractual.
- PB-08 sigue OPEN/UNKNOWN; no se modifica código ni se propone parche por inferencia. Siguiente paso documental: rastrear solo callers de `executeProtectedTransition` en NCS y contrastar con STEP 3/EffectBoundary.
- Solo documentación; runtime/tests/workflows/configuración ejecutable/dispositivo sin cambios; tests/CI/Actions no ejecutados. Gates canónicos sin cambio: M0 INCOMPLETO; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; authorization NOT_EVALUATED; raíz PENDING/UNKNOWN; efectos protegidos STOP.

---

## DELTA — MATRIZ DOCUMENTAL DE VERIFICACIÓN DE LA FRONTERA PROTEGIDA (2026-10-27)

- Nuevo artefacto: [NCS_M0_PROTECTED_BOUNDARY_VERIFICATION_MATRIX_2026-10-27.md](BUILD/NCS_M0_PROTECTED_BOUNDARY_VERIFICATION_MATRIX_2026-10-27.md), commit `b84f11d6f18a8926991447f1a2c479d1e9a24268`.
- Define PB-01…PB-09 como etiquetas documentales para verificar que la primera creación no continúe hacia operaciones protegidas, que APIs directas no eludan wrappers, que Chronicle hijo no pierda admisión y que los fallos/release incierto permanezcan cerrados.
- La matriz no legitima primera creación, no demuestra una frontera implementada ni cambia estados. Primer paso siguiente: revisión estática focalizada PB-01/PB-02/PB-08 con ruta, SHA/blob, líneas y callers exactos; si falta evidencia, UNKNOWN. Reutilizar el mapa P-01 y ledgers D1; no repetir el censo general.
- Solo documentación: sin cambios runtime/tests/workflows/configuración/dispositivo; tests/CI/Actions no ejecutados.
- Estado canónico sin cambio: M0 INCOMPLETO; D0/D1-DESIGN/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; authorization NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; primera creación y efectos protegidos STOP.

---

## DELTA — CANAL HUMANO HISTÓRICO Y LÍMITE DE APLICABILIDAD P-01 (2026-10-27)

- Reconciliado el registro histórico de STEP 7: el teléfono/canal actual fue seleccionado como candidato para investigar transmisión de aprobación constitucional; C0 continúa UNESTABLISHED y no hay mecanismo/enrollment seleccionado. No debe pedirse al propietario que vuelva a escoger el candidato ya elegido.
- Esa selección no es autorización de raíz, no declara confiable el dispositivo y no define la primera creación de Continuity local no autoritativo. El mapa STEP 7 mantiene sin resolver la ceremonia de reconocimiento inicial y el enforcement protegido.
- Brecha ampliada en `NEXO_NCS/BUILD/NCS_M0_P01_FIRST_CREATION_AUTHORITY_RULE_GAP_2026-10-27.md`; no se infiere consentimiento constitucional, commissioning ni permiso de escritura.
- Gates intactos: M0 INCOMPLETO; P-01/P01-A/P01-G OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; efectos protegidos STOP.
- Solo documentación; sin cambios ejecutables, tests, workflows o configuración; no se ejecutaron tests/CI/Actions.

---

## DELTA — CRUCE DE INVESTIGACIÓN HISTÓRICA DE AUTORIDAD P-01 (2026-10-27)

- Actualizado `NEXO_NCS/BUILD/NCS_M0_P01_FIRST_CREATION_AUTHORITY_RULE_GAP_2026-10-27.md` para contrastar la brecha con la investigación histórica `docs/nexo/NEXO_AUTHORITY_FOUNDATION_BOOTSTRAP_NO_ROOT_DISASTER_RECOVERY_RESEARCH_V1_2026-09-24.md`.
- Resultado acotado: la investigación corrobora que la autoridad constitucional no puede derivarse circularmente del estado recuperado y que la recuperación humana requiere gobernanza explícita; está marcada RESEARCH ONLY y no define la legitimidad de la primera escritura local no autoritativa de Continuity. La brecha específica P01-A/P01-G sigue PENDING/UNKNOWN.
- Búsqueda documental limitada por términos; no se afirma ausencia global ni se reabren auditorías cerradas.
- Gates intactos: M0 INCOMPLETO; P-01/P01-A/P01-G OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; efectos protegidos STOP.
- Solo documentación. Sin cambios ejecutables, tests, workflows o configuración; no se ejecutaron tests/CI/Actions.

---

## DELTA — BRECHA DE REGLA LEGÍTIMA P-01 (2026-10-27)

- Nuevo artefacto: NEXO_NCS/BUILD/NCS_M0_P01_FIRST_CREATION_AUTHORITY_RULE_GAP_2026-10-27.md, commit 940f1f8f1ebd21bb131e44ccdd967f0d723a4a5e.
- Reconciliación limitada: la opción A de alcance y la opción B de separación del bootstrap no legitiman por sí solas la primera creación del archivo Continuity. STEP 7 requiere una Trust Foundation reconocida y conserva STOP BEFORE CODE; no se encontró una regla explícita aceptada en los artefactos revisados, sin afirmar ausencia en fuentes no consultadas.
- No se crea autoridad paralela ni se amplía por analogía el contexto constitucional. La regla legítima sigue PENDING/UNKNOWN; se reutiliza la línea de meta M0 existente.
- Gates intactos: M0 INCOMPLETO; P-01/P01-A/P01-G OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; efectos protegidos STOP.
- Solo documentación; sin cambios ejecutables ni tests/CI/Actions.

---
## DELTA — OBJETO CANDIDATO EXACTO P-01 Y MAPA DE CAMPOS (2026-10-27)

- Nuevo artefacto: `NEXO_NCS/BUILD/NCS_M0_P01_EXACT_CANDIDATE_OBJECT_AND_FIELD_CONSUMER_MAP_2026-10-27.md`, commit `1be36c02ed93b2c833f3be014d3a25ea05ebfab0`.
- El candidato primario queda delimitado por clase/frontera: archivo Continuity ausente identificado por el `filePath` real de `openNexoContinuityOwner`, envelope `NEXO_CONTINUITY_STORE` v1, revisión y snapshot. No se inventa una ruta universal: `continuity.json` es un nombre de layout propuesto, no una ruta forzada por las factories actuales.
- Se separan directorio de instancia, Continuity, Chronicle, locks/owner records, temporales y estado de mundo/Lúmina/legacy memory. El uso conocido de `doNotRepeat`, reconstrucción/linaje y journal puede influir en control de flujo/recuperación; no acredita autoridad, pero impide asumir que el archivo carece de consecuencias operativas.
- P01-A/B/G y la legitimidad de la primera creación siguen OPEN/UNKNOWN; no se escogió protocolo ni se creó estado. Solo documentación; sin cambios ejecutables ni tests/CI/Actions.

---

## DELTA — CLASIFICACIÓN DEL OBJETO Y ALCANCE DE AUTORIDAD P-01 (2026-10-27)

- Nueva nota: `NEXO_NCS/BUILD/NCS_M0_P01_OBJECT_CLASSIFICATION_AND_AUTHORITY_SCOPE_2026-10-27.md`, commit `5f4bc79705dc4a0c653ffadf845494ddb0641415`.
- Inventario actualizado en sección 30, commit `8c1cbf9dc7e419eea6dd5d3150c9677656f81a25`.
- Hallazgo: no debe suponerse que el almacenamiento operativo M0 requiere automáticamente establecer una raíz constitucional; tampoco debe suponerse que la intención no autoritativa legitima su creación o prueba aislamiento. Primero hay que clasificar el objeto real y sus consumidores; luego determinar la regla legítima aplicable.
- Sin cambio de gates: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; P01-A/B/G OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; efectos protegidos STOP.
- Solo documentación; sin cambios ejecutables ni tests/CI/Actions.

---

## DELTA — CRUCE P-01 CON LÍNEA DE META M0 (2026-10-27)

- Nueva reconciliación: `NEXO_NCS/BUILD/NCS_M0_FINISH_LINE_P01_DEPENDENCY_CROSSWALK_2026-10-27.md`, commit `d1c4ba548c30f9cb8a1982428b31e06da78c5e2b`.
- Inventario indexado en sección 29, commit `ef42e2513c8eb079f9feb557b06cf66d439bed64`.
- Conclusión: P01-A/G y el protocolo operacional de bootstrap siguen bloqueando M0_BUILD_COMPLETE porque la línea de meta exige un protocolo aprobado de primera creación y evidencia asociada. El gate de efectos protegidos es independiente y permanece STOP.
- No existe en los artefactos examinados una decisión aceptada que excluya bootstrap del alcance M0; no se introduce esa exclusión por inferencia.
- Estado canónico sin cambios: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; efectos protegidos STOP.
- Solo documentación; no se modificaron runtime/tests/workflows/configuración y no se ejecutaron tests/CI/Actions.

---

## DELTA — FRONTERA DE DECISIÓN DE PRIMERA CREACIÓN (2026-10-27)

- Nueva nota: `NEXO_NCS/BUILD/NCS_M0_P01_FIRST_CREATION_DECISION_BOUNDARY_2026-10-27.md`, commit `9b18cc275e84e834f31a8f1dcaa9bb6d569915fa`.
- Inventario actualizado con sección 28, commit `d5cc0461eab4cd8943f4ec4e2632c2d87a3d2f27`.
- Distinción central: que el objeto sea no autoritativo no demuestra por sí solo la legitimidad de su primera creación; una autorización normativa tampoco demuestra aislamiento, quiescencia, exclusión de escritores ni persistencia correcta. Las dos condiciones descritas son brechas de decisión, no opciones ratificadas.
- P01-A/P01-G siguen OPEN/UNKNOWN; M0 INCOMPLETO; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; efectos protegidos STOP.
- Solo documentación; sin cambios ejecutables ni ejecución de pruebas/CI/Actions.

---

## DELTA — P01-A / P01-G: FRONTERA DE LEGITIMIDAD REVISADA (2026-10-27)

- Nueva revisión: `NEXO_NCS/BUILD/NCS_M0_P01_ROOT_LEGITIMACY_BOUNDARY_REVIEW_2026-10-27.md`, commit `2e3d496a93e16f9e8861ff4ec6af91de4abc6baa`.
- Inventario actualizado con sección 27, commit `cf62a4a47c3f45911fe87ff188372937fda430b3`.
- STEP 7 confirma que Constitution Authority Context debe establecerse desde una Trust Foundation ya reconocida; el gate existente es STOP BEFORE CODE. En los artefactos examinados no hay una frontera implementada que legitime la primera creación del almacenamiento M0.
- Conclusión limitada a la evidencia documental inspeccionada: P01-A/P01-G OPEN/UNKNOWN. No crear autoridad paralela ni seleccionar filesystem/lock para compensar la legitimidad ausente.
- Gates intactos; solo documentación. No se cambiaron runtime/tests/workflows/configuración ni se ejecutaron pruebas/CI/Actions.

---

## DELTA — ESTADO DE DECISIONES P-01 RECONCILIADO (2026-10-27)

- Nueva nota: `NEXO_NCS/BUILD/NCS_M0_P01_DECISION_STATE_RECONCILIATION_2026-10-27.md`, commit `59fa87ba1569915fb88d9cd571e0298e04bb1139`.
- Inventario actualizado con sección 26, commit `870aea69f71beeafb30173f00bcdb2b462198d65`.
- A (alcance acotado no autoritativo) y B (inicialización explícita separada del commit normal) están aceptadas como decisiones de diseño en sus respectivos ámbitos. Eso no cierra P01-C: protocolo operacional, quiescencia, exclusión efectiva, resultado observable y reconciliación permanecen pendientes.
- Gates intactos: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; efectos protegidos STOP.
- Solo documentación; no runtime/tests/workflows/configuración, ni pruebas/CI/Actions ejecutados.

---

## DELTA — ENLACES DOCUMENTALES P-01 VERIFICADOS (2026-10-27)

- Nota de enlace creada: `NEXO_NCS/BUILD/NCS_M0_P01_DOCUMENTATION_LINKAGE_CHECKPOINT_2026-10-27.md`, commit `06fd872814b77f5fdd3c5426fda9d1e2a93c3aa1`.
- Inventario actualizado con sección 25, commit `70f379157da723096da9a4f9201b3febe66586a9`; indexa la nota de enlace y aclara el estado del intento previo.
- La Opción A de alcance y la Opción B de procedimiento son ejes diferentes. P-01 sigue OPEN/UNKNOWN; M0 INCOMPLETO; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; efectos protegidos STOP.
- Solo documentación: no se cambiaron runtime/tests/workflows/configuración ni se ejecutaron pruebas, CI o Actions.

---

## DELTA — P-01: MATRIZ DE DECISIONES INDEPENDIENTES (2026-10-27)

- Nuevo artefacto: `NEXO_NCS/BUILD/NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md`, commit `422342da2ce830fe736c9b675435508f4a24fe5a`. Divide P-01 en ocho dimensiones: objeto/no autoridad; aislamiento operacional; procedimiento/quiescencia; creación exclusiva; clasificación de estado; UNKNOWN/reconciliación; autoridad canónica; y pruebas/SHA.
- Inventario §24 indexa la matriz, commit `256703c664db7721ff5af8cce10f34334799b16b`.
- La matriz separa preguntas que no se sustituyen entre sí: creación exclusiva ≠ quiescencia; store committed ≠ autoridad; UNKNOWN ≠ retry; evidencia estática ≠ prueba end-to-end.
- P-01 continúa OPEN/UNKNOWN; M0 INCOMPLETO; D1/D2/D3 sin cambio; implementación NO AUTORIZADA; raíz PENDING/UNKNOWN; efectos protegidos STOP. No se modificaron runtime/tests/workflows/configuración ni se ejecutaron pruebas/CI/Actions.

---

## DELTA — P-01 CRUZADO CONTRA LA LÍNEA DE META M0 (2026-10-27)

- Inventario §23, commit `3e41901569e0af3ce5dfb25973c0a4934e8bfd8c`: mapea criterios existentes de la línea de meta M0 a evidencia disponible, estado probatorio y faltantes concretos para P-01.
- No crea otra línea de meta. Resultado: alcance Opción A elegido, pero P-01 no pasa; la ruta Chronicle puede continuar desde bootstrap hacia admisión/PREPARED/dispatch y mutación Chronicle; quiescencia general, creación exclusiva ante todos los escritores y protocolo de UNKNOWN no están demostrados.
- Tests/CI: no verificados para el SHA exacto requerido; YAML de workflow no prueba ejecución. Se requiere contrato congelado y autorización separada antes de pruebas.
- P-01 permanece OPEN/UNKNOWN; M0 INCOMPLETO; D1/D2/D3 siguen en estados canónicos; implementación no autorizada. Sin cambios ejecutables, tests, CI o Actions.

---

## DELTA — P-01: MATRIZ DIRIGIDA DE INICIALIZACIÓN Y CONSUMIDORES (2026-10-27)

- Inventario §22, commit `8b289845961653d8f85b32aa92d233e4a532d042`: relaciona el servicio de Continuity, snapshot, store y los tres callers estáticos relevantes con los límites de evidencia de cada uno.
- Resultado: la Opción A de alcance (almacenamiento local M0 estrictamente no autoritativo) está elegida, pero la separación arquitectónica no está demostrada. La ruta Chronicle puede continuar desde inicialización a admisión/ejecución dentro de la misma invocación; `simulate.mjs` enlaza la ausencia de estado de simulación con inicialización; `assistants.mjs` es un flujo compuesto Nexo/Lúmina/world-state.
- P-01 sigue OPEN/UNKNOWN: protocolo concreto, quiescencia, autoridad aplicable y creación exclusiva ante todos los escritores relevantes no están demostrados. Preservar corrupto/inválido; errores o resultados ambiguos → UNKNOWN/STOP; sin retry automático.
- No crear autoridad paralela ni ampliar Constitution Authority Context por analogía. No se cerró P-01 ni se autorizó implementación. Sin cambios ejecutables/tests/CI/Actions.

---

## DELTA — ORDEN PROPUESTO PARA RESOLVER P-01…P-10 SIN REPETIR CENSOS (2026-10-27)

- Inventario §21, commit `8606cb600f4d155fdaa7542bdcb47ef68f74aa27`: establece una secuencia documental propuesta para P-01…P-10 basada en el registro canónico existente.
- Orden: P-01 bootstrap y P-02 fronteras de dominio como entradas de diseño; P-03 admisión; P-04 locks; P-05/P-06 incertidumbre y stale; P-07 rutas reservadas; P-08 compatibilidad API/CLI; P-09 aristas pendientes contra snapshot concreto; P-10 matriz final de evidencia.
- Dependencias descritas como orden de trabajo, no como nuevas decisiones ratificadas. Si falta decisión del propietario o evidencia, conservar PENDING/UNKNOWN y detener la inferencia dependiente.
- No se cerró ni renumeró P-01…P-10. Sin cambios ejecutables, tests, CI o Actions; gates canónicos intactos.

---

## DELTA — CONDICIONES DE SALIDA PROPUESTAS PARA P-02 / P-HIST-08 (2026-10-27)

- Inventario §20, commit `51af570188b453c6547a95626cf9c6721964ba05`: concreta criterios documentales para las excepciones `assistants.mjs` y `simulate.mjs`, reutilizando P-02/P-HIST-08 y el manifiesto D1 existentes.
- `assistants.mjs`: decidir exclusión M0 o integración compuesta con solo la suboperación Nexo bajo admisión de instancia; separar explícitamente estado del mundo/memoria Lúmina y no prometer atomicidad multi-store sin contrato.
- `simulate.mjs`: decidir exclusión o frontera propia; definir inicialización de Continuity ausente y tratamiento de ruta legacy/legacyMemory sin inferir autoridad a partir de estado de simulación.
- Regla de cierre: una exclusión ratificada se registra como `OUT OF SCOPE BY DECISION`, no como bloqueo técnico. Sin decisión del propietario o evidencia de prueba vinculada al SHA, mantener `OPEN / UNKNOWN`. La matriz es propuesta documental, no ratificación ni autorización de implementación.
- Sin cambios ejecutables ni tests/CI/Actions. Gates canónicos intactos.

---

## DELTA — CALLERS RECONCILIADOS CON MANIFIESTO D1; EXCEPCIONES SIGUEN SIENDO SOLO DE DISEÑO (2026-10-27)

- Inventario §19, commit `462f1a63377c058415e5ce32cfa090c18b5d5f0b`: el manifiesto D1 existente ya clasifica `scripts/assistants.mjs` y `scripts/simulate.mjs` como `EXPLICIT_EXCEPTION — DESIGN ONLY`; el registro mantiene P-HIST-08 y P-02 abiertos.
- Esto resuelve la clasificación del hallazgo §18 sin repetir el censo: no son consumidores desconocidos nuevos, pero su exclusión no equivale a bloqueo de runtime, inaccesibilidad ni aislamiento Nexo/Lúmina probado. No se declara vulnerabilidad por esta observación aislada.
- Pendiente: conservar explícita la diferencia entre exclusión del alcance M0, comportamiento ejecutable actual y evidencia requerida para afirmar aislamiento/inaccesibilidad. No cerrar P-02/P-HIST-08 sin decisión del propietario.
- No se ejecutaron pruebas/CI/Actions ni se modificó runtime/workflows. Gates canónicos sin cambios: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autoridad `NOT_EVALUATED`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — DOS CALLERS DIRECTOS FUERA DE LAS RAÍCES EXPLÍCITAS DEL IMPORT-GRAPH TEST (2026-10-27)

- Inventario §18, commit `9fc9d55e4e55f071b2ec19515d34e5a6c9049f38`: cruce estático confirma que `scripts/simulate.mjs` (blob `1b5e39b681486f583c1779770c52dd913227dfa1`) y `scripts/assistants.mjs` (blob `d31c6dba86159ee0403f0cc1c236b89863e4d5cb`) llaman directamente a `openNexoContinuityOwner`, pero no son raíces explícitas de `auditNexoImportGraph` en `entrypoint.test.mjs`.
- `src/nexo/application/chronicle-append.mjs` (blob `5a20044bcddbaee79d0117934eefaea5f3b2c3bc`) sí está afirmado como alcanzado transitivamente por el test desde sus raíces. Este contraste no declara vulnerabilidad ni decide si simulate/assistants están dentro del alcance D1; esa clasificación debe reutilizar el censo y contrato existentes.
- Siguiente paso: contrastar únicamente estos dos callers con el alcance D1 ya documentado, sin rehacer el inventario completo. Sin tests/CI/Actions ni cambios ejecutables. Gates intactos.

---

## DELTA — TRAZABILIDAD B.5–B.7 REFINADA; CONSULTA DIRECTA DE ACTIONS BLOQUEADA POR EL CONECTOR (2026-10-27)

- Inventario §17 actualizado en commit `ba9a20ce519be4f10f92062fa5b6548ff8ff6984`. Corrección importante: `tests/nexo/entrypoint.test.mjs` sí implementa un recorrido recursivo de imports/re-exports estáticos desde dos raíces y guardas explícitas de módulos legacy; no describirlo como prueba superficial.
- Límite demostrado por inspección del código: ese recorrido usa regex para imports/exports estáticos y dos raíces declaradas; no prueba por sí solo `import()` dinámico, resolución por alias/loader, todos los callers del repositorio ni cada ruta indirecta potencial. Los tests de protected transition y Chronicle respaldan propiedades locales, no legitimidad constitucional global.
- Se intentó consultar solo lectura el historial con `mcp__GitHub__fetch` hacia endpoints públicos REST de Actions y la página del workflow; el conector rechazó esas URLs con `INVALID_ARGUMENT` (“not an allowed public GitHub repository or search endpoint”). Por tanto, la documentación oficial de GitHub describe una API existente, pero esa consulta no produjo datos de ejecuciones en esta sesión. No usarla como evidencia de run, y no lanzar/repetir workflows.
- Siguiente tarea: cruzar las dos raíces de `auditNexoImportGraph` con el censo de callers ya existente y enumerar solo las rutas fuera de alcance. No rehacer el censo ni cambiar tests/runtime.
- Sin ejecución de tests/CI/Actions ni cambios ejecutables. Gates intactos: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autoridad `NOT_EVALUATED`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — COBERTURA DE TESTS NO EQUIVA A CRITERIOS DE CIERRE (2026-10-27)

- Inventario §17, commit `e57a316fdfa14abcafdbdc51d8bed3caa1808822`: inspección estática de `entrypoint.test.mjs`, `protected-transition.test.mjs` y `chronicle-runtime.test.mjs` identifica cobertura útil, pero no demuestra exhaustividad del grafo de callers/no-bypass ni autoridad constitucional independiente.
- Esta es una limitación de evidencia, no una afirmación de que las pruebas definitivamente no cubran esos casos. Falta mapear cada criterio B.5–B.7 del documento de línea de meta al test/assertion exacto y a una ejecución ligada al SHA.
- No se ejecutaron tests ni CI. No se alteró runtime/workflows. Gates intactos: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autoridad `NOT_EVALUATED`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — LIMITACIÓN DE CONSULTA DE HISTORIAL DE ACTIONS DOCUMENTADA (2026-10-27)

- Inventario §16, commit `5c67bb47d011b2762411c5e865c1ec03bbee51e8`: los path filters de ambos workflows M0 no incluyen `NEXO_NCS/STATUS.md` ni `NEXO_NCS/BUILD/**`; los checkpoints documentales no son evidencia de disparo de CI.
- La herramienta de runs disponible en esta sesión solo consulta runs asociados a un commit y declara filtro de pull requests/primera página. No hay acción expuesta de solo lectura para listar historial por workflow/archivo. No se inventó run ID ni se usó una acción de re-ejecución.
- Enlaces de inspección manual de historial, solo lectura:
  - https://github.com/snowdenxrp/aldea-ia/actions/workflows/nexo-m0-acceptance.yml
  - https://github.com/snowdenxrp/aldea-ia/actions/workflows/nexo-m0-repair-crash-cuts.yml
- Criterio: registrar `run_id`, `head_sha`, evento, conclusión, pasos ejecutados y blobs de test/runtime. Sin esa relación, `CI NO VERIFICADO`; no inferir éxito ni fallo.
- Sin ejecución de tests/CI/Actions y sin cambios ejecutables. Gates intactos: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autoridad `NOT_EVALUATED`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — WORKFLOWS M0 IDENTIFICADOS; EJECUCIÓN AÚN NO VINCULADA A SHA (2026-10-27)

- Corrección documentada en el inventario §15, commit `4059f658038c09cdf78607af625c8ebd5fde43e9`: sí existen workflows dedicados en esta rama.
- `.github/workflows/nexo-m0-acceptance.yml` (blob `60323063fe6656eb7e7710825f327fa7e39526c3`) selecciona `chronicle-runtime.test.mjs` y `continuity-migration.test.mjs` bajo triggers/path filters específicos.
- `.github/workflows/nexo-m0-repair-crash-cuts.yml` (blob `35e93581fd33912165f7adfb9656952e76c567fa`) también ejecuta `continuity-migration.test.mjs` y regresiones de reparación.
- Por tanto, §14 queda precisado: la ausencia de `continuity-migration.test.mjs` en el script general `package.json` no implica que falte de todos los runners.
- No se encontró en esta revisión un run ID verificable asociado al SHA exacto de los tests/runtime. El status combinado del commit documental no tenía checks; esto no permite inferir resultado de commits de implementación.
- Próximo paso: verificar historial de Actions, `head_sha`, jobs, pasos y conclusión de un run existente; no disparar ni reintentar workflows.
- Sin cambios ejecutables ni ejecución de tests/CI/Actions. Gates intactos: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autoridad `NOT_EVALUATED`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — MATRIZ ESTÁTICA DE TESTS Y SELECCIÓN DEL RUNNER (2026-10-27)

- Inventario ampliado en §13–14: [NCS M0 bootstrap objects and consumers inventory](BUILD/NCS_M0_BOOTSTRAP_OBJECTS_AND_CONSUMERS_INVENTORY_2026-10-27.md), commit `492d15a159fbed0f9e07cb02c8865e9e002ea8d2`.
- Blobs inspeccionados: `chronicle-runtime.test.mjs` `0bf35f0dc1aadb121a8b2145b4963bacd5641c04`; `continuity-migration.test.mjs` `0bef1b93c6268042f14830c97e084d0a543e05f4`; `package.json` `e45dc6d215db53ea2758009cd501f565634e3610`; `runtime.js` `9d3d5109753e8ba96fc287c269da275112645523`; `owner-backed-runtime.mjs` `a7a014489209273ce78d0103afa785728d4c467c`.
- Hallazgo de selección: el script `test` de `package.json` sí enumera `chronicle-runtime.test.mjs`, pero no enumera `continuity-migration.test.mjs` en la cadena inspeccionada. Esto no prueba que ningún otro runner ejecute este último. Los workflows CI reales aún no se han enumerado ni verificado.
- Siguiente paso: identificar workflow real y selección de tests; verificar si existe un run previo con SHA exacto. No ejecutar tests/CI ni cambiar workflows.
- Sin cambios ejecutables. Gates intactos: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autoridad `NOT_EVALUATED`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — CRUCE CHRONICLE CON OWNER-BACKED RUNTIME (2026-10-27)

- Ampliado el inventario existente, §11–12: [Inventario de bootstrap y consumidores](BUILD/NCS_M0_BOOTSTRAP_OBJECTS_AND_CONSUMERS_INVENTORY_2026-10-27.md), commit `bddf1e096bc282f3f426a3d1aa3a8011c5136c36`.
- Fuentes de la cadena: `chronicle-effect.mjs` blob `6daf742eb0048724557151a728bf807613a854e9`; `chronicle-observation.mjs` blob `82c7531fcb143f38a5f121ffcc5b5ab44a9d419f`; `owner-backed-runtime.mjs` blob `a7a014489209273ce78d0103afa785728d4c467c`.
- Hallazgo estático acotado: el runtime exige confirmación de PREPARED y revisión incrementada antes del dispatch; después exige reconciliación y confirmación del resultado terminal. UNKNOWN no se promueve a completado. Esto describe el módulo inspeccionado, no demuestra autorización constitucional, cierre de entrypoints ni efecto externo real.
- Próximo paso acotado: cruzar los tests existentes con PREPARED, recuperación, postcondition y resultado terminal para registrar cobertura documental y brechas; no ejecutar tests ni CI sin autorización separada.
- Sin cambios ejecutables y sin tests/CI/Actions. Gates intactos: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autoridad `NOT_EVALUATED`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — LECTORES CHRONICLE Y LÍMITES DE LA API PÚBLICA (2026-10-27)

- Ampliado el inventario existente, §10: [Inventario de bootstrap y consumidores](BUILD/NCS_M0_BOOTSTRAP_OBJECTS_AND_CONSUMERS_INVENTORY_2026-10-27.md), commit `89689aa1fb29e1d52c6556aaf3e21702571ca875`.
- Fuentes adicionales: `application/index.mjs` blob `fd2f219f5f3731cb0badfe0b4ab2f26afdea14c3`; `adapters/chronicle-effect.mjs` blob `6daf742eb0048724557151a728bf807613a854e9`; `core/chronicle-settlement-contract.mjs` blob `4d04930cbf67b5943916cc497dd44b14c87e27bd`; `scripts/nexo.mjs` blob `e471eb478a09aa8a9a8323795583e198cdf0a127`.
- La API pública consultada expone `runNexoChronicleAppend` como caso de uso mutador Chronicle; adapter/store hacen lectura local para idempotencia/observación y append. El contrato estructural de settlement no es autenticación, atribución causal ni garantía de durabilidad.
- La ausencia de una exportación pública de lectura Chronicle no demuestra ausencia de imports internos/externos. La validación de rutas contra raíz legítima, los consumidores privados y las pruebas de caminos éxito/conflicto/UNKNOWN siguen abiertos. No se cierra D1.
- Sin cambios ejecutables ni tests/CI/Actions. Gates intactos: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autoridad `NOT_EVALUATED`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — MATRIZ DE CONSUMIDORES Y ARISTAS DE BOOTSTRAP (2026-10-27)

- Inventario ampliado con matriz de consumidores concretos de `missions`, `attempts`, `doNotRepeat`, `executions`, `effectJournal`, entradas Chronicle, locks y `owner.json`: [Inventario de bootstrap y consumidores, §9](BUILD/NCS_M0_BOOTSTRAP_OBJECTS_AND_CONSUMERS_INVENTORY_2026-10-27.md), commit `5a1676df7d95270ae52dc587fb2edda8084014fd`.
- Evidencia adicional de fuentes de la rama: `continuity-snapshot.mjs` blob `56cbd1753f1fa3fb67c3592e5a5664b58d96c4c3`; `continuity-operations.mjs` blob `cc295e3bf9fe1c0c4ae7e0de172d0d22e8d9b3c5`; `continuity-queries.mjs` blob `e1915e94e53e71d37a37952fead37ba62bdae79a`; `orchestrator.js` blob `de257324cabfaae69219f71e598bb83c1aafc0a1`.
- Aristas todavía abiertas: admisión → runtime/adapter; legacy memory → snapshot Continuity; journal → dispatch/settlement/reconciliation; queries → snapshot dentro del alcance D2; locks locales → límites de escritores no cooperantes. No se declara cerrado el grafo D1.
- La evidencia apoya que el estado es operacionalmente significativo; no acredita autoridad constitucional ni que cada efecto real quede reflejado por el journal. La proyección legacy conserva las cinco colecciones y requiere contrato de legitimidad/separación Nexo-Lúmina.
- Sin cambios de runtime/tests/workflows/configuración ejecutable; no se ejecutaron tests, CI ni Actions. Gates sin cambios: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; `authorization: NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — INVENTARIO DE OBJETOS DE BOOTSTRAP Y CONSUMIDORES (2026-10-27)

- Nuevo documento: [NCS M0 — Inventario estático de objetos de bootstrap y consumidores](BUILD/NCS_M0_BOOTSTRAP_OBJECTS_AND_CONSUMERS_INVENTORY_2026-10-27.md), commit `6d99174afcc2b38aba6754c1e1c02def83b7bf57`.
- Contraste estático realizado con blobs concretos de `nexo-chronicle-session.mjs`, `chronicle-append.mjs`, `continuity-service.mjs`, `continuity-store.mjs`, `chronicle-store.mjs`, decisión de estado ausente, contrato de raíz y manifiesto D1.
- Se separan: stores operacionales Continuity/Chronicle; locks por-store y sus `owner.json`; temporales; y el lock compartido de instancia que solo aparece como propuesta de diseño. `continuity.json`/`chronicle.json` son nombres del layout propuesto, no rutas forzadas por las factories actuales.
- Conclusión limitada: Continuity participa en admisión/reconstrucción y Chronicle en append; por ello no está probado que sean «sin consecuencias operativas». Tampoco está demostrado que constituyan raíz constitucional. Alcance local sigue `UNKNOWN/PENDING`.
- Se conserva la opción B como separación de operaciones aceptada en diseño; la precondición legítima para crear el primer estado sigue sin definirse/verificarse. Las banderas de inicialización no son autoridad; la ruta Chronicle puede continuar más allá de crear stores en la misma invocación según inspección estática.
- Siguiente paso acotado: mapear los consumidores ya conocidos a objetos/colecciones y añadir solo aristas no resueltas; no repetir el censo D1 completo.
- Sin cambios de runtime, tests, workflows ni configuración ejecutable; no se ejecutaron pruebas, CI ni Actions. Gates intactos: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; `authorization: NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — ALCANCE DE BOOTSTRAP Y AUTORIDAD LOCAL SEPARADOS (2026-10-27)

- Registro de decisiones ampliado con la sección 11: [D0–D3 Decision Register](BUILD/NCS_M0_D0_D1_D2_D3_DECISION_REGISTER_2026-10-24.md), commit `21d476930a99e63d2c9326b673dfca2f34710333`.
- Se separan dos preguntas antes mezclables: (1) si el bootstrap crea únicamente almacenamiento local no autoritativo o toca estado constitucional/genesis; (2) qué regla aprobada legitima la primera creación local.
- Alternativas documentadas: L (almacenamiento interno estrictamente no autoritativo, sujeto a aceptación explícita y contratos); C (estado constitucional/genesis, bloqueado hasta base de confianza y frontera independiente); U (alcance no demostrado, estado conservador actual UNKNOWN/BLOCKED).
- No se inventó `BootstrapAuthority`, no se amplió por analogía Constitution Authority Context y no se convirtió el alcance L en permiso para inicializar. Se exige identificar objetos/archivos y consumidores antes de decidir.
- No se cierran P-01…P-10 ni se cambia la línea de meta M0 existente. No se modificaron runtime/tests/workflows/configuración ejecutable; no se ejecutaron tests, CI ni Actions.
- Gates intactos: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; `authorization: NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — ALCANCE B2 SIGUE PENDIENTE (2026-10-27)

- Registro actualizado: [NCS M0 D0–D3 — registro de decisiones](BUILD/NCS_M0_D0_D1_D2_D3_DECISION_REGISTER_2026-10-24.md), sección 10, commit `0275b124d56b20c009c5461a67365210922d4d75`.
- Pregunta pendiente documentada: si B2 exige aislar toda inicialización explícita local no autoritativa de la admisión/PREPARED/dispatch/Chronicle en la misma invocación (A), si aplica solo a rutas con alcance de efecto y exclusiones expresas (B), o si se conserva sin selección hasta cerrar alcance y evidencia (C).
- Estado de decisión actual: C — no seleccionar todavía. Es una recomendación conservadora de trabajo, no ratificación del propietario. B2 sigue PROPUESTA / NO RATIFICADA.
- No se cierran ni renumeran P-01…P-10. No se creó una segunda línea de meta; sigue vigente `NCS_M0_FINISH_LINE_AND_ACCEPTANCE_CRITERIA_2026-10-24.md`.
- Siguiente paso: resolver esta pregunta solo con el alcance M0 aceptado y el manifiesto D1 vigente; después actualizar la trazabilidad existente. No repetir el censo salvo cambio de fuente.
- Sin cambios de runtime, tests, workflows o configuración ejecutable; no se ejecutaron pruebas, CI ni Actions.
- Gates sin cambio: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; `authorization: NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# DELTA — REVISIÓN ADVERSARIAL CONTRA LA LÍNEA DE META M0 EXISTENTE (2026-10-27)

- Nuevo documento: [Revisión adversarial del contrato candidato frente a línea de meta y decisiones canónicas](BUILD/NCS_M0_CANDIDATE_CONTRACT_ADVERSARIAL_RECONCILIATION_2026-10-27.md), commit `555f0c7f50939fa0fb1ddb676d1ab64b28b68b0d`.
- Hallazgo principal: **no crear otra línea de meta M0**. Ya existe `NCS_M0_FINISH_LINE_AND_ACCEPTANCE_CRITERIA_2026-10-24.md`, cuya base de cierre fue aceptada por el propietario; los criterios A1–A7 del contrato candidato deben mapearse como sub-obligaciones a los criterios A–E existentes, no reemplazarlos.
- Revisión cruzada realizada contra el registro D0–D3, el manifiesto D1, el contrato de raíz de instancia, las decisiones de bootstrap A/B y los contratos STEP 7 de Constitution Authority Context / Trust Foundation.
- No se halló contradicción que invalide las decisiones de alcance A u operacional B. Sí permanecen dependencias críticas: protocolo de bootstrap/quiescencia, cierre del grafo D1, definición de B2 como obligación de diseño y evidencia independiente de Trust Foundation. La inicialización de estado local no concede autoridad constitucional.
- B2 sigue candidato pendiente, no regla ratificada. La ruta Chronicle es una brecha estática identificada, no una prueba de ejecución ni una autorización para reparar.- No se ejecutaron runtime/tests/CI/Actions ni se modificó runtime, tests, workflows o configuración ejecutable.
- Siguiente acción: resolver solo decisiones abiertas del registro D0–D3 y enlazar obligaciones a la línea de meta existente; no repetir el censo D1 sin cambio de fuente y no crear un segundo acta/línea de cierre.
- Gates intactos: M0 `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; exclusión global de repair `UNKNOWN`.

---

# DELTA — RECONCILIACIÓN DEL CANDIDATO CON DECISIONES CANÓNICAS A/B (2026-10-27)

- Revisé el contrato candidato contra `NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md`, `NCS_M0_ABSENT_STATE_INITIALIZATION_DECISION_2026-10-26.md`, `STEP_7_TRUST_FUNCTION_ROOT_ROLE_MAP_2026-10-08.md` y `STEP_7_MINIMUM_GENESIS_TRUST_FOUNDATION_CONTRACT_2026-10-08.md`.
- Se aclaró en la sección 9 del [contrato candidato](BUILD/NCS_M0_BOOTSTRAP_AUTHORITY_PERSISTENCE_BOUNDARY_CONTRACT_CANDIDATE_2026-10-27.md), actualización commit `5f14ed2542afb095fb493056496cc2ab3d4839b1`, que **Opción A y Opción B son ejes compatibles**: A delimita el alcance del estado local (estrictamente no autoritativo); B separa la inicialización explícita del commit condicional normal.
- Cuatro preguntas permanecen separadas: (1) qué estado local puede crear M0; (2) cómo se separa y protege la operación de creación; (3) qué precondición legítima permite solicitarla — aún `UNKNOWN/PENDING`; (4) qué autoriza efectos — permanece bajo los contratos de autoridad/enforcement y STOP.
- El mapa Trust Function/Root Role declara que el reconocimiento inicial independiente y la aplicación protegida real no están demostrados. Genesis Trust Foundation sigue candidato sujeto a ataque; no se creó `BootstrapAuthority` ni se amplió el contrato constitucional por analogía.
- B2 (bootstrap no debe cruzar silenciosamente al despacho) permanece propuesta para ataque, no decisión ratificada ni garantía implementada. La ruta Chronicle continúa siendo brecha estática identificada.
- No se ejecutaron código/tests/CI/Actions ni se modificó runtime, tests, workflows o configuración ejecutable.
- Próximo paso: revisión adversarial acotada de esta reconciliación contra el resto del contrato candidato y definir criterios de salida finitos para M0; no repetir la auditoría Chronicle ni crear otro contrato de autoridad.
- Gates sin cambios: M0 `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; exclusión global de reparaciones `UNKNOWN`.

---

# DELTA DE CONTINUIDAD — CONTRATO CANDIDATO DE FRONTERAS M0 (2026-10-27)

- Se creó [NCS_M0_BOOTSTRAP_AUTHORITY_PERSISTENCE_BOUNDARY_CONTRACT_CANDIDATE_2026-10-27.md](BUILD/NCS_M0_BOOTSTRAP_AUTHORITY_PERSISTENCE_BOUNDARY_CONTRACT_CANDIDATE_2026-10-27.md), commit `a8ff210d4d9758d86db62c8bee69e90fe1c26490`.
- Es un **candidato de diseño, no ratificado, STOP BEFORE CODE**. Traduce los hallazgos del mapa estático en obligaciones falsables para aislamiento de bootstrap, autoridad actual, separación Nexo/Lúmina, persistencia, concurrencia, STOP/reparación y línea de meta de M0. Reutiliza los gates existentes; no inventa un trust root ni un gate universal.
- Importante: el gate STEP 7 existente sigue diciendo que no se implemente `Constitution Authority Context` hasta definir/atacar primero la frontera de Trust Foundation. Este documento no reemplaza ni anula ese gate.
- Próximo trabajo: adversarial review del candidato contra MASTER/CORE y contratos propietarios existentes, resolver contradicciones concretas y definir una línea de meta finita para M0. No volver a auditar Chronicle desde cero y no implementar antes de ratificar requisitos.
- No se ejecutaron código/tests/CI/Actions; no se modificó runtime, tests, workflows ni configuración ejecutable.
- Gates vigentes: M0 `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; exclusión global de reparaciones `UNKNOWN`.

---

# DELTA DE CONTINUACIÓN — MAPA DE CONSUMIDORES Y CARRERA DE BOOTSTRAP (2026-10-27)

- Se amplió el mapa estático existente con una lectura dirigida de las cinco colecciones, los tests relevantes (solo lectura) y la secuencia exacta de `initialize()`: [NCS_M0_STATIC_CONSUMER_MAP_QWEN_CONSOLIDATION_2026-10-27.md](BUILD/NCS_M0_STATIC_CONSUMER_MAP_QWEN_CONSOLIDATION_2026-10-27.md), nuevo commit `4e2f70ea83029ad08a6581e256e53293a4905d7e`.
- Consumidores: `missions` afecta reconstrucción/admisión de pasos; `attempts` afecta reconstrucción de resultados y bloqueos; `doNotRepeat` filtra planificación; `executions` conserva linaje/idempotencia pero no prueba verdad externa; `effectJournal` condiciona PREPARED/reconciliación/recuperación. Esto describe influencia operacional, no autoridad constitucional.
- Tests leídos estáticamente: `continuity-migration.test.mjs`, `assistants-runtime-cli.test.mjs`, y el caso concurrente de `chronicle-runtime.test.mjs`. Ninguno fue ejecutado; las aserciones del archivo no son resultados de CI.
- Precisión de concurrencia: el lock serializa escritores cooperativos; el flujo de inicialización usa `access(filePath)`, luego `.tmp` estable y `rename`. Un escritor no cooperativo puede competir en esa ventana; efecto real depende de filesystem/plataforma y permanece UNKNOWN, no reproducido. El propio store excluye garantías globales/sandbox/durabilidad universal.
- Gates sin cambios: M0 `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reparaciones excluidas de M0. No se ejecutaron código/tests/CI/Actions ni se modificó runtime/tests/workflows/configuración ejecutable.
- Punto siguiente: no rehacer Chronicle ni el informe Perplexity. Revisar únicamente contradicciones documentales concretas y preparar, sin implementar, un contrato canónico que separe aislamiento, autoridad, persistencia y concurrencia. Mantener writers no cooperativos, plataforma objetivo y alcance global como UNKNOWN hasta evidencia adecuada.

---

# CONTINUIDAD PARA SIGUIENTE CHAT — HANDOFF BOOTSTRAP DELTA (2026-10-27)

- **Siguiente chat: empezar por este handoff detallado:** [`BUILD/NCS_M0_HANDOFF_NEXT_CHAT_2026-10-27_BOOTSTRAP_DELTA.md`](BUILD/NCS_M0_HANDOFF_NEXT_CHAT_2026-10-27_BOOTSTRAP_DELTA.md), commit `51a7392efca84b29b0ac5acef4015657cd233277`.
- Leer después [la revisión de delta Perplexity](BUILD/NCS_M0_PERPLEXITY_DELTA_REVIEW_2026-10-27.md), commit `c361694c28c7f108c054e09dad963eba5fc6e235`; no rehacer el análisis Chronicle ya documentado.
- Punto exacto: completar el mapa estático de consumidores de todas las colecciones de continuidad; lectura estática de tests pertinentes (sin ejecutar); acotar el riesgo de inicialización frente a escritores no cooperativos. Detalles, matriz y límites en el handoff.
- Esta actualización es solo documental. No se ejecutaron tests/CI/Actions; no se cambió runtime, tests, workflows ni configuración ejecutable. No se consultaron logs/historial de Actions.
- Gates sin cambios: M0 `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reparaciones excluidas de M0.
  
---

# CONSOLIDACIÓN ESTÁTICA DE CONSUMIDORES + QWEN (2026-10-27)

- Nuevo documento de consolidación: [NCS_M0_STATIC_CONSUMER_MAP_QWEN_CONSOLIDATION_2026-10-27.md](BUILD/NCS_M0_STATIC_CONSUMER_MAP_QWEN_CONSOLIDATION_2026-10-27.md), commit `7c2af84aa9871f5388201cbe6f365576d2e368ac`.
- **Corrección del inventario:** el mapa estático dirigido ha identificado al menos tres llamadores directos de `openNexoContinuityOwner`: `src/nexo/application/chronicle-append.mjs`, `scripts/simulate.mjs` y `scripts/assistants.mjs`. Las referencias anteriores que limitaban las rutas revisadas a dos llamadores quedan superadas. No se declara exhaustividad global.
- Se consolidó el mapa de las cinco colecciones (`missions`, `attempts`, `doNotRepeat`, `executions`, `effectJournal`), sus consumidores conocidos y los límites de lo que cada lectura permite afirmar.
- El test de concurrencia de Chronicle se leyó estáticamente; **no se ejecutó**. La cobertura que declara no demuestra exclusión frente a escritores no cooperativos, atomicidad multi-store ni durabilidad universal.
- La entrada `runNexoRuntimeRepairSession` bloquea localmente con `NEXO_M0_OPTION_A_EFFECT_EXCLUDED`; la exclusión global de módulos de reparación sigue `UNKNOWN`.
- Precisión de concurrencia: `continuity-store.mjs` usa el temporal determinista `${filePath}.tmp`; `initialize()` hace `access(filePath)` y después publica mediante `rename`. Un escritor no cooperativo podría competir entre esas operaciones en plataformas donde `rename` sustituye el destino. Es riesgo inferido, no fallo reproducido; la semántica del dispositivo destino y la lista global de escritores siguen `UNKNOWN`.
- Qwen aportó criterios adversariales y condiciones falsables, pero no inspeccionó el repo; sus conclusiones no cuentan como evidencia técnica independiente.
- No hubo cambios de runtime/tests/workflows/configuración; no se ejecutaron tests ni CI.
- Gates sin cambios: M0 `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reparaciones excluidas de M0.

# MAPA ESTÁTICO AMPLIADO — RUTAS DE BOOTSTRAP Y OPERACIÓN (2026-10-27)

- **Chronicle:** `scripts/nexo-chronicle-session.mjs` expone `--initialize-continuity`; `src/nexo/application/chronicle-append.mjs` puede inicializar continuidad y continuar dentro de la misma invocación hasta `PREPARED` y el handler `chronicle_append`, que muta el almacén Chronicle. Ruta confirmada estáticamente; separación de inicialización/despacho no demostrada; autorización sigue `NOT_EVALUATED`.
- **Simulación:** `scripts/simulate.mjs` habilita inicialización vacía de continuidad cuando falta el archivo de mundo, luego avanza y persiste el mundo. En el `main` inspeccionado no se vio despacho Chronicle, pero sí persistencia de simulación. No confundirla con autoridad constitucional.
- **Reparaciones:** el runtime del producto bloquea `runNexoRuntimeRepairSession` con `NEXO_M0_OPTION_A_EFFECT_EXCLUDED`, coherente con la exclusión de reparaciones de M0. Los módulos dedicados `nexo-repair-entrypoint`/`nexo-repair-dispatch` siguen existiendo y pueden ejecutar reparaciones si se invocan con un owner y una obligación PREPARED; su existencia no demuestra que el runtime del producto los llame. Mantenerlos fuera del alcance M0 o verificar callers separados.
- **Consultas:** `src/nexo/application/continuity-queries.mjs` lee sin inicializar; no es un bootstrap y describe el plan como información que no autoriza despacho.
- Este es un mapa de las rutas inspeccionadas, no un grafo global exhaustivo. No se consultaron tests/CI ni se ejecutó código.
- Próximo punto: resolver la frontera de invocación del bootstrap Chronicle y la regla para inicialización acoplada a ausencia del archivo de mundo; no hacer cambios de runtime hasta que esas garantías se expresen en un contrato canónico verificable.
- Segundo pase estático y criterios BA-01–BA-10 registrados en `BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md` (último commit `d5bd86b8d0f4655d7ce02f3c753a0c6afdadae69`): dos llamadores directos observados de `openNexoContinuityOwner` en las rutas revisadas (Chronicle y simulación); ambas pueden continuar a trabajo/persistencia en la misma invocación. El mapa no es globalmente exhaustivo; búsqueda indexada vacía no cuenta como evidencia negativa. Criterios propuestos: bootstrap aislado, sin admisión/dispatch/reconciliación/mutación de dominio en la misma invocación; la autoridad de creación sigue UNKNOWN/PENDING. BA-01–BA-10 no ejecutados ni verificados. Solo documentación; no runtime/tests/workflows/configuración ni CI.
- Nueva delimitación de diseño registrada en la propuesta (último commit `9855fb3db396251d093e537100f9c33ecc55acae`): D1 = almacenamiento estrictamente no autoritativo; D2 = bootstrap sujeto a autoridad constitucional; D3 = mantener STOP. Recomendación documental: conservar D3 y estudiar D1 sin darla por aceptada; no crear un owner paralelo. La distinción requiere decisión contractual explícita antes de implementación.
- Detalle y matriz: [Propuesta de contrato de bootstrap explícito](BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md).

---
# EVIDENCIA ADICIONAL — EL HANDLER DE CHRONICLE ES UNA MUTACIÓN PERSISTENTE (2026-10-27)

- `src/nexo/adapters/chronicle-effect.mjs`: el handler `chronicle_append` invoca `store.append(...)` y puede devolver `completed` cuando el almacén confirma `committed`/`already_present`.
- `src/nexo/core/owner-backed-runtime.mjs`: el flujo persiste `PREPARED` y luego llama a `adapter.executePrepared`. Unido al hallazgo previo, esto confirma que la invocación que inicializa continuidad puede continuar hasta una mutación persistente de Chronicle; la respuesta pública sigue declarando `authorization: NOT_EVALUATED`, y no se identificó una evaluación de autoridad que detenga esa ruta.
- Es evidencia estática del camino de código, no prueba de ejecución real ni afirmación sobre todos los efectos de Nexo. No se consultaron tests ni CI.
- Implicación: no tratar `--initialize-continuity` como una inicialización inocua/aislada; la separación de Opción A sigue sin demostrarse y la implementación continúa STOP/UNKNOWN.
- Detalle: [Propuesta de contrato de bootstrap explícito](BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md).

---
# BLOQUEO PRIORITARIO — BOOTSTRAP DE CONTINUIDAD CONECTADO A RUTA DE CHRONICLE (2026-10-27)

- Confirmado por lectura estática de `scripts/nexo-chronicle-session.mjs` y `src/nexo/application/chronicle-append.mjs`: existe la bandera `--initialize-continuity`; si falta continuidad y se activa, `runNexoChronicleAppend` puede inicializar el store, admitir una misión y continuar hasta `executeNexoStepWithContinuityOwner` en la misma invocación.
- La respuesta mantiene `authorization: NOT_EVALUATED`, pero eso no detiene automáticamente el flujo. No se concluye que se otorgue autoridad constitucional; sí que la separación operacional exigida por Opción A no está demostrada.
- Opción B previa = mecanismo de persistencia (bootstrap explícito separado del commit condicional). Opción A actual = alcance no autoritativo del estado local. Son ejes distintos; ambos siguen vigentes.
- Antes de cualquier cambio ejecutable, resolver cómo impedir que la operación de inicialización por sí misma continúe hacia admisión/despacho. No bastan el nombre de la bandera ni una etiqueta NOT_EVALUATED. No se implementó solución.
- Detalle: [Propuesta de contrato de bootstrap explícito](BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md), sección “Hallazgo prioritario de consumidores”.
- Solo lectura y documentación. No cambios de runtime/tests/workflows/configuración; no tests/CI. Gates: M0 INCOMPLETO; autoridad raíz PENDING/UNKNOWN; autorización NOT_EVALUATED; efectos protegidos STOP.

---
# ACTUALIZACIÓN PRIORITARIA — MAPA PRELIMINAR DE CONSUMIDORES: SEPARACIÓN AÚN NO DEMOSTRADA (2026-10-27)

- Lectura estática dirigida encontró que `continuity-snapshot.mjs` declara datos operacionales sin autoridad, pero el snapshot incluye `effectJournal`, consumido por el owner/runtime para operaciones y reconciliación. Esto no prueba una concesión de autoridad, pero impide dar por demostrada la inocuidad del bootstrap sin completar el grafo de consumidores.
- `continuity-service.mjs` permite inicialización vacía solo mediante `allowEmptyInitialization: true` (por defecto `false`); `scripts/simulate.mjs` pasa ese valor según la ausencia del archivo de mundo y abre el owner de continuidad. Esta relación debe trazarse antes de aceptar la separación como segura.
- Referencia y detalle: [Propuesta de contrato de bootstrap explícito](BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md), sección “Primer mapa estático dirigido de consumidores”.
- Próximo paso: completar el mapa de llamadas a `openNexoContinuityOwner`/inicializador y sus consumidores de dispatch/reconciliación. Opción A sigue elegida como alcance, pero la separación no está demostrada: implementación STOP/UNKNOWN.
- Solo lectura y documentación; no runtime/tests/workflows/configuración; no tests/CI.

---
# ACTUALIZACIÓN PRIORITARIA — EL PROPIETARIO ELIGE OPCIÓN A PARA EL ALCANCE DE BOOTSTRAP LOCAL (2026-10-27)

- El propietario eligió **Opción A de alcance**: estudiar la inicialización explícita de almacenamiento local M0 exclusivamente no autoritativo y acotado. Esto no debe confundirse con opciones A/B/C/D de otros registros de bootstrap.
- La decisión delimita el objetivo de diseño, pero **no demuestra que la arquitectura actual mantenga la separación** ni ratifica un contrato de implementación.
- Condiciones: no crear/modificar raíz o autoridad constitucional; no autenticar al propietario ni conceder permisos; no cambiar estado protegido ni habilitar efectos; preservar cualquier archivo existente incluso si es corrupto; no convertir errores de lectura/I/O en ausencia; UNKNOWN bloquea y no se reintenta automáticamente; demostrar exclusión frente a escritores concurrentes.
- Próximo paso: mapa estático dirigido de consumidores del estado inicial y comprobación de que ningún consumidor deriva autoridad o habilita efectos. Si no se demuestra, STOP/UNKNOWN.
- Referencia: [Propuesta de contrato para bootstrap explícito](BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md).
- Solo documentación. No cambios de runtime/tests/workflows/configuración; no tests/CI. Gates intactos: M0 INCOMPLETO; raíz PENDING/UNKNOWN; autorización NOT_EVALUATED; efectos protegidos STOP; reconciliación general no integrada.

---

# ACTUALIZACIÓN PRIORITARIA — REVISIÓN INDEPENDIENTE CONFIRMA BRECHA DE AUTORIDAD DE BOOTSTRAP (2026-10-27)

- Claude realizó una revisión documental de solo lectura y reportó **BRECHA CONFIRMADA**: en el alcance revisado no encontró una regla canónica que designe quién autoriza crear el primer estado persistente local. Claude identificó HEAD `058bf0e`; no revisó STATUS completo ni todo BUILD/RESEARCH y no ejecutó runtime/tests/CI. El resultado coincide con la delimitación documentada en la propuesta de bootstrap.
- La fuente normativa constitucional está definida conceptualmente como el propietario humano en la Constitución; eso no demuestra que exista una ruta técnica independiente que reconozca esa autoridad, ni resuelve por sí mismo la autorización de una creación local concreta.
- La opción B elegida por el propietario sigue significando **separar inicialización explícita de commit condicional normal**. No equivale a autorizar un mecanismo de bootstrap ni a establecer una raíz.
- Se actualizó [la propuesta de contrato para bootstrap explícito](BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md), commit `0c9cd2a1f567c43574df067e407ec47afab1d039`, para registrar el informe independiente, sus límites y la decisión aún pendiente.
- **Siguiente decisión exacta:** delimitar si se pretende inicializar exclusivamente almacenamiento interno no autoritativo y acotado —sin establecer/modificar raíz, autoridad constitucional, estado protegido ni efectos— o si el estado inicial participa en la confianza/autoridad constitucional. La primera ruta requiere una delimitación explícita de alcance y evidencia de que no habilita efectos; la segunda sigue STOP/UNKNOWN hasta que exista base independiente y contrato aplicable.
- No ampliar por analogía Constitution Authority Context; no crear `BootstrapAuthority` paralelo; no inferir autoridad por ausencia de archivo. No se eligió una ruta automáticamente.
- Solo documentación. Sin cambios de runtime/tests/workflows/configuración; sin pruebas ni CI. Gates intactos: M0 `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reconciliación general no integrada.

---

# ACTUALIZACIÓN PRIORITARIA — ALCANCE CONSTITUCIONAL NO CUBRE BOOTSTRAP LOCAL (2026-10-26)

- Se leyó directamente el contrato [Minimum Core Constitution Authority Context](BUILD/STEP_7_MINIMUM_CORE_CONSTITUTION_AUTHORITY_CONTEXT_CONTRACT_2026-10-08.md). Su propósito explícito es reconocer el régimen constitucional para una vinculación posterior de Policy; no define autorización para crear el primer archivo de estado persistente.
- Conclusión de alcance: el owner semántico está localizado, pero su contrato **no cubre explícitamente** la inicialización local. No se infiere esa cobertura por analogía ni se amplía silenciosamente el contrato.
- Actualizada la [propuesta de bootstrap explícito](BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md), commit `72c09754ea7da4cfdd10b3d65ea2afc63b494dc9`.
- Siguiente decisión de diseño: establecer si la inicialización local está gobernada por una regla constitucional existente y demostrable o si hace falta una delimitación explícita aprobada por el propietario. No crear una segunda raíz/owner para cerrar la brecha.
- Sin cambios de runtime/tests/workflows/configuración; sin pruebas ni CI. Gates intactos: M0 `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reconciliación general no integrada.

---

# ACTUALIZACIÓN PRIORITARIA — OWNER CONSTITUCIONAL EXISTENTE LOCALIZADO (2026-10-26)

- Se localizó el owner semántico ya documentado: [Minimum Core Constitution Authority Context Contract](BUILD/STEP_7_MINIMUM_CORE_CONSTITUTION_AUTHORITY_CONTEXT_CONTRACT_2026-10-08.md). Core debe reconocer el régimen constitucional desde una base de confianza ya reconocida; los datos del caller no lo establecen ni conceden ejecución.
- La [auditoría de reutilización](BUILD/STEP_7_CONSTITUTION_AUTHORITY_CONTEXT_REUSE_AUDIT_2026-10-08.md) está cerrada y concluye que no se encontró una ruta implementada actual que establezca ese contexto. El mapa de funciones raíz confirma que el reconocimiento independiente inicial y la aplicación protegida real siguen sin demostrarse.
- Actualizada la [propuesta de bootstrap explícito](BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md), commit `dccf1b8ecd15d460de93efb0bc00c5f7614c8abb`.
- Conclusión: owner semántico encontrado, mecanismo independiente no encontrado/demostrado. No crear `BootstrapAuthority` paralelo. No dar por resuelta la autoridad del bootstrap de persistencia; falta comprobar si el alcance del contrato constitucional cubre explícitamente la inicialización local.
- Próximo paso: delimitar esa correspondencia contractual, sin ampliar silenciosamente la autoridad. No implementar ni ejecutar pruebas/CI mientras la base independiente y el alcance sigan sin establecerse.
- Solo documentación; no runtime/tests/workflows/configuración ni tests/CI. Gates: M0 `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reconciliación general no integrada.

---

# ACTUALIZACIÓN PRIORITARIA — REVISIÓN DE AUTORIDAD PARA BOOTSTRAP (2026-10-26)

- Se contrastó la propuesta de bootstrap con la regla activa MASTER + AB + P/P112 y el análisis de contr efectos futuros; no se reabrieron auditorías históricas.
- Actualizada la [propuesta de contrato para bootstrap explícito](BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md), commit `704385ff2e5ac36da317ec4ceae19b0db99d5e84`.
- Resultado: opción B sigue aceptada como separación entre bootstrap explícito y commit normal. La fuente/owner concreto de autoridad para el bootstrap continúa `UNKNOWN/PENDING`. La investigación histórica menciona `BootstrapAuthority`, pero es una propuesta de investigación, no un objeto NCS aprobado; no se adopta ni se inventa una raíz paralela.
- Contr efectos considerados: riesgo de autoridad circular o duplicada, autoautorización, ampliación de alcance y acoplamiento futuro. La ausencia del archivo no puede demostrar autoridad. Si la autoridad raíz, el alcance o las precondiciones no se pueden establecer, bootstrap debe detenerse.
- Próximo paso válido: localizar el owner canónico ya establecido en MASTER/CORE para autoridad raíz/inicialización; si no existe una definición aplicable, mantener la cuestión pendiente para decisión explícita del propietario. No implementar ni ejecutar tests/CI mientras la autoridad contractual siga sin resolver.
- Solo documentación; no cambios de runtime/tests/workflows/configuración y no tests/CI. Gates intactos: M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reconciliación general no integrada.

---

# ACTUALIZACIÓN PRIORITARIA — DECISIÓN DE INICIALIZACIÓN EXPLÍCITA (2026-10-26)

- Decisión del propietario: adoptar la opción B, inicialización explícita separada del commit condicional normal. La ausencia de archivo no autoriza bootstrap automático; un archivo existente corrupto debe preservarse; conflictos concurrentes no deben sobrescribirse; UNKNOWN no admite reintento automático.
- Registro: [Decisión sobre inicialización de estado ausente](BUILD/NCS_M0_ABSENT_STATE_INITIALIZATION_DECISION_2026-10-26.md), commit `64d3b9423a6682d68a68b29f0bab9b904eb959cf`.
- Contrato técnico propuesto, no ratificado ni implementado: [Propuesta de contrato para bootstrap explícito](BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md), commit `abbe4804435013ab0f0d8322909d7632b9d51aeb`.
- Hallazgo estático que requiere regresión: `persistState` usa por defecto `loadState` tolerante y el adaptador no pasa `loadCurrentState`; no se ha demostrado que el commit real preserve un archivo corrupto. Véanse los blobs registrados en la propuesta.
- Próximo paso: definir autoridad, esquema inicial, creación exclusiva/concurrencia, semántica de resultados y durabilidad antes de autorizar implementación. G1–G4 siguen pendientes de ejecución.
- Solo documentación añadida; no runtime/tests/workflows/configuración, no tests ni CI ejecutados. Estado canónico sin cierre: M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reconciliación general no integrada.

---

# ACTUALIZACIÓN PRIORITARIA — DISEÑO DE REGRESIÓN G1–G4 (2026-10-26)

- Plan de pruebas concretas creado: [Diseño de regresión para persistencia/UNKNOWN](BUILD/NCS_M0_PERSISTENCE_UNKNOWN_REGRESSION_TEST_DESIGN_2026-10-26.md), commit `c65dc2b6cbe0d189085d05d6ad96144db5cbe5f8`.
- El plan fija preparación, escenarios, aserciones y límites de evidencia para: archivo corrupto con adaptador real (G1), distinción archivo ausente/corrupto (G2), getter hostil `error.code` (G3) y error posterior a reemplazo visible (G4).
- G2 conserva una decisión explícitamente pendiente: cuándo es legítima la inicialización de un archivo ausente. No confundirla con tolerar un archivo existente corrupto.
- La integración de `executeProtectedTransition` queda separada de G1–G4 hasta ratificar el mecanismo canónico de runtime; no se asume que integrar ese motor sea la solución.
- Solo se añadieron documentos. No se modificaron runtime/tests/workflows/configuración; no se ejecutaron pruebas ni CI.
- Estado canónico sin cambios: M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reconciliación general no integrada.

---

# ACTUALIZACIÓN PRIORITARIA — MAPA DE COBERTURA R1–R4 (2026-10-26)

- Mapa de cobertura estática creado: [Cobertura existente frente a R1–R4](BUILD/NCS_M0_PERSISTENCE_UNKNOWN_TEST_COVERAGE_CROSSWALK_2026-10-26.md), commit `1da22af739a10db928944e9eb3a02390d02ed209`.
- Corrección importante de precisión: `simulation-restart-persistence.test.mjs` ya prueba `loadStateStrict` para archivo ausente, JSON inválido, revisión ausente y esquema inválido. Sin embargo, esto no prueba que el adaptador condicional utilice ese loader ni que preserve un archivo corrupto cuando se invoca el commit condicional real.
- La prueba `conditional-commit-persist-state.test.mjs` ya cubre la ruta feliz con archivo real, conflicto de revisión y clasificación UNKNOWN con stubs; `simulation-restart-persistence.test.mjs` cubre fallos inyectados antes del reemplazo. Siguen faltando la integración adaptador+archivo corrupto, getter hostil en `error.code` y error posterior al reemplazo.
- La nueva matriz evita duplicar cobertura existente y separa tests presentes de pruebas faltantes. La revisión fue estática: no se ejecutaron tests ni CI, no hubo cambios de runtime/tests/workflows.
- Estado canónico sin cambios: M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reconciliación general no integrada.

---

# ACTUALIZACIÓN PRIORITARIA — ESPECIFICACIÓN DE ACEPTACIÓN PERSISTENCIA/UNKNOWN (2026-10-26)

- Especificación documental añadida: [NCS M0 — Especificación de aceptación para persistencia y UNKNOWN](BUILD/NCS_M0_PERSISTENCE_UNKNOWN_ACCEPTANCE_SPEC_2026-10-26.md), commit `87c46097b0ff450ed06dd616ec59a8d71d621697`.
- Consolida criterios propuestos R1–R6: estado corrupto/ilegible, clasificación robusta de errores, semántica de `COMMITTED/UNKNOWN/persisted`, integración con consumidor, límites F1/F2/F3 y reconciliación autorizada.
- La propuesta no implementa código, no modifica tests/workflows, no ejecuta CI y no cierra M0. No autoriza integrar `executeProtectedTransition` ni activar efectos.
- Revisiones externas recibidas de Claude, Perplexity y Qwen: se usan como fuentes de hallazgos a validar, no como sustituto de pruebas reproducibles. Coincidencia principal: el motor `executeProtectedTransition` no tiene consumidor estático de producción en el alcance inspeccionado; el runtime real tiene sus propios mecanismos de owner/effect journal. La integración del motor sigue siendo decisión abierta.
- Confirmación de lectura estática: el adaptador `conditional-commit-persist-state.mjs` llama a `persistState` sin `loadCurrentState` explícito; `scripts/simulate.mjs` contiene tanto `loadState()` tolerante como `loadStateStrict()`. Aceptación propuesta: la ruta de commit condicional no debe convertir estado ilegible/corrupto en revisión cero ni sobrescribirlo silenciosamente.
- La ruta de `error?.code` en el adaptador puede arrojar si el valor lanzado tiene un getter hostil; requiere prueba antes de cualquier corrección. Un resultado UNKNOWN tampoco debe interpretarse como prueba de que no hubo persistencia.
- Estado canónico sin cambios: M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reconciliación general no integrada. No se ejecutaron tests ni CI en este avance.

---

# ACTUALIZACIÓN PRIORITARIA — PROPUESTA DE LÍNEA DE META M0 (2026-10-26)

- Paquete de revisión independiente preparado para Claude, Perplexity y Qwen: [órdenes de revisión IA](BUILD/NCS_M0_INDEPENDENT_AI_REVIEW_ORDERS_2026-10-26.md), commit `7dd2912f96fe0888721bc500a6d05c2f2a20106e`. **Preparado, no enviado:** no hay evidencia de que esas IAs hayan recibido o respondido las órdenes. Alcance docs-only; sin cambios de runtime/tests/workflows.

- Propuesta docs-only creada: [Línea de meta y criterios de aceptación M0](BUILD/NCS_M0_EXIT_CRITERIA_PROPOSAL_2026-10-26.md), commit `554134f6aa3b4c634528f0341d2d2b2819846f62`.
- Define cinco grupos de aceptación: alcance/arquitectura; persistencia/admisión; outcomes ambiguos; autoridad/efectos; reproducibilidad/evidencia.
- No ratificada: no declara M0 completo ni cambia los gates canónicos. No modifica runtime/tests/workflows/dispositivo.
- Contrato de producto `COMMIT.UNKNOWN`: alternativa A ratificada por el owner; outcome UNKNOWN se conserva sin resolver hasta intervención explícita. Reconciliación automática futura, F1/F2/F3, evidencia causal y recuperación siguen pendientes. M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`; reconciliación no integrada; causa primaria del run `40270739196` `UNKNOWN`.
- CI para el commit de la propuesta estaba `in_progress` al registrar esta actualización; no se afirma su resultado.

---

# ACTUALIZACIÓN PRIORITARIA — MATRIZ DE ACEPTACIÓN UNKNOWN (2026-10-26)

- Nueva [Matriz de aceptación para outcomes UNKNOWN](BUILD/NCS_M0_UNKNOWN_OUTCOME_ACCEPTANCE_TEST_MATRIX_2026-10-26.md), commit `b10bb770d5351e9a008df3460c20d1ad390855ee`.
- La matriz separa 10 escenarios UO-01–UO-10, cobertura identificada y aceptación pendiente: error de persistencia, outcome UNKNOWN, excepción de commit, evidencia no confiable, contrato del consumidor, no reintento automático, bloqueo de efectos protegidos, preservación diagnóstica y niveles de durabilidad.
- Identifica como pendientes la cobertura end-to-end de producto, la ausencia global de reintentos/efectos laterales, y el contrato de propagación de `errorCode`. No crea autoridad ni evidencia causal artificial.
- Docs-only: runtime/tests/workflows sin cambios; tests/CI no ejecutados. La alternativa A está ratificada como contrato de producto; su aceptación de implementación sigue pendiente de evidencia. Gates intactos: M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`; reconciliación no integrada; causa primaria de run `40270739196` `UNKNOWN`.

---

# ACTUALIZACIÓN PRIORITARIA — MAPEO DE PRUEBAS Y BRECHAS DEL GATE UNKNOWN (2026-10-26)

- Se amplió el [Gate del contrato de producto para outcomes UNKNOWN](BUILD/NCS_M0_UNKNOWN_OUTCOME_PRODUCT_CONTRACT_GATE_2026-10-26.md), commit `b5c98b65d76345afe1d3b196428d09364b69f760`, con cobertura existente y brechas verificadas por lectura estática.
- Tests existentes contienen cobertura fail-closed: el adaptador conserva `EIO`/`PERSISTENCE_UNKNOWN` como `COMMIT.UNKNOWN`; la transición devuelve `RECONCILE_REQUIRED`; el reconciliador no confía en `authoritative: true` aportado por el llamador.
- Brecha observada: el `errorCode` del adaptador se pierde en la razón genérica del outcome `RECONCILE_REQUIRED`. No se cambió runtime porque el contrato de salida/diagnóstico requiere decisión y autorización específica.
- También sigue sin estar demostrado el contrato de producto para presentar `UNRESOLVED`, la ausencia global de reintentos/efectos fuera del flujo inspeccionado, ni durabilidad F2/F3.
- Solo documentación: runtime/tests/workflows sin cambios; tests/CI no ejecutados en este avance. Gates intactos: M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`; reconciliación no integrada; causa primaria del run `40270739196` `UNKNOWN`.

---

# ACTUALIZACIÓN PRIORITARIA — GATE DE CONTRATO DE PRODUCTO PARA UNKNOWN (2026-10-26)

- Recomendación docs-only: [Gate del contrato de producto para outcomes UNKNOWN](BUILD/NCS_M0_UNKNOWN_OUTCOME_PRODUCT_CONTRACT_GATE_2026-10-26.md), commit `9f1ca402e818bd9fc81e22d255f00e0f69e6ae5f`.
- Se separa el requisito mínimo de seguridad de la capacidad opcional de reconciliación automática. Propuesta no ratificada: M0 puede preservar `COMMIT.UNKNOWN → RECONCILE_REQUIRED` y dejar el caso `UNRESOLVED` hasta intervención explícita, salvo que el owner exija resolución automática.
- El contrato de durabilidad debe indicar si cubre fallo de proceso, caída del SO o pérdida de energía. La primitiva actual no demuestra por sí sola garantías F2/F3.
- Solo documentación: runtime/tests/workflows sin cambios; tests/CI no ejecutados. No se conectó el puerto ni se añadió mecanismo de persistencia.
- Gates intactos: M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`; reconciliación no integrada; causa primaria del run `40270739196` `UNKNOWN`.

---

# ACTUALIZACIÓN PRIORITARIA — FACTIBILIDAD DE OPCIÓN C (2026-10-26)

- Análisis docs-only: [Factibilidad de opción C: exclusión de escritores y durabilidad](BUILD/NCS_M0_OPTION_C_WRITER_EXCLUSION_FEASIBILITY_2026-10-26.md), commit `d55f536f01c48ab29058dd8333eb9a02cb0e3da3`.
- Con la evidencia actual, opción C no demuestra exclusión de extremo a extremo de todos los escritores ni durabilidad frente a todos los cortes de fallo. El bloqueo de `persistState()` coordina solo a escritores cooperantes; `rename()` no demuestra por sí solo durabilidad ante pérdida de energía.
- Decisión A ratificada para M0: conservar `COMMIT.UNKNOWN → RECONCILE_REQUIRED` y el reconciliador fail-closed; si no se exige resolución automática, mantener el caso sin resolver hasta intervención explícita.
- Solo documentación: runtime/tests/workflows sin cambios; tests/CI no ejecutados. No se integró el puerto de reconciliación ni se añadió mecanismo de persistencia.
- Gates intactos: M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`; reconciliación no integrada. Causa primaria exacta del run `40270739196`: `UNKNOWN`.

---

# ACTUALIZACIÓN PRIORITARIA — BLOQUEO DE CORRESPONDENCIA CAUSAL (2026-10-26)

- Memo docs-only: [Prueba de correspondencia causal pendiente](BUILD/NCS_M0_CAUSAL_CORRESPONDENCE_GAP_DECISION_2026-10-26.md).
- No se ha demostrado una prueba durable independiente que vincule el snapshot con la transición concreta. Revisión o similitud de contenido no bastan por sí solas.
- Mantener `COMMIT.UNKNOWN → RECONCILE_REQUIRED`; reconciliador fail-closed y puerto sin integrar hasta definir y ratificar evidencia causal.
- Solo documentación; runtime/tests/workflows sin cambios. Tests/CI no ejecutados.
- Gates: M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`; reconciliación no integrada.

---

# ACTUALIZACIÓN PRIORITARIA — MATRIZ DE FACTIBILIDAD DE ESCENARIOS DE RECONCILIACIÓN (2026-10-26)

- Matriz docs-only añadida: [Matriz de factibilidad de escenarios de reconciliación](BUILD/NCS_M0_RECONCILIATION_SCENARIO_FEASIBILITY_MATRIX_2026-10-26.md).
- Se documentan escenarios de snapshot coincidente, revisión antigua/superior, lectura fallida, corrupción, múltiples writers, conflicto condicional y fallos posteriores a escritura/cleanup.
- Reafirma la separación entre resultado de llamada, estado durable observado, correspondencia causal y outcome terminal. La coincidencia de revisión no prueba causalidad.
- Solo documentación: no se modificaron runtime/tests/workflows y no se ejecutaron tests ni CI.
- Gates intactos: M0 `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`; integración de reconciliación no autorizada y no implementada.

---

# ACTUALIZACIÓN PRIORITARIA — NCS M0 — SIGUIENTE DISEÑO DE FRONTERA DE RECONCILIACIÓN (2026-10-26)

- Diseño estático añadido: [Siguiente diseño de frontera de reconciliación](BUILD/NCS_M0_RECONCILIATION_BOUNDARY_NEXT_DESIGN_2026-10-26.md), commit `b9c6552df0309f0bf1cbecacca6a5cb2b46e79b9`.
- Confirma que el adaptador conserva `errorCode` en `COMMIT.UNKNOWN`, pero la transición lo pierde en una razón genérica; el puerto de reconciliación existe pero no está conectado a `executeProtectedTransition()`; el reconciliador actual permanece `UNRESOLVED` porque no hay verificador independiente ni evidencia durable autenticada conectada.
- Define como requisito previo distinguir resultado de llamada, estado durable, correspondencia causal y clasificación terminal. La coincidencia de revisión por sí sola no demuestra que el snapshot pertenezca a la transición candidata.
- Solo documentación: no se modificaron runtime/tests/workflows y no se ejecutaron tests ni CI. La causa primaria exacta del run `40270739196` sigue `UNKNOWN`.
- No cambia la autorización: la reparación de rutas opción B es el único cambio de runtime previamente autorizado; cualquier nueva integración de reconciliación requiere autorización acotada propia. M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# ACTUALIZACIÓN PRIORITARIA — REPARACIÓN DE RUTAS DE PERSISTENCIA B (2026-10-26)

- El owner ratificó opción B y autorizó el cambio acotado de runtime/tests.
- Runtime actualizado: `scripts/simulate.mjs`, commit `b96d8f6694aa87601d1da1b85f0c337d62b84f85`.
- Tests actualizados: `tests/nexo/conditional-commit-persist-state.test.mjs`, commit `d65b5d65ff0ea8efc18cc7397737eb6abe3f68ae`.
- Workflow `Nexo — deterministic persistence tests`: run `40366480168`, HEAD `d65b5d65ff0ea8efc18cc7397737eb6abe3f68ae`, job `tests` y paso `Run tests` en `success`. [Ejecución CI](https://github.com/snowdenxrp/aldea-ia/actions/runs/40366480168).
- Evidencia detallada y límites: [Implementación opción B y CI](BUILD/NCS_M0_PERSISTENCE_PATH_OPTION_B_IMPLEMENTATION_AND_CI_2026-10-26.md).
- Alcance limitado a persistencia; M0 sigue `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`; bootstrap sin seleccionar. No se afirma CI global verde ni reconciliación de outcomes ambiguos resuelta.

---

# ACTUALIZACIÓN PRIORITARIA — EVIDENCIA RECUPERADA DEL FALLO CI DE PERSISTENCIA (2026-10-26)

- Evidencia del log del run `40270739196` / job `121402789784` recuperada y registrada: [Evidencia del fallo CI de persistencia](BUILD/NCS_M0_CI_PERSISTENCE_FAILURE_LOG_EVIDENCE_2026-10-26.md), commit `6a7635c0cafe8b6dffb8985a07990ed674df5342`.
- El log confirma la aserción en `tests/nexo/conditional-commit-persist-state.test.mjs:88:10`: actual `RECONCILE_REQUIRED`, esperado `SAFE_COMMIT`. No expone la excepción primaria ni el `errorCode` del adapter.
- Se registra explícitamente que el defecto estático de tipo/ruta es una hipótesis fuerte, no causa raíz probada. No atribuir a `rename()`, `EXDEV` ni al estado final del destino sin prueba.
- Diagnóstico siguiente propuesto: prueba aislada, captura del resultado tipado del adapter, pruebas de ruta nativa/URL `file:` y fallos inyectados de escritura/rename, después de ratificar el contrato de ruta. No “arreglar” relajando la aserción.
- Solo documentación; runtime/tests/workflows sin cambios; no se ejecutó test aislado ni CI. Causa raíz sigue `UNKNOWN`.

Gates sin cambio: M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; authorization `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`; bootstrap A/B/C/D sin seleccionar.

---

# ACTUALIZACIÓN PRIORITARIA — MATRIZ DE RECONCILIACIÓN Y OBSERVABILIDAD (2026-10-26)

- Documento de diseño añadido: [Matriz de reconciliación y observabilidad de commit](BUILD/NCS_M0_COMMIT_RECONCILIATION_OBSERVABILITY_MATRIX_2026-10-26.md), commit `5d5f8655163bc0632c68f2cd4d69a993860bdba9`.
- La matriz separa el error de la operación del estado durable demostrado; define evidencia mínima por escenario, códigos de diagnóstico candidatos, pruebas de aceptación y decisiones pendientes de ratificación.
- Recalca que un `COMMIT.UNKNOWN`, un fallo de cleanup o un log ausente no pueden convertirse por inferencia en `SAFE_COMMIT`. La reconciliación debe probar snapshot íntegro, revisión y correspondencia con la operación; semántica final pendiente.
- Solo documentación. No se ejecutaron tests ni CI; runtime/tests/workflows sin cambios. Causa exacta del run `40270739196` sigue `UNKNOWN`. Contrato de rutas A/B/C y política de cleanup/observabilidad no ratificados.

Gates sin cambio: M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; authorization `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`; bootstrap A/B/C/D sin seleccionar.

---

# ACTUALIZACIÓN PRIORITARIA — RESULTADO DE COMMIT, RECONCILIACIÓN Y OBSERVABILIDAD (2026-10-26)

- Revisión estática read-only documentada: [Resultado de commit, reconciliación y brechas de observabilidad](BUILD/NCS_M0_COMMIT_OUTCOME_RECONCILIATION_OBSERVABILITY_2026-10-26.md), commit `26c8db311f2b22eb738be0b1922e7daffaca6bd9`.
- Hallazgos: el adaptador conserva `errorCode` al devolver `COMMIT.UNKNOWN`, pero `executeProtectedTransition()` lo reduce a una razón genérica; el core no invoca `reconciliation.reconcile` en el tramo inspeccionado; cleanup de temporales y release lock requieren pruebas explícitas para fijar preservación de error primario/secundario.
- El core no promueve un resultado de commit `UNKNOWN` a `SAFE_COMMIT`; lo clasifica como `RECONCILE_REQUIRED`. Esto es una clasificación conservadora, no una reconciliación probada.
- No se ejecutaron tests ni CI; runtime/tests/workflows no cambiaron. Causa exacta del run `40270739196` sigue `UNKNOWN`. Contrato de rutas A/B/C y política de observabilidad/cleanup siguen sin ratificar.

Gates sin cambio: M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; authorization `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`; bootstrap A/B/C/D sin seleccionar.

---

# ACTUALIZACIÓN PRIORITARIA — PROPUESTA DE POLÍTICA DE RUTAS (2026-10-26)

- Documento añadido en commit `6ce96764c620c5645bec31eb618290d902919b6d`: [Propuesta de política para rutas de persistencia](BUILD/NCS_M0_PERSISTENCE_PATH_POLICY_PROPOSAL_2026-10-26.md).
- Convierte en criterios evaluables las decisiones abiertas de rutas relativas, URL `file:`, caracteres codificados, enlaces simbólicos, errores de cleanup y soporte multiplataforma.
- Es una propuesta no ratificada: no selecciona oficialmente A/B/C ni autoriza cambios de runtime.
- Incluye pruebas de aceptación propuestas; no ejecutadas. Runtime/tests/workflows sin cambios; CI no ejecutado.
- Gates sin cambio: M0 INCOMPLETO; D0/D1-DESIGN/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; authorization NOT_EVALUATED; raíz PENDING/UNKNOWN; efectos protegidos STOP; bootstrap A/B/C/D sin seleccionar.

---

# ACTUALIZACIÓN PRIORITARIA — INVENTARIO DE FRONTERAS DE PERSISTENCIA (2026-10-26)

- HEAD consultado antes de esta actualización: `6c4bc757d076857cfe385106d6a734c8c1ee6761`; inventario añadido en commit `4dd4a6e7990eaa0b4ac770f3d97c3969c34384ed`.
- Documento: [Inventario de callers y fronteras de persistencia](BUILD/NCS_M0_PERSISTENCE_CALLER_BOUNDARY_INVENTORY_2026-10-26.md).
- Lectura acotada confirma: `scripts/simulate.mjs` usa URL `file:` en la ruta principal; `persistState()` deriva lock/temporales mediante `.pathname`; el adaptador de commit exige string; pruebas de reinicio usan URL `file:`. El inventario declara explícitamente que no es exhaustivo.
- No se selecciona A/B/C. La causa exacta del run CI `40270739196` sigue UNKNOWN.
- Solo documentación; runtime/tests/workflows sin cambios; no se ejecutaron tests ni CI.
- Gates sin cambio: M0 INCOMPLETO; D0/D1-DESIGN/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; authorization NOT_EVALUATED; raíz PENDING/UNKNOWN; efectos protegidos STOP; bootstrap A/B/C/D sin seleccionar.

---

# ACTUALIZACIÓN PRIORITARIA — MATRIZ DE DECISIÓN DE RUTAS (2026-10-26)

- HEAD previo verificado: `5cd257aa1f1f7c0934c64a9fb0affc69cbf2b6ad`; documento de matriz añadido en commit `695683a71eff6b4006de8f6b5ec22c2ff48769e8`.
- Documento: [Matriz de decisión del contrato de rutas de persistencia](BUILD/NCS_M0_PERSISTENCE_PATH_CONTRACT_DECISION_MATRIX_2026-10-26.md).
- Compara tres contratos; recomienda evaluar provisionalmente la aceptación explícita de string y URL `file:` en `persistState()` con normalización central. No selecciona ni ratifica opción.
- Hecho estático: las fuentes examinadas mezclan string y URL `file:`; la causa exacta del run CI `40270739196` sigue UNKNOWN.
- Solo documentación. Runtime/tests/workflows no modificados; no se ejecutaron pruebas ni CI.
- Gates sin cambio: M0 INCOMPLETO; D0/D1-DESIGN/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; authorization NOT_EVALUATED; raíz PENDING/UNKNOWN; efectos protegidos STOP; bootstrap A/B/C/D sin seleccionar.

---

# ACTUALIZACIÓN PRIORITARIA — CONTRATO DE RUTAS DE PERSISTENCIA Y CI (2026-10-26)

- HEAD consultado inmediatamente antes de este registro: `452a018dc52ea1f1a2089d4465f9fa5ca9b3f784`.
- Informe documental añadido: [NCS M0 — Contrato de rutas de persistencia y fallo CI](BUILD/NCS_M0_PERSISTENCE_PATH_CONTRACT_AND_CI_FAILURE_2026-10-26.md), commit `452a018dc52ea1f1a2089d4465f9fa5ca9b3f784`.
- Run existente revisado: [Nexo — deterministic persistence tests, run 40270739196](https://github.com/snowdenxrp/aldea-ia/actions/runs/40270739196), job `121402789784`, falló en `tests/nexo/conditional-commit-persist-state.test.mjs:88`: actual `RECONCILE_REQUIRED`, esperado `SAFE_COMMIT`.
- Defecto estático confirmado: `scripts/simulate.mjs` deriva lock y temporal mediante `statePath.pathname`, aunque el adaptador exige y la prueba fallida pasa `statePath` como cadena. La causa exacta de la excepción del CI sigue UNKNOWN: los logs disponibles solo muestran la aserción.
- No se cambió runtime, tests ni workflows; no se ejecutaron pruebas ni CI durante esta revisión. Solo se consultó el run existente.
- Próximo paso: decidir documentalmente el contrato de ruta (string/URL `file:`, rutas relativas y normalización canónica) y preparar criterios de regresión. No implementar ni ejecutar validación sin autorización específica.

Gates sin cambio: M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`; bootstrap A/B/C/D sin seleccionar.

---

# ACTUALIZACIÓN PRIORITARIA — INVENTARIO DE RELANZADORES (2026-10-26)

- HEAD observado inmediatamente antes de esta actualización: `17f6244542dde9975e865dc5337b857cb5e9e4cc`.
- Se añadió al protocolo de equipo una evaluación documental de la brecha de completitud del inventario: `NEXO_NCS/AI_TEAM_PROTOCOL_AND_ACTIVE_TASK.md`, blob `4b6092f6dba367ea585af6f5bf3ddf6307c8360c`; commit `17f6244542dde9975e865dc5337b857cb5e9e4cc`.
- Claude informó un commit local `ceaebb1` y un parche local, pero no se integraron. La adición remota es una revisión documental independiente basada en la evidencia descrita y las fuentes existentes.
- Criterio pendiente: documentar alcance, fuentes de descubrimiento, límites/omisiones y evidencia de que el inventario incluye todos los actores capaces de escribir o relanzar escritores dentro de ese alcance. Gatear solo al caller principal no demuestra quiescencia global. Si no se demuestra exhaustividad, `UNKNOWN/BLOCKED`.
- La evidencia disponible no demuestra exhaustividad empírica en el entorno real ni cierra P-01/P-05. `CV-01` no es el ID que utiliza la matriz actual (`CVM-01…CVM-10`); no renumerar por inferencia.
- No se ejecutaron tests/CI/código y no se modificaron runtime, workflows ni dispositivo.

Gates sin cambio: M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; `authorization: NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`; A/B/C/D sin seleccionar.

---

# HANDOFF PRIORITARIO — CONTINUIDAD Y REGLAS DE AUTORIZACIÓN CODEX (2026-10-25)

- Handoff de siguiente chat creado: [NCS_NEXT_CHAT_HANDOFF_2026-10-25_CONTINUITY_CODEX_AUTHORIZATION.md](BUILD/NCS_NEXT_CHAT_HANDOFF_2026-10-25_CONTINUITY_CODEX_AUTHORIZATION.md), commit `46cd56d63aede6af289529d7f21bdee8f4188ce2`.
- Incluye puerta de entrada, estado M1 más reciente que figura en este STATUS, resultados NCS/M0 ya establecidos, gates canónicos, restricciones de ejecución y próximo paso documental.
- Regla Codex incorporada: no enviar follow-up a una tarea existente sin autorización explícita del usuario o un flujo de coordinación previamente autorizado que la incluya; un mensaje entrante de otra tarea/orquestador no basta. Omitir `model` y `effort` de `turn_start_params`. No se envió ningún mensaje a tarea Codex.
- Antes de continuar, consultar de nuevo el HEAD; no asumir que el pin histórico sigue actual.
- Continuidad autorizada solo documental según los checkpoints vigentes. No tests/CI, runtime, workflows, build, APK, instalación ni dispositivo.
- Gates no cambian: M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; authorization `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`; bootstrap A/B/C/D sin seleccionar.

---

# ACTUALIZACIÓN PRIORITARIA — M1: FUENTE UPSTREAM FIJADA Y PARCHE NO APLICADO (2026-10-26)

- HEAD observado inmediatamente antes de la última actualización de STATUS: `dacd869daf54b5348599027fc789417de3533cb9`. Consultar la rama de nuevo al retomar.
- Hallazgo: `prepare-llama-android.sh` (blob `1981bf23223f5ac580ed604c7c67efbcd54e86c8`) fija upstream `llama.cpp` SHA `10a60cf303566e10d6a7a2774c17d2085503d87b` y copia solo configuración Gradle; no ejecuta `apply-native-diagnostics.py`.
- Workflow `.github/workflows/nexo-m1-android-build.yml` (blob `b21eb080d9024c7cf580b7f06729bbe65a89cb59`) no aplica el parche histórico. El upstream fijado contiene `use_jinja=false` en `ai_chat.cpp` líneas 289–297 y la contabilidad anterior del límite en líneas 432–448.
- Informe: [M1_HISTORIC_FIX_BRANCH_RECONCILIATION_2026-10-26.md](M1_ANDROID/M1_HISTORIC_FIX_BRANCH_RECONCILIATION_2026-10-26.md), commit `7af4d686e06bc093624a622846c60166e842c402`.
- Registro de bloqueo: commit `fe0736296a486c4a37f371bcca32bbc64d6ec20c`. Handoff: commit `b7512f61b856e8b60e2586b9e352918587b12162`.
- Conclusión: el parche histórico no forma parte del flujo de build definido por los archivos inspeccionados. No se ejecutó build; APK instalada sigue UNKNOWN; causa completa del síntoma no probada.
- Continuidad autorizada solo documental: no tests/CI, build, APK, runtime, instalación ni dispositivo.

Gates NCS no cambian: M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`; bootstrap A/B/C/D sin seleccionar.

---

# ACTUALIZACIÓN PRIORITARIA — RECONCILIACIÓN M1 (2026-10-26)

- HEAD consultado inmediatamente antes de esta actualización: `59583e40b34068212ef0b9b3f9da04bc89373481`. Volver a consultar la rama antes de continuar.
- La rama `ncs/m1-fix-chat-context-generation-limit` está divergida de `ncs-clean-architecture`; no es un parche limpio.
- `MainActivity.kt` en ambas ramas mantiene el mismo flujo central de envío del prompt y presentación directa del stream.
- El script histórico de corrección nativa `apply-native-diagnostics.py` y los documentos históricos de auditoría/regresión no están en el árbol canónico inspeccionado. No se ejecutó el script; no se ha demostrado que sus cambios estén integrados ni que la APK instalada corresponda a ellos.
- Artefacto de comparación: [M1_HISTORIC_FIX_BRANCH_RECONCILIATION_2026-10-26.md](M1_ANDROID/M1_HISTORIC_FIX_BRANCH_RECONCILIATION_2026-10-26.md), commit `86db80ff52566c48e774888b02a93ac387255ec1`.
- Bloqueo M1 actualizado: commit `2c88171962b59d90dd75fa28eb856f5e2712279a`. Handoff actualizado: commit `6980e8975eaa7a66185ed5cfb213ce18867da627`.
- Resultado: corrección integrada `UNKNOWN / NO EVIDENCIADA`; síntoma de respuestas repetidas permanece abierto. No hacer cherry-pick ni aplicar el script por inferencia.
- Continuidad autorizada solo documental: no tests/CI, build, APK, instalación, cambios runtime ni dispositivo.

Gates NCS no cambian: M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`; bootstrap A/B/C/D sin seleccionar.

---

# PUERTA CANÓNICA DE CONTINUIDAD — «CONTINÚA» (2026-10-25)

## Punteros activos verificados — revisión posterior a H8

- Rama: `ncs-clean-architecture`.
- HEAD consultado en GitHub inmediatamente antes de esta actualización: `836719f0a3a2e7a00242f7e5bb9ada086639299b`. Volver a consultar el HEAD antes de continuar; este valor es un pin de observación, no una garantía de que la rama no avance.
- Este bloque es el índice operativo. Las entradas rotuladas «REGISTRO HISTÓRICO» más abajo preservan contexto y no sustituyen los pins listados aquí.

### Artefactos activos para la continuidad

- **Corte y cierre D1:** [matriz de responsabilidad y cierre](BUILD/NCS_M0_D1_MINIMUM_RESPONSIBILITY_CUT_AND_CLOSURE_MATRIX_2026-10-25.md) — blob `a15c5ec173683fdd68246f076ba59d85feece5fa`.
- **Validación controlada documental:** [matriz claim/evidencia y perfil de validación](BUILD/NCS_M0_CONTROLLED_VALIDATION_DESIGN_AND_CLAIM_EVIDENCE_MATRIX_2026-10-26.md) — commit `dfff88c3dbacf09064fd883decff1dbe4b6849ce`; diseño únicamente, no autoriza ejecución.
- **Bloqueo M1 de respuestas repetidas/contexto:** [registro de regresión y estado](M1_ANDROID/M1_REPEATED_RESPONSE_CONTEXT_GENERATION_BLOCKER_2026-10-26.md) — commit `fe0736296a486c4a37f371bcca32bbc64d6ec20c`; síntoma conocido, no declarado resuelto; solo documentación.
- **Reconciliación de la rama histórica M1:** [comparación exacta de rama/fuentes](M1_ANDROID/M1_HISTORIC_FIX_BRANCH_RECONCILIATION_2026-10-26.md) — commit `71422c8b88f6cd06d0e3d4b5018e9bf2f6cd23e6`; la corrección nativa no está evidenciada como integrada.
- **Callers y hueco de raíz:** [inventario acotado](BUILD/NCS_M0_CALLER_INVENTORY_AND_ROOT_PATH_GAP_2026-10-25.md) — blob `e79f8672c5c8b858fffe2015cc18544007449756`.
- **Contrato de raíz vs. CLI:** [matriz de conformidad](BUILD/NCS_M0_ROOT_CONTRACT_VS_EXISTING_CLI_CONFORMANCE_2026-10-25.md) — blob `3dec849623f168bb76435a2a618210926cee98db`.
- **Bootstrap:** [matriz de aceptación de alternativas](BUILD/NCS_M0_D2_BOOTSTRAP_OPTIONS_ACCEPTANCE_MATRIX_2026-10-25.md) — blob `89558fb688f10c0cfc95c12430114a5837e124cc`; no se ha seleccionado A/B/C/D.
- **Entorno/quiescencia:** [perfil D3 requerido](BUILD/NCS_M0_D3_DEPLOYMENT_ENVIRONMENT_PROFILE_REQUIRED_2026-10-23.md) — blob `7a790ee242d3c32e7bad50f7dfd52ba49f03e989`.
- **Handoff:** [reconciliación D1 para el siguiente chat](BUILD/NCS_NEXT_CHAT_HANDOFF_2026-10-25_CLAUDE_D1_RECONCILIATION.md) — commit `2da0c176d655d6b7b0f97877b900700be05bd989`; incluye CVM-01…CVM-10, el límite M0/M1 y la reconciliación exacta de la rama histórica M1.
- **Coordinación IA:** [protocolo de equipo y tarea activa](AI_TEAM_PROTOCOL_AND_ACTIVE_TASK.md) — blob `d7db844310afbc6235492bcba022d0e288fb3cae`.
- **Visión maestra / Core:** [MASTER README](MASTER/README.md) — blob `97fbfc63004432de3d2e99e66f534d4e0d8ed774`; [CORE README](CORE/README.md) — blob `82db0ac21edcb9a9bdcbb2760da8f48c7ad3ca36`.

### Siguiente bloqueo real

La evidencia del repositorio no identifica un caller de provisioning operativo que conecte la raíz explícita ratificada `--root <directory>` con las stores canónicas y una autoridad operacional demostrada. No inventar el caller, un wrapper ni una política de fallback. La pregunta pendiente es si existe un despliegue real fuera de la evidencia del repo; si no se puede demostrar, conservar `UNKNOWN/BLOCKED` y no certificar la opción A.

### Gates canónicos — no cambian por esta actualización

- M0: `INCOMPLETO`.
- D0/D1-DESIGN/D2/D3: `OPEN`.
- D1-IMPLEMENTATION: `NO AUTORIZADA`.
- Authorization: `NOT_EVALUATED`.
- Raíz legítima: `PENDING/UNKNOWN`.
- Efectos protegidos: `STOP`.
- Bootstrap A/B/C/D: ninguna opción seleccionada.

Esta actualización solo reconcilia el índice de continuidad con los artefactos leídos en la rama. No se ejecutaron código, tests o CI; no se modificaron runtime, tests, workflows, instalación ni dispositivo.

## Continuación documental verificada — cotejo H2/H4/H8 (2026-10-25, hora local)

- Rama consultada: `ncs-clean-architecture`; HEAD observado en API al revisar: `0a9614bfdf83deea87b8809d261aa7acc55aafc1`. Confirmar nuevamente el HEAD antes de cualquier trabajo futuro.
- Fuentes cotejadas desde GitHub: perfil D3 blob `7a790ee242d3c32e7bad50f7dfd52ba49f03e989`; especificación P-05 blob `5c4b74ecb3924682e5cf3c93275ea40d64be4f8c`; matriz bootstrap blob `89558fb688f10c0cfc95c12430114a5837e124cc`; este STATUS blob `2a44972160c6a8ea090be21169ae44ca837084cd`.
- Registro de cotejo y paquete de fuentes para revisión puntual de Gemini: [issue #107, comentario de revisión documental](https://github.com/snowdenxrp/aldea-ia/issues/107#issuecomment-6406372373).
- **H2 — IDs:** no se demuestra colisión semántica dentro de cada documento; sí hay riesgo al citar IDs reutilizados fuera de contexto. Regla mínima propuesta: cualificar referencias cruzadas como `D3-E1`, `P05-E1`, `BOOTSTRAP-A`, `P01-A`, `P05-A` y `D2R-A`, sin renombrar IDs existentes.
- **H4 — intake D3:** el crosswalk 1–5 ya existe en sección 5A. La cobertura es parcial y escalonada; no se demuestra contradicción normativa en las fuentes revisadas. No confundir triage inicial con cobertura completa de E1–E6.
- **H8 — navegación:** los pins superiores se declaran activos y los históricos inferiores se explican en general; persisten encabezados inferiores “ACTUALIZACIÓN MÁS RECIENTE”/“CHECKPOINT CANÓNICO ACTUAL” y referencias antiguas que pueden confundir cuando se leen aisladas. Preservar historia; normalizar etiquetas solo en una pasada documental focalizada.
- Esto es cotejo estático de los blobs citados, no una auditoría independiente de Gemini ni evidencia de runtime. No se ejecutaron código, tests o CI; no se modificaron runtime/tests/workflows ni dispositivo.
- **Resultado posterior de H8:** los tres encabezados inferiores ambiguos se etiquetaron como registros históricos en commit `8932c33241e3c7193257e154b1f19248226f5ec5`; el historial se conserva. Si Gemini aporta evidencia nueva, reconciliar solo discrepancias concretas. Próximo bloqueo material: D1/D2 siguen dependiendo de caller operativo, admisión y política de readmisión. No repetir el censo ni reabrir decisiones ratificadas.

## Continuación documental verificada — D1 caller/migration boundary (2026-10-25, hora local)

- Reconciliado el informe de separación/migración con los criterios de cierre D1 existentes. La matriz ya exigía separar las rutas ordinarias de Lúmina, pero no expresaba con suficiente precisión tres condiciones: fallo del store Nexo independiente de la persistencia Lúmina; evidencia Nexo para distinguir estado ausente de estado desconocido; migración/bootstrap separados del flujo ordinario.
- Se añadieron esos criterios a la matriz D1. Solo documentación; no se modificó runtime/tests/workflows/datos y no se ejecutaron tests/CI.
- `scripts/assistants.mjs` (blob `d31c6dba86159ee0403f0cc1c236b89863e4d5cb`) y `scripts/simulate.mjs` (blob `623d316c7a1efd10cc2f06a3080c0d9f06087596`) confirman estáticamente las aristas conocidas; esto no demuestra su ejecución en el POCO ni cierra callers dinámicos/externos.
- Siguiente paso: mantener D1-DESIGN OPEN y contrastar únicamente cualquier nuevo informe de Gemini para H2/H4/H8; no repetir el censo ni implementar el corte.

## Salvaguardas de evidencia CV-24–CV-26 (2026-10-25)

- **CV-24 — Publicación:** la opción B exige evidencia del contexto real de staging/destino y de la semántica de publicación; no se infiere atomicidad, durabilidad ni seguridad por la mera llamada a `rename` o por una prueba de laboratorio. Véase la matriz de aceptación de bootstrap.
- **CV-25 — Entornos:** la evidencia conserva el alcance del entorno realmente evaluado. Los resultados de laboratorio no se extrapolan al POCO X7 Pro cuando dependen de condiciones específicas del dispositivo que no se han demostrado. Véase el perfil D3.
- **CV-26 — Estado canónico:** ninguna prueba aislada, script, marcador, ausencia momentánea de procesos o resultado de CI eleva por sí solo el estado a `ROOT_READY`. Todos los predicados ratificados deben satisfacerse con evidencia suficiente.
- Estos criterios son salvaguardas documentales; no cambian los gates: M0 `INCOMPLETO`; implementación `NO AUTORIZADA`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`. Bootstrap A/B/C/D sigue sin selección.
- No se ejecutaron tests/CI ni se modificaron runtime, workflows o dispositivo como parte de esta actualización documental.



- **Entrada obligatoria para todas las IA:** este archivo `NEXO_NCS/STATUS.md`. Después seguir `MASTER → CORE → handoff vigente → BUILD/tarea activa`; consultar `NEXO_NCS/AI_TEAM_PROTOCOL_AND_ACTIVE_TASK.md` para coordinación y encargos a ChatGPT/Claude/Gemini.
- **Registro histórico (2026-10-25):** inventario estático de callers y hueco de raíz documentado en [NCS_M0_CALLER_INVENTORY_AND_ROOT_PATH_GAP_2026-10-25.md](BUILD/NCS_M0_CALLER_INVENTORY_AND_ROOT_PATH_GAP_2026-10-25.md), commit `d76950dec94367a8cfba2120bd396f69061eb25b`. Se confirmó el flujo `nexo.mjs → nexo-chronicle-session.mjs → runNexoChronicleAppend → stores` con rutas separadas `--continuity`/`--chronicle` e inicialización separada. La prueba de entrypoint documenta bootstrap parcial; los locks son cooperativos, no una barrera contra escritores externos. No se identificó un caller operativo de provisioning ni una ruta de raíz única en estos entrypoints. La matriz de conformidad y el principio ratificado `--root <directory>` siguen vigentes. M1 Android y el CLI Node no tienen integración demostrada en el POCO.
- **Siguiente paso:** determinar si existe un despliegue/provisioning operativo definido que conecte `--root <directory>` con las stores y su caller autorizado. Si no existe, registrar el vacío de diseño y solicitar evidencia mínima: invocador real, raíz física/rutas derivadas y autoridad para detener escritores. No inventar un entrypoint ni implementar wrapper/flags; no seleccionar A/B/C/D. Mantener `UNKNOWN/BLOCKED` si no se puede demostrar.
- **Registro histórico (2026-10-25):** creada y verificada la [matriz de conformidad del contrato de raíz frente al CLI](BUILD/NCS_M0_ROOT_CONTRACT_VS_EXISTING_CLI_CONFORMANCE_2026-10-25.md), commit `6cebebb3c6d0dfcbfb2d37e0f367755db84a75af`. El principio de raíz explícita única `--root <directory>`, sin fallback, bootstrap no implícito, canonicalización y admisión previa, ya está ratificado como diseño; el CLI inspeccionado aún acepta rutas legacy `--continuity`/`--chronicle`, admite inicialización separada y no demuestra el contrato ni `ROOT_READY`. M1 Android y el CLI Node son componentes separados sin integración demostrada en el POCO.
- **Siguiente paso:** inventariar de forma acotada los callers directos/indirectos de los dos entrypoints y las rutas que leen/mutan las stores canónicas, contrastándolos con `--root` ya ratificado. No repetir auditorías cerradas; no implementar compatibilidad, wrapper ni flags; no seleccionar A/B/C/D. Si el despliegue real no puede establecerse, mantener `UNKNOWN/BLOCKED`.
- **Límites:** «continúa» no autoriza cambios de runtime, tests/CI, modificación del dispositivo, bootloader, borrado/flasheo ni efectos protegidos. No repetir auditorías cerradas; distinguir hechos, inferencias, propuestas e implementación verificada.

---

# ACTUALIZACIÓN DE PRODUCTO — AVATAR ANDROID PROACTIVO (2026-10-25)

- Especificación de producto creada y verificada: [NEXO_ANDROID_PROACTIVE_AVATAR_PRODUCT_SPEC_2026-10-25.md](BUILD/NEXO_ANDROID_PROACTIVE_AVATAR_PRODUCT_SPEC_2026-10-25.md), commit `b9d9a527d890e0e9ee6c3ef023c53d9e306e48ff`, blob `258e62ee37056d645cdf00aa1c162ed74d17c289`.
- Diseño acordado: avatar animado flotante sobre otras apps; panel interactivo; frase de activación “Nexo” a evaluar localmente; iniciativa proactiva con tareas, notificaciones, calendario autorizado, señales operativas de Nexo y contexto adicional solo con permiso explícito.
- El propietario permite considerar, si se demuestra necesario, modificaciones del dispositivo/sistema o desbloqueo de bootloader; esto NO autoriza a ejecutarlos ahora ni a borrar datos/root/flashear. Evaluar alternativas, riesgos y recuperación y obtener confirmación específica antes de cualquier paso irreversible.
- POCO X7 Pro / Android 16 es destino inicial; PC futura es objetivo de portabilidad, todavía sin entorno definido. Capacidades Android deben validarse en dispositivo real.
- Handoff actualizado: [NCS_NEXT_CHAT_HANDOFF_2026-10-25_CLAUDE_D1_RECONCILIATION.md](BUILD/NCS_NEXT_CHAT_HANDOFF_2026-10-25_CLAUDE_D1_RECONCILIATION.md).
- Este cambio es documental. No runtime/tests/workflows modificados; no tests/CI. Diseño no equivale a implementación.
- En siguiente chat: leer STATUS → MASTER → CORE → handoff vigente → especificación de producto; no repetir investigación cerrada ni mezclar la especificación de producto con gates NCS M0.

---

# REGISTRO HISTÓRICO — actualización registrada — PLATAFORMA INICIAL Y PORTABILIDAD (2026-10-25)

- El propietario confirma POCO X7 Pro/Android como primer entorno del prototipo y compatibilidad futura con PC como objetivo de diseño; espera disponer de una PC al ensamblar Nexo.
- La PC futura no está disponible ni tiene un entorno operativo especificado. La portabilidad es intención, no capacidad implementada/verificada.
- El perfil D3 y el handoff registran esta aclaración. El POCO identifica E1, pero no resuelve el modo de lanzamiento, escritores/relanzadores, autoridad para detenerlos ni evidencia de quiescencia.
- P-01/P-05 permanecen UNKNOWN/BLOCKED; no se elige A/B/C/D. M0 INCOMPLETO; D3 OPEN; autorización de implementación NOT_EVALUATED; efectos protegidos STOP.
- Cambio documental solamente; runtime/tests/workflows intactos; no tests/CI.

---

# REGISTRO HISTÓRICO — actualización registrada — P-01 / PERFIL MÍNIMO DEL ENTORNO (2026-10-25)

- El propietario confirma que todavía desconoce el entorno inicial y no puede confirmar quiescencia operacional. P-01 y P-05 permanecen `UNKNOWN/BLOCKED`; no se selecciona A/B/C/D.
- Perfil de intake mínimo actualizado y releído: [NCS_M0_D3_DEPLOYMENT_ENVIRONMENT_PROFILE_REQUIRED_2026-10-23.md](BUILD/NCS_M0_D3_DEPLOYMENT_ENVIRONMENT_PROFILE_REQUIRED_2026-10-23.md), commit `8a3495c8b53311b12e681de779fcb40947608ff4`, blob `ef463da2e60a9e08b13f30e8d9d1e62366c0c94e`. Primeros datos requeridos: destino/SO y alcance (prototipo o instalación real), modo de lanzamiento/relanzadores, capacidad para detener writers e impedir reinicios, y evidencia disponible para demostrarlo. El perfil de almacenamiento se pide después si hace falta.
- Handoff vigente actualizado y releído: [NCS_NEXT_CHAT_HANDOFF_2026-10-25_CLAUDE_D1_RECONCILIATION.md](BUILD/NCS_NEXT_CHAT_HANDOFF_2026-10-25_CLAUDE_D1_RECONCILIATION.md), commit `c56af00dd8dbd05750befadc3314302aa2acc13e`, blob `f9bced739719fc09bb59c2bf10ee80b77ffab4a1`.
- Esta respuesta es documental. No se modificó runtime/tests/workflows, no se ejecutaron tests/CI y no se concedió autorización de implementación.
- Estado canónico sin cambio: M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# REGISTRO HISTÓRICO — checkpoint canónico registrado — HANDOFF CLAUDE/D1 (2026-10-25)

- Contraste del registro para bootstrap: [NCS_M0_D2_BOOTSTRAP_DECISION_REGISTER_CROSSCHECK_2026-10-25.md](BUILD/NCS_M0_D2_BOOTSTRAP_DECISION_REGISTER_CROSSCHECK_2026-10-25.md), commit `280fbfdfedcae89451dcc33ff1c71b2150bbe46a`. El registro ratifica O-08 sobre raíz, pero conserva P-01 bootstrap y P-05 readmisión como pendientes; no hay selección A/B/C/D documentada.
- Matriz de aceptación de opciones bootstrap: [NCS_M0_D2_BOOTSTRAP_OPTIONS_ACCEPTANCE_MATRIX_2026-10-25.md](BUILD/NCS_M0_D2_BOOTSTRAP_OPTIONS_ACCEPTANCE_MATRIX_2026-10-25.md), commit vigente `96d99a7ad11b18bd95d66aea9827e06385fd980a`, blob `89558fb688f10c0cfc95c12430114a5837e124cc`. El commit `04d8a4255c395a5df0ad1f6292678dc3204ebe58` es el commit de creación, no el último cambio. Compara A/B/C/D; no selecciona opción.

- Revisión documental D2 de bootstrap parcial/recuperación: [huecos contractuales](BUILD/NCS_M0_D2_BOOTSTRAP_PARTIAL_AND_RECOVERY_CONTRACT_GAP_REVIEW_2026-10-25.md), commit `9faad5504dda91e734167d7fe3c3b8b9275dad90`. Confirma que `BOOTSTRAP_PARTIAL → ROOT_READY` no tiene aún predicados completos ratificados y aclara que “Opción A” de raíz no ratifica por sí sola la Opción A de bootstrap offline. Sin implementación ni tests/CI.

- Nueva especificación D2 P-05: [release incierto y evidencia para readmisión](BUILD/NCS_M0_D2_P05_RELEASE_UNCERTAINTY_AND_READMISSION_EVIDENCE_SPEC_2026-10-25.md), commit `6bf41465d5caf04ed68fbfbbb7ea8f498c1cd694`. Requisitos propuestos E1–E9; no selecciona recuperación A/B, no ratifica el contrato y no autoriza implementación.

- Handoff vigente: [NCS_NEXT_CHAT_HANDOFF_2026-10-25_CLAUDE_D1_RECONCILIATION.md](BUILD/NCS_NEXT_CHAT_HANDOFF_2026-10-25_CLAUDE_D1_RECONCILIATION.md), último commit verificado `4e786d09b2e2aa49dd8f35ae5a2f2d707896da4f`, blob actual `17ac954d52947086c3df9fdfd5244b18ca81caaa`. El commit `3c97840f7d50dc9559432b8bc5f0a1f2c9d829ac` es un estado histórico anterior.
- Reconciliación Claude: [NCS_M0_CLAUDE_INDEPENDENT_D1_REVIEW_RECONCILIATION_2026-10-25.md](BUILD/NCS_M0_CLAUDE_INDEPENDENT_D1_REVIEW_RECONCILIATION_2026-10-25.md), commit `b6e71ba9ffa14ebd724d204977bb344cd719a242`.
- Registro de decisiones corregido: commit `fc1a174dd607f895bcfbfcce8a0aaec28787bb8d`; IDs históricos `P-HIST-01…P-HIST-09`, decisiones actuales `P-01…P-10`, grupos de evidencia `G1…G5` separados de criterios M0 `A…E`.
- Matriz D1 actualizada: commit `368fd7f3f2ef9af4b75d708f358173e7711b7523`; invariante de admisión previo a lectura como propuesta documental, propiedad provisional de estados Nexo/Lúmina y gramática root/Chronicle v0 no ratificada.
- Manifiesto D1 actualizado: commit `23e21958ae3752821ca570713d71509f28012e0d`; resultado grep comunicado por Claude no se considera reproducible hasta registrar comando literal y SHA/tree exactos.
- Reconciliación D2 (2026-10-25): commit `f019fe5eb8cc77d13d4ff654d06e2ab2f7480b91`; consolida O-08…O-11 y puertas P-01/P-03…P-09, sin seleccionar protocolo de recuperación.
- Especificación D2 P-03/P-04 (alcance de admisión, ownership padre/hijo, caracterización de locks y condiciones de release incierto): `NEXO_NCS/BUILD/NCS_M0_D2_P03_P04_ADMISSION_SCOPE_AND_LOCK_OWNERSHIP_SPEC_2026-10-25.md`, commit `ccba5401e0730ab24460fec4851d1e1d8aec1aaf`. Propuesta documental; P-03/P-04/P-05 no quedan cerrados y no hay autorización de implementación.
- Matriz D1 corregida para reflejar que raíz explícita y admisión previa a lectura sí están ratificadas (O-08/O-10), mientras la gramática CLI, caller coverage y enforcement siguen abiertos; commit `6d581ece054db88a22d6912e9121e11fb502966e`.
- Estado canónico sin cambio: M0 `INCOMPLETO`; D0 `OPEN`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Solo cambios documentales. No runtime/tests/workflows/datos; no tests ni CI ejecutados.
- Próximo paso: seguir el handoff indicado y resolver solo discrepancias concretas; no repetir el barrido de 188 archivos ni pedir otra auditoría general. No implementar sin autorización separada.

---

# CHECKPOINT DE CONTINUIDAD — HANDOFF PARA SIGUIENTE CHAT (2026-10-24)

- Handoff completo: [NCS_NEXT_CHAT_HANDOFF_2026-10-24_ENTRYPOINT_REACHABILITY.md](BUILD/NCS_NEXT_CHAT_HANDOFF_2026-10-24_ENTRYPOINT_REACHABILITY.md), commit `9ce6cfd8ef2f541032adb25364123f0f349cb955`.
- Incluye snapshot fuente fijado, resultados ya establecidos, informes previos, gates canónicos, restricciones de ejecución y siguiente paso estático de alcanzabilidad de entrypoints/wrappers.
- Estado de trabajo de este punto: no se ha ejecutado código, pruebas ni CI; no se ha cambiado runtime, tests, workflows ni estado Lúmina. La solicitud actual fue guardar continuidad, no abrir una nueva investigación.
- Próxima acción al retomar: leer este handoff y los informes de reparación/transition reachability y crash recovery; luego completar solo los enlaces de entrypoint que sigan desconocidos, sin rehacer inventarios.
- Gates sin cambio: M0 `INCOMPLETO`; D0 `OPEN`; D1-DESIGN `OPEN`; implementación D1 no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — ALCANZABILIDAD DE REPARACIÓN Y TRANSICIÓN PROTEGIDA

- Informe: [NCS_M0_REPAIR_AND_PROTECTED_TRANSITION_REACHABILITY_2026-10-24.md](BUILD/NCS_M0_REPAIR_AND_PROTECTED_TRANSITION_REACHABILITY_2026-10-24.md), commit `03b929e76e32018620b0c6a98c7bc467891bad1b`, blob releído `05db78a2df51947a5287c20f31f9e687bdc0e485`.
- Snapshot fuente: `50b40b1ca9029bceb7bf65dbb1b5c3d81d57889a`, tree `1f63ffd83682f490482a09b974f6455605ed0767`.
- La ruta conocida de `assistants --nexo-repair-once` está bloqueada por Option A en `runNexoRuntimeRepairSession()`; las APIs inferiores siguen exportadas y se usan directamente en pruebas. No se afirma inaccesibilidad global.
- `executeProtectedTransition()` usa authorityGate inyectado y luego `conditionalCommit.commit`; `effectBoundary.prepare` existe como puerto, pero no se invoca en el cuerpo inspeccionado antes del commit. No se ha demostrado startup→root legítimo→efecto protegido conectado.
- Siguiente paso: revisar el contrato de acceptance/linea de meta M0 y decidir qué pruebas de composición serían necesarias, sin ejecutar tests/CI ni cambiar runtime.
- Gates: M0 `INCOMPLETO`; D0 `OPEN`; D1-DESIGN `OPEN`; implementación D1 no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — RECONCILIACIÓN Y CRASH RECOVERY

- Informe nuevo: [NCS_M0_RECONCILIATION_CRASH_RECOVERY_MAP_2026-10-24.md](BUILD/NCS_M0_RECONCILIATION_CRASH_RECOVERY_MAP_2026-10-24.md), commit `59453bf5c454eb28e2d09026bf1082f9819ba5b6`, blob releído `45924c184848269272ce04947741512b0aaaa867`.
- Snapshot fuente: `50b40b1ca9029bceb7bf65dbb1b5c3d81d57889a`, tree `1f63ffd83682f490482a09b974f6455605ed0767`.
- Precisión importante: `owner.reconcilePrepared()` sí existe. Para acciones genéricas exige verifier explícito y evidencia validada; para reparaciones rechaza ese camino y requiere settlement específico. La ruta de reparación es PREPARED durable → dispatch ligado a revisión → observación del estado persistido → settlement observado; no reclama causalidad ni atomicidad multi-store.
- Pruebas existentes contienen crash cuts/replay/UNKNOWN/falta de verifier y reconstrucción tras reinicio, pero en esta revisión solo se leyeron; no se ejecutaron.
- Siguiente paso: mapa estático de alcanzabilidad de PREPARED/dispatch/settlement desde entrypoints y wrappers; separar existencia API de accesibilidad, autoridad y ejecución efectiva.
- Gates sin cambio: M0 `INCOMPLETO`; D0 `OPEN`; D1-DESIGN `OPEN`; implementación D1 no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — MIGRACIÓN Y SEPARACIÓN DE STORES NEXO/LÚMINA

- Informe: [NCS_M0_CONTINUITY_MIGRATION_AND_STORE_SEPARATION_2026-10-24.md](BUILD/NCS_M0_CONTINUITY_MIGRATION_AND_STORE_SEPARATION_2026-10-24.md), commit `55138df2a6f115e7409350926d0430e1450043fc`, blob releído `2110fb3b5968f6ebe0e5869505043634f770eda3`.
- Snapshot: commit fuente `50b40b1ca9029bceb7bf65dbb1b5c3d81d57889a`, tree `1f63ffd83682f490482a09b974f6455605ed0767`.
- Refinamiento importante: las pruebas existentes especifican que el estado canónico de Lúmina no debe serializar `nexoMemory`; la continuidad operacional vive en el store Nexo separado. `continuity-service.mjs` solo migra legacy si ese store no existe y falla cerrado ante estado desconocido o store canónico corrupto. Esto fue inspección de código y pruebas, no ejecución.
- La secuencia de escritura en `assistants.mjs` aún contiene stores separados sin transacción multi-store visible. Siguiente paso: determinar el contrato aceptable de consistencia y comprobar estáticamente si existe reconciliación; no inventar wrappers ni transacciones.
- Runtime/tests/workflows/estado Lúmina sin cambios; no tests/CI.
- Gates: M0 `INCOMPLETO`; D0 `OPEN`; D1-DESIGN `OPEN`; implementación D1 no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — WORKFLOWS Y ACOPLAMIENTO DE MEMORIA D1

- Nuevo informe: [NCS_M0_D1_GLOBAL_CALLER_AND_WORKFLOW_SCAN_PARTIAL_2026-10-24.md](BUILD/NCS_M0_D1_GLOBAL_CALLER_AND_WORKFLOW_SCAN_PARTIAL_2026-10-24.md), commit `62aaac222bce20363a676bbef29bd367280551b0`, blob releído `72d1f4b3c09f32a032394e887eb26d059ec09ce6`.
- Snapshot de fuente: commit `50b40b1ca9029bceb7bf65dbb1b5c3d81d57889a`, tree `1f63ffd83682f490482a09b974f6455605ed0767`.
- Evidencia: `package.json` expone scripts assistants/simulate/nexo; `.github/workflows/lumina-simulation.yml` contiene pasos para `npm test`, `npm run assistants`, `npm run simulate`; `src/assistants/memory.js` conserva registros Nexo en rama `nexo` de la memoria de asistentes. Esto es una superficie de acoplamiento de datos, no prueba de efecto protegido ni de bypass.
- La separación de propiedad/persistencia Nexo–Lúmina queda como criterio de diseño que requiere cierre explícito. Ningún cambio de runtime ni estado de Lúmina.
- Siguiente paso: seguir el flujo assistants → memory → persistencia y simulate → world-state para identificar almacenes y responsabilidades; clasificar triggers de workflows por lectura estática. No ejecutar tests/CI.
- Gates canónicos: M0 `INCOMPLETO`; D0 `OPEN`; D1-DESIGN `OPEN`; implementación D1 no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — CONSUMIDORES DE REPARACIÓN Y BARRIDO SRC D1

- Nuevo documento: [NCS_M0_D1_REPAIR_TEST_CONSUMERS_AND_SRC_SCAN_2026-10-24.md](BUILD/NCS_M0_D1_REPAIR_TEST_CONSUMERS_AND_SRC_SCAN_2026-10-24.md), commit `fce3dce5703e609f0b992faa21b0b0816c0ef335`, blob verificado `0b5f791ad1d7cdfcdb814eb1cac3436139002790`.
- Mismo snapshot fuente: `50b40b1ca9029bceb7bf65dbb1b5c3d81d57889a`, tree `1f63ffd83682f490482a09b974f6455605ed0767`.
- Resultado: pruebas de reparación importan y llaman APIs inferiores directamente; en módulos `src/nexo/**` inspeccionados no se halló referencia textual directa a esas APIs de reparación. Esto es evidencia estática acotada, no ejecución ni prueba de inalcanzabilidad global.
- Cobertura restante: completar resto de `src/**`, tests indirectos, reexports/imports dinámicos y entrypoints/workflows. Consumidores externos siguen desconocidos.
- Sin ejecución, tests/CI ni cambios de runtime/workflows/estado Lúmina.
- Estado canónico: M0 `INCOMPLETO`; D0 `OPEN`; D1-DESIGN `OPEN`; implementación D1 no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — GRAFO PARCIAL DE LLAMADORES DE REPARACIÓN D1

- Se creó y releyó [NCS_M0_D1_REPAIR_CALLER_GRAPH_PARTIAL_2026-10-24.md](BUILD/NCS_M0_D1_REPAIR_CALLER_GRAPH_PARTIAL_2026-10-24.md), commit `852153dbee659f81a782af7c97443589dbca3efb`, blob `354b01357f11252da8dc1f38f04de9d0b782c79e`.
- Snapshot de fuente: commit `50b40b1ca9029bceb7bf65dbb1b5c3d81d57889a`, tree `1f63ffd83682f490482a09b974f6455605ed0767`.
- Se inspeccionaron los 13 archivos JavaScript/MJS/CJS de `scripts/` en ese árbol y se trazó la cadena interna de reparación hasta `persistState`. La ruta CLI conocida `--nexo-repair-once` llama al wrapper bloqueado; las APIs inferiores forman una cadena interna, pero los consumidores fuera de `scripts/` no están resueltos.
- Esto es un grafo parcial y una búsqueda textual, no una prueba de inalcanzabilidad global. `src/**`, `tests/**`, importadores/reexports dinámicos y consumidores externos siguen pendientes/UNKNOWN.
- Solo inspección estática y documentación; sin runtime/tests/workflows/estado Lúmina; sin tests/CI.
- Estado canónico: M0 `INCOMPLETO`; D0 `OPEN`; D1-DESIGN `OPEN`; implementación D1 no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — SUPERFICIES EJECUTABLES D1

- Se creó y releyó [NCS_M0_D1_EXECUTABLE_SURFACES_AND_IMPORTABLE_REPAIR_APIS_2026-10-24.md](BUILD/NCS_M0_D1_EXECUTABLE_SURFACES_AND_IMPORTABLE_REPAIR_APIS_2026-10-24.md), commit `83de482d62cf84db255fdf04787886e597ae6329`, blob `24fa2eadbc68052eb9283dd82b851e1bea2363b1`.
- Evidencia anclada al snapshot fuente `50b40b1ca9029bceb7bf65dbb1b5c3d81d57889a`, tree `1f63ffd83682f490482a09b974f6455605ed0767`.
- Distinción documentada entre scripts npm, guardias de ejecución directa y APIs de reparación importables. El wrapper de runtime que bloquea una ruta no demuestra exclusión global de las APIs inferiores; consumidores no identificados permanecen `UNKNOWN/BLOCKED`.
- Solo lectura estática y documentación. Sin runtime/tests/workflows/estado Lúmina; sin tests/CI.
- Estado canónico sin cambios: M0 `INCOMPLETO`; D0 `OPEN`; D1-DESIGN `OPEN`; implementación D1 no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — SNAPSHOT BASE D1 FIJADO

- Se creó y verificó [NCS_M0_D1_PINNED_SOURCE_SNAPSHOT_BASE_2026-10-24.md](BUILD/NCS_M0_D1_PINNED_SOURCE_SNAPSHOT_BASE_2026-10-24.md), commit `54506ca2f70ec74ef1c7103b9e7948c7f1d2f058`, blob `1060c18d16b110c0e0de345f70178c27d049d620`.
- Snapshot fuente observado: commit `50b40b1ca9029bceb7bf65dbb1b5c3d81d57889a`, tree `1f63ffd83682f490482a09b974f6455605ed0767`, árbol recursivo `truncated=false`, 3061 entradas.
- Inventario inicial por ruta/extensión: 137 candidatos (13 scripts JS/MJS/CJS, 28 workflows YAML, 95 tests JS/MJS/CJS y package.json). Este conteo no equivale a cobertura ni a lista completa de entrypoints.
- Se recuperaron 16 fuentes críticas desde el commit fijado y se cotejaron sus blob SHA con el árbol. El documento enumera rutas y hashes.
- El commit fijado es una base reproducible para este pase; no se declara que siga siendo el HEAD de la rama después de añadir documentación. Revalidar HEAD antes de cada pase posterior y no mezclar fuentes de snapshots distintos.
- Solo documentación. Runtime/tests/workflows/estado Lúmina sin cambios; no tests/CI.
- Estado canónico: M0 `INCOMPLETO`; D0 técnico/evidencia `OPEN`; D1-DESIGN `OPEN`; implementación no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — CONTROL DE DERIVA DEL SNAPSHOT D1

- Se registró y verificó la nota [NCS_M0_D1_SOURCE_SNAPSHOT_DRIFT_CONTROL_2026-10-24.md](BUILD/NCS_M0_D1_SOURCE_SNAPSHOT_DRIFT_CONTROL_2026-10-24.md), commit `c9296f7add6ff2a8d737f0280e16cf07102e91b5`, blob `57f3c89495868404f77d7431c0f62f3a0018016d`.
- Motivo: se observó actividad automatizada de estado Lúmina en el commit `4135178045434a17af67e104de2e84b94d719154`, tocando `.lumina-assistant-memory.json` y `world-state.json`. No se alteraron esos archivos. Esto obliga a fijar un commit/tree coherente antes de afirmar que un manifiesto D1 representa un único snapshot de código.
- Regla futura: registrar HEAD + tree no truncado; leer las fuentes desde ese mismo commit; si HEAD cambia, reiniciar la captura o declarar explícitamente la mezcla. Un hash de blob no demuestra cobertura ni ejecución.
- Solo documentación. Runtime/tests/workflows y estado Lúmina sin cambios; no tests/CI.
- Estado canónico: M0 `INCOMPLETO`; D0 técnico/evidencia `OPEN`; D1-DESIGN `OPEN`; implementación no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-24 — PROPUESTA D0/D1/D2 DE ADMISIÓN

- Se creó y leyó de vuelta [NCS_M0_D0_D1_D2_INSTANCE_ADMISSION_CONTRACT_PROPOSAL_2026-10-24.md](BUILD/NCS_M0_D0_D1_D2_INSTANCE_ADMISSION_CONTRACT_PROPOSAL_2026-10-24.md), commit `3591834748463bd5d99fa1d0f585e55ba221b0c9`, blob `b1d85d4deecb5d34dc7a14a383426b7962e59cd9`.
- Consolida como propuesta no aceptada el contrato candidato de raíz explícita, derivación única de rutas, bootstrap separado, admisión antes de snapshots/consultas/previews, coordinación padre/hijo Chronicle, límites Nexo/Lúmina y criterio de cierre documental D1.
- No selecciona decisiones reservadas (symlinks, garantía/duración del snapshot, protocolo de lock/release ni bootstrap parcial). No afirma cobertura completa de guards/cargadores ni consumidores externos.
- Solo documentación. Runtime/tests/workflows sin cambios; no se ejecutaron tests ni CI.
- Estado canónico: M0 `INCOMPLETO`; D0 técnico/evidencia `OPEN`; D1-DESIGN `OPEN`; implementación no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-24 — INVENTARIO D1

- Nota nueva de inventario de entrypoints: [NCS_M0_D1_ENTRYPOINT_INVENTORY_NOTE_2026-10-24.md](BUILD/NCS_M0_D1_ENTRYPOINT_INVENTORY_NOTE_2026-10-24.md), commit `556fb1fff1106cf2beafa3d49b0dd6d169d4e26f`.
- Resume los blobs exactos consultados en `package.json`, los dos workflows Nexo, `tests/nexo/entrypoint.test.mjs` y ambos entrypoints CLI. Distingue la cobertura actual de regex estática de un manifiesto completo; cargas dinámicas/computadas, guards, callers de factories/owners, procesos hijos y consumidores externos siguen sin cierre.
- Revisión de solo lectura. Runtime/tests/workflows sin cambios; no tests ni CI. D1-DESIGN OPEN; implementación no autorizada; M0 INCOMPLETO; D2/D3 OPEN; raíz PENDING/UNKNOWN; operaciones protegidas STOP.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-24 — REVISIÓN DE API DE REPARACIÓN

- Nota nueva de diseño, creada en commit `815601df24702f1f27eaad23120f0f0be4a80901`: [NCS_M0_D1_REPAIR_API_BOUNDARY_REVIEW_2026-10-24.md](BUILD/NCS_M0_D1_REPAIR_API_BOUNDARY_REVIEW_2026-10-24.md).
- Ledger D1 actualizado en commit `934a88eee7c012512372df55208a9d9ff1d520b7`: [NCS_M0_D1_CALLER_LEDGER_AND_ARCHITECTURE_TEST_SPEC_2026-10-23.md](BUILD/NCS_M0_D1_CALLER_LEDGER_AND_ARCHITECTURE_TEST_SPEC_2026-10-23.md). El nuevo addendum incorpora las tres API inferiores, las dependencias de simulación y la condición de que el bloqueo del wrapper no cierra la exclusión global.
- Hallazgo de código: `runNexoRuntimeRepairSession()` devuelve bloqueo Option A, pero existen APIs separadas `runNexoRepairSession()`, `runNexoRepairOnce()` y `dispatchPreparedRepair()`; las últimas rutas importan persistencia/adapter de simulación de Lúmina. El bloqueo de un wrapper no demuestra exclusión global de todas las rutas.
- Interpretación acotada: es una brecha de clasificación y diseño por resolver, no prueba de que se ejecutara una reparación ni de explotación. No se invocó ninguna función y no se modificó estado.
- Acción D1: incluir las tres APIs, reexports, callers y aristas al adapter de simulación en el inventario; clasificar rutas de producto y mantener UNKNOWN/BLOCKED para callers no resueltos. Preservar la persistencia legítima de Lúmina.
- Solo revisión de código/documentación. Runtime/tests/workflows sin cambios; no se ejecutaron tests ni CI.
- Estado canónico: M0 INCOMPLETO; D1-DESIGN OPEN; implementación no autorizada; D2/D3 OPEN; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; operaciones protegidas STOP.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-24 — CONTRATO DE SEPARACIÓN NEXO/LÚMINA

- Contrato de diseño creado y leído de vuelta: [NCS_M0_NEXO_LUMINA_SEPARATION_CONTRACT_2026-10-24.md](BUILD/NCS_M0_NEXO_LUMINA_SEPARATION_CONTRACT_2026-10-24.md), blob `b22c27aa8556034f88d91703d6a57642cae579af`, commit de creación `d9bc549aa16c8f8d621384ce537729d07a9054a2`.
- Handoff D1 actualizado con referencia al contrato: [NCS_NEXT_CHAT_HANDOFF_2026-10-24_D1_ENTRYPOINT_MANIFEST.md](BUILD/NCS_NEXT_CHAT_HANDOFF_2026-10-24_D1_ENTRYPOINT_MANIFEST.md), blob `7680085db6bd0e4336bb388a1bfc1e0b92036cf1`, commit de actualización `534c2d2703ea608d25393347e713b9927da8fb2f`.
- Principio de frontera: Nexo debe operar sin depender de Lúmina; los comandos ordinarios de Lúmina deben seguir siendo Lúmina-only, preservando su propia memoria de aprendizaje y persistencia de world-state. No aislar Nexo desactivando persistencia legítima de Lúmina.
- No importar, borrar, mezclar ni duplicar automáticamente el legacy `persisted.nexoMemory`. Cualquier migración requiere ruta separada, autorización y evidencia.
- El contrato de raíz explícita `--root`, admisión de padre/hijo y admisión previa a lecturas persistentes es TARGET de diseño, no comportamiento demostrado del código actual.
- Este avance es solo documentación. No se modificó runtime/tests/workflows/datos de ejecución; no se ejecutaron tests ni CI.
- Continuidad: usar este `STATUS.md` como puerta de entrada; seguir con el handoff D1 más reciente y el contrato de separación. No repetir el barrido previo de 188 archivos salvo que cambie el snapshot de código.
- Estado canónico sin cambios: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-24 — D1-S0 ACEPTADA

- El propietario aceptó separar `D1-DESIGN` de `D1-IMPLEMENTATION`; esto resuelve únicamente la secuencia, no cierra el diseño ni autoriza implementación.
- Registro: [análisis D1-S0](BUILD/NCS_M0_D1_S0_SEQUENCE_GATE_ANALYSIS_2026-10-23.md), blob `28ae19953fa5fa8630eabe4f66b8422c16680336`; [índice de decisiones](BUILD/NCS_M0_OWNER_DECISIONS_VS_EVIDENCE_GATES_2026-10-24.md), blob `c2b88297e0ff2eee1bdd7a097193915abde56245`.
- Handoff prioritario actualizado: [NCS_NEXT_CHAT_HANDOFF_2026-10-23_D2_RELEASE_UNCERTAINTY.md](BUILD/NCS_NEXT_CHAT_HANDOFF_2026-10-23_D2_RELEASE_UNCERTAINTY.md), blob `a2d5db0307f9fefe23be77d6d0de1e33689b695e`, commit `7f704e284dbb340ea108cc179a4f9b3d1fa778e0`.
- Siguiente trabajo: revisar los artefactos ya existentes de D1-DESIGN de forma dirigida contra sus criterios; no repetir el censo completo ni declarar PASS sin evidencia. Registrar UNKNOWN/BLOCKED cuando una arista siga sin resolver.
- D1-IMPLEMENTATION permanece sin autorización. No se modificaron runtime/tests/workflows ni se ejecutó CI.
- Estado canónico: M0 `INCOMPLETO`; D0/D1/D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — MAPA DE DEPENDENCIAS D0/D1/D2/D3

- Nuevo mapa: [NCS_M0_D0_D1_D2_D3_DEPENDENCY_CLOSURE_MAP_2026-10-23.md](BUILD/NCS_M0_D0_D1_D2_D3_DEPENDENCY_CLOSURE_MAP_2026-10-23.md), commit ac205fda2d1ed490f54efa0ace1a3c974a1ce8c6.
- Dependencias preservadas: D1-S0 pendiente de decisión; D1-DESIGN no es una prueba ejecutada; D2 requiere cerrar alcance y sección crítica del snapshot y caracterizar locks; D3 requiere identificar runtime real y control de relanzamientos; límites agregados de heap/disco no demostrados.
- No se repitió el censo de callers. Runtime/tests/workflows sin cambios; tests/CI no ejecutados.
- Estado canónico: M0 INCOMPLETO; D0/D1/D2/D3 OPEN; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — SEPARACIÓN DE ENTORNOS D3

- Documento nuevo: [NCS_M0_D3_ENVIRONMENT_SCOPE_SEPARATION_2026-10-23.md](BUILD/NCS_M0_D3_ENVIRONMENT_SCOPE_SEPARATION_2026-10-23.md), commit `726a579ef0014f940fcc21a5f01a0a71e06047b1`.
- Aclaración: entorno de desarrollo (A), CI (B), primera instancia runtime que usa Continuity/Chronicle (C) y host/operador de migración (D) son ámbitos distintos. A/B no prueban control operacional de C/D; C y D pueden coincidir solo si se declara y verifica.
- El POCO X7 Pro del prototipo M1 no queda designado como runtime C por inferencia. La siguiente incógnita factual es si ya existe una primera instancia objetivo que use Continuity/Chronicle; si no existe, registrar esa ausencia y mantener D3 OPEN.
- No se repitió el censo de callers. No se modificó runtime/tests/workflows; no se ejecutaron tests ni CI.
- Estado canónico sin cambios: M0 `INCOMPLETO`; D0/D1/D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — D0 ID CROSSWALK

- Se amplió el ledger D0 con un crosswalk entre IDs `D0-01..11` y la matriz canónica `D0-C1..C4`, evitando que referencias paralelas se interpreten como decisiones distintas. Commit de actualización del ledger: `bfec45d8fd2524a8f3739846729d241e70013b39`.
- El crosswalk mapea configuración/CLI/API/env/legacy, bootstrap, symlinks/layout y migración. No cierra ninguno de esos contratos.
- Análisis D1-S0 está en [NCS_M0_D1_S0_SEQUENCE_GATE_ANALYSIS_2026-10-23.md](BUILD/NCS_M0_D1_S0_SEQUENCE_GATE_ANALYSIS_2026-10-23.md), commit `e375bf9e789ce40676d682a6b3ca9eae62063057`; separar D1-DESIGN de D1-IMPLEMENTATION sigue siendo recomendación no aprobada.
- No se modificó runtime/tests/workflows/CLI/stores; no se ejecutaron tests ni CI.
- Estado canónico: M0 `INCOMPLETO`; D0/D1/D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — D1-S0 SEQUENCE GATE ANALYSIS

- Nuevo análisis de secuencia: [NCS_M0_D1_S0_SEQUENCE_GATE_ANALYSIS_2026-10-23.md](BUILD/NCS_M0_D1_S0_SEQUENCE_GATE_ANALYSIS_2026-10-23.md), commit `e375bf9e789ce40676d682a6b3ca9eae62063057`.
- El documento formaliza el ciclo lógico entre “D1 exige test ejecutado” y “no modificar tests hasta cerrar el diseño”. Recomienda separar D1-DESIGN de D1-IMPLEMENTATION, pero deja explícito que la decisión del propietario no está registrada.
- Opción 1 no autoriza implementación: cualquier cambio en runtime/tests/workflows sigue necesitando gate separado. Opción 2 requiere cambiar explícitamente la secuencia; Opción 3 no se recomienda por mezclar diseño y prueba.
- Para D1-DESIGN siguen pendientes: manifiesto reproducible, clasificación completa de callers, tratamiento del caller UNKNOWN de `scripts/nexo-continuity.mjs`, allowlist, resolver de imports/cargas, fixtures negativos y consistencia con D0/D2/D3.
- No se modificó runtime/tests/workflows/CLI/stores; no se ejecutaron tests ni CI.
- Estado canónico: M0 `INCOMPLETO`; D0/D1/D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — CRUCE DOCUMENTAL D0 ↔ D1

- Nuevo cruce documental: [NCS_M0_D0_D1_DESIGN_CROSSCHECK_2026-10-23.md](BUILD/NCS_M0_D0_D1_DESIGN_CROSSCHECK_2026-10-23.md), commit `203e35d88f419893c4392ee50af01729683e3a3e`.
- Resultado: no se encontró contradicción material entre las propuestas D0 y la evidencia de diseño D1 revisada. Esto no cierra gates ni prueba implementación.
- Caveat exacto: la reconciliación D1 referencia un blob histórico del contrato de raíz (`1d82f04f67b5ed15a6823cc23051ec59c43629a5)); el blob actual consultado es `22622ad2dff1c231cad31d5c4b7d875758b08958`. La clasificación externa de `scripts/nexo-continuity.mjs` sigue UNKNOWN; no volver a inferir ausencia de callers.
- El test de grafo/no-bypass D1 sigue especificado, no implementado ni ejecutado. `assistants`/`simulate` son disposiciones de diseño, no bloqueos de runtime verificados por esta revisión.
- No se modificó runtime/tests/workflows/CLI/stores; no se ejecutaron tests ni CI.
- Estado canónico sin cambio: M0 `INCOMPLETO`; D0/D1/D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — D0 INSTANCE-ROOT DECISION LEDGER

- Nuevo ledger documental: [NCS_M0_D0_INSTANCE_ROOT_DECISION_LEDGER_2026-10-23.md](BUILD/NCS_M0_D0_INSTANCE_ROOT_DECISION_LEDGER_2026-10-23.md), commit `013dfe3f6c72c0012a190b86590688bb3dd05614`.
- El ledger divide D0 en 11 decisiones comprobables: configuración CLI/API, env precedence, bootstrap, canonicalización/aliases, layout/collisions, legacy compatibility, side effects, error contract y migración de datos existentes.
- Cada decisión separa evidencia actual, recomendación aún no aprobada, riesgo, evidencia de aceptación y dependencias. No se atribuye al propietario aprobación de subdecisiones.
- Trabajo documental únicamente: no cambió runtime, tests, workflows, CLI ni almacenes; no se ejecutaron tests/CI.
- Próximo paso: revisar consistencia del ledger con los artefactos D1 existentes y registrar solo contradicciones/huecos reales; no repetir el censo previo sin cambio de snapshot.
- Estado canónico sin cambio: M0 `INCOMPLETO`; D0/D1/D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — RECONCILIACIÓN DE LÍMITES DE DECISIÓN D0/D1/D2/D3

- Nuevo documento: [NCS_M0_D0_D1_D2_D3_DECISION_BOUNDARY_RECONCILIATION_2026-10-23.md](BUILD/NCS_M0_D0_D1_D2_D3_DECISION_BOUNDARY_RECONCILIATION_2026-10-23.md), commit `1c67919dddae59d7772f9beeca9b6d88e89770b6`.
- Aclaración: “Opción A aceptada como dirección” significa dirección arquitectónica de raíz de instancia, no aprobación de cada detalle ni autorización para implementar. D0/D1/D2/D3 siguen OPEN.
- Se separan cuatro niveles: L0 dirección; L1 contrato detallado; L2 diseño verificable; L3 implementación + pruebas/CI. Solo L0 está aceptado como dirección; los demás siguen abiertos/no ejecutados.
- Dependencias recomendadas: D0 configuración/bootstrap/aliases → D1-DESIGN y clasificación → D2 alcance/lock/child/release → D3 migración/rollback → revisión cruzada → autorización explícita de implementación → tests/CI en SHA exacto.
- Runtime/tests/workflows sin cambios en esta revisión; tests/CI no ejecutados.
- Estado canónico: M0 `INCOMPLETO`; D0/D1/D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — BRECHA REAL DEL TEST ARQUITECTÓNICO D1

- Nuevo análisis de diseño: [NCS_M0_D1_STATIC_GRAPH_TEST_GAP_AND_IMPLEMENTATION_PLAN_2026-10-23.md](BUILD/NCS_M0_D1_STATIC_GRAPH_TEST_GAP_AND_IMPLEMENTATION_PLAN_2026-10-23.md), commit `57ae9855c4eba9060a70f7a44dcdb0e2c373f2fe`.
- Hallazgo concreto al releer `tests/nexo/entrypoint.test.mjs` (blob `ff1bd2e9d292e21e00049b354249aee684837bbc`): ya existe un guard útil de imports/reexports estáticos y límites de CLI, pero su extracción por regex no demuestra cobertura de `import()`, `require()`, cargas calculadas, callsites de factories/owners, aristas de proceso ni clasificación completa de entrypoints. No debe presentarse como test D1 de no-bypass.
- La nueva nota define el algoritmo futuro, el manifiesto de entrypoints, el tratamiento UNKNOWN/BLOCKED, 10 fixtures negativos y los requisitos de `npm test`/workflows cuando exista autorización.
- No se implementó ni ejecutó el test D1; no hubo cambios de runtime/tests/workflows ni ejecución de CI en esta revisión.
- Estado canónico sin cambio: M0 `INCOMPLETO`; D0/D1/D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente paso: resolver explícitamente la secuencia D1-DESIGN vs D1-IMPLEMENTATION y cerrar las subdecisiones del contrato de instancia antes de tocar código. No repetir el censo estático ya documentado ni declarar cerrada la barrera por la existencia de esta especificación.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — D1 CALLER LEDGER

- Nuevo ledger D1 y especificación de test arquitectónico: [NCS_M0_D1_CALLER_LEDGER_AND_ARCHITECTURE_TEST_SPEC_2026-10-23.md](BUILD/NCS_M0_D1_CALLER_LEDGER_AND_ARCHITECTURE_TEST_SPEC_2026-10-23.md), commit `a399cb77abfe397454ebd479d8068f1afdbc38df`.
- Snapshot recursivo consultado antes del nuevo commit: tree SHA `74e044d2307f69350f7d5a46b01f43ee1c69061b`, no truncado, 2.982 entradas; 121 archivos identificados en los grupos de código/configuración revisados. Esto no demuestra clasificación completa de cada edge.
- Hallazgo de diseño: las queries de solo lectura también materializan snapshots. Si la garantía D2 incluye perfil de snapshot/heap agregado, deben pasar por admisión; si solo se serializan escrituras, esa garantía más estrecha debe declararse explícitamente. Recomendación registrada: admitir todas las operaciones que cargan snapshots canónicos.
- `assistants` y `simulate` mezclan Continuity con otros dominios de persistencia; un lock de raíz no da atomicidad multi-store. Recomendación: excluirlos de la entrada Nexo ordinaria hasta tener contrato explícito.
- Chronicle child es invocable directamente; no debe depender del lock del padre. Evitar que el padre retenga un lock no reentrante mientras espera un hijo que intenta adquirirlo.
- Test arquitectónico aún no implementado; D1 no está cerrado. Runtime/tests/workflows sin cambios; no se ejecutaron tests/CI.
- Estado canónico: M0 `INCOMPLETO`; D1/D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — AGREGADO DE RECURSOS Y GATES D0/D1/D2/D3

- Nuevo análisis de brecha de presupuesto agregado: [NCS_M0_AGGREGATE_RESOURCE_BUDGET_GAP_ANALYSIS_2026-10-23.md](BUILD/NCS_M0_AGGREGATE_RESOURCE_BUDGET_GAP_ANALYSIS_2026-10-23.md), commit `065df83a49ae853f8c93ca21919f545ac7322c25`.
- Fuente actual declara límites por documento: Continuity 16 MiB y Chronicle 32 MiB; suma nominal de documentos serializados = 48 MiB, NO límite de heap. Límites por colección/stdin/temporales tampoco son cuota total de disco.
- Heap agregado: `OPEN / NO DEMOSTRADO`; disco total: `OPEN / NO DEMOSTRADO`; exclusión entre operaciones completas: `OPEN / NO IMPLEMENTADA`.
- Se mantiene la decisión de no inventar un multiplicador fijo de heap ni atribuir al lock una cuota de disco. El lock de instancia solo coordina operaciones cooperantes; no confiere autoridad.
- Runtime/tests/workflows sin cambios; no se ejecutaron tests ni CI en esta revisión.
- Estado canónico sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: terminar reconciliación de callers/grafo estático contra un snapshot exacto y marcar no clasificables como `UNKNOWN/BLOCKED`; luego cerrar las subdecisiones D0/D1-DESIGN/D2/D3 antes de implementación.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — D0 SUBDECISIONES PROPUESTAS

- Dirección A aceptada por el propietario; runtime continúa SIN CAMBIOS.
- Contrato actualizado: [NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md](BUILD/NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md), commit `3221b254b1121930373787d30565d7c5482f2443`, blob `d2f027f51ace2913eac7c0e289a9a016d6bee9d6`.
- Añadidas recomendaciones D0: CLI `--root` explícito, sin env var inicialmente, raíz existente requerida (bootstrap separado), realpath para converger symlinks cooperantes, lock no reentrante, lecturas/previews bajo admisión exclusiva, timeout monotónico, fail-closed en stale/release incierto y migración sin merge/dual-write automático. Son propuestas técnicas, no decisiones atribuidas al propietario.
- Revisado lock protocol actual: Chronicle/Continuity usan locks por store con owner PID/token y deadline, pero difieren en gestión local de fallo de liberación; no asumir que pueden reutilizarse sin contrato común/pruebas.
- D1 sigue abierto: GitHub code search no entregó resultados utilizables; el inventario viene de tree recursivo y lectura de módulos. No se ejecutó rg local porque no hay checkout local confirmado en esta sesión. La matriz no se declara exhaustiva.
- Siguiente paso: cerrar la matriz desde un checkout exacto o fuente que permita búsqueda completa y obtener confirmación del propietario sobre las subdecisiones de D0 antes de implementar. No introducir lock, no cambiar firmas, rutas, stores ni workflows.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — INSTANCE ROOT DESIGN ACCEPTED AS DIRECTION

- El propietario aceptó Opción A como dirección de diseño; esto **no** autoriza runtime.
- Contrato, inventario inicial/ampliado de entrypoints, riesgos y plan verificable: [NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md](BUILD/NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md), último commit documental `d80993dc77075f24dd6ffe23946b034ef4a85589`, blob `2c3b031ac3cd361fffc672342a34b5d4568432f3`.
- Se revisaron todos los módulos `.mjs/.js` actuales bajo `src/nexo/` y scripts `scripts/nexo*.mjs`. Las rutas de store directas conocidas están en application queries/append y continuity-service; se identificaron consumidores indirectos owner/runtime/repair/adapters. La prueba de no-bypass aún requiere callsite matrix completa y test automatizado.
- La propuesta original ya refleja la aceptación de dirección; subdecisiones de contrato y clasificación completa de callers siguen abiertas. No se modificó ningún archivo runtime, test ni workflow.
- Garantía objetivo: exclusión entre operaciones cooperantes bajo una raíz compartida; no promete heap exacto, cuota global de disco, resistencia a procesos locales hostiles, fsync ni autoridad.
- Próximo paso: cerrar D0/D1 (precedencia CLI/API/env, raíz inexistente, symlinks/alias, alcance exacto de admisión, protocolo cross-process, errores/timeout, compatibilidad y migración) y guardar la matriz completa. Runtime sigue SIN CAMBIOS.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — INSTANCE ROOT DESIGN ACCEPTED AS DIRECTION

- El propietario aceptó Opción A como dirección de diseño; esto **no** autoriza runtime.
- Contrato, inventario de entrypoints, riesgos y plan verificable: [NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md](BUILD/NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md), commit `01d9e11544df480a29d1a375052e53e4f7a7b7a9`, blob `12bdfc0ff2c97b79a479d263c4073b32ea8915a5`.
- Se actualizó la propuesta original: Opción A queda aceptada como dirección; el diseño sigue abierto en subdecisiones explícitas. No se modificó ningún archivo runtime, test ni workflow.
- Inventario inicial incluye CLI padre/hijo, Chronicle append, cinco consultas/previews de continuidad, API de aplicación, owner-service, factories per-store, reexports, sesiones de repair/runtime y test workers. La completitud aún exige búsqueda de todos los callsites y clasificación antes de implementación.
- Garantías objetivo limitadas a exclusión entre operaciones cooperantes bajo una raíz compartida; no promete heap exacto, cuota global de disco, resistencia a procesos locales hostiles, fsync ni autoridad.
- Próximo paso: cerrar D0/D1 (precedencia de configuración, raíz inexistente, symlinks/alias, alcance exacto del lock, protocolo cross-process, errores/timeout, compatibilidad y migración) y completar inventario. Runtime sigue SIN CAMBIOS.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — AGGREGATE RESOURCE BUDGET

- Revisión de recursos agregada, análisis de código: [commit e2208578bde2efd1d39aacaf70ba314411885113](https://github.com/snowdenxrp/aldea-ia/commit/e2208578bde2efd1d39aacaf70ba314411885113). El análisis previo sobre temporales únicos fue corregido: los almacenes ya usan `.tmp` estable y limpieza acotada bajo lock propio.
- Entry points trazados: `runNexoChronicleAppend` recibe rutas independientes para Chronicle y Continuity; el CLI crea un proceso hijo; las consultas y API de owner/store entran por rutas distintas. Los locks son por almacén, no por operación completa.
- Propuesta de decisión (NO aceptada todavía): [NCS_M0_INSTANCE_ROOT_AND_CONCURRENCY_DECISION_PROPOSAL_2026-10-23.md](BUILD/NCS_M0_INSTANCE_ROOT_AND_CONCURRENCY_DECISION_PROPOSAL_2026-10-23.md), commit [3987e0656edf71369552e751f20a7bb2cec7e9ed](https://github.com/snowdenxrp/aldea-ia/commit/3987e0656edf71369552e751f20a7bb2cec7e9ed). Compara raíz de instancia canónica con admisión global frente a mantener las rutas independientes y declarar la limitación; rechaza un lock solo en CLI como garantía incompleta.
- Próxima decisión: no tocar runtime hasta resolver explícitamente el contrato de raíz de instancia. Heap agregado y disco total siguen OPEN.
- Handoff actualizado: [commit 4d1bf5b5dcf90726b6820f007114516e9d0b6228](https://github.com/snowdenxrp/aldea-ia/commit/4d1bf5b5dcf90726b6820f007114516e9d0b6228).

- Frontier actual: presupuesto agregado de recursos de M0; no volver a comenzar por Open Loops, cuya CI exacta ya está cerrada.
- Análisis corregido: [`NCS_M0_AGGREGATE_RESOURCE_BOUND_ANALYSIS_2026-10-22.md`](BUILD/NCS_M0_AGGREGATE_RESOURCE_BOUND_ANALYSIS_2026-10-22.md), actualización documental commit [`31bff07ea76ddd86713c642b3f5ae25570e3ae57`](https://github.com/snowdenxrp/aldea-ia/commit/31bff07ea76ddd86713c642b3f5ae25570e3ae57).
- Corrección importante: Chronicle y Continuity ya usan temporal estable `.tmp` y escaneo/limpieza acotados bajo el lock propio de cada almacén. La descripción histórica de nombres temporales únicos quedó obsoleta; no reimplementar ese protocolo.
- Fuentes actuales inspeccionadas: `chronicle-store.mjs` blob `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`; `continuity-store.mjs` blob `9ffd28930abdbe29f5b041711cc29b74dc99fbae`; `resource-limits.mjs` blob `98355d5dc8298695233495d4bab2264b3eeba7b3`; `nexo-chronicle-session.mjs` blob `30a53de2f108aa255a1dfd61ce78c19788de160b`; `package.json` blob `e45dc6d215db53ea2758009cd501f565634e3610`.
- Lo que sí se acota: el writer cooperante crea un temporal estable por almacén, limitado por el tamaño máximo de su documento. Los tests ya verifican que temporal estable + temporal legacy desaparecen tras una escritura exitosa.
- Lo que sigue OPEN: presupuesto total de disco (residuos legacy/otros archivos y límite de escaneo) y heap agregado (locks por almacén, no operación global; pueden solaparse procesos/entrypoints). No inventar un multiplicador de heap ni declarar soporte concurrente seguro.
- Siguiente acción única: trazar los entrypoints reales de Chronicle/Continuity y decidir si M0 requiere serialización global impuesta o si limita explícitamente el modo de uso. No implementar un lock global hasta identificar una raíz de instancia común y todos los callsites; documentación por sí sola no impone exclusión mutua.
- Handoff actualizado: [commit `05ca80f3628c4f70128450316644c5a28a5a07b6`](https://github.com/snowdenxrp/aldea-ia/commit/05ca80f3628c4f70128450316644c5a28a5a07b6).
- Estado canónico sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE VERIFICACIÓN — 2026-10-23 — OPEN LOOPS ACCEPTANCE + EXACT-SHA CI

- Código y pruebas combinados: `962d1a327683b412c401f323514d401e7e8ec8f1`.
- Corrección estructural: los registros `prepared` y `reconciled_observed` del diario solo se proyectan si sus campos identifican una misión y paso canónicos de la misma instantánea y la acción coincide con la acción canónica del paso. Campos presentes pero huérfanos o discordantes devuelven `NEXO_OPEN_LOOPS_JOURNAL_LINKAGE_UNKNOWN`.
- Regresiones añadidas: enlace sin campos; IDs con formato pero sin misión/paso canónico; acción discordante; estado de diario desconocido en un snapshot sin misiones; misión planned; paso failed; discrepancia de estado completed; continuidad corrupta; límite de recursos.
- CI sobre el SHA exacto:
  - [Persistencia determinista / `npm test` — run 39980113239 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39980113239), job `120504886619` — `tests` — SUCCESS.
  - [STEP 4 — run 39980113168 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39980113168).
  - [STEP 5 — run 39980113209 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39980113209).
- Interpretación: los tres workflows verifican el commit de implementación+pruebas citado. La consulta permanece de solo lectura, sin despacho ni reconciliación; esto no prueba autoridad legítima ni habilita efectos protegidos.
- Revisión de contrato: el enlace debe ser referencial, no solo sintáctico. La consulta conserva la revisión canónica y bloquea si no puede probar la relación misión→paso→acción. Además, un estado de diario no reconocido bloquea incluso si no hay misiones que reconstruir; no puede convertirse en inventario vacío exitoso.
- Documentación de evidencia actualizada en el contrato Open Loops y en el handoff maestro. Próxima unidad: elegir una capacidad interna con aceptación mínima desde MASTER/CORE y BUILD/DECISIONS. Antes de añadir superficie Chronicle de lectura/escritura, reconciliar el alcance A aceptado (persistencia interna bajo contratos existentes, no autoridad) con la propuesta separada de fail-closed precommissioning, que no es decisión aprobada. No cambiar runtime por inferencia.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# HANDOFF NEXT CHAT — 2026-10-23
- Continuidad maestra: [NCS_MASTER_HANDOFF_NEXT_CHAT_2026-10-23_OPEN_LOOPS.md](BUILD/NCS_MASTER_HANDOFF_NEXT_CHAT_2026-10-23_OPEN_LOOPS.md).
- Handoff actualizado tras verificar Open Loops: [commit `bda1cac258464db61583ea7595844dcce976d6eb`](https://github.com/snowdenxrp/aldea-ia/commit/bda1cac258464db61583ea7595844dcce976d6eb), con el SHA de código+pruebas `962d1a327683b412c401f323514d401e7e8ec8f1` y su CI exacta.
- Próxima acción única: consultar MASTER/CORE y BUILD/DECISIONS y escoger una capacidad interna con un caso de aceptación concreto. La CI exacta de Open Loops ya está verificada; no repetirla sin cambios de implementación/tests.
- No repetir auditorías cerradas, no reabrir el trust-boundary review sin defecto nuevo, y mantener M0 `INCOMPLETO`, autorización `NOT_EVALUATED`, raíz `PENDING/UNKNOWN`, efectos protegidos `STOP`.

---

# CHECKPOINT DE DISEÑO — 2026-10-23 — CORE INPUT TRUST BOUNDARY REVIEW

- Revisado desde el estado actual: `MASTER/README.md`, `CORE/README.md`, `contracts.mjs`, `protected-transition.mjs`, `mission-admission-contract.mjs`, `reconciliation.mjs`, `ownership.mjs`, `runtime.js` y pruebas de contratos/admisión/reconciliación.
- Documento nuevo: [NCS_CORE_INPUT_TRUST_BOUNDARY_DECISION_REVIEW_2026-10-23.md](BUILD/NCS_CORE_INPUT_TRUST_BOUNDARY_DECISION_REVIEW_2026-10-23.md).
- Hallazgo estructural: el riesgo de Proxy traps atraviesa más de una API; no corresponde resolverlo con otro guard local. El Core central y las fronteras de misión/reconciliación hacen reflexión sobre objetos vivos.
- Decisión NO tomada: no seleccionar serialización ni confianza in-process todavía. Falta un inventario completo de callers concretos y la procedencia/formato real de sus entradas. La review compara las opciones y define el caller matrix necesario.
- Acción inmediata: trazar callsites de cada frontera pública y clasificar si reciben datos externos o estructuras internas ya admitidas. Luego elegir una frontera verificable por clase de entrada y diseñar migración/error mapping antes de editar runtime.
- No se modificó código de ejecución en este paso. No se declara resuelto el hallazgo Proxy.
- Estado constitucional permanece: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.

---

# CHECKPOINT DE VERIFICACIÓN — 2026-10-23 — NESTED RUNTIME CONTRACT INPUT GUARD CI

- Código: `16c700563d5f4fc423aeeb4952c7b486f4f01bc0`.
- Pruebas: `5ac87888a25c3387749df7a0c262d1cf51163e2f`.
- STATUS y checkpoint: `337f8df311eb31e9fe3031a6d11ecc2b7b8f35c3`.
- CI determinista / `npm test` sobre el commit de STATUS, que contiene código y pruebas: [run 39884629420 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39884629420).
- CI adicional sobre el SHA de pruebas: [admisión/continuidad 39884623524 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39884623524), [STEP 4 39884623591 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39884623591), [STEP 5 39884623623 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39884623623).
- Interpretación: las regresiones añadidas pasan en CI; no significa que se haya cerrado la decisión arquitectónica del límite de objetos JavaScript arbitrarios. El informe `NCS_CORE_BOUNDARY_PROXY_TRAPS_DESIGN_STOP_2026-10-17.md` sigue vigente: no se afirma aislamiento frente a Proxy traps. No añadir otra capa de guards ni migrar a serialización hasta que la frontera de confianza esté decidida desde MASTER/CORE.
- Estado constitucional permanece: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.

---

# CHECKPOINT NUEVO — 2026-10-23 — NESTED RUNTIME CONTRACT INPUT GUARD

- Hallazgo reproducible: el guard anterior validaba el registro superior de opciones, pero después el runtime leía mission.missionId, mission.steps y adapter.execute de objetos anidados ordinarios; getters en la misión, en un paso o en el adaptador podían ejecutarse antes de rechazo.
- Corrección: executeNexoStep() valida las gráficas completas de misión y adaptador con el contrato común assertContractInput() antes de sus lecturas; executeLuminaNexoStep() valida la misión antes de derivar el postcondition desde los pasos. Se rechazan descriptores accessor, propiedades no enumerables, arrays no canónicos/dispersos, ciclos y demás formas fuera del contrato de datos.
- Regresiones: getter en missionId, getter anidado en steps[0].id y getter en adapter.execute; las tres rutas se rechazan sin invocar getter.
- Límite: el validador no neutraliza Proxy traps, ni convierte el adaptador en autoridad, ni acredita durabilidad. El gate M0 Option A permanece cerrado.
- Estado constitucional sin cambio: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.
- Siguiente: ejecutar CI sobre los SHA exactos de código y pruebas; si pasa, actualizar continuidad sin cambiar el estado de autorización.

---

# CHECKPOINT NUEVO — 2026-10-23 — RUNTIME PUBLIC OPTIONS GUARD

- Hallazgo reproducible: `replanPersistedNexoMission(options)`, `executeNexoStep(options)` y `executeLuminaNexoStep(options)` recibían opciones por destructuring. Un getter propio en `memory`, `adapter` u otro campo consumido podía ejecutarse antes de cualquier validación de memoria/mission.
- Corrección: las tres entradas usan `readRuntimeOptions`, que acepta solo un registro plano/prototipo nulo y extrae los campos consumidos mediante descriptores propios enumerables de datos. Opciones con accessor o prototipo no permitido se rechazan con `NEXO_RUNTIME_OPTIONS_INVALID` sin ejecutar el getter.
- Regresiones en `tests/nexo/runtime.test.mjs`: getter de memoria no ejecutado en replan y en ambas entradas de ejecución; getter de adapter no ejecutado; objeto con opciones heredadas rechazado.
- Commits: runtime [`d2f1e6bd4385e8386ca1cea46dde55ea3abfe4e6`](https://github.com/snowdenxrp/aldea-ia/commit/d2f1e6bd4385e8386ca1cea46dde55ea3abfe4e6), ejecución pública [`0894852a95f1f5695b799b4a62f2c7e3501bdab3`](https://github.com/snowdenxrp/aldea-ia/commit/0894852a95f1f5695b799b4a62f2c7e3501bdab3), regresiones [`43f5d00337b9e074e17ad310012c711c5aa56615`](https://github.com/snowdenxrp/aldea-ia/commit/43f5d00337b9e074e17ad310012c711c5aa56615) y [`bdc31b4b7fdcf684afce1fbf8d6e4f62a5a40f1b`](https://github.com/snowdenxrp/aldea-ia/commit/bdc31b4b7fdcf684afce1fbf8d6e4f62a5a40f1b).
- CI sobre SHA exacto `bdc31b4b7fdcf684afce1fbf8d6e4f62a5a40f1b`: 4/4 SUCCESS — [persistencia determinista / `npm test`](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883839952), [admisión y continuidad](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883840103), [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883840014), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883839962).
- Límite: los guards no neutralizan `Proxy traps` ni certifican la confianza de los valores que las opciones referencian. El runtime no adquiere autoridad ni se activa ningún efecto de producto.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: continuar desde la siguiente frontera pública con un defecto reproducible; no repetir guards ya registrados ni reabrir AB104.214/P112 sin evidencia de que su conclusión haya quedado obsoleta.

---

# CHECKPOINT CORRECTIVO — 2026-10-23 — SIMULATION REVISION MUST BE WRITABLE

- Hallazgo adicional reproducible en la misma frontera: una raíz de simulación congelada o con `nexoEffectRevision` no escribible podía pasar la validación inicial y fallar más tarde cuando el adaptador intentara incrementar la revisión, dejando una ruta de ejecución que no podía cumplir su contrato de versión.
- Corrección: si `nexoEffectRevision` existe, se exige propiedad de datos enumerable y escribible; si no existe, la raíz debe ser extensible para poder crearla. Se rechaza en bootstrap en lugar de fallar tras entrar en la ruta de efecto.
- Regresiones: raíz congelada y revisión propia no escribible rechazadas.
- CI sobre SHA exacto `5c98c71c80a013f377d55cff2ca3ecdb682f1f8f`: 3/3 SUCCESS — [persistencia determinista / `npm test`](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883642669), [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883642629), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883642800).
- Límite: no neutraliza `Proxy traps` ni evita que el llamador altere después la simulación. El gate de producto M0 Option A permanece cerrado.

---

# CHECKPOINT NUEVO — 2026-10-23 — SIMULATION ADAPTER BOOTSTRAP INPUT GUARD

- Hallazgo reproducible: `createLuminaEffectAdapter(simulation, options)` desestructuraba las opciones antes de validar descriptores y accedía a `simulation.agents/world` directamente. Getters ordinarios en las opciones o en la raíz de simulación podían ejecutarse durante la construcción del adaptador.
- Corrección: las opciones ahora se extraen mediante descriptores propios de datos de un registro plano/prototipo nulo; `persistPreparedIntent` debe ser función o null. La raíz de simulación exige campos de datos propios para `agents`, `world` y `nexoEffectRevision` si existe, además de la forma esperada de `agents/world`. Los getters ordinarios consumidos por el constructor se rechazan antes de invocarlos.
- Regresiones en `tests/nexo/simulation-adapter.test.mjs`: getter de `executionJournal` en opciones, getter de `simulation.agents`, y hook de persistencia con tipo inválido; todos rechazados sin invocar getters.
- Commits: implementación [`e4f779673942a12f86cf6e833c5aee6caf9c2432`](https://github.com/snowdenxrp/aldea-ia/commit/e4f779673942a12f86cf6e833c5aee6caf9c2432); regresiones [`3ee115e8cd91dd69f1a61a2f21ab7605866fb11c`](https://github.com/snowdenxrp/aldea-ia/commit/3ee115e8cd91dd69f1a61a2f21ab7605866fb11c).
- CI sobre SHA exacto `3ee115e8cd91dd69f1a61a2f21ab7605866fb11c`: 3/3 workflows SUCCESS — [persistencia determinista / `npm test`](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883507954), [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883508015), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883508054).
- Límite: los guards de construcción no neutralizan `Proxy traps` ni protegen frente a mutaciones posteriores de la raíz de simulación. No cambian el gate M0 Option A; la ruta de reparación de producto sigue devolviendo `NEXO_M0_OPTION_A_EFFECT_EXCLUDED`, `persisted:false`, `dispatchAttempted:false`.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: continuar con una frontera pública no cubierta y un defecto reproducible. La revisión de persistencia autoritativa queda en los audits AB104.147–150 / P112 ya citados arriba; no reabrirla sin un cambio de código que invalide sus conclusiones.

---

# CONTINUITY DECISION — 2026-10-23 — DO NOT REPEAT CLOSED EFFECT-DURABILITY AUDIT

- Cross-check of current sources confirms `scripts/nexo-runtime-session.mjs` is an explicit M0 Option A gate: it returns `NEXO_M0_OPTION_A_EFFECT_EXCLUDED`, `persisted:false`, `dispatchAttempted:false`. The assistant entrypoint only invokes that repair session behind explicit `--nexo-repair-once`; the gate itself still prevents dispatch.
- Existing audits already establish the durability boundary and are not to be rerun as fresh research: `NEXO_CONTINUITY/AB104.147–AB104.150`, `NEXO_CONTINUITY/P112_PREPARED_CHECKPOINT_OWNER_AUDIT_V1_2026-10-07.md`, and `docs/nexo/NEXO_AB104_214_EFFECT_PATH_DURABILITY_UNKNOWN_REEXECUTION_AUDIT_V1_2026-09-26.md`. Their established result: no production caller currently invokes `executeLuminaNexoStep()` with an authoritative `persistPreparedIntent` owner; `persistState` is not automatically a durable external-effect journal; the effect path must not be promoted to end-to-end durable execution.
- Consequence: the shared-journal guard just validated is a defensive module-boundary improvement, not permission to connect effect execution to production. Do not wire a persistence callback from a component that does not own canonical state/revision, and do not repeat the closed AB104.214/P112 research unless code changes invalidate its evidence.
- Current implementation evidence remains module-level only: code SHA `af49db18c8818675bb6ef4c8cf325772c57af8aa` passed 3/3 workflows; STATUS update before this note passed [persistence run 39883319766](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883319766).
- Next work must remain within M0 Option A and use the current `STATUS → MASTER/CORE → BUILD` order. Choose a non-effect public boundary with a concrete reproducible gap; keep the product runtime repair path `STOP` until a legitimate canonical execution/persistence owner is designed and evidenced.
- Constitutional state unchanged: M0 `INCOMPLETO`; authorization `NOT_EVALUATED`; legitimate root `PENDING/UNKNOWN`; protected effects `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-23 — SHARED EFFECT JOURNAL DATA-INTEGRITY GUARD

- Hallazgo reproducible: `executionJournal` se compartía entre adaptadores, pero sus elementos se leían con `.filter/.find`, accesos ordinarios y se mutaban sin verificar que el array fuera denso/canónico ni que los registros tuvieran propiedades de datos. Un accessor o un array sparse/malformado podía ejecutar código durante la admisión o interrumpir una ruta de efecto.
- Corrección runtime: `readSafeJournalSnapshot` inspecciona descriptores de array y entradas sin leer valores a través de getters; exige array denso con prototipo canónico, registros planos y propiedades propias enumerables de datos. Se conserva el mismo array compartido, no se crea un ledger aislado. `execute`, `executePrepared` y `verifyPrepared` rechazan el journal malformado con `EFFECT_JOURNAL_INVALID` en la clasificación adecuada antes de despachar.
- Regresiones añadidas en `tests/nexo/effect-adapter.test.mjs`: getter en entrada al construir el adaptador (cero invocaciones), array sparse rechazado y mutación posterior del journal a índice accessor bloqueada antes de llamar al handler.
- Commits: guard del journal [`c66b294154e18a7603bdb45f5072114ed9229e0d`](https://github.com/snowdenxrp/aldea-ia/commit/c66b294154e18a7603bdb45f5072114ed9229e0d); regresiones [`479f9165178e2df9a71f607bb30f84474c753f74`](https://github.com/snowdenxrp/aldea-ia/commit/479f9165178e2df9a71f607bb30f84474c753f74); guards de entrypoints [`7a40fe4d0270e6fa029da5aafb047eefd130f400`](https://github.com/snowdenxrp/aldea-ia/commit/7a40fe4d0270e6fa029da5aafb047eefd130f400) y [`af49db18c8818675bb6ef4c8cf325772c57af8aa`](https://github.com/snowdenxrp/aldea-ia/commit/af49db18c8818675bb6ef4c8cf325772c57af8aa).
- CI final sobre el SHA exacto `af49db18c8818675bb6ef4c8cf325772c57af8aa`: 3/3 workflows SUCCESS — [efectos y settlement crash cuts](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883225689), [admisión y continuidad](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883225712), [persistencia determinista / `npm test`](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883225695). El commit de pruebas `479f916...` falló al ejecutar la nueva regresión antes de que el guard público estuviera incorporado; esa ejecución no se cuenta como éxito.
- Límites: no neutraliza `Proxy traps`; la comprobación de descriptores es defensiva contra objetos ordinarios malformados. El ledger continúa siendo mutable y compartido por diseño; las mutaciones externas concurrentes o maliciosas entre awaits siguen siendo una frontera de integridad que no debe confundirse con almacenamiento autoritativo duradero.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: auditar los límites de mutabilidad/propiedad del ledger compartido y la durabilidad real de `executionJournal`. No promover el array en memoria a evidencia de persistencia autoritativa, ni declarar neutralizados los `Proxy traps`.

---

# CHECKPOINT NUEVO — 2026-10-22 — EFFECT ADAPTER REQUEST INPUT GUARD

- Hallazgo reproducible: `execute(request)`, `executePrepared(request, options)` y `verifyPrepared(request)` leían campos caller-owned directamente o por destructuring. Un getter podía ejecutarse antes de que el adaptador clasificara la solicitud.
- Corrección runtime: los tres entrypoints extraen solo campos consumidos mediante descriptores propios de datos de objetos planos/prototipo nulo. `execute` rechaza entrada inválida como `INVALID_EFFECT_REQUEST`; `executePrepared` requiere una confirmación de PREPARED con datos válidos; `verifyPrepared` devuelve `UNKNOWN` ante entrada inválida. El campo `reconcile` se conserva como dato para mantener la clasificación fail-closed existente; no se invoca el callback del solicitante.
- Regresiones agregadas a `tests/nexo/effect-adapter.test.mjs`: getters en solicitud de ejecución, solicitud preparada, opción `preparedCommit` y solicitud de verificación no se ejecutan.
- Commits: request guard [`5abf21e0f6b2994bdb03389709d57592ea5e1d86`](https://github.com/snowdenxrp/aldea-ia/commit/5abf21e0f6b2994bdb03389709d57592ea5e1d86); corrección de compatibilidad y CI [`b44f704dd8719aa7756b6de0c74de432931ab858`](https://github.com/snowdenxrp/aldea-ia/commit/b44f704dd8719aa7756b6de0c74de432931ab858). El SHA intermedio `533e63cb14cdf8657898491ff476e79a98db54c1` falló porque el lector omitía `reconcile` y cambiaba el código de clasificación; la corrección preserva ese campo sin ejecutarlo.
- CI sobre el SHA exacto `b44f704dd8719aa7756b6de0c74de432931ab858`: 3/3 workflows SUCCESS — [efectos y crash cuts](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882625559), [admisión/continuidad](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882625581), [persistencia determinista / `npm test`](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882625513).
- Límite explícito: los argumentos de entrada ahora se leen sin ejecutar getters ordinarios en los campos consumidos. Los registros de `executionJournal` siguen siendo una frontera separada con lecturas directas; no se afirma que el adaptador completo esté libre de accessors ni de `Proxy traps`.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: revisar los registros de `executionJournal` para determinar cómo rechazar entradas malformadas sin romper su semántica compartida entre adaptadores; no introducir una copia aislada que rompa el ledger compartido.

---

# CHECKPOINT NUEVO — 2026-10-22 — EFFECT ADAPTER BOOTSTRAP REGISTRY GUARD

- Hallazgo reproducible: `createEffectAdapter({ ... } = {})` desestructuraba configuración sin validar sus descriptores y luego construía los registros con `Object.entries`, lo que ejecutaba getters de `handlers` o `verifiers` durante el arranque del adaptador.
- Corrección runtime: las opciones se extraen de un objeto plano/prototipo nulo mediante descriptores propios de datos. Los registros `handlers` y `verifiers` también se recorren mediante descriptores; getters, claves símbolo y valores no función se rechazan sin ejecutar el accessor. Se valida `getStateVersion` como función.
- Regresiones agregadas a `tests/nexo/effect-adapter.test.mjs`: getters en opción `handlers`, registro de handlers y registro de verifiers no se ejecutan; el registro válido conserva `supports` y `supportsReconciliation`.
- Commits: runtime [`14ee7fe52d824f56640c7698523e8b3f75914a80`](https://github.com/snowdenxrp/aldea-ia/commit/14ee7fe52d824f56640c7698523e8b3f75914a80); prueba/formato corregido [`f327db999d5b2a0e0e16a29ebb274300991a7798`](https://github.com/snowdenxrp/aldea-ia/commit/f327db999d5b2a0e0e16a29ebb274300991a7798). El commit de prueba intermedio `af8c1b436a623ee9d950cb3d19df40d6cd50b5b0` falló por un literal `\\n` al inicio del bloque de test; fue corregido y esa ejecución fallida no se cuenta como PASS.
- CI sobre el SHA exacto `f327db999d5b2a0e0e16a29ebb274300991a7798`: 5/5 workflows SUCCESS — [persistencia determinista / `npm test`](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882338213), [admisión y continuidad](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882338207), [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882338017), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882338122), [efectos y crash cuts](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882338052).
- Límite explícito: esta corrección cubre la configuración de arranque y los registros de handlers/verifiers. No afirma que los objetos de `executionJournal` ni los argumentos de `execute/executePrepared` estén libres de accessors; son fronteras separadas que deben revisarse sin extrapolar esta garantía. Los `Proxy traps` tampoco quedan neutralizados.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: revisar la entrada pública `execute/executePrepared` y el uso de `executionJournal` del adaptador, porque permanecen fuera del alcance de esta guardia; no declarar el adaptador completo hasta cubrir o delimitar esas rutas.
- Read-back documental: el commit de STATUS [`0ee41e877e7dac236275c5499493f77fb1039839`](https://github.com/snowdenxrp/aldea-ia/commit/0ee41e877e7dac236275c5499493f77fb1039839) completó persistencia determinista en [run 39882405762 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882405762).

---

# CHECKPOINT NUEVO — 2026-10-22 — OWNER-BACKED RUNTIME PUBLIC INPUT GUARD

- Hallazgo reproducible: `executeNexoStepWithContinuityOwner(args = {})` copiaba opciones con spread antes de validar y comprobaba métodos de `owner/adapter` mediante acceso ordinario. Getters en campos consumidos o en capacidades podían ejecutarse antes de que el runtime rechazara el contexto.
- Corrección runtime: la envoltura extrae los siete campos consumidos mediante descriptores propios de datos desde un objeto plano/prototipo nulo; no copia claves desconocidas. Las capacidades de propietario/adaptador se proyectan como vistas con métodos extraídos de descriptores de datos y llamadas enlazadas al objeto original. Capacidades accessor o ausentes se rechazan antes de invocar el propietario o iniciar dispatch.
- Regresiones agregadas a `tests/nexo/chronicle-runtime.test.mjs`: getter en `missionId`, getter en `owner.loadCurrent` y getter en `adapter.supports`; se exige cero ejecución de getters, cero llamadas al propietario cuando el adaptador es inválido y `dispatchAttempted: false`.
- Commits: runtime [`0d0675783763d573c4c24583ddd7b1ca68396342`](https://github.com/snowdenxrp/aldea-ia/commit/0d0675783763d573c4c24583ddd7b1ca68396342); regresiones [`3d277c1bfb1bc8b2a0d6ef094bde18daec2db088`](https://github.com/snowdenxrp/aldea-ia/commit/3d277c1bfb1bc8b2a0d6ef094bde18daec2db088).
- CI sobre el SHA exacto `3d277c1bfb1bc8b2a0d6ef094bde18daec2db088`: 6/6 workflows SUCCESS — [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882067636), [admisión y continuidad](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882067599), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882067646), [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882067775), [persistencia determinista / `npm test`](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882067714), [Chronicle native vertical](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882067746).
- Interpretación y límites: no se ejecutan getters ordinarios en las opciones/capacidades consumidas. No neutraliza todos los `Proxy traps`, no autentica capacidades inyectadas y no cambia el estado de autoridad ni habilita efectos protegidos.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: continuar con un defecto reproducible en una frontera aún no cubierta; no ampliar estos guards a una afirmación de confianza de los objetos, sus implementaciones o la autoridad constitucional.
- Read-back documental: el commit de STATUS [`42d0634eabedf970fb29591987507a343e751864`](https://github.com/snowdenxrp/aldea-ia/commit/42d0634eabedf970fb29591987507a343e751864) completó persistencia determinista en [run 39882140733 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882140733).

---

# CHECKPOINT NUEVO — 2026-10-22 — CONTINUITY SERVICE OPTIONS GUARD

- Hallazgo reproducible: la función pública `openNexoContinuityOwner({ ... } = {})` desestructuraba las opciones en la firma, antes de cualquier validación del store. Un getter ordinario en `filePath`, `legacyMemory` u otra opción podía ejecutarse antes de que las guardias de `createNexoContinuityStore` tuvieran oportunidad de rechazarla.
- Corrección runtime: la firma ahora recibe el contenedor sin destructuring. `readContinuityServiceOptions()` acepta solo objetos planos/prototipo nulo, extrae seis campos mediante descriptores propios de datos enumerables y conserva defaults previos. Un accessor de `filePath` devuelve `NEXO_CONTINUITY_STORE_PATH_REQUIRED`; otras opciones accessor o prototipos heredados devuelven `NEXO_STORE_OPTIONS_INVALID`.
- Regresión nueva: `tests/nexo/continuity-service-options-input-guard.test.mjs` verifica getter de ruta no ejecutado, getter de `legacyMemory` no ejecutado, opciones heredadas rechazadas sin crear archivos y ruta válida con memoria heredada preservada. Integrada en `npm test`.
- Commits: runtime [`647aff8d075928868368cbe9577744a0bcc42e3`](https://github.com/snowdenxrp/aldea-ia/commit/647aff8d075928868368cbe9577744a0bcc42e3); test [`ddf6e019dd99492b9622ffa719aaa91cdea27a4c`](https://github.com/snowdenxrp/aldea-ia/commit/ddf6e019dd99492b9622ffa719aaa91cdea27a4c); integración del test en `npm test` y SHA exacto de validación [`cb55c904e7edb272a12c3da34d9cd38ad11e507c`](https://github.com/snowdenxrp/aldea-ia/commit/cb55c904e7edb272a12c3da34d9cd38ad11e507c).
- CI sobre el SHA exacto `cb55c904e7edb272a12c3da34d9cd38ad11e507c`: 4/4 workflows SUCCESS — [persistencia determinista / `npm test`](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881837784), [Chronicle native vertical](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881838271), [admisión y continuidad tras reinicio](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881837944), [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881837946).
- Interpretación y límites: se elimina la lectura prematura de getters ordinarios de las opciones consumidas por este servicio. No neutraliza todos los `Proxy traps`, no autentica la memoria heredada, no establece autoridad legítima ni habilita efectos protegidos.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: seguir con otra frontera pública no cubierta solo cuando exista un defecto reproducible; no repetir los guards ya registrados de contratos, Chronicle, admisión de misión ni este servicio.
- Read-back documental: el commit de STATUS [`a132598a35ebf2b22289abd05a2d6e567cf71ed9`](https://github.com/snowdenxrp/aldea-ia/commit/a132598a35ebf2b22289abd05a2d6e567cf71ed9) completó persistencia determinista en [run 39881927971 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881927971).

---

# CHECKPOINT NUEVO — 2026-10-22 — MISSION ADMISSION OWNER RESULT GUARD

- Hallazgo reproducible: `recordNexoMissionSafely(options)` leía `owner.recordMission` y la respuesta del propietario mediante acceso ordinario. Un getter en la capacidad o en `persistenceStatus/status/code/storeRevision` podía ejecutarse antes de clasificar el resultado; además, una respuesta externa podía devolverse sin proyección.
- Corrección runtime: la capacidad `recordMission` se extrae como descriptor propio de datos desde un objeto plano/prototipo nulo y se invoca conservando `this`. La respuesta se valida y proyecta desde descriptores propios de datos; respuestas inválidas pasan a `unknown / NEXO_CHRONICLE_MISSION_ADMISSION_RESULT_INVALID`, sin redispatch. Se exponen solo estado, código y revisión permitidos; los errores solo aportan un código propio de datos, nunca texto de excepción.
- Regresiones en `tests/nexo/mission-admission-wrapper-input-guard.test.mjs`: getter del método del propietario no ejecutado; getter de `persistenceStatus` en respuesta aparentemente comprometida no ejecutado y clasificación final `UNKNOWN`; la ruta válida preexistente se conserva.
- Commits: runtime [`9b24b337157c90ad3e7ba293fe267b0861398d6d`](https://github.com/snowdenxrp/aldea-ia/commit/9b24b337157c90ad3e7ba293fe267b0861398d6d); regresiones [`3abe03d7c885dc11c1f9a4ec6c952422d5bd723e`](https://github.com/snowdenxrp/aldea-ia/commit/3abe03d7c885dc11c1f9a4ec6c952422d5bd723e).
- CI runtime SHA `9b24b337157c90ad3e7ba293fe267b0861398d6d`: aceptación integrada [SUCCESS, run 39881485790](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881485790) y persistencia determinista [SUCCESS, run 39881485780](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881485780).
- CI test SHA exacto `3abe03d7c885dc11c1f9a4ec6c952422d5bd723e`: 3/3 workflows SUCCESS — [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881501662), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881501663), [persistencia determinista / `npm test`](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881501668).
- Alcance: se evita la ejecución de getters ordinarios en los campos de respuesta consumidos y se cierra la devolución cruda de resultados del propietario. No neutraliza todos los `Proxy traps`, no demuestra confiabilidad del propietario ni autoridad legítima y no habilita dispatch.
- Read-back documental: el commit de STATUS [`76cff468afca977a2aa8b1a8264fbbc2182192f5`](https://github.com/snowdenxrp/aldea-ia/commit/76cff468afca977a2aa8b1a8264fbbc2182192f5) completó persistencia determinista en [run 39881593289 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881593289).
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: continuar con otra frontera pública solo si el defecto es reproducible; no repetir los guards de opciones, sanitización Chronicle ni admisión del propietario ya cubiertos.
- Read-back documental: el checkpoint de STATUS en [`ada0ea43f63db98f8c316c8d9315d378d3220915`](https://github.com/snowdenxrp/aldea-ia/commit/ada0ea43f63db98f8c316c8d9315d378d3220915) completó persistencia determinista en [run 39881693946 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881693946).

---

# CHECKPOINT NUEVO — 2026-10-22 — PUBLIC CHRONICLE RESULT SANITIZER

- Hallazgo reproducible: la función exportada `publicChronicleResult(result, missionId, stepId)` leía `status`, `code`, `dispatchAttempted`, campos triestado y subresultados de timeout mediante acceso ordinario. Un getter en un resultado suministrado por una frontera de aplicación podía ejecutarse durante la sanitización pública.
- Corrección runtime: `src/nexo/application/chronicle-append.mjs` ahora lee solo descriptores propios de datos enumerables de objetos planos/prototipo nulo. Los valores de timeout se vuelven a proyectar campo por campo; `lockRelease` se reduce a `{status, code}` solo si ambos son datos de cadena. Los campos accessor se omiten sin ejecutarlos.
- Regresiones agregadas a `tests/nexo/chronicle-runtime.test.mjs`: getter de `status`, getter de subresultado `prepared`, getters de `phase/writeStarted/lockRelease` y getter anidado de `lockRelease.code`. La prueba también confirma que la clasificación segura y los códigos de timeout ordinarios se conservan.
- Commits: runtime [`1faccdfe2d6c7e68ec7b71db30be68797bd918cf`](https://github.com/snowdenxrp/aldea-ia/commit/1faccdfe2d6c7e68ec7b71db30be68797bd918cf); regresiones e integración [`59b8a1c8a36becf9b39c6e7db2deff7c1cc103c9`](https://github.com/snowdenxrp/aldea-ia/commit/59b8a1c8a36becf9b39c6e7db2deff7c1cc103c9).
- CI verificado sobre el SHA exacto `59b8a1c8a36becf9b39c6e7db2deff7c1cc103c9`: 6/6 workflows `success`: [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881306953), [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881306915), [persistencia determinista / `npm test`](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881307004), [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881307037), [admisión y continuidad](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881306979), [Chronicle native vertical](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881306970). El job de admisión/continuidad ejecutó `tests/nexo/chronicle-runtime.test.mjs`; el workflow de persistencia ejecutó `npm test`.
- Interpretación: la sanitización ya no ejecuta getters ordinarios en los campos que consume. Esto no neutraliza todos los traps de `Proxy`, no establece confiabilidad de los objetos de origen, no demuestra autoridad legítima y no autoriza dispatch ni efectos protegidos.
- Read-back documental: el commit de STATUS [`1a5233ea3fd4ddbd16132a4071a7d65310362cdc`](https://github.com/snowdenxrp/aldea-ia/commit/1a5233ea3fd4ddbd16132a4071a7d65310362cdc) también completó persistencia determinista en [run 39881370927 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881370927).
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: continuar solo con otra frontera pública reproducible y concreta; no volver a auditar la misma sanitización ni extender el cambio a campos que el contrato no consume.

---

# CHECKPOINT NUEVO — 2026-10-22 — MISSION DRAFT PREVIEW INPUT GUARD

- Hallazgo concreto: `previewNexoMissionDraft(continuityPath, missionDraft)` leía `missionDraft.missionId` antes de validar el draft completo. Un getter podía ejecutarse incluso antes de cargar el store; la operación canónica validaba más tarde, demasiado tarde para esta lectura.
- Corrección runtime: se ejecuta `assertNexoMissionAdmission(missionDraft)` antes de leer `missionId` y antes de abrir el store. La guardia existente valida descriptores propios de datos, límites estructurales y forma JSON-like.
- Regresión nueva: `tests/nexo/mission-draft-preview-input-guard.test.mjs` instala un getter centinela y verifica bloqueo, `authorization: NOT_EVALUATED`, `dispatchAttempted: false`, `persisted: false` y cero ejecución del getter. Integrada en `npm test`.
- Commits: runtime `e34e3f1f8cda735c7926cf5dcf593991c6940492`; test `e60f06d7217f8c7eb5a90a62e43f07a03b6fa263`; integración `ed9a4885900d0f04487fb3d7554d8c56ed556f91`.
- CI verificado el 2026-10-22: SHA del checkpoint `0902d4748e5378c02367f5cddc40281cc7b1ce08`, persistencia determinista [SUCCESS, run 39864429149](https://github.com/snowdenxrp/aldea-ia/actions/runs/39864429149). SHA integrado previo `ed9a4885900d0f04487fb3d7554d8c56ed556f91`: admisión/continuidad [SUCCESS, run 39864412972](https://github.com/snowdenxrp/aldea-ia/actions/runs/39864412972), Chronicle nativo [SUCCESS, run 39864412981](https://github.com/snowdenxrp/aldea-ia/actions/runs/39864412981), aceptación integrada [SUCCESS, run 39864412923](https://github.com/snowdenxrp/aldea-ia/actions/runs/39864412923). Persistencia en `ed9a4885` fue cancelada por commit posterior y no se cuenta como resultado.
- Límite: los Proxy traps siguen fuera de la garantía de esta guardia; validar la forma del draft no demuestra que intención y draft estén alineados, no persiste la misión y no evalúa autoridad.
- Estado constitucional: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — CHRONICLE PUBLIC SESSION OPTIONS GUARD

- Hallazgo concreto: `runNexoChronicleAppend({ ... } = {})` leía sus ocho opciones por destructuring antes de validar. Un getter en cualquier campo podía ejecutarse antes del primer control de entrada y antes de que la función devolviera un resultado seguro.
- Corrección runtime: el punto de entrada ahora extrae opciones mediante descriptores propios de datos enumerables en objetos planos/prototipo nulo; aplica defaults solo después de la lectura segura y devuelve `blocked / NEXO_CHRONICLE_SESSION_INPUT_INVALID` si la envoltura es inválida.
- Regresión nueva: `tests/nexo/chronicle-session-input-guard.test.mjs` proporciona un getter centinela que lanzaría si se ejecutara; exige bloqueo, `authorization: NOT_EVALUATED`, `dispatchAttempted: false` y cero llamadas al getter. Integrada en `npm test`.
- Commits: runtime `214a96c0e866b7039e89f18ad2741f272b46ed68`; test `65e3f74181df88a158460d05197e5061beefb568`; integración `356990bcea66f5156e5094b203bb5f6a3babd211`.
- CI de la corrección anterior (Chronicle effect) en SHA `f53ac99015d6eef9faf99222de3c4a2655e8d6b8`: [bounded mission admission/restart continuity](https://github.com/snowdenxrp/aldea-ia/actions/runs/39864266094) y [Chronicle native vertical](https://github.com/snowdenxrp/aldea-ia/actions/runs/39864266027) terminaron `success`; la persistencia determinista estaba en curso cuando se consultó. Para esta nueva integración, comprobar los workflows del SHA exacto antes de declarar validación.
- Límites: los guards no neutralizan todos los Proxy traps ni establecen confianza del store. No prueban interpretación de intención, autoridad legítima, ni autorización para ejecutar efectos protegidos.
- Estado constitucional: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — CHRONICLE EFFECT INPUT GUARD

- Hallazgo concreto: `createNexoChronicleEffectContracts({ store })` y el handler de Chronicle leían opciones/operación por destructuring. Un getter en `store`, `missionId` o `target.content` podía ejecutarse antes de validación y, en el handler, antes de decidir si se llamaba a `store.append`.
- Corrección runtime: extracción de campos de datos propios enumerables desde objetos planos/prototipo nulo; el handler rechaza opciones inválidas sin ejecutar getters y extrae `target.content` como descriptor de datos. La fábrica también exige métodos `append` y `loadCurrent` como propiedades propias de datos, evitando evaluar accesores del store.
- Regresión nueva: `tests/nexo/chronicle-effect-input-guard.test.mjs` verifica getter del constructor, getter de `missionId`, getter de `target.content` y que no se llame `append` en los casos inválidos. Integrada en `npm test`.
- Commits: runtime `f53ac99015d6eef9faf99222de3c4a2655e8d6b8`; test `de23714fb27d66ab492f04095ec37298e3f6a3e6`; integración `fa5497c78e8347b5959f5e056282908c2574d4ee`.
- CI: pendiente para el SHA integrado; no declarar PASS hasta leer conclusiones de workflows asociados al SHA exacto.
- Límite: no neutraliza todos los Proxy traps; no demuestra que el store inyectado sea confiable; no autoriza el efecto Chronicle ni cambia la frontera constitucional.
- Estado constitucional: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — CONDITIONAL COMMIT ADAPTER OPTIONS GUARD

- Hallazgo concreto: `createPersistStateConditionalCommit({ ... } = {})` leía `persistState`, `statePath` y `clock` mediante destructuring de opciones antes de validar. Un getter ordinario podía ejecutarse al construir el adaptador.
- Corrección runtime: el constructor ahora extrae los tres campos con descriptores propios de datos enumerables, restringe el contenedor a objeto plano o prototipo nulo, y valida explícitamente `persistState`, ruta y `clock`. Las opciones inválidas se rechazan antes de crear el adaptador.
- Regresión añadida al test existente `tests/nexo/conditional-commit-persist-state.test.mjs`: getter centinela en `persistState` debe ser rechazado sin ejecución. El test ya forma parte de `npm test`.
- Commits: runtime `58ea41eef5f57cfc5626e00adfd2405dc552424f`; regresión `a782be8a449ee567263d701b7d42fb4ef6914708`.
- CI sobre SHA de integración de test `a782be8a449ee567263d701b7d42fb4ef6914708`: STEP 3A/3B/3C [success](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863827928), STEP 4 [success](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863827907), STEP 5 [success](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863827885); la persistencia determinista [sigue en ejecución](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863827923). El workflow de persistencia para el checkpoint documental posterior `b72682ea1e3ee4e13f6fac1248f02186139f6ff2` está en cola: [run](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863842817). No declarar validación completa hasta cerrar estos dos runs.
- Límite: el cambio protege la extracción de opciones del constructor; no demuestra que el `persistState` suministrado sea confiable ni cambia la evaluación de autoridad o el estado de los efectos protegidos.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## Incidente y corrección — guard de observación de reparación — 2026-10-22

- La primera ejecución del workflow `Nexo M0 — repair settlement crash cuts` sobre el commit runtime `ddecd9b10eac1d01f275f3c271ee90b30735373c` falló antes de ejecutar las pruebas: una edición generó secuencias literales `\\n` en dos declaraciones y Node reportó `SyntaxError`. No fue un fallo semántico de la regresión; tampoco cuenta como PASS.
- Corrección de sintaxis publicada en `e662afe24269e6f832a178aedfb9f413dbb2f042`. En ese SHA exacto concluyeron `success` tanto [repair settlement crash cuts](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863728233) como [deterministic persistence tests](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863728328). La regresión nueva estaba integrada en el `package.json` de ese SHA.
- El fallo inicial se conserva en el historial; el runtime corregido queda validado por esos dos workflows, no por todos los workflows del repositorio. La ejecución de persistencia en el SHA documental posterior se encuentra en cola al momento del último chequeo.

---

# CHECKPOINT NUEVO — 2026-10-22 — PERSISTED REPAIR OBSERVATION INPUT GUARD

- Hallazgo concreto: las funciones exportadas `observePersistedRepairInvariant(options)` y `comparePersistedRepairRevision(options)` recibían opciones por destructuring. Un getter ordinario en `snapshot` o `expectedStateRevision` podía ejecutarse antes de validar el contexto.
- Corrección runtime: `src/nexo/adapters/persisted-repair-observation.mjs` ahora extrae `snapshot/action/target` y `expectedStateRevision/currentSnapshot` mediante descriptores propios de datos enumerables, en objetos planos o de prototipo nulo. Opciones inválidas producen `UNKNOWN` sin evaluar getters.
- Regresión nueva: `tests/nexo/persisted-repair-observation-input-guard.test.mjs` comprueba ambos getters centinela, el comportamiento normal de observación de agente y la comparación de revisiones. Integrada al final de `npm test` en `package.json`.
- Commits: runtime `ddecd9b10eac1d01f275f3c271ee90b30735373c`; test `74b4a3708088d4033fa9289ffc04d5f35a5ea7fd`; integración `2541df081dc34410b3c0c7565c1ae559ad9de4c4`.
- CI: los workflows para el SHA integrado están pendientes de consulta/resultado; no declarar PASS hasta comprobar conclusiones del SHA exacto.
- Límite: esto protege la extracción de opciones ordinarias, no valida exhaustivamente snapshots con getters anidados, no neutraliza todos los Proxy traps, no establece autoridad ni habilita reintentos o efectos protegidos.
- Estado constitucional no cambia: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: comprobar CI de esta integración y continuar solo con defectos reproducibles en las fronteras públicas restantes.

---

# CHECKPOINT NUEVO — 2026-10-22 — CHRONICLE OBSERVATION INPUT GUARD
- Hallazgo: `observeChronicleOperation()` recibía opciones por destructuring, que podía ejecutar getters de `store`, identidad de operación o `target` antes de la validación. También leía `store.loadCurrent` y `target.content` por acceso de propiedad.
- Corrección: `src/nexo/adapters/chronicle-observation.mjs` ahora inspecciona descriptores propios de las opciones y del campo `content`, obtiene `loadCurrent` como método propio de datos y valida la forma básica del resultado leído antes de clasificar la observación. Los casos inválidos retornan `UNKNOWN` y no llaman al store.
- Regresión: `tests/nexo/chronicle-observation-input-guard.test.mjs` comprueba que getters de opciones y de `target.content` no se ejecutan, y que una observación válida de ausencia conserva la semántica `not_applied` / causalidad no establecida. Integrada en `npm test`.
- Commits: runtime `5d9c67e49e08286b5400a9cfe3de82ab812682d2`; test `15946a494167df90ce5785917e25dc8478dd4e3e`; integración `e137229aad19ca01a245d2a5067dabeef41d24d4`.
- CI para el cambio actual: workflows sobre el commit de runtime y sobre la integración de test están en curso/pendientes; no declarar PASS hasta leer conclusiones finales. [Persistencia determinista en el SHA de integración](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863421297).
- CI previo del guard de opciones de admisión: los cuatro workflows para `285464c8c04d027a19268f442f3942bde9d99450` concluyeron `success`; queda documentado en el checkpoint anterior.
- Límite: la validación de descriptores ordinarios no neutraliza todos los traps de `Proxy`, ni prueba que el store sea autoridad confiable. La observación sigue sin demostrar atribución causal ni autorizar reintentos o efectos.
- Estado constitucional no cambia: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: comprobar CI para `e137229aad19ca01a245d2a5067dabeef41d24d4`; después continuar la auditoría de adaptadores por defectos reproducibles, sin ampliar la superficie de cambios por prevención especulativa.

---

## CI FINAL — ADMISIÓN DE OPCIONES — 2026-10-22

Los cuatro workflows asociados al SHA exacto `285464c8c04d027a19268f442f3942bde9d99450` terminaron en `success`:
- [Bounded mission admission and restart continuity](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863052143)
- [Chronicle native vertical](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863052297)
- [Deterministic persistence tests](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863052261)
- [Integrated acceptance regression](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863052375)

Este resultado verifica esos workflows para ese SHA. El checkpoint documental se agregó después, en `6c9603c35ab88372c14fc3c80bc1734e0f2daa06`; no debe confundirse con el SHA de runtime/test validado.

---

# CHECKPOINT NUEVO — 2026-10-22 — OPCIONES DEL CONTRATO DE ADMISIÓN SIN LECTURA PREMATURA

- Hallazgo concreto: la función exportada `assertNexoMissionAdmission(input, { requestIntent = false } = {})` leía `requestIntent` mediante destructuring antes de validar el registro de opciones. Un getter ordinario en ese campo podía ejecutarse al entrar al contrato.
- Corrección runtime: `src/nexo/core/mission-admission-contract.mjs` ahora recibe `options` sin destructuring y extrae `requestIntent` mediante descriptor propio; rechaza accessors, campos no enumerables, valores no booleanos y prototipos no permitidos con `NEXO_MISSION_CONTEXT_INVALID`. Las opciones omitidas y los registros válidos mantienen el comportamiento previsto.
- Regresión nueva: `tests/nexo/mission-admission-options-input-guard.test.mjs`; integrada en `npm test`.
- Commits: runtime `ca209fd3857acdc14c7fbb427240165048760a43`; test `ec0109e6e2abef21b92adac31642729de15e7edf`; integración del test en `package.json` y SHA combinado de CI `285464c8c04d027a19268f442f3942bde9d99450`.
- CI sobre SHA exacto `285464c8c04d027a19268f442f3942bde9d99450`: 4 workflows disparados y observados inicialmente en curso/pendientes — [admisión y continuidad tras reinicio](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863052143), [Chronicle](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863052297), [persistencia determinista](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863052261), [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863052375). Aún no se declara PASS: falta comprobar las conclusiones finales.
- Alcance: cierra el acceso prematuro a getter ordinario en las opciones de este contrato. No neutraliza Proxy traps hostiles, no autentica evidencia, no resuelve autoridad legítima y no habilita efectos protegidos.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: verificar conclusiones de esos cuatro workflows sobre el SHA exacto. Después continuar auditoría de frontera pública solo con defectos reproducibles; no repetir la auditoría ya cerrada de opciones de owner/store/registro.

---

# CHECKPOINT NUEVO — 2026-10-22 — CONSTRUCTORES DE STORES SIN LECTURA PREMATURA DE OPCIONES

- Hallazgo: `createNexoContinuityStore()` y `createNexoChronicleStore()` usaban destructuring de opciones en la firma. Getters en `filePath`, `fsModule`, `lockDeadline` o `lockWaitMs` podían ejecutarse antes de validar la configuración.
- Corrección: ambos constructores inspeccionan prototipo y descriptores propios de los cuatro campos consumidos; rechazan accessors y campos no enumerables, y aplican defaults tras extracción segura. La validación de ruta y presupuesto de lock sigue vigente.
- Regresiones: getter en `filePath` para cada store; se exige que el getter no se ejecute y que se produzca el código de configuración inválida esperado.
- Commits runtime/test: [continuity runtime](https://github.com/snowdenxrp/aldea-ia/commit/27be3d92cee91d7b9135a80ebe1fba6e4b61b765), [Chronicle runtime](https://github.com/snowdenxrp/aldea-ia/commit/b9c247a84178d7b288761c526c0d12d70d266902), [continuity regression](https://github.com/snowdenxrp/aldea-ia/commit/823f1f91c1117cc9a2e15cc6a69a9570c3e0f089), [Chronicle regression / SHA combinado](https://github.com/snowdenxrp/aldea-ia/commit/b5a67903510b4319624d33ebfa723c938a3c59d3).
- CI exacto SHA `b5a67903510b4319624d33ebfa723c938a3c59d3`: 6/6 workflows disparados SUCCESS — [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39862188829), [admisión/restart](https://github.com/snowdenxrp/aldea-ia/actions/runs/39862188828), [Chronicle](https://github.com/snowdenxrp/aldea-ia/actions/runs/39862188968), [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39862189087), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39862188812), [persistencia](https://github.com/snowdenxrp/aldea-ia/actions/runs/39862189002). No se afirma que todos los workflows del repo corrieran.
- Informe: [NCS_M0_STORE_CONSTRUCTOR_OPTIONS_INPUT_GUARD_2026-10-22.md](https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_STORE_CONSTRUCTOR_OPTIONS_INPUT_GUARD_2026-10-22.md).
- Alcance: endurece extracción de configuración. No crea sandbox de filesystem, no neutraliza todos los Proxy traps ni procesos locales hostiles, no cambia la autoridad ni habilita efectos.
- Estado canónico sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — OPCIONES DE LLAMADA DEL OWNER VALIDAS ANTES DE DESTRUCTURING

- Hallazgo reproducible: los métodos públicos `recordMission`, `recordOutcome`, `recordPrepared`, `recordExecutionLineage` y `reconcilePrepared` recibían opciones con destructuring de parámetros. Un getter en las opciones se evaluaba antes de entrar al cuerpo y antes de cualquier guard.
- Corrección: helper compartido `readOwnerInputFields()` inspecciona descriptores propios de los campos consumidos y solo extrae propiedades de datos enumerables de objetos planos o de prototipo nulo. Accessors, campos no enumerables, prototipos no permitidos y fallos de reflexión se rechazan antes de entrar en la lógica de store.
- Regresión: cinco métodos públicos se prueban con getter centinela en `expectedRevision`; ningún getter se ejecuta y cada método devuelve `failed`.
- Commits runtime/test: [1c553ac541d3c98f8c36c17047e9a5e750c0ef31](https://github.com/snowdenxrp/aldea-ia/commit/1c553ac541d3c98f8c36c17047e9a5e750c0ef31), [57a7dc4093b371ef69ff7f0dfb2c8e9929ffc09e](https://github.com/snowdenxrp/aldea-ia/commit/57a7dc4093b371ef69ff7f0dfb2c8e9929ffc09e).
- CI exacto SHA `57a7dc4093b371ef69ff7f0dfb2c8e9929ffc09e`: 5/5 workflows disparados SUCCESS — [admisión/restart](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861949525), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861949462), [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861949470), [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861949564), [persistencia](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861949623). No se afirma que todos los workflows del repo corrieran.
- Informe: [NCS_M0_OWNER_CALL_OPTIONS_INPUT_GUARD_2026-10-22.md](https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_OWNER_CALL_OPTIONS_INPUT_GUARD_2026-10-22.md).
- Alcance: validación de opciones de llamada in-process; no neutraliza todos los Proxy traps, no autentica evidencia/verificadores, no establece autoridad legítima ni habilita efectos.
- Estado canónico sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — OPCIONES DEL CONSTRUCTOR SIN ACCESO A GETTERS

- Revisión del hallazgo de registro: además del getter dentro de `effectVerifiers`, el destructuring de parámetros de `createNexoContinuityOwner()` podía evaluar un getter en el objeto de opciones exterior antes de ejecutar las validaciones.
- Corrección: el constructor recibe ahora `options`, inspecciona prototipo y descriptores propios y solo lee los valores de propiedades de datos válidas. La validación del registro anidado sigue siendo independiente.
- Regresiones: getter en `effectVerifiers` del registro y getter en `effectVerifiers` del objeto de opciones; ambos deben rechazarse sin invocación.
- Commits runtime/test: [eb0249e332d450e7b533ebd7309f721f19f43230](https://github.com/snowdenxrp/aldea-ia/commit/eb0249e332d450e7b533ebd7309f721f19f43230), [c192a9b21cef925ac303644a8f3e6a6d8489dcd7](https://github.com/snowdenxrp/aldea-ia/commit/c192a9b21cef925ac303644a8f3e6a6d8489dcd7).
- CI exacto SHA `c192a9b21cef925ac303644a8f3e6a6d8489dcd7`: 5/5 workflows disparados SUCCESS — [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861291162), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861291263), [admisión/restart](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861291086), [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861291219) y [persistencia](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861291274). Esto cubre los flujos disparados en este SHA, no todos los workflows del repo.
- Informe: [NCS_M0_OWNER_OPTIONS_INPUT_GUARD_2026-10-22.md](https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_OWNER_OPTIONS_INPUT_GUARD_2026-10-22.md).
- Alcance: rechaza getters ordinarios en opciones y registro. No neutraliza todos los Proxy traps, no autentica fuente/verificador/evidencia y no establece raíz legítima ni habilita efectos.
- Estado canónico sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# Current checkpoint — 2026-10-22 — verifier registry input guard

- Registry runtime/test: `d65245bdbcc20cdee7ebf315d6a65f162bcb894d` / `796219c48fda52dd51e9eec4fa696cb48ec88096`. Outer constructor-options guard/test: `eb0249e332d450e7b533ebd7309f721f19f43230` / `c192a9b21cef925ac303644a8f3e6a6d8489dcd7`. Store-adapter method guard/test: `ccc10ead2f881396bf5af70c24c54a523e10201e` / `7f5bd699b50768d5e890a66a2c2cc9785c46ee1f`.
- Finding: owner construction and injected store validation had read-before-validation paths through accessors. The owner now inspects verifier-registry, outer options, and store-method descriptors before reading values; the store's validated methods are captured so later calls do not re-read mutable properties. Accessor regressions prove getters remain unexecuted.
- Regression proves the getter is not invoked and the registry is rejected with `NEXO_EFFECT_VERIFIER_REGISTRY_INVALID`.
- CI: 7/7 listed workflows succeeded on registry runtime SHA `d65245b...`; 5/5 workflows succeeded on registry test SHA `796219c...`; 5/5 workflows succeeded on latest combined constructor regression SHA `c192a9b...`. Exact current evidence is in `NEXO_NCS/BUILD/NCS_M0_VERIFIER_REGISTRY_INPUT_GUARD_2026-10-22.md`.
- Scope: constructor/configuration boundary only; not authorization, legitimate-owner proof, hostile-Proxy isolation, or effect enablement.
- Canonical gate unchanged: M0 incomplete; authorization `NOT_EVALUATED`; root proof `PENDING/UNKNOWN`; protected effects `STOP`.
- Next: inspect only concrete public-boundary read-before-validation/resource issues, with regression and exact-SHA CI evidence. No arbitrary quotas or invented mechanisms.

---

# CHECKPOINT NUEVO — 2026-10-22 — GUARD DE ENTRADA DEL REGISTRO DE VERIFICADORES

- Hallazgo: `createNexoContinuityOwner()` construía el registro con `Object.entries(effectVerifiers)`, que lee valores de propiedades y puede ejecutar un getter configurado por quien llama al constructor.
- Corrección: el constructor ahora inspecciona claves propias y descriptores, rechaza accessors, símbolos, prototipos no permitidos, entradas no enumerables, nombres vacíos y valores que no sean funciones. El registro interno sigue copiado a un objeto de prototipo nulo y congelado.
- Regresión: `tests/nexo/continuity-contract.test.mjs` usa un getter centinela; la construcción debe rechazar el registro sin ejecutar el getter.
- Commits runtime/test: [d65245bdbcc20cdee7ebf315d6a65f162bcb894d](https://github.com/snowdenxrp/aldea-ia/commit/d65245bdbcc20cdee7ebf315d6a65f162bcb894d), [796219c48fda52dd51e9eec4fa696cb48ec88096](https://github.com/snowdenxrp/aldea-ia/commit/796219c48fda52dd51e9eec4fa696cb48ec88096).
- CI en SHA exacto `796219c48fda52dd51e9eec4fa696cb48ec88096`: 5/5 workflows disparados SUCCESS — [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861074402), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861074339), [admisión/restart](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861074353), [persistencia](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861074344), [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861074399). No se afirma que todos los workflows del repo hayan corrido.
- Informe: [NCS_M0_VERIFIER_REGISTRY_INPUT_GUARD_2026-10-22.md](https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_VERIFIER_REGISTRY_INPUT_GUARD_2026-10-22.md).
- Alcance: evita la evaluación accidental de getters ordinarios en el registro. No neutraliza todos los Proxy traps, no autentica verificadores ni evidencia, no establece autoridad legítima y no habilita efectos protegidos.
- Estado canónico sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — VALIDACIÓN DE OBSERVACIONES DEL VERIFICADOR

- Continuación tras recuperar la conexión: la revisión detectó que `reconcilePrepared()` inspeccionaba directamente el objeto devuelto por el verificador de reconciliación. Un getter en `observation.status` podía ejecutarse antes del rechazo estructural.
- Corrección: reutiliza `validateCallerRecord()` antes de leer cualquier campo de la observación. Entrada inválida devuelve `NEXO_EFFECT_RECONCILIATION_EVIDENCE_INVALID`, mantiene el PREPARED sin liquidar y no avanza la revisión canónica.
- Regresión: observación de verifier con getter en `status`; exige cero ejecución del getter, resultado bloqueado, `journalSettled:false` y revisión intacta.
- Commits: runtime `6937d230b7fff32e04416a47c6a612180ef7c1c7`; primer test `988a3facfab2b6291f9f8d636d32fac7b9c372e0` falló porque el fixture utilizaba la operación equivocada y nunca alcanzaba el verificador; se inspeccionó el log, se corrigió el enlace de operación en `e48e2f9b5f63b63176c7e198bea0a4753e85893d`.
- CI en SHA exacto `e48e2f9b5f63b63176c7e198bea0a4753e85893d`: 5/5 workflows disparados SUCCESS — [persistencia](https://github.com/snowdenxrp/aldea-ia/actions/runs/39860091120), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39860091141), [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39860091130), [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39860091149), [admisión/continuidad](https://github.com/snowdenxrp/aldea-ia/actions/runs/39860091015). No se afirma que todos los workflows del repo corrieran en este SHA.
- Informe: [NCS_M0_VERIFIER_OBSERVATION_INPUT_GUARD_2026-10-22.md](https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_VERIFIER_OBSERVATION_INPUT_GUARD_2026-10-22.md).
- Alcance: guard de datos para salida del verifier in-process. No autentica fuente/evidencia, no neutraliza todo código hostil/Proxy en el mismo proceso, no habilita dispatch ni prueba raíz legítima.
- Estado canónico sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — GUARDAS DE ENTRADA OWNER Y OPERACIONES DE CONTINUIDAD

- El primer cambio del owner detectó una regresión de contrato en CI: los rechazos de misión perdían storeRevision. Se corrigió leyendo la revisión actual solo en la ruta de rechazo y sin tocar el estado canónico.
- La auditoría posterior extendió la misma frontera a las funciones exportadas recordNexoExecutionInSnapshot() y recordNexoOutcomeInSnapshot(): el destructuring de parámetros y structuredClone() podían ejecutar getters caller-supplied antes de rechazar los records. Ahora se hace preflight iterativo del record completo y comprobación de persistibilidad antes de leer campos o clonar.
- Regresiones: getter en missionId de recordMission; getter en result de recordNexoExecutionInSnapshot; getter en evidence de recordNexoOutcomeInSnapshot. Se exige que no se ejecuten y que no cambie la continuidad canónica.
- Commits: owner guard [5c2bcbe781b2dcd6dd8574a6fb4ea6df10c02037](https://github.com/snowdenxrp/aldea-ia/commit/5c2bcbe781b2dcd6dd8574a6fb4ea6df10c02037); preservación de revisión [e11327c73a83ffa1ae5af4dafcc9cf46da648440](https://github.com/snowdenxrp/aldea-ia/commit/e11327c73a83ffa1ae5af4dafcc9cf46da648440); tests de operaciones [89ba6387068b2c303680b2774b752dca213b77e7](https://github.com/snowdenxrp/aldea-ia/commit/89ba6387068b2c303680b2774b752dca213b77e7); fix de operaciones [b13e68d06f84f1c6e7412a4ca28fa28f75b45cb6](https://github.com/snowdenxrp/aldea-ia/commit/b13e68d06f84f1c6e7412a4ca28fa28f75b45cb6).
- CI exacto del HEAD de código b13e68d06f84f1c6e7412a4ca28fa28f75b45cb6: 7 workflows SUCCESS — [persistencia](https://github.com/snowdenxrp/aldea-ia/actions/runs/39858781227), [admisión/restart](https://github.com/snowdenxrp/aldea-ia/actions/runs/39858781258), [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39858781259), [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39858781165), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39858781247), [proyección de estado de misión](https://github.com/snowdenxrp/aldea-ia/actions/runs/39858781235), [crash cuts de settlement](https://github.com/snowdenxrp/aldea-ia/actions/runs/39858781246). El commit posterior solo documental no se cuenta como un nuevo SHA de código validado.
- Informe: [NCS_M0_OWNER_INPUT_VALIDATION_BEFORE_FIELD_ACCESS_2026-10-22.md](https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_OWNER_INPUT_VALIDATION_BEFORE_FIELD_ACCESS_2026-10-22.md).
- Alcance: hardening de contratos de entrada in-process. No convierte Proxy traps en inocuos, no crea cuota global de heap, no autentica evidencia ni autoriza efectos protegidos.
- Estado canónico sin cambio: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.

---

# CHECKPOINT NUEVO — 2026-10-22 — VALIDACIÓN DE INPUT DEL OWNER ANTES DE LEER CAMPOS

- Hallazgo reproducible de contrato: `createNexoContinuityOwner().recordMission()` inspeccionaba `mission.missionId/steps` antes de ejecutar la admisión compartida. Un getter caller-supplied podía ejecutarse antes de que el guard de misión lo rechazara. Patrones equivalentes de orden existían en las entradas de `recordOutcome`, `recordPrepared`, `recordExecutionLineage` y `reconcilePrepared`.
- Regresión añadida en `tests/nexo/continuity-contract.test.mjs`: misión con getter en `missionId`; se exige que el getter no se ejecute y que la revisión canónica no cambie.
- Corrección en `src/nexo/core/continuity-owner.mjs`: `recordMission` llama primero a `assertNexoMissionAdmission`; las demás entradas de records usan preflight iterativo de continuidad seguido de `assertContractInput` antes de leer campos.
- Commits: regresión [`d05519c5ddea931d83dc691064efb012c85ff848`](https://github.com/snowdenxrp/aldea-ia/commit/d05519c5ddea931d83dc691064efb012c85ff848); fix [`5c2bcbe781b2dcd6dd8574a6fb4ea6df10c02037`](https://github.com/snowdenxrp/aldea-ia/commit/5c2bcbe781b2dcd6dd8574a6fb4ea6df10c02037); informe [`137f60e93e47d72de53dcd2c898074bb69b0f7f7`](https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_OWNER_INPUT_VALIDATION_BEFORE_FIELD_ACCESS_2026-10-22.md).
- CI: ocho workflows estaban en cola al registrar el fix. No se declara PASS hasta verificar resultados para el SHA exacto de la rama tras el commit documental.
- Alcance: endurecimiento de entrada in-process; no protege contra código hostil ya ejecutándose en el proceso ni contra todos los traps de Proxy. No es autoridad, autenticación de evidencia ni habilitación de efectos.
- Estado canónico sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — LÍMITE DE LECTURA PARA LOCK OWNER

- Hallazgo de inventario: los stores de continuidad y Chronicle limitaban los documentos canónicos a 16 MiB/32 MiB, pero sus archivos auxiliares `*.lock/owner.json` se leían mediante `readFile()` sin límite explícito. Esos metadatos participan en decisiones de propiedad del lock; una entrada local corrupta o excesiva podía consumir memoria fuera del presupuesto de documento.
- Cambio: `NEXO_RESOURCE_LIMITS.lockOwnerBytes = 4096`. Ambos stores leen owner records con `readUtf8FileBounded`; si superan el límite o no pueden validarse, la adquisición queda `LOCK_STATE_UNKNOWN` y no se elimina el lock ni se inicia la escritura. Esto no reclama resistencia frente a procesos hostiles que controlen el directorio; la configuración de ruta local confiable sigue siendo un requisito documentado.
- Regresiones: `tests/nexo/continuity-store.test.mjs` y `tests/nexo/chronicle-store.test.mjs` ahora comprueban que un owner record de 4097 bytes bloquea de forma fail-closed, preserva el lock y no crea el documento canónico. Las simulaciones de pérdida de propiedad del lock se adaptaron para interceptar `open/read`, conservando la cobertura después de pasar a lecturas acotadas.
- Código y pruebas en HEAD [`1d822786d972616ffbb03e25abd43084076f10e4`](https://github.com/snowdenxrp/aldea-ia/commit/1d822786d972616ffbb03e25abd43084076f10e4).
- CI SUCCESS en ese SHA:
  - STEP 4 semantic validation: https://github.com/snowdenxrp/aldea-ia/actions/runs/39853027492
  - STEP 5 outcome classification: https://github.com/snowdenxrp/aldea-ia/actions/runs/39853027483
  - bounded mission admission/restart continuity: https://github.com/snowdenxrp/aldea-ia/actions/runs/39853027449
  - Chronicle native vertical: https://github.com/snowdenxrp/aldea-ia/actions/runs/39853027473
  - integrated acceptance regression: https://github.com/snowdenxrp/aldea-ia/actions/runs/39853027551
  - deterministic persistence suite: https://github.com/snowdenxrp/aldea-ia/actions/runs/39853027546
- Scope: límite auxiliar de lectura y tests. No se añadieron locks nuevos, colas, retries de negocio ni cuotas de memoria global; no se cambió el runtime de efectos.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — PREFLIGHT COMPARTIDO Y OPTION A ALINEADA CON SUS PRUEBAS

- Se extrajo el preflight iterativo común a `src/nexo/core/continuity-data-guard.mjs`. Lo usa `continuity-snapshot.mjs` antes de validación recursiva de snapshots y `continuity-contract.mjs` antes de validar memoria legacy. Así la ruta de proyección legacy ya no depende de entrar por un snapshot para tener límite de profundidad.
- Límite global del grafo de continuidad: profundidad 35. Se eligió 35 para conservar el presupuesto existente de profundidad 32 por misión después de los contenedores de snapshot/memoria (snapshot + colección + misión; legacy root + nexo + colección + misión). Esto limita profundidad antes de recursión; no es una cuota de heap ni una medición de producción.
- Regresiones en `tests/nexo/continuity-contract.test.mjs`: snapshot profundo en `attempts`, memoria legacy profunda y `projectNexoContinuitySnapshot()` deben fallar con códigos de límite explícitos antes de la validación/clonación recursiva.
- Option A reconciliada en la prueba CLI, sin tocar runtime: commit [`3850889d7f127c7415d429bc3512d78171573291`](https://github.com/snowdenxrp/aldea-ia/commit/3850889d7f127c7415d429bc3512d78171573291). `tests/nexo/assistants-runtime-cli.test.mjs` ahora exige que la ruta opt-in permanezca bloqueada con `NEXO_M0_OPTION_A_EFFECT_EXCLUDED`, `persisted:false`, `dispatchAttempted:false`, sin crear obligaciones en `effectJournal` ni reescribir el entorno. La misión puede quedar registrada; el efecto protegido sigue excluido.
- CI para el SHA `3e98103aa6ea65a4de4d74b68300ee89a1321e36`:
  - deterministic persistence tests — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39852246643
  - integrated acceptance regression — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39852246786
  - STEP 4 semantic validation — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39852246618
  - STEP 5 outcome classification — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39852246778
  - bounded mission admission and restart continuity — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39852030397 (SHA anterior `d63cf5b`; no atribuir ese run al SHA `3e98103`)
  - repair settlement crash cuts — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39852246635
- El workflow de crash cuts pasa ahora porque la prueba representa Option A con exactitud; esto NO autoriza ejecución de efectos y NO convierte M0 en completo.
- No se habilitó dispatch ni se modificó `scripts/nexo-runtime-session.mjs`. No se cambió el estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — PREFLIGHT ITERATIVO DE PROFUNDIDAD EN SNAPSHOTS

- Hallazgo: `assertNexoContinuitySnapshot()` invocaba el guard recursivo genérico (`assertContractInput`) antes de que la admisión iterativa por misión pudiera limitar profundidad. En snapshots persistidos, un objeto profundamente anidado en colecciones como `attempts` podía agotar la pila durante validación antes de que se aplicaran los límites del documento.
- Corrección: commit [`2b617e2843a7de0c4b9d900ea4f13dbee0e4f191`](https://github.com/snowdenxrp/aldea-ia/commit/2b617e2843a7de0c4b9d900ea4f13dbee0e4f191), `src/nexo/core/continuity-snapshot.mjs`, añade un preflight iterativo antes del guard recursivo. Profundidad máxima del snapshot: 32; los ciclos, propiedades no-dato, claves símbolo, arrays dispersos/extendidos y prototipos no permitidos se rechazan antes de la validación recursiva.
- Regresión: commit [`4c8763a52cea5c481e1291d6d1aaafd1a5aac79c`](https://github.com/snowdenxrp/aldea-ia/commit/4c8763a52cea5c481e1291d6d1aaafd1a5aac79c), prueba un objeto de profundidad 40 en `attempts` y exige `NEXO_CONTINUITY_SNAPSHOT_RESOURCE_LIMIT_EXCEEDED`.
- CI para el SHA de código/pruebas `4c8763a52cea5c481e1291d6d1aaafd1a5aac79c`:
  - deterministic persistence tests — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39851743391
  - integrated acceptance regression — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39851743415
- En el SHA inmediatamente anterior `2b617e2`, STEP 4, STEP 5 y bounded mission admission/restart continuity también pasaron: https://github.com/snowdenxrp/aldea-ia/actions/runs/39851724112 ; https://github.com/snowdenxrp/aldea-ia/actions/runs/39851724169 ; https://github.com/snowdenxrp/aldea-ia/actions/runs/39851724204.
- Separado y aún abierto: el workflow `Nexo M0 — repair settlement crash cuts` falló en `tests/nexo/assistants-runtime-cli.test.mjs:74`, donde se esperaba `continuity.snapshot.effectJournal[0]` aunque el runtime excluyó el efecto (Option A). Las pruebas previas del mismo workflow pasaron; no se cambia runtime ni se altera la exclusión para forzar verde. Run: https://github.com/snowdenxrp/aldea-ia/actions/runs/39851724226.
- Alcance: se endureció validación estructural de snapshot; no se cambió despacho, persistencia de efectos ni autoridad. El techo de profundidad 32 se aplica a todo el snapshot, no sólo al subárbol de misión, y queda registrado como límite estructural v1.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — CI DE PERSISTENCIA: CONCURRENCIA Y EVIDENCIA

- Cambio de workflow: [`3ff6e3f52f5e0fce0d3f9373d6ce1655fec551b0`](https://github.com/snowdenxrp/aldea-ia/commit/3ff6e3f52f5e0fce0d3f9373d6ce1655fec551b0), `.github/workflows/nexo-deterministic-tests.yml`.
- Causa observada: el workflow usaba un grupo de concurrencia fijo (`nexo-deterministic-tests`) y `cancel-in-progress: true`; sucesivos commits cancelaban pruebas de persistencia de SHAs anteriores. Para el SHA `c105f9098faf5bf45531b5c91731499c319070ac`, la ejecución quedó CANCELLED, no FAILED ni SUCCESS.
- Cambio aplicado: grupo por referencia (`nexo-deterministic-tests-${{ github.ref }}`) y `cancel-in-progress: false`, para aislar ramas y encolar ejecuciones en lugar de cancelar el test completo de persistencia con cada push.
- Estado del CI de persistencia antes del ajuste: ejecución para HEAD documental anterior `0ccffaedb981250119f126ab7c351ba3e9c41d18`, run https://github.com/snowdenxrp/aldea-ia/actions/runs/39851124108, seguía `PENDING` sin job asignado al último chequeo; una ejecución previa seguía `IN_PROGRESS` desde antes y sin conclusión. No presentar como verde.
- Los cuatro workflows del SHA de código/pruebas `c105f9098faf5bf45531b5c91731499c319070ac` permanecen en SUCCESS: integrated acceptance regression https://github.com/snowdenxrp/aldea-ia/actions/runs/39850946153; STEP 4 https://github.com/snowdenxrp/aldea-ia/actions/runs/39850946210; STEP 5 https://github.com/snowdenxrp/aldea-ia/actions/runs/39850946069; bounded mission admission https://github.com/snowdenxrp/aldea-ia/actions/runs/39850946071.
- Próxima verificación: confirmar que el nuevo grupo de concurrencia permita que el workflow de persistencia se ejecute y termine en el HEAD actual. No hacer nuevos commits de código mientras se espera, salvo que aparezca un fallo real que requiera corrección.
- No se cambió runtime de Nexo, los límites de admisión, la política de efectos ni la autorización.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — UNIFICACIÓN DEL LÍMITE DE ADMISIÓN PERSISTIDA

- Cambio de contrato: [`df0ea917f38e02afb4dba97c5cec4e13b57a7e72`](https://github.com/snowdenxrp/aldea-ia/commit/df0ea917f38e02afb4dba97c5cec4e13b57a7e72) añade comprobación de admisión al validar misiones persistidas en `src/nexo/core/continuity-contract.mjs`. Un límite de 256 pasos no debe depender de haber llegado por `recordNexoMissionInSnapshot`: los snapshots entregados directamente al store también deben respetarlo.
- Corrección de contrato: [`16406ed67a05a68924289e0c215bd66be84210bc`](https://github.com/snowdenxrp/aldea-ia/commit/16406ed67a05a68924289e0c215bd66be84210bc) conserva los códigos de error de schema ya establecidos para formas persistidas inválidas; sólo propaga el código específico cuando se excede el límite de recursos de misión.
- Regresión: [`17d03d4bab51498dee4293c0d924ab632cf4cf48`](https://github.com/snowdenxrp/aldea-ia/commit/17d03d4bab51498dee4293c0d924ab632cf4cf48) comprueba que un snapshot con 257 pasos se rechaza en la frontera de validación persistida.
- Ajuste de prueba de store: [`c105f9098faf5bf45531b5c91731499c319070ac`](https://github.com/snowdenxrp/aldea-ia/commit/c105f9098faf5bf45531b5c91731499c319070ac) separa el límite del documento de Continuity (16 MiB) del límite de admisión de cada misión. El fixture ahora combina 65 misiones individualmente acotadas para exceder el presupuesto agregado del documento sin que una sola misión viole su propio contrato.
- CI para SHA de código/pruebas `c105f9098faf5bf45531b5c91731499c319070ac` al momento de este checkpoint:
  - integrated acceptance regression — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39850946153
  - STEP 4 semantic validation — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39850946210
  - STEP 5 outcome classification — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39850946069
  - bounded mission admission and restart continuity — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39850946071
  - deterministic persistence tests — PENDING, sin job asignado aún: https://github.com/snowdenxrp/aldea-ia/actions/runs/39850946294
- Resultado: 4 SUCCESS, 1 PENDING. No declarar CI completo hasta que termine la prueba de persistencia.
- Nota de reparación durante esta ronda: las ejecuciones intermedias `df0ea91`/`16406ed` mostraron regresiones en tests existentes; la causa se acotó a mezclar los errores estructurales previos y el límite de documento con el nuevo límite de admisión. Se corrigió el mapeo y se ajustó el fixture de presupuesto agregado. El SHA `c105f90` ya pasa el workflow de aceptación integrada, que incluye la regresión de continuidad y recuperación.
- No se modificó el runtime de ejecución ni se autorizó ningún efecto. Los límites de admisión existentes no se han elevado.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — MISIÓN RAMIFICADA Y VARIEDAD DE ADMISIÓN

- Código/prueba: [commit `ed48932f2479f398b11a6f10af55c8821150cc00`](https://github.com/snowdenxrp/aldea-ia/commit/ed48932f2479f398b11a6f10af55c8821150cc00), archivo `tests/nexo/continuity-contract.test.mjs`.
- Añade un segundo fixture independiente: grafo fork/join de cuatro pasos, destinos textuales, estados omitidos con valores predeterminados y campos opcionales `reason`, `source`, `reversible`, `requiresEvidence`. Comprueba que se conserva la topología y los campos admitidos.
- CI observado para el SHA exacto:
  - deterministic persistence tests — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39837868669
  - STEP 4 semantic validation — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39837868908
  - STEP 5 outcome classification — IN_PROGRESS al último chequeo: https://github.com/snowdenxrp/aldea-ia/actions/runs/39837868876
  - integrated acceptance regression — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39837869070
  - bounded mission admission and restart continuity — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39837868724
- Estado de CI al guardar este checkpoint: 4 SUCCESS, 1 IN_PROGRESS; no declarar el conjunto completo aprobado hasta que termine el workflow STEP 5.
- Conclusión acotada: ya hay dos formas de misión aceptada en pruebas de integración (cadena con contexto anidado y grafo ramificado con valores por defecto/campos opcionales). Sigue sin ser evidencia de producción, medición de heap ni garantía de que se admitan todas las misiones legítimas.
- No se modificó runtime, no hubo dispatch ni se habilitaron efectos. Siguiente paso: confirmar el workflow pendiente y después abordar una sola brecha de recursos con evidencia; no inventar cuota de memoria global ni concurrencia multiproceso.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — GUARD DE OPCIONES EN ADMISIÓN PÚBLICA DE CHRONICLE

- Hallazgo: `recordNexoMissionSafely({ owner, expectedRevision, mission } = {})` desestructuraba opciones antes de validar. Un accesor podía ejecutarse antes de entrar al `try`; no había una prueba específica de esta frontera.
- Primer cambio de runtime: [`2a2408d9`](https://github.com/snowdenxrp/aldea-ia/commit/2a2408d9f78ded91e3566895a74ae85454bb1ced). CI falló en parseo de `chronicle-append.mjs`: se sustituyó la función sin conservar su cuerpo completo de manejo de resultados. Runs fallidos, no ocultados: [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865009176) y [persistencia determinista](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865009110). La salida del job identificó `SyntaxError: Unexpected token 'export'`.
- Corrección del runtime: [`8a63cba5`](https://github.com/snowdenxrp/aldea-ia/commit/8a63cba5aee4f434da90aff3c1707708131b7d7d) restaura el manejo de resultados y mantiene el preflight de opciones.
- Regresión nueva: [`eb303003`](https://github.com/snowdenxrp/aldea-ia/commit/eb303003680022cf31688e3304c439aed13f93f7), `tests/nexo/mission-admission-wrapper-input-guard.test.mjs). Comprueba getter no ejecutado, cero llamadas al propietario en entrada inválida y preservación de la ruta válida.
- Integración de la prueba en `npm test`: [`f512e800`](https://github.com/snowdenxrp/aldea-ia/commit/f512e8007a311df141d950f7e89f7e54a6a7211a).
- Estado CI actualizado para el SHA correctivo `8a63cba5aee4f434da90aff3c1707708131b7d7d`: aceptación integrada [SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865107760); persistencia determinista [SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865107828). El CI del SHA intermedio `f512e800` falló por el mismo error de sintaxis; no se considera validación del guard.
- Límite de la corrección: se valida el contenedor de opciones antes de extraer campos y se rechazan prototipos/accessors. Esto no neutraliza todos los traps posibles de Proxy ni prueba autoridad legítima. No se ejecutó dispatch deliberado durante esta corrección.
- Siguiente paso obligatorio: esperar resultados del SHA correctivo, resolver cualquier fallo real y sólo entonces continuar auditando otra frontera.- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


---

# CHECKPOINT NUEVO — 2026-10-22 — GUARD DEL VERIFICADOR PÚBLICO DE CHRONICLE

- Hallazgo: `createNexoChronicleEffectContracts()` exponía un `verifier` que llamaba a `observe(operation)`; éste construía opciones con `{ store, ...operation }`. El spread puede ejecutar getters de `operation` antes de que `observeChronicleOperation` valide sus descriptores. Las guardias previas del handler y la postcondición no cubrían este punto de entrada.
- Corrección runtime: commit `72ebe229677b98c66401f2d74cfe398508cb99d6`. El verificador ahora lee descriptores propios de datos para `idempotencyKey`, `missionId`, `stepId`, `action` y `target`, y construye un objeto nuevo sin spread del objeto no confiable.
- Regresión: commit `8a7b8562a9f6689c86162b82f4cadab5a1302984`. Se añadió una prueba de getter centinela para el verifier y se comprueba que la lectura del almacén no se inicia.
- CI en comprobación: Chronicle native vertical para SHA runtime `72ebe229...` [SUCCESS, run 39865376589](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865376589). En el momento de este checkpoint siguen en curso la persistencia determinista [run 39865376604](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865376604) y admisión/continuidad [run 39865376544](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865376544). En SHA de test `8a7b8562...`, validación semántica [run 39865398271](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865398271) y clasificación de resultado [run 39865398267](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865398267) están en curso; persistencia [run 39865398289](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865398289) está pendiente. No declarar matriz completa hasta revisar conclusiones finales.
- Límite: se previene la ejecución accidental de getters normales en los campos del operation object; no se neutralizan todos los traps de Proxy y esto no acredita procedencia causal ni autoridad legítima. El verificador conserva su semántica observacional; no habilita dispatch.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


## Resultado posterior del checkpoint de verificador Chronicle — 2026-10-22

- Confirmación de CI para runtime SHA `72ebe229677b98c66401f2d74cfe398508cb99d6`: Chronicle native vertical [SUCCESS, run 39865376589](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865376589); persistencia determinista [SUCCESS, run 39865376604](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865376604); admisión/continuidad [SUCCESS, run 39865376544](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865376544).
- Confirmación de CI para test SHA `8a7b8562a9f6689c86162b82f4cadab5a1302984`: validación semántica [SUCCESS, run 39865398271](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865398271); clasificación de resultado [SUCCESS, run 39865398267](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865398267); persistencia determinista [SUCCESS, run 39865398289](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865398289).
- Alcance exacto: estas pruebas validan la regresión del verificador y workflows señalados; no equivalen a una corrida completa de `npm test`, ni a prueba de autoridad raíz o de activación segura de efectos protegidos.


---

# CHECKPOINT NUEVO — 2026-10-22 — ENDURECIMIENTO DE CONTRATOS CORE (CI PENDIENTE)

- `src/nexo/core/contracts.mjs`: validación iterativa del grafo con conjuntos activo/completado; ciclos reales rechazados, referencias compartidas acíclicas admitidas, arrays densos con prototipo canónico y sin propiedades extra, congelación iterativa en postorden.
- Límites de admisión v1 revisados tras CI de compatibilidad: profundidad 40, 100 000 objetos, 16 MiB por cadena y 17 MiB agregados de cadenas/keys. Son límites estructurales, no mediciones de heap ni garantías de producción.
- `detachedMutable()` valida antes y después de clonar. Las listas de claims se validan antes de copiarlas, sin spread previo que normalice la forma de entrada.
- `tests/nexo/core-contracts.test.mjs`: regresiones para ciclos, referencias compartidas, arrays dispersos/extendidos/prototipo no canónico, límites de profundidad/nodos/cadenas y estado mutable cíclico.
- El script `npm test` ahora incluye la prueba directa de contratos como primera etapa para que el workflow de persistencia la ejecute.
- Estado de verificación: prueba directa y CI para el SHA nuevo PENDING hasta observar resultados vinculados al commit; no declarar PASS por la existencia de tests.
- Límite explícito: traps de Proxy no neutralizados. No se cambia autoridad ni se habilita despacho de efectos protegidos.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


---

# CHECKPOINT DE CORRECCIÓN — 2026-10-22 — ALINEACIÓN DE REGRESIONES DE CONTRATOS

- El primer CI del endurecimiento, en commit `76194883df726b413ae604fb3b7ba224456671f9`, falló de forma visible en regresiones existentes: tres pruebas esperaban el mensaje de error específico de un campo cuando la nueva validación del grafo detectaba antes la forma no canónica del array. Se amplió la expectativa para aceptar ambos rechazos válidos, sin relajar la validación.
- La misma ejecución reveló que `final-semantic-validator.test.mjs` construía un candidato cíclico mediante el constructor público. Ese escenario ahora se separa: la prueba del contrato verifica rechazo en admisión; la prueba del validador usa un candidato externo deliberadamente malformado para conservar la comprobación de resultado `UNKNOWN` al comparar targets cíclicos.
- El commit inicial no se considera validado. Se esperan nuevas ejecuciones sobre el SHA correctivo; no atribuir los resultados del SHA anterior al nuevo.


---

# AJUSTE DE COMPATIBILIDAD — LÍMITES DE GRAFO CORE

- El CI del SHA `739405e42a3ef49e09238980bdf5c8b91734030d` detectó una incompatibilidad real: el límite provisional de 256 KiB por cadena rechazaba el fixture de snapshot válido de 16 MiB antes de que `continuity-store` pudiera devolver su resultado contractual `NEXO_CONTINUITY_STORE_RESOURCE_LIMIT_EXCEEDED`.
- Ajuste para respetar contratos existentes: profundidad 40 (por encima del preflight global de continuidad de 35), 100 000 objetos, 16 MiB por cadena y 17 MiB agregados de cadenas/keys. Así el preflight de contratos no debe apropiarse de la clasificación de capacidad que pertenece al store.
- Se elevan las regresiones de nodo/cadena para probar los nuevos límites reales. La ejecución previa de CI del SHA anterior permanece registrada como FAIL y no se atribuye al SHA correctivo.


---

# VERIFICACIÓN FINAL DE CI — CONTRATOS CORE — SHA `babd2bff70364fb41c174632b944e83edafd8932`

La matriz siguiente corresponde al SHA exacto que contiene el código y las regresiones de contratos tras el ajuste de límites. Las ocho ejecuciones terminaron en SUCCESS:

- STEP 4 semantic validation: [run 39880513860 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39880513860).
- STEP 5 outcome classification: [run 39880513939 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39880513939).
- STEP 3A/3B/3C verification: [run 39880513994 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39880513994).
- STEP 7 policyContext contract: [run 39880514039 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39880514039).
- M0 non-authority core contracts: [run 39880513975 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39880513975). Su job ejecutó `node tests/nexo/core-contracts.test.mjs` y las regresiones de observación, clasificación y transición protegida.
- Integrated acceptance regression: [run 39880514383 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39880514383). Todas las etapas de contratos canónicos, transiciones, Chronicle/runtime, recuperación/crash cuts y clasificación de resultados pasaron.
- Deterministic persistence tests: [run 39880513855 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39880513855). `npm test`, que ahora inicia con la prueba directa de contratos, y la regresión de limpieza temporal pasaron.
- Repair settlement crash cuts: [run 39880513945 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39880513945).

## Interpretación y límites

- Trigger: push del commit `babd2bff70364fb41c174632b944e83edafd8932` a `ncs-clean-architecture`.
- Head/pin: todas las ejecuciones anteriores apuntan a ese SHA.
- Jobs y logs: las ejecuciones enlazadas conservan los pasos ejecutados y sus logs; la prueba directa de contratos aparece con resultado satisfactorio tanto en el workflow específico de contratos como en STEP 7.
- Resultado: las regresiones añadidas y las matrices seleccionadas pasan en el SHA exacto. Los fallos de los SHA previos `76194883df726b413ae604fb3b7ba224456671f9` y `739405e42a3ef49e09238980bdf5c8b91734030d` se conservaron y corrigieron; no se cuentan como PASS.
- Alcance: esto no equivale a una demostración de producción, no neutraliza traps de Proxy, no demuestra autoridad raíz legítima y no habilita efectos protegidos.
- Estado canónico permanece: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — CORE INPUT CALLER MATRIX (PARCIAL)

- Matriz nueva: [NCS_CORE_INPUT_TRUST_BOUNDARY_CALLER_MATRIX_2026-10-23.md](BUILD/NCS_CORE_INPUT_TRUST_BOUNDARY_CALLER_MATRIX_2026-10-23.md).
- Commit de la matriz: `0e864571121222f12d5b00ab9eee8600e84e49c9`.
- Se verificaron directamente desde `ncs-clean-architecture` los blobs actuales de `protected-transition.mjs`, `mission-admission-contract.mjs`, `reconciliation.mjs`, `ownership.mjs`, `runtime.js` y el gate `scripts/nexo-runtime-session.mjs`. El índice de code search devolvió un commit antiguo; sus resultados no se trataron como prueba de callsites actuales.
- Resultado: la matriz confirma límites y consumidores de pruebas conocidos, pero la gráfica completa de callers productivos no está cerrada. En particular queda por trazar `owner-backed-runtime.mjs`, las importaciones actuales de cada API pública y las entradas donde datos CLI/archivo/proveedor pasan a objetos vivos.
- No se selecciona todavía el modelo de confianza A/B/C ni se modifica runtime. No añadir guards ni migrar a serialización hasta completar el trace y definir el contrato/error mapping.
- CI documental para la actualización de STATUS pendiente de observar; no se atribuye un resultado antes de verificarlo.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


# AMPLIACIÓN — 2026-10-23 — OWNER-BACKED RUNTIME TRACE

- La matriz se amplió tras inspeccionar `owner-backed-runtime.mjs`, `runtime.js`, `continuity-service.mjs`, `nexo-continuity.mjs`, `nexo.mjs` y `application/index.mjs`.
- Hallazgo: `executeNexoStepWithContinuityOwner` se exporta públicamente por `runtime.js`, recibe owner/adapter por argumentos y construye vistas de capacidades mediante reflexión. El protocolo fuente sí exige PREPARED confirmado con avance de revisión antes de invocar `adapter.executePrepared`, y luego registra lineage/reconciliación; sin embargo, no se confirmó un caller productivo directo de esa exportación ni se autenticó el origen del owner/adapter.
- La CLI independiente `scripts/nexo.mjs` usa una superficie de aplicación estrecha vía `src/nexo/application/index.mjs`, que declara Chronicle append como único caso mutante expuesto. No debe confundirse esa ruta con la exportación genérica owner-backed.
- Matriz actualizada: [NCS_CORE_INPUT_TRUST_BOUNDARY_CALLER_MATRIX_2026-10-23.md](BUILD/NCS_CORE_INPUT_TRUST_BOUNDARY_CALLER_MATRIX_2026-10-23.md), revisión registrada en commit `0787c6310557b6334e06f8cfc4886463b3068c75`.
- Próximo trace acotado: `src/nexo/application/chronicle-append.mjs`, fábricas owner/adapter y tests de la CLI; además, localizar imports directos de `executeNexoStepWithContinuityOwner` desde fuente actual. No añadir guards locales ni elegir aún A/B/C.
- No se modificó runtime. Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


# CHECKPOINT — CHRONICLE MUTATION / AUTHORITY — 2026-10-23

- Revisión de superficie mutante confirmada: [NCS_CHRONICLE_APPEND_MUTATING_SURFACE_AUTHORITY_REVIEW_2026-10-23.md](BUILD/NCS_CHRONICLE_APPEND_MUTATING_SURFACE_AUTHORITY_REVIEW_2026-10-23.md), commit `4f672b2966ee87aefd1c5550f03d2d790bf8c27b`.
- La CLI independiente sí expone `chronicle-append`, y su prueba de entrypoint espera una escritura local real en un Chronicle temporal. Por tanto, `protected effects: STOP` no debe interpretarse como “toda mutación local está desactivada”. La salida mantiene `authorization: NOT_EVALUATED`; el append es estrecho y local, no prueba autoridad legítima ni autoriza efectos externos protegidos.
- Decisión arquitectónica pendiente: ¿Chronicle append es una capacidad local de persistencia permitida antes de commissioning, o la Constitución exige bloquear cualquier mutación hasta verificar la raíz legítima? No se cambió runtime ni se eligió silenciosamente una política.
- Estado: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


# CORRECCIÓN DE CALLER — 2026-10-23

La matriz de callers fue corregida después de verificar `src/nexo/application/chronicle-append.mjs`: sí existe un caller productivo de `executeNexoStepWithContinuityOwner` para el caso de uso local `chronicle-append`. Esta conclusión reemplaza las notas anteriores de este STATUS que dejaban ese caller sin confirmar. La matriz actual contiene la evidencia exacta: [NCS_CORE_INPUT_TRUST_BOUNDARY_CALLER_MATRIX_2026-10-23.md](BUILD/NCS_CORE_INPUT_TRUST_BOUNDARY_CALLER_MATRIX_2026-10-23.md), commit `fcb2298ebc582b5f1461051c0fee301faeba4249`.

La CLI puede efectuar una escritura local de Chronicle; no debe afirmarse que todas las mutaciones están deshabilitadas. El resultado sigue diciendo `authorization: NOT_EVALUATED`, y esto no demuestra raíz legítima ni autoriza efectos protegidos externos. Ver también [NCS_CHRONICLE_APPEND_MUTATING_SURFACE_AUTHORITY_REVIEW_2026-10-23.md](BUILD/NCS_CHRONICLE_APPEND_MUTATING_SURFACE_AUTHORITY_REVIEW_2026-10-23.md). La decisión de política local pre-commissioning permanece pendiente; no se cambió runtime.


# DECISIÓN PROPUESTA — ESCRITURA CHRONICLE PRE-COMMISSIONING — 2026-10-23

- Contraste con MASTER: `docs/nexo/NEXO_MASTER_ARCHITECTURE_2026-09-23.md` exige separación cognición/autoridad/ejecución/verificación, cadena trust→identity→authority→capability→policy→execution, y fail-closed ante gates críticos UNKNOWN; el addendum define WRITE como capability con propósito, misión, scope y expiry.
- Documento de decisión: [NCS_CHRONICLE_PRECOMMISSIONING_WRITE_POLICY_DECISION_2026-10-23.md](BUILD/NCS_CHRONICLE_PRECOMMISSIONING_WRITE_POLICY_DECISION_2026-10-23.md), commit `1c1316b749a590955a93bdf544b0ee65044238d8`.
- Recomendación arquitectónica: mientras la raíz legítima siga `PENDING/UNKNOWN` y `authorization` sea `NOT_EVALUATED`, no considerar autorizado el append local solo porque sea estrecho o local. Default fail-closed para la mutación de Chronicle, salvo que se defina y verifique explícitamente una capability de bootstrap limitada y constitucionalmente permitida. No se inventa esa capability.
- Importante: esto es una propuesta documentada, NO un bloqueo implementado. El CLI actual todavía puede ejecutar `chronicle-append`; no afirmar lo contrario. No se cambió runtime.
- Antes de implementar: cerrar contrato y error mapping, bloquear en la frontera de aplicación antes de inicializar stores/locks/escritura, probar ausencia de archivos y dispatch en rechazo, conservar consultas de solo lectura y ejecutar CI sobre el SHA exacto.
- Estado: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


# ESPECIFICACIÓN DE GATE CHRONICLE PRE-COMMISSIONING — 2026-10-23

- Trazado de orden confirmado en `runNexoChronicleAppend`: tras validar opciones, construye stores, lee ambos, abre el owner (que puede inicializar Continuity), puede inicializar Chronicle, puede persistir la misión y luego despacha el append. Por ello, un gate solo delante de `store.append()` sería tardío e incompleto.
- Documento técnico: [NCS_CHRONICLE_PRECOMMISSIONING_GATE_IMPLEMENTATION_SPEC_2026-10-23.md](BUILD/NCS_CHRONICLE_PRECOMMISSIONING_GATE_IMPLEMENTATION_SPEC_2026-10-23.md), commit `58451953094befc9807834eddf74fb73a2032642`.
- Contrato propuesto: con raíz y evaluator aún no verificados, el gate deny-only debe ejecutarse al inicio de la use case, antes de cualquier operación de store/lock/owner/admission/initialization. No aceptar un booleano, flag CLI, misión admitida ni objeto caller-supplied como prueba de autoridad.
- Regresiones especificadas: no crear archivos ni locks con ambos flags de inicialización; preservar archivos existentes; no llamar stores/owner/admission/handler; respuesta bloqueada con `authorization: NOT_EVALUATED`, `dispatchAttempted: false`, `redispatchAuthorized: false`; mantener las consultas de solo lectura.
- **Runtime no modificado; gate no implementado.** La recomendación es fail-closed, pero no se presume que el usuario haya ratificado un cambio de comportamiento solo por pedir que continúe el trabajo.
- Estado: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


---

# CHECKPOINT DE DISEÑO — 2026-10-23 — CHRONICLE GATE TEST MIGRATION PREREQUISITE

- Nueva revisión: [NCS_CHRONICLE_PRECOMMISSIONING_GATE_TEST_MIGRATION_REVIEW_2026-10-23.md](BUILD/NCS_CHRONICLE_PRECOMMISSIONING_GATE_TEST_MIGRATION_REVIEW_2026-10-23.md).
- Commit de la revisión: `a6c8ff353c7a18c470b225c4d2dcedcc10804a6c`.
- Lectura de fuentes actuales: la prueba `tests/nexo/chronicle-runtime.test.mjs` mide 100,167 caracteres y contiene 26 referencias textuales a `runNexoChronicleAppend(`; `tests/nexo/entrypoint.test.mjs` espera actualmente una escritura real y resultado `completed` para la ruta CLI.
- Consecuencia: no basta añadir una prueba de denegación. Antes de aplicar el gate hay que clasificar/migrar pruebas de persistencia, recuperación y replay a sus fronteras inferiores adecuadas, sin introducir bypass de desarrollo ni proveedor de autorización ficticio.
- Límite de la afirmación: bloquear el wrapper de aplicación no demostraría por sí solo que todas las APIs inferiores de almacén están bloqueadas. Enumerar las superficies mutantes dentro del alcance antes de afirmar prevención global de escrituras.
- Sin cambios de runtime; gate todavía no implementado; CI de esta revisión documental no confirmado.
- Estado constitucional: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


---

# CHECKPOINT DE FUENTE — 2026-10-23 — CHRONICLE MUTATION SURFACE / TEST OWNERSHIP

- Inventario nuevo: [NCS_CHRONICLE_MUTATION_SURFACE_AND_TEST_OWNERSHIP_2026-10-23.md](BUILD/NCS_CHRONICLE_MUTATION_SURFACE_AND_TEST_OWNERSHIP_2026-10-23.md).
- Commit de creación del inventario: `1031dfc0aee8946ff27d7c3955ccdbd21bf51cec`.
- Confirmación de la API estable: `src/nexo/application/index.mjs` exporta Chronicle append como único caso de uso mutante; las consultas y previews siguen siendo superficies separadas.
- `scripts/nexo-chronicle-session.mjs` lee stdin acotado y llama a la API estable; `scripts/nexo.mjs` expone `chronicle-append` y rechaza comandos genéricos.
- Límite de seguridad: un gate en la API pública puede bloquear esa ruta soportada, pero no prueba que todo import interno de los módulos store sea imposible. El alcance de cualquier afirmación debe nombrarse con precisión.
- Clasificación de pruebas pendiente: no mover pruebas de concurrencia/replay/recuperación por simple renombrado; conservar evidencia de sus invariantes en la frontera adecuada sin crear bypass público ni autoridad ficticia.
- Sin cambio de runtime. Gate no implementado. CI para este commit documental todavía no consultado.
- Estado constitucional: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


---

# CHECKPOINT — CHRONICLE TEST BLOCK OWNERSHIP MAP — 2026-10-23

- Inventario granular nuevo: [NCS_CHRONICLE_TEST_BLOCK_OWNERSHIP_MAP_2026-10-23.md](BUILD/NCS_CHRONICLE_TEST_BLOCK_OWNERSHIP_MAP_2026-10-23.md).
- Commit de creación: `2c3afd16a5a46b5dc362de98319f9013b60e0122`; blob del documento verificado: `9f5ee80a528a890c258c9521314ea9e970747739`, 7,246 caracteres.
- Clasifica los bloques exactos de `tests/nexo/chronicle-runtime.test.mjs` y `tests/nexo/entrypoint.test.mjs`: entrada inválida, límites de recursos, éxito/replay público, concurrencia, bootstrap parcial, recuperación y consultas de solo lectura.
- Conclusión: los escenarios de éxito/replay público entran en conflicto con un eventual deny-first pre-commissioning gate; las invariantes de concurrencia/recovery deben preservarse en la frontera interna correcta, sin renombrado superficial ni bypass de producción.
- El commit documental fue leído de vuelta. Consulta de estado combinado y workflow runs asociados: ambos devolvieron colecciones vacías; **CI no confirmado**, no PASS.
- Sin cambios de runtime ni de pruebas. La política sigue propuesta, no ratificada; no se implementó gate.
- Estado constitucional: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


---

# RECONCILIACIÓN DE POLÍTICA — CHRONICLE BAJO OPCIÓN A — 2026-10-23

- Reconciliación añadida: [NCS_CHRONICLE_OPTION_A_POLICY_RECONCILIATION_2026-10-23.md](BUILD/NCS_CHRONICLE_OPTION_A_POLICY_RECONCILIATION_2026-10-23.md), documento leído de vuelta, blob `13d61a49c8f22bce00fdb3294564687b0ba2936b`, 4,854 caracteres.
- Se contrastó la propuesta reciente de gate deny-first con las decisiones expresas ya registradas: [NCS_M0_E_INITIAL_SCOPE_OWNER_DECISION_2026-10-21.md](DECISIONS/NCS_M0_E_INITIAL_SCOPE_OWNER_DECISION_2026-10-21.md) y [NCS_M0_E_SCOPE_A_ACCEPTED_2026-10-22.md](DECISIONS/NCS_M0_E_SCOPE_A_ACCEPTED_2026-10-22.md).
- Resultado: opción A permite persistencia interna acotada de Chronicle/Continuity para continuidad/evidencia; el documento de decisión menciona expresamente `chronicle_append` como persistencia interna. La propuesta deny-first omitió reconciliar esa decisión anterior y queda superseded en cuanto a bloquear por defecto esta ruta.
- No implementar `NCS_CHRONICLE_PRECOMMISSIONING_GATE_IMPLEMENTATION_SPEC_2026-10-23.md` bajo el alcance vigente; no migrar las pruebas de persistencia/replay a un bypass interno. Mantener las pruebas públicas de Chronicle y la superficie local estrecha.
- Los límites siguen siendo estrictos: rutas controladas por el invocador confiable, sin selección desde contenido no confiable; `authorization: NOT_EVALUATED`; Chronicle no demuestra raíz legítima ni autoriza reparación, Lúmina/simulación, red, comandos o efectos protegidos.
- Este cambio es documental: runtime sin cambios; gate deny-first no implementado; CI de esta actualización documental no comprobado.
- Próximo trabajo: verificar enforcement de las operaciones excluidas y consultas read-only en HEAD actual, luego retomar la brecha M0-E de raíz legítima → Constitución exacta → Policy/contexto → sink protegido, sin inventar autoridad.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


## CI VERIFICADO — RECONCILIACIÓN OPTION A — 2026-10-23

- Workflow determinista: [run 39897980663](https://github.com/snowdenxrp/aldea-ia/actions/runs/39897980663), SHA evaluado `7a355915d026525d0d94efe03fcde1a5673f12f3`, estado `completed/success`.
- Job: [tests — 120232750270](https://github.com/snowdenxrp/aldea-ia/actions/runs/39897980663/job/120232750270), `completed/success`.
- Log del job descargado y revisado: cadena de tests ejecutada sin fallo; `Nexo independent entrypoint: unsupported commands fail closed; Chronicle delegates without Lúmina or content leakage`; `Nexo Chronicle owner-backed runtime tests passed`; `Nexo bounded temporary cleanup regression passed`.
- Alcance del resultado: confirma la suite en el SHA citado; no demuestra raíz legítima, autorización constitucional, aislamiento frente a procesos locales hostiles ni autorización de efectos protegidos. El run prueba el commit documental de reconciliación, no un cambio de runtime.
- El update de STATUS que registra este resultado es posterior a ese SHA; no se atribuye a este run la validación de ese update posterior.


---

# CHECKPOINT DE CONTINUIDAD — POST-RECONCILIACIÓN OPTION A — 2026-10-23

## CI del HEAD documental previo

- SHA verificado: `1a56ec4373ebd6fddc7d0deeaab987a922a958b6`.
- Workflow: [39898072765](https://github.com/snowdenxrp/aldea-ia/actions/runs/39898072765) — `completed/success`.
- Job `tests`: [120233038863](https://github.com/snowdenxrp/aldea-ia/actions/runs/39898072765/job/120233038863) — `completed/success`; log descargado y revisado.
- El log incluye: runtime owner-backed Chronicle tests passed; entrypoint independiente rechaza comandos no soportados y delega Chronicle sin Lúmina ni exposición del contenido; regresión de limpieza de temporales acotados pasó.
- El test de frontera actual mantiene rechazo de `execute`, `run`, `simulate`, `shell`, `http`, `effect` y `repair`; la ruta Chronicle local y las consultas de solo lectura permanecen separadas en la API pública.
- Alcance: suite verde para el SHA citado; no demuestra raíz legítima, autoridad constitucional, aislamiento frente a procesos locales hostiles ni cierre universal de todos los imports internos.

## Siguiente trabajo — sin repetir investigaciones cerradas

- Política de persistencia interna ya reconciliada con la decisión aceptada de opción A: conservar Chronicle/Continuity local acotado; no implementar el gate general deny-first ni duplicar/migrar las pruebas existentes sin una regresión nueva.
- Reutilizar como fuente los documentos existentes: `NCS_M0_E_CLAIM_RELATIVE_AUTHORITY_BOUNDARY_INVENTORY_2026-10-22.md`, `NCS_M0_E_CONDITIONAL_COMMIT_SINK_ROLE_AND_ROUTE_MAP_2026-10-22.md`, `NCS_M0_E_EXISTING_TESTS_TO_REAL_MUTATION_BOUNDARY_MATRIX_2026-10-22.md`, `NCS_M0_E_MINIMUM_INTEGRATION_CONTRACT_ANALYSIS_2026-10-21.md` y `NCS_M0_E_OPTION_A_FILESYSTEM_TRUST_BOUNDARY_AUDIT_2026-10-21.md`. No rehacer esas auditorías.
- Brecha M0-E que sigue abierta: no existe procedencia de raíz independiente y verificable enlazada a una Constitución exacta vigente, Policy/contexto y enforcement en un sink protegido real. No inventar raíz, no usar fixtures `AUTHORIZED` como autoridad y no conectar `effectBoundary.prepare` a `conditionalCommit` como arreglo cosmético.
- Continuación técnica de menor riesgo: trabajar sobre una brecha concreta de opción A (integridad/rutas/recursos de persistencia interna) solo si se identifica un contraejemplo reproducible o contrato pendiente; de lo contrario, avanzar únicamente sobre la procedencia/objeto constitucional ya documentados, sin repetir su investigación histórica.
- Este checkpoint es documental. No se cambió runtime ni tests en este commit. CI de este nuevo commit no se atribuye al run anterior.

Estado canónico sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


---

# RECONCILIACIÓN DE ADMISIÓN — MISSION PREVIEW — 2026-10-23

- Nueva reconciliación: [NCS_M0_E_MISSION_PREVIEW_ADMISSION_RECONCILIATION_2026-10-23.md](BUILD/NCS_M0_E_MISSION_PREVIEW_ADMISSION_RECONCILIATION_2026-10-23.md).
- Commit de creación: `7f4239c30e38fd01d6b9ce56b15466ae4b28eb11`.
- La lectura actual confirma que el hallazgo histórico de lectura JSON sin límite previo ya no describe el código actual: ambos previews CLI usan `readUtf8FileBounded` antes de `JSON.parse`; el contrato compartido `mission-admission-contract.mjs` aplica topes estructurales antes de validación/clonado recursivos.
- Las pruebas existentes cubren 4 MiB exactos y +1 byte en ambos comandos, además de límites estructurales de pasos, dependencias, profundidad, nodos y bytes UTF-8. Se conservan los invariantes `authorization: NOT_EVALUATED`, `dispatchAttempted: false`, `persisted: false`, salida sanitizada y Continuity sin cambios.
- CI determinista que incluye el código/pruebas inspeccionados: [run 39898264772](https://github.com/snowdenxrp/aldea-ia/actions/runs/39898264772), SHA `cdbdef0d8046a95567851eeebb2e41e054112c79`, job `tests` / `120233625839`, `completed/success`; paso `Run tests` exitoso.
- No afirmar que los límites por entrada/estructura sean presupuesto agregado de heap/disco ni protección contra concurrencia multiproceso. La cifra 4 MiB es un límite operativo probado, no demostración de capacidad para toda misión futura.
- Próximo paso: no repetir el trabajo de admisión sin regresión nueva; continuar con el inventario existente de M0-E (autoridad por claim, rutas y sink real), sin reabrir auditorías ya cerradas.
- Esta reconciliación es documental; no cambia runtime ni pruebas y no modifica el estado constitucional.

Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


## Regresión de consultas de plan — 2026-10-23

- Commit de pruebas: `53bd1a84ba2f9db8f82e0eedf69e590c2e852389`; se amplió `tests/nexo/chronicle-runtime.test.mjs` para cubrir `loadNexoMissionPlan()` dentro de la regresión de solo lectura ya existente.
- Se comprueba respuesta `planned` para misión presente y `not_found` para ausente; en ambos casos `authorization: NOT_EVALUATED` y `dispatchAttempted: false`. El bloque circundante ya comprueba bytes sin cambios, mtime estable y ausencia de inicialización de una ruta inexistente.
- Verificación de publicación: el archivo actualizado y las aserciones nuevas se leyeron de vuelta desde la rama. El conector disponible no proporciona resultados de CI para este push; **no declarar tests/CI PASS** hasta obtener una ejecución ligada al SHA exacto.
- No se modificó runtime ni se amplió autoridad. Esta cobertura es regresión local de consultas, no evidencia de raíz legítima ni enforcement de efectos protegidos.
- Continuidad: reutilizar inventarios M0-E existentes; no repetir auditorías de rutas/sinks. Exigir defecto reproducible antes de tocar runtime.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


## CI confirmado — regresión de consulta de plan — 2026-10-23

- Consulta posterior del endpoint Actions por `head_sha` exacto encontró workflow [39899193232](https://github.com/snowdenxrp/aldea-ia/actions/runs/39899193232), SHA `53bd1a84ba2f9db8f82e0eedf69e590c2e852389`, `completed/success`.
- Job `mission-admission-continuity`: [120236555089](https://github.com/snowdenxrp/aldea-ia/actions/runs/39899193232/job/120236555089), `completed/success`; el paso `Run node tests/nexo/chronicle-runtime.test.mjs` terminó en `success`.
- Log del job inspeccionado: la suite terminó sin fallo; incluye `Nexo Chronicle owner-backed runtime tests passed`, los guardas de entrada y `Nexo bounded temporary cleanup regression passed`.
- Corrección de evidencia: la nota anterior decía que CI para el push no estaba confirmado porque el wrapper de runs por commit solo expone runs disparados por PR. La consulta directa de Actions por `head_sha` sí encontró el run de push. El PASS corresponde al SHA de pruebas `53bd1a84...`; no demuestra autoridad raíz ni efectos protegidos.
- El commit posterior de STATUS `bef7bf1018fdff5eaf33f43177ea739279dcfd93` tiene su propio run [39899486462](https://github.com/snowdenxrp/aldea-ia/actions/runs/39899486462), `completed/success`; su job fue revisado y la suite terminó sin fallo.
- Sin cambio de runtime ni de estado constitucional: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


## Cierre de verificación CI del checkpoint documental — 2026-10-23

- El commit de corrección documental `1323f00933daa31a9c456082e08057a4e55a761d` ya terminó su propia ejecución: [workflow 39899715152](https://github.com/snowdenxrp/aldea-ia/actions/runs/39899715152), `completed/success`; job `tests` / `120238263459`, con pasos `Run tests` y `Bounded temporary cleanup regression` en `success`.
- Se inspeccionaron los pasos y el log del job. Esto confirma la suite CI configurada para ese commit exacto; no convierte los resultados de pruebas en prueba de autoridad constitucional o de una frontera universal de efectos.
- Relectura de fuente actual: `src/nexo/core/mission-admission-contract.mjs` blob `d4ddd88c6c59827e944f8811d00e52cea336f0c1`; `src/nexo/application/mission-request-preview.mjs` blob `4e317b646d0c7b7403acfb63732dec8c3fe7778b`; `tests/nexo/mission-request-preview.test.mjs` blob `74475371c4b50291535822b55212f1c5989afdbf`.
- La revisión no encontró contraejemplo demostrado que justifique modificar el runtime de admisión. Se mantienen los límites existentes y las limitaciones explícitas ya registradas en `NCS_M0_E_MISSION_PREVIEW_ADMISSION_RECONCILIATION_2026-10-23.md`; no se reabre la investigación cerrada sobre 4 MiB ni se interpreta el preview como ejecución.
- Próxima frontera de trabajo: usar el inventario M0-E existente para identificar un punto de enforcement concreto con claim, procedencia, vigencia/revocación y sink identificados. No repetir el mapa de rutas ni aplicar un bloqueo global a persistencia Chronicle.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


## Reconciliación de la frontera M0-E tras cross-check de contratos existentes — 2026-10-23

- Cross-check de los contratos STEP 7 existentes: `STEP_7_MINIMUM_CONSTITUTION_TO_POLICY_AUTHORITY_BINDING_CONTRACT_2026-10-08.md`, `STEP_7_CONSTITUTION_TO_POLICY_AUTHORITY_BINDING_CONTRACT_ATTACK_2026-10-08.md`, `STEP_7_CONSTITUTION_AUTHORITY_CONTEXT_FUTURE_COUNTEREFFECTS_GATE_2026-10-08.md` y `STEP_7_TRUST_FUNCTION_ROOT_ROLE_MAP_2026-10-08.md`. No aparece contradicción nueva que justifique reabrir el ataque: la binding Constitution→Policy sigue siendo diseño, y el gate prohíbe construir contexto de autoridad desde datos del caller mientras no exista una base de confianza reconocida independientemente.
- Reutilizados —sin duplicarlos— `NCS_M0_E_CLAIM_RELATIVE_AUTHORITY_BOUNDARY_INVENTORY_2026-10-22.md`, `NCS_M0_E_OPTION_A_FILESYSTEM_TRUST_BOUNDARY_AUDIT_2026-10-21.md`, `NCS_M0_E_OPTION_A_OPERATION_EFFECT_ENFORCEMENT_MATRIX_2026-10-21.md` y `NCS_CHRONICLE_OPTION_A_POLICY_RECONCILIATION_2026-10-23.md`.
- Confirmación acotada de fuente: `src/nexo/application/index.mjs` exporta Chronicle append como único caso de uso mutante público; `src/nexo/core/owner-backed-runtime.mjs` bloquea acciones no permitidas en esa ruta; `tests/nexo/entrypoint.test.mjs` prueba comandos genéricos rechazados y el append local real. Esto no demuestra que todos los imports internos o todas las rutas legacy sean inalcanzables.
- Hallazgo accionable, sin defecto nuevo probado: la confianza de `--continuity` / `--chronicle` sigue descansando en configuración del invocador local confiable. La auditoría existente ya define este límite; no se debe añadir protección parcial de symlink/permisos sin un modelo de amenaza y criterio de aceptación concretos. Tampoco hay una clase de efecto protegido con la cadena completa de raíz independiente → Constitución exacta → Policy/contexto vigente → enforcement en sink real.
- Decisión técnica de esta revisión: no modificar runtime ni repetir matrices/ataques cerrados. Mantener opción A para persistencia interna explícita y acotada; no elevar Chronicle a autoridad. Mantener reparación, Lúmina/simulación, shell/comandos, red y sinks protegidos en STOP.
- Próximo paso legítimo: continuar construyendo la capacidad interna de Nexo bajo opción A cuando exista una mejora funcional concreta respaldada por contrato y prueba; en paralelo, no implementar el camino de autoridad positiva hasta que la base independiente de reconocimiento/provisión pueda verificarse. Ninguna raíz ni mecanismo físico se presume existente.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`. Esta nota registra revisión de fuentes; no cambia runtime ni pruebas.

## Caller-trace continuation — Core input trust boundary — 2026-10-23

- Reused and extended `BUILD/NCS_CORE_INPUT_TRUST_BOUNDARY_CALLER_MATRIX_2026-10-23.md`; no duplicate matrix or repeated Proxy audit was created.
- Current-branch trace confirms the production Chronicle path: `scripts/nexo.mjs → src/nexo/application/index.mjs → src/nexo/application/chronicle-append.mjs → executeNexoStepWithContinuityOwner`, with Chronicle-specific owner/store/effect contracts. `tests/nexo/entrypoint.test.mjs` asserts the six-use-case public API and walks the CLI import/re-export graph to keep the compatibility runtime and Lúmina/simulation outside that route.
- The owner-backed runtime blocks canonical repair actions and any action other than `chronicle_append` before dispatch. Chronicle append remains a bounded local mutation under accepted Option A; result authority remains `NOT_EVALUATED`. This does not prove root authority, generic protected execution, or that every direct internal-module caller is unreachable.
- Reflection in the live-object guards still cannot neutralize Proxy traps or authenticate injected owner/adapter/store implementations. No runtime patch is justified without selecting and enforcing the input trust model; preserve existing error contracts and do not add another local guard.
- No runtime code or tests changed. No security exploit or authority proof is claimed.
- Next: continue tracing the generic runtime export's consumers only where current-branch source evidence is available; otherwise move to a distinct internal M0 capability with a concrete contract/test rather than repeating the same trust-boundary review.
- Canonical state unchanged: M0 `INCOMPLETO`; authorization `NOT_EVALUATED`; legitimate root `PENDING/UNKNOWN`; protected effects `STOP`.


## Open Loops — existing capability reconciliation and next gate — 2026-10-23

- Added `BUILD/NCS_M0_OPEN_LOOPS_QUERY_CONTRACT_2026-10-23.md` (contract only; no runtime/test change).
- Cross-check found that the master concept is not wholly absent: the stable application API already has read-only continuity status, mission status and single-mission dependency-plan queries. A new “Open Loops engine” or duplicate task ledger would be architectural duplication.
- The candidate extension is a bounded read-only projection over one validated canonical continuity snapshot, keeping mission loops separate from prepared/observed-unsettled effect-journal obligations. It must never infer commitments/deadlines/provenance, grant authorization, or trigger redispatch.
- Before implementation, verify journal record schema/linkage and locate existing valid-snapshot test fixtures. The query must preserve store revision, privacy projection, discrepancy/UNKNOWN semantics, no-mutation guarantees and explicit output bounds. Missing/corrupt state must not appear as an empty successful inventory.
- This contract is an 🔵 EXTENSION candidate, not an implementation claim. No runtime code/tests changed; no CI PASS is claimed for this documentation commit.
- Canonical status unchanged: M0 `INCOMPLETO`; authorization `NOT_EVALUATED`; legitimate root `PENDING/UNKNOWN`; protected effects `STOP`.


## M0 — initial Open Loops query implementation — 2026-10-23

- Implemented `loadNexoOpenLoops(continuityPath)` in `src/nexo/application/continuity-queries.mjs` and exported it from the narrow application API. This is a read-only projection from one validated continuity revision, not a new task ledger.
- Output keeps non-completed mission/step summaries separate from `prepared` and `reconciled_observed` journal obligations; `settled_observed` is excluded. Target/context payloads are not returned. The query always reports `authorization: NOT_EVALUATED` and `dispatchAttempted: false`.
- Projection is capped at 1,000 total mission/step/obligation items. Exceeding the cap blocks rather than silently truncating. An unresolved journal row without mission/step/action linkage returns `NEXO_OPEN_LOOPS_JOURNAL_LINKAGE_UNKNOWN`; missing store remains blocked and is not initialized.
- Added `tests/nexo/open-loops-query.test.mjs` and included it in `npm test`; updated `tests/nexo/entrypoint.test.mjs` to preserve the exact narrow export contract.
- Regression scope includes: missing-store non-creation, required path, same-revision output, distinct journal status classes, private target omission, unchanged file bytes/mtime, deterministic repeated result and UNKNOWN on malformed unresolved-journal linkage.
- Source changes were made through GitHub connector. No local test execution was available in this workflow. **CI on the final code+test SHA is required before this capability is called verified.** Do not claim PASS until workflow completion is observed for that exact SHA.
- CLI exposure is deferred; no actual caller currently requires it. No scheduler, queue, task registry, new identity or authority mechanism was added.
- Canonical status unchanged: M0 `INCOMPLETO`; authorization `NOT_EVALUATED`; legitimate root `PENDING/UNKNOWN`; protected effects `STOP`.


# CHECKPOINT — RECOMENDACIÓN CONSOLIDADA D0 (2026-10-23)

El propietario pidió recomendación técnica sobre las subdecisiones de raíz de instancia. Se añadió al contrato una combinación recomendada: CLI `--root` y API con instancia validada; sin env var inicialmente; raíz inexistente rechazada salvo bootstrap explícito; admisión cross-process reusable manteniendo locks per-store hasta probar compatibilidad; dry-run y corte verificable sin merge/dual-write/borrado automático; `realpath` con límites de symlink/mount declarados; fail-closed ante timeout/ownership/release inciertos; sin fallback silencioso de paths legacy.

Documento: [NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md](BUILD/NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md).

Esto es una recomendación del consultor, no una afirmación de que el propietario haya aceptado cada subdecisión. D1 continúa abierto: no hay matriz exhaustiva de callers con evidencia guardada. Runtime, tests y workflows siguen SIN CAMBIOS. Estado canónico: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.


# CHECKPOINT — BARRIDO REMOTO DE MÓDULOS PRODUCTIVOS (2026-10-23)

Se inspeccionaron los 44 módulos actuales src/nexo/**/*.mjs|js y scripts/nexo*.mjs|js desde el árbol recursivo de la rama. Confirmaciones: el CLI padre usa --continuity para consultas/previews; el child de Chronicle usa --continuity y --chronicle; application append construye ambos stores por rutas separadas; queries y continuity-service acceden directamente a stores; repair/dispatch/settlement/verification son consumidores indirectos. El barrido no encontró otras coincidencias literales en el resto de esos módulos.

Evidencia, tree SHA, blobs y limitaciones en BUILD/NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md, sección 13.

D1 continúa ABIERTO: no equivale a rg en checkout completo, no incluye todos los archivos fuera de esos árboles, no clasifica exhaustivamente alias/imports dinámicos y aún no hay test automatizado de no-bypass. Solo se muestrearon 10 archivos de tests. Runtime, tests y workflows SIN CAMBIOS. Estado canónico: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.


# CHECKPOINT — CONTRATO PROPUESTO DE ADMISIÓN POR INSTANCIA (2026-10-23)

Revisados los stores actuales: Chronicle y Continuity duplican locks per-store pero difieren en release failure (Continuity reintenta y mantiene cuarentena local por ruta; Chronicle no implementa la misma política). loadCurrent() no toma lock per-store; lock-deadline usa performance.now() con default 2000 ms, y un deadline absoluto no puede transportarse entre procesos.

Recomendación registrada en sección 14 del contrato de raíz: añadir una capa exclusiva de admisión por raíz canónica, mantener locks per-store inicialmente, orden fijo raíz→store, adquisición en una única frontera, sin reentrada, sin recuperación automática de stale locks y sin atribuir autoridad al lock. Códigos propuestos incluyen NEXO_INSTANCE_LOCK_STATE_UNKNOWN, NEXO_INSTANCE_LOCK_STALE_RECOVERY_REQUIRED y NEXO_INSTANCE_LOCK_ACQUISITION_TIMEOUT. No son todavía API pública definitiva.

D2 sigue ABIERTO hasta documentar grafo de llamadas repair/runtime, decidir el único dueño del lock en el flujo Chronicle padre/hijo y definir pruebas de release incierto/no-bypass. Runtime, tests y workflows SIN CAMBIOS. Estado canónico: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.


# CHECKPOINT — ENTRYPOINTS Y DUEÑO DE ADMISIÓN (2026-10-23)

Se documentó el call graph actual y la frontera recomendada por entrypoint en sección 15 del contrato. Decisión de diseño recomendada: en Chronicle CLI, el proceso que ejecuta runNexoChronicleAppend (el child actual) es el único dueño del lock raíz; no adquirirlo también en un padre ni transportar deadlines monotónicos absolutos por IPC. Para consultas/previews, el comando se envuelve en la API de instancia; helpers internos reciben contexto admitido. Las funciones de reparación mantienen acceso a stores, pero la integración runtime está actualmente bloqueada por NEXO_M0_OPTION_A_EFFECT_EXCLUDED; no reactivarla.

D2 sigue ABIERTO hasta completar matriz de callers indirectos y pruebas de lock/release/no-bypass. No se ha implementado runtime. Estado canónico sin cambios: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.



# CHECKPOINT — CONTRATO DE RESULTADOS DE ADMISIÓN (2026-10-23)

Se añadió la sección 16 al contrato de raíz de instancia: precedencia entre resultado de negocio y admisión; semántica de liberación incierta; códigos candidatos internos; reglas de no repetición automática; matriz de pruebas de contención, owner corrupto/stale, release failure, no-bypass y exclusión de repair/runtime. Los códigos y la forma interna siguen siendo propuestas, no API pública definitiva.

D2 sigue ABIERTO: falta cotejar consumidores de resultados, convertir la matriz en pruebas y completar el inventario reproducible de callers indirectos/no-bypass. D1 también ABIERTO: el barrido remoto previo no equivale a búsqueda exhaustiva en checkout local. No se cambiaron runtime, tests ni workflows. Estado canónico: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.

Fuente: [Contrato de raíz de instancia y plan de migración](BUILD/NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md).



# CHECKPOINT — COMPATIBILIDAD DE RESULTADOS Y CALLERS INDIRECTOS (2026-10-23)

Se añadió la sección 17 del contrato tras leer los resultados existentes de continuity queries, Chronicle append, continuity-service, API de aplicación, chronicle-effect, owner-backed-runtime y los módulos repair/runtime. Se documenta que las consultas tienen estados de negocio propios (`loaded/not_found/blocked`), Chronicle preserva `completed/blocked/conflict/unknown/observed/invalid` y el gate de repair runtime devuelve `NEXO_M0_OPTION_A_EFFECT_EXCLUDED`. El wrapper futuro no debe borrar incertidumbre ni convertir admisión en autorización.

La pasada redujo riesgo de incompatibilidad, pero no completa la matriz: falta rastreo reproducible de todos los callers de factories/owners/adapters y test de no-bypass. D1 y D2 continúan ABIERTOS. No se cambiaron runtime, tests ni workflows. Estado canónico: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.



# CHECKPOINT — MATRIZ DE CALLERS Y NUEVA ENTRADA DIRECTA (2026-10-23)

La sección 18 del contrato registra una matriz reproducible a partir del árbol Git recursivo de la rama (`truncated=false`, tree SHA `cbf0a28c4c31ee1c0be55ad40f76e361d6152893`, 3,019 entradas, 188 ficheros JS/MJS/CJS). Hallazgo importante: `scripts/assistants.mjs` abre `openNexoContinuityOwner` directamente, registra misiones y persiste Continuity, learning memory y estado de entorno. Migrar únicamente los CLIs `nexo` no bastaría. El flujo compuesto no es una transacción entre ficheros.

La matriz cubre CLI/status/preview, Chronicle append, application API, mission request preview, assistants, continuidad facade/service, stores, Chronicle adapter, owner-backed runtime, runtime/simulation adapter, repair helpers y el gate de repair. El inventario es más amplio pero todavía no prueba cierre semántico exhaustivo de los 188 ficheros ni todos los imports dinámicos/reexports.

D1 y D2 continúan ABIERTOS. Próximo: rastrear imports de `nexo-continuity.mjs`, owner constructor, APIs con rutas y adaptadores/runtime; resolver explícitamente el destino de `scripts/assistants.mjs`; diseñar test de arquitectura/no-bypass y terminar el protocolo de migración. Runtime, tests y workflows sin cambios. Estado canónico: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.



# CHECKPOINT — FRONTERA ASSISTANTS / LÚMINA Y NO-BYPASS (2026-10-23)

La sección 19 registra que `scripts/assistants.mjs` configura de forma independiente `NEXO_STATE_PATH`, `NEXO_LUMINA_MEMORY_PATH` y `NEXO_CONTINUITY_PATH` (blob `d31c6dba86159ee0403f0cc1c236b89863e4d5cb`, líneas 19–25 y 47–54). La recomendación es tratarlo como integración compuesta Lúmina+Nexo: no mover automáticamente world-state ni memoria Lúmina al root Nexo, no declarar transacción entre archivos y definir qué suboperación Nexo queda bajo admisión. No se implementó.

Las búsquedas de código del conector devolvieron cero resultados para símbolos que sí existen en fuentes revisadas; esto es limitación de búsqueda, no ausencia de callers. D1 sigue OPEN hasta cierre reproducible del call graph y prueba de arquitectura/no-bypass. D2 sigue OPEN hasta contrato, compatibilidad y pruebas de lock. Runtime/tests/workflows sin cambios. Estado canónico: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.


# CHECKPOINT — ALCANCE REAL DEL TEST DE ARQUITECTURA (2026-10-23)

Lectura directa de `tests/nexo/entrypoint.test.mjs` (blob `ff1bd2e9d292e21e00049b354249aee684837bbc`) confirma que ya existe un guard estático de imports/reexports, pero solo parte de `scripts/nexo.mjs` y `scripts/nexo-chronicle-session.mjs`. Comprueba la API estrecha y evita acoplamiento transitivo con el runtime de compatibilidad/Lúmina; no exige raíz canónica ni bloquea APIs de rutas independientes. De hecho, sus assertions actuales fijan `--continuity` y `--chronicle` como entradas aceptadas.

`tests/nexo/assistants-runtime-cli.test.mjs` (blob `2c4ffb83e3bb849ac35ec381b268ef4f74a13225`) confirma la exclusión conductual de repair (`NEXO_M0_OPTION_A_EFFECT_EXCLUDED`), pero también configura explícitamente los tres paths independientes; no demuestra admisión por root. `scripts/nexo.mjs` delega Chronicle al proceso hijo mediante `spawnSync`, por lo que ese hijo debe ser el único dueño de la futura admisión.

Corrección precisa del estado previo: sí hay guard de arquitectura parcial; falta el guard distinto de root/no-bypass, con lista completa de entradas productivas y contrato separado para `scripts/assistants.mjs` (integración compuesta Nexo+Lúmina). No se cambiaron runtime/tests/workflows. D1/D2 OPEN; M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.


# CHECKPOINT — D3: CONTRATO PÚBLICO DE INSTANCIA Y FRONTERA ASSISTANTS (2026-10-23)

Se propuso el contexto único de instancia: raíz explícita y validada; paths Chronicle/Continuity derivados internamente; contexto de admisión no falsificable por un booleano; operaciones completas dentro de una frontera común; helpers sin reentrada. CLI inicial recomendada: \`--root\`, sin env override, raíz existente obligatoria y sin bootstrap implícito. Chronicle pasa solo la raíz al child, que es dueño del lock.

Se fijó propuesta explícita para \`scripts/assistants.mjs\`: integración compuesta; world-state y memoria Lúmina quedan fuera de la raíz Nexo en esta fase; solo la suboperación Continuity puede entrar a través de la API de instancia. No se promete atomicidad entre ficheros y \`NEXO_CONTINUITY_PATH\` no será override productivo del modo root. La exclusión \`NEXO_M0_OPTION_A_EFFECT_EXCLUDED\` permanece intacta.
Se añadieron gates de inventario, API, lock, no-bypass, concurrencia, migración, seguridad y CI al contrato. Esto avanza el diseño pero no cierra D1/D2/D3: faltan cierre reproducible de callers, semántica probada de lock/canonicalización y decisión de compatibilidad de assistants. Runtime, tests y workflows sin cambios. Estado canónico: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.


# CHECKPOINT — HECHOS DE LOCK DE LOS STORES (2026-10-23)

La lectura directa confirma que loadCurrent() en ambos stores lee/clona sin adquirir lock per-store; openNexoContinuityOwner() puede leer, inicializar solo si está permitido y releer. La admisión raíz debe cubrir desde antes de la primera lectura, incluidas consultas. Chronicle y Continuity tienen locks duplicados con diferencias en release; conservarlos inicialmente. performance.now() es local al proceso: el child Chronicle debe crear su propio deadline a partir de una duración. Las lecturas normales no deben activar inicialización vacía ni proyección legacy. Repair sigue excluido por NEXO_M0_OPTION_A_EFFECT_EXCLUDED. Se documentaron pruebas de admisión antes de loadCurrent, no reentrada, release incierto, propiedad única del child y ausencia de inicialización implícita. D1/D2/D3 OPEN; runtime/tests/workflows sin cambios; estado canónico sin cambios.


# CHECKPOINT — MATRIZ DE FRONTERAS Y CANONICALIZACIÓN (2026-10-23)

Se registró una matriz con SHA de los entrypoints CLI, child Chronicle, append de aplicación, queries, export de Continuity, assistants y factories de stores. Hallazgos: el CLI principal usa API orientada a rutas; el child llama al append; append construye los dos stores y abre owner directamente; las queries construyen stores por ruta; assistants abre owner a través del wrapper de compatibilidad. Son fronteras directas verificadas, no prueba aún de todos los callers indirectos.

Decisión propuesta de canonicalización: raíz existente y directorio obligatorio; realpath antes de derivar filenames fijos; aliases por symlink convergen a la misma ruta canónica; rutas legacy independientes se rechazan en modo root; lectura normal no crea stores ni snapshots; lock reservado con estado desconocido/corrupto falla cerrado y nunca se borra automáticamente. Limitaciones explícitas: no se afirma protección contra procesos locales hostiles, TOCTOU, aliases de montaje, hardlinks o filesystem de red.

El buscador de código devuelve cero incluso para símbolos conocidos existentes, por lo que sus resultados negativos no sirven para probar ausencia. D1 sigue OPEN hasta cerrar callers indirectos, scripts de package y procesos hijo. D2/D3 OPEN. Runtime/tests/workflows sin cambios; estado canónico sin cambios.


# CHECKPOINT — PACKAGE ENTRYPOINTS Y REPAIR (2026-10-23)

El package manifest expone `nexo` (`node scripts/nexo.mjs`) y `assistants` (`node scripts/assistants.mjs`) como comandos de producción. Su script de test ejecuta una suite serial amplia con pruebas de bootstrap, stores, runtime, entrypoints, Continuity, crash cuts de repair y Open Loops. Estos comandos quedan incluidos en el inventario de entrypoints.

`nexo-runtime-session.mjs` mantiene el gate `NEXO_M0_OPTION_A_EFFECT_EXCLUDED`. Los módulos dedicados de repair conservan rutas capaces de persistir estado del entorno; se clasifican como herramientas internas/bloqueadas, no como operaciones de instancia autorizadas automáticamente. Root admission no autoriza repair. D1/D2/D3 siguen abiertos; sin cambios en runtime ni tests.


# CHECKPOINT — EXISTING TEST CONTRACTS AND FALSE FRIEND (2026-10-23)

`src/nexo/application/index.mjs` expone un API estrecho, pero las consultas persistentes aún son orientadas a rutas. `tests/nexo/entrypoint.test.mjs` recorre imports/reexports y protege aislamiento arquitectónico; también verifica append, replay, status y plan. Acepta explícitamente `--continuity`/`--chronicle`, por lo que no prueba admisión por raíz ni ausencia de bypass. La migración debe ampliar este guard y preservar sus invariantes: replay no redispatcha; status/plan no mutan bytes; previews tienen `persisted:false` y `dispatchAttempted:false`; autorización sigue `NOT_EVALUATED`; append conserva su operación Chronicle permitida.

`tests/nexo/root-bootstrap-protocol.test.mjs` verifica un vector de firma P-256 y rechazos de mensaje/firma alterados; no prueba raíces de filesystem ni locks. No contarlo como evidencia de root admission. Los parsers actuales aún no aceptan `--root`; el padre reenvía argumentos al child, que acepta rutas independientes. Debe diseñarse el modo root-only y el rechazo de opciones mezcladas/duplicadas antes de abrir stores. No se ejecutaron tests en este pase; solo lectura de fuentes y documentación.


# CHECKPOINT — TRAZA CLI Y PROCESOS HIJOS (2026-10-23)

`scripts/nexo.mjs` ejecuta consultas/previews dentro del proceso, pero delega Chronicle append mediante `spawnSync` a `scripts/nexo-chronicle-session.mjs`, reenviando argumentos. En append, el child debe ser el único dueño del lock de raíz; consultas/previews también requieren admisión antes de leer snapshots. El parser child aún acepta rutas independientes y no `--root`.

La suite de entrypoint invoca status, plan, misión y preview con `--continuity`, y append/replay con rutas independientes de Continuity y Chronicle. La migración debe probar cada familia de comandos con root, rechazar combinaciones/duplicados antes de abrir stores y conservar envelopes y garantías de no mutación.

`assistants` es un comando compuesto separado: usa `NEXO_STATE_PATH`, `NEXO_LUMINA_MEMORY_PATH`, `NEXO_CONTINUITY_PATH`, abre Continuity vía `nexo-continuity.mjs` y contiene `--nexo-repair-once`. No declararlo root-managed hasta enrutar Continuity por una operación de instancia explícita. Simulación y memoria Lúmina permanecen fuera de la raíz Nexo. Repair sigue excluido por `NEXO_M0_OPTION_A_EFFECT_EXCLUDED`; root admission no concede permiso de repair. Inspección documental solamente; no se ejecutaron tests ni se cambiaron archivos runtime/tests/workflows.

## Actualización NCS — 2026-10-23 — CLI y contratos de resultado

**Estado:** diseño de raíz de instancia sigue OPEN. D1/D2/D3 no están cerrados. No se modificó runtime, tests ni workflows; no se ejecutaron pruebas en esta revisión.

Se inspeccionaron directamente `scripts/nexo.mjs`, `scripts/nexo-chronicle-session.mjs`, `src/nexo/application/index.mjs`, `src/nexo/application/chronicle-append.mjs`, `package.json` y `tests/nexo/entrypoint.test.mjs`.

Hallazgos que deben condicionar la implementación:
- Comandos actuales: `status`, `mission-status`, `mission-plan`, `mission-draft-preview`, `mission-request-preview`, `chronicle-append`. El contrato actual usa rutas heredadas; `--root` aún no existe.
- Consultas/vistas previas operan en el proceso principal. Chronicle append se delega con `spawnSync` a `nexo-chronicle-session.mjs`; el hijo debe poseer el root admission lock para append y el padre no debe mantener el mismo lock.
- La API de aplicación es estrecha (siete casos de uso concretos), no un despachador genérico.
- Las pruebas de entrada protegen exportaciones, imports estáticos y compatibilidad de varios resultados; no demuestran todavía root admission, bloqueo global ni rechazo de rutas mixtas. La prueba de bootstrap con nombre similar cubre vectores P-256, no filesystem locks.
- Preservar `authorization: NOT_EVALUATED`, `dispatchAttempted:false` en bloqueos pre-despacho, salidas JSON sanitizadas y distinción entre resultado de negocio y resultado de admisión.
- Las pruebas negativas propuestas están registradas en `BUILD/NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md`.

**Próximo paso:** cerrar la matriz exacta de resultados/códigos de salida y el inventario de bypasses (incluyendo `assistants.mjs`, reexportaciones, importaciones dinámicas y creación de procesos hijos). Después cerrar D1/D2/D3 en diseño. No comenzar cambios de runtime antes de esas puertas.


### Caller adicional confirmado — `assistants.mjs` (2026-10-23)

La auditoría directa confirma que `scripts/assistants.mjs` abre Continuity por `openNexoContinuityOwner`, registra una misión, escribe memoria Lúmina y persiste el estado del mundo mediante rutas configurables por variables de entorno. Es una vía de persistencia separada de la CLI estrecha `nexo`; no debe declararse root-managed sin una decisión e integración explícitas. El gate de reparación sigue devolviendo `NEXO_M0_OPTION_A_EFFECT_EXCLUDED`, pero eso no elimina los otros efectos del comando.

**Consecuencia:** D1 sigue OPEN hasta inventariar todos los callers/bypasses. No envolver todo `assistants` en un lock por intuición; decidir primero alcance y límites multi-store. Estado de raíz legítima y autorización no cambia.


### Hallazgo de store: lecturas no bloqueadas (2026-10-23)

Los métodos `loadCurrent()` de Continuity y Chronicle leen el documento sin adquirir los locks de mutación. Las consultas de aplicación usan directamente esas lecturas. Por tanto, la admisión de instancia debe rodear cada operación completa en la frontera superior, antes de la primera lectura persistida; no basta con añadir un lock a las escrituras. Evitar adquisición recursiva dentro de helpers y mantener los locks de stores como capa distinta hasta probar compatibilidad. D2 sigue OPEN.


### Segundo caller de Continuity confirmado — `scripts/simulate.mjs` (2026-10-23)

El comando `simulate` también abre `openNexoContinuityOwner` con `.nexo-continuity.json`, `legacyMemory` y posible inicialización, además de persistir por separado el estado del mundo. Su lock local protege el world state y tiene semántica de recuperación distinta; no es un root lock. D1 debe decidir explícitamente si `simulate` se excluye de operaciones Nexo o se integra mediante API de instancia. D1 sigue OPEN.


### Candidato de diseño D1 (pendiente, no implementado)

Recomendación: desacoplar `simulate` de Continuity para que no inicialice Nexo incidentalmente; mantener `assistants` como generador de misión candidata, pero canalizar lectura/escritura de Continuity mediante API de instancia, con revisión condicional y sin mantener root lock durante análisis Lúmina. No mezclar world state ni memoria Lúmina con la raíz. Esto sigue siendo propuesta; D1/D2/D3 continúan OPEN.


### Migración implícita confirmada (2026-10-23)

La prueba `tests/nexo/continuity-migration.test.mjs` confirma que `openNexoContinuityOwner({ legacyMemory })` puede migrar memoria legacy al store canónico. Por eso `simulate` y `assistants` pueden causar bootstrap/migración incidental al abrir Continuity. La migración debe ser explícita y pasar por admisión. `nexo-repair-entrypoint.mjs` es helper importable, no CLI; el gate productivo de reparación sigue bloqueado por `NEXO_M0_OPTION_A_EFFECT_EXCLUDED`.


### Matriz de errores CLI completada como documentación (2026-10-23)

El contrato ahora registra los códigos exactos de parseo por comando y los errores de la sesión hija Chronicle, además de la diferencia entre error de parseo, resultado semántico `not_found`, fallo de admisión y fallo de inicio del proceso hijo. Sigue siendo documentación de compatibilidad; no se ha implementado `--root` ni se han ejecutado pruebas.


### Bypass adicional: sesión Chronicle ejecutable directamente

`scripts/nexo-chronicle-session.mjs` tiene guardia de ejecución directa y acepta rutas `--continuity`/`--chronicle` más flags de inicialización. Por tanto, no basta con proteger el padre `scripts/nexo.mjs`: el hijo debe exigir `--root`, derivar rutas internas y adquirir el root lock antes de cualquier lectura. D1/D3 siguen OPEN.


### Matriz de no-bypass de producción documentada

El contrato identifica ocho superficies: CLI principal, hijo Chronicle ejecutable directamente, `assistants`, `simulate`, API pública de aplicación path-based, reexport de continuidad, fábricas de store y helpers de reparación. Se definió condición verificable para D1: grafo de callers completo, rutas path-based fuera de la API de producción y pruebas arquitectónicas que incluyan el hijo directo y los flujos legacy. D1 permanece OPEN hasta cumplirlo.


### Hueco D3: symlink de store puede escapar de la raíz

Canonicalizar la raíz no evita que un nombre reservado como `continuity.json` sea un symlink hacia fuera. D3 debe decidir y probar que los stores existentes sean archivos regulares y no symlinks, y que el lock de raíz no sea un symlink/objeto inesperado. Esto no afirma resistencia a TOCTOU hostil. D3 sigue OPEN.


### Candidato D2: root lock como directorio reservado

La recomendación concreta es `<root>/.nexo-instance.lock/` creado por `mkdir` atómico, con `owner.json` que contenga solo PID, token y marca temporal. Owner corrupto/desconocido y lock stale fallan cerrados; nunca se borra stale automáticamente; la liberación exige comprobar el token. Sigue pendiente de aprobación/pruebas, D2 OPEN.


### D2 lock candidate refinements

Se documentó como candidato (no aprobado) un presupuesto relativo de 2000 ms, polling de 10 ms, stale tras 60 s + PID no vivo, sin borrado automático, lectura limitada de owner y una sola limpieza adicional en liberación con cuarentena local si persiste incertidumbre. D2 sigue OPEN hasta pruebas reales de concurrencia/fallos.


### Censo estático externo parcial (2026-10-23)

Snapshot de árbol no truncado: `6c5ad80d49bb592f0d6d1f5e6ab161d489731241` (3.019 entradas, 188 JS/MJS/CJS). Se revisaron los 13 scripts y los 45 archivos JS/MJS/CJS de `src/` fuera de `src/nexo/`. Los callers directos externos encontrados se concentran en `nexo.mjs`, el hijo Chronicle, `simulate.mjs`, `assistants.mjs` y el reexport `nexo-continuity.mjs`; `src/assistants/memory.js` contiene datos legacy en memoria, no apertura directa de stores. Esto no cierra D1: falta un allowlist arquitectónico probado y revisar todos los módulos internos path-based.


### D2: decisión de lock primitivo todavía abierta

Se identificó una tensión explícita: conservar los locks actuales porque no son equivalentes versus evitar una tercera implementación duplicada. La recomendación es preparar caracterización/regresión de ambos y comparar una primitiva compartida con adaptadores; no refactorizar ni duplicar sin decisión explícita. D2 sigue OPEN.


### Caracterización comparativa de locks de stores registrada

Se documentó una matriz basada en `continuity-store.test.mjs` y `chronicle-store.test.mjs`: esquema owner distinto, stale/corrupt fail-closed, timeout estructurado, release retry/quarantine diferente y lecturas sin lock. Antes de elegir primitiva compartida, caracterizar resultados exactos y bytes persistidos. D2 sigue OPEN.


### Censo de referencias Nexo en aplicación ampliado — 2026-10-23

Se revisaron los 34 módulos de `src/nexo/`, complementando los 13 scripts y 45 archivos JS/MJS/CJS de `src/` fuera de `src/nexo/`. El inventario clasifica ocho grupos: CLI principal, hijo Chronicle directo, API de aplicación path-based, servicios/stores filesystem, owner/runtime en memoria, adaptadores/efectos, memoria legacy y comandos compuestos, y módulos de pueblo/aldea/mundo/vendor visual.

Hallazgo clave: los módulos de pueblo/aldea y los entrypoints visuales no muestran apertura directa de stores Nexo; `src/assistants/memory.js` mantiene datos `memory.nexo` en memoria, pero los callers externos de persistencia siguen siendo `assistants.mjs`, `simulate.mjs`, el hijo Chronicle y la CLI principal. Dentro de Nexo, `application/**`, `continuity-service.mjs` y las fábricas de store aún aceptan rutas directas. El censo define puntos conocidos, pero no prueba no-bypass hasta añadir un allowlist de imports/callers de producción y tests arquitectónicos.

El blob `src/three.core.js` existe (1.403.455 bytes); el fetch textual vacío no significa archivo ausente. Se excluyen vendor Three.js y coincidencias léxicas como `transmission` de las referencias Nexo. Censo ampliado solo documental; D1/D2/D3 siguen OPEN; sin cambios de runtime/tests/workflows ni ejecución de pruebas.


### Artefacto de censo completo preservado como archivo independiente — 2026-10-23

Para que el inventario no dependa solo de este resumen ni de un chat, se creó `RESEARCH/NCS_M0_NEXO_SOURCE_REFERENCE_CENSUS_2026-10-23.md`. Incluye rutas, blob SHA, tamaños y clasificación de las **13 entradas de `scripts/`, 34 módulos de `src/nexo/` y 45 archivos JS/MJS/CJS de `src/` fuera de `src/nexo/`** (92 rutas). Snapshot del árbol: commit `f105a3a6b88c372d22aed49d29ea56d2d17ade78`; árbol completo, no truncado. El archivo distingue explícitamente el censo de aplicación de los 188 archivos JS totales: no afirma que tests/tooling/fixtures hayan sido auditados como grafo completo.

Enlace: https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/RESEARCH/NCS_M0_NEXO_SOURCE_REFERENCE_CENSUS_2026-10-23.md

**Siguiente trabajo:** convertir el censo en allowlist verificable del grafo de callers/imports productivos. No repetir la revisión de los 92 archivos salvo que cambie el snapshot o aparezca evidencia concreta de omisión. D1/D2/D3 siguen OPEN; sin cambios de runtime/tests/workflows ni pruebas ejecutadas.


### Allowlist de callers productivos — borrador D1 preservado (2026-10-23)

Se creó `RESEARCH/NCS_M0_PRODUCTION_CALLER_ALLOWLIST_DRAFT_2026-10-23.md`, que convierte el censo en una propuesta de frontera: entrypoints de producción, API de instancia deseada, primitivas path-based internas, tests permitidos, grafo conocido y reglas para un test arquitectónico. También se revisaron los imports directos de los 45 tests Nexo y 50 tests fuera de `tests/nexo/`; estos últimos no mostraron imports directos de stores/API de Continuity/Chronicle. `package.json` declara como comandos de producción `nexo`, `assistants` y `simulate`; la sesión hija Chronicle sigue siendo invocable directamente aunque no sea script npm.

**Esto no cierra D1:** falta una prueba arquitectónica ejecutable que recorra imports/reexports transitivos, identifique ejecución directa y cubra `spawn`/imports dinámicos, y que falle con fixtures de bypass. No se modificó runtime/tests/workflows ni se ejecutaron pruebas.

Enlace: https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/RESEARCH/NCS_M0_PRODUCTION_CALLER_ALLOWLIST_DRAFT_2026-10-23.md


### Extensión de importaciones estáticas: 188 archivos JS/MJS/CJS (2026-10-23)

Se amplió el censo para cubrir también los 45 tests `tests/nexo/**`, los 50 tests restantes y `functions/api/capture.js`, además de los 92 archivos de aplicación ya inventariados. Los tests Nexo importan internals deliberadamente y deben estar segregados del allowlist productivo; los 50 tests fuera de `tests/nexo/` no mostraron imports directos a stores/API path-based. `package.json` confirma tres comandos productivos (`nexo`, `assistants`, `simulate`); la sesión Chronicle hija es una superficie adicional por ejecución directa.

Esto completa la revisión de imports estáticos conocidos del conjunto de 188 archivos, pero **no** prueba ausencia de imports dinámicos/computados ni cierra el grafo de seguridad. El siguiente paso sigue siendo el test arquitectónico negativo descrito en el borrador de allowlist. No se ejecutaron pruebas.


### Escaneo de imports dinámicos y procesos hijos en aplicación (2026-10-23)

Se inspeccionaron los 13 scripts, 34 módulos `src/nexo/**` y 45 módulos `src/**` externos a Nexo buscando `import(...)`, `require`, `createRequire`, `eval`, `Function`, procesos hijos y guardas directas. Único proceso hijo productivo observado: `scripts/nexo.mjs` → `spawnSync` de `nexo-chronicle-session.mjs`. Únicos guards directos relevantes: `nexo.mjs`, `nexo-chronicle-session.mjs`, `simulate.mjs`. No se encontraron imports dinámicos/require/eval en scripts ni en `src/nexo/**`; el único import dinámico fuera de Nexo está en `src/three-remote.js` para cargar Three.js.

Esto reduce el alcance de mecanismos dinámicos conocidos en aplicación, pero no reemplaza una prueba arquitectónica que proteja el grafo transitivo contra cambios futuros. El resultado está registrado en el borrador de allowlist. D1 sigue OPEN; sin tests ejecutados.


### Imports dinámicos de tests clasificados como TEST_ONLY (2026-10-23)

Se clasificaron los imports dinámicos y procesos hijos de tests: los workers/CLI están en `tests/nexo/**`; el único import con URL de entorno para cargar un módulo de store está en `tests/nexo/continuity-store.test.mjs` y es un harness de prueba; imports dinámicos de memoria/society/fs pertenecen a tests. No se encontró un import dinámico de store en código de aplicación. `src/three-remote.js` usa `import(url)` exclusivamente para Three.js. La separación de tests y producción queda registrada en el allowlist borrador; D1 sigue OPEN hasta que exista la prueba arquitectónica ejecutable.


### Conflicto de secuencia D1 documentado (2026-10-23)

Se detectó un ciclo en las instrucciones previas: D1 exige un test arquitectónico ya implementado para cerrar, pero a la vez se prohíbe modificar tests hasta cerrar D1/D2/D3. Se documentó en el contrato y el allowlist una recomendación para separar `D1-DESIGN` (inventario, tratamientos, allowlist y test spec completos) de `D1-IMPLEMENTATION` (test implementado/ejecutado después de cerrar todas las puertas de diseño). No se cambia el estado a cerrado ni se implementan tests; falta aceptar/revisar esta separación. D1/D2/D3 siguen OPEN.


### Hallazgo de cobertura: 17 tests Nexo no listados en `npm test` (2026-10-23)

Comparación estática de `package.json` contra el árbol: existen 44 archivos `tests/nexo/*.test.mjs`; el script `test` invoca 27 y omite explícitamente 17, listados en `RESEARCH/NCS_M0_PRODUCTION_CALLER_ALLOWLIST_DRAFT_2026-10-23.md`. No se declara automáticamente que sea un defecto: hay que determinar por prueba omitida si la exclusión es intencional. La futura prueba arquitectónica de D1 deberá estar conectada explícitamente a la verificación requerida; no bastará con que exista como archivo.


### Punto de recuperación tras interrupciones (2026-10-23)

El trabajo se detuvo durante el censo de referencias/callers de Nexo y la sincronización de documentación. Último punto: matriz de fronteras de producción añadida al contrato de raíz de instancia; incluye CLI principal, hijo Chronicle ejecutable directamente, `assistants`, `simulate`, API de aplicación, fábricas path-based y helpers repair. La sesión hija Chronicle es un bypass real de la frontera del padre; `loadCurrent()` no adquiere locks; `simulate`/`assistants` pueden abrir o migrar Continuity incidentalmente. No se modificó runtime/tests/workflows ni se ejecutaron pruebas.

El handoff `NEXO_NCS/BUILD/NCS_MASTER_HANDOFF_NEXT_CHAT_2026-10-23_OPEN_LOOPS.md` contiene el punto de recuperación detallado y las instrucciones de continuidad. D1/D2/D3 siguen OPEN; M0 incompleto; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`. Próximo paso: recuperar/verificar el censo completo, resolver la recomendación pendiente de separar D1-DESIGN de D1-IMPLEMENTATION, y no reiniciar investigaciones antiguas.


### Reconciliación D1 de callers y alcance de admisión (2026-10-23)

Se creó el informe documental [NCS_M0_D1_CALLER_RECONCILIATION_AND_LOCK_SCOPE_2026-10-23.md](BUILD/NCS_M0_D1_CALLER_RECONCILIATION_AND_LOCK_SCOPE_2026-10-23.md), commit `254cd885637576ef997a5a389d65a6b645ab3f62`. Consolida la matriz de CLI padre/hijo, APIs de aplicación, factories/owner, `assistants`, `simulate`, repair y tests; registra blobs de fuentes inspeccionadas, alcance de la sección crítica, especificación mínima de test arquitectónico y orden de trabajo D1/D2/D3.

Hallazgo adicional confirmado en fuente: `assistants.mjs` carga estado del mundo, abre Continuity con `legacyMemory`, registra misión, escribe memoria Lúmina y después persiste estado del mundo; no hay atomicidad conjunta. `simulate.mjs` mantiene un lock separado para world state con recuperación stale distinta y puede abrir/inicializar Continuity. Se recomienda excluir simulación de la persistencia ordinaria de Nexo hasta definir una operación explícita; no reutilizar su lock como admisión de instancia.

Estado sin cambio: D1/D2/D3 OPEN; M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP. Esta revisión fue documental: sin cambios de runtime/tests/workflows y sin ejecución de tests/CI. El censo de callers sigue siendo parcial hasta cerrar el grafo con una prueba arquitectónica.


### Matriz D0/D2/D3 de decisiones preparada — 2026-10-23

Se creó [NCS_M0_D0_D2_D3_DESIGN_DECISION_MATRIX_2026-10-23.md](BUILD/NCS_M0_D0_D2_D3_DESIGN_DECISION_MATRIX_2026-10-23.md), commit documental `f352f7019b045d663bc8748d5173107827923f05`. Reduce las decisiones abiertas a contratos y criterios verificables: interfaz/precedencia de raíz, bootstrap, symlinks/alias, migración legacy, tratamiento de `simulate` y `assistants`, frontera path-based, alcance/orden del lock, errores de lock, proceso hijo Chronicle, cutover/rollback y límites de garantía.

La matriz separa hechos observados de recomendaciones y decisiones que corresponden al propietario. **No se considera aprobación de ninguna subdecisión**; en particular, separar `D1-DESIGN` de `D1-IMPLEMENTATION` sigue pendiente. No se modificó runtime/tests/workflows ni se ejecutaron tests/CI. D0/D1/D2/D3 siguen OPEN; M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.


### Caracterización estática de locks — 2026-10-23

La matriz [NCS_M0_D0_D2_D3_DESIGN_DECISION_MATRIX_2026-10-23.md](BUILD/NCS_M0_D0_D2_D3_DESIGN_DECISION_MATRIX_2026-10-23.md) fue ampliada con la lectura directa de `continuity-store.mjs` y `chronicle-store.mjs`. Confirmado: ambos usan lock por-store, token y fail-closed para estado incierto; no son intercambiables. Continuity registra fallos persistentes de release, reintenta una vez y puede informar `released_after_retry`; Chronicle devuelve fallo tras un intento y no presenta el mismo registro persistente. El test de bootstrap existente es solo vector software, no raíz legítima ni integración hardware.

Esto refuerza la recomendación de no unificar los locks por extracción mecánica y diseñar admisión raíz como contrato separado. Análisis estático únicamente: no se ejecutaron tests/CI ni se modificó runtime/tests/workflows. D0/D1/D2/D3 OPEN; M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.


### Revalidación exacta de callers del wrapper Continuity — 2026-10-23

Se actualizó el ledger D1 tras consultar de nuevo el árbol exacto de ncs-clean-architecture (`fc546b0e998abcecafb44ead2b2ae9dd1222d539`, `truncated=false`, 2.982 entradas). El scan de `scripts/nexo-continuity.mjs` confirma dos callers de producción en el repositorio: `scripts/assistants.mjs` y `scripts/simulate.mjs`. La ruta de Chronicle es independiente: `scripts/nexo.mjs` lanza el hijo ejecutable `scripts/nexo-chronicle-session.mjs`; el hijo llama a la API pública de append; `chronicle-append.mjs` crea ambas factories path-based; `continuity-queries.mjs` accede directamente a Continuity.

Documento actualizado: `NEXO_NCS/BUILD/NCS_M0_D1_CALLER_LEDGER_AND_ARCHITECTURE_TEST_SPEC_2026-10-23.md`, commit `6512851d57f785c3e056e6c7774d4c4e22eb244d`, blob `93020e104345a9794ab5d70ade09323622b85371`. Handoff actualizado: `NEXO_NCS/BUILD/NCS_MASTER_HANDOFF_NEXT_CHAT_2026-10-23_OPEN_LOOPS.md`, commit `edc0021ca754453bb67db9502238ba7053821308`, blob `d788d7d88fbe556313d0f5bd5fe2050e112f3411`.

Este scan cierra únicamente la pregunta estrecha de imports actuales del wrapper dentro de los archivos de producción inspeccionados. No prueba ausencia de consumidores externos, carga dinámica/computada ni otros bypasses path-based. D1-DESIGN sigue OPEN; no se modificó runtime/tests/workflows y no se ejecutaron tests/CI. Estado canónico: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.

### Paquete de decisión del propietario D0/D1 — 2026-10-23

Nuevo documento: `NEXO_NCS/BUILD/NCS_M0_OWNER_DECISION_PACKET_D0_D1_SEQUENCE_2026-10-23.md`.
Commit de creación: `5f9aa9e75864145b13bafdc271131662fadfa7b6`.
URL: https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_OWNER_DECISION_PACKET_D0_D1_SEQUENCE_2026-10-23.md

Consolida, sin convertirlas en decisiones aprobadas, las cuatro subdecisiones D0 (interfaz/root, bootstrap, alias/symlinks, legacy/migración), la recomendación D1-S0 de separar diseño e implementación, y disposiciones propuestas para CLI, hijo Chronicle, queries, factories, assistants, simulate y repair. Distingue hechos de fuente, recomendación, riesgo y evidencia de cierre.

El paquete es documental. Runtime/tests/workflows sin cambios; tests/CI no ejecutados. M0 INCOMPLETO; D0/D1/D2/D3 OPEN; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP. La instrucción general de continuar no se interpreta como aprobación de las decisiones de diseño.

### Reconciliación contractual D2/D3 — 2026-10-23

Nuevo documento: `NEXO_NCS/BUILD/NCS_M0_D2_D3_CONTRACT_GAP_RECONCILIATION_2026-10-23.md`.
Commit de creación: `9b483a083c2c2b0bfd645caf9e5e77d3572826ef`.
URL: https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_D2_D3_CONTRACT_GAP_RECONCILIATION_2026-10-23.md

El análisis separa cinco temas D2: alcance de snapshots, exclusiones constitucionales, ownership de admisión del hijo Chronicle, lock raíz independiente vs primitiva compartida, y stale/timeout/release incierto. Para D3 concreta inventario por instalación, dry-run, copia/verificación, cutover explícito, rollback cuando el destino ya recibió escrituras y política de symlinks en stores internos.

Se mantiene la distinción: admisión no es autoridad; lock no es cuota de heap/disco; PID no es identidad criptográfica; rollback no puede copiar hacia atrás ni fusionar automáticamente datos posteriores al cutover. D2/D3 OPEN; D0/D1 OPEN; M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos STOP. Documento solo analítico: runtime/tests/workflows sin cambios; tests/CI no ejecutados.

### Cross-check contractual D0/D1/D2/D3 — 2026-10-23

Nuevo documento: `NEXO_NCS/BUILD/NCS_M0_D0_D1_D2_D3_CROSS_CONTRACT_CHECKPOINT_2026-10-23.md`.
Commit de creación: `8eb093131b8e4395cae95303e519691463fef31f`.
URL: https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_D0_D1_D2_D3_CROSS_CONTRACT_CHECKPOINT_2026-10-23.md

El cross-check no encontró contradicciones inevitables entre las propuestas escritas, pero sí añadió un hueco concreto en D3: los writers legacy actuales no adquieren el nuevo lock de instancia. La copia puede quedar obsoleta si siguen escribiendo durante migración. Propuesta (pendiente): quiescencia explícita de writers legacy, huellas de origen antes/después de copiar y abortar cutover si la fuente cambia. Si no se puede garantizar o detectar esa concurrencia, migración UNKNOWN/BLOCKED.

No es aprobación de la propuesta ni implementación. D0/D1/D2/D3 OPEN; M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP. Runtime/tests/workflows sin cambios; tests/CI no ejecutados.

### D3 plan ampliado: quiescencia de writers legacy — 2026-10-23

Se añadió la sección 9 a `NEXO_NCS/BUILD/NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md` para hacer explícito el riesgo de writers legacy concurrentes durante copia/migración.
Commit: `036c877e97475aa1489cc83d70f05c48e7fa8b9f`.
Blob: `bac9493af98c3f86001e323dab153bdee78b5f31`.
URL: https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md

Propuesta pendiente: quiescencia de writers legacy, huellas/hash antes de copiar, nueva comparación antes de cutover, cancelación si el origen cambia, preservación del origen y rollback sin copiar hacia atrás/merge automático. Si la concurrencia no puede garantizarse o detectarse, migración UNKNOWN/BLOCKED. No se implementó nada.

D0/D1/D2/D3 OPEN; M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP. Runtime/tests/workflows sin cambios; tests/CI no ejecutados.

### Revisión cruzada D3 actualizada — 2026-10-23

Se actualizó `NEXO_NCS/BUILD/NCS_M0_D0_D1_D2_D3_CROSS_CONTRACT_CHECKPOINT_2026-10-23.md` para reflejar el estado real: la sección 9 del contrato de raíz ya documenta quiescencia de writers legacy, hashes/tamaños/revisiones antes y después de la copia, cancelación si cambia el origen, cutover explícito y rollback sin copia inversa ni merge automático.

Checkpoint actualizado en commit `7a704c1832506c2164f6332a63f00382d8a07597`, blob `46baf1e58b4d87554a739eb69f26bd670f8a4028`.

Esto corrige la instrucción anterior que decía que todavía faltaba incorporar esa condición al contrato. El riesgo ya está tratado documentalmente, pero no cerrado como gate: la propuesta sigue sin aprobación, no existe evidencia de procedimiento operacional ejecutado y la quiescencia solo controla procesos cooperantes. Siguiente tarea: precisar qué evidencia operacional permitiría declarar que no quedan writers legacy activos y cómo se cancela de forma fail-closed si no puede demostrarse.

Estado sin cambios: D0/D1/D2/D3 OPEN; M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP. Runtime/tests/workflows sin cambios; tests/CI no ejecutados.

### D3 — protocolo propuesto de evidencia de quiescencia legacy — 2026-10-23

Se creó `NEXO_NCS/BUILD/NCS_M0_D3_LEGACY_WRITER_QUIESCENCE_EVIDENCE_PROTOCOL_2026-10-23.md` (commit `2fdde9d9f7df9a25a9c6bdf01d1e3ad1d1cab1a9`). Define criterios propuestos para inventario de writers/launchers, suspensión de sesiones y relanzamientos, inspección de procesos, huellas de fuente antes/después, cancelación fail-closed y evidencia mínima. Explicita que una captura de procesos y hashes no eliminan por sí solas la carrera de relanzamiento: si no hay control verificable de nuevos lanzamientos, la migración permanece UNKNOWN/BLOCKED.

Se actualizó también el cross-contract checkpoint en commit `77891a5372ee59ddbeb4f58045c6a21e68e170be`, blob `bd055435e14ae16e38c635c39ee4ced792776b50`, para incorporar la propuesta y corregir el siguiente paso. La propuesta no está aprobada ni ejecutada; no se ha elegido mecanismo para una instalación real.

Estado canónico sin cambios: D0/D1/D2/D3 OPEN; M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP. Runtime/tests/workflows sin cambios; tests/CI no ejecutados.

### D3 — perfil del entorno requerido — 2026-10-23

Documento nuevo: `NEXO_NCS/BUILD/NCS_M0_D3_DEPLOYMENT_ENVIRONMENT_PROFILE_REQUIRED_2026-10-23.md` (commit `f4c65b81abc19244eb777d821c7945ced45ee21e`). Enumera los datos mínimos para elegir un mecanismo real: sistema y forma de despliegue, autoridad para detener writers y bloquear relanzamientos, inventario de launchers, alcance físico de rutas, ventana/recuperación y trazabilidad. No presupone sistema operativo ni supervisor.

Cross-contract checkpoint actualizado en commit `c2bdf8c047c8824116d3faafef2f14687308ca21`, blob `65dc79f8fd40d6183d4975578a9508ad51125352`. El entorno objetivo sigue sin determinarse; no hay procedimiento operacional ejecutado ni evidencia de migración.

Estado canónico: D0/D1/D2/D3 OPEN; M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos STOP. Runtime/tests/workflows sin cambios; tests/CI no ejecutados.

## Actualización de continuidad — paquete de decisiones del propietario (2026-10-25)

- Handoff más reciente verificado: [NCS_NEXT_CHAT_HANDOFF_2026-10-25_CLAUDE_D1_RECONCILIATION.md](BUILD/NCS_NEXT_CHAT_HANDOFF_2026-10-25_CLAUDE_D1_RECONCILIATION.md), commit `e474f01e6e245371ddddb6de93b166bde146ff8d`, blob `1a00aa3f12bbbb6fd051179795a4a6e31160e5e6`.
- Paquete compacto de decisiones P-01…P-05: [NCS_M0_OWNER_DECISION_PACKET_P01_P02_P03_P04_P05_2026-10-25.md](BUILD/NCS_M0_OWNER_DECISION_PACKET_P01_P02_P03_P04_P05_2026-10-25.md), commit `8bf65b568b88ca805c1592ae9490bb3adff0f624`, blob verificado `ebbc087da258e3c3cf36192ae876ff3876e873d8`.
- Documentos complementarios recientes que quedan en BUILD y no deben duplicarse: [grafo de dependencias D2](BUILD/NCS_M0_D2_CLOSURE_DEPENDENCY_GRAPH_2026-10-25.md), [matriz de evidencia de aceptación M0](BUILD/NCS_M0_ACCEPTANCE_CRITERIA_EVIDENCE_STATUS_2026-10-25.md), [especificación P-03/P-04](BUILD/NCS_M0_D2_P03_P04_ADMISSION_SCOPE_AND_LOCK_OWNERSHIP_SPEC_2026-10-25.md), [especificación P-05](BUILD/NCS_M0_D2_P05_RELEASE_UNCERTAINTY_AND_READMISSION_EVIDENCE_SPEC_2026-10-25.md) y [matriz de opciones de bootstrap](BUILD/NCS_M0_D2_BOOTSTRAP_OPTIONS_ACCEPTANCE_MATRIX_2026-10-25.md).
- Próximo trabajo: seguir el paquete de decisiones; primero P-01 (capacidad real de exigir bootstrap manual/offline y demostrar quiescencia), sin inferir respuesta. Si el entorno o la quiescencia son desconocidos, mantener `UNKNOWN/BLOCKED`; no elegir B/C/D por descarte. Después resolver P-02→P-03→P-04→P-05 según dependencias.
- No repetir el barrido de 188 archivos ni auditorías generales. No implementar ni ejecutar tests/CI sin autorización explícita separada.
- Estado canónico sin cambio: M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; `authorization: NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`. Solo documentación; no runtime/tests/workflows ni pruebas/CI.


### Propuesta de alcance de pruebas controladas — 2026-10-25 (NO RATIFICADA)

Se añadió `BUILD/NCS_M0_OWNER_DECISION_PROPOSAL_CONTROLLED_TEST_SCOPE_2026-10-25.md`, commit `278db1e6e7bd789d59c7e5facf8ab82929f73977`. Recomendación de ChatGPT: separar la validación de desarrollo de M0 del despliegue inicial en POCO, sin rebajar el contrato de raíz ni interpretar pruebas locales como evidencia del dispositivo. Es propuesta no vinculante, no directiva del propietario y no cambia el estado canónico.

No se eligió A/B/C/D ni se autorizó implementación o ejecución. Gates sin cambio: M0 `INCOMPLETO`; diseño `OPEN`; implementación `NO AUTORIZADA`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`. Sin cambios de runtime/tests/CI/dispositivo; tests/CI no ejecutados.


### Ratificación del propietario — validación controlada, solo diseño documental (2026-10-25)

El propietario ratificó explícitamente: “Ratifico el alcance de validación controlada solo para diseño documental. No autorizo todavía ejecución de tests/CI, cambios de runtime, instalación ni modificaciones del dispositivo.”

Directiva canónica: [NCS_M0_OWNER_RATIFICATION_CONTROLLED_VALIDATION_DOCUMENTARY_ONLY_2026-10-25.md](BUILD/NCS_M0_OWNER_RATIFICATION_CONTROLLED_VALIDATION_DOCUMENTARY_ONLY_2026-10-25.md), commit inicial `880934725edc14dfc15d4e5c84615b2920f7a818`.

**Efecto preciso:** queda autorizada la elaboración/revisión de documentación para perfilar un entorno de validación controlada separado del POCO/producción y una matriz de claims, precondiciones, evidencia y límites. La propuesta previa de ChatGPT ya no está “sin ratificar” en lo relativo a este alcance documental; sigue sin autorizar ejecución o implementación.

**No autorizado:** ejecutar tests o CI; cambiar runtime, tests, workflows o configuración ejecutable; instalar software; modificar POCO/Android/OS/bootloader/dispositivo; usar claves raíz reales, datos o stores productivas; ejecutar efectos protegidos. Cualquier permiso de ese tipo requiere una autorización nueva, específica y explícita.

No se selecciona ninguna opción de bootstrap: A = offline bootstrap + external quiescence; B = staging directory + atomic publication; C = persistent initialization marker; D = external coordination outside root. No inferir selección por descarte.

**Gates permanecen intactos:** M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; `authorization: NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`; `ROOT_READY` no habilitado. Tests/CI no ejecutados; runtime/dispositivo sin cambios.

**Continuidad para Gemini:** leer primero STATUS, después `AI_TEAM_PROTOCOL_AND_ACTIVE_TASK.md`, la directiva ratificada y los artefactos BUILD ya existentes. Producir solo el perfil documental y la matriz claim/evidencia; reutilizar investigaciones previas y no repetir auditorías cerradas. Registrar incógnitas como `UNKNOWN/BLOCKED`, no crear mecanismos ni elegir A/B/C/D por inferencia. Cualquier futura ejecución/implementación requiere autorización separada.


### P-01 — decisión del propietario de mantener STOP (2026-10-27)

El propietario confirmó que se mantiene STOP mientras no exista una base legítima de primera creación definida y técnicamente reconocida. La YubiKey previamente considerada sigue siendo candidata de hardware criptográfico, no evidencia por sí sola de raíz legítima, enrolamiento, reconocimiento por la frontera protegida ni permiso para inicializar Continuity. El canal del teléfono para aprobación constitucional tampoco se eleva a raíz técnica ni legitima la primera creación local.

Registro detallado: [NCS_M0_P01_FIRST_CREATION_AUTHORITY_RULE_GAP_2026-10-27.md](BUILD/NCS_M0_P01_FIRST_CREATION_AUTHORITY_RULE_GAP_2026-10-27.md), sección 11.

Estado sin cambios: M0 INCOMPLETO; P-01/P01-A/P01-G OPEN / UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; authorization NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; primera creación y efectos protegidos STOP. No se autorizaron implementación, tests, CI, instalación ni configuración de la YubiKey; no se ejecutaron tests/CI.


### P-01 — ataque documental de evidencia Genesis Trust Foundation (2026-10-27)

- Nuevo artefacto: [NCS_M0_P01_GENESIS_FOUNDATION_EVIDENCE_ATTACK_2026-10-27.md](BUILD/NCS_M0_P01_GENESIS_FOUNDATION_EVIDENCE_ATTACK_2026-10-27.md), commit `e13d48c8eb6bc7bbedcfa52987acd41f1a474955`.
- Convierte los campos STEP 7 en preguntas de falsación y evidencia exigible; no selecciona hardware, ceremonia, proveedor ni protocolo de bootstrap.
- Conclusión: Genesis Trust Foundation sigue `DESIGN CANDIDATE — ATTACK REQUIRED`; no se ha demostrado una base técnica independiente que pueda producir `ESTABLISHED`.
- La YubiKey y el canal telefónico permanecen candidatos con funciones distintas; ninguno equivale por sí solo a una raíz reconocida.
- Estado sin cambios: M0 `INCOMPLETO`; P-01/P01-A/P01-G `OPEN / UNKNOWN`; raíz `PENDING / UNKNOWN`; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos `STOP`.
- Solo documentación; no runtime/tests/workflows/configuración/dispositivo; no tests/CI/Actions.


---

## DELTA — MODELO DE EXCLUSIÓN/BOOTSTRAP DE CONTINUITY (2026-10-27)

- Nuevo artefacto documental: [NCS_M0_CONTINUITY_BOOTSTRAP_EXCLUSION_MODEL_RECONCILIATION_2026-10-27.md](BUILD/NCS_M0_CONTINUITY_BOOTSTRAP_EXCLUSION_MODEL_RECONCILIATION_2026-10-27.md), commit `19387e23df26eddf626f58695c3118df9defbb24`.
- Reutiliza la propuesta de bootstrap explícito, matriz P01-A…P01-H, mapa de objeto/consumidores, delta de inventario y cruce de línea de meta; no repite el censo general ni la investigación de Chronicle/PB-08.
- Delimitación: el lock actual solo sustenta coordinación entre escritores cooperativos. No demuestra exclusión de escritores no cooperativos ni quiescencia del entorno. La carrera entre `access(filePath)` y `rename(tempPath, filePath)` sigue siendo riesgo inferido/UNKNOWN; no se reprodujo y no se afirma exploit.
- Requisito documental: el protocolo futuro debe declarar y demostrar cobertura de todos los escritores relevantes dentro de un alcance aceptado; no se puede escoger por inferencia si el alcance debe cubrir todo proceso local no cooperativo o un entorno operativo más estrecho con precondiciones verificables.
- Mantener separados: legitimidad de primera creación (P01-A/G), aislamiento de la invocación (P01-B), procedimiento/quiescencia y exclusión (P01-C/D), clasificación de estado y UNKNOWN/reconciliación (P01-E/F), y pruebas ligadas al SHA (P01-H).
- Próximo paso: verificar solo si los artefactos de alcance ya aceptados fijan la cobertura de escritores no cooperativos. Si no, registrar esa dimensión como pendiente; no elegir mecanismo ni implementar.
- Solo documentación; runtime/tests/workflows/configuración/dispositivo sin cambios; tests/CI/Actions no ejecutados.
- Estado canónico intacto: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; primera creación y efectos protegidos STOP.


### Continuidad del modelo de exclusión — cruce de alcance M0 (2026-10-27)

- Se amplió [NCS_M0_CONTINUITY_BOOTSTRAP_EXCLUSION_MODEL_RECONCILIATION_2026-10-27.md](BUILD/NCS_M0_CONTINUITY_BOOTSTRAP_EXCLUSION_MODEL_RECONCILIATION_2026-10-27.md), commit `11444b20cfa4ab07edf717bef8238102ae3890d1`.
- Cruce con la decisión de alcance y la línea de meta: el cutover/migración legacy está fuera del alcance operativo inicial de M0 mientras no exista entorno objetivo verificable; eso no prueba que los procesos legacy estén detenidos ni que no puedan reanudar escrituras.
- No se encontró en los registros consultados una decisión aceptada que limite la garantía solo a escritores cooperativos ni una que demuestre exclusión frente a todo proceso local no cooperativo. El protocolo D3 existente debe reutilizarse, no duplicarse.
- Resultado: la cobertura de exclusión para el destino Continuity real sigue PENDING/UNKNOWN; primera creación STOP. No hace falta repetir inventarios ni pedir otra selección de canal humano. La brecha precisa es el alcance aceptado de la garantía de exclusión y la evidencia que lo soporte.
- Solo documentación; sin cambios ejecutables, tests, workflows, configuración ni dispositivo; tests/CI/Actions no ejecutados. Gates intactos: M0 INCOMPLETO; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; efectos protegidos STOP.


### Continuity bootstrap — límite de aplicabilidad de D3 (2026-10-27)

- Se amplió [NCS_M0_CONTINUITY_BOOTSTRAP_EXCLUSION_MODEL_RECONCILIATION_2026-10-27.md](BUILD/NCS_M0_CONTINUITY_BOOTSTRAP_EXCLUSION_MODEL_RECONCILIATION_2026-10-27.md), commit `620941a83fab5a90324e925b6d146c7084436acc`.
- Reutilización del protocolo `NCS_M0_D3_LEGACY_WRITER_QUIESCENCE_EVIDENCE_PROTOCOL_2026-10-23.md`: sirve como criterio para quiescencia en migración/cutover legacy; está pendiente/no ejecutado y no demuestra quiescencia real ni define la publicación exclusiva del bootstrap inicial.
- No duplicar D3 ni ampliar su alcance por analogía. P01-C/D siguen OPEN/UNKNOWN hasta determinar la garantía de exclusión exigida para la primera publicación del archivo Continuity y la evidencia capaz de demostrarla en el entorno objetivo.
- Estado canónico intacto: M0 INCOMPLETO; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; primera creación y efectos protegidos STOP. Solo documentación; no runtime/tests/workflows/configuración/dispositivo; tests/CI/Actions no ejecutados.


### Continuity bootstrap — E1 confirmado para la operación específica (2026-10-28)

- El propietario confirmó que la primera creación de Continuity de NCS M0 se prevé en el **POCO X7 Pro con Android**.
- E1 queda resuelto únicamente como identificación del objetivo previsto. No demuestra configuración del entorno, exclusividad, autoridad raíz ni autorización de ejecución.
- E2 sigue UNKNOWN: falta evidencia de quién/qué puede detener todos los escritores/launchers relevantes e impedir su reinicio durante la ventana.
- E3 sigue UNKNOWN: falta el modo efectivo de lanzamiento y una lista verificable de procesos, wrappers, supervisores y consumidores capaces de escribir o relanzar.
- E4 queda NOT READY hasta establecer E2/E3. Reutilizar el protocolo D3 existente como criterio; no duplicarlo ni reabrir auditorías cerradas.
- Siguiente paso mínimo: trabajar únicamente E2/E3 para el POCO/Android previsto, a partir de evidencia del entorno real. No seleccionar mecanismo de filesystem ni ejecutar cambios/pruebas por inferencia.
- Gates sin cambios: M0 INCOMPLETO; alcance U; P-01 OPEN/UNKNOWN; P01-B C — NO SELECCIONAR TODAVÍA; P-05 NO RATIFICADA; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; primera creación y efectos protegidos STOP.
- Solo documentación; runtime/tests/workflows/configuración ejecutable/dispositivo sin cambios; tests/CI/Actions no ejecutados.


### Continuity bootstrap — modo de lanzamiento aún no configurado (2026-10-28)

- El propietario confirmó **D** para el mecanismo de lanzamiento: todavía no está configurado/verificado. Esto no revoca E1; el objetivo previsto continúa siendo POCO X7 Pro / Android.
- Interpretación acotada: plataforma objetivo identificada; mecanismo concreto de ejecución pendiente. No se elige todavía entre app instalada, terminal local u otro lanzador, ni se instala/configura herramienta alguna.
- E2 permanece UNKNOWN: falta evidencia de control para detener todos los escritores/launchers relevantes e impedir su reinicio durante la ventana.
- E3 permanece UNKNOWN: falta identificar el modo efectivo de lanzamiento y verificar procesos, wrappers, supervisores y consumidores capaces de escribir o relanzar.
- Siguiente paso: recopilar evidencia no ejecutiva sobre el mecanismo previsto y sus controles; si no hay evidencia, conservar UNKNOWN/STOP. No repetir auditorías cerradas ni ejecutar cambios/pruebas por inferencia.
- Estado canónico sin cambio: M0 INCOMPLETO; alcance U; P-01 OPEN/UNKNOWN; P01-B C — NO SELECCIONAR TODAVÍA; P-05 NO RATIFICADA; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; primera creación y efectos protegidos STOP. Solo documentación; no runtime/tests/workflows/configuración/dispositivo; tests/CI/Actions no ejecutados.


### Continuity bootstrap — M1 instalada, relación con M0 no demostrada (2026-10-28)

- El propietario aclaró que en el POCO X7 Pro solo está instalada la aplicación local de **Nexo M1**.
- No inferir que M1 sea el lanzador del bootstrap de Continuity de NCS M0, que contenga esa ruta o que comparta su estado. La separación Modelo/OS/Dispositivo/Lúmina/Nexo se mantiene.
- E1 permanece identificado como POCO X7 Pro / Android. El mecanismo de lanzamiento para primera creación sigue sin configurar/verificar (D). E2/E3 UNKNOWN; E4 NOT READY.
- Próximo paso limitado: contrastar documentalmente el alcance real de M1 con los artefactos de repositorio ya existentes, sin reinstalar, modificar ni ejecutar la app. No repetir auditorías cerradas. Si los artefactos no demuestran relación con el bootstrap, mantenerla UNKNOWN.
- Gates intactos: M0 INCOMPLETO; alcance U; P-01 OPEN/UNKNOWN; P01-B C — NO SELECCIONAR TODAVÍA; P-05 NO RATIFICADA; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; primera creación y efectos protegidos STOP. Solo documentación; no runtime/tests/workflows/configuración/dispositivo; tests/CI/Actions no ejecutados.


### Bootstrap M0 — evidencia estática del entrypoint no equivale a lanzador del POCO (2026-10-28)

- Lectura estática del HEAD canónico: `scripts/nexo-chronicle-session.mjs` (blob `30a53de2f108aa255a1dfd61ce78c19788de160b`) es un entrypoint CLI de Node.js que importa `runNexoChronicleAppend`, acepta `--initialize-continuity` y `--initialize-chronicle`, exige contenido por stdin y llama a la aplicación Chronicle. `scripts/nexo-continuity.mjs` (blob `f08969f2d77a2e90f74d01c96242e29de89e3f22`) es solo un re-export de `openNexoContinuityOwner`.
- Esto identifica superficies de código existentes; **no** demuestra que ese CLI esté instalado, disponible o previsto para lanzarse en el POCO Android, ni que sea el camino real de primera creación. M1 Android documentado es una app separada y no debe asumirse como lanzador de este CLI.
- Resultado de E3: entrada de código conocida; modo de lanzamiento operacional real y conjunto de escritores/relanzadores en el entorno objetivo siguen UNKNOWN. No afirmar que E3 esté resuelto.
- Resultado de E2: UNKNOWN; la inspección estática no prueba control de detención ni prevención de reinicio. El protocolo D3 existente sigue siendo criterio de evidencia, no prueba de quiescencia para este bootstrap.
- Próximo paso limitado: establecer documentalmente si el bootstrap previsto tiene un entorno Node.js/CLI realmente disponible en el POCO y qué mecanismo lo lanzaría; solo después se podrá evaluar E2/E3. No instalar Node/Termux, no configurar ni ejecutar el CLI, y no elegir primitiva de filesystem por inferencia.
- Gates intactos: M0 INCOMPLETO; alcance U; P-01 OPEN/UNKNOWN; P01-B C — NO SELECCIONAR TODAVÍA; P-05 NO RATIFICADA; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; primera creación y efectos protegidos STOP. Solo lectura estática y documentación; no tests/CI/Actions ni cambios runtime/dispositivo.

---

## DELTA — SUITE COMPLETA LOCAL PASS Y PRUEBAS DE PATH/TEMP BOOTSTRAP EJECUTADAS (2026-11-02)

- El propietario ejecutó `npm test` completo en Termux / POCO / Node.js v26.4.0 sobre SHA exacto `5988d9b4c6caa22ec093986a25db80ca842902cc`; el proceso llegó al prompt final sin error. `git status --short` no devolvió entradas antes de la ejecución.
- La cadena completa incluye `tests/nexo/continuity-contract.test.mjs`; por tanto, la ejecución cubrió también los casos negativos añadidos en `773d6fd82661df53e235277c296991ab46f15b62`.
- Se reconcilia y supera el aviso anterior NOT YET EXECUTED del delta de path/temp guards: el SHA probado contiene los commits `a19da46da8942091bdfe0496b13f57414e63eaad`, `834f77d01dee9c99977d86015d7f6fdc9237ed2e` y `773d6fd82661df53e235277c296991ab46f15b62`, según comparación con base `534ddb856df93de3065d6db92089904fce1bf9d4`.
- Clasificación: **LOCAL FULL-SUITE TESTED — PASS** en ese SHA y entorno. No es CI-VERIFIED; las consultas de status/workflows disponibles no aportaron runs/status para ese SHA.
- El resultado no demuestra eliminación de TOCTOU, exclusión de writers/readers no cooperativos, resistencia a procesos hostiles con mismo UID, fsync ni durabilidad ante pérdida de energía.
- No se ejecutó bootstrap real, primera creación/publicación de Continuity, commissioning ni efectos protegidos.
- Estado canónico sin cambios: M0 INCOMPLETO; P01-A = L DECIDED BY OWNER; P01-G PENDING/UNKNOWN; P01-C/D OPEN/UNKNOWN; E2/E3 UNKNOWN; E4 NOT READY; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP; PR #110 OPEN / DRAFT / NOT MERGED.
- Handoff actualizado con el resultado y los límites exactos: [NCS_NEXT_CHAT_2026-11-01_CONTINUITY_STORE_CI_PASS.md](HANDOFF/NCS_NEXT_CHAT_2026-11-01_CONTINUITY_STORE_CI_PASS.md), commit `b4841cd2c9e3645e5df725d51a5b6f07b06da2ca`.
- Este delta es documental; no modifica runtime/tests/workflows ni cambia gates de autoridad.

---

## DELTA — BRECHA DE INVOCACIÓN M0 Y APLICABILIDAD DEL CANDIDATO TERMUX (2026-11-02)

- Inspección estática ligada a SHA `5988d9b4c6caa22ec093986a25db80ca842902cc`: `bootstrapNexoContinuityStore(options)` existe como API de servicio; `scripts/nexo-continuity.mjs` solo la re-exporta; `scripts/nexo.mjs` no reconoce un subcomando bootstrap y `package.json` no define un script de bootstrap M0.
- Conclusión: API implementada y probada con fixtures ≠ launcher/invocación operacional. RE-01 (invocación identificable) y RE-02 (raíz/destino efectivos ligados a esa invocación) permanecen UNKNOWN. No improvisar un script de ejecución ni ejecutar bootstrap.
- Se incorporó esta brecha y la recomendación no ratificada Termux + Node, sesión manual foreground y destino bajo almacenamiento privado Termux en [NCS_M0_POCO_TERMUX_RESTRICTED_EXECUTION_PROFILE_CANDIDATE_2026-11-01.md](BUILD/NCS_M0_POCO_TERMUX_RESTRICTED_EXECUTION_PROFILE_CANDIDATE_2026-11-01.md), commit `202046bd97647d9b1b5f82e8753ea8769b05c231`.
- La recomendación no selecciona entorno, ruta ni launcher. Primero deben quedar resueltos P01-G y el contrato de primera creación; la autorización técnica de M0 no autoriza primera publicación.
- E2/E3 UNKNOWN; E4 NOT READY; P01-A = L DECIDED BY OWNER; P01-G PENDING/UNKNOWN; P01-C/D OPEN/UNKNOWN; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; STOP; M0 INCOMPLETO.
- Solo documentación; sin cambios runtime/tests/workflows, sin bootstrap ni Continuity real.

---

## DELTA — PROPUESTA DE LÍMITE DE AMENAZA R1 PARA ENTORNO TERMUX (2026-11-02)

- Se registró en [NCS_M0_POCO_TERMUX_RESTRICTED_EXECUTION_PROFILE_CANDIDATE_2026-11-01.md](BUILD/NCS_M0_POCO_TERMUX_RESTRICTED_EXECUTION_PROFILE_CANDIDATE_2026-11-01.md), commit `f2abfe2b3318285ce06a824f21ec4dc4d9d21eaf`, una propuesta R1 para delimitar el entorno restringido ya permitido por el propietario: Android sandbox + HOME privado Termux, invocación manual foreground única, exclusión verificable de otros launchers/writers y exclusión explícita de root/OS comprometido y procesos maliciosos con el mismo UID/espacio de confianza.
- R1 es RECOMMENDATION / NOT RATIFIED. La decisión previa permite garantía restringida pero no fija estas clases concretas. Se requiere aceptación/rechazo del propietario antes de congelar el modelo de amenaza.
- Investigación documental primaria: AOSP Application Sandbox; Android 15 package stopped state; distinción entre Force stop y Task Manager Stop; Termux:Boot. Las fuentes y límites están enlazados en el perfil. No se infiere que el POCO cumpla el procedimiento.
- Evidencia Termux existente sigue parcial: no hay inventario completo de paquetes/UID add-ons; servicios `ssh-agent`/`sshd` no tienen estado efectivo demostrado; captura de procesos puntual; ruta destino y launcher M0 no definidos.
- No se seleccionó entorno ni ruta, no se implementó launcher, no se ejecutó bootstrap ni se creó Continuity.
- E2/E3 UNKNOWN; E4 NOT READY; P01-G PENDING/UNKNOWN; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; STOP; M0 INCOMPLETO.


---

## ESTADO VIGENTE — RE-01/RE-02 IMPLEMENTADOS; PUBLICACIÓN SIGUE STOP (2026-11-02)

- Implementación técnica RE-01/RE-02: **IMPLEMENTED** en PR #110, rama ncs-lumina-decoupling-2026-10-29.
- Entry point dedicado: scripts/nexo-continuity-bootstrap.mjs; no se amplió scripts/nexo.mjs.
- Preflight read-only y resolución compartida: preflightNexoContinuityBootstrap() / resolveBootstrapInputs() en src/nexo/core/continuity-service.mjs.
- La confirmación interactiva está ligada a root canónica, ruta relativa, destino efectivo, snapshot inicial, SHA-256 y ventana foreground de cinco minutos. El bootstrap vuelve a resolver y exige coincidencia exacta del destino presentado.
- CI completo: GitHub Actions NCS Lúmina Decoupling Validation, run 41520427582, SHA a8de84deeeb4e28cf22a5b40c182143d49754293 — **SUCCESS**; incluye regresión focalizada y npm test completo.
- El test de contrato solo inicializa una ruta temporal de fixture en CI. No se ejecutó bootstrap real, no se creó Continuity productiva y no se modificó el POCO.
- Límites: CI no prueba Termux/POCO, control operacional real de escritores, eliminación de TOCTOU, exclusión global ni resistencia frente a procesos maliciosos con el mismo UID.
- P01-G: RULE RATIFIED BY OWNER; no equivale a aprobación de una instancia concreta.
- E2/E3: PARTIAL / NOT CLOSED; E4: NOT READY.
- authorization: NOT_EVALUATED; raíz constitucional PENDING/UNKNOWN.
- Primera creación/publicación real: STOP. Commissioning: STOP. Efectos protegidos: STOP.
- NCS M0: **INCOMPLETO**. PR #110: OPEN / DRAFT / NOT MERGED.
- Expediente técnico: NCS_M0_P01_G_CORE_CONTRACT_RECONCILIATION_RE01_RE02_2026-11-02.md, sección 11.


## DELTA — VALIDACIÓN REAL DEL LAUNCHER TERMUX Y SUITE COMPLETA (2026-11-02)

- Checkout local del propietario: rama `ncs-lumina-decoupling-2026-10-29`, HEAD exacto `112c54e34bf7c0b15c3d8565f2bb628cf07498ec`; `git status --short` vacío antes de las pruebas y nuevamente después de `npm test`.
- Este HEAD es documentalmente descendiente del código RE-01/RE-02 validado por CI en SHA `a8de84deeeb4e28cf22a5b40c182143d49754293` (los commits posteriores `244ecc7` y `112c54e` actualizaron documentación).
- Entorno: POCO X7 Pro / Termux, Node.js `v26.4.0`.

### Pruebas focalizadas locales

- `node --check scripts/nexo-continuity-bootstrap.mjs`: PASS.
- `node tests/nexo/continuity-bootstrap-launcher.test.mjs`: PASS.
- `node tests/nexo/continuity-contract.test.mjs`: PASS.
- `node tests/nexo/continuity-store.test.mjs`: PASS.

### Invocación interactiva no publicadora

- Se lanzó manualmente `scripts/nexo-continuity-bootstrap.mjs` desde la sesión interactiva Termux con raíz temporal creada por `mktemp -d` y ruta relativa `continuity.json`.
- El preflight mostró raíz canónica `/data/data/com.termux/files/usr/tmp/tmp.7FT8SPOse7`, ruta relativa y destino efectivo `/data/data/com.termux/files/usr/tmp/tmp.7FT8SPOse7/continuity.json` antes de solicitar confirmación.
- El propietario introdujo `CANCELAR`. Resultado: `status=blocked`, `code=NEXO_CONTINUITY_BOOTSTRAP_CONFIRMATION_NOT_MATCHED`, `writeAttempted=false`.
- Comprobación posterior: `PASS: no se publicó Continuity`; el archivo temporal no existía.
- Esto demuestra invocación manual/TTY del launcher y correspondencia raíz temporal → destino efectivo en esa ejecución. No selecciona ni verifica el destino operativo futuro y no demuestra E2/E3 completos.

### Suite completa

- El propietario ejecutó `npm test` en el mismo HEAD `112c54e34bf7c0b15c3d8565f2bb628cf07498ec` y Node.js v26.4.0.
- La salida compartida recorrió la cadena completa hasta el último test: `Nexo Open Loops: bounded read-only projection, journal separation, privacy and UNKNOWN linkage OK.` No apareció error de test ni error npm y Termux volvió al prompt.
- El código de salida no se capturó por separado porque el comando posterior de consulta se escribió como `cho`; no se repitió la suite. Clasificación: **LOCAL FULL-SUITE PASS — salida completa observada; exit code no registrado independientemente**.

### Interpretación y gates

- RE-01: IMPLEMENTED; invocación manual/foreground/TTY efectivamente ejercida en Termux.
- RE-02: IMPLEMENTED; raíz explícita y destino efectivo vinculados y presentados en una ejecución temporal no publicadora. El destino productivo aún no está seleccionado/verificado.
- E2/E3: PARTIAL / NOT CLOSED. La cancelación no demuestra control sostenido de todos los actores legítimos relevantes durante una ventana de publicación concreta.
- E4: NOT READY. No inferir propiedades del destino operativo futuro a partir del directorio temporal de prueba.
- P01-G: RULE RATIFIED BY OWNER; no es aprobación de una instancia concreta.
- `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN.
- Primera creación/publicación real, commissioning y efectos protegidos: STOP.
- NCS M0: INCOMPLETO. PR #110: OPEN / DRAFT / NOT MERGED.
- No se ejecutó publicación real, no se creó Continuity productiva y no se activó ningún efecto protegido.
- No repetir pruebas focalizadas ni `npm test` sin cambio de código o contradicción concreta. No repetir inventario genérico Termux ya documentado.

---



---

## DELTA VIGENTE — RATIFICACIÓN DEL PROPIETARIO P-05-C (2026-11-07)

- El propietario ratificó expresamente la política P-05-C: conservar `UNKNOWN/BLOCKED` sin recuperación automática. Registro completo: [NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md](BUILD/NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md), sección «DELTA — RATIFICACIÓN EXPRESA DEL PROPIETARIO DE POLÍTICA P-05-C».
- Condiciones ratificadas: si no se demuestra enforcement durable/interproceso de BLOCKED, la instancia permanece STOP y M0 no se declara completo; toda recuperación/desbloqueo futuro exige decisión expresa posterior y procedimiento concreto demostrado; se prohíbe borrar/reemplazar manualmente el lock como recuperación predeterminada; la reclasificación requiere evidencia verificable sin convertir D2 en readmisión.
- Resultado de negocio/persistencia y release permanecen separados. No retry automático de negocio, no readmisión normal ante UNKNOWN, no cleanup destructivo por path sin identidad demostrada.
- La ratificación de C **no** selecciona una primitiva, no crea mecanismo de cuarentena, no demuestra persistencia del bloqueo tras crash y no convierte E1–E9 en PASS.
- P-05: **OPEN — C RATIFICADA; MECANISMO/ENFORCEMENT/RESOLUCIÓN/EVIDENCIA PENDIENTES**.
- P07-C: **UNKNOWN / BLOQUEANTE**; P09: **OPEN / UNKNOWN**; E2/E3: **PARTIAL / NOT CLOSED**.
- P-03/P-04 D1–D6: **RATIFICADAS; IMPLEMENTACIÓN/ENFORCEMENT/COBERTURA PENDIENTES**.
- NCS M0: **INCOMPLETO**. `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; ROOT_READY no establecido; commissioning y efectos protegidos STOP.
- Alcance de esta actualización: documentación solamente. No runtime, tests, workflows, CI/Actions, Termux/POCO, bootstrap, publicación ni efectos protegidos.



---

## DELTA — RECONCILIACIÓN DE DOCUMENTOS DEPENDIENTES P-05/P-07 (2026-11-07)

Tras la ratificación de P-05-C se añadieron deltas de precedencia documental —sin borrar el historial del 2026-11-03— a los siguientes registros:

- Política P-05-C y decisión del propietario: blob `97e24c03d2c63dbab025a8a9912d788a63d9c125`.
- Matriz de aceptación E1–E9: blob `a678e721f1198f8d5ec9098c313b11f90f79d8e5`.
- Contrato de aceptación P-07 filesystem: blob `b64e7ee6fb1746bff4574c06527dc40f11403835`.
- Diseño técnico P-03/P-04: blob `6c61e6ac212e92c7b02e0238f445998be888f63e`.
- Propuesta de cierre técnico P-05: blob `589280b67d974874841002cee76f7ed5da1ad555`.

Las frases históricas «C no ratificada» en las versiones originales se conservan como historial y quedan superadas por sus deltas del 2026-11-07. No deben leerse como estado vigente.

**Ruta mínima hacia M0 — estado actualizado:**
1. P-05-C está ratificada; P-05 sigue OPEN hasta que exista enforcement durable/interproceso, resolución aprobada y evidencia.
2. P-07-C sigue UNKNOWN/BLOQUEANTE: falta identidad/cleanup replacement-safe demostrable.
3. P-09 sigue OPEN/UNKNOWN: falta cobertura demostrable de callers/escritores directos, dinámicos y externos.
4. P-03/P-04 D1–D6 están ratificadas; falta implementación y evidencia de admisión en todas las fronteras públicas cubiertas.
5. E2/E3 permanecen PARTIAL / NOT CLOSED; la evidencia del POCO no acredita exclusión sostenida ni prevención de relanzamiento.
6. Después de cerrar contratos y dependencias: implementar únicamente cambios/tests autorizados, validar en un SHA congelado y completar el acta de aceptación M0 criterio por criterio.

No se seleccionó mecanismo filesystem ni se ejecutaron tests/CI/Actions. No runtime, workflows, Termux/POCO, bootstrap, publicación o efectos protegidos. `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; commissioning y efectos protegidos STOP; **NCS M0 INCOMPLETO**.



---

## DELTA — P-03/P-04 ENFORCEMENT REVALIDADO CONTRA CÓDIGO (2026-11-07)

- Reconciliación vigente: [NCS_M0_D1_D2_CURRENT_STATE_RECONCILIATION_2026-11-03.md](BUILD/NCS_M0_D1_D2_CURRENT_STATE_RECONCILIATION_2026-11-03.md), delta del 2026-11-07, blob `b5ada4f70206bce6803046c4134ac6be4685e901`.
- Snapshot de código comprobado: rama `ncs-lumina-decoupling-2026-10-29`, HEAD `d8b5ca8720908d926acc18130614cce132a43b5d`; los blobs de Chronicle append, Continuity queries, application index, request preview y Continuity service coinciden con los identificados en la reconciliación.
- Hallazgo concreto: Chronicle hace lecturas persistentes de ambos stores antes de abrir el owner; las cinco APIs públicas de query/preview consultan directamente Continuity sin una admisión de instancia común visible en esos módulos. Esto no satisface todavía la frontera D1 ratificada. Los locks per-store no sustituyen esa admisión.
- P-03/P-04: D1–D6 RATIFICADAS; enforcement en las rutas citadas **NO DEMOSTRADO**.
- P-09 permanece OPEN/UNKNOWN para callers externos/dinámicos y superficies de escritura no cubiertas. No se repite el inventario histórico; solo se reabre la brecha concreta de enforcement respaldada por blobs.
- Siguiente unidad M0: cerrar el diseño de integración de admisión sobre las APIs públicas ratificadas, coordinado con P-07-C/P-05-C; no modificar runtime ni ejecutar tests hasta autorización específica.
- Sin cambios de código ni ejecución. P-05-C RATIFICADA pero P-05 OPEN; P07-C UNKNOWN/BLOQUEANTE; P09 OPEN/UNKNOWN; E2/E3 PARTIAL; NCS M0 INCOMPLETO. `authorization: NOT_EVALUATED`; efectos protegidos STOP.



---

## DELTA — P-09 CALLER COVERAGE RECONCILIATION (2026-11-07)

Nuevo análisis estático ligado al snapshot de código `d8b5ca8720908d926acc18130614cce132a43b5d`:
[NCS_M0_P09_CALLER_COVERAGE_RECONCILIATION_2026-11-07.md](BUILD/NCS_M0_P09_CALLER_COVERAGE_RECONCILIATION_2026-11-07.md), commit documental `7716dbfe4f7a21cb6ae6b92d1d9db20d80203088`.

Hallazgos que cambian la precisión del tablero:
- `assistants.mjs` y `simulate.mjs` son raíces Lúmina en el snapshot actual; sus antiguos registros como callers Nexo describen snapshots anteriores y no deben repetirse como estado actual.
- Existe guard estático de clasificación y separación Nexo/Lúmina; recorre imports/reexports literales, pero no cierra loaders computados, imports no literales, consumidores externos ni todas las órdenes de ejecución del despliegue.
- El guard de import graph no exige admisión antes de leer stores. No es PASS de P-09 ni D1.
- Las APIs path-based siguen importables: las cinco queries leen Continuity directamente; Chronicle hace `loadCurrent()` de stores antes de abrir el owner. Es una brecha concreta de enforcement P-03/P-04.
- El wrapper de compatibilidad reexporta owner/bootstrap; no constituye una frontera de seguridad.
- El hijo Chronicle sigue siendo entrypoint directo; bootstrap es una ruta separada; repair permanece gated en las rutas wrapper identificadas, sin inferir inalcanzabilidad universal.

Estado:
- P-09: **OPEN / UNKNOWN**; cobertura estática interna parcial, consumers externos/loaders no literales no cerrados.
- P-03/P-04: D1–D6 RATIFICADAS; enforcement pre-read pendiente.
- P-05-C ratificada; P-05 OPEN.
- P-07-C UNKNOWN/BLOQUEANTE; E2/E3 PARTIAL/NOT CLOSED.
- NCS M0 **INCOMPLETO**; `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; commissioning/efectos protegidos STOP.

No runtime, tests, workflows, CI/Actions, Termux/POCO, bootstrap ni publicación. No se ejecutaron pruebas.



---

## DELTA — SEAMS DE ADMISIÓN P-03/P-04 MAPEADOS (2026-11-07)

El diseño técnico P-03/P-04 incorpora ahora un mapeo de integración contra los blobs actuales:
[ NCS_M0_D2_P03_P04_TECHNICAL_CLOSURE_DESIGN_2026-11-03.md ](BUILD/NCS_M0_D2_P03_P04_TECHNICAL_CLOSURE_DESIGN_2026-11-03.md), blob vigente `d9a55256bb9c3557a61ef14afe551f5934872ea3`.

La delta fija el seam por API pública:
- cinco queries/previews: wrapper público adquiere una vez antes de `loadCurrent()`; helper privado consume snapshot/contexto y no reentra;
- request→draft: una adquisición en el wrapper superior; draft directo conserva su propia admisión;
- Chronicle: `runNexoChronicleAppend` adquiere antes de cualquier lectura; el hijo es independiente; el padre no adquiere;
- compatibility reexports y factories path-based no son fronteras de seguridad y no pueden quedar como bypass público;
- se conserva admisión exclusiva D3, D2 forense sin stores, P-05-C fail-closed y locks per-store con semántica separada.

No se eligió primitiva filesystem: P-07-C sigue UNKNOWN/BLOCKING. El mapeo no es implementación ni test. P-03/P-04 enforcement pendiente; P-05 OPEN; P-09 OPEN/UNKNOWN; E2/E3 PARTIAL; NCS M0 INCOMPLETO. Sin runtime/tests/CI/Actions/Termux/POCO ni efectos protegidos.



---

## DELTA — P-07 MECANISM COMPARISON RECONCILIATION (2026-11-07)

El documento [NCS_M0_D2_P07_ANDROID_TERMUX_FILESYSTEM_MECHANISM_COMPARISON_2026-11-03.md](BUILD/NCS_M0_D2_P07_ANDROID_TERMUX_FILESYSTEM_MECHANISM_COMPARISON_2026-11-03.md) incorpora una delta de precedencia (blob `1feb5510454ee486c1d632d24d0dbdf620c56f01`):
- P-05-C está ratificada como política; P-05 sigue OPEN por falta de enforcement durable/interproceso y resolución.
- R1 fue aceptado por el propietario el 2026-11-02; E2/E3 siguen PARTIAL/NOT CLOSED.
- P-09 continúa OPEN/UNKNOWN; la cobertura estática parcial no cierra consumidores externos ni loaders no literales.
- Mecanismo filesystem seleccionado: **NINGUNO**. dirfd/openat2 + lock kernel por descriptor continúa como candidato condicionado; cleanup replacement-safe sigue sin solución demostrada.
- P07-C permanece UNKNOWN/BLOQUEANTE. No hay PASS nuevo ni pruebas ejecutadas.



---

## DELTA — R1 ACEPTADO: PRECEDENCIA DOCUMENTAL P-07 (2026-11-07)

Corrección transversal para evitar que snapshots V2.3 antiguos sigan mostrando R1 como no ratificado:

- R1 fue **ACEPTADO POR EL PROPIETARIO el 2026-11-02**. El límite es Android sandbox + HOME privado Termux, invocación manual foreground única; root/OS comprometido y procesos maliciosos con el mismo UID quedan fuera, según el perfil R1.
- P07 V2.3 continúa como propuesta documental no ratificada. La aceptación de R1 no ratifica V2.3 ni elige un mecanismo filesystem.
- P07-E sigue OPEN: permisos/ownership, target fingerprint y control de actores no están demostrados.
- E2/E3 PARTIAL / NOT CLOSED; P-09 OPEN/UNKNOWN. No clasificar procesos como COVERED por UID o ubicación; COVERED requiere ruta sometida a admisión demostrada.
- P-05-C RATIFICADA como política; P-05 OPEN por falta de enforcement durable/interproceso y procedimiento de resolución.
- P07-C UNKNOWN/BLOCKING; mecanismo seleccionado NINGUNO; harness NO IMPLEMENTADO; pruebas NO EJECUTADAS.
- NCS M0 INCOMPLETO; `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; commissioning y efectos protegidos STOP.

Artefactos reconciliados: P07 V2.3 normativa (blob `7a6fcd2e3d1c93fc725b43dd903f1d117efb9ee3`), oráculos (blob `39c59981a6036bb4f902560ffc9d756499174abe`), trazabilidad (blob `36c947aace1b68b2159d857cde13491ca811d006`) y contrato de aceptación filesystem con delta R1.


---

## DELTA — P-05/P-07 CRASH-PERSISTENCE PROOF OBLIGATIONS (2026-11-07)

Nuevo análisis de cierre técnico:
[ NCS_M0_D2_P05_P07_CRASH_PERSISTENCE_AND_ADMISSION_PROOF_OBLIGATIONS_2026-11-07.md ](BUILD/NCS_M0_D2_P05_P07_CRASH_PERSISTENCE_AND_ADMISSION_PROOF_OBLIGATIONS_2026-11-07.md), commit documental `c9e11c801bbfcf51831e094bd19c41a3a4f0f1d6`.

Resultado central: exclusión viva y cuarentena durable son garantías distintas. Un lock efímero asociado al proceso/descriptor puede coordinar participantes mientras está adquirido, pero su liberación por crash no demuestra que la operación anterior terminó de forma segura. Un path presente o ausente tampoco prueba identidad ni quiescencia. Por ello P-05-C exige una obligación durable/interproceso que no está demostrada actualmente.

Se formalizaron nueve obligaciones de aceptación O1–O9 para cualquier mecanismo futuro: supervivencia a crash, descubrimiento independiente, identidad estable, cleanup del objeto adquirido, no readmisión ante ausencia/ilegibilidad/sustitución, resolución aprobada, cobertura P-09, evidencia R1 y separación negocio/release/readmisión.

No se selecciona mecanismo ni se inventa marcador, lock hermano, tombstone, epoch, daemon o journal. Ninguna primitiva parcial se eleva a solución. Secuencia: P-07 identidad/target → P-07-C replacement-safe → P-05 durable → P-09 universo/callers → implementación P-03/P-04 autorizada → E2/E3 y aceptación ligada a SHA.

Estado sin cambio: P-05-C RATIFICADA; P-05 OPEN; P-07-C UNKNOWN/BLOCKING; P-09 OPEN/UNKNOWN; E2/E3 PARTIAL/NOT CLOSED; NCS M0 INCOMPLETO; `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; commissioning y efectos protegidos STOP. Solo documentación; sin código, tests, CI, runtime, workflows, Termux/POCO, bootstrap o efectos protegidos.


---

## DELTA — CURRENT SOURCE LOCK/RELEASE RECONCILIATION (2026-11-07)

Nuevo análisis estático ligado al snapshot de código de PR #110:
[NCS_M0_D2_CURRENT_SOURCE_LOCK_RELEASE_AND_P05C_RECONCILIATION_2026-11-07.md](BUILD/NCS_M0_D2_CURRENT_SOURCE_LOCK_RELEASE_AND_P05C_RECONCILIATION_2026-11-07.md), commit documental `58f7a58bb322b56f041a3635c7525c9977b8a118`.

Snapshot inspeccionado:
- Rama `ncs-lumina-decoupling-2026-10-29`, HEAD `d8b5ca8720908d926acc18130614cce132a43b5d`.
- `continuity-store.mjs` blob `c1eb81bf74d2df576079b3269ac4db22d87fe7b6`.
- `continuity-service.mjs` blob `53fd7043266635b30a1e01b69bb00d28feda300c`.
- `chronicle-store.mjs` blob `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`.

Hallazgo concreto adicional:
- Continuity y Chronicle validan owner token y después ejecutan cleanup con `rm(lockPath, { recursive: true })` por nombre; el objeto validado no queda ligado atómicamente al objeto eliminado. P07-C replacement-safe no está satisfecho.
- Continuity mantiene `lockReleaseFailures` en un `Set` process-local; no demuestra estado durable interproceso. Si el lock path devuelve ENOENT, la marca local se limpia y el flujo puede volver a adquirir.
- Ambos stores rechazan lock stale por edad/PID con estado de recovery requerido; esa rama no hace reap automático. Este comportamiento fail-closed parcial no demuestra O1–O5 ni cuarentena durable ante pérdida/sustitución del path.
- La publicación inicial Continuity usa temporal `wx` + `COPYFILE_EXCL` (no visibilidad atómica); los reemplazos usan temporal + rename. Los módulos declaran que no reclaman fsync/power-loss durability ni resistencia general a path attacks.
- Separación negocio/release existe en rutas concretas, pero no cierra P-05/P-07.

Clasificación:
- P-05-C RATIFICADA como política; P-05 OPEN.
- P07-C UNKNOWN/BLOCKING; O4 y O5 no satisfechas por los seams observados.
- P07-D PARTIAL/OPEN.
- P07-A/B/E siguen OPEN; el análisis de código no sustituye target fingerprint, decisión de aliases, permisos/ownership ni evidencia R1 del dispositivo.
- P-09 OPEN/UNKNOWN; P-03/P-04 D1–D6 ratificadas, enforcement pre-read pendiente.
- E2/E3 PARTIAL/NOT CLOSED; NCS M0 INCOMPLETO.

La rama `ncs-m0-lock-acquisition-cleanup` fue contrastada y no es progreso posterior: su HEAD `20cdf0715523256256a789271e283a452bd69b78` revierte la propuesta de cleanup inseguro tras revisión TOCTOU. No reutilizar esa propuesta.

Solo lectura estática y documentación. Sin cambios de código, tests, CI/Actions, syscalls, harness, POCO/Termux, bootstrap, publicación ni efectos protegidos.


---

## DELTA — P08 ROOT→STORES Y CHRONICLE INIT/APPEND RECONCILIADOS (2026-11-07)

Se integró trabajo documental previo que no estaba incorporado a esta rama, sin fusionar ramas divergentes ni repetir auditorías:
[NCS_M0_P08_ROOT_TO_STORE_MAPPING_AND_CHRONICLE_INIT_RECONCILIATION_2026-11-07.md](BUILD/NCS_M0_P08_ROOT_TO_STORE_MAPPING_AND_CHRONICLE_INIT_RECONCILIATION_2026-11-07.md), commit `622361824ad493c2a254510e4ea366f6e487446f`.

Procedencia: rama `ncs-m0-documentary-reconciliation-2026-11-02`, addendum blob `287e2585219206ff7281eef962b2884489719de9`, §§11–13. La reconciliación se liga al snapshot de producto `d8b5ca8720908d926acc18130614cce132a43b5d`.

Hallazgos incorporados:
- P08: O-08 ratificado como diseño, pero no hay resolver común demostrado que derive Continuity y Chronicle desde una sola root; CLI/APIs/factories siguen aceptando paths independientes.
- Candidato histórico, NO RATIFICADO: `<root>/.nexo-continuity.json` + `<root>/.nexo-chronicle.json`. Preserva el objeto Continuity publicado; el nombre Chronicle es candidato y no está creado/autorizado.
- El inventario Termux previo solo observó primer nivel y no detectó sidecars/temporales candidatos; no cubre subdirectorios, aliases/mounts ni cambios futuros. No repetir salvo brecha de alcance concreta.
- Brecha Chronicle: parser CLI admite `--initialize-chronicle` y el use case puede inicializar Chronicle dentro de append. Contrato objetivo: append nunca inicializa; flag rechazado antes de I/O; inicialización independiente con admisión y autorización propias.
- Sidecars derivados: `.lock`, `.tmp`, `.tmp-*`; el inventario futuro debe tratarlos como objetos separados, sin cleanup por nombre.

Estado:
- P08 OPEN / LAYOUT UNSELECTED; candidato no ratificado.
- Chronicle init/append separation: brecha estática identificada; corrección no implementada.
- P-03/P-04 D1–D6 ratificadas; enforcement pendiente.
- P-05-C ratificada; P-05 OPEN.
- P07-C UNKNOWN/BLOCKING; P-09 OPEN/UNKNOWN; E2/E3 PARTIAL/NOT CLOSED.
- M0 INCOMPLETO; no se eleva ningún gate.

No se fusionaron ramas divergentes. Solo lectura estática/documentación; sin cambios runtime/tests/workflows, sin comandos POCO/Termux, sin bootstrap ni efectos protegidos.


---

## DELTA — TRAZABILIDAD O7 / P07-C / P05 (2026-11-27)

Se preservó una evaluación documental de trazabilidad contra el contrato propuesto A1–A5/B1–B6:
[NCS_M0_O7_P07C_P05_TRACEABILITY_EVALUATION_2026-11-27.md](BUILD/NCS_M0_O7_P07C_P05_TRACEABILITY_EVALUATION_2026-11-27.md), blob `1134de1071c475572ae7f51755df7a9d97d32c0f`, commit `20376a5d2791fa585d07ade44686246de333432e`.

La evaluación reutiliza evidencia existente y no repite el inventario Termux, el barrido estático lock/release del snapshot `d8b5ca8720908d926acc18130614cce132a43b5d`, ni las reconciliaciones P08/P09/P03/P04.

Resultados conservadores:
- O7: UNKNOWN / OPEN; RAW-1 sigue siendo escritor condicional estático. El alias no fue observado en el shell capturado, lo que no demuestra ausencia global.
- P09: OPEN / UNKNOWN dentro del universo declarado; loaders dinámicos y consumidores externos no identificados permanecen UNKNOWN.
- P07-C: UNKNOWN / BLOCKING; B2 cleanup replacement-safe y B3 BLOCKED durable siguen contradichos/gap en seams inspeccionados.
- P05-C: RATIFICADA; P05 OPEN; O1/O4/O5 no cerradas; O6 GAP; O3/O8 UNKNOWN; O9 PARTIAL; C3/G2 decisión resuelta.
- E2/E3 PARTIAL / NOT CLOSED; M0 INCOMPLETO.
- `authorization: NOT_EVALUATED`; commissioning y protected effects STOP.

La evaluación no ratifica P07 V2.3 ni el contrato A/B del 26-11; no selecciona mecanismo, no implementa, no ejecuta pruebas y no declara PASS/CI-VERIFIED. No modifica código, PR #110 ni PR #111.

Siguiente unidad: resolver, con autoridad y evidencia, la definición del activo protegido y del claim O7 dentro de R1; mantener separados el universo de callers P09 y el universo de escritores O7. No seleccionar una primitiva mientras O7 y las contradicciones B2/B3 sigan abiertas.


---

## DELTA — PERÍMETRO O7/P07 RATIFICADO Y RAW-1/RAW-2 PRECISADOS (2026-11-27)

- El propietario ratificó el perímetro de activos protegidos para la evaluación O7/P07: Continuity principal; locks/objetos de coordinación; temporales y archivos de publicación; root/namespace relevante; Chronicle como almacén separado, protegido contra interferencias y colisiones. Los stores de Nexo y Lúmina permanecen separados.
- Registro de decisión: [NCS_M0_O7_P07_PROTECTED_ASSET_PERIMETER_OWNER_RATIFICATION_2026-11-27.md](DECISIONS/NCS_M0_O7_P07_PROTECTED_ASSET_PERIMETER_OWNER_RATIFICATION_2026-11-27.md), commit `9e2d04f645f386853221228e5038f885ee27d13c`.
- Reconciliación estática refinada contra snapshot `d8b5ca8720908d926acc18130614cce132a43b5d`: `scripts/assistants.mjs` usa `NEXO_LUMINA_MEMORY_PATH` y escribe el JSON derivado directamente en esa ruta. Si la ruta apunta al Continuity existente y el contenido es JSON parseable, la ruta estática puede sobrescribirlo sin admisión Nexo visible. Es capacidad condicional confirmada, no evidencia de alias configurado ni de uso runtime.
- Precisión RAW-2: `NEXO_STATE_PATH` llega a `persistState()`, pero el caller `assistants.mjs` ejecuta antes `loadStateStrict()` para un archivo existente. La envoltura Continuity no se ha demostrado compatible con el schema de simulación; por tanto, overwrite del Continuity existente por esa ruta queda NOT DEMONSTRATED. No repetir la afirmación más amplia sin contraejemplo compatible.
- P09 (grafo de callers/imports) y O7 (todos los actores/capacidades que pueden afectar el perímetro) siguen siendo universos distintos. Clasificar `assistants.mjs` como ENTRYPOINT_LUMINA no excluye RAW-1 del análisis O7.
- Estado: O7 UNKNOWN/OPEN; claim amplio de exclusión de toda ruta Lúmina CONTRADICTED por RAW-1; RAW-1 static conditional writer CONFIRMED; RAW-2 overwrite del Continuity existente NOT DEMONSTRATED; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05-C RATIFICADA/P05 OPEN; E2/E3 PARTIAL; M0 INCOMPLETO.
- Evaluación actualizada: [NCS_M0_O7_P07C_P05_TRACEABILITY_EVALUATION_2026-11-27.md](BUILD/NCS_M0_O7_P07C_P05_TRACEABILITY_EVALUATION_2026-11-27.md), commit `33f26dec71f3dbc2bba113d42435c34d9cef16f5`, blob `c5955a5fcbca575a9547877dec1f614b5242a666`.
- Solo documentación y análisis estático de blobs existentes. Sin cambios de código/tests/workflows/CI, sin runtime/Termux/POCO ni efectos protegidos. `authorization: NOT_EVALUATED`; commissioning/protected effects STOP. No se seleccionó mecanismo ni se ratificó P07 V2.3.


---

## DELTA — RAW-1 LAUNCHER / ENVIRONMENT TRACE (2026-11-27)

- En el snapshot `d8b5ca8`, `package.json` expone `npm run assistants` → `node scripts/assistants.mjs` (blob `a42af401a51fde4d38488d136420506b3ed80b38`). El entrypoint lee `NEXO_LUMINA_MEMORY_PATH` desde `process.env`; si no existe, usa `.lumina-assistant-memory.json` (blob `5d773332acf1f762ea9e2eb48dfcf5a5267470d6`).
- `.github/workflows/lumina-simulation.yml` invoca `npm run assistants` sin configurar esa variable en el workflow inspeccionado (blob `e11a11b5101c992396737f3520c427c2c6c4f350`); corre en `ubuntu-latest`, fuera de R1, y usa el destino por defecto según el source revisado.
- La captura Termux previa no mostró el alias configurado en ese instante. No prueba ausencia sostenida. No se repitió la captura ni se ejecutó una nueva observación R1.
- Clasificación: launch surface package-script CONFIRMED; default path CONFIRMED; environment override capability CONFIRMED; workflow override NOT FOUND in inspected workflow; R1 alias NOT OBSERVED in prior capture; runtime write to protected Continuity NOT OBSERVED.
- O7 continúa UNKNOWN/OPEN: capacidad estática confirmada, configuración efectiva R1 no demostrada y enforcement de exclusión no demostrado. La siguiente prueba, si se autoriza, debe estar ligada a una invocación/ventana R1 concreta; no repetir el censo P09 ni la captura anterior.
- Evaluación actualizada: commit `9d24b401fe1c134e4731a20828b6ce0092b85df5`, blob `4e630342c06268a70334ed74957b7470eb066812`.
- Solo documentación y análisis estático. Sin runtime, tests, CI, workflows, Termux/POCO ni efectos protegidos. `authorization: NOT_EVALUATED`; STOP permanece.


---

## DELTA — COBERTURA REAL DE TESTS B2/B3 REVISADA (2026-11-27)

- Inspección estática (sin ejecutar tests) de `continuity-store.test.mjs`, blob `1219b88a78d4c2994e004566905a778ad3b67183`, y `chronicle-store.test.mjs`, blob `8e182932ae98ad40c3655f6be3bf5e0585bfac26`, contra el snapshot `d8b5ca8`.
- Cobertura existente que sí debe reconocerse: owner malformed/oversized fail-closed; stale lock fail-closed; contender interproceso espera mientras existe lock; retries de cleanup; persistencia confirmada separada de handoff fallido; rechazo de reintento en el mismo proceso tras release failure; Chronicle no borra lock cuyo token ya aparece distinto al momento de lectura.
- Gaps que permanecen: (1) no se demuestra reemplazo del lock entre el token check y `rm(lockPath)`, ni vínculo atómico entre objeto validado y objeto eliminado; (2) la prueba de BLOCKED persistente verifica el marcador process-local en el mismo proceso, no un nuevo proceso tras restart/crash; el test interproceso reanuda después de retirar explícitamente el lock; (3) no son pruebas de fsync, power-loss ni orden durable.
- B2: CONTRADICTED-CODE/GAP; B3: CONTRADICTED-CODE/GAP; P07-C UNKNOWN/BLOCKING; P05-C RATIFICADA/P05 OPEN. No describir el suite como carente de tests de lock, pero tampoco elevar esta cobertura parcial a PASS.
- Evaluación ampliada: commit `29d7359082e92f21fbafcc4be46f9f4464d91b5c`, blob `b9e31dbf128992818ca829214a1404d3879dec30`.
- Solo inspección estática/documentación. No se ejecutaron tests, CI, runtime, Termux/POCO ni efectos protegidos. `authorization: NOT_EVALUATED`; STOP permanece.

---

## DELTA — CAPTURA R1 TERMUX / PACKAGE LAUNCHER PREFLIGHT (2026-11-27)

- El propietario aportó una nueva captura de solo lectura a las 2026-11-27 04:25:19Z. Desde Termux HOME: `NEXO_STATE_PATH=UNSET`, `NEXO_LUMINA_MEMORY_PATH=UNSET`; `npm pkg get scripts.assistants` falló con `ENOENT` porque no estaba en el repositorio.
- Desde `/data/data/com.termux/files/home/aldea-ia`: branch local `main`, HEAD reportado `1834182a2eaf4b1bfe59f9802ce3e49fc89b2ca7`, script `assistants` = `node scripts/assistants.mjs`; ambas variables continuaron `UNSET`.
- Esta evidencia confirma el estado de esas variables en esa sesión y la declaración del package script en ese checkout. No es una invocación real: no se ejecutó `npm run assistants`; por tanto, el entorno efectivo del proceso hijo, la activación/uso RAW-1 y la exclusión del Continuity protegido siguen sin demostrarse.
- Evidencia preservada: `NEXO_NCS/PROOF/NCS_M0_R1_TERMUX_ENVIRONMENT_LAUNCHER_PREFLIGHT_2026-11-27.md`, commit `c94b55e6434c77090c53df098622525e4a0a8df3`, blob verificado `d75a049c647ae3e72ec5b5ad42d85997126613dd`.
- El HEAD local reportado `1834182a...` no se equipara al snapshot estático `d8b5ca8720908d926acc18130614cce132a43b5d`.
- Disposición sin cambio: O7 UNKNOWN/OPEN; P07-C UNKNOWN/BLOCKING; P05-C RATIFICADA/P05 OPEN; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; M0 INCOMPLETO. Sin ejecución de asistente, escrituras, pruebas, CI ni cambios de código.


---

## DELTA — TERMUX CHECKOUT RECONCILIATION AFTER RAW-1 PREFLIGHT (2026-11-27)

**Source:** owner-provided read-only Termux transcript in the current session. This record preserves the observed output; it does not assert that the local checkout or working tree was modified by this documentation update.

### Checkout and working-tree state

- Local repository: `~/aldea-ia`
- Branch: `main`
- HEAD: `1834182a2eaf4b1bfe59f9802ce3e49fc89b2ca7`
- `git status --short` reports modified tracked files: `src/exploration.js`, `src/main-stable.js`, `src/movement.js`, `src/simulation.js`, and four visual/settlement audit tests.
- It also reports untracked paths: one filename containing a quoted `how-ref | grep ...` fragment, `lumina-test.log`, multiple `.bak*` files under `src/`, and one filename containing a quoted `... referencia remota ...` fragment.
- These dirty/untracked paths are not part of the NCS evidence record and were not inspected, modified, staged, deleted, or cleaned. Their origin and relevance are UNKNOWN. Do not run broad cleanup or reset commands.

### Launcher and source comparison

- `package.json` at local HEAD declares `"assistants": "node scripts/assistants.mjs"`.
- `git grep` at local HEAD finds the launcher declaration and a workflow invocation at `.github/workflows/lumina-simulation.yml:35`; it finds no `NEXO_LUMINA_MEMORY_PATH` reference in the searched `package.json`, `scripts`, or `.github` paths.
- Local HEAD `scripts/assistants.mjs` blob: `1dc2a8f67acda080205ef61d31a8d297aa8d7d2c`.
- Prior static-analysis snapshot `d8b5ca8720908d926acc18130614cce132a43b5d` had `scripts/assistants.mjs` blob `5d773332acf1f762ea9e2eb48dfcf5a5267470d6`.
- The blobs differ. Direct source comparison confirms that the prior snapshot resolved `NEXO_STATE_PATH` and `NEXO_LUMINA_MEMORY_PATH` from the environment (with defaults), used strict state loading/persistence, and wrote the memory file. The local HEAD version hardcodes `STATE_PATH` to `../world-state.json` and `MEMORY_PATH` to `../.lumina-assistant-memory.json`; it reads state with a fallback and writes the memory file. The local version does not contain the two environment-variable resolutions or the prior `persistState` call.
- Local `package.json` blob: `bb413229b3049efb6de05698a9e852c0e2a61153`; snapshot blob: `a42af401a51fde4d38488d136420506b3ed80b38`. The package script is the same, but the test script lists differ materially. This transcript did not execute tests.

### Interpretation and limits

- The previous RAW-1 finding about an environment-configurable `NEXO_LUMINA_MEMORY_PATH` applies to snapshot `d8b5ca8`, not to the current local HEAD `1834182a`.
- For the current local HEAD, the source statically identifies a fixed relative Lúmina memory destination `../.lumina-assistant-memory.json`; the prior configurable path into Continuity is not present in this file version. This narrows the RAW-1 claim for this exact HEAD, but does not by itself prove runtime exclusion/enforcement, classify every possible writer, or close O7.
- The checkout is dirty. The transcript does not establish whether the modified/untracked files are related to NCS, Lúmina, another project activity, or accidental shell artifacts. Preserve them untouched pending owner-directed classification.
- No assistant invocation, Node execution, tests, CI, device mutation, protected-store access, staging, commit, reset, or cleanup occurred in this observation.
- This is a new local checkout observation, not a new product snapshot integrated into the NCS branch. No claim is made that local HEAD is the current remote product branch HEAD.

### Disposition

- Current local launcher declaration: CONFIRMED.
- Current local `assistants.mjs` source differs from the earlier static-analysis snapshot: CONFIRMED by distinct blob SHAs and direct content comparison.
- Environment-variable RAW-1 path in current local `assistants.mjs`: NOT PRESENT.
- Fixed Lúmina memory write in current local source: STATICALLY CONFIRMED.
- Runtime invocation/environment and complete writer exclusion: NOT OBSERVED / NOT DEMONSTRATED.
- O7: UNKNOWN / OPEN; reassess the scoped RAW-1 claim against this newer source without erasing the older snapshot finding.
- P07-C: UNKNOWN / BLOCKING; P05: OPEN; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

### Exact continuation point

Do not repeat the variable check, launcher declaration check, or source comparison for these exact SHAs. First classify the dirty/untracked working-tree entries without modifying them, and identify the provenance/remote relationship of local HEAD `1834182a`. Then determine whether this newer source snapshot is within the ratified NCS/P09 evidence scope. No invocation of `npm run assistants` is authorized by this record.


---

## DELTA — LOCAL HEAD REMOTE ANCESTRY CHECK (2026-11-27)

- GitHub `fetch_commit` successfully retrieved exact local Termux HEAD `1834182a2eaf4b1bfe59f9802ce3e49fc89b2ca7` from `snowdenxrp/aldea-ia`.
- Commit metadata: message `fix: encode visual audit metadata safely`; authored/committed 2026-09-21; the commit diff touches `functions/api/capture.js` only. This confirms the SHA is a real repository commit, not that the dirty working tree is clean or attributable to that commit.
- GitHub compare `main...1834182a2eaf4b1bfe59f9802ce3e49fc89b2ca7` returned status `behind`, `ahead_by=0`, `behind_by=6018`, with merge base equal to `1834182a...`. The local HEAD is therefore an ancestor of the current remote `main` at comparison time, not its current tip.
- A branch-name search for `1834182a` returned no matching branch. This does not prove the commit was never pointed to by a branch; it only records that the search returned none.
- Interpretation: local `main` is a historical checkout point relative to remote `main`. The 6,018-commit divergence makes it unsafe to treat local HEAD as the current product snapshot or infer that its dirty files match current remote product state. The comparison does not classify the local modifications/untracked files or establish NCS/P09 inclusion.
- No local checkout action, fetch/pull, reset, checkout, clean, staging, commit, launcher invocation, tests, CI, or runtime action was performed. Dirty/untracked paths remain untouched and UNKNOWN in provenance.
- Disposition unchanged: reassess only the scoped RAW-1 claim for the exact local source already compared; do not generalize it to current remote `main`. O7 UNKNOWN/OPEN; P07-C UNKNOWN/BLOCKING; P05 OPEN; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.
- Next step: obtain owner-provided read-only evidence to classify the dirty/untracked paths and determine whether the local checkout is intentionally pinned to a historical snapshot or is an accidental stale clone. Do not modify it to answer that question.

---

## DELTA — TERMUX DIRTY TREE CLASSIFICATION PREFLIGHT (2026-11-27)

**Source:** owner-provided read-only Termux transcript following the ancestry check. No local file was modified by this analysis.

### Remote/tracking refs
- git remote -v reports origin as git@github.com:snowdenxrp/aldea-ia.git for fetch and push.
- git branch -vv reports local main at 1834182a tracking local origin/main at the same SHA.
- This does not contradict the GitHub comparison already recorded: local remote-tracking refs have not been refreshed in this observation; the remote GitHub main was 6,018 commits ahead of that historical commit at comparison time. No fetch/pull was performed.

### Tracked modifications
- Eight tracked files modified: src/exploration.js, src/main-stable.js, src/movement.js, src/simulation.js, and four visual/settlement audit tests.
- Diff summary: 8 files, 297 insertions, 29 deletions; src/simulation.js accounts for 229 additions and 9 deletions in numstat.
- Paths and subject matter indicate simulation/visual-audit work, not NCS documentation or NCS core paths. This is a scope clue, not definitive provenance or ownership attribution. Diff content has not yet been inspected.

### Untracked paths and metadata
- Untracked files include lumina-test.log (10,747 bytes; timestamp 2026-09-22), multiple simulation/movement/needs/spatial .bak files (timestamps 2026-09-22/23), and two anomalous filenames containing shell-command/text fragments.
- Backup names describe incremental simulation work such as survival, emergency-rest, food-priority, rest-loop, discovery-priority, and movement. These are potentially valuable local work artifacts; do not delete or overwrite.
- Two backups src/simulation.js.bak-survival-cycle-v3 and src/simulation.js.bak-survival-cycle-v3b share SHA-256 c2386813af644c1e0abc2e088c9be890b3b5885ab1471a7a6e3cdc388041d022; they are byte-identical according to the supplied hashes.
- The metadata loop failed on the final anomalous filename because git ls-files --others --exclude-standard was consumed as newline-delimited text. A filename containing a newline or other unusual bytes can be split. Its actual metadata/hash remain UNKNOWN; the error does not establish that the file is absent.

### Interpretation and safety
- The checkout is a historical local base with stale local origin/main tracking metadata, plus substantial uncommitted simulation changes and untracked backups/log/artifacts. It is not a clean representation of current remote main and must not be used as the current product snapshot without a separate exact-SHA scope decision.
- The dirty tree appears related to simulation/Lúmina work by path names and backup labels, but definitive provenance remains UNKNOWN pending read-only diff/content inspection and NUL-safe filename inventory.
- No reset, clean, checkout, stash, fetch, pull, stage, commit, launcher invocation, tests, CI, or runtime action was performed. Preserve all local changes and backups.

### Exact next step
Use NUL-delimited path handling (git ls-files -z --others --exclude-standard) to inventory anomalous names safely, then inspect the tracked diff read-only to identify its project/functionality and whether any NCS-relevant path or protected-store reference exists. Do not execute project code. No need to repeat the branch/remote/HEAD ancestry check.

Gate disposition unchanged: O7 UNKNOWN/OPEN; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; E2/E3 PARTIAL; authorization: NOT_EVALUATED; commissioning/protected effects STOP; NCS M0 INCOMPLETE.


---

## DELTA — CONTINUACIÓN DE CIERRE M0 Y RECUPERACIÓN DEL ÁRBOL LOCAL (2026-11-28)

**Punto remoto de partida:** rama documental/técnica `ncs-m0-o7-p07c-traceability-2026-11-27`, HEAD anterior `602afee4e0b8d995b7eafd98add338831dc100b2`. Esta continuación se preserva en una rama separada `ncs-m0-active-closure-2026-11-28`; no modifica PR #110 ni PR #111.

### Evidencia local proporcionada por el propietario
- Checkout Termux: rama `main`, HEAD local `1834182a2eaf4b1bfe59f9802ce3e49fc89b2ca7`.
- Cambios tracked: 7 archivos modificados sin preparar y `tests/settlement-state-audit.test.mjs` preparado (42 líneas, +30/-12).
- Diff no preparado: 295 inserciones / 27 eliminaciones en 7 archivos.
- 17 archivos auxiliares `.bak*` y 2 rutas anómalas sin seguimiento; también `lumina-test.log`.
- No se ejecutó reset, clean, checkout, stash, stage, commit ni modificación del árbol. Todo permanece intacto y su procedencia sigue sin clasificarse por completo.

### Reutilización de evidencia técnica existente — NO REABRIR D5/D6
- D5/D6, geometría `-46..46`, región 8, origen `5:5`, uso dinámico de `getRegionKey()` y test settlement 1 PASS/0 FAIL permanecen como evidencia ya documentada. No repetir la auditoría.- C3/G2 permanece resuelto en `87decf9ec993b24f88ab2fb38bdeb117f458df3a`.
- P07-C/B2/B3: reutilizar la inspección estática fijada al snapshot de producto `d8b5ca8720908d926acc18130614cce132a43b5d`; blobs Continuity `c1eb81bf74d2df576079b3269ac4db22d87fe7b6`, Chronicle `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`, tests Continuity `1219b88a78d4c2994e004566905a778ad3b67183`, tests Chronicle `8e182932ae98ad40c3655f6be3bf5e0585bfac26`. Estos son los mismos objetos identificados por la reconciliación previa; no representan una nueva auditoría ni un PASS.
- Los gaps siguen siendo: B2 no demuestra identidad atómica entre objeto validado y objeto eliminado frente a sustitución TOCTOU; B3 no demuestra BLOCKED durable después de restart/crash en proceso independiente; no hay evidencia de fsync/power-loss.
- O7 sigue UNKNOWN/OPEN: la configuración efectiva durante la invocación R1 no está demostrada.

### Autoridad y límites aplicados
- Ratificación V2.1 registrada en commit `7d89f37f14f81c9eb25e051515a91d3e931cd13d`: permite trabajo técnico M0 acotado sobre contratos ratificados, cambios de código/tests/workflows y CI con sus salvaguardas.
- V2.1 no ratifica P07 V2.3, no cambia `authorization: NOT_EVALUATED`, no levanta STOP y excluye cambios a PR #110, modificaciones del entorno Termux/POCO, commissioning y efectos protegidos.
- No se seleccionó mecanismo nuevo. No se modificó código ni tests. No se ejecutó CI ni runtime.

### Próxima unidad de trabajo
Resolver primero la frontera de implementación sin tocar PR #110: identificar un target de código M0 autorizado y separable del PR excluido, y evaluar los oráculos vigentes de P07 V2.2 sin aplicar normativamente V2.3 no ratificada. Después abordar B2/B3 con un candidato que satisfaga O1–O9; no inventar marker, lock hermano, tombstone, epoch, daemon o journal ni convertir detección/retención en PASS.

**Disposición:** P05-C RATIFICADA / P05 OPEN; P07-C UNKNOWN/BLOCKING; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETO.

**Regla operativa reiterada:** antes de cualquier inspección, consultar STATUS/handoff/protocolo de no repetición y reutilizar blobs/SHAs vigentes. Cada avance o respuesta sustantiva se preservará con commit y verificación remota antes de continuar. No afirmar guardado hasta comprobar commit y contenido remoto.


---

## DELTA — PRECEDENCIA P07 V2.2+V2.3, DECISIONES OWNER Y TARGET B2/B3 (2026-11-28)

**Corrección de precedencia:** el checkpoint anterior contenía una afirmación desactualizada al decir que P07 V2.3 no estaba ratificada. La decisión propietaria posterior prevalece: `NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md`, blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`, ratifica los tres documentos V2.2 y los tres deltas V2.3. La punta remota de la rama de ratificación es `c8bc045f1eabd584090f99e9c8092f80df433b60`. V2.3 es normativa vigente solo como delta en los puntos que corrige; no selecciona mecanismo ni cierra P07.

**Decisiones propietarias ya ratificadas y no reabrir:**
- P07-A: raíz única explícita; aliases/rutas ambiguas no aceptadas por defecto, STOP/UNKNOWN.
- O6/G5: reclasificación manual del propietario por incidente, con expediente; ninguna señal técnica autoriza readmisión.
- APP-OWNER: atribución estricta del objeto exacto a operación/rol/lifecycle; si no se demuestra, retener residuo.
- Residuos: retención indefinida en M0; sin TTL, cuota ni purga automática.
Fuente: `NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md`, blob `6cc5b21448abc3d31e284aebda0d1b7be3e32514`.

**Target de código identificado sin modificar PR #110:**
- PR #110 permanece OPEN/DRAFT; head branch `ncs-lumina-decoupling-2026-10-29` en `d8b5ca8720908d926acc18130614cce132a43b5d`; base `ncs-clean-architecture` en `4d6432cd74af7c24c15b5a3c4bd1dbb79f181bc8`.
- Su lista de cambios incluye `continuity-store.mjs`, `continuity-service.mjs` y `continuity-store.test.mjs`; la rama del PR y el objeto PR quedan inmutables.
- `ncs-m0-active-closure-2026-11-28` desciende del snapshot de producto y los cinco blobs de Continuity/Chronicle y tests consultados coinciden exactamente con el head de PR #110. Por ello existe baseline reproducible para una rama hija M0 independiente. Ningún cambio se hará en la rama/head del PR ni se actualizará el PR.

**Paquete de diseño preservado:** `BUILD/NCS_M0_B2_B3_VERIFIABLE_DESIGN_PACKAGE_2026-11-28.md`, creado en commit `d1efbce253bb87063ec1b784184acaeed9d0d83e`. Define oráculos B2/O4 y B3/O1-O2-O5-O6 a partir de V2.2+V2.3 y decisiones propietarias; no elige mecanismo, no implementa y no ejecuta pruebas.

**Siguiente trabajo:** comparación de mecanismos contra criterios ratificados y la matriz Android/Termux ya existente, sin repetir el análisis de los mismos blobs ni el fingerprint histórico. Luego, solo si hay mecanismo compatible, rama hija independiente, implementación y tests con revisión independiente. O7/P09/O8/E2-E3/O9 y dependencias P05/P01/P02 permanecen gates separados.

**Estado:** P05 OPEN; P07 OPEN; P07-C UNKNOWN/BLOCKING; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETO. Sin cambios en runtime/tests/workflows/PR #110/#111/Termux/POCO; sin tests/CI/syscalls ni efectos protegidos.


### DELTA — SUFICIENCIA DE CANDIDATOS B2/B3 (2026-11-28)

Se preservó `BUILD/NCS_M0_B2_B3_CANDIDATE_SUFFICIENCY_REVIEW_2026-11-28.md`, commit `6f3562244522550406acc00a349f7a3d80da3d26`. Es una evaluación incremental contra V2.2+V2.3 y las decisiones D1–D4/O6 ratificadas; reutiliza la comparación Android/Termux previa y la matriz O1–O9, sin repetir el barrido de código ni el fingerprint.

Conclusión técnica: ningún candidato individual documentado satisface B2/O4 + B3/O1/O2/O5 y sus dependencias. Node path APIs/token/unlink y lock file/PID/TTL son insuficientes; dirfd/openat2 solo restringe resolución; flock/fcntl/OFD solo coordina participantes cooperativos mientras vive el lock; SQLite podría persistir estado si se configura/verifica, pero no resuelve por sí sola el namespace externo ni cleanup replacement-safe. La composición dirfd/openat2 + lock de kernel + estado transaccional independiente queda como hipótesis de investigación, no arquitectura seleccionada ni demostrada.

B2 requiere APP-OWNER, seam interno real y oráculo del objeto efectivamente afectado; ante atribución ambigua se retiene el residuo. B3 requiere BLOCKED fuera del proceso, crash real y lectura independiente, sin readmisión por PID/edad/ausencia/ENOENT; O6 exige decisión manual del propietario por incidente. D4 mantiene retención indefinida.

**Mecanismo seleccionado: NINGUNO.** B2/O4 UNKNOWN/BLOCKING; B3/O1/O2/O5 GAP/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09/O7 OPEN/UNKNOWN; O8 UNKNOWN; O9 PARTIAL. Sin cambios ejecutables ni pruebas/CI/syscalls/Termux/POCO.


### DELTA — DESCOMPOSICIÓN ADVERSARIAL DE COMPOSICIÓN B2/B3 Y CORTES DE CRASH (2026-11-28)

Se preservó `BUILD/NCS_M0_COMPOSED_ADMISSION_CRASH_CUT_ANALYSIS_2026-11-28.md`, commit `7bc596e0904594adce97aee42166884bcea6bef2`. Reutiliza la matriz O1–O9 reconciliada y los deltas P07 V2.3 ratificados; no reabre los blobs de implementación ya auditados.

Hallazgo: la composición debe separar admisión viva, estado persistente, resolución anclada, APP-OWNER y oráculo del seam real. Un lock de kernel solo serializa mientras vive; un registro transaccional podría conservar un estado no disponible, pero necesita CAS/linealización, anclaje de namespace, VFS/sidecars, durabilidad y anti-reinitialization probados. dirfd/openat2 no vuelve unlinkat una operación compare-and-unlink. Se documentaron nueve contraejemplos, incluidos crash tras lock, carrera de CAS, sustitución de registro/lock, cleanup de sustituto, ENOENT fail-open, APP-OWNER inferido y RAW-1.

Se explicitó la máquina semántica candidata AVAILABLE / OWNED / BLOCKED-UNKNOWN y sus cortes de crash, sin escoger representación ni afirmar que OWNED satisface automáticamente la literalidad O1. Se requiere demostrar que toda nueva invocación interpreta cualquier estado durable no resuelto como STOP/BLOCKED, y que no hay recreación silenciosa como AVAILABLE.

**Resultado:** composición = HIPÓTESIS DE TRABAJO, no arquitectura seleccionada. Mecanismo NINGUNO. B2/O4 UNKNOWN/BLOCKING; B3/O1/O2/O5 GAP/UNKNOWN; O7/P09 UNKNOWN/OPEN y claim amplio afectado por RAW-1; O8 UNKNOWN; O9 PARTIAL; P05/P07 OPEN; P07-C UNKNOWN/BLOCKING; M0 INCOMPLETO. Sin cambios ejecutables ni pruebas/CI/syscalls/crash injection/Termux/POCO.


### DELTA — TRAZABILIDAD A1–A5 / B1–B6 DE ACTORES Y OBLIGACIONES (2026-11-28)

Se preservó `BUILD/NCS_M0_A1_A5_B1_B6_ACTOR_AND_OBLIGATION_TRACEABILITY_2026-11-28.md`, commit `0fd2bf856cf944e1e7deaadb4230586f90e9ed54`. Esta unidad ejecuta la siguiente acción indicada por el contrato O7/P07-C del 2026-11-26: correlaciona el inventario ya existente de actors/paths, RAW-1/RAW-2, entrypoints y O1–O9 con A1–A5/B1–B6. No repite búsquedas Termux ni auditoría de los mismos blobs.

Hallazgos de trazabilidad: los entrypoints Nexo/Chronicle y APIs inferiores path-based están identificados, pero P09 sigue OPEN/UNKNOWN por pre-read, loaders no literales y consumidores externos. RAW-1 (`assistants.mjs` + `NEXO_LUMINA_MEMORY_PATH`) es una capacidad de escritura directa por alias; su ausencia en el shell Termux capturado solo acota ese instante. Por tanto, el claim amplio que incluya esa capacidad sin exclusión/enforcement está CONTRADICTED; un claim R1 más estrecho permanece UNKNOWN/STOP hasta demostrar exclusiones positivas. RAW-2 y `simulate.persistState(statePath)` se mantienen como capacidades condicionales, no como alias activos observados.

B1 permanece UNKNOWN por target/namespace; B2 CONTRADICTED-CODE/GAP por cleanup por nombre y falta de seam APP-OWNER; B3 GAP/CONTRADICTED-CODE por estado process-local, PID/edad y ENOENT; B4 política manual por incidente ratificada, enforcement/procedimiento verificable GAP; B5 sin crash tests/target durability; B6 bloqueado por conjunto. O7/P09 son gates separados.

**Siguiente cuestión verificable:** definir qué claim R1 exacto puede sostenerse sin incluir RAW-1/RAW-2 como escritores habilitados y qué evidencia positiva los excluye del activo protegido durante toda la ventana. UNSET no es prueba de exclusión. No modificar Lúmina, sus scripts ni configuración como parte de esta unidad.

**Estado:** P09 OPEN/UNKNOWN; O7 CONTRADICTED para claim amplio con RAW-1 y UNKNOWN/STOP para alcance estrecho no probado; B2/O4 UNKNOWN/BLOCKING; B3/O1/O2/O5 GAP/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; P05/P07 OPEN; P07-C UNKNOWN/BLOCKING; M0 INCOMPLETO. Sin cambios ejecutables ni pruebas/CI/syscalls/crash injection/Termux/POCO.


---

## DELTA — ALCANCE R1 RECONCILIADO CON RAW-1 / RAW-2 (2026-11-28)

Se actualizó el documento canónico de trazabilidad existente `BUILD/NCS_M0_A1_A5_B1_B6_ACTOR_AND_OBLIGATION_TRACEABILITY_2026-11-28.md` en commit `e3af8bb6d0324d17247cfd36dadd6865543ec156`, blob `ce84de19346fc57341d18d736d9d5b7b051fd994`, sección 8. Esta reconciliación reutiliza las decisiones R1 del 2026-11-02, el perímetro O7/P07 ratificado el 2026-11-27 y las pruebas ya preservadas; no crea una nueva decisión propietaria ni repite inventarios.

**Conclusión precisa:** R1 sí permite sostener un claim normativo de autorización/control operacional delimitado: durante una ventana identificada, el propietario es el único lanzador autorizado desde una sesión interactiva Termux manual; ningún otro escritor está autorizado; actores relevantes no controlados o no clasificables activan STOP; los riesgos residuales UNKNOWN aceptados permanecen explícitos. R1 no es una garantía de aislamiento técnico ni afirma que todas las rutas de código sean incapaces de alcanzar el activo.

**Aplicación al perímetro ratificado:** cualquier capacidad Lúmina, alias, path, launcher o proceso que pueda afectar Continuity, sus locks/temporales/publicación/root/namespace sigue dentro de O7. RAW-1 no se excluye por separación de stores ni por variables UNSET: su capacidad estática condicional está confirmada en snapshot `d8b5ca8`, pero uso runtime no observado y exclusión no demostrada. RAW-2 mantiene clasificación más estrecha: path configurable confirmado, overwrite del Continuity existente NOT DEMONSTRATED por la validación de schema previa. La captura UNSET en shell no es invocation-bound y pertenece al HEAD local histórico `1834182a`, distinto del snapshot estático `d8b5ca8`.

**Evidencia que falta:** vincular en una ventana R1 concreta el destino/objeto exacto, launcher autorizado, proceso y entorno efectivo del hijo; demostrar que RAW-1 no se lanzó o que su path efectivo no puede resolver al perímetro protegido; y mantener control de actores relevantes durante la ventana. La evidencia actual no satisface esos puntos. No se ordena ni autoriza una nueva operación Termux.

**Estado sin promoción:** R1 ACCEPTED BY OWNER (normativo); E2/E3 PARTIAL/NOT CLOSED; RAW-1 STATIC CONDITIONAL WRITER CONFIRMED / runtime NOT OBSERVED / exclusion NOT DEMONSTRATED; RAW-2 overwrite NOT DEMONSTRATED; O7 UNKNOWN/OPEN; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05 OPEN; B2/O4 UNKNOWN/BLOCKING; B3/O1/O2/O5 GAP/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETO.

No hubo cambios ejecutables, tests, CI, workflows, PR #110/#111, Termux/POCO ni stores. No se declaró PASS ni cierre de gate.


---

## DELTA — CONSISTENCIA DE TRAZABILIDAD R1 Y SIGUIENTE DEPENDENCIA B1/O8 (2026-11-28)

Se corrigieron dos conclusiones heredadas en `BUILD/NCS_M0_A1_A5_B1_B6_ACTOR_AND_OBLIGATION_TRACEABILITY_2026-11-28.md` que habían quedado desactualizadas tras la reconciliación R1 §8. La actualización se preservó en:
- commit `f3992b14a8ad356c5de7f4485ef9c6306a5d075d`, blob `3e95def180627a54dd5f2066604126d5f4747d52`: separa aceptación normativa R1 de evidencia operacional E2/E3 y corrige la clasificación de O7 a UNKNOWN/OPEN.
- commit `e31ee40c73b140d1543a94705a11ef751cbc3c2b`, blob `2afc6e439bfc585fa5ee45250141f0b16cb0f021`: sustituye la pregunta R1 ya resuelta por la siguiente dependencia real B1/O8.

**Corrección de consistencia:** R1 ACCEPTED BY OWNER es una decisión de autorización/control operacional delimitado, no una garantía de aislamiento. No exige inventario/exclusión universal de Android. RAW-1 mantiene capacidad estática condicional confirmada; uso runtime no observado y exclusión del perímetro no demostrada. O7 permanece UNKNOWN/OPEN; no se cambia a PASS ni se atribuye escritura efectiva.

**Siguiente dependencia concreta:** B1/O8 requieren fingerprint del target R1 real, filesystem/namespace, raíz canónica, permisos y condiciones de durabilidad ligados a SHA y ventana. Un scratch fixture o CI puede probar lógica, pero no cerrar el target Android/Termux ni O8. La rama no contiene evidencia nueva suficiente de ese fingerprint; no se inventa target ni se inspecciona/modifica Termux/POCO desde esta revisión. B5 tampoco puede reclamar durabilidad del target sin esta base.

**Estado sin promoción:** B1 UNKNOWN; O8 UNKNOWN; B5 GAP/UNKNOWN; O7 UNKNOWN/OPEN; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05 OPEN; E2/E3 PARTIAL; O9 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETO.

No hubo cambios de código/tests/workflows/configuración, no se ejecutaron tests/CI/syscalls/crash injection, no se modificaron PR #110/#111 ni Termux/POCO/stores. No se declaró PASS ni cierre de gate.


---

## DELTA CORRECTIVA — FINGERPRINT HISTÓRICO PARCIAL DEL TARGET R1 (2026-11-28)

**Corrección de precisión:** la delta anterior dijo que no había evidencia nueva suficiente de fingerprint del target; eso no debe interpretarse como ausencia de fingerprint histórico. El expediente `BUILD/NCS_M0_TERMUX_R1_OWNER_ACCEPTANCE_AND_E2_E3_EVIDENCE_2026-11-02.md`, blob `3ba45d5fd9e9e3912047f198fc2838e46849ed6f`, sí contiene una caracterización parcial de la publicación restringida previamente autorizada:
- Destino: `$HOME/.nexo-continuity.json`; root canónica `/data/data/com.termux/files/home`.
- Android 16/API 36; UID/GID 10378; contexto SELinux observado `u:r:untrusted_app_27:s0:c122,c257,c512,c768`.
- Verificación independiente posterior: archivo regular, no symlink, UID propietario coincidente con UID Termux, modo `0600`, tamaño 283 bytes y SHA-256 `3a1d5f25f00c7ba0e030fe8b99dda074b48f9b7950bd80d8a86f46de36236a81`.
- La publicación fue una inicialización vacía restringida en la ventana documentada del 2026-11-02; no repetirla ni tocar el objeto.

**Fingerprint aún incompleto para B1/O8/B5:** el expediente no preserva un fingerprint suficiente del filesystem/mount/namespace: `st_dev/st_ino`, mount ID/context, filesystem y opciones de montaje, kernel/runtime exactos vinculados al mismo target/ventana, ni evidencia de fsync(file)/fsync(directory) o power-loss durability. Tampoco demuestra simultáneamente R-OBJ/R-NAME ni que el target histórico sea equivalente al snapshot SHA actual de producto. El preflight del 2026-11-27 pertenece a un checkout local histórico distinto y solo observa variables UNSET; no completa esos campos.

El documento de trazabilidad fue actualizado en commit `3f9b1a35e7aa42869b7706642766bc97e03392d7`, blob `65ab25ffcba51f17ddf94777eaa1ead9ded65129`, con el fingerprint parcial y la lista precisa de faltantes. B1/O8 siguen UNKNOWN; B5 GAP/UNKNOWN. No se inicia una nueva ventana ni se solicita repetir publicación/lectura del objeto. Solo evidencia read-only adicional ya preservada o una futura captura expresamente autorizada y ligada a una ventana podría cerrar la brecha.

Sin acceso al objeto protegido, sin Termux/POCO, sin runtime/tests/CI/syscalls/crash injection y sin cambio de gates. `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETO.


---

## DELTA — P01-G: CEREMONIA CLI PRESENTE, BYPASS DE API SIN CERRAR (2026-11-28)

Se creó `BUILD/NCS_M0_P01_G_AUTHORIZATION_BOUNDARY_REVIEW_2026-11-28.md`, commit `8d428ef424ce12a26c0bdc6e393a0ccf405fe6e4`. Reutiliza la regla P01-G ratificada y el ejercicio histórico; no repite bootstrap ni toca el objeto real.

**Lo que sí está demostrado:** el package script `nexo:continuity:bootstrap` existe; el launcher CLI exige TTY, presenta root/path/destino/snapshot/ventana, calcula digest y exige `PUBLICAR <digest>`. La publicación restringida histórica y su verificación independiente están documentadas. RE-01/RE-02 permanecen IMPLEMENTED/EXERCISED en sus alcances documentados.

**Brecha nueva y concreta:** `continuity-service.mjs` exporta `bootstrapNexoContinuityStore(options)` sin exigir TTY ni confirmación humana; `scripts/nexo-continuity.mjs` reexporta esa API; `createNexoContinuityStore` devuelve `initializeExclusive` directamente. Son superficies estáticas capaces de alcanzar la primera creación sin pasar por la ceremonia CLI. No hay evidencia de que se hayan usado para la publicación real; es capacidad de bypass, no uso runtime demostrado. El digest/expectedDestination no constituye identidad ni autoridad. P09 no demuestra ausencia de consumidores alternos.

**Disposición:** P01-G = regla humana ratificada + camino CLI ejercitado + enforcement de frontera incompleto/UNKNOWN. RE-01/RE-02 no cierran el no-bypass. P09 OPEN/UNKNOWN; E2/E3 PARTIAL; P05 OPEN; P07-C UNKNOWN/BLOCKING; `authorization: NOT_EVALUATED`; ROOT_READY no establecido; commissioning/protected effects STOP; NCS M0 INCOMPLETO.

**Siguiente unidad:** comparar diseños acotados para cerrar no-bypass en primera creación y mapearlos contra el universo P09 declarado. No re-publicar ni tocar el objeto real; no modificar PR #110/#111, Lúmina ni Termux/POCO; no iniciar STEP 7. Sin código/tests/CI en esta unidad documental.


---

## DELTA — P01-G: SUPERFICIES ADICIONALES DE PRIMERA CREACIÓN (2026-11-28)

La revisión P01-G se amplió en commit `f69e0e3c21873c567b9abb32be09ca29e72ff3cd`, blob `4b38e36d477bf03d65b1c8e909024b9bf2f3b76f`.

Además del bootstrap directo y de la fábrica con initializeExclusive, continuity-service.mjs permite openNexoContinuityOwner({allowEmptyInitialization:true}) para crear snapshot vacío cuando falta el store; legacyMemory también puede activar una ruta de inicialización/migración. No se afirma que estas rutas hayan sido usadas en el objeto real. Su capacidad estática confirma que el launcher CLI no es la única superficie write-capable.

Comparación documental de cierres A–D quedó registrada sin seleccionar mecanismo: confirmación humana en cada API; encapsular inicialización; argumento/token/capability caller-supplied (rechazado por autocertificable); o confiar solo en el CLI (insuficiente sin cobertura). El alcance debe incluir initialize, initializeExclusive, bootstrapNexoContinuityStore, allowEmptyInitialization, legacyMemory y todos los reexports/callers.

**Estado:** P01-G RULE RATIFIED / CLI PATH EXERCISED / NO-BYPASS GAP UNKNOWN; RE-01/RE-02 IMPLEMENTED/EXERCISED; E2/E3 PARTIAL; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; NCS M0 INCOMPLETO. Sin cambios ejecutables ni pruebas. No repetir la publicación histórica ni tocar el objeto real.


---

## DELTA — EVIDENCIA ESTÁTICA DE TESTS SOBRE LA API P01-G (2026-11-28)

Se amplió el expediente P01-G en commit `fa30906f1c00b9014c3f12a2147503b575c346b5`, blob `07f734e121412326b68ba94774fa9386d960caee`.

La prueba existente `continuity-bootstrap-launcher.test.mjs` verifica que el CLI sin TTY se detiene; después llama directamente a `bootstrapNexoContinuityStore` y crea un fixture temporal sin ceremonia CLI. `continuity-contract.test.mjs` también ejercita directamente bootstrap y `initializeExclusive` sobre fixtures. Esto confirma por el propio contrato de tests que la API de servicio/store es no interactiva. No es ejecución nueva ni evidencia de que se haya usado para el objeto real. El test de opciones no prueba positivamente `allowEmptyInitialization: true`; esa capacidad se mantiene como hallazgo estático del servicio.

**Consecuencia:** la brecha P01-G no es solo teórica: el camino de test/producto admite inicialización directa en fixtures, mientras el CLI aplica TTY/digest. Para cerrar no-bypass se requiere separar el test seam de la interfaz de producción y mapear todos los callers; no borrar pruebas de store ni cambiar su intención. Tests modificados requieren justificación por requisito y revisión independiente. Ningún test se ejecutó en esta revisión.

Estado sin promoción: P01-G RULE RATIFIED / CLI PATH EXERCISED / NO-BYPASS GAP UNKNOWN; P09 OPEN/UNKNOWN; E2/E3 PARTIAL; P05 OPEN; P07-C UNKNOWN/BLOCKING; M0 INCOMPLETO.


---

## DELTA — CANDIDATO PREFERIDO DE DISEÑO NO-BYPASS P01-G (2026-11-28)

Se preservó `BUILD/NCS_M0_P01_G_NO_BYPASS_DESIGN_CANDIDATE_2026-11-28.md`, commit `a280822d3a639b97cc426289b8ceff402cd95916`.

Recomendación técnica: encapsular las superficies write-capable de primera creación y dejar un único entrypoint de producción detrás de la ceremonia humana ya ejercitada, con guard arquitectónico del import graph P09. La fábrica general no debe exponer initialize/initializeExclusive; open owner no debe auto-inicializar por allowEmptyInitialization ni usar legacyMemory como migración M0; el wrapper de compatibilidad no debe reexportar bootstrap. Los tests de store deben conservar fixtures reales mediante soporte interno de test separado y una prueba adicional de no-bypass, con revisión independiente.

No se recomienda authorized/token/digest como argumento caller-supplied. ESM internal no es aislamiento absoluto; el claim queda limitado a R1/P09, no a procesos hostiles same-UID excluidos por R1.

**No está seleccionado ni implementado.** Antes de código: reconciliar callers exactos P09, comprobar que el cambio puede ir en rama hija sin modificar PR #110/#111 y preservar todos los oráculos de store. P01-G enforcement GAP/UNKNOWN; P09 OPEN/UNKNOWN; E2/E3 PARTIAL; P05 OPEN; P07-C UNKNOWN/BLOCKING; M0 INCOMPLETO.


---

## DELTA — P09 AMPLIADO PARA NO-BYPASS DE PRIMERA CREACIÓN (2026-11-28)

Se actualizó el expediente P09 existente (sin repetir el grafo general) en commit `d8c85455329c39202c82e08d1da7d893adb2ae46`, blob `a3502b8a6db8435e56ca02ec787aa2262bcc43d1`.

Se añadieron las superficies exactas: bootstrapNexoContinuityStore directo, reexport de compatibilidad, initialize/initializeExclusive del store factory, allowEmptyInitialization y legacyMemory; y se contrastaron con tests existentes que permiten bootstrap directo en fixtures sin TTY. El guard de import graph actual clasifica dominios/roots pero no impone que solo el launcher pueda alcanzar la primitive de primera creación.

**Resultado:** P09 general OPEN/UNKNOWN; P09 bootstrap no-bypass GAP/UNKNOWN; P01-G regla ratificada + CLI path ejercitado + enforcement completo no demostrado; RE-01/RE-02 IMPLEMENTED/EXERCISED en alcance histórico; E2/E3 PARTIAL. Sin código/tests/CI ni acceso al objeto real. No se promueve ningún gate.


---

## DELTA CORRECTIVA — ATRIBUCIÓN DE CALLERS P01-G / P09 (2026-11-28)

Las revisiones P09 y P01-G se precisaron en commits:
- P09: `64df5dd58bf5afd1d3b5af1516f10370384ad3b4`, blob `2fe73631565e24aa9f09d15e1c40345dd6289f9f`.
- P01-G: `4917318efb21b607d06fb843a3d751d832e0b00d`, blob `fecfde36b74c39fdf385c90c4309dd01ee6db3da`.

El caller productivo conocido Chronicle append bloquea `initializeContinuity=true` antes de store I/O; no atribuirle ejercicio del bypass allowEmptyInitialization. En el set de archivos revisado, el caller productivo visible de bootstrap directo es el CLI; las llamadas directas adicionales observadas son tests sobre fixtures. No hay evidencia de uso runtime alterno sobre el objeto real.

La brecha permanece porque bootstrap/store/initialize APIs y reexports son superficies importables, y consumidores externos/dinámicos no están cerrados por P09. La clasificación correcta es capacidad estática + cobertura incompleta, no explotación ni caller productivo alterno observado.

Estados: P01-G enforcement GAP/UNKNOWN; P09 OPEN/UNKNOWN; E2/E3 PARTIAL; P05 OPEN; P07-C UNKNOWN/BLOCKING; M0 INCOMPLETO. Sin ejecución de tests/código ni cambios runtime.


---

## DELTA — P01-G/P09: READINESS AUDIT DE NO-BYPASS (2026-11-28)

Se preservó `BUILD/NCS_M0_P01_G_P09_NO_BYPASS_IMPLEMENTATION_READINESS_2026-11-28.md`, commit `f8d61174681ca65059566197723966b2e5fc21b9`, blob `392c14ff1b39651102d2c564155c9009bcbaa2ce`.

La revisión read-only confirmó que los blobs actuales de servicio, store, wrappers, launcher, package y tests coinciden con los citados por la evidencia previa. Se incorporó explícitamente `runNexoContinuityBootstrapCli(argv, io)` como superficie programática exportada adicional: el I/O inyectable no acredita identidad de operador. Se documentó la matriz de tratamiento de bootstrap directo, initialize/initializeExclusive, allowEmptyInitialization, legacyMemory, reexports y test support.

**Resultado:** no-bypass P01-G sigue GAP/UNKNOWN; P09 OPEN/UNKNOWN; E2/E3 PARTIAL. El candidato de encapsulación + launcher único + guard sigue siendo propuesta, no mecanismo ratificado. Próximo paso: decisión propietaria acotada antes de implementación en rama hija; PR #110/#111 intactos. Sin cambios de código/tests/workflows, sin ejecución de tests/CI, sin Termux/POCO/objeto protegido, sin bootstrap ni efectos. P05 OPEN; P07-C UNKNOWN/BLOCKING; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETO.


## DELTA — CHECKPOINT DE INVENTARIO DE CALLERS P01-G/P09 (2026-11-28)

Se preservó el inventario ampliado y las implicaciones para la implementación atómica en [NCS_M0_P01_G_P09_CONTINUITY_CALLER_INVENTORY_CHECKPOINT_2026-11-28.md](BUILD/NCS_M0_P01_G_P09_CONTINUITY_CALLER_INVENTORY_CHECKPOINT_2026-11-28.md), commit `95a2b1ab5e424b924fbe294147f3cd4f7dc28dc4`.

Se confirmaron las superficies de servicio/store, wrapper de compatibilidad, CLI, package script y seis grupos de callers de tests. Los tests de store/contrato contienen oráculos reales de filesystem, locking, exclusividad, carreras y cleanup que deben preservarse; los tests de migración/options deben pasar a probar que el API productivo rechaza legacyMemory/allowEmptyInitialization y no crea destinos, con fixtures seed solo por test support.

El guard de import graph actual no aplica política sobre primitivas Continuity. El inventario de esta unidad es una expansión verificada, no una afirmación de exhaustividad: el code search no devolvió resultados y no es evidencia de ausencia. P09 debe limitar explícitamente el claim al universo declarado y sus superficies comprobables; imports dinámicos calculados/consumidores externos permanecen fuera de lo demostrado.

Sin cambios de código/tests, sin ejecución runtime/CI, sin Termux/R1 ni acceso al objeto protegido. P01-G RATIFICADO / enforcement NOT IMPLEMENTED; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; B1/O8 UNKNOWN; `authorization: NOT_EVALUATED`; protected effects STOP; **NCS M0 INCOMPLETO**.


## DELTA — RECONCILIACIÓN DEL ÁRBOL COMPLETO P01-G/P09 (2026-11-28)

Se amplió el checkpoint de callers en commit `0b95b126b3180e165f9ee93abe65895918a7f972`. La inspección del Git tree recursivo del SHA base `7e8dd92b118aad392780140987c675ea4e733f00` devolvió 3.226 rutas sin truncamiento; se revisaron los módulos productivos Nexo, scripts, 50 tests Nexo y workflows Nexo relevantes.

Hallazgos adicionales: `src/nexo/application/chronicle-append.mjs` es consumidor productivo de service/store, pero su guard bloquea `initializeContinuity=true` antes de cualquier store I/O; el flag redundante se eliminará al convertir open a load-only. `continuity-queries.mjs` usa `loadCurrent`. Se detectaron más callers de fixtures heredados en chronicle-runtime, entrypoint, mission-request-preview, mission-preview-input-resource-limit, repair-owner-lifecycle, repair-session, repair-settlement-crash-cuts, repair-mission-verification, simulation-restart-persistence y temporary-cleanup-bounds. Los workflows M0 acceptance/chronicle/mission-status/repair-crash-cuts/settlement-replay y mission-admission-continuity activan parte de esos tests y deben permanecer alineados con los cambios.

La reconciliación ya no se limita a los cinco tests iniciales. Próximo paso de implementación: diseñar un seam test-only común y migrar todos los fixtures afectados preservando oráculos; confirmar métodos usados por cada consumidor productivo antes de reducir la facade; implementar el cambio atómico y ampliar guard P09 sobre source/package/workflow universe. El inventario estático no demuestra ausencia de imports calculados ni consumidores externos.

No hubo cambios ejecutables ni tests/CI/runtime/Termux/R1/objeto protegido. P01-G RATIFICADO / enforcement NOT IMPLEMENTED; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; B1/O8 UNKNOWN; `authorization: NOT_EVALUATED`; protected effects STOP; **NCS M0 INCOMPLETO**.


## DELTA — IMPLEMENTACIÓN P01-G/P09 Y CI DEL SHA EXACTO (2026-11-29)

Se implementó en la rama hija `ncs-m0-p01g-no-bypass-implementation-2026-11-28` el mecanismo ratificado de encapsulación + CLI único + guard arquitectónico. El registro detallado está en [NCS_M0_P01_G_IMPLEMENTATION_PROGRESS_2026-11-29.md](BUILD/NCS_M0_P01_G_IMPLEMENTATION_PROGRESS_2026-11-29.md).

SHA de código probado: `e356f62560d4eb107bd57f2c5ffc341e8893b91d`. Los nueve checks de GitHub Actions asociados a ese SHA terminaron SUCCESS, incluido el workflow determinista que ejecutó `npm test` completo. El log de ese run confirma que el guard P01-G pasó para los roots estáticos y los imports dinámicos literales declarados, y que las pruebas de store, owner, Chronicle, reparación y cleanup pasaron.

Cambios principales: store público load/conditional-commit solamente; inicializadores movidos a módulo interno; bootstrap de producción alcanzable únicamente desde el CLI foreground confirmado; owner open load-only y rechazo de `legacyMemory`/`allowEmptyInitialization`; retirada de reexports de bootstrap y del runner CLI inyectable; fixtures de tests aislados en `tests/nexo/support`; caller Chronicle append ajustado; tests y workflows M0 actualizados.

La primera ejecución CI en SHA anterior detectó un import duplicado en `simulation-restart-persistence.test.mjs`; se corrigió y la nueva ejecución de nueve checks en `e356f625...` quedó completamente verde.

**Límite:** CI-VERIFIED aplica a ese SHA y al universo probado. P09 general continúa OPEN/UNKNOWN para imports dinámicos calculados, consumidores externos y cargas no soportadas. La revisión independiente de cambios de tests exigida por la ratificación sigue PENDING. No hubo nueva ventana R1, acceso/escritura al objeto real, bootstrap real, commissioning ni efectos protegidos. `authorization: NOT_EVALUATED`; ROOT_READY no establecido; protected effects STOP. P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; B1/O8 UNKNOWN. **NCS M0 permanece INCOMPLETO.**


---

## DELTA — P01-G ADVERSARIAL TEST CORRECTIONS AND EXACT-SHA CI (2026-11-29)

La revisión adversarial de tests se amplió con correcciones focalizadas, sin mezclar P05 ni P07 en la rama P01-G.

SHA exacto de código/tests: `49796e164b4fd34fa9dcd252055414fa1d3143f1`. GitHub Actions confirmó 9/9 workflows SUCCESS con `head_sha` idéntico. El workflow determinista ejecutó `npm test`, el guard P01-G en un paso independiente, el contrato runtime de la fachada pública, las pruebas del CLI foreground (digest correcto, digest incorrecto y expiración), y la regresión de cleanup temporal.

Correcciones:
- El helper de fixtures exige igualdad profunda del snapshot persistido cuando la publicación devuelve conflicto.
- CI invoca el guard P01-G de forma independiente.
- La fachada pública se verifica en runtime: solo `loadCurrent` y `commitIfCurrent`, objeto congelado y sin inicialización al construir.
- El CLI real se prueba con pseudo-terminal sin exportar el runner privado; confirmación exacta publica, digest incorrecto bloquea y ventana expirada bloquea sin escribir.
- El guard canonicaliza rutas relativas/absolutas/`file://`, rechaza aliases no soportados, incluye CommonJS, bloquea loaders calculados en el universo declarado y sigue el cierre transitivo de imports locales.

Checkpoint de revisión: `BUILD/NCS_M0_P01G_TEST_REVIEW_CHECKPOINT_2026-11-29.md`. Run determinista exacto: https://github.com/snowdenxrp/aldea-ia/actions/runs/46225039562.

**Límite de aceptación:** el autor realizó revisión de fuente/diff, pero no se autoaprueba. La aprobación del propietario sobre las modificaciones de tests sigue pendiente conforme a la declaración de autorización M0 ratificada. P01-G no se declara cerrado hasta esa aprobación y la revisión del límite de claim. P09 continúa OPEN/UNKNOWN para consumidores externos y loaders no demostrados; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL. NCS M0 permanece INCOMPLETO. No hubo merge a `main`, nueva ventana R1, operación Termux/POCO, acceso/bootstrap real de Continuity, commissioning, repair ni efectos protegidos. `authorization: NOT_EVALUATED`; protected effects STOP.


---

## DELTA — P01-G FIXTURE CONFLICT ORACLE AND REVALIDATION (2026-11-29)

Se añadió una prueba determinista del caso de carrera R-TEST-03: un escritor competidor publica un snapshot distinto después del preflight de ausencia y antes de la inicialización del fixture. El helper rechaza el conflicto con `NEXO_TEST_CONTINUITY_FIXTURE_CONFLICT_MISMATCH`; la prueba comprueba que el snapshot competidor permanece intacto. El nuevo test está incluido en `npm test`.

SHA exacto de código/tests: `ce2f32b7f5f47eb8122c184e11de2f0718c390e1`. Los cuatro workflows disparados por este cambio terminaron SUCCESS con ese `head_sha`; el workflow determinista confirmó `npm test`, guard P01-G independiente, contrato runtime de la fachada, fixture-conflict test, CLI positivo/expirado/digest incorrecto y cleanup temporal.

Run determinista: https://github.com/snowdenxrp/aldea-ia/actions/runs/46225217972.

La aprobación del propietario sobre las modificaciones de tests sigue pendiente; no hay autoaprobación del autor. P01-G no se declara cerrado. P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; NCS M0 INCOMPLETO. `authorization: NOT_EVALUATED`; commissioning y protected effects STOP.


## DELTA — P01-G OWNER APPROVAL AND FOLLOW-UP GUARD REVIEW (2026-11-29)

El propietario aprobó expresamente las modificaciones de tests P01-G descritas en el checkpoint, limitado a continuar su revisión/cierre dentro de la autorización M0 ya ratificada. No aprueba P09/P05/P07-C ni commissioning/efectos protegidos; no sustituye revisión independiente ni CI exacto.

La revisión independiente identificó una omisión adicional del guard: `module.require()` y `process.mainModule.require()`. Se añadieron extracción de imports literales y rechazo de llamadas calculadas, con self-checks, en SHA de código/tests `68bb9469cac6f186c637f84a0d4a5417655d1446`. La fuente se recuperó de GitHub y se confirmó la presencia de las correcciones. CI exacto para ese SHA está PENDIENTE; los checks del SHA anterior no se heredan.

P01-G OPEN hasta CI exacto y aceptación del límite de claim; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; NCS M0 INCOMPLETO. `authorization: NOT_EVALUATED`; commissioning/protected effects STOP.


## DELTA CORRECTIVA — P01-G CI EXACTO Y LÍMITE P09 (2026-11-29)

La nota anterior que dejaba CI del SHA `68bb9469cac6f186c637f84a0d4a5417655d1446` como pendiente queda SUPERADA. Se recuperaron los check-runs y workflow-runs de GitHub: **9/9 SUCCESS**, todos con `head_sha` idéntico al SHA de código/tests. El workflow determinista ejecutó `npm test`, guard P01-G independiente y cleanup bounds; su log confirma además facade runtime, fixture conflict oracle y CLI positivo/expirado/digest incorrecto. Runs: 46229820067, 46229820049, 46229820097, 46229820066, 46229820094, 46229820085, 46229820077, 46229820140, 46229820084.

Disposición: P01-G no-bypass enforcement CI-VERIFIED dentro de los roots/universo de repositorio declarados. No prueba ausencia universal de loaders calculados no reconocidos, consumidores externos/procesos fuera del repositorio ni evidencia de ventana R1. P09 general permanece OPEN/UNKNOWN. La última rama remota continúa aislada; no se modifica `main`, PR #110 ni PR #111. P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; O7 UNKNOWN/OPEN; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETO.


## DELTA — REVISIÓN INDEPENDIENTE ACOTADA P01-G R-TEST-09 (2026-11-30)

Se completó revisión independiente de fuentes en el SHA exacto de código/tests `860062859b95b59265e6f1f8d0c9a3bec736a791`; no se revisaron commits documentales posteriores como código probado.

Informe canónico: [NCS_M0_P01G_RTEST09_INDEPENDENT_REVIEW_2026-11-30.md](BUILD/NCS_M0_P01G_RTEST09_INDEPENDENT_REVIEW_2026-11-30.md), commit `b94ac6dd0fbc491a59ec027f151234274c83d02d`, blob `5172d51beb923cb78228d2352ad79c5a40ac7e32`.

**Veredicto: PASS WITH CONDITIONS.** R-TEST-09 RESOLVED en el SHA evaluado. La facade acepta únicamente `filePath`, `lockDeadline`, `lockWaitMs`, rechaza `fsModule`/claves no permitidas/símbolos/accessors sin evaluar getters y conserva el objeto público load/commit-only. Se inspeccionaron los callers productivos solicitados en `continuity-service.mjs`, `continuity-queries.mjs` y `chronicle-append.mjs`; todos usan opciones permitidas. No se encontró caller productivo con `fsModule`.

El claim P01-G puede mantenerse solo dentro de los roots declarados y la sintaxis de imports/loaders reconocida por el guard. El guard no es parser JavaScript completo ni prueba ausencia de loaders reflectivos arbitrarios, launchers/consumidores externos o actores fuera del universo. P09 permanece OPEN/UNKNOWN; no declarar universal no-bypass ni P09 cerrado.

La revisión fue documental/read-only: no se modificaron código/tests/workflows, no se ejecutaron tests locales ni runtime/Termux/POCO/R1, bootstrap, cleanup, readmission o efectos protegidos. La evidencia CI 9/9 exact-SHA permanece la registrada en los checkpoints previos; esta revisión no la presenta como ejecución nueva.

Estado global sin cambio: P05 OPEN; P07-C UNKNOWN/BLOCKING; P09 OPEN/UNKNOWN; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.


---

## DELTA — CONTINUITY HANDOFF M0 / P01-G TOKENIZER (2026-12-04)

Se preservó el handoff de continuidad para el siguiente chat:
`BUILD/NCS_M0_CONTINUITY_HANDOFF_2026-12-04.md`, commit `90ec1e904e154b679cc8c707b794095224a7ebb7`.

El handoff registra: misión exclusiva de cierre NCS M0; protocolo obligatorio de no repetición y navegación; gates conservadores vigentes; estado local conocido del tokenizer P01-G; corrección del fixture aún no confirmada por el usuario; secuencia exacta de validación pendiente; y límites de autorización/efectos protegidos.

**Instrucción pendiente del propietario:** el usuario indicó que faltó entregar una instrucción, pero su contenido literal no aparece en la conversación disponible. Queda registrada como pendiente explícita; no se inventa ni se interpreta como autorización. Solicitarla en el próximo chat y preservarla literalmente cuando sea proporcionada.

El commit del handoff es documental. No valida ni incorpora el parche local no confirmado del tokenizer, no declara P01-G cerrado y no modifica el estado global: P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; **NCS M0 INCOMPLETE**.


## DELTA — P01-G SESIÓN DE CONTINUIDAD LOCAL/REMOTO (2026-12-04)

Se añadió el checkpoint de continuidad al handoff vigente: [NCS_M0_CONTINUITY_HANDOFF_2026-12-04.md](BUILD/NCS_M0_CONTINUITY_HANDOFF_2026-12-04.md), commit documental creado en esta sesión. Registra la salida local de Termux (`ahead 1`, un archivo modificado), el commit de regex `890195980ceac813b4ae7cccd07136589f842250`, la diferencia local visible contra FETCH_HEAD (dos líneas en blanco), la comparación GitHub de la rama (cinco commits documentales por encima de 89019598, cero detrás), los límites de evidencia y las instrucciones no destructivas para el siguiente chat.

**No se sincronizó ni modificó el worktree local.** No se declara igualdad byte-a-byte, no se afirma que las dos líneas en blanco sean el único delta sin hash local, y no se afirma CI exact-SHA para 89019598. No hubo ejecución nueva de tests en esta sesión.

Gates sin cambio: P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 active; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 implementation pending; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; **NCS M0 INCOMPLETE**.


## DELTA — P01-G LOCAL/REMOTE RECONCILIATION AND NEXT VALIDATION (2026-12-05)

El propietario reportó desde `~/aldea-ia-p01g-fix`:
- Branch `ncs-m0-p01g-f1-f3-correction-2026-11-30`.
- HEAD local `1207d091637bc781879a6c15154f0f8fdfbb4652`.
- `git status --short --branch` no mostró paths modificados; sí mostró `ahead 4` contra la tracking ref local `origin`.
- Blob local de `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`: `a5e5d2e6ec1ed17d6b561471ca68a3075c9f0265`.

Verificación directa GitHub (no se confió en la tracking ref): comparación de HEAD local contra la rama remota real devolvió `identical`, ahead 0 / behind 0. El blob del test recuperado desde la rama remota coincide exactamente con el blob local. La indicación `ahead 4` corresponde a una tracking ref local obsoleta; no representa commits pendientes de publicar. No ejecutar pull/push/reset/merge para resolver esa indicación.

Revisión acotada del código actual: el tokenizer elimina comentarios como trivia antes del análisis de loaders; las pruebas actuales conservan casos R-TEST-10 (comentarios de bloque/línea y loaders calculados fail-closed) y R-TEST-11 (query, fragment y segmento percent-encoded). La resolución usa URL de archivo, limpia query/fragment y decodifica el pathname antes de resolver el filesystem. Las correcciones anteriores siguen integradas en el test actual junto con la corrección regex; no restaurar el archivo antiguo de `412a062...`.

El HEAD `1207d091...` es un checkpoint documental posterior al código; no tiene check-runs ni combined status asociados. El workflow `.github/workflows/nexo-deterministic-tests.yml` (blob `16c855ad89850a37a1131156f8bddddb86bbedb8`) incluye `workflow_dispatch` y ejecuta `npm test`, el guard P01-G independiente y bounded temporary cleanup. Su filtro de push no incluye esta rama actual; por tanto, la validación del HEAD actual debe solicitarse por dispatch manual seleccionando exactamente esta rama y verificando que el run devuelva `head_sha=1207d091...`. No se ha ejecutado todavía esa batería en este checkpoint.

**Siguiente paso único:** ejecutar el workflow determinista por `workflow_dispatch` sobre la rama actual; revisar el SHA exacto y los tres pasos. No repetir F1–F3, R-TEST-10/11, tokenizer, fixture, fast-forward ni comparación local/remota. Mantener P01-G OPEN hasta evidencia CI exact-SHA aplicable y revisión de los demás requisitos vigentes; P09 OPEN/UNKNOWN y M0 INCOMPLETE.


## DELTA — P01-G TEMPLATE INTERPOLATION REVIEW FIX PREPARED; SECOND REVIEW PENDING (2026-12-05)

### Reconciled branch and exact patch
- Branch: `ncs-m0-p01g-template-interpolation-fix-2026-12-05`.
- Reconciled starting HEAD: `2eb45d26adc3a5c240201ff3eaa2817f6d2f14cc`; GitHub compare initially confirmed identical.
- Code/test commits added:
  - `0da5e99d4de9b3bf4739472898e766f911375bc6`: remove redundant `hadInterpolation` branch and report an unterminated interpolation when a nested template scan ends inside an interpolation.
  - `d347443639cfb62a257c437dbe01944ce343b822`: permanent E1–E8 malformed-input fail-closed assertions and R–U escape-parity fixtures.
- Guard path: `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`.
- Guard blob at code/test tip: `f3c64601ec9dfb2eba192fd4b6b9f63434863ae4`.
- Only this one code/test file changed in the two-commit code patch. No runtime, workflow, dependency, or production caller changes.

### Claude review disposition and owner decisions
- Independent review of the scanner baseline returned **REQUEST CHANGES**. No bypass/false negative was found in the cases exercised; the review requested permanent malformed-input assertions and a corrected diagnostic.
- H-1 accepted: E1–E8 are now permanent `assert.throws` fixtures.
- H-2 accepted: redundant variable/branch removed; E2 additionally asserts the unterminated-interpolation diagnostic.
- R–U escape-parity cases promoted into permanent fixtures.
- H-3 accepted as a documented pre-existing false positive (`obj.import(x)` may be treated as computed loader); do not change scanner behavior.
- H-4 accepted as a documented recursion-depth limitation (very deep nesting can throw RangeError; fail-closed); do not rewrite recursion.
- H-5: exclude broken predecessor `d3a0b48b` as valid evidence; retain corrected scanner baseline `1322a8e8`.
- Full adjudication and exact-SHA second-review request: `NEXO_NCS/BUILD/NCS_M0_P01G_TEMPLATE_INTERPOLATION_REVIEW_ADJUDICATION_AND_SECOND_REVIEW_REQUEST_2026-12-05.md`.

### Verification boundary / next action
- GitHub compare confirms the branch contains the two code/test commits above plus this documentation checkpoint, with no divergence from the reconciled base.
- Three adjacent workflows started on code/test SHA `d347443639cfb62a257c437dbe01944ce343b822`; they do not run the P01-G guard or full `npm test`, and cannot be used as acceptance evidence.
- No local focused guard run, full `npm test`, or exact-SHA CI acceptance is claimed.
- Claude's second independent review of the exact diff through `d347443639cfb62a257c437dbe01944ce343b822` is pending. After review: resolve any requested changes, then execute the focused guard and broader tests on the final code/test SHA, and obtain applicable exact-SHA CI.
- Do not repeat the A–AD matrix, 209-file comparison, old tokenizer diagnosis, F1–F3, regex fixture repair, or earlier caller search absent new contradictory evidence.

### Gates and safety
P01-G remains OPEN pending second review and exact validation. P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 active; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 implementation pending. `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP. NCS M0 remains INCOMPLETE. No M1, STEP 7, device/Termux/POCO, YubiKey, commissioning, or protected effects.


### DELTA — P01-G ADJACENT WORKFLOWS FINISHED (2026-12-05)

The three push-triggered workflows associated with code/test SHA `d347443639cfb62a257c437dbe01944ce343b822` have now completed successfully:
- Run `47585171019`: STEP 4 semantic validation — SUCCESS.
- Run `47585170993`: STEP 5 outcome classification — SUCCESS.
- Run `47585170983`: bounded mission admission and restart continuity — SUCCESS.

These runs remain adjacent regression signals only. They do not execute `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs` or `npm test`; no P01-G guard PASS or full-suite PASS is inferred. No open pull request currently exists for this branch. Second independent Claude review remains pending; P01-G remains OPEN and NCS M0 remains INCOMPLETE.



### DELTA — P01-G FOLLOW-UP REVIEW APPROVED (2026-12-05)

Claude completed the narrow independent follow-up review of exact code/test SHA `40abc93d57d672afaabffeb398b37ed4a8e7b899`, test blob `aca865e7fdc13f2375fb46cc1c9db775e7e22dca`. Result: **APPROVE for the E1–E8 assertion-specificity observation only**.
- All eight expected-error regexes matched the actual tokenizer messages in a fixture-by-fixture probe.
- A negative control with a deliberately mismatched pattern was rejected.
- The assertion loop pairs the eight fixtures with the eight expected patterns; focused test on an export of the exact commit exited 0.
- Diff was limited to E1–E8 assertion strengthening plus documentation; no runtime, workflow, dependency, or production caller changes. R–U were not re-executed in this follow-up, by design; their earlier review results remain the available evidence.
- Claude did not run full `npm test` or CI. This limited approval does not close P01-G.

**Next validation:** execute the focused guard and required broader suite against exact code/test SHA `40abc93...`, then obtain applicable exact-SHA CI. Do not infer execution from GitHub read-back or adjacent workflows. P01-G OPEN; NCS M0 INCOMPLETE; all other gates and M0 safety boundaries unchanged.


## DELTA — P01-G FOLLOW-UP APPROVAL PRESERVED; EXACT-SHA DETERMINISTIC CI STILL PENDING (2026-12-06)

- Remote branch verified: `ncs-m0-p01g-template-interpolation-fix-2026-12-05`; exact HEAD `c230872254a5b9f70d855d02b86fe76dc3494dd6`.
- Claude's narrow follow-up approval remains scoped to E1–E8 assertion specificity on code/test commit `40abc93d57d672afaabffeb398b37ed4a8e7b899`, guard blob `aca865e7fdc13f2375fb46cc1c9db775e7e22dca`; do not broaden this approval beyond that observation.
- GitHub compare `40abc93...` → `c230872...`: 7 commits ahead, 0 behind. The only four paths changed are STATUS, the continuity handoff, and the two P01-G review documents. No code/test/workflow path changed after the approved code/test commit.
- Workflow `.github/workflows/nexo-deterministic-tests.yml` exists on this branch and includes `workflow_dispatch`; its job runs `npm test`, the P01-G architecture guard independently, and bounded temporary cleanup regression.
- GitHub reports no `workflow_dispatch` run associated with exact HEAD `c230872...`. The three adjacent push workflows on `40abc93...` are SUCCESS but do not replace this deterministic suite. No full-suite/guard/cleanup PASS is claimed here.
- **Next action:** manually dispatch the deterministic workflow on this exact branch, then verify GitHub reports `head_sha=c230872254a5b9f70d855d02b86fe76dc3494dd6` and all three test steps succeed. Do not dispatch against another branch or transfer results from another SHA.
- P01-G remains OPEN pending this exact-SHA evidence and any remaining acceptance criteria. NCS M0 remains INCOMPLETE; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 active; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 implementation pending; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP. M0-only; no M1, STEP 7, YubiKey, or protected effects.


## DELTA CORRECTIVA — HEAD DOCUMENTAL ACTUALIZADO TRAS PRESERVAR CHECKPOINT (2026-12-06)

La preservación de la verificación anterior creó dos commits documentales después de `c230872254a5b9f70d855d02b86fe76dc3494dd6`: STATUS `3ee27a785c637250de7934d208253e364ddf3555` y handoff `1bbcf999382eac08765c2e5dfbe2c46511fb236d`. GitHub branch read-back confirma que el HEAD remoto actual es `1bbcf999382eac08765c2e5dfbe2c46511fb236d`.

Compare desde el código/tests aprobado `40abc93d57d672afaabffeb398b37ed4a8e7b899` hasta este HEAD: 9 commits ahead, 0 behind; siguen modificados exclusivamente los mismos cuatro archivos documentales (STATUS, handoff y dos documentos de revisión P01-G). No cambió código, tests ni workflow. **La instrucción vigente para el dispatch es seleccionar esta rama y exigir `head_sha=1bbcf999382eac08765c2e5dfbe2c46511fb236d`**, no el HEAD anterior `c230872...` citado en el checkpoint precedente. El workflow determinista no tiene run `workflow_dispatch` registrado para el HEAD actual al momento de esta comprobación. P01-G OPEN; M0 INCOMPLETE; gates y límites sin cambio.


## DELTA — P01-G DETERMINISTIC CI EXACT-SHA PASS VERIFIED (2026-12-06)

GitHub Actions run [47587724371](https://github.com/snowdenxrp/aldea-ia/actions/runs/47587724371), run #4636, workflow `Nexo — deterministic persistence tests`:
- Event: `workflow_dispatch`; branch: `ncs-m0-p01g-template-interpolation-fix-2026-12-05`.
- Exact `head_sha`: `58c8683df8d28b72164e1826195ef16a23cb49d2`.
- Run: `completed / success`; job `tests`: `completed / success`.
- Steps: Checkout, Node.js, Install, `Run tests` (`npm test`), `Run P01-G architecture guard independently`, `Bounded temporary cleanup regression`, and post-job cleanup all completed successfully.
- Job logs explicitly show `npm test` completing successfully, P01-G guard command `node tests/nexo/p01g-continuity-no-bypass-guard.test.mjs` passing, and `node tests/nexo/temporary-cleanup-bounds.test.mjs` passing.
- GitHub branch read-back independently confirms branch HEAD equals the run's exact `head_sha` `58c8683...`.
- The approved code/test SHA is `40abc93d57d672afaabffeb398b37ed4a8e7b899`; its follow-up independent approval is limited to E1–E8 assertion specificity. Compare from `40abc93...` to run SHA `58c8683...` was previously established as documentation-only; this run tests the same code/test tree plus documentation. No code/test/workflow changes were introduced between those SHAs.

**Disposition:** the previously pending deterministic validation is now evidenced on the exact branch HEAD. Record PASS for this validation set only. Do not infer universal loader coverage, close P09, or claim global M0 closure. Keep P01-G's overall gate disposition conservative until its canonical acceptance criteria are reconciled with this new evidence; do not repeat this CI, focused guard, npm test, cleanup regression, E1–E8 review, or SHA ancestry comparison absent new code/test SHA or contradictory evidence.

Global gates unchanged pending adjudication: NCS M0 INCOMPLETE; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 active; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 implementation pending; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP. M0-only.


## DELTA — RECONCILIACIÓN P07-C / O7 TRAS CI P01-G EXACT-SHA (2026-12-06)

### Evidencia nueva y límite de P01-G
- GitHub Actions run 47587724371 (#4636), workflow `Nexo — deterministic persistence tests`, evento `workflow_dispatch`, ejecutó sobre SHA exacto `58c8683df8d28b72164e1826195ef16a23cb49d2`; job `tests` y los pasos `npm test`, guard P01-G independiente y bounded temporary cleanup regression terminaron SUCCESS.
- GitHub fetch del run por SHA/evento y lectura de jobs confirma la ejecución. Compare `40abc93d57d672afaabffeb398b37ed4a8e7b899` → `58c8683df8d28b72164e1826195ef16a23cb49d2`: 11 commits ahead, 0 behind; exclusivamente cuatro documentos (STATUS, handoff y dos solicitudes/adjudicaciones de revisión P01-G). No hubo cambios posteriores de código/tests/workflows.
- Registrar PASS solo para este conjunto de validación exact-SHA. No repetir npm test, guard independiente, cleanup, E1–E8 review ni comparación de ancestry sin nuevo SHA o evidencia contradictoria. No convertir este resultado en cierre global M0 ni en cierre de P09; conservar la adjudicación global de P01-G hasta reconciliar sus criterios canónicos.

### Reconciliación reutilizada — no repetir inventarios
Fuentes remotas ya existentes, leídas en esta rama:
- `NEXO_NCS/BUILD/NCS_M0_D2_P05_P07_CRASH_PERSISTENCE_AND_ADMISSION_PROOF_OBLIGATIONS_2026-11-07.md`, blob `7af04a84748bb1174ca5c361d8d0ed24b8d97a43`.
- `NEXO_NCS/BUILD/NCS_M0_O7_P07C_P05_TRACEABILITY_EVALUATION_2026-11-27.md`, blob `b9e31dbf128992818ca829214a1404d3879dec30`.
- `NEXO_NCS/DECISIONS/NCS_M0_O7_P07_PROTECTED_ASSET_PERIMETER_OWNER_RATIFICATION_2026-11-27.md`, commit registrado `9e2d04f645f386853221228e5038f885ee27d13c`.
- `NEXO_NCS/BUILD/NCS_M0_D0_D1_D2_D3_DECISION_REGISTER_2026-10-24.md`, blob `53691bce19edc20c6a3acb6dd99aca4d6d58e33a`; §10.6 mantiene la decisión C para B2/P01-B (no seleccionar todavía).
- `NEXO_NCS/OPERATIONS/NON_REPETITION_PROTOCOL.md`, blob `0b96b8402b9db092b31841d6000723dac047e450`; el propio documento sigue marcado como propuesta en PR #111, no integrada en rama canónica. Se usa como disciplina de continuidad sin afirmar integración ni ampliar autoridad.

### Activo protegido y perímetro — RATIFICADOS, no volver a definir
El propietario ratificó el 2026-11-27: (1) archivo primario Nexo Continuity; (2) locks/objetos de coordinación; (3) temporales y archivos de publicación/reemplazo; (4) root/directorio y namespace relevante; (5) Chronicle como store separado, protegido contra interferencia y colisiones con el namespace Continuity. Nexo y Lúmina siguen separados. La ratificación no selecciona primitiva, no ratifica P07 V2.3, no autoriza implementación/operación y no cierra O7/P07-C. La anterior acción documental de “definir el perímetro” queda satisfecha por esta decisión; no repetirla.

### O7 — capacidad, uso y enforcement separados
- RAW-1: `scripts/assistants.mjs` lee `NEXO_LUMINA_MEMORY_PATH` de `process.env` y escribe directamente en esa ruta. Si apunta a Continuity y el JSON es parseable, existe capacidad estática condicional de escritura sin admisión Nexo visible. Clasificación: STATIC CONDITIONAL WRITER CONFIRMED; uso en R1 NOT OBSERVED; enforcement/exclusión NOT DEMONSTRATED.
- Superficie conocida: `npm run assistants` invoca el entrypoint; sin variable usa `.lumina-assistant-memory.json`; el workflow Lúmina inspeccionado no establece el override y corre fuera de R1. Una captura Termux previa mostró la variable UNSET en ese shell/instante; no prueba ausencia sostenida ni sanitización de futuras invocaciones.
- RAW-2: `NEXO_STATE_PATH` es una capacidad de path configurable, pero el overwrite de un Continuity existente por el caller inspeccionado NO ESTÁ DEMOSTRADO porque `loadStateStrict()` valida primero el schema de simulación. No repetir la afirmación más amplia sin contraejemplo compatible o caller nuevo.
- P09 (grafo de callers/imports dentro del universo declarado) y O7 (todos los actores/capacidades que pueden escribir o afectar el perímetro) son universos distintos. No reutilizar clasificación ENTRYPOINT_LUMINA para excluir RAW-1 de O7.
- Estado: O7 UNKNOWN/OPEN; la afirmación amplia de exclusión de Lúmina sin enforcement está CONTRADICTED por RAW-1. O8 UNKNOWN; P09 OPEN/UNKNOWN; no claim universal.

### P07-C — B2 y B3 siguen bloqueantes; no escoger mecanismo
- B2 (P07-C cleanup replacement-safe): Continuity/Chronicle validan token y después ejecutan cleanup por path (`rm(lockPath, { recursive: true })`); no hay vínculo atómico demostrado entre el objeto validado y el objeto eliminado. Los tests existentes cubren discrepancia de owner observada al leer, pero no sustitución adversarial entre check y rm. Estado: CONTRADICTED-CODE/GAP.
- B3 (BLOCKED durable/interproceso): `lockReleaseFailures` es process-local en el snapshot inspeccionado; la cobertura de fallo persistente reintenta en el mismo proceso. No hay evidencia de que un proceso nuevo, después de crash/restart, observe BLOCKED durable; ENOENT/ausencia en seams descritos puede limpiar el marcador local y permitir nueva adquisición. Estado: CONTRADICTED-CODE/GAP.
- Tests existentes sí cubren malformed/oversized owner fail-closed, stale lock fail-closed, espera de contender, retries de cleanup y separación entre persistencia confirmada y handoff fallido. No describirlos como inexistentes; tampoco elevarlos a PASS de B2/B3. No son pruebas fsync/power-loss.
- P05-C RATIFICADA como política; P05 OPEN. O1/O4/O5 siguen GAP/CONTRADICTED-CODE; O6 GAP; O9 PARTIAL. P07-C UNKNOWN/BLOCKING.
- Importante desambiguación: B2/P01-B del registro de decisiones tiene decisión del propietario C — NO SELECCIONAR TODAVÍA. Esa C no decide ni resuelve el subrequisito B2 de P07-C (cleanup replacement-safe). No mezclarlos.
- P07 V2.2 permanece base de propuesta; P07 V2.3 es delta NO RATIFICADA. No implementar V2.3 ni escoger flock/fcntl/OFD/dirfd/openat2/marker/lock hermano/tombstone/epoch/daemon/journal por inferencia.

### Siguiente acción acotada
Reconciliar la superficie de configuración RAW-1 y el procedimiento R1 autorizado con el contrato O7, sin repetir el censo P09, la captura Termux anterior ni el barrido lock/release del snapshot `d8b5ca8`. Una observación de entorno solo será válida si es nueva, ligada a una invocación/ventana R1 y expresamente autorizada; la evidencia documental actual no autoriza ejecutar esa observación. Mantener B2/B3 bloqueados hasta que exista una decisión de mecanismo y autorización aplicable; no editar runtime/tests ni ejecutar cleanup/readmission.

### Gates y límites
P07-C UNKNOWN/BLOCKING; P05-C RATIFICADA / P05 OPEN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; P09 OPEN/UNKNOWN; E2/E3 PARTIAL/NOT CLOSED; P08 implementation pending; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE. M0-only; no M1, STEP 7, YubiKey, commissioning, device operations or protected effects.


## DELTA — PROPUESTA DE POLÍTICA DE LANZAMIENTO LÚMINA / RAW-1 (2026-12-06)

- Propuesta creada: `NEXO_NCS/BUILD/NCS_M0_O7_RAW1_LUMINA_LAUNCH_POLICY_PROPOSAL_2026-12-06.md`; commit `9751afd954d72734b240db113596716ec60c6933`.
- Clasificación: DOCUMENTACIÓN / PROPUESTA PENDIENTE DE RATIFICACIÓN. No es implementación, enforcement ni PASS O7.
- Evidencia de base: `scripts/assistants.mjs` blob `5d773332acf1f762ea9e2eb48dfcf5a5267470d6` usa `NEXO_LUMINA_MEMORY_PATH` para seleccionar `MEMORY_PATH` y termina escribiendo con `fs.writeFile()`; `package.json` blob `3e3c5c2b950ef6539a6de2e94268c38190ba5a8d` expone `npm run assistants`; workflow `.github/workflows/lumina-simulation.yml` blob `e11a11b5101c992396737f3520c427c2c6c4f350` ejecuta `npm run assistants` y luego `npm run simulate`, sin declarar explícitamente el override en el YAML inspeccionado; test `tests/assistant-cli-decoupling.test.mjs` blob `fe8aa7f87ed402926669ffbb9fbb748845146da4` usa el env override para fixtures.
- Política propuesta LP-1…LP-6: retirar el override ambiental de producción; rechazo fail-closed temprano si está presente; destino fijo dentro de namespace Lúmina aprobado tras verificar su mapping canónico P08; cubrir entrypoint directo y npm/workflow; conservar separación de stores y no producir efectos parciales. La propuesta NO decide todavía el path canónico exacto.
- Criterios LP-T1…LP-T10 incluyen variable presente/vacía, invocación directa/npm/workflow, path/symlink/traversal, integridad de payload opaco, universo P09, CI exact-SHA y observación R1 solo con autorización aparte.
- Plan de implementación documentado, no ejecutado. No se modificó runtime, tests, package, workflow ni configuración. No se ejecutaron tests, CI, Termux ni operaciones de filesystem sobre stores.
- Estado sin cambio: RAW-1 capacidad estática condicional confirmada; R1 runtime use NOT OBSERVED; enforcement NOT DEMONSTRATED; O7 UNKNOWN/OPEN; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05-C ratificada / P05 OPEN; `authorization: NOT_EVALUATED`; M0 INCOMPLETE; STOP preservado.
- Siguiente acción: revisión/ratificación del propietario de LP-1…LP-6 y confirmación documental del destino canónico Lúmina conforme al mapping P08. No implementar antes de resolver esas precondiciones.


## DELTA — P08 NO RESUELVE EL DESTINO CANÓNICO DE MEMORIA LÚMINA (2026-12-06)

- Releído en la rama actual `ncs-m0-p01g-template-interpolation-fix-2026-12-05` el artefacto `NEXO_NCS/BUILD/NCS_M0_P08_ROOT_TO_STORE_MAPPING_AND_CHRONICLE_INIT_RECONCILIATION_2026-11-07.md`, blob `1ced1d0d9c435db9d224a5d347e16ea0d89af237`. Su estado explícito: **P08 OPEN / LAYOUT UNSELECTED / NO LAYOUT RATIFIED**.
- P08 trata el mapping de stores Nexo Continuity y Chronicle. `<root>/.nexo-continuity.json` + `<root>/.nexo-chronicle.json` es pareja candidata no ratificada; no establece un path para la memoria de aprendizaje Lúmina `.lumina-assistant-memory.json`.
- La reconciliación de separación de stores, blob `503fb64dedc999c0ac0f386de798dd3cce65b8f6`, apoya mantener la memoria Lúmina separada de Continuity operacional, pero tampoco ratifica su ubicación física.
- **Resultado:** el destino canónico Lúmina no puede derivarse de P08. No asumir HOME, el default actual ni un subdirectorio. LP-2 permanece BLOCKED hasta una decisión explícita compatible con la separación de stores. LP-1…LP-6 siguen siendo propuesta documental no ratificada; no hay autorización de implementación derivada de esta lectura.
- No repetir la lectura P08 ni la reconciliación de separación sin cambio de blob/decisión/evidencia. No se modificó ni ejecutó runtime, tests, package, workflow, stores o dispositivo; no se hizo I/O sobre stores.
- Gates: P08 OPEN; O7 UNKNOWN/OPEN; RAW-1 static conditional writer confirmed / R1 use not observed / enforcement not demonstrated; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05-C ratificada / P05 OPEN; `authorization: NOT_EVALUATED`; NCS M0 INCOMPLETE; protected effects STOP; UNKNOWN-STOP. M0-only.
- Siguiente acción: obtener una decisión explícita sobre namespace/path canónico de Lúmina compatible con la separación Nexo/Lúmina, y adjudicar LP-1…LP-6. No implementar ni ejecutar observación R1 mientras esas precondiciones sigan sin resolver/autorización.


## DELTA — PAQUETE DE DECISIÓN RAW-1: NAMESPACE FÍSICO DE LÚMINA (2026-12-06)

- Creado `NEXO_NCS/DECISIONS/NCS_M0_O7_RAW1_LUMINA_MEMORY_NAMESPACE_OWNER_DECISION_2026-12-06.md`, commit `d8a3f21cc6bd527fdc9b801244eb3f0a1967c785`.
- Se comparan: A) raíz dedicada de propiedad Lúmina (preferida como destino permanente, requiere anclaje físico exacto); B) archivo fijo junto al proyecto/repo (no recomendado con evidencia actual); C) deshabilitar temporalmente persistencia Lúmina y fallar fail-closed (recomendación provisional, no ratificada).
- Recomendación: C como postura provisional si el propietario acepta no persistir memoria temporalmente; A como arquitectura permanente una vez que el propietario defina raíz física exacta por entorno y se demuestre separación del perímetro. No se propone path literal.
- El documento solicita ratificación explícita de C/A, LP-1…LP-6 y entornos cubiertos (R1/Termux, workflow GitHub Actions, desarrollo local). La ratificación de arquitectura sin anclaje físico no autoriza escritura.
- No se modificó ni ejecutó código, tests, package, workflow, Termux, stores ni filesystem operativo. No se interpreta la autorización documental como autorización de implementación.
- Estado: LP-1…LP-6 propuesta pendiente; LP-2 BLOCKED; RAW-1 static conditional writer confirmed / R1 use not observed / enforcement not demonstrated; O7 UNKNOWN/OPEN; P08 OPEN/LAYOUT UNSELECTED; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05-C ratificada / P05 OPEN; M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP.
- Siguiente acción: obtener la ratificación/selección explícita del propietario según el documento de decisión. No repetir P08 ni el análisis de separación de stores sin delta verificable.


## DELTA — RATIFICACIÓN DEL PROPIETARIO RAW-1 / LÚMINA (2026-12-06)

- El propietario ratificó la recomendación C/A del documento `NEXO_NCS/DECISIONS/NCS_M0_O7_RAW1_LUMINA_MEMORY_NAMESPACE_OWNER_DECISION_2026-12-06.md`: **C** = deshabilitar provisionalmente la persistencia Lúmina con postura fail-closed, sin fallback ni escrituras; **A** = raíz dedicada de propiedad Lúmina como arquitectura permanente; **B** no adoptada.
- Esta ratificación es documental/arquitectónica y se limita a C/A. No implica ratificación automática de LP-1…LP-6, no selecciona path físico ni determina entornos admitidos.
- Pendiente: anclaje físico exacto por entorno; alcance de entornos (R1/Termux, GitHub Actions, desarrollo local); demostración de separación respecto de Continuity/Chronicle y revisión de LP-1…LP-6/autorización antes de implementar.
- No se modificó ni ejecutó runtime, tests, package, workflow, Termux, stores ni filesystem operativo. No se ejecutó CI ni se hizo I/O sobre stores.
- No declarar O7 contenido ni PASS: RAW-1 static conditional writer confirmed; R1 use not observed; enforcement not demonstrated; **O7 UNKNOWN/OPEN; LP-2 BLOCKED; P08 OPEN/LAYOUT UNSELECTED**.
- Gates sin cambio: P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05-C RATIFICADA / P05 OPEN; authorization: NOT_EVALUATED; commissioning/protected effects STOP; UNKNOWN-STOP; **NCS M0 INCOMPLETE**.
- Continuidad: no repetir P08 ni el análisis de separación de stores ya referenciado. Próximo paso: delimitar entornos y resolver el anclaje físico Lúmina; no implementar ni observar R1 sin autorización aplicable.


## DELTA — ALCANCE MULTIENTORNO RAW-1 RATIFICADO (2026-12-06)

- El propietario aceptó la recomendación de incluir **R1/Termux, GitHub Actions y desarrollo local** en el alcance documental objetivo de la política C/A.
- La aceptación no presupone equivalencia de filesystem, permisos, entorno heredado ni lifecycle entre plataformas. Cada entorno necesita anclaje físico Lúmina propio, o un contrato inequívoco aprobado, y prueba de separación del perímetro Nexo/Chronicle.
- En los tres entornos: no override productivo NEXO_LUMINA_MEMORY_PATH; no fallback a Continuity/Chronicle; no alias ni rutas ambiguas; persistencia deshabilitada fail-closed hasta root aprobado y enforcement probado.
- Alcance limitado a decisión documental. No autoriza implementación runtime/tests/package/workflow, ejecución u observación R1/Termux, ni I/O sobre stores reales. LP-1…LP-6 no se consideran automáticamente ratificadas.
- Pendiente: anclaje físico por entorno, adjudicación LP-1…LP-6 y revisión de autorización antes de implementar. No repetir P08 ni la reconciliación de separación ya documentada.
- Gates sin cambio: O7 UNKNOWN/OPEN; LP-2 BLOCKED; P08 OPEN/LAYOUT UNSELECTED; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05-C RATIFICADA / P05 OPEN; authorization: NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.


## DELTA — RAW-1 GITHUB ACTIONS: C NO-PERSISTENCE NOT YET ENFORCED (2026-12-06)

- Nueva adjudicación documental: `NEXO_NCS/DECISIONS/NCS_M0_O7_RAW1_GITHUB_ACTIONS_MEMORY_PERSISTENCE_DECISION_2026-12-06.md`.
- Evidencia remota reutilizada, sin repetir inventarios: `scripts/assistants.mjs` blob `5d773332acf1f762ea9e2eb48dfcf5a5267470d6` conserva `NEXO_LUMINA_MEMORY_PATH` y `fs.writeFile(MEMORY_PATH,...)`; `package.json` blob `3e3c5c2b950ef6539a6de2e94268c38190ba5a8d` expone `npm run assistants`; workflow blob `e11a11b5101c992396737f3520c427c2c6c4f350` ejecuta ese writer y agrega/publica `.lumina-assistant-memory.json` junto a `world-state.json`; test blob `fe8aa7f87ed402926669ffbb9fbb748845146da4` usa override solo para fixtures temporales.
- Dictamen limitado: el workflow contempla explícitamente persistencia/publicación de memoria Lúmina y, por ello, su diseño actual no aplica todavía la postura C ratificada. No prueba uso runtime de RAW-1, colisión con Continuity/Chronicle ni incidente concreto.
- Recomendación: mientras C rija y no haya root A durable aprobado para Actions, no ejecutar el writer persistente ni stage/publish de `.lumina-assistant-memory.json`. Mantener `world-state.json` como artefacto separado; no inferir workspace runner/CWD/HOME como root A. Esto es propuesta documental, no cambio ni ratificación adicional.
- Termux/R1 y desarrollo local: no seleccionar HOME/CWD/worktree por inferencia; sus anclajes físicos siguen pendientes. C permanece vigente; cualquier observación R1 requiere autorización separada.
- No se modificaron runtime/tests/package/workflow/stores/filesystem; no se ejecutaron CI/workflow/Termux ni I/O. No se borró ni alteró memoria existente del repo.
- Gates: O7 UNKNOWN/OPEN; RAW-1 STATIC CONDITIONAL WRITER CONFIRMED; R1 USE NOT OBSERVED; ENFORCEMENT NOT DEMONSTRATED; LP-1…LP-6 pendientes de ratificación específica; LP-2 BLOCKED; P08 OPEN/LAYOUT UNSELECTED; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05-C RATIFICADA / P05 OPEN; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.


## DELTA — RATIFICACIÓN DEL PROPIETARIO: ACTIONS SIN MEMORIA PERSISTENTE (2026-12-06)

- El propietario aceptó la recomendación: **GitHub Actions no necesita conservar memoria de aprendizaje Lúmina entre ejecuciones**.
- Decisión funcional RATIFICADA para Actions: mantener C; no ejecutar writer persistente ni agregar/publicar `.lumina-assistant-memory.json`. `world-state.json` permanece como artefacto separado de simulación.
- No crear un path alternativo/efímero y llamarlo raíz A durable. Una futura necesidad de persistencia entre runs requiere nueva decisión del propietario y root/servicio A durable aprobado, separado de Continuity/Chronicle.
- La decisión no ratifica LP-1…LP-6 para Termux/desarrollo local, no selecciona sus anclajes físicos y no autoriza por sí sola cambios de workflow/runtime/package/tests, secretos/permisos, ejecución de Actions ni I/O de stores.
- El workflow actual sigue contemplando ejecución del writer y publicación de la memoria. Por tanto, C está RATIFICADA como política, pero su enforcement en Actions sigue NOT IMPLEMENTED / NOT VERIFIED. No afirmar contención O7 ni borrar el archivo ya existente sin cambio autorizado y verificación.
- Próximo paso bajo autorización: resolver el perímetro exacto de implementación mínima y los tests/CI correspondientes. No ejecutar R1/Termux sin autorización específica.
- Gates: O7 UNKNOWN/OPEN; RAW-1 STATIC CONDITIONAL WRITER CONFIRMED; R1 USE NOT OBSERVED; ENFORCEMENT NOT DEMONSTRATED; LP-2 BLOCKED para Termux/local; P08 OPEN/LAYOUT UNSELECTED; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05-C RATIFICADA / P05 OPEN; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.


## DELTA — ACTIONS SIN MEMORIA PERSISTENTE: CAMBIO AUTORIZADO APLICADO, CI PENDIENTE (2026-12-06)

- El propietario autorizó expresamente la modificación mínima de `.github/workflows/lumina-simulation.yml`: retirar `npm run assistants`; retirar `.lumina-assistant-memory.json` del staging/publicación; conservar `npm run simulate` y `world-state.json`; validar en SHA exacto.
- Cambio aplicado: eliminado el paso de diagnóstico persistente; ambos `git add` (flujo normal y retry) incluyen solo `world-state.json`. Se mantienen `npm test`, `npm run simulate`, rebase/retry y publicación del estado separado.
- Workflow commit: `e9daf693ccaa394df75518becc47a92465df68db`; blob `dde40bd6f0be1426d8402a5d3744c3ba26a21887`.
- No se borró ni modificó el archivo de memoria ya existente del repo; el cambio impide que este workflow invoque su writer o agregue ese archivo. No se cambió runtime/package/tests, secretos/permisos, `main`, Termux/R1 ni stores.
- CI exact-SHA aún NO ACREDITADA. Las herramientas GitHub disponibles no exponen dispatch de workflow; no inventar run ni reutilizar el PASS P01-G previo. Antes de afirmar enforcement CI-VERIFIED, recuperar run/job/logs y confirmar SHA exacto.
- O7 UNKNOWN/OPEN hasta exact-SHA y resolución de Termux/local; RAW-1 STATIC CONDITIONAL WRITER CONFIRMED en runtime, pero esta vía de Actions queda retirada en el workflow revisado; R1 USE NOT OBSERVED; P08 OPEN/LAYOUT UNSELECTED; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05-C RATIFICADA / P05 OPEN; `authorization: NOT_EVALUATED` para otros efectos; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.


## DELTA — O7 RAW-1 ANCHOR MATRIX RECONCILED BY ENVIRONMENT (2026-12-06)

- Nuevo artefacto: `NEXO_NCS/BUILD/NCS_M0_O7_RAW1_ENVIRONMENT_ANCHOR_MATRIX_2026-12-06.md`, commit `4d4d53de5821968ad7bcef0eabfdce75e5aa35fd`.
- Reconciliación explícita: C provisional y A como arquitectura objetivo están ratificadas; R1/Termux, GitHub Actions y desarrollo local están dentro del alcance documental. No son entornos equivalentes.
- R1/Termux: no se selecciona HOME ni subdirectorio como root Lúmina. Se conserva C; no se ejecuta observación nueva ni I/O.
- Desarrollo local: no se infiere HOME/CWD/repo ni ruta; se conserva C, sin filesystem local ni I/O.
- GitHub Actions: decisión específica ratificada de no persistir memoria entre runs. Workflow modificado en `e9daf693ccaa394df75518becc47a92465df68db` (blob `dde40bd6f0be1426d8402a5d3744c3ba26a21887`) para no invocar `npm run assistants` ni stagear/publicar `.lumina-assistant-memory.json`; conserva simulación y `world-state.json`. No se encontró run push para ese SHA; CI exact-SHA pendiente, no CI-VERIFIED.
- LP-1…LP-6 no están ratificadas individualmente; LP-2 sigue BLOCKED donde se requiera persistencia. No se inventa un path ni se implementa enforcement por inferencia.
- No repetir lecturas estáticas ya reconciliadas del writer, package, P08, inventario P09, captura histórica R1 ni workflow salvo nuevo blob/SHA o contradicción.
- O7 UNKNOWN/OPEN; RAW-1 STATIC CONDITIONAL WRITER CONFIRMED / R1 USE NOT OBSERVED / ENFORCEMENT NOT DEMONSTRATED. P08 OPEN/LAYOUT UNSELECTED; P09 OPEN/UNKNOWN. NCS M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP.
- Sin cambios de runtime/tests/package/workflow adicional, stores, filesystem operativo, Termux/R1 ni efectos protegidos.


## DELTA — P01-G DETERMINISTIC CI VERIFIED AFTER E1–E8 REVIEW APPROVAL (2026-12-05)

- GitHub Actions run [47587724371](https://github.com/snowdenxrp/aldea-ia/actions/runs/47587724371), run #4636, workflow `Nexo — deterministic persistence tests`, event `workflow_dispatch`.
- SHA asociado al run y consultado directamente: `58c8683df8d28b72164e1826195ef16a23cb49d2`. Estado `completed / success`; job `tests` `completed / success`.
- Steps confirmados como `completed / success`: Set up job, Checkout, Node.js, Install, Run tests (`npm test`), Run P01-G architecture guard independently, Bounded temporary cleanup regression, Post Node.js, Post Checkout y Complete job.
- La revisión independiente de Claude sobre `40abc93d57d672afaabffeb398b37ed4a8e7b899` y blob `aca865e7fdc13f2375fb46cc1c9db775e7e22dca` fue **APPROVE**, limitada expresamente a la corrección de especificidad E1–E8; comprobó regex de error por fixture, control negativo y ejecución focalizada del guard en ese SHA. No repetir esa revisión.
- Compare GitHub `40abc93...` → `58c8683...`: 11 commits ahead, 0 behind; únicamente cuatro archivos documentales modificados (STATUS y tres artefactos BUILD). No cambiaron código, tests ni workflows. Por ello el árbol ejecutado en el run #47587724371 conserva exactamente el árbol de código/tests aprobado en `40abc93...`.
- **Alcance:** CI determinista PASS para el árbol de código/tests del SHA asociado `58c8683...`, incluyendo `npm test`, guard P01-G independiente y cleanup regression. No ampliar este resultado a P09, loaders externos/reflectivos, cobertura universal, P07-C ni cierre global. P01-G permanece OPEN conservadoramente hasta adjudicar sus restantes criterios de aceptación registrados; NCS M0 INCOMPLETE.
- No repetir test focalizado, suite completa, guard independiente, cleanup regression, revisión E1–E8 ni compare de blobs/árbol, salvo nuevo cambio de código/tests/workflow o evidencia contradictoria.


## DELTA — P07-C MECHANISM-NEUTRAL RECONCILIATION / NEXT GATE (2026-12-06)

- Remote branch checkpoint revalidated: `ncs-m0-p01g-template-interpolation-fix-2026-12-05` HEAD `f633db7e146c2242c3d5c508ad6d5ad51ec9ecc4`; compare against code/test baseline `40abc93d57d672afaabffeb398b37ed4a8e7b899` = 46 ahead / 0 behind. Compare file list contains only the Lúmina workflow change and documentary files; no P07-C product-code or test change. Do not touch `main` or PR #110.
- Normative precedence corrected: P07 V2.2 plus its V2.3 deltas were owner-ratified, as recorded by the B2/B3 verifiable design package (blob `23d37c07686342b74734729d46856eb95d909274`). Older statements in the 2026-11-27 traceability evaluation saying V2.3 was unratified are stale and must not govern. V2.3 applies only as deltas to V2.2; it does not select a primitive or close P07-C.
- Reused evidence without repeating audits: candidate sufficiency review blob `e5e828c92132eac56f21cd5d2d73277a36175a3b`; composed crash-cut analysis blob `1c700c023061239819e52c8a6a48a5d11a37747`; actor/obligation traceability blob `65ab25ffcba51f17ddf94777eaa1ead9ded65129`; D2 proof-obligations blob `7af04a84748bb1174ca5c361d8d0ed24b8d97a43`. No B2/B3 source re-audit was performed.
- B2/O4 remains blocked on APP-OWNER attribution at the real destructive seam: the exact object, admitted operation, role and lifecycle must be linked to the actual syscall; if that attribution is unavailable, preserve the residue and do not cleanup. Path/token checks, dirfd anchoring or serialization alone are not proof of replacement-safe cleanup.
- B3/O1/O2/O5 remains blocked: durable non-AVAILABLE state must survive owner termination and be observed by an independent invocation; missing, unreadable, replaced or ENOENT state must remain UNKNOWN/STOP, never AVAILABLE. O6 remains manual owner reclassification per incident; no automatic recovery.
- The existing composed candidate is research-only, not selected or demonstrated. No primitive, format, marker, lock sibling, tombstone, epoch, daemon, journal, SQLite/VFS or syscall strategy is selected. No code, tests, workflow, device, filesystem or store operations were performed in this P07-C continuation.
- **Single unresolved contract clarification before any implementation design is frozen:** proposed interpretation for owner ratification — every durable admission state other than explicitly approved `AVAILABLE` (including `OWNED/IN_PROGRESS`, incomplete, corrupt, absent or unreadable) must block a new invocation; only an explicit O6 incident decision may restore `AVAILABLE`. The crash-cut analysis itself says this semantic equivalence must not be presumed if the contract requires the literal persisted value `BLOCKED`. Keep this as PROPOSED / NOT RATIFIED until the owner confirms.
- Gates unchanged: P07-C UNKNOWN/BLOCKING; P05 OPEN (P05-C ratified); P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; protected effects/commissioning STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE. M0 only.


## OWNER RATIFICATION — P07-C NON-AVAILABLE ADMISSION SEMANTICS (2026-12-06)

- The owner explicitly ratified the proposed semantic rule: only an explicitly approved `AVAILABLE` state permits admission. Every state other than that—including `OWNED/IN_PROGRESS`, incomplete, corrupt, absent, unreadable or replaced—blocks admission / remains UNKNOWN-STOP. The persisted state does NOT have to use the literal label `BLOCKED` for the rule to apply.
- O6 remains the sole manual, incident-specific owner path to reclassify and restore `AVAILABLE`; no automatic recovery, stale-owner inference, PID/token/age test, lock release or process exit may restore admission.
- This ratification resolves the semantic ambiguity identified in the composed crash-cut analysis. It does NOT select a coordination primitive, state representation, storage location, syscall strategy or implementation. B2/B3 must still be demonstrated at the real destructive seam and across owner death / independent invocation.
- No code, tests, workflows, device/Termux/R1, filesystem/store I/O, protected effects, PR #110 or `main` changes were made by recording this decision.
- P07-C remains UNKNOWN/BLOCKING pending implementation-independent proof obligations and exact evidence. Other gates unchanged; NCS M0 remains INCOMPLETE.


## DELTA — P07-C OWNER SEMANTICS ADJUDICATED; B2/B3 PROOF REMAINS (2026-12-06)

### Adjudicación de la ratificación — sin reauditar B2/B3
La ratificación del propietario sobre estados non-AVAILABLE elimina la única ambigüedad contractual pendiente del análisis composed crash-cut:

- Solo un estado durable, íntegro y explícitamente aprobado `AVAILABLE` permite admisión.
- `OWNED/IN_PROGRESS`, cualquier estado incompleto o inesperado, corrupto, ausente, ilegible o sustituido bloquea la admisión / produce UNKNOWN-STOP. No se exige que el valor persistido se denomine literalmente `BLOCKED`.
- O6 es la única vía para restaurar `AVAILABLE`: decisión manual del propietario, específica del incidente y con evidencia. PID, token, edad, stale-owner inference, lock release, proceso terminado o restart nunca readmiten automáticamente.
- Esta semántica coincide con la regla ya modelada en el crash-cut: toda lectura distinta de AVAILABLE o no inequívoca debe detenerse; OWNED durable precede cualquier store I/O. No hace falta cambiar ni reauditar el análisis original.

### Evidencia canónica reutilizada — blobs confirmados
- Candidate sufficiency: `NEXO_NCS/BUILD/NCS_M0_B2_B3_CANDIDATE_SUFFICIENCY_REVIEW_2026-11-28.md`, blob `e5e828c92132eac56f21cd5d2d73277a36175a3b`.
- Composed crash-cut: `NEXO_NCS/BUILD/NCS_M0_COMPOSED_ADMISSION_CRASH_CUT_ANALYSIS_2026-11-28.md`, blob `1c700c023061239819e52c8a6a48a5d11a37747`.
- Actor/obligation traceability: `NEXO_NCS/BUILD/NCS_M0_A1_A5_B1_B6_ACTOR_AND_OBLIGATION_TRACEABILITY_2026-11-28.md`, blob `65ab25ffcba51f17ddf94777eaa1ead9ded65129`.
- D2 proof obligations: `NEXO_NCS/BUILD/NCS_M0_D2_P05_P07_CRASH_PERSISTENCE_AND_ADMISSION_PROOF_OBLIGATIONS_2026-11-07.md`, blob `7af04a84748bb1174ca5c361d8d0ed24b8d97a43`.
- P07 V2.2 + V2.3 ratification and B2/B3 design package precedence remain as previously recorded. No source-code, test, runtime, workflow, device, filesystem or store audit was repeated.

### Remaining independent proof obligations — exact boundary
1. **B2/O4 — replacement-safe cleanup:** prove APP-OWNER linkage from the admitted operation to the exact object, role and lifecycle at the real destructive syscall seam. The syscall's actual target must be observable through the ratified oracles. If attribution or identity is ambiguous, retain the residue and do not cleanup. Path/token checks, dirfd anchoring or serialization alone do not satisfy this obligation.
2. **B3/O1/O2/O5 — durable non-AVAILABLE admission:** prove the non-AVAILABLE state is durably committed before store I/O, survives owner termination/crash, and is observed by an independent invocation. Absent, corrupt, unreadable, replaced or ENOENT state must remain UNKNOWN/STOP; bootstrap must not recreate AVAILABLE. A live kernel lock alone is not durable quarantine.
3. **B5/O8 — target-specific crash claim:** any future proof must identify the actual target filesystem/runtime and distinguish process termination, restart, filesystem recovery and power-loss. No existing document or historical fingerprint is a crash-durability test.
4. **Dependencies remain separate:** P09/O7 coverage, O9 business/release/readmission separation, P05 enforcement, B1 target/namespace identity, and E2/E3 environment evidence are not closed by this semantic ratification.

### Candidate disposition and no-repeat
- No candidate currently demonstrates B2 + B3 + dependencies. The composed candidate remains research-only; **no primitive, representation, path, storage, syscall strategy or implementation is selected**.
- Do not repeat the candidate comparison, crash-cut enumeration, actor/obligation traceability, D2 obligation inventory, B2/B3 source audits, or historical target fingerprint without a new blob/SHA, new admissible evidence, or a contradictory result.
- The old handoff sentence saying the owner clarification is pending is superseded by this ratification. Historical source documents remain unchanged; this delta is the current adjudication.

### Next gate
The semantic contract question is CLOSED. P07-C is still UNKNOWN/BLOCKING until B2/O4 and B3/O1/O2/O5 are demonstrated with admissible, target-bound evidence and their dependencies are resolved. No mechanism selection or implementation is justified by the clarification alone.

**Global gates unchanged:** P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE. M0-only.


## DELTA — O7 MAIN-BRANCH WORKFLOW EXPOSURE RECONCILED (2026-12-06)

- La edición O7 aislada `e9daf693ccaa394df75518becc47a92465df68db` (workflow blob `dde40bd6f0be1426d8402a5d3744c3ba26a21887`) **no está en main**. Lectura directa de `main`: workflow blob `e11a11b5101c992396737f3520c427c2c6c4f350`; todavía ejecuta `npm run assistants` y agrega `.lumina-assistant-memory.json` junto a `world-state.json` en ambos paths de guardado; mantiene schedule cada cinco minutos y `contents: write`.
- Evidencia histórica reutilizada: Actions run `44416570907` (#6659, schedule, success) inició en SHA `8fa316b660468194df749706d1b071e7520efc05`. Su log confirma ejecución de `npm run assistants` / `node scripts/assistants.mjs`, staging de ambos archivos, commit y push a `main`; commit resultante `8686bdb49729007cfa7376538b893a0eacae6c50` modifica ambos archivos. Esto prueba al menos una ejecución/escritura histórica, no una ejecución actual.
- Runs posteriores asociados al head `8686bdb...`: `44528132107` (#6661) y `44455678242` (#6660) reportados como schedule/failure. En #6661 falló el paso de diagnóstico y se omitieron simulación/guardado; no inferir escritura nueva.
- Compare actual de `main` contra la rama aislada: DIVERGED, aislada 4,695 ahead / 750 behind. No merge/cherry-pick/rebase/force update ni modificación de `main` o PR #110. La divergencia no es una base segura para integrar el cambio completo.
- Artefacto de evidencia: `NEXO_NCS/BUILD/NCS_M0_O7_MAIN_BRANCH_WORKFLOW_EXPOSURE_RECONCILIATION_2026-12-06.md`, commit `e6fc77488e88b1e33e35b66ac4cb4c67fedac3dc`, blob `e0d9b0bc08d456d45f17166f35338e6ace28ad57`; commit y lectura remota verificados.
- **Adjudicación:** la política Actions sin persistencia está ratificada y el cambio está en la rama aislada, pero NO es efectiva en main. O7 UNKNOWN/OPEN; no PASS ni CI-VERIFIED. No se pudo enumerar el último run actual por workflow/branch con las acciones disponibles; no afirmar ejecución en este instante.
- Próximo paso seguro: diseñar por separado una integración mínima sobre la base M0 real, con revisión y autorización específica; después CI exact-SHA. No transplantar la rama divergente. Termux/R1 y local continúan sin persistencia/fail-closed; sin root físico seleccionado.
- Sin cambios de runtime/tests/package/workflow, stores, filesystem operativo, dispositivo, main, PR #110 o efectos protegidos. Gates globales sin cambio: P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 OPEN/LAYOUT UNSELECTED; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE. M0-only.


## DELTA — RAW-1 CI #4640 FAILURE DIAGNOSIS AND NARROW TEST-HARNESS CORRECTION (2026-12-07)

- Run [47735884636](https://github.com/snowdenxrp/aldea-ia/actions/runs/47735884636), #4640, `workflow_dispatch`, branch `ncs-m0-p01g-template-interpolation-fix-2026-12-05`, checked out exact HEAD `89110351db5e1906283dc1fe90945edb6a68ac6f`; conclusion FAILURE.
- Job `tests`: install succeeded; `npm test` failed in `tests/assistant-cli-decoupling.test.mjs`. The direct invocation scenarios passed; fail-closed override cases passed; Lúmina workflow guard passed. Three npm-launcher scenarios failed because default `npm run assistants` writes its command banner to stdout, while the test parsed all stdout as JSON at line 101. Result: 9 passed / 4 failed in the focused TAP suite.
- This is a test-harness stdout contamination issue, not evidence of a failure in the assistant memory guard or persistence behavior. The runtime launcher was not changed.
- Narrow correction committed on the same isolated branch: `tests/assistant-cli-decoupling.test.mjs` now invokes `npm run --silent assistants` for the npm-path fixture, preserving the npm script execution while suppressing npm's non-JSON banner. Commit `c4e7f114d5a143a05d68689f077b680427291ca0`; new blob `d3af7ed9cbbd6e6f9c3c15b47adfde88d5aaae23`. Remote read-back verified at that commit; exact content includes the `--silent` argument.
- No rerun yet on the corrected commit. Exact-SHA CI remains PENDING; do not claim tests pass or CI-VERIFIED. Next action: dispatch the deterministic workflow on this branch's corrected HEAD, then inspect the run's head SHA, job steps and logs. If it fails, diagnose only the new failure.
- No changes to `main`, PR #110, NCS core, `src/`, runtime launcher, workflow definition, package scripts, R1/Termux, real stores or protected effects. O7 UNKNOWN/OPEN; RAW-1 enforcement remains NOT VERIFIED; NCS M0 INCOMPLETE; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP.


## DELTA — RAW-1 MODE C EXACT-SHA CI VERIFIED AFTER TEST-HARNESS CORRECTION (2026-12-07)

- GitHub Actions run [47736651085](https://github.com/snowdenxrp/aldea-ia/actions/runs/47736651085), run #4641, workflow `Nexo — deterministic persistence tests`, event `workflow_dispatch`.
- Run completed SUCCESS on exact HEAD `ac01c1f31ac663a8f35b4cffbd6bf0f4afeba056`, branch `ncs-m0-p01g-template-interpolation-fix-2026-12-05`; job `tests` completed SUCCESS.
- All configured job steps succeeded, including Install, `npm test`, independent P01-G architecture guard, and bounded temporary cleanup regression. Job log confirms the P01-G guard and cleanup regression passed; the full test step completed successfully.
- The tested tree contains the corrected `tests/assistant-cli-decoupling.test.mjs` blob `d3af7ed9cbbd6e6f9c3c15b47adfde88d5aaae23`, with npm invocation `npm run --silent assistants`. Remote read-back at the run SHA confirms this exact blob and correction.
- Compare `c4e7f114d5a143a05d68689f077b680427291ca0...ac01c1f31ac663a8f35b4cffbd6bf0f4afeba056`: 2 commits ahead / 0 behind; only `NEXO_NCS/STATUS.md` and `NEXO_NCS/BUILD/NCS_M0_CONTINUITY_HANDOFF_2026-12-04.md` changed. No code, tests, runtime, package or workflow changes occurred between the corrected test commit and the exact-SHA CI run.
- **Adjudication:** exact-SHA deterministic CI is PASS for this isolated branch tree and the configured checks. The npm stdout contamination regression is resolved in the tested tree. This does not establish full O7 closure, physical root A, R1/Termux persistence readiness, P07-C B2/B3 proof, P05 enforcement, or global M0 closure. Do not broaden the PASS beyond the executed suite/guard/cleanup scope.
- No changes to `main`, PR #110, NCS core, R1/Termux, real stores or protected effects. O7 remains UNKNOWN/OPEN pending remaining environment/anchor obligations; NCS M0 remains INCOMPLETE; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; P08 OPEN/LAYOUT UNSELECTED; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP.
- No repeat required for this exact-SHA run, full suite, P01-G guard or bounded cleanup regression unless code/tests/workflow change or contradictory evidence appears.


## DELTA — P07 V2.2/V2.3 OWNER-RATIFICATION PROVENANCE RESTORED TO M0 WORK BRANCH (2026-12-07)

- Reconciliation found that the isolated M0 work branch cited the P07 V2.2+V2.3 ratification and the 2026-11-27 owner decisions, but did not contain the four source records themselves. The authoritative records were fetched from ratification commit `c8bc045f1eabd584090f99e9c8092f80df433b60`; this was a provenance gap, not a new policy question.
- Preserved the exact source contents (no edits, no re-authorship, no duplicate paths) in this branch:
  - `NEXO_NCS/DECISIONS/NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md`, source blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`, commit `ca007af348a25a0a050fe1196c422a8f58009f48`.
  - `NEXO_NCS/DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md`, source blob `6cc5b21448abc3d31e284aebda0d1b7be3e32514`, commit `a921631941504607c7a48f208436e927a8b37c68`.
  - `NEXO_NCS/BUILD/NCS_M0_P07_A_P05_O6_OWNER_DECISION_SHEET_2026-11-27.md`, source blob `aaff38e17e5f0d02ea30a817ba26857b9e76145d`, commit `1732ccd5da7dd78edcaf084cf9bbad0135529c01`.
  - `NEXO_NCS/BUILD/NCS_M0_P07_V22_V23_FINAL_RATIFICATION_REVIEW_2026-11-27.md`, source blob `a209d58d12376f53226c6fc3c371da61d5513e47`, commit `b11c587bde3394ffc16ed53c509ed36fee67acc0`.
- The decision records confirm: P07 V2.2+V2.3 is ratified as a documentary contract; P07-A, P05-O6, APP-OWNER cleanup attribution and indefinite retention policy are ratified in their stated scope. They explicitly do NOT select an implementation primitive, prove B2 replacement-safe cleanup, prove B3 durable BLOCKED, close P05/P07/P09/O7, or change `authorization: NOT_EVALUATED`.
- Read-back of all four files on the work branch returned the exact source blob SHAs above. This restores local branch provenance; it does not merge the ratification branch or alter `main`, PR #110, runtime, tests, workflows, R1/Termux, stores, or protected effects.
- No CI/test rerun: no executable files changed. Do not repeat this provenance recovery unless a source blob changes or branch history is rewritten.
- Gates unchanged: P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE. M0-only.


## DELTA — M0 AUTHORIZATION V2.1 SOURCE AND RATIFICATION PROVENANCE RESTORED (2026-12-07)

- The isolated M0 work branch referenced the owner's V2.1 authorization but lacked its two source records. Recovered them byte-for-byte from the ratification commit `7d89f37f14f81c9eb25e051515a91d3e931cd13d` and preserved them on this branch:
  - `NEXO_NCS/BUILD/NCS_M0_CONSTITUTIONAL_AUTHORIZATION_DECLARATION_V2_1_DRAFT_2026-11-27.md`, blob `9ae2fca3972a8b3c688346f26f6f0a267e2454ad`, commit `93ee9f2c0659bda659416c32d40d56e9d39b3e6b`.
  - `NEXO_NCS/DECISIONS/NCS_M0_CONSTITUTIONAL_AUTHORIZATION_DECLARATION_V2_1_RATIFICATION_2026-11-26.md`, blob `7113f04becbd4cbe047cdb53b63b16692881e22a`, commit `dd529f7908884eca4068ed14cdbeeed50b624c1c`.
- V2.1 authorizes bounded M0 contract research/design, code/tests/workflow changes where necessary, local tests/CI and GitHub evidence preservation, subject to its safeguards. Any test modification requires independent review/approval; the author cannot approve their own test changes alone.
- V2.1 does not authorize M1, STEP 7, Termux/POCO changes, PR #110 changes, commissioning, repair execution, external/protected effects, or lifting STOP; it does not itself close any M0 gate. P07 V2.3 ratification remains a separate documentary contract ratification, not a mechanism selection.
- Both files were read back from this branch with the exact source blob SHAs. No runtime/tests/workflows changed; no CI rerun is warranted by documentary-only provenance restoration.
- Gates unchanged: P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE. M0-only.


## CHECKPOINT DE CONTINUIDAD — M0 / NUEVO CHAT (2026-12-07)

- Rama confirmada por compare remoto: `ncs-m0-p01g-template-interpolation-fix-2026-12-05`; HEAD exacto `fee6b2134e83f94a3ca9c10546d0255855ea8e55`. Compare HEAD→rama: `identical`, 0 ahead / 0 behind.
- STATUS previo: blob `be199dd7af01fa15e78805cc43e06a0c791d7cb5`; handoff previo: blob `75eb2df3e7d127f5ddc0ba94c1ecab1621977663`. Commit HEAD confirmado: `fee6b2134e83f94a3ca9c10546d0255855ea8e55`.
- Verificados los expedientes vigentes. No se repitieron auditorías P07-C B2/B3, P05, P09, P01-G, RAW-1 ni inventario Termux.
- RAW-2: la autorización vigente permite preparar política y cambio mínimo solo bajo condición de no alterar comportamiento ni afectar stores, datos, workflows o dispositivo. **No autoriza implementación de runtime/tests/workflow.** P08 sigue OPEN / LAYOUT UNSELECTED; no seleccionar ruta fija, allowlist ni identidad física por comparación textual. Mantener intactos `NEXO_STATE_PATH`, `persistState()`, fixtures y workflow hasta resolver P08 y revisar seam/autoridad aplicable. Reutilizar opción B ya ratificada; no duplicar documento.
- El lookup de `OPERATIONS/NON_REPETITION_PROTOCOL.md` en la raíz del repo devolvió 404; no asumir una ruta alternativa. La regla operativa de no repetición y la navegación canónica quedan preservadas en este STATUS/handoff.
- Para HEAD `fee6b2134e83f94a3ca9c10546d0255855ea8e55`: no hay workflow run asociado al evento `push` ni status checks reportados. Es un commit documental; no afirmar CI PASS para este SHA ni ejecutar CI sin cambios ejecutables.
- En esta continuación no se modificó código, tests, workflows, configuración, PR #110, `main`, R1/Termux, stores ni efectos protegidos. No apareció evidencia nueva que cierre un gate; por tanto no se creó cambio funcional ni se repitieron pruebas.
- Gates conservadores: NCS M0 INCOMPLETE; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 OPEN/LAYOUT UNSELECTED; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP.

### Instrucciones de continuidad para el siguiente chat

1. Empezar leyendo `NEXO_NCS/STATUS.md`, `NEXO_NCS/MASTER/README.md` y su directiva enlazada, `NEXO_NCS/CORE/README.md`, y este handoff. Después verificar en GitHub rama, HEAD, blobs y estado remoto antes de cualquier cambio.
2. Mantener como rama de trabajo `ncs-m0-p01g-template-interpolation-fix-2026-12-05` salvo que la evidencia Git demuestre un cambio posterior. No tocar `main` ni PR #110. Comprobar estado Git antes de editar; nunca sobrescribir cambios concurrentes.
3. Aplicar el protocolo de no repetición: reutilizar blobs, tests, revisiones y CI exact-SHA registrados. Repetir solo si cambia un blob/SHA relevante, aparece evidencia admisible nueva o existe contradicción concreta.
4. M0 exclusivamente. No M1, STEP 7, YubiKey, commissioning, efectos protegidos, cleanup/readmission/bootstrap, ni operaciones en POCO/Termux/R1 o stores reales.
5. P07-C: la semántica de admisión non-AVAILABLE ya está ratificada; no volver a pedirla. No seleccionar primitiva. B2 exige prueba APP-OWNER del objeto exacto en el seam destructivo; B3 exige estado non-AVAILABLE durable antes de store I/O, supervivencia a crash y lectura independiente. P05 debe demostrar enforcement durable; no sustituirlo por lock/PID/TTL.
6. P09 permanece bloqueado por P07-C/P05: no introducir admisión pre-read improvisada. Reutilizar D1–D6 y su mapa de callers ya registrado.
7. O7/RAW-1: CI #4641 SUCCESS solo para SHA `ac01c1f31ac663a8f35b4cffbd6bf0f4afeba056` y su alcance. No repetirlo. RAW-2 requiere P08/root mapping y prueba de identidad/separación; autorización actual es solo para preparar política, no para implementar.
8. P01-G: reutilizar APPROVE de Claude y CI exact-SHA #4636 según su alcance; no declarar P01-G CLOSED ni ampliar cobertura. Pedir a Claude revisión independiente solo ante nuevos cambios de tests o revisión adversarial concreta.
9. Guardar cada nuevo resultado/decisión relevante en STATUS y handoff existentes, sin crear documentos duplicados. Tras cada commit, verificar SHA del commit, read-back remoto de blobs y compare de rama; nunca afirmar guardado remoto sin read-back.
10. Estado global inicial para continuar: **M0 INCOMPLETE**. Avanzar solo cuando exista una acción M0 segura y demostrable; si todos los caminos están bloqueados por dependencias, registrar el bloqueo exacto y solicitar únicamente la evidencia/decisión imprescindible.



## DELTA DE CONTINUIDAD — UBICACIÓN DEL PROTOCOLO Y ESTADO DE PR #111 (2026-12-07)

- La ruta física correcta del protocolo de no repetición en este snapshot es `NEXO_NCS/OPERATIONS/NON_REPETITION_PROTOCOL.md`, blob `0b96b8402b9db092b31841d6000723dac047e450`. La ruta raíz `OPERATIONS/NON_REPETITION_PROTOCOL.md` no existe; no inferirla.
- El protocolo declara que su vigencia operativa en la rama canónica depende de integrar el cambio. PR #111 (`ncs-continuity-handoff-correction-2026-11-07` → `ncs-strategic-vision-preservation-2026-11-05`) fue consultado y sigue OPEN / DRAFT / NOT MERGED. Su presencia en esta rama aislada no equivale a integración canónica ni autoriza merge.
- Se leyó el protocolo y se aplicaron sus reglas de no repetición: reutilizar evidencia; reabrir solo ante delta verificable; no fabricar trabajo si la siguiente acción está bloqueada.
- La lectura confirma que no hay tarea de runtime segura habilitada para RAW-2 mientras P08 siga OPEN/LAYOUT UNSELECTED y la autorización actual sea solo preparación documental. P07-C B2/B3 no tiene mecanismo seleccionado ni prueba nueva; P05 enforcement depende de esas obligaciones; P09 no se adelanta.
- Sin cambios funcionales, tests, workflows, CI, main, PR #110, dispositivo/R1/Termux, stores ni efectos protegidos. Gates sin cambio: M0 INCOMPLETE; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; P08 OPEN/LAYOUT UNSELECTED; authorization NOT_EVALUATED; UNKNOWN-STOP.


## PRECEDENCIA CORRECTIVA — P08/P09 OWNER RATIFICATION (2026-12-07)

Esta entrada corrige estados históricos contradictorios en deltas anteriores de este archivo y del handoff. La fuente primaria ya presente en este mismo STATUS es la sección `DELTA PRIORITARIA — RATIFICACIONES P08/P09 DEL PROPIETARIO (2026-11-09; REGISTRADAS 2026-11-12)`, líneas 513–539 del snapshot consultado; se conserva su procedencia declarada (handoff maestro suministrado por el propietario), sin inventar hash para esa fuente conversacional.

- **P08: DECIDED / MAPPING RATIFIED.** El propietario ratificó una root canónica que deriva `<root>/.nexo-continuity.json` y `<root>/.nexo-chronicle.json`; operación normal sin rutas independientes ni fallback ambiental; Chronicle init separado con admisión/autorización propia; append no inicializa Chronicle. La implementación del resolver, admisión y separación init/append sigue pendiente. No se ha ratificado aquí un path físico de producción ni se declara P08 IMPLEMENTED/TESTED.
- **P09: DECLARED UNIVERSE RATIFIED; COVERAGE OPEN.** El universo declarado incluye repositorio/package, entrypoints, procesos hijos, workflows y launchers declarados. Loaders dinámicos y consumidores externos no identificados permanecen UNKNOWN. P09 sigue OPEN/UNKNOWN para la cobertura efectiva dentro del universo; no hay claim universal.
- Por tanto, cualquier frase anterior que indique `P08 OPEN / LAYOUT UNSELECTED`, que el mapping candidato no está ratificado, o que la decisión P08 debe solicitarse al propietario queda SUPERSEDED. También queda superseded cualquier frase que confunda el alcance P09 ratificado con cierre de su cobertura.
- El expediente técnico P08 del 2026-11-07 se conserva como análisis de brechas del snapshot que inspeccionó; su advertencia de que el mapping no estaba ratificado era correcta para entonces, pero no describe la decisión posterior del 2026-11-09.
- RAW-2: la ratificación P08 elimina la dependencia de volver a decidir el mapping, pero no autoriza por sí sola cambiar `NEXO_STATE_PATH`/`persistState()`, elegir una ruta física para world-state, resolver aliases/TOCTOU ni alterar comportamiento. La autorización vigente sigue siendo preparación documental/propuesta mínima condicionada; no runtime.

Gates actualizados sin promoción indebida: P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; P09 DECLARED SCOPE RATIFIED — COVERAGE OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05 OPEN (P05-C policy ratified); O7 UNKNOWN/OPEN; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.


---

## DELTA DE CONTINUIDAD — HANDOFF CANÓNICO SINCRONIZADO (2026-12-07)

- Se corrigió el handoff canónico existente `NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-11-07_M0_CONTINUITY_CORRECTED.md` para que sus instrucciones finales reflejen la precedencia ya registrada en este STATUS y en el handoff detallado de BUILD. No se creó documento nuevo.
- Rama: `ncs-m0-p01g-template-interpolation-fix-2026-12-05`. HEAD de base verificado antes de esta actualización: `5e356131e5566047dd2f240f5d41208f925ade61`. El cambio es documental y se limita a STATUS/handoff.
- P08 permanece DECIDED/RATIFIED — IMPLEMENTATION PENDING; P09 scope RATIFIED — coverage OPEN/UNKNOWN; P07 V2.2+V2.3 y la semántica non-AVAILABLE están RATIFICADAS. No volver a solicitar esas decisiones.
- B2/O4 sigue UNKNOWN/BLOCKING; B3/O1/O2/O5 sigue GAP/UNKNOWN; P05 OPEN. No hay primitiva seleccionada ni evidencia nueva que habilite implementación. No inferir mecanismo ni repetir auditorías/tests/CI existentes.
- RAW-1 CI #4641 sigue limitado al SHA exacto `ac01c1f31ac663a8f35b4cffbd6bf0f4afeba056`; O7 no está cerrado. RAW-2 no tiene autorización de runtime; no tocar `NEXO_STATE_PATH`, `persistState()`, tests, workflow, R1/Termux ni stores reales.
- PR #111 continúa OPEN/DRAFT/NOT MERGED; el protocolo en esta rama aislada no está integrado en la rama canónica.
- No se modificaron runtime, tests, workflows, configuración, `main`, PR #110, R1/Termux, stores ni efectos protegidos. No se ejecutaron tests/CI; no corresponde CI por este cambio exclusivamente documental.
- Próxima acción: ninguna implementación hasta que exista mecanismo B2/B3 seleccionado con autorización específica y evidencia admisible. Mantener M0 INCOMPLETE, `authorization: NOT_EVALUATED`, protected effects STOP y UNKNOWN-STOP.

**Handoff canónico:** `NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-11-07_M0_CONTINUITY_CORRECTED.md`.

## DELTA DE IMPLEMENTACIÓN AUTORIZADA — RAW-2 (2026-12-07)

El propietario autorizó explícitamente la implementación mínima RAW-2 en esta rama aislada. Se aplicó únicamente el seam CLI de assistants y su prueba de aislamiento:

- Commit runtime: `c1addf6307411e914a6298153e82ff13a1a59ce7`; archivo `scripts/assistants.mjs`; blob `37d9f902a197aa757807e4af4520527a69459395`.
- Commit test: `3475013e0d461f439748ed689825179f981fa97c`; archivo `tests/assistant-cli-decoupling.test.mjs`; blob `c257cd5633782a4f9781a7ebf96c336c42db5b36`.
- `assistants.mjs` fija `STATE_PATH` a `world-state.json` relativo al launcher. Se elimina la selección ambiental por `NEXO_STATE_PATH`.
- Los tests CLI operan sobre el sandbox que ya copia el launcher y `src`, con su propio `world-state.json`; dejaron de inyectar `NEXO_STATE_PATH` como mecanismo de fixture.
- Se agregó un test que suministra un `NEXO_STATE_PATH` externo y verifica que el archivo centinela externo permanezca idéntico mientras avanza solo el estado local del sandbox.
- No se modificaron `persistState()`, `scripts/simulate.mjs`, workflows, package scripts, locks/temporales, stores reales, R1/Termux ni el dispositivo.

**Verificación:** GitHub confirmó que la rama está dos commits adelante de `f9882ddda8c0bd2cfd77c988281453175873be6d` y cero atrás. Se leyeron de nuevo ambos blobs en el HEAD `3475013e0d461f439748ed689825179f981fa97c`. No se obtuvo ejecución CI asociada al evento push para ese SHA (la consulta devolvió cero runs y cero status checks); por tanto, los tests aún no están ejecutados/verificados y no se declara CI-VERIFIED ni PASS. El cambio queda implementado pero pendiente de ejecución de tests y CI exact-SHA.

RAW-2: IMPLEMENTED / VERIFICATION PENDING; O7 UNKNOWN/OPEN; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE. Esta implementación no prueba aislamiento frente a symlinks, hardlinks, montajes, alias ni TOCTOU y no autoriza apuntar a stores reales.


## DELTA DE VALIDACIÓN RAW-2 — RUTA CI BLOQUEADA SIN CAMBIAR WORKFLOW (2026-12-07)

Se completó revisión estática del cambio en el HEAD de código `3475013e0d461f439748ed689825179f981fa97c`:

- `scripts/assistants.mjs` define `STATE_PATH = new URL("../world-state.json", import.meta.url)`; todas las referencias de lectura y persistencia del launcher usan esa constante. Ya no hay referencia a `NEXO_STATE_PATH` en el launcher.
- `scripts/simulate.mjs` conserva su destino fijo existente y no fue modificado.
- La nueva prueba opera con sandbox, estado local y centinela externo. No se encontraron duplicados del test RAW-2.

**Limitación de ejecución demostrada:** el workflow `.github/workflows/ncs-lumina-decoupling-validation.yml` solo dispara por push a `ncs-lumina-decoupling-2026-10-29` o por PR cuyo base sea `ncs-clean-architecture`, con filtro de paths. La rama M0 actual no es la rama de push configurada. Compararla con el base de PR requerido da divergencia de 587 commits adelante y 39 atrás (merge base `4d6432cd74af7c24c15b5a3c4bd1dbb79f181bc8`); crear PR contra ese base introduciría un diff masivo y no es una ruta segura de validación. La consulta de Actions/status para SHA `3475013e...` devolvió cero runs y cero checks. El entorno local disponible no puede resolver `github.com`, por lo que no es posible clonar para ejecutar los tests aquí.

No se modificará el workflow ni se abrirá un PR de 587 commits para forzar CI: ambos serían una ampliación de alcance/riesgo no necesaria para RAW-2. La implementación permanece sin validación dinámica. La siguiente acción segura es obtener ejecución exact-SHA desde un entorno de trabajo autorizado ya conectado al repo, o una autorización separada para habilitar un disparador de CI acotado; no fingir un PASS.

RAW-2 IMPLEMENTED / STATIC REVIEWED / DYNAMIC VERIFICATION BLOCKED; O7 UNKNOWN/OPEN; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.


## DELTA DE VALIDACIÓN CI RAW-2 — RUN #4642 (2026-12-12)

- GitHub Actions run ID `48922910614`, número visible **#4642**, workflow `Nexo — deterministic persistence tests` (`.github/workflows/nexo-deterministic-tests.yml`), evento `workflow_dispatch`, intento 1.
- Resultado remoto: `completed / success`; rama `ncs-m0-p01g-template-interpolation-fix-2026-12-05`; `head_sha` exacto `14419197c3529cef744705eac3c3dc2615bb3578`. La rama fue comparada contra ese SHA y el resultado fue `identical`, 0 ahead / 0 behind, antes del checkpoint documental.
- Job `150466214406` completado satisfactoriamente. Logs verifican `npm test` con la cadena completa de pruebas declarada por el workflow, incluida `tests/assistant-cli-decoupling.test.mjs`; el subtest “assistants CLI ignores NEXO_STATE_PATH and persists only beside its launcher” pasó (`tests 14 / pass 14 / fail 0`). La suite `simulate-cli-decoupling` también reportó `tests 3 / pass 3 / fail 0`.
- Guard independiente P01-G: PASS; limpieza temporal acotada: PASS; integración real `persistState` (STEP 3C): PASS. No se observaron fallos en el job.
- Alcance: esta ejecución confirma validación dinámica CI de los cambios RAW-2 presentes en el árbol de código del SHA `14419197c3529cef744705eac3c3dc2615bb3578`, además de los pasos indicados. No demuestra aislamiento frente a symlinks, hardlinks, montajes, alias o TOCTOU; no cierra O7, P07-C, P05, P09 ni M0 por sí sola.
- El checkpoint es documental y posterior al run. No se modifican runtime, tests, workflow, configuración, `main`, PR #110, R1/Termux, stores reales ni efectos protegidos.

Estado reconciliado: **RAW-2 IMPLEMENTED / CI-VERIFIED para el alcance del run #4642 en SHA `14419197c3529cef744705eac3c3dc2615bb3578`**; O7 UNKNOWN/OPEN; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.


## DELTA — OWNER RATIFICATION OF P01-G NO-BYPASS DESIGN; REUSE EXISTING IMPLEMENTATION (2026-12-11)

The owner explicitly ratified the P01-G design: encapsulated first-creation primitives, one foreground interactive production launcher, and an architectural import-graph guard over the declared product roots; test fixtures remain isolated through test-only support. This records selection of the already documented design, not a new implementation or permission to broaden scope.

### Non-repetition reconciliation

- The design is already implemented in the repository history. The isolated implementation branch `ncs-m0-p01g-no-bypass-implementation-2026-11-28` contains the private store/bootstrap modules, load/commit-only public store facade, load-only owner service, foreground launcher boundary, test-support helper, and P01-G guard.
- Do not cherry-pick, recreate, or merge that old branch: comparison shows it is 173 commits behind the active branch `ncs-m0-p01g-template-interpolation-fix-2026-12-05`.
- The active branch already contains the implementation and subsequent P01-G guard corrections. Current guard blob: `aca865e7fdc13f2375fb46cc1c9db775e7e22dca`.
- R-TEST-10/R-TEST-11 corrections are retained in the guard; their later exact-SHA correction CI was recorded at `412a062b74f03b2662b34d5011887fcccaf8ba2c`. Subsequent F1-F3 and tokenizer/template-interpolation corrections are also present in the current guard.
- Claude's follow-up review approved the E1-E8 assertion-specificity correction only, at code/test SHA `40abc93d57d672afaabffeb398b37ed4a8e7b899`; do not broaden that approval into a blanket approval of every P01-G property.
- Deterministic CI run #4636 (`47587724371`) completed SUCCESS on `58c8683df8d28b72164e1826195ef16a23cb49d2`, including `npm test`, the independent P01-G guard, and bounded cleanup. Run #4642 (`48922910614`) completed SUCCESS on `14419197c3529cef744705eac3c3dc2615bb3578` and again passed `npm test`, the independent P01-G guard, and bounded cleanup. The active branch is three documentation-only commits beyond that exact code/test SHA; no code/test/workflow change followed it.
- No new code, test, workflow, device, Termux/POCO, real-store, bootstrap, or protected-effect operation is required to implement this ratification. Do not repeat the above CI or scanner corrections while the relevant blobs remain unchanged.

### Gate disposition

This owner ratification resolves the design-selection question only. It does not by itself close P01-G's overall acceptance gate, P09, P05, P07-C, E2/E3, O7/O8/O9, or M0. Keep P01-G conservatively OPEN pending reconciliation of its remaining acceptance/review criteria; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE. M0-only; no M1, STEP 7, YubiKey, main/merge, device changes, or protected effects.


## DELTA — P01-G ADVERSARIAL FINDING: REGEX/DIVISION CONTEXT CAN HIDE A DYNAMIC IMPORT (2026-12-12)

**Review target:** branch `ncs-m0-p01g-template-interpolation-fix-2026-12-05`; exact CI-tested code/test SHA `14419197c3529cef744705eac3c3dc2615bb3578`; guard blob `aca865e7fdc13f2375fb46cc1c9db775e7e22dca`. This is a source-level adversarial finding from the exact fetched guard, not a Claude review and not a new CI run.

### Finding — HIGH, scanner false negative in the declared product roots

In `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`, `canStartRegex()` does not recognize a regular-expression literal at the beginning of a statement following a control-header closing parenthesis (notably `if (...)`). The preceding `)` is not in its regex-start set, so the tokenizer treats the opening slash as punctuation instead of a regex literal.

Minimal valid JavaScript counterexample (confirmed syntactically with Node 22 `node --check`):

```js
if (condition) /\/\//.test(value); import("../core/continuity-store-internal.mjs");
```

When used in a product-root module such as `src/nexo/application/consumer.mjs`, the relative import resolves to the private store module. With the current scanner logic, the final escaped slash and regex closing delimiter form a `//` character pair after the regex has been misclassified; the comment scanner then consumes the rest of the line, including the real `import()`. A faithful isolated reproduction of the tokenizer logic completed without throwing and emitted no `import` token. Therefore both `specifiers()` and `hasComputedLoader()` can miss this loader; the import-graph guard can omit the private-store importer edge.

The same pattern can occur inside a template interpolation when the closing interpolation is placed on a later line:

```js
const value = `${(() => { if (condition) /\/\//.test(value); import("../core/continuity-store-internal.mjs");
})()}`;
```

Node 22 accepts this syntax. The scanner can consume the import as comment text and then continue to the interpolation close, rather than failing closed.

### Evidence and boundary

- Exact source lines to inspect: `canStartRegex()` and the slash/comment branches in `tokenize()` in the guard blob above.
- This is a confirmed lexical-scanner false-negative counterexample, not evidence that the current product tree contains such an importer or that a live production bypass has been exercised.
- CI #4642 remains valid for the exact SHA and tests it ran; it does not cover this missing adversarial fixture. Do not rerun it merely to reproduce the finding.
- This finding blocks an unconditional P01-G no-bypass acceptance claim for the declared product roots until corrected and covered by a regression test plus exact-SHA CI and the required independent review.

### Required bounded next action

1. Correct regex-vs-division handling at statement starts after control headers and other valid block-statement boundaries, without misclassifying ordinary division after calls/grouping.
2. Add permanent top-level and template-interpolation regression fixtures proving the literal private-module import remains visible (and computed loaders remain fail-closed) in these contexts.
3. Add adversarial tests for both the valid regex case and ordinary division cases to prevent a false fix.
4. Request the owner's designated independent reviewer (Claude) to review the exact corrected guard blob/diff. ChatGPT's source-level finding is not represented as Claude approval.
5. Run focused guard, relevant suite, and exact-SHA CI only after the corrected code/test SHA exists. Keep P01-G OPEN until review and evidence are reconciled.

No code, tests, workflows, runtime, main, PRs, device, Termux/R1, real stores, bootstrap, cleanup, readmission, commissioning, or protected effects were changed or executed in this review.

**Gates unchanged:** P01-G OPEN; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.


## DELTA — P01-G REGEX/CONTROL-HEADER FIX CANDIDATE CHECKPOINT (2026-12-12)

**Rama de trabajo aislada:** `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`, creada desde el HEAD exacto `75803abc002ec38ace73f584fad0d6b75e2257ab` de la rama activa. No se tocó `main` ni la rama activa.

### Cambio candidato publicado
- Archivo único modificado: `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`.
- Blob actual: `9deb79f49ba9cb6950c7a544406342b530cb9fd3`.
- HEAD de esta rama al checkpoint: `50005dff076a56edb4a92fdf3233b2ba8341d954`.
- El tokenizer conserva contexto de paréntesis de cabeceras `if/while/for/with` (incluido `for await`) y marca el `)` de cierre; `canStartRegex()` permite regex tras ese cierre.
- Se añade `default` al contexto de inicio de regex y se excluyen identificadores que son propiedades, incluidas formas `obj?.property`.
- Métodos `obj.for(...)` y `obj?.for(...)` no se clasifican como cabeceras de control.
- Slash ambiguo inmediatamente después de `}` (excepto `/=`) falla de forma explícita y cerrada.
- Fixtures añadidos: regex tras `if` y `while`, import literal y computed loader, interpolación multilinea, `export default /regex/`, división tras llamada/agrupación, cabeceras anidadas, propiedades keyword, métodos con nombre keyword y slash ambiguo tras llave.

### Estado de validación — NO CONFUNDIR CON PASS
- La escritura del archivo y los commits fueron confirmados por GitHub; compare indica un solo archivo de código/test modificado respecto de la base, sin divergencia detrás.
- **No se ejecutó Node, el guard ni `npm test` en un runtime.** La inspección del contenido remoto es estática; no acredita sintaxis ni comportamiento dinámico.
- **No hay CI exact-SHA.** El workflow `.github/workflows/nexo-deterministic-tests.yml` dispara por push solo en `main`, `ncs-clean-architecture` y `ncs-m0-p01g-no-bypass-implementation-2026-11-28`; esta rama candidata no está en esa allowlist. No se alteró el workflow para forzar ejecución.
- Revisión independiente final de Claude: pendiente. El reporte previo de Claude fue sobre scratchpad y no es aprobación de este blob.
- Por lo tanto, este cambio es CANDIDATE / UNVERIFIED; P01-G permanece OPEN. No declarar PASS, CI-VERIFIED ni cierre.

### Siguiente paso acotado
Ejecutar en Codespace conectado a esta rama: `node --check tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`, el guard independiente y `npm test`. Confirmar que las pruebas nuevas fallan contra el guard base y pasan con este candidato. Luego solicitar a Claude revisión del diff exacto de `50005dff076a56edb4a92fdf3233b2ba8341d954`; obtener CI exact-SHA mediante un mecanismo autorizado sin ampliar triggers ni tocar ramas protegidas. Si falla cualquier prueba, corregir solo el fallo demostrado y volver a verificar.

Gates: P01-G OPEN; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.


### Aclaración de Actions — runs automáticos en SHA de código (2026-12-12)
La consulta posterior encontró tres workflows automáticos SUCCESS sobre el SHA exacto de código/tests `50005dff076a56edb4a92fdf3233b2ba8341d954`:
- Run `48932003545`, STEP 5 outcome classification: tests de outcome-classifier, restart-reconstruction y protected-transition.
- Run `48932003306`, bounded mission admission and restart continuity: suite delimitada de admission/runtime/continuity.
- Run `48932003212`, STEP 4 semantic validation: test final-semantic-validator.
Estos runs no ejecutaron `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`, ni `npm test`, ni el workflow determinista completo. Por tanto no son evidencia de validación de la corrección P01-G. Corrige cualquier lectura de “cero Actions runs”: sí hubo tres runs exact-SHA, pero son de alcance distinto. La verificación P01-G y el CI determinista exact-SHA siguen pendientes.


## DELTA — CHECKPOINT PARA NUEVO CHAT / CONTINUIDAD Y CODESPACE (2026-12-12)

### Punto exacto de reanudación
- Repositorio: `snowdenxrp/aldea-ia`.
- Rama candidata aislada: `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`.
- Último HEAD remoto verificado antes de este checkpoint: `aca60984069c7e1df1c319bb52854b272daa25f3`.
- Base exacta de la candidata: `75803abc002ec38ace73f584fad0d6b75e2257ab`.
- Compare remoto: 8 commits ahead / 0 behind; solo tres archivos modificados: guard P01-G, `NEXO_NCS/STATUS.md`, y este handoff.
- Blob actual del guard: `9deb79f49ba9cb6950c7a544406342b530cb9fd3`.
- No tocar `main`, ni fusionar con la rama activa, ni crear otra rama para repetir este trabajo.

### Hallazgos técnicos ya realizados — NO REPETIR
- Se revisó remotamente el contenido íntegro del guard y se localizaron las áreas de `canStartRegex()`, `scanCode()`, contexto de paréntesis y fixtures.
- La corrección candidata identifica regex tras cierres de cabeceras `if/while/for/with` (incluido `for await`), agrega `default` como palabra de inicio de regex, evita clasificar propiedades dot/optional-chain y métodos `.for()` como keywords de control, y falla cerrada ante slash ambiguo inmediatamente después de `}` (salvo `/=`).
- Fixtures incorporados: regex tras control headers, imports literales/computed tras regex, interpolación multilinea, `export default /regex/`, división tras llamada/agrupación, headers anidados, propiedades keyword, métodos keyword y slash ambiguo tras llave.
- Riesgo/tradeoff identificado: expresiones válidas como `const value = {} / 2;` también fallan cerradas. Debe evaluarse en pruebas/revisión; no relajar sin evidencia.
- Riesgo de cobertura residual señalado por revisión previa de Claude en scratchpad: loaders construidos dinámicamente (`globalThis["req"+"uire"]`, `module["require"]`, `eval("import(...)")`, `new Function`) y filtros de extensiones de paquetes. El scratchpad de Claude NO es aprobación del diff real.
- Se inspeccionó el código remoto de forma estática. No se ha ejecutado Node, ni el guard, ni `npm test` en Codespace/runtime.
- Tres Actions SUCCESS en SHA de código `50005dff076a56edb4a92fdf3233b2ba8341d954`: runs `48932003545`, `48932003306`, `48932003212`. Ninguno ejecutó el guard P01-G ni `npm test`; no sirven como evidencia de validación P01-G.
- El workflow determinista no incluye esta rama en su allowlist push. No modificar triggers solo para forzar CI.

### Próxima secuencia obligatoria
1. En Codespace, verificar rama y HEAD, traer solo fast-forward y confirmar que HEAD coincide con el candidato actual (o con el nuevo HEAD tras este checkpoint documental).
2. Ejecutar `node --check tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`.
3. Ejecutar `node tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`.
4. Ejecutar `npm test` y conservar salida íntegra.
5. Probar que los nuevos fixtures detectan el fallo contra el guard/base anterior y pasan con candidato; no afirmar esto hasta evidencia reproducible.
6. Solicitar revisión de Claude sobre el diff real y SHA exacto, no sobre scratchpad.
7. Obtener CI exact-SHA por ruta autorizada sin ampliar triggers ni tocar ramas protegidas.
8. Solo entonces reconsiderar estado P01-G. No mergear todavía.

Comandos de Codespace propuestos (confirmar ruta real antes de ejecutar; el workspace previamente visto era `/workspaces/aldea-ia`):
```bash
cd /workspaces/aldea-ia || exit 1
git fetch origin
git switch ncs-m0-p01g-regex-context-fix-candidate-2026-12-12
git pull --ff-only
git branch --show-current
git rev-parse HEAD
node --check tests/nexo/p01g-continuity-no-bypass-guard.test.mjs || exit 1
node tests/nexo/p01g-continuity-no-bypass-guard.test.mjs || exit 1
npm test
```

### Snow y Codespace — aclaración de coordinación
- No existe evidencia registrada de que Snow tenga acceso operativo autorizado a este Codespace, ni de que comparta automáticamente terminal, sesión, credenciales o workspace con ChatGPT.
- No asumir colaboración simultánea ni acceso compartido. Codespace es el entorno remoto; cada agente necesita integración/autorización explícita y trabajar sobre la misma rama/HEAD para coordinar cambios.
- En este punto ChatGPT ha verificado y actualizado GitHub mediante integración GitHub; eso NO equivale a una sesión de terminal dentro del Codespace ni a haber ejecutado Node/tests.
- Si Snow ya fue conectado a este Codespace por una integración externa, verificarlo en esa integración antes de delegarle acciones. Hasta entonces, tratar a Snow como agente separado sin acceso probado. No compartir tokens ni credenciales.

### Gates conservados
P01-G OPEN / candidato UNVERIFIED; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.


---

## DELTA — RECONCILIACIÓN DE RAMAS Y CHECKPOINT DE CONTINUIDAD (2026-12-16)

**Tipo:** auditoría remota de solo lectura + reconciliación documental acotada.  
**Rama:** `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`.  
**Handoff actualizado:** `NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-11-07_M0_CONTINUITY_CORRECTED.md`, commit `da78159a88e9508cd7baf5c55a7764a9d4d684e4`, blob `c0a2a7989404fd3a0c08b00fb7c37902b6610a92`.

### P01-G — candidata y evidencia CI correctamente separadas

- Base de candidata: `75803abc002ec38ace73f584fad0d6b75e2257ab`.
- SHA de código/tests candidato: `50005dff076a56edb4a92fdf3233b2ba8341d954`.
- Guard candidato: `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`, blob `9deb79f49ba9cb6950c7a544406342b530cb9fd3`.
- Antes de este checkpoint, compare base→candidata: 10 ahead / 0 behind; tres rutas tocadas (guard, STATUS y handoff). Desde el SHA de código/tests `50005dff...`, el compare mostró seis commits documentales posteriores y 0 behind, con STATUS y handoff como únicas rutas. No se observó cambio de código/tests posterior a ese SHA.
- Runs `48932003545`, `48932003306` y `48932003212` fueron SUCCESS en `50005dff...`, pero sus pasos no ejecutaron el guard P01-G ni `npm test`; no validan esta candidata.
- Run #4642, ID `48922910614`, sí ejecutó `npm test`, guard independiente y cleanup acotado, pero en el SHA anterior `14419197c3529cef744705eac3c3dc2615bb3578`, cuyo guard era el blob `aca865e7fdc13f2375fb46cc1c9db775e7e22dca`. Es evidencia válida para ese snapshot, no para el blob candidato `9deb79...`.
- **Disposición:** P01-G OPEN; candidata UNVERIFIED. Node check, guard enfocado, `npm test`, prueba de regresión contra el guard base, revisión independiente de Claude sobre el diff exacto y CI exact-SHA siguen pendientes. No repetir las ejecuciones de otros SHAs.

### Chronicle — corrección recuperada en rama separada

- Rama fuente: `ncs-m0-b2-chronicle-lock-release-race-2026-11-29`.
- Fuente/test allí: blobs `a239e50a1d9420337864d84f22c31391858cb820` y `de93c0e84cba9da1eb7ba6cfa8c5342ce1460c84`.
- La corrección espera/reintenta cuando falta `owner.json` pero el directorio del lock sigue presente según `stat(lock)`; existe un test determinista del release-gap.
- Evidencia: commits `79c86350f0b4ff72002b26841d89ecefb026b2c0` y `86aff15c9097589488482739ba6c83564b34ef0e`; Actions run ID `46324636724`, job `141540486384`, SUCCESS en SHA exacto `74452d987bda950c5e442d8014458571e6bc37c8`.
- Los blobs de la rama candidata son distintos (`59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a` y `8e182932ae98ad40c3655f6be3bf5e0585bfac26`); la corrección y su test no están integrados en ella. Las ramas son ampliamente divergentes: no mergear ni cherry-pickear la rama completa. Reconciliar solo el diff acotado de fuente/test antes de decidir integración.
- La matriz B2/B3 concluye que la composición evaluada no es suficiente y no hay mecanismo seleccionado. Esta corrección de carrera no demuestra B2 ni B3. Ambos permanecen abiertos dentro de P07-C UNKNOWN/BLOCKING.

### Directiva fundacional — 14-12-2026

La directiva ratificada en commit `e91212f4705ceac9842ed0580af80da4542146c6` de la rama template ya está preservada íntegramente en esta rama. Se actualizó `NEXO_NCS/MASTER/NEXO_STRATEGIC_VISION_AND_AUTONOMY_DIRECTIVE.md` mediante commit documental `f5253805d7c8e5502fd4278146c0264e0b1ae9df`; blob resultante `1da6463c8d80235483ced9cfeffa1105bb6a60c4`, igual al blob de la fuente. La directiva fija autonomía, independencia de proveedores, operación fundamental offline y ciberseguridad temprana; no declara capacidades ya implementadas ni amplía M0.

### Estado de gates preservado

- P07-C UNKNOWN/BLOCKING; B2 identidad del objeto borrado frente a sustitución TOCTOU no demostrada; B3 BLOCKED durable tras muerte del owner + lectura independiente no demostrado.
- P05-C ratificada; P05 OPEN.
- P08 DECIDED/RATIFIED; implementación del resolver y path físico de producción pendiente.
- P09 alcance declarado ratificado; cobertura efectiva OPEN/UNKNOWN, con loaders dinámicos y consumidores externos no identificados en UNKNOWN.
- O6 política de reclasificación ratificada; evidencia operativa de aplicación pendiente.
- RAW-2 IMPLEMENTED / CI-VERIFIED únicamente para el alcance del run #4642 y SHA `14419197...`; O7 continúa UNKNOWN/OPEN. No inferir cierre O7.
- O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL / NOT CLOSED.
- `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; **NCS M0 INCOMPLETE**.

### Alcance y continuidad

No se modificaron runtime, código de producción, tests, workflows, `main`, PR #110/#111, Termux/R1, dispositivo, stores reales, bootstrap, cleanup, readmission, commissioning ni efectos protegidos. No se ejecutó Node, suite ni CI en esta auditoría. Los únicos cambios publicados en este checkpoint son documentales: preservar la directiva ratificada y actualizar el handoff y este STATUS.

**Siguiente acción única:** verificar worktree y rama en el Codespace; si hay cambios locales, detenerse. En la rama candidata actualizada, ejecutar `node --check` del guard, guard enfocado y `npm test`; después probar los nuevos fixtures contra el guard base, solicitar revisión de Claude sobre el diff/SHA exactos y obtener CI exact-SHA por una ruta ya autorizada. No alterar triggers ni integrar la corrección Chronicle antes de una reconciliación acotada.



---

## DELTA — D1 CHRONICLE READ-ONLY ADJUDICATION / CHECKPOINT DE CONTINUIDAD (2026-12-18)

**Rama:** `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`  
**HEAD remoto de referencia y checkout inspeccionado:** `6dd7638ed410c06435bc3721f5d51cafa24edb4d`.  
**Guard P01-G:** `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`, blob `9deb79f49ba9cb6950c7a544406342b530cb9fd3`.  
**Informe D1:** entregado por Snow en la conversación del 2026-12-18; SHA-256 comunicado con prefijo `996e9056…` (hash completo no disponible en este registro).

### 1. Validación anterior que originó el fallo — conservar exactamente

En el clon desechable y checkout `6dd7638e…`, Snow ejecutó únicamente los cuatro comandos previamente autorizados:
1. `node --check tests/nexo/p01g-continuity-no-bypass-guard.test.mjs` — PASS.
2. `node tests/nexo/p01g-continuity-no-bypass-guard.test.mjs` — PASS.
3. `npm install` — PASS; auditó 1 paquete, 0 vulnerabilidades.
4. `npm test` — FAIL después de ~4m16s en `tests/nexo/chronicle-store.test.mjs:621`.

El fallo: dos append concurrentes debían producir un commit y un rechazo explícito por límite documental; la aserción observó 0 resultados bloqueados en vez de 1. La salida capturada no imprimió el resultado completo del segundo append. No atribuir todavía un código concreto al segundo resultado. La autorización de esos cuatro comandos está CONSUMIDA y no concede permiso para nuevas ejecuciones.

### 2. D1 — inspección estática completada

**Declaración:** `D1 READ-ONLY: COMPLETADO`.

Snow reporta que conservó rama y HEAD exactos, no ejecutó pruebas ni scripts durante D1 y no modificó el repositorio remoto ni el checkout. El único untracked señalado en el clon desechable es `package-lock.json`, generado por el `npm install` del paso 3 anterior; no borrarlo ni limpiarlo sin autorización.

Archivos y superficies inspeccionados:
- `tests/nexo/chronicle-store.test.mjs`, bloque L571–644; aserción fallida L621–623.
- `src/nexo/core/chronicle-store.mjs`, blob `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`, 392 líneas; `acquireLock` L54–138, `readDocument` L140–150, `writeDocument` L176–190, `append` L311–390.
- `src/nexo/core/lock-deadline.mjs`: espera predeterminada del lock 2.000 ms.
- `src/nexo/core/resource-limits.mjs`: entrada 256 KiB, documento 32 MiB; cálculo de bytes UTF-8 mediante serialización JSON completa y validación de límites.
- `package.json` L9: cadena de `npm test`; Chronicle corre antes que el guard P01-G en esa cadena.

### 3. Reconstrucción y adjudicación

Preparación del test: 126 entradas de 256 KiB (revisión 126); un append produce 127 y cabe; dos append producirían 128 y excederían el límite de 32 MiB. `Promise.all` lanza dos append con claves distintas.

Mecanismo observado estáticamente: lock exclusivo por `mkdir` del directorio `.lock`, owner token/PID, reintentos cada 10 ms; read-modify-write serializado bajo lock; validación del documento candidato antes de persistir; escritura temporal y rename. El ganador puede serializar un documento cercano a 32 MiB varias veces bajo lock (al menos cuatro según la reconstrucción de D1). El perdedor debe adquirir el lock, leer la revisión 127 y rechazar el candidato 128 por límite documental.

**Confirmada por evidencia estática:** la prueba depende de que el segundo append adquiera el lock dentro del presupuesto por defecto de 2.000 ms. El contrato/implementación permite que la adquisición expire con `blocked / NEXO_CHRONICLE_LOCK_ACQUISITION_TIMEOUT`; la aserción del test no acepta ese resultado. El costo de serializar repetidamente el documento grande hace que el test sea sensible al rendimiento del entorno.

**Plausible, no demostrada:** el segundo append realmente expiró esperando el lock en la ejecución fallida. La salida no captura `concurrentLimitResults` completo. Alternativas menores que siguen abiertas: `unknown/APPEND_OUTCOME_UNKNOWN` o `blocked/LOCK_RELEASE_FAILED` que sustituya el resultado.

**Descartada por la evidencia reportada:** doble commit por encima del límite (la aserción `committed == 1` pasó); conflicto/already-present entre claves distintas; throw no capturado como explicación de esta aserción; causalidad con P01-G. El guard directo pasó y el fallo Chronicle ocurre antes del guard en `npm test`. No hay causalidad demostrada con P01-G.

**Node 24 frente a Node 22:** causa no demostrada; no inferir incompatibilidad ni equivalencia absoluta a partir de esta inspección.

### 4. Estado resultante

- D1: COMPLETADO.
- Chronicle `npm test`: FAIL en SHA `6dd7638ed410c06435bc3721f5d51cafa24edb4d`.
- Código de resultado del segundo append: UNKNOWN.
- Causa raíz: UNKNOWN; la dependencia temporal del test está confirmada estáticamente, pero el timeout real no está demostrado.
- Guard P01-G enfocado: PASS local reportado en el mismo checkout; no equivale a aceptación integral ni CI exact-SHA.
- P01-G: OPEN / CANDIDATE UNVERIFIED.
- P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING.
- `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.

### 5. No repetir y siguiente acción

No repetir D1, la lectura de los mismos bloques/blobs, ni los cuatro comandos anteriores mientras los SHAs no cambien. No modificar el guard, Chronicle, pruebas, package scripts, workflows, `main`, PR #110/#111, dispositivo, Termux/R1 ni stores reales.

**Siguiente acción recomendada, NO AUTORIZADA AÚN:** D2, una reproducción diagnóstica aislada y acotada del bloque concurrente que capture ambos resultados completos y tiempos de adquisición/retención del lock. Debe especificar entorno, checkout y aislamiento; no ejecutar `npm test` completo, no modificar producción y no limpiar el `package-lock.json` untracked. Requiere autorización expresa nueva del propietario antes de cualquier ejecución. Según los resultados, adjudicar si corresponde corregir el oráculo del test, el presupuesto temporal o el costo de serialización; no decidirlo antes.

**Límites:** este delta es documental. No cierra P01-G, Chronicle, P07-C ni M0; no autoriza D2, cambios de código, CI, merge ni efectos protegidos.


---

## DELTA — CHRONICLE D2 CONTROLLED REPRODUCTION / EVIDENCE RECONCILIATION (2026-12-18)

**Clasificación:** D2 CONTROLLED DIAGNOSTIC — COMPLETADO. Este delta supersede la recomendación D2 “todavía NO AUTORIZADO” del checkpoint D1: el propietario concedió autorización nueva y Snow ejecutó una sola reproducción aislada y acotada. No supersede ni reescribe el resultado histórico de la ejecución fallida de `npm test`.

### Anclas y aislamiento

- Rama: `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`.
- Checkout desechable de D2: `6dd7638ed410c06435bc3721f5d51cafa24edb4d`, con los mismos blobs de código/test Chronicle ya registrados en D1.
- Entorno reportado: Ubuntu/Linux x86_64, Node v24.22.1, Git 2.43.0.
- Una reproducción controlada; instrumentación externa en `/tmp/d2-exp/run.mjs`.
- No se ejecutó `npm test`, `npm install`, la suite completa ni el guard; no hubo repeticiones/stress trials, cambios de código/tests/workflows, commits, pushes, PR, cambios de remotes, R1/Termux ni operaciones sobre stores reales.

### Evidencia experimental — ambos resultados capturados

Se sembró un documento Chronicle con 126 entradas de 256 KiB, revisión 126 y tamaño inicial 33,040,842 bytes. Se lanzaron dos append concurrentes con claves distintas, conservando el límite de documento de 33,554,432 bytes y el presupuesto de adquisición del lock de 2,000 ms.

- Append `a` (`concurrent-budget-a`): inició en 5,226 ms; terminó en 26,442 ms; duración 21,216 ms; resultado `committed`; revisión final 127.
- Append `b` (`concurrent-budget-b`): inició en 5,312 ms; terminó en 7,314 ms; duración 2,002 ms; resultado `blocked`; código `NEXO_CHRONICLE_LOCK_ACQUISITION_TIMEOUT`; fase `lock_acquisition`; `writeStarted: false`.
- El lock se observó creado en 5,323 ms y tokenizado en 5,334 ms. El ganador retuvo el lock aproximadamente 21.1 s. La observación del poller tiene el límite descrito en el informe: la serialización síncrona bloqueó el event loop y la retención se acota por las marcas de lock/retorno disponibles.
- Estado final: revisión 127; 127 entradas; `a` presente; `b` ausente; 33,303,064 bytes, por debajo del límite de 33,554,432.

### Adjudicación precisa

- **Confirmado experimentalmente para esta reproducción:** el segundo append agotó el presupuesto de adquisición de 2,000 ms y devolvió `NEXO_CHRONICLE_LOCK_ACQUISITION_TIMEOUT` antes de iniciar escritura. No hubo doble commit ni se excedió el límite documental.
- **Relación con D1:** D2 demuestra que el timeout es un resultado real bajo la misma carga concurrente controlada y no solo una posibilidad estática. Sin embargo, la salida de la ejecución original de `npm test` no capturó el objeto completo del segundo append; por tanto, no se puede afirmar retrospectivamente que ese mismo código de resultado fue el que produjo el fallo original. La causa exacta de aquella ejecución permanece UNKNOWN.
- **Alcance estadístico/ambiental:** una sola reproducción, un entorno Node 24/Linux. No estima frecuencia ni permite extrapolar a Node 22, Android/Termux o R1.
- **No decidido:** no se seleccionó una corrección. Las líneas de investigación que deja D2 son revisar el oráculo/presupuesto temporal del test y el costo de serialización completa repetida bajo lock. No modificar el test ni Chronicle sin una decisión y autorización separadas.

### Artefactos preservados

Directorio: `NEXO_NCS/RESEARCH/CHRONICLE_D2/2026-12-18/`

- `Registro crudo D2.json` — Git blob `0cee1805c73af033b672326de43bc4be5e7e1841`; JSON parseado y resultados finales reconciliados.
- `Script de instrumentación D2.mjs` — Git blob `2e6b34c70d390a05c4aefd76b653704dfa7d1c6d`; recuperado, no re-ejecutado.
- SHA-256 comunicados por Snow: registro `509be5fe4c6b68c3435f8cfba6d4e08ea38c903780aeb78e268547c1e0fb28dd`; script `ba29e5a2ddd74acada7a7ad249ea1dea8c1bea1827d4b5834f7d660aaf54b66f`. Estos SHA-256 se conservan como valores reportados, no como recálculo independiente de este read-back.

### Estado y no repetición

- D1: COMPLETADO; no repetir su inspección estática ni sus cuatro comandos consumidos.
- D2: COMPLETADO; no volver a ejecutar el script, reproducir la carga, ni lanzar `npm test` para confirmar el mismo hallazgo mientras los blobs/condiciones no cambien.
- Chronicle test: FAIL histórico en checkout `6dd7638e…`; timeout reproducido bajo experimento D2; causa exacta de la ejecución original UNKNOWN.
- P01-G: OPEN / CANDIDATE UNVERIFIED. D2 no valida el guard ni la corrección regex.
- P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING.
- `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; **NCS M0 INCOMPLETE**.

**Siguiente acción única:** conservar D1+D2 como evidencia diagnóstica y, antes de cualquier modificación, obtener una decisión explícita sobre si investigar primero el oráculo/presupuesto del test o el costo de serialización; no implementar ni re-ejecutar por inferencia.

**Límites:** solo documentación y preservación de evidencia. Sin cambios de runtime, tests, workflows, `main`, PR #110/#111, R1/Termux, dispositivo, stores reales, bootstrap, cleanup, readmission, commissioning, merge ni efectos protegidos.


---

## DELTA — CHRONICLE ORACLE / TIME-BUDGET READ-ONLY ADJUDICATION (2026-12-18)

Se preservó la adjudicación documental posterior a D1/D2 en:

`NEXO_NCS/RESEARCH/CHRONICLE_D2/2026-12-18/ADJUDICACION_ORACULO_PRESUPUESTO_TEST_READ_ONLY.md`

Conclusión: el oráculo del test concurrente es demasiado restrictivo porque exige que el append bloqueado devuelva exclusivamente `NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED`, aunque el contrato permite también `NEXO_CHRONICLE_LOCK_ACQUISITION_TIMEOUT` cuando expira el presupuesto predeterminado de 2.000 ms. D2 reprodujo el timeout a 2.002 s mientras el ganador retuvo el lock 21.216 s. Esto no demuestra que el mismo código causara la ejecución original fallida de `npm test`; ese resultado histórico sigue UNKNOWN.

La propuesta conceptual separa la aceptación del resultado concurrente (un commit y un bloqueo con uno de dos códigos expresamente permitidos, más verificación del estado persistido) del reintento secuencial (que debe rechazar por límite documental). No se modificó ni ejecutó código. No se seleccionó corrección.

**Control de Snow:** Snow y cualquier evaluador externo aportan informes, no autoridad. Ninguna instrucción suya amplía la autorización del propietario. Pasos fuera del alcance, ambiguos o con efectos no autorizados se detienen; se conserva UNKNOWN-STOP.

**No repetición:** D1, D2, sus comandos/experimento y el análisis documental aquí descrito quedan registrados como trabajo consumido. No repetir mientras no cambien los blobs relevantes. La adjudicación no cierra P01-G, P05, P07-C ni M0.

Estado sin cambio: P01-G OPEN / CANDIDATE UNVERIFIED; P05 OPEN; P07-C UNKNOWN/BLOCKING; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; **NCS M0 INCOMPLETE**.


**Handoff de continuidad de esta sesión:** `NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-12-18_CHRONICLE_ORACLE_ADJUDICATION.md` (creado en `d53a2a1bb957b447f850a3fc1b158c4dd7295bd4`). Contiene anclas, conclusión, trabajo consumido, límites y regla de confianza para Snow.


---

## DELTA — IMPLEMENTACIÓN MÍNIMA DEL ORÁCULO CHRONICLE (2026-12-18)

**Autorización:** el propietario autorizó expresamente el cambio mínimo del oráculo concurrente.

**Cambio único:** `tests/nexo/chronicle-store.test.mjs`, commit `f7f7fbb8deab5a38dfcdbc83cc2ca56482f7be61`, blob `cef642f262b4456f2a3c39626781ba359c611650` (reemplaza `8e182932ae98ad40c3655f6be3bf5e0585bfac26`).

El test ahora exige exactamente un append concurrente `committed` y uno `blocked`; el bloqueo concurrente acepta exclusivamente los códigos contractuales `NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED` o `NEXO_CHRONICLE_LOCK_ACQUISITION_TIMEOUT`. Verifica que solo la operación identificada como comprometida esté persistida, manteniendo revisión 127 y 127 entradas. Después reintenta secuencialmente la operación no persistida y exige `NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED`, además de bytes idénticos antes/después.

**Validación:** read-back remoto y diff inspeccionados. No se ejecutaron tests, scripts, `node --check`, `npm test` ni CI. Estado: IMPLEMENTED / NOT TEST-VERIFIED. No repetir D1/D2.

**Sin cambios:** runtime, package scripts, workflows, `main`, PR #110/#111, R1/Termux, dispositivo y stores reales. Snow sigue siendo evaluador externo, no autoridad. P01-G OPEN / CANDIDATE UNVERIFIED; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; gates sin promoción; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; **NCS M0 INCOMPLETE**.

**Siguiente acción única:** obtener autorización específica para ejecutar la validación acotada del test Chronicle modificado; no lanzar la suite completa por inferencia.


## DELTA — EJECUCIÓN DIRECTA DEL TEST CHRONICLE (2026-12-18)

Snow reportó una única ejecución del test corregido con HEAD remoto/checkout exacto `53a145c8fac2771deb0358f71be83570c902940e`, rama `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`, archivo `tests/nexo/chronicle-store.test.mjs`, blob `cef642f262b4456f2a3c39626781ba359c611650`. Entorno: clon desechable en `/tmp`, Node.js `v24.22.1`, sin instalar dependencias ni modificar archivos.

Comando único: `node tests/nexo/chronicle-store.test.mjs`; una ejecución; ~3,1 s; exit code `0`; salida completa: `Nexo Chronicle store contract tests passed`.

No se ejecutó `npm test), D1, D2 ni otros experimentos; no hubo cambios de rama/commits, ni contacto con R1/Termux/dispositivo o stores reales; no se ejecutó CI. La evidencia de ejecución se atribuye al informe de Snow. El blob del test fue recuperado por read-back de GitHub en esta sesión.

**Adjudicación:** test directo **PASS reportado / EXECUTION VERIFIED** solo para SHA/blob/comando/entorno indicados. No es CI exact-SHA, no valida la suite completa y no demuestra por sí solo el mecanismo interno del lock. La auditoría estática Qwen sigue siendo `SIN HALLAZGO` en el alcance 595–655, con sus límites expresos; no se convierte en PASS global.

Registro detallado: `NEXO_NCS/RESEARCH/CHRONICLE_D2/2026-12-18/VALIDACION_DIRECTA_ORACULO_CHRONICLE_2026-12-18.md`. Handoff actualizado: `NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-12-18_CHRONICLE_ORACLE_ADJUDICATION.md`.

**No promoción de gates:** P01-G OPEN / CANDIDATE UNVERIFIED; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; **NCS M0 INCOMPLETE**.

**No repetición:** no repetir esta ejecución, D1 ni D2 mientras los blobs/condiciones relevantes no cambien. CI exact-SHA y `npm test` no se ejecutaron.


---

## DELTA — DEEPSEEK P07-C B2/B3 INCREMENTAL REVIEW: NO DELTA (2026-12-19)

DeepSeek entregó una revisión adversarial incremental basada exclusivamente en la evidencia suministrada; no tuvo acceso al repositorio y no ejecutó código, tests, syscalls ni experimentos.

Informe preservado:
`NEXO_NCS/RESEARCH/CHRONICLE_D2/2026-12-19/DEEPSEEK_P07C_NO_DELTA_ADJUDICATION_2026-12-19.md`
- Commit de creación: `97b1c53600e0cbf09c8d63622b602b49214ab570`.
- Blob confirmado por read-back: `73ea3d10494f25588c59c3698b4649df7cee7807`.

### Resultado

**NO DELTA — NO REOPEN.**

No se aportó caller, transición, superficie, dependencia, prueba, SHA ni blob nuevo que altere las conclusiones anteriores. La confianza es alta respecto de la evidencia suministrada y media-baja respecto de una afirmación global de ausencia fuera de ella, porque el revisor no tuvo acceso al repositorio.

### B2 / O4

Sin impacto. No se demuestra vinculación APP-OWNER, identidad exacta del objeto, rol/lifecycle, observabilidad en el seam destructivo ni oráculo que distinga original y sustituto en el instante de `rm`. La comparación previa de token/path/serialización no satisface por sí sola esta obligación.

### B3 / O1, O2, O5

Sin impacto. El `lockReleaseFailures` Set es local al proceso y no constituye estado durable. Edad, PID, proceso terminado o lock ausente no prueban compromiso durable previo de non-AVAILABLE, supervivencia a crash ni descubrimiento independiente. No se identificó mecanismo implementado que satisfaga B3.

No se demostró una ruta concreta de readmisión automática; tampoco debe afirmarse una sin evidencia.

### Evidencia mínima pendiente

- B2: APP-OWNER, identidad exacta, rol/lifecycle y observabilidad/oráculo en el seam destructivo real.
- B3: compromiso durable previo, supervivencia a terminación/crash, lectura independiente, STOP/UNKNOWN ante ausencia/corrupción/sustitución/lectura incierta, no recreación silenciosa de AVAILABLE y restauración solo por reclasificación manual O6.

### Límites y estado

El resultado es negativo y acotado a la evidencia suministrada; no demuestra ausencia global en el repositorio. No autoriza selección de mecanismo ni implementación. No repetir D1/D2 ni la matriz O1–O9 por este resultado.

Gates sin cambio: P01-G OPEN / CANDIDATE UNVERIFIED; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; **NCS M0 INCOMPLETE**.


## DELTA — QWEN CHRONICLE ORACLE: SIN HALLAZGO CON RECONCILIACIÓN DE PROCEDENCIA (2026-12-19)

Dictamen preservado:
`NEXO_NCS/RESEARCH/CHRONICLE_D2/2026-12-19/QWEN_CHRONICLE_ORACLE_ADJUDICATION_2026-12-19.md`
- Commit de creación: `14e56b93ebb97b005f72f802d08e4ff713a3e2d9`.
- El dictamen identifica el test `tests/nexo/chronicle-store.test.mjs`, blob `cef642f262b4456f2a3c39626781ba359c611650`, snapshot `53a145c8fac2771deb0358f71be83570c902940e` y commit de implementación `f7f7fbb8deab5a38dfcdbc83cc2ca56482f7be61`.

### Reconciliación de procedencia y anclas

Qwen confirma que sí realizó revisión estática efectiva del material literal aportado (incluido el bloque 595–655 y el contrato), pero **no leyó ni verificó independientemente el blob en GitHub**. El vínculo entre extractos y blob fue atestación del solicitante; corregir cualquier afirmación de que Qwen verificó directamente el hash.

El análisis del lado del test se transfiere por identidad del blob del test. Las premisas del lado de implementación no se transfieren al commit `f7f7fbb8…`, porque no se aportaron blobs de fuente correspondientes. En particular, los límites `chronicleEntryBytes = 262144` y `chronicleDocumentBytes = 33554432` proceden de un blob previo de `resource-limits.mjs` que no fue reatestiguado bajo ese commit. La revisión también identifica extractos omitidos que fueron tomados del material numerado previo por identidad de blob.

### Resultado acotado

**SIN HALLAZGO** contra la lógica del oráculo del test blob `cef642f…` y el contrato F.1–F.5. Qwen considera demostradas P1, P2, P4 y P5; P3 queda condicionada a la atestación de que `readDocument` relee el archivo persistido. No demuestra defectos en el bloque examinado.

Persisten límites/riesgos no demostrados: vínculo de las fuentes de implementación al commit `f7f7fbb…`, emisión runtime del código de timeout, semántica de replay/deduplicación, solapamiento real del lock, integridad de las 126 entradas base, cola catch/finally posterior al extracto, y otros puntos R1–R8. El dictamen no es PASS global, no valida implementación ni CI y no cierra P01-G, P07-C ni M0.

Qwen no ejecutó código/tests ni modificó archivos. No repetir D1/D2 ni la ejecución directa del test sin delta de blob/condiciones. La ejecución única reportada por Snow en SHA `53a145c8…` permanece como evidencia separada y acotada; no equivale a CI exact-SHA.

Gates sin cambio: P01-G OPEN / CANDIDATE UNVERIFIED; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; **NCS M0 INCOMPLETE**.


## PRECEDENCIA ACTUAL — CHECKPOINT DE CONTINUIDAD PARA SIGUIENTE CHAT (2026-12-19)

Handoff canónico nuevo: `NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-12-19_CONTINUITY_CHECKPOINT.md`.

Este handoff consolida la evidencia reciente, los SHA/blob, la procedencia Qwen, la ejecución directa reportada por Snow, el NO DELTA de DeepSeek, los gates vigentes, las brechas B2/B3 y una lista explícita de NO REPETIR. El siguiente chat debe leer STATUS → MASTER/README + directiva → CORE/README → OPERATIONS/NON_REPETITION_PROTOCOL → este handoff → BUILD/tarea autorizada.

**No repetir:** D1/D2 Chronicle; ejecución directa del test blob `cef642f…`; revisión Qwen SIN HALLAZGO del mismo blob; adjudicación DeepSeek NO DELTA B2/B3; matriz O1–O9 y familias de mecanismos ya cubiertas; pruebas existentes de lock mientras blobs permanezcan idénticos; CI #4641 como si cerrara B2/B3; read-back documental sin discrepancia concreta.

**Última evidencia:**
- Qwen reportó revisión estática efectiva de extractos aportados, no verificación independiente del hash. Dictamen SIN HALLAZGO solo del oráculo del test; análisis de implementación no transferible al commit `f7f7fbb…` sin blobs fuente.
- Snow reportó una única ejecución directa del test Chronicle exit 0 en SHA `53a145c8fac2771deb0358f71be83570c902940e` y blob `cef642f262b4456f2a3c39626781ba359c611650`; no es CI exact-SHA.
- DeepSeek: `NO DELTA — NO REOPEN` para B2/B3 sobre el material suministrado.

**Gates sin cambio:** P01-G OPEN / CANDIDATE UNVERIFIED; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; **NCS M0 INCOMPLETE**.

El nuevo handoff se crea como checkpoint documental. No autoriza cambios de código, tests, workflows, dispositivo, R1/Termux, stores ni efectos protegidos.


## DELTA — P01-G STATIC REVIEW: INDIRECT/DYNAMIC LOADER COVERAGE GAP (2026-12-19)

**Informe preservado:** `NEXO_NCS/RESEARCH/P01G_DYNAMIC_LOADER_COVERAGE_REVIEW_2026-12-19.md`.

- Revisión estática del guard candidato: `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`, blob `9deb79f49ba9cb6950c7a544406342b530cb9fd3`, código/tests SHA `50005dff076a56edb4a92fdf3233b2ba8341d954`.
- Finding: `hasComputedLoader` solo reconoce `createRequire(`, `import(` y `require(` directos; `specifiers` tampoco modela cargadores ocultos dentro de cadenas ni aliasados. Formas como `module["require"](...)`, `const loader = require; loader(...)`, `eval("import(...)")` y `new Function("return import(...)")()` no quedan representadas por el análisis estático actual.
- Clasificación: brecha de cobertura estática confirmada por inspección del flujo del scanner; HIGH / bloquea aceptación si el contrato P01-G exige excluir toda carga dinámica no representada. No demuestra que esos patrones existan en el árbol de producto ni que haya ocurrido un bypass real.
- La cobertura de loaders dinámicos ya está marcada UNKNOWN en P09; este finding no debe contarse como un nuevo incidente P09. Se necesita adjudicar expresamente si estas formas están dentro del contrato P01-G.
- Corrección propuesta, no implementada: política fail-closed para cargadores computados/aliasados/dinámicos; fixtures negativos para los casos indicados; no prometer cobertura de alias arbitrarios mediante scanner léxico sin análisis de bindings/AST.
- Alcance de esta sesión: lectura remota y razonamiento estático únicamente. No se ejecutaron Node, guard, `npm test` ni CI. No se modificó código/tests/workflows ni ramas protegidas.

**Disposición:** P01-G OPEN; candidato UNVERIFIED. El finding debe resolverse o excluirse explícitamente mediante adjudicación de alcance antes de aceptar el guard. Se requiere revisión independiente del diff exacto y validación ejecutable en Codespace/CI después de cualquier cambio.

**Gates sin promoción:** P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; **NCS M0 INCOMPLETE**.


## DELTA — P01-G FAIL-CLOSED INDIRECT LOADER CANDIDATE IMPLEMENTED (2026-12-19)

Owner authorization received for a bounded fail-closed policy covering indirect/dynamic loader forms. Implementation published only in the isolated candidate branch.

- Branch: ncs-m0-p01g-regex-context-fix-candidate-2026-12-12
- Code commit: 1115722a64763d839bab1e8477fae4a639d715ef
- Guard path: tests/nexo/p01g-continuity-no-bypass-guard.test.mjs
- Current guard blob: 34b4705e52f020ab88898d1d3d91e29cc98ab07d
- Added rejection for aliasable bare references to require/createRequire/eval/Function, computed module/globalThis/process.mainModule access, optional-chain computed access, and module/globalThis/process object aliases. Direct literal require/import calls remain represented as graph edges. Added targeted fixtures and a positive literal module.require edge fixture.
- GitHub read-back is required and was subsequently checked; no runtime execution is implied by publication.
- No node --check, guard execution, npm test, base-vs-candidate regression, or CI has run against this candidate. Status is CODE-PUBLISHED / NOT TEST-VERIFIED.
- Residual limit: lexical scanning does not prove absence of every arbitrary alias, reflective path, VM API, or code-generation wrapper. Do not claim complete dynamic-loader coverage. Any unresolved mechanism remains UNKNOWN/fail-closed; if broader coverage is required, evaluate AST/binding-aware analysis separately.
- Claude review requested as the next independent gate on exact diff base 50005dff076a56edb4a92fdf3233b2ba8341d954 → 1115722a64763d839bab1e8477fae4a639d715ef, guard blob 34b4705e52f020ab88898d1d3d91e29cc98ab07d. No review received yet.

**Disposition:** P01-G OPEN; candidate NOT TEST-VERIFIED. Next action: independent exact-diff review, followed by isolated node --check, focused guard, npm test, base-vs-candidate regression and authorized exact-SHA CI. Do not alter workflow triggers, main, PRs or protected environments.


---

## DELTA — P01-G ADJUDICACIÓN FINAL CLAUDE / V3 CANDIDATA, NO APLICADA (2026-12-19)

Informe completo preservado:
`NEXO_NCS/RESEARCH/P01G_CLAUDE_FINAL_REVIEW_ADJUDICATION_2026-12-19.md`.

Claude emitió **APPROVE WITH CONDITIONS** únicamente para que el parche v3 pase a una fase posterior de revisión humana. No autoriza su incorporación. El informe completo conserva evidencia, SHA/blob, resultados focalizados, clasificación de bloqueos, riesgos residuales y diff adicional reportado.

### Reconciliación de base
- Commit de implementación revisado: `1115722a64763d839bab1e8477fae4a639d715ef`.
- Blob del guard en ese commit: `34b4705e52f020ab88898d1d3d91e29cc98ab07d`.
- Blob del guard en base original `50005dff076a56edb4a92fdf3233b2ba8341d954`: `9deb79f49ba9cb6950c7a544406342b530cb9fd3`.
- Exportación `git archive 1115722` reportada con blob `34b4705...`; SHA-256 `a05854d4ee5406f9b7c98b45f38d92d19e0c12b6f8cccc5d40dc3edfe6d9cf7b`.
- La diferencia `9deb79f` / `34b4705` corresponde a dos commits distintos, no a una base equivocada según la verificación reportada.

### Hallazgos técnicos
- El falso positivo de `...process.env` se corrige con el ajuste de `isProperty()`; `f(...process)` continúa rechazado.
- La entrega original tenía una evasión real: `global["process"]["mainModule"]["require"]("./private.cjs")` cargó un módulo en Node mientras el scanner final devolvía `hasComputedLoader=false` y `specifiers=[]`.
- v3 propone tres cambios adicionales: incluir `global` como raíz, tratar claves computadas de raíz sensibles y alinear `global` con `globalThis` para evaluadores globales. Claude reporta que v3 detecta/rechaza la evasión.
- El backslash de `src/main.js` línea 371 está en código ejecutable inválido y existía ya en la base; la regla del lexer se mantiene. Reparar `src/main.js` es un asunto separado y BLOCKED por alcance/decisión del dueño.
- `process.mainModule.require("./x")` produce la arista literal `["./x"]`; formas no literales probadas son rechazadas.
- Falso positivo `obj.require("./missing")`: UNRESOLVED, fail-closed.
- Residuales R1–R4: UNRESOLVED.
- `window/self/this`, mecanismos de constructor/reflexión/VM y `child_process`: BLOCKED / fuera del alcance actual.

### Evidencia de ejecución — alcance estricto
- Test individual del guard sobre copia limpia v3: `TEST_EXIT=0`, PASS reportado.
- 34 sondeos: 33 coinciden; cambio intencional `global.eval`.
- Barrido de 50 archivos: 0 marcados.
- Evasión global demostrada en Node y detectada por v3, según informe.
- `npm test` completo: NO EJECUTADO.
- CI exact-SHA: NO VERIFICADA.
- Artefacto v3 temporal reportado: SHA-256 `af1bca7341e3d0fafdd6bf156627cb6b245562e931ffe11d436116e60d1b2bcf`; blob Git `86c7ad3078da32b11191db804997a51760c8e6ab`. No afirmar que ese blob está publicado en esta rama.

### Estado y decisión
- Commit `1115722`: REJECT como propuesta de implementación original.
- v3: CANDIDATE / APPROVE WITH CONDITIONS; NO APLICADA.
- P01-G: OPEN.
- NCS M0: INCOMPLETE.
- Autorización de código: NO CONCEDIDA.
- Esta actualización es documental y no cambia runtime, tests, workflows, branches protegidas, CI, R1/Termux, dispositivo ni stores.

**Siguiente frontera:** antes de autorizar cualquier aplicación, resolver/documentar R1–R4 y el falso positivo de `specifiers()`, ejecutar `npm test` completo en limpio y obtener CI exact-SHA por ruta ya autorizada. La corrección de `src/main.js` requiere decisión independiente. No crear aún rama de corrección ni commit de código.


## DELTA — ADJUDICACIÓN ESTÁTICA B2 / CLAUDE (2026-12-28)

Se actualizó el expediente existente `NEXO_NCS/BUILD/NCS_M0_CLAUDE_ADVERSARIAL_CLOSURE_AUDIT_2026-12-28.md` con §9, contraste de fuente para B2-N1/R2/N3/N5 y adjudicación de la objeción sobre el probe predelete-swap.

- Commit documental: `5e6efd617962fb82993e424e4a736878360ee00f`.
- Nuevo blob del informe: `55ed9c651f21d8c8725cafcab422f2b7fa7e7242`.
- Fuente inspeccionada: continuity-store blob `440870f546b2ce8e4c497b348945ca3b71253872`; resource-limits blob `98355d5dc8298695233495d4bab2264b3eeba7b3`.
- Probe predelete-swap blob `3352e08e5d7f2e70a2988f6cc33dacbd24b1d325`; probe successor-race blob `264e695ad7dda5ed4a47ebac9c15fc26e062040d`.

La objeción de Claude sobre métodos faltantes en el descriptor queda refutada para estos blobs: el lector usa `open/read/close`, que el wrapper implementa. El probe coloca correctamente la sustitución entre lectura de owner A y el primer rm; sin embargo, fabrica el sucesor y ejercita `initialize()`, no `commitIfCurrent()`. Su resultado esperado se deriva estáticamente; NO fue ejecutado en esta sesión.

Se registran B2-N1 como condicional con falta de fencing en publicación, B2-N3 como plausible/condicional y B2-N5 como condicional. No se promovió ningún gate. No se ejecutaron pruebas ni CI y no se modificó código/runtime.

**Gates:** B2/O4 UNKNOWN/BLOCKING; P07-C UNKNOWN/BLOCKING; B3 sin demostración suficiente; M0 INCOMPLETE; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP.


## DELTA — CONTINUACIÓN CLAUDE: ENVELOPE / JOURNAL / AUTORIDAD DE COMMIT (2026-12-28)

Se archivó el avance adicional de la auditoría adversarial Claude en el expediente existente:
`NEXO_NCS/BUILD/NCS_M0_CLAUDE_ADVERSARIAL_CLOSURE_AUDIT_2026-12-28.md`, §10.

**Checkpoint documental:** se conserva la matriz provisional A–E de la segunda respuesta Claude, separada de la revisión estática independiente de los blobs fuente. Claude se detuvo por límite de uso y no recibió los cinco archivos completos en su propia conversación; no atribuirle como auditoría de código la adjudicación independiente de §10.4.

**Fuentes recuperadas en esta rama:**
- `continuity-store-internal.mjs` blob `440870f546b2ce8e4c497b348945ca3b71253872`
- `continuity-snapshot.mjs` blob `56cbd1753f1fa3fb67c3592e5a5664b58d96c4c3`
- `continuity-contract.mjs` blob `6ea25fa828ca7ceb9c82984e2a7e768888b2cd8a`
- `runtime.js` blob `30095725e6676fb3dddfd510fbf1915c22694c50`
- `owner-backed-runtime.mjs` blob `a7a014489209273ce78d0103afa785728d4c467c`

**Conclusiones delimitadas:** el store limita revision a coordinación cooperativa y el contrato/schema no autentica contenido; `commitIfCurrent` no usa una huella autenticada. La ruta owner-backed revisada bloquea acciones distintas de `chronicle_append` y aplica reconciliación/bloqueos a entradas Chronicle existentes. No está demostrado que la falsificación o eliminación del journal permita ejecutar un efecto protegido. Faltan el adaptador de efectos vigente, su persistencia terminal y pruebas de extremo a extremo.

**Siguiente acción:** localizar y verificar el adaptador y sus tests por blob en el mismo snapshot; después adjuntar los archivos completos a Claude para revisión independiente. No repetir los cinco archivos si sus blobs no cambian.

No se ejecutaron tests, CI ni experimentos R1; no se modificaron runtime/tests/workflows/stores/dispositivo; no se seleccionó mecanismo ni se promovió gate.

**Estado preservado:** M0 INCOMPLETE; B2/O4 UNKNOWN/BLOCKING; P07-C UNKNOWN/BLOCKING; B3 sin demostración suficiente; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP.


## DELTA — B-DOC-4: PROCEDENCIA HISTÓRICA D-RB / DISC-07A (2026-12-31)

Por autorización expresa del propietario se incorpora el registro complementario `NEXO_NCS/DECISIONS/NCS_M0_B_DOC_4_OWNER_PROVENANCE_2026-12-31.md` sobre base `2c8c20ab41f329be0de33500cd2b4bb3f1c73420`. Las nueve respuestas originales D-RB reportadas por Dot concuerdan en opciones con el registro Snow; DISC-07A del 8-Nov CST (9-Nov UTC) queda diferenciado de la ratificación del 27-Nov. No se localizó mensaje independiente exactamente a las 15:33 CST. Los enlaces conversacionales fueron aportados por Dot vía propietario; autenticación independiente por GPT no efectuada.

B-DOC-4: incorporación canónica y cotejo documental realizados; límite de procedencia independiente conservado. B-DOC-3 PARTIAL; B-DOC-5 cierre documental previo sin reapertura. No repetir investigaciones, cotejos ni ratificaciones existentes. No se modifica contrato, decisión, gate, estado técnico, producto ni autorización. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP.

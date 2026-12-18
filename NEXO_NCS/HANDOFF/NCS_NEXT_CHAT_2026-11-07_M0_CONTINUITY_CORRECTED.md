# NCS — HANDOFF CANÓNICO DE CONTINUIDAD CORREGIDO
**Fecha:** 2026-11-07  
**Rama documental:** ncs-continuity-handoff-correction-2026-11-07  
**Base documental:** ncs-strategic-vision-preservation-2026-11-05  
**Repositorio:** snowdenxrp/aldea-ia  
**Alcance de este handoff:** corregir navegación y continuidad documental; no modifica runtime ni gates.

## 1. Entrada obligatoria y rutas físicas verificadas

Cuando el propietario escriba exactamente NCS, continuar en este orden:

1. [NEXO_NCS/STATUS.md](../STATUS.md) — estado y deltas más recientes.
2. [NEXO_NCS/MASTER/README.md](../MASTER/README.md) y [directiva estratégica](../MASTER/NEXO_STRATEGIC_VISION_AND_AUTONOMY_DIRECTIVE.md) — identidad y visión rectora.
3. [NEXO_NCS/CORE/README.md](../CORE/README.md) — contratos conceptuales del núcleo protegido.
4. [Protocolo permanente de continuidad y no repetición](../OPERATIONS/NON_REPETITION_PROTOCOL.md) — obligatorio antes de investigar, auditar, editar o proponer trabajo.
5. Leer este handoff y luego solo los documentos BUILD referenciados en la sección 4 para la dependencia concreta activa. No asumir que el handoff contiene por sí solo el último estado: STATUS y los SHAs/refs de evidencia gobiernan.
6. Continuar desde la sección 6 de este handoff. Consultar otros artefactos únicamente si resuelven una dependencia concreta y no están ya cubiertos.

## 2. Correcciones de continuidad aplicadas

- El handoff histórico solicitado como NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-10-31_D1_CONTINUITY_OPEN_BOOTSTRAP.md no fue recuperable en la rama estratégica consultada; no debe presentarse como archivo vigente ni como verificado en esa rama.
- El anterior puntero MASTER/CORE.md era incorrecto. La ruta física verificada es NEXO_NCS/CORE/README.md.
- El README de NCS usaba la ruta abreviada e incorrecta NCS/STATUS; la ruta canónica es NEXO_NCS/STATUS.md.
- Este documento sustituye la instrucción de retomar desde el handoff del 31-10. No borra ni reescribe el registro histórico de STATUS.
- La repetición de este mismo diagnóstico en conversaciones distintas queda registrada como NCS-CONT-001. Aplicar el protocolo de no repetición; no volver a investigar estas rutas salvo evidencia nueva que cumpla su regla de reapertura.
- Estas correcciones están propuestas en PR #111. Mientras siga OPEN/DRAFT/NOT MERGED, no afirmar que están integradas en la rama base.

## 3. Snapshot de producto y PR

**Snapshot de código usado por las reconciliaciones técnicas del 07-11:**
- Rama: ncs-lumina-decoupling-2026-10-29.
- HEAD: d8b5ca8720908d926acc18130614cce132a43b5d.

**PR #110:**
- Estado: OPEN / DRAFT / NOT MERGED.
- Base: ncs-clean-architecture @ 4d6432cd74af7c24c15b5a3c4bd1dbb79f181bc8.
- Head: ncs-lumina-decoupling-2026-10-29 @ d8b5ca8720908d926acc18130614cce132a43b5d.
- Snapshot del PR: 200 commits asociados, 77 archivos, 7,599 adiciones y 1,710 eliminaciones.
- Run CI referido por el PR: [40972888688](https://github.com/snowdenxrp/aldea-ia/actions/runs/40972888688). GitHub devolvió el job focused-regression con conclusión success; el paso Run repository test suite también figura success. La respuesta del job no expuso el SHA probado; no afirmar asociación exacta al HEAD actual sin evidencia adicional.
- El CI de software no demuestra validación POCO/Termux, resistencia a escritores no cooperativos, ausencia de TOCTOU ni autorización de publicación/efectos.

## 4. Evidencia vigente ya disponible — NO REPETIR

1. **P09 caller coverage:** [reconciliación 2026-11-07](../BUILD/NCS_M0_P09_CALLER_COVERAGE_RECONCILIATION_2026-11-07.md), blob `a9bcd78d8ddf6f27ebfec427aed0750b57bed714`, snapshot de código `d8b5ca8720908d926acc18130614cce132a43b5d`. El **universo declarado** fue ratificado el 09-11: repositorio/package, entrypoints, procesos hijos, workflows y launchers declarados. Loaders dinámicos y consumidores externos no identificados siguen UNKNOWN; no hay claim universal. Reutilizar la reconciliación técnica: guard literal, cinco queries path-based y Chronicle pre-read sin admisión común. P09 sigue OPEN/UNKNOWN en cobertura efectiva. No repetir el censo ni el barrido histórico de 188 archivos.
2. **P08 root→stores/Chronicle:** [reconciliación 2026-11-07](../BUILD/NCS_M0_P08_ROOT_TO_STORE_MAPPING_AND_CHRONICLE_INIT_RECONCILIATION_2026-11-07.md), blob `1ced1d0d9c435db9d224a5d347e16ea0d89af237`, snapshot `d8b5ca8`. El propietario ratificó el 09-11 una root canónica que deriva `<root>/.nexo-continuity.json` y `<root>/.nexo-chronicle.json`; sin paths independientes ni fallback ambiental en operación normal; Chronicle init separado y con admisión/autorización propias; append no inicializa Chronicle. La reconciliación 07-11 conserva valor como evidencia del gap del snapshot, no como estado vigente de la decisión. P08 DECIDED / IMPLEMENTATION PENDING.
3. **P03/P04 integración de admisión:** [diseño técnico](../BUILD/NCS_M0_D2_P03_P04_TECHNICAL_CLOSURE_DESIGN_2026-11-03.md), blob vigente `d9a55256bb9c3557a61ef14afe551f5934872ea3`. Ya mapea las cinco queries, request→draft, Chronicle directo/hijo/padre y superficies de compatibilidad. D1–D6 ratificadas; el diseño no está implementado ni probado. No volver a dibujar estos seams: resolver solo dependencias y gaps nuevos.
4. **P05-C y O1–O9:** política ratificada en blob `97e24c03d2c63dbab025a8a9912d788a63d9c125`; [obligaciones crash/persistencia/admisión](../BUILD/NCS_M0_D2_P05_P07_CRASH_PERSISTENCE_AND_ADMISSION_PROOF_OBLIGATIONS_2026-11-07.md), blob `7af04a84748bb1174ca5c361d8d0ed24b8d97a43`. C exige UNKNOWN/BLOCKED sin recuperación automática; P05 sigue OPEN porque falta enforcement durable/interproceso, resolución y evidencia. O1–O9 son criterios, no resultados.
5. **P07 V2.2 + V2.3:** V2.1 es histórico y no debe usarse como referencia normativa más reciente. V2.2 es la base de la propuesta; V2.3 es un delta posterior que debe aplicarse sobre V2.2, sin sustituirlo en Git. Refs exactos:
   - [V2.2 normativa](https://github.com/snowdenxrp/aldea-ia/blob/ncs-p07-v2-3-documentary-corrections-2026-11-03/NEXO_NCS/BUILD/NCS_M0_D2_P07_V2_2_NORMATIVE_CORRECTION_2026-11-03.md), blob `7ce10f7e02516da4438358c3d637a275001c6019`.
   - [V2.2 escenarios](https://github.com/snowdenxrp/aldea-ia/blob/ncs-p07-v2-3-documentary-corrections-2026-11-03/NEXO_NCS/BUILD/NCS_M0_D2_P07_V2_2_SCENARIO_MATRIX_AND_TEST_ORACLES_2026-11-03.md), blob `26404e70d39b3fd29ecfe56e0965917d973bac68`.
   - [V2.2 trazabilidad](https://github.com/snowdenxrp/aldea-ia/blob/ncs-p07-v2-3-documentary-corrections-2026-11-03/NEXO_NCS/BUILD/NCS_M0_D2_P07_V2_2_TRACEABILITY_PLATFORM_AND_EVIDENCE_PROTOCOL_2026-11-03.md), blob `22e8d63f725f3e304bc4ff392f6459afa941f695`.
   - [V2.3 normativa](https://github.com/snowdenxrp/aldea-ia/blob/ncs-p07-v2-3-documentary-corrections-2026-11-03/NEXO_NCS/BUILD/NCS_M0_D2_P07_V2_3_NORMATIVE_DELTA_2026-11-03.md), blob `0289f4e5f8e6412d593515a61078e27ff8e489bb`.
   - [V2.3 oráculos](https://github.com/snowdenxrp/aldea-ia/blob/ncs-p07-v2-3-documentary-corrections-2026-11-03/NEXO_NCS/BUILD/NCS_M0_D2_P07_V2_3_SCENARIO_ORACLE_DELTA_2026-11-03.md), blob `b6c4cdcfce1b21d8a6bba23d8df056b763cf002b`.
   - [V2.3 trazabilidad](https://github.com/snowdenxrp/aldea-ia/blob/ncs-p07-v2-3-documentary-corrections-2026-11-03/NEXO_NCS/BUILD/NCS_M0_D2_P07_V2_3_TRACEABILITY_DELTA_2026-11-03.md), blob `7a08e13dbda465eec29afd27ddfeb483c71e7232`.
   V2.3 distingue detección de prevención/serialización, exige clase de actor B, separa R-OBJ/R-NAME y los campos `harness_verdict`, `result_class`, `product_state`. Detección o retención por sí solas no son PASS_GATE. V2.3 sigue NO RATIFICADA, no selecciona mecanismo y no autoriza pruebas.
6. **Código vigente lock/release:** [reconciliación estática](../BUILD/NCS_M0_D2_CURRENT_SOURCE_LOCK_RELEASE_AND_P05C_RECONCILIATION_2026-11-07.md), blob `e6546c03d84d34dba976442c524c60e1c0f47d19`, snapshot `d8b5ca8720908d926acc18130614cce132a43b5d`. Continuity y Chronicle validan token y luego limpian `rm(lockPath, recursive)` por nombre; O4 no está satisfecho. `lockReleaseFailures` de Continuity es process-local; O1/O5 no están demostradas. No repetir esta lectura estática sin cambio de SHA o seam nuevo.
7. **E2/E3:** PARTIAL / NOT CLOSED. Reutilizar evidencia puntual existente; no repetir el inventario genérico ni el barrido de 188 archivos.

No rehacer Qwen/D4/D5, desacoplamiento Lúmina, inventario Termux histórico, reconciliaciones P08/P09, mapeo P03/P04 ni lectura estática de locks para el mismo snapshot. Solo abrir UNKNOWN concretos o evidencia posterior.

### 4.1 Trabajo conocido — NCS-CONT-001

- Problema repetido: rutas físicas erróneas MASTER/CORE.md, CORE.md y NCS/STATUS.
- Recurrencia identificada: 29-10, 31-10, 01-11 y 07-11-2026.
- Estado: corrección documental propuesta en PR #111; todavía no integrada.
- No repetir: auditoría de existencia de esas rutas ni creación de otro handoff para el mismo error.
- Reapertura: solo ante cambio verificable de estructura/rama o una referencia nueva incorrecta.
- Fuente operativa: [NON_REPETITION_PROTOCOL.md](../OPERATIONS/NON_REPETITION_PROTOCOL.md).

### 4.2 Trabajo conocido — NCS-CONT-002

- Problema: el handoff inicial de PR #111 apuntaba P07 V2.1 y no reflejaba las deltas posteriores ya registradas en STATUS: V2.2/V2.3, O1–O9 y la reconciliación estática de locks.
- Estado: corregido en esta revisión del mismo handoff; no crear otro documento para la misma corrección.
- No repetir: reabrir P07 V2.1 como punto de partida ni reconstruir los seams P03/P04 o el análisis lock/release del snapshot `d8b5ca8`.
- Reapertura: solo si STATUS cambia a un ref/blob posterior, o aparece un cambio concreto de código/contrato que contradiga esos documentos.
- Fuente de precedencia: STATUS, V2.2 + delta V2.3, obligaciones O1–O9 y reconciliación de locks citadas arriba.

### 4.3 Ratificaciones P08/P09 del propietario (2026-11-09)

El contenido exacto quedó registrado en [STATUS.md](../STATUS.md), blob `5ec8f7a656978b034561a4fc8faa570441073fff`, bajo «RATIFICACIONES P08/P09 DEL PROPIETARIO». No volver a pedir estas decisiones:
- P08: root canónica y mapping Continuity/Chronicle, con init separado de append.
- P09: universo acotado declarado; loaders dinámicos y consumidores externos no identificados permanecen UNKNOWN.
- P01-B=C ya está en `BUILD/NCS_M0_D0_D1_D2_D3_DECISION_REGISTER_2026-10-24.md`, blob `53691bce19edc20c6a3acb6dd99aca4d6d58e33a`, §10.6; no seleccionar launcher por inferencia.

**T-01/B-DOC-1 permanece PARTIAL** únicamente por DISC-08A/B no localizados. La ausencia de localización no demuestra inexistencia. P08/P09 siguen pendientes de implementación/cobertura técnica; no elevar G-4/G-5 a PASS.

## 5. Estado de gates — reconciliado con ratificaciones 09-11

- P-03/P-04: D1–D6 RATIFICADAS; enforcement pre-read pendiente.
- P-05-C: RATIFICADA; P-05 OPEN.
- P-07-C: UNKNOWN / BLOCKING; mecanismo seleccionado NINGUNO.
- P-08: DECIDED / IMPLEMENTATION PENDING (mapping ratificado 09-11; resolver e init/append aún no implementados).
- P-09: SCOPE DECIDED (universo acotado 09-11) / COVERAGE OPEN-UNKNOWN.
- E2/E3: PARTIAL / NOT CLOSED.
- authorization: NOT_EVALUATED.
- Raíz constitucional: PENDING / UNKNOWN.
- ROOT_READY: no establecido.
- Commissioning y efectos protegidos: STOP.
- **NCS M0: INCOMPLETO.**

No convertir análisis documental, guard estático ni CI de software en PASS de un gate diferente.

## 6. Orden de trabajo sin duplicación

### 6.1 Decisión del propietario ya resuelta — P07-C

El propietario autorizó el 2026-11-07 el criterio conservador: cualquier desplazamiento temporal del nombre protegido o modificación de `nlink` cuenta como afectación, aunque el estado original se restaure después. No reabrir esta decisión sin una nueva instrucción explícita del propietario.

### 6.1.1 Decisión del propietario ratificada — política de cleanup atribuible (2026-11-07)

El propietario ratificó:
- Solo se permite cleanup de objetos cuya atribución a la operación esté demostrada y cuya identidad y nombre estén protegidos por el protocolo.
- Ante cualquier incertidumbre, conservar el residuo y mantener `UNKNOWN/BLOCKED`.
- Nombre, token, PID o antigüedad, por sí solos, no justifican cleanup.
- Si no hay evidencia suficiente para atribuir el objeto, no se permite readmisión.

Alcance: política normativa para P05/P07. No demuestra cumplimiento del mecanismo actual, no satisface O4/O5, no cierra P05 ni P07-C, no selecciona mecanismo y no autoriza implementación, harness, tests, CI, POCO/Termux, cleanup real, readmisión, commissioning ni efectos protegidos.

Esto resuelve solo la interpretación reservada en P07 V2.2 §8. No ratifica V2.3, no selecciona mecanismo y no cambia P07-C UNKNOWN / BLOCKING, P05 OPEN, P09 UNKNOWN ni `authorization: NOT_EVALUATED`. Tampoco autoriza implementación, harness, tests, CI, POCO/Termux ni cleanup.

### 6.1.2 Reconciliación C3 / P07-21 hardlinks (2026-11-25)

La pregunta sobre eliminar un hardlink propio al inode protegido ya está resuelta por la decisión del propietario del 2026-11-07: cualquier modificación de `nlink` del objeto protegido es afectación, aunque sea reversible. Eliminar ese hardlink propio también es afectación; la propiedad del nombre no crea una excepción.

Distinguir el rol del inode antes de aplicar P07-21 Caso A:
- inode protegido: no aceptar el decremento de `nlink` como cleanup seguro;
- temporal propio no protegido: el caso puede caracterizar cleanup atribuido si el contrato específico lo permite;
- rol ambiguo: UNKNOWN/BLOCKED.

Reconciliación canónica: [NCS_M0_D2_P07_C3_HARDLINK_NLINK_RECONCILIATION_2026-11-25.md](../BUILD/NCS_M0_D2_P07_C3_HARDLINK_NLINK_RECONCILIATION_2026-11-25.md), commit `87decf9ec993b24f88ab2fb38bdeb117f458df3a`. No reabrir C3 ni pedir otra ratificación. Esta precisión no cierra P07-C ni P05.

1. **No repetir las bases ya cerradas documentalmente:** P09, P08, seams P03/P04 y lock/release del snapshot `d8b5ca8` ya tienen reconciliaciones. Reabrir solo UNKNOWN o evidencia nueva con SHA/ruta concreta.
2. **P07-C — siguiente problema técnico:** evaluar una arquitectura candidata que satisfaga O4/O5 y los oráculos bloqueantes V2.2+V2.3 (P07-05/06/07/16/18b/19/21). Debe demostrar prevención o serialización dentro del modelo aprobado; DETECTION_ONLY y RETENTION_VERIFIED no cierran el gate. No seleccionar primitivas ni inventar marker, lock hermano, tombstone, epoch, daemon o journal.
3. **P05 — cuarentena durable:** cualquier candidato debe responder O1–O9, preservando P05-C ratificada. Exclusión viva por lock efímero no equivale a BLOCKED durable tras crash. Si no existe mecanismo demostrado, conservar STOP; no improvisar readmisión.
4. **P09 — únicamente el residuo:** cobertura técnica dentro del universo ratificado sigue OPEN/UNKNOWN; loaders dinámicos y consumidores externos no identificados permanecen UNKNOWN y fuera de cualquier claim universal. No repetir el guard ni el censo.
5. **P03/P04:** el mapa de integración ya existe en el diseño técnico. Implementación pre-read solo después de resolver dependencias P07/P05 y con autorización específica. Mantener el orden abstracto: canonical root → instance admission → per-store locks → store I/O → per-store release → instance release.
6. **P08:** mapping ya ratificado por el propietario el 09-11 y registrado en STATUS. Falta implementar/probar el resolver común y la separación efectiva init/append. No volver a solicitar la decisión.
7. **E2/E3 y aceptación:** completar evidencia de control de launchers/writers y después pruebas/CI/POCO solo con autorización específica, ligados a SHA, comando, entorno y run exactos.
8. Preparar acta de cierre M0 únicamente cuando todos los gates tengan evidencia admisible.

## 7. Límites de autorización

Este handoff y sus correcciones son documentales. No autorizan:
- cambios de runtime, tests, workflows o CI;
- comandos Termux/POCO ni harness;
- bootstrap, inicialización, publicación o modificación de Continuity/Chronicle;
- commissioning, readmisión, cleanup destructivo ni efectos protegidos;
- fusionar ramas o PR #110 o #111.

Ante evidencia ausente o contradictoria: UNKNOWN-STOP. No inferir PASS, autoridad ni autorización.

## 8. Palabra de continuidad

Escribir exactamente:

NCS

Continuar: NEXO_NCS/STATUS.md → MASTER → CORE → este HANDOFF → BUILD/tarea vigente.

**Misión única: cerrar NCS M0. No empezar M1 ni repetir trabajo ya documentado.**


---

## 9. DELTA VIGENTE — CONTINUIDAD M0 AL 2026-11-28 (PREVALECE SOBRE SECCIONES HISTÓRICAS)

Este handoff contiene decisiones históricas que fueron corregidas posteriormente. Para continuar, STATUS y los commits citados abajo prevalecen sobre cualquier frase anterior de este archivo.

### 9.1 Precedencia normativa y autoridad
- P07 V2.2 + delta V2.3 **SÍ están ratificados** por el propietario. Referencia: decisión blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`, rama de ratificación HEAD `c8bc045f1eabd584090f99e9c8092f80df433b60`. Cualquier frase histórica de este handoff que diga V2.3 NO RATIFICADA está supersedida.
- V2.1 constitucional autoriza trabajo M0 acotado según la declaración ratificada; no autoriza commissioning, efectos protegidos, cambios a PR #110, modificaciones de Termux/POCO ni ampliación a M1.
- Decisiones propietarias P07-A/O6/APP-OWNER/retención indefinida siguen vigentes; no pedir nueva ratificación ni reabrirlas.

### 9.2 Rama y preservación más recientes
- Rama activa: `ncs-m0-active-closure-2026-11-28`.
- Reconciliación R1/RAW-1/RAW-2: commit `e3af8bb6d0324d17247cfd36dadd6865543ec156`.
- Consistencia de trazabilidad y estados: commit `f3992b14a8ad356c5de7f4485ef9c6306a5d075d`.
- Actualización de siguiente dependencia B1/O8: commit `e31ee40c73b140d1543a94705a11ef751cbc3c2b`.
- STATUS con delta de consistencia: commit `12c6c68a388f4eef9503ca08ee0e54fe75b41216`.
- No modificar PR #110/#111 ni el checkout local Termux. Los documentos de diseño B2/B3, composición crash-cut y trazabilidad A1–A5/B1–B6 ya existen; no repetirlos.

### 9.3 R1 / RAW — conclusión vigente
- R1 ACCEPTED BY OWNER como autorización/control operacional delimitado, no aislamiento técnico ni exclusión universal de Android.
- RAW-1: capacidad condicional de escritura estática confirmada en snapshot `d8b5ca8`; runtime no observado; exclusión del perímetro O7 no demostrada.
- RAW-2: path capability confirmada; overwrite del Continuity existente NOT DEMONSTRATED.
- O7 UNKNOWN/OPEN; P09 OPEN/UNKNOWN; E2/E3 PARTIAL. No inferir PASS de UNSET, de ausencia de coincidencias puntuales ni de separación nominal Nexo/Lúmina.

### 9.4 Siguiente unidad exacta — completar fingerprint parcial B1/O8
No repetir la pregunta sobre qué claim R1 es defendible; ya está resuelta en §8 del documento de trazabilidad A1–A5/B1–B6.

**Ya existe fingerprint histórico parcial** de la publicación restringida del 2026-11-02: target `$HOME/.nexo-continuity.json`, root canónica `/data/data/com.termux/files/home`, Android 16/API36, UID/GID 10378, contexto SELinux observado, archivo regular/no symlink, UID coincidente, modo `0600`, tamaño 283 bytes y SHA-256 preservados. Fuente: `BUILD/NCS_M0_TERMUX_R1_OWNER_ACCEPTANCE_AND_E2_E3_EVIDENCE_2026-11-02.md`, blob `3ba45d5fd9e9e3912047f198fc2838e46849ed6f`.

**Faltan** `st_dev/st_ino`, mount ID/context, filesystem/opciones de montaje, kernel/runtime exactos vinculados al mismo target/ventana, continuidad R-OBJ/R-NAME y evidencia fsync(file)/fsync(directory)/power-loss. El preflight del 2026-11-27 pertenece a un checkout local histórico distinto y no completa esos campos.

No repetir publicación, lectura o modificación del objeto protegido. No modificar ni inspeccionar Termux/POCO desde esta revisión. Solo evidencia read-only adicional ya preservada o una futura captura expresamente autorizada y ligada a una ventana puede completar el fingerprint. Un scratch fixture o CI puede probar lógica local, pero no cierra O8 ni caracteriza el target Android/Termux. B1/O8 permanecen UNKNOWN; B5 GAP/UNKNOWN. No iniciar implementación B2/B3 ni seleccionar mecanismo sin target/contrato de durabilidad.

### 9.5 Gates actuales — sin promoción
- P05 OPEN; P07 OPEN; P07-C UNKNOWN/BLOCKING.
- P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL.
- B1 UNKNOWN; B2/O4 UNKNOWN/BLOCKING; B3/O1/O2/O5 GAP/UNKNOWN; B4 política ratificada/enforcement GAP; B5 GAP/UNKNOWN; B6 UNKNOWN/BLOCKING.
- E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP.
- **NCS M0 INCOMPLETO.**

### 9.6 Regla de ejecución y guardado
Cada hallazgo o decisión sustantiva debe quedar en GitHub antes de continuar, con commit remoto y contenido recuperado para verificarlo. No declarar guardado solo por una respuesta de escritura. No repetir auditorías documentadas, no tocar ramas/PR excluidos, y no promover ningún gate sin evidencia admisible ligada a target/SHA/run.


### 9.7 Hallazgo posterior — P01-G no-bypass de API (2026-11-28)

Documento: `BUILD/NCS_M0_P01_G_AUTHORIZATION_BOUNDARY_REVIEW_2026-11-28.md`, commit `8d428ef424ce12a26c0bdc6e393a0ccf405fe6e4`.

- El launcher CLI sí exige TTY y confirmación humana literal ligada al digest de root/path/destino/snapshot/ventana; RE-01/RE-02 IMPLEMENTED/EXERCISED en el alcance histórico.
- Pero `bootstrapNexoContinuityStore(options)` está exportada desde `continuity-service.mjs` sin ceremonia humana; el wrapper `scripts/nexo-continuity.mjs` la reexporta; `createNexoContinuityStore` expone `initializeExclusive`. Capacidad estática de bypass confirmada; no se observó que se usara en la publicación real.
- P01-G: regla ratificada + CLI ejercitado, pero enforcement completo de la frontera UNKNOWN/GAP. P09 OPEN/UNKNOWN; E2/E3 PARTIAL.
- Siguiente trabajo: comparar diseños de no-bypass y cobertura del universo P09. No modificar todavía el código, PR #110/#111, Termux/POCO ni el objeto Continuity real. No re-publicar ni iniciar STEP 7.


### 9.8 P01-G: superficie completa de bypass (2026-11-28)

La revisión ampliada está en `BUILD/NCS_M0_P01_G_AUTHORIZATION_BOUNDARY_REVIEW_2026-11-28.md`, commit `f69e0e3c21873c567b9abb32be09ca29e72ff3cd`.

Además de bootstrapNexoContinuityStore directo y createNexoContinuityStore().initializeExclusive(), openNexoContinuityOwner acepta allowEmptyInitialization:true y puede inicializar snapshot vacío; legacyMemory también inicia una ruta de proyección/migración. No hay evidencia de uso runtime de estas rutas, pero son superficies write-capable estáticamente presentes. P01-G no-bypass sigue GAP/UNKNOWN y P09 OPEN/UNKNOWN.

Se compararon cuatro cierres sin seleccionar ninguno. Un parámetro caller-supplied authorized/token/digest no es solución; la ceremonia humana debe estar impuesta en todas las rutas de primera creación o las rutas alternativas deben quedar fuera mediante una frontera y cobertura verificables. No reabrir el diseño sin antes cerrar el universo de callers y restricciones D0-C4.


### 9.9 Contraste con tests P01-G (solo lectura, 2026-11-28)

El expediente P01-G, actualizado en commit `fa30906f1c00b9014c3f12a2147503b575c346b5`, registra que:
- El test del launcher verifica rechazo sin TTY.
- En el mismo test, el servicio bootstrap directo crea un fixture temporal sin pasar por TTY/CLI.
- El test de contrato ejercita bootstrap y initializeExclusive directamente en fixtures.
- No se ejecutaron tests en esta revisión. Esto demuestra superficie API no interactiva en el contrato de tests, no uso sobre Continuity real.

Siguiente diseño: separar la interfaz/ceremonia de producción de las APIs internas usadas para tests, sin destruir los tests de store ni debilitar su intención; añadir en su momento una prueba distinta de no-bypass y revisión independiente. No modificar tests/código todavía; P01-G GAP/UNKNOWN, P09 OPEN/UNKNOWN.


### 9.10 Candidato preferido de diseño P01-G (2026-11-28)

Diseño documental: `BUILD/NCS_M0_P01_G_NO_BYPASS_DESIGN_CANDIDATE_2026-11-28.md`, commit `a280822d3a639b97cc426289b8ceff402cd95916`.

Recomendación: encapsular inicialización, dejar un único entrypoint de producción detrás de la ceremonia humana, retirar superficies write-capable de la API general, impedir auto-init/legacy migration en M0 y añadir guard de import graph P09. Mantener tests de store reales con helper interno de test separado y prueba específica no-bypass; revisión independiente de tests.

No usar boolean/token/digest caller-supplied. No declarar el módulo ESM internal como aislamiento absoluto; claim acotado a R1/P09. Es solo diseño preferido, NO selección propietaria ni implementación. Antes de código: reconciliar callers exactos P09 y confirmar rama hija separada sin tocar PR #110/#111.


### 9.11 P09 reconciliado con no-bypass P01-G (2026-11-28)

El expediente P09 existente fue actualizado incrementalmente en commit `d8c85455329c39202c82e08d1da7d893adb2ae46`. No repetir el grafo general de callers.

La delta cubre bootstrapNexoContinuityStore directo, reexport de compatibilidad, initialize/initializeExclusive, allowEmptyInitialization, legacyMemory y los tests que crean fixtures por API directa. El guard P09 actual no impone todavía que solo el launcher alcance primera creación.

Estado: P09 general OPEN/UNKNOWN; subgate bootstrap no-bypass GAP/UNKNOWN; P01-G enforcement incompleto. Próxima acción: cerrar diseño de encapsulación contra estos callers y preservar tests de store; no modificar runtime/tests hasta confirmar el diff separado y su revisión.


### 9.12 Precisión final de callers P01-G/P09 (2026-11-28)

Commits:
- P09 caller attribution: `64df5dd58bf5afd1d3b5af1516f10370384ad3b4`.
- P01-G review: `4917318efb21b607d06fb843a3d751d832e0b00d`.

Chronicle append bloquea initializeContinuity=true antes de store I/O; no contarlo como caller que ejerce auto-init. En los archivos de producto revisados, el caller productivo visible de bootstrap directo es el CLI; los otros usos directos observados son tests sobre fixtures. No hay evidencia de uso alterno en el objeto real. La brecha es de superficie exportada y consumidores externos/dinámicos aún UNKNOWN, no un caller productivo alterno observado. Mantener P01-G/P09 abiertos.


---

## DELTA VIGENTE — HANDOFF CANÓNICO SINCRONIZADO CON STATUS (2026-12-07)

Esta sección prevalece sobre las instrucciones históricas anteriores de este handoff. El handoff detallado de construcción se conserva en `NEXO_NCS/BUILD/NCS_M0_CONTINUITY_HANDOFF_2026-12-04.md`; no se crea un documento paralelo ni se sustituye este punto de entrada canónico.

### Snapshot y precedencia
- Rama aislada: `ncs-m0-p01g-template-interpolation-fix-2026-12-05`.
- HEAD verificado antes de esta sincronización: `5e356131e5566047dd2f240f5d41208f925ade61`; el compare remoto confirmó 0 ahead / 0 behind respecto de la rama.
- Esta actualización es documental. No modifica runtime, tests, workflows, configuración, `main`, PR #110, R1/Termux, stores ni efectos protegidos.
- Fuentes detalladas ya presentes en la rama: STATUS y `BUILD/NCS_M0_CONTINUITY_HANDOFF_2026-12-04.md` (blob previo `6c8bf69effe5cd41328963a03ed014f84633af61`). Reutilizar sus referencias y no repetir las auditorías.

### Decisiones que NO deben reabrirse
- **P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING:** root canónica única deriva `<root>/.nexo-continuity.json` y `<root>/.nexo-chronicle.json`; sin rutas independientes ni fallback ambiental en operación normal; Chronicle init separado y append nunca inicializa Chronicle. No hay path físico de producción ratificado ni implementación demostrada.
- **P09 SCOPE RATIFIED — COVERAGE OPEN/UNKNOWN:** universo declarado: repositorio/package, entrypoints, procesos hijos, workflows y launchers declarados. Loaders dinámicos y consumidores externos no identificados siguen UNKNOWN; no afirmar cobertura universal.
- **P07 V2.2 + V2.3 CONTRACT RATIFIED:** V2.2 es la base y V2.3 prevalece solo como delta en los puntos que corrige. La semántica P07-C non-AVAILABLE también está ratificada: solo estado durable, íntegro y explícitamente aprobado AVAILABLE permite admisión; ausencia, corrupción, ilegibilidad, sustitución o estado incompleto bloquean/UNKNOWN-STOP. No volver a pedir estas ratificaciones.
- P07-A, P05-O6, atribución APP-OWNER y retención indefinida de residuos están ratificadas en su alcance. Ninguna de estas decisiones selecciona una primitiva de implementación ni demuestra B2/B3.

### Brechas técnicas y evidencia reutilizable
- **B2/O4 UNKNOWN/BLOCKING:** falta demostrar APP-OWNER y que el objeto realmente alcanzado por la operación destructiva es el mismo objeto atribuido en el seam real, incluyendo R-OBJ/R-NAME y sustitución TOCTOU.
- **B3/O1/O2/O5 GAP/UNKNOWN:** falta demostrar estado non-AVAILABLE durable tras muerte del propietario, supervivencia a crash y lectura independiente; fail-closed ante ausencia, sustitución o ilegibilidad.
- No seleccionar por inferencia SQLite, flock/fcntl/OFD, dirfd/openat2, marker, journal, tombstone, epoch, daemon ni composición. No repetir la comparación de familias, matriz O1–O9, tests owner malformed/stale/contender/retry ni CI #4641 mientras los blobs sigan idénticos.
- **P05 OPEN:** política P05-C ratificada; enforcement durable/interproceso y evidencia siguen pendientes.
- **O7/RAW-1:** CI #4641 / run `47736651085` SUCCESS únicamente sobre SHA exacto `ac01c1f31ac663a8f35b4cffbd6bf0f4afeba056` y el alcance ejecutado. No cierra O7, P07-C, P05, P09 ni M0.
- **RAW-2:** P08 ratifica el mapping lógico root→Continuity/Chronicle, pero no selecciona ni autoriza el contrato de destino `NEXO_STATE_PATH`/world-state; esa decisión es independiente. El propietario autorizó preparar la política/propuesta mínima solo documental y sin alterar comportamiento. RAW-2 sigue UNKNOWN/OPEN; no modificar `NEXO_STATE_PATH`, `persistState()`, runtime/tests/workflow ni tocar R1/Termux/stores reales sin autorización específica aplicable.
- PR #111 permanece OPEN/DRAFT/NOT MERGED; el protocolo presente en esta rama aislada no está integrado en la rama canónica.

### Orden de continuidad
1. Mantener M0 como única misión; no M1, STEP 7, commissioning, efectos protegidos ni operaciones de dispositivo/stores reales.
2. No repetir evidencia ya preservada. Reabrir solo ante cambio verificable de blob/SHA, nueva superficie/caller, test/CI/experimento contradictorio o nueva decisión/autorización del propietario.
3. No implementar B2/B3 hasta que exista mecanismo elegido y autorización específica aplicable. No volver a pedir decisiones P08/P09/P07 V2.3 ni la semántica non-AVAILABLE.
4. Si no aparece evidencia nueva ni una acción segura habilitada, la siguiente acción ejecutable es NINGUNA; conservar UNKNOWN-STOP y M0 INCOMPLETE. No fabricar progreso documental.

### Gates vigentes
P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN (cobertura); O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.

No se ejecutaron tests ni CI por tratarse de una sincronización documental.

---

## 10. DELTA VIGENTE — DECISIÓN RAW-2 DEL PROPIETARIO (2026-12-07)

El propietario delegó expresamente la elección de la política técnica RAW-2. La decisión vigente, registrada primero en `NEXO_NCS/STATUS.md`, es:

- El launcher de producción no aceptará `NEXO_STATE_PATH` como selector ambiental. Usará el `world-state.json` predeterminado relativo al launcher.
- No se modifica el contrato de `persistState(statePath,...)` ni la normalización opción B ratificada. Las rutas explícitas siguen siendo una capacidad de la API interna para callers autorizados y pruebas programáticas aisladas.
- Las pruebas CLI deberán operar sobre una copia temporal del árbol con su propio `world-state.json`; no dependerán de `NEXO_STATE_PATH`.
- No se modifican workflow, permisos, concurrencia, publicación, stores reales ni R1/Termux.
- Esta decisión no demuestra separación física frente a symlinks, hardlinks, montajes, alias o TOCTOU; tampoco selecciona la root física de Nexo ni altera P08.

**Límite de autorización:** la delegación resuelve la decisión de política, pero la autorización RAW-2 previa era documental y excluía cambios de runtime/tests/workflow. Por tanto, no implementar aún el cambio del launcher ni reescribir fixtures. Se requiere autorización específica para ese cambio acotado, revisión independiente de tests y CI exact-SHA. Mientras tanto, el comportamiento actual sigue configurable y RAW-2/O7 permanecen OPEN.

M0 sigue siendo la misión única. No repetir inventarios ni auditorías ya preservados; continuar desde el delta más reciente de STATUS y mantener `authorization: NOT_EVALUATED`, protected effects STOP y UNKNOWN-STOP.


---

## 11. IMPLEMENTACIÓN RAW-2 AUTORIZADA — VERIFICACIÓN PENDIENTE (2026-12-07)

El propietario autorizó la implementación mínima. Se fijó `scripts/assistants.mjs` a `world-state.json` relativo al launcher (commit `c1addf6307411e914a6298153e82ff13a1a59ce7`, blob `37d9f902a197aa757807e4af4520527a69459395`). Se adaptó `tests/assistant-cli-decoupling.test.mjs` para que el fixture use el sandbox ya existente y se añadió una prueba que verifica que `NEXO_STATE_PATH` no puede redirigir la escritura a un archivo externo (commit `3475013e0d461f439748ed689825179f981fa97c`, blob `c257cd5633782a4f9781a7ebf96c336c42db5b36`).

No se modificaron `persistState()`, `scripts/simulate.mjs`, workflows, package scripts, locks/temporales, stores reales ni R1/Termux. La rama se comparó con su base previa: dos commits adelante, cero atrás. Ambos archivos fueron leídos de nuevo en el HEAD `3475013e0d461f439748ed689825179f981fa97c`.

**No declarar tests ejecutados ni CI-VERIFIED:** la consulta de workflows/status para el SHA `3475013e0d461f439748ed689825179f981fa97c` devolvió cero runs y cero checks. Siguiente acción no repetitiva: obtener una ejecución de test/CI sobre ese SHA exacto mediante el mecanismo de validación autorizado de la rama; corregir solo si aparece un fallo nuevo y concreto. No reabrir la política RAW-2 ni repetir inventarios ya archivados.

RAW-2 IMPLEMENTED / VERIFICATION PENDING; O7 UNKNOWN/OPEN; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE. El cambio no prueba separación física frente a symlinks, hardlinks, montajes, alias o TOCTOU.


---

## 12. RAW-2 — VALIDACIÓN DINÁMICA BLOQUEADA POR TRIGGERS CI (2026-12-07)

Revisión estática de `3475013e0d461f439748ed689825179f981fa97c`: el launcher fija el destino relativo a `scripts/assistants.mjs`; todos los accesos usan la constante; `NEXO_STATE_PATH` no se lee. `simulate.mjs` queda intacto. El test nuevo usa sandbox y centinela externo.

No hay ejecución dinámica: `ncs-lumina-decoupling-validation.yml` solo dispara push en `ncs-lumina-decoupling-2026-10-29` o PR hacia `ncs-clean-architecture` con filtro de paths. La rama M0 no coincide con el trigger de push y la comparación hacia el base de PR requerido muestra divergencia 587 adelante / 39 atrás, merge base `4d6432cd74af7c24c15b5a3c4bd1dbb79f181bc8`; no crear un PR masivo para disparar CI. GitHub devolvió cero runs/checks para el SHA de código y el entorno local no resuelve github.com. No alterar workflow ni crear PR de validación masivo sin autorización separada.

Siguiente paso: ejecutar el test exact-SHA desde un entorno de trabajo remoto ya autorizado, o solicitar autorización específica para un trigger CI mínimo y aislado. No repetir la inspección estática ni la política RAW-2.

RAW-2 IMPLEMENTED / STATIC REVIEWED / DYNAMIC VERIFICATION BLOCKED; O7 UNKNOWN/OPEN; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.


---

## 13. RAW-2 — CI-VERIFIED EN RUN #4642 (2026-12-12)

- Run: [GitHub Actions #4642](https://github.com/snowdenxrp/aldea-ia/actions/runs/48922910614); ID `48922910614`; workflow `Nexo — deterministic persistence tests`; evento `workflow_dispatch`; intento 1; conclusión `success`.
- Rama `ncs-m0-p01g-template-interpolation-fix-2026-12-05`; `head_sha` exacto `14419197c3529cef744705eac3c3dc2615bb3578`. Job `150466214406` SUCCESS.
- `npm test`: PASS. El subtest RAW-2 “assistants CLI ignores NEXO_STATE_PATH and persists only beside its launcher” pasó; `assistant-cli-decoupling` reportó 14/14 y `simulate-cli-decoupling` 3/3. Guard independiente P01-G PASS; regresión de limpieza temporal acotada PASS; integración real STEP 3C PASS.
- Esto valida dinámicamente RAW-2 en el alcance de los tests ejecutados sobre ese SHA. No prueba symlink/hardlink/mount/alias/TOCTOU ni cierra O7, P07-C, P05, P09 o M0.
- El registro de evidencia en STATUS y este handoff es documental; no se modificaron runtime/tests/workflow ni stores/dispositivo.

**Gates vigentes:** RAW-2 IMPLEMENTED / CI-VERIFIED (alcance acotado al run #4642 y SHA indicado); O7 UNKNOWN/OPEN; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; **NCS M0 INCOMPLETE**.

**Continuidad:** conservar el run #4642 como evidencia exact-SHA; no repetirlo mientras blobs relevantes permanezcan idénticos. Continuar desde STATUS vigente, respetar no repetición y no inferir cierre de gates no cubiertos.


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


## CONTINUITY CHECKPOINT — P01-G REGEX FIX CANDIDATE (2026-12-12)

Current isolated branch: `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`.
Current HEAD at checkpoint: `d8d96a7242ad7803fafc4eb07817dbe685be2678` (documentation checkpoint after code/test candidate commit `50005dff076a56edb4a92fdf3233b2ba8341d954`). Base: `75803abc002ec38ace73f584fad0d6b75e2257ab`.

The only code/test file changed is `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs` (blob `9deb79f49ba9cb6950c7a544406342b530cb9fd3`). Candidate changes recognize regex literals after control-header closing parentheses, treat `default` as a regex-start keyword, exclude dot/optional-chain properties from keyword classification, preserve method-name division cases, and fail closed on ambiguous slash after `}`. New regression fixtures cover control headers, computed imports, multiline template interpolation, export-default regex, division, nested headers, optional chaining, keyword-named methods, and ambiguous brace/slash.

**Verification remains pending:** no Node syntax check, focused guard, full `npm test`, or exact-SHA CI has been run on this candidate. The deterministic workflow push allowlist excludes this branch; do not edit workflow triggers just to force a run. Claude's scratchpad review is not approval of this actual diff; independent review remains pending. P01-G stays OPEN and candidate stays UNVERIFIED.

Next action: use the connected Codespace on this exact branch to run `node --check tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`, the focused guard, and `npm test`; prove the new regression cases fail against the base guard; then request Claude review of the exact diff. Obtain CI exact-SHA through an already authorized route, without touching `main`, protected branches, device/R1, or workflows. Keep M0-only and preserve all existing gates: P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; M0 INCOMPLETE.


### Actions exact-SHA clarification
Three automatic workflows completed SUCCESS on code/test SHA `50005dff076a56edb4a92fdf3233b2ba8341d954`: runs `48932003545` (STEP 5 outcome classification), `48932003306` (bounded mission admission/restart continuity), and `48932003212` (STEP 4 semantic validation). Their job steps do not include the P01-G guard or `npm test`; they are not validation evidence for this candidate. Do not state that no Actions ran, but keep P01-G focused guard, full suite, and deterministic workflow exact-SHA verification pending.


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

## CONTINUITY CHECKPOINT — RECONCILIACIÓN M0 Y AUDITORÍA DE RAMAS (2026-12-16)

**Repositorio:** `snowdenxrp/aldea-ia`  
**Rama de continuidad/candidata:** `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`  
**Naturaleza:** reconciliación documental y preservación de evidencia; no es cierre técnico ni integración de ramas.

### 1. Estado exacto de la candidata P01-G

- Base declarada de la candidata: `75803abc002ec38ace73f584fad0d6b75e2257ab`.
- SHA de código/tests que contiene la corrección candidata: `50005dff076a56edb4a92fdf3233b2ba8341d954`.
- Blob del guard P01-G: `9deb79f49ba9cb6950c7a544406342b530cb9fd3`.
- Blob actual de `src/nexo/core/chronicle-store.mjs` en esta rama: `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`.
- Blob actual de `tests/nexo/chronicle-store.test.mjs` en esta rama: `8e182932ae98ad40c3655f6be3bf5e0585bfac26`.
- Compare remoto base→candidata: 10 commits ahead / 0 behind; tres rutas modificadas: este handoff, `NEXO_NCS/STATUS.md` y el guard P01-G. Compare desde el SHA de código/tests `50005dff...`: seis commits documentales posteriores, 0 behind, solo STATUS y handoff. No se observó cambio de código/tests posterior a `50005dff...`.
- Los tres workflows SUCCESS sobre `50005dff...` son runs `48932003545`, `48932003306` y `48932003212`; sus pasos no ejecutaron el guard P01-G ni `npm test`. No son validación de esta corrección.
- Run #4642, ID `48922910614`, sí ejecutó `npm test`, el guard independiente P01-G y cleanup acotado, pero sobre SHA anterior `14419197c3529cef744705eac3c3dc2615bb3578`, con guard blob anterior `aca865e7fdc13f2375fb46cc1c9db775e7e22dca`. Es evidencia histórica/base, no CI de `9deb79...`.
- Por tanto: P01-G sigue **OPEN**; la corrección de regex/control-header es **CANDIDATE / UNVERIFIED**. No declarar PASS, CI-VERIFIED ni cierre. La revisión independiente de Claude sobre el diff exacto sigue pendiente; el scratchpad previo no es aprobación del blob actual.

### 2. Delta Chronicle recuperado de la rama B2 — preservar, no integrar a ciegas

Rama: `ncs-m0-b2-chronicle-lock-release-race-2026-11-29`.

- Código Chronicle en esa rama: blob `a239e50a1d9420337864d84f22c31391858cb820`.
- Test Chronicle en esa rama: blob `de93c0e84cba9da1eb7ba6cfa8c5342ce1460c84`.
- Informe de corrección: `NEXO_NCS/BUILD/NCS_M0_B2_CHRONICLE_LOCK_RELEASE_RACE_CORRECTION_2026-11-29.md`, blob `eba1870e9485d6b267cd4e699a36fcfc99426604`.
- Matriz de suficiencia B2/B3: `NEXO_NCS/BUILD/NCS_M0_B2_B3_COMPOSITION_SUFFICIENCY_MATRIX_2026-11-29.md`, blob `adecd73aa5dcc15984b0cee0812b6d9950a741aa`.
- El cambio espera/reintenta cuando falta `owner.json` pero `stat(lock)` confirma que el directorio sigue presente; el test introduce una ventana determinista de liberación, verifica que el contender observa el directorio sin owner y espera a que desaparezca antes de adquirir.
- Informe: implementación `79c86350f0b4ff72002b26841d89ecefb026b2c0`; test `86aff15c9097589488482739ba6c83564b34ef0e`; CI run `46324636724`, job `141540486384`, SUCCESS en SHA exacto `74452d987bda950c5e442d8014458571e6bc37c8`.
- Los blobs Chronicle de esta rama **no coinciden** con los de la candidata P01-G (`59d2fde...` y `8e1829...`), que no contienen este seam/test de release-gap. La comparación entre ramas muestra divergencia amplia; no hacer merge/cherry-pick de la rama completa. Reconciliar únicamente el diff de fuente y prueba, con su evidencia, antes de decidir cualquier integración.
- Este fix corrige una carrera acotada de liberación/adquisición; **no demuestra por sí solo B2 ni B3**. La matriz concluye que no hay composición suficiente ni mecanismo seleccionado que cierre esos requisitos. B2/B3 siguen abiertos/bloqueantes.

### 3. Directiva fundacional del 14-12-2026 preservada

- Commit fuente: `e91212f4705ceac9842ed0580af80da4542146c6`, rama `ncs-m0-p01g-template-interpolation-fix-2026-12-05`.
- La directiva ratifica autonomía e independencia de proveedores externos, operación fundamental offline, identidad/memoria/autoridad propias, ciberseguridad temprana, auditoría/detección/contención/recuperación y hacking ético solo en sistemas propios o entornos autorizados.
- El documento deja explícito que estos principios no amplían M0 ni equivalen a capacidades implementadas.
- Se preservó el contenido íntegro en esta rama mediante commit documental `f5253805d7c8e5502fd4278146c0264e0b1ae9df`; blob resultante `1da6463c8d80235483ced9cfeffa1105bb6a60c4`. El contenido ahora coincide con el documento de la rama fuente. No fusionar ramas por esta copia documental.

### 4. Estado M0 que debe conservarse

- P01-G: OPEN; candidato UNVERIFIED.
- P07-C: UNKNOWN / BLOCKING.
- B2: no demostrada la identidad del objeto borrado frente a sustitución TOCTOU; la corrección de carrera Chronicle no cierra este requisito.
- B3: no demostrada la existencia durable de BLOCKED tras muerte del owner y lectura independiente.
- P05-C: política ratificada; P05 continúa OPEN.
- P08: mapping lógico root→Continuity/Chronicle DECIDED/RATIFIED; resolver y path físico de producción pendientes.
- P09: alcance del universo declarado ratificado, pero cobertura efectiva OPEN/UNKNOWN; loaders dinámicos y consumidores externos no identificados siguen UNKNOWN.
- O6: política de reclasificación por incidente ratificada; falta evidencia operativa suficiente de su aplicación.
- RAW-2: IMPLEMENTED / CI-VERIFIED solo para el alcance del run #4642 y SHA `14419197...`; esto no cierra O7. O7 sigue UNKNOWN/OPEN. No confundir RAW-2 con RAW-1 ni con P08.
- O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL / NOT CLOSED.
- `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 **INCOMPLETE**.

### 5. No repetir y siguiente acción única

**No repetir:** la inspección estática del guard/blob `9deb79...`, el inventario de regex/control-header/fixtures, los tres runs automáticos de `50005dff...`, run #4642 en su SHA histórico, ni la reproducción del release-gap Chronicle mientras los blobs y evidencia citados permanezcan iguales.

**Siguiente acción:** en el Codespace conectado, confirmar primero que el worktree esté limpio y que la rama sea `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`; si `git status --short` muestra cambios, detenerse sin stash/reset/checkout. Después ejecutar sobre el HEAD actualizado `node --check tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`, el guard enfocado y `npm test`, conservar salidas íntegras, demostrar los fixtures nuevos contra el guard base, y solicitar revisión de Claude sobre el diff/SHA exactos. Obtener CI exact-SHA por una ruta ya autorizada; no modificar workflows para forzar el trigger.

**Límites de este checkpoint:** no se modificaron código, tests, workflows, `main`, PR #110/#111, runtime, Termux/R1, dispositivo, stores reales, bootstrap, cleanup, readmission, commissioning ni efectos protegidos. No se ejecutó Node, tests ni CI en esta auditoría. No se integra ninguna rama.


---

## CONTINUITY CHECKPOINT — CHRONICLE D1 READ-ONLY / NEXT CHAT (2026-12-18)

**Reanudación exacta:** repositorio `snowdenxrp/aldea-ia`; rama `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`; HEAD de referencia D1 `6dd7638ed410c06435bc3721f5d51cafa24edb4d`; guard P01-G blob `9deb79f49ba9cb6950c7a544406342b530cb9fd3`.

**Registro autoritativo actualizado:** [NEXO_NCS/STATUS.md](../STATUS.md), delta “D1 CHRONICLE READ-ONLY ADJUDICATION / CHECKPOINT DE CONTINUIDAD” (2026-12-18), commit documental `93b9b6634237fca1491aacd60bff170f381c46ac`, blob `7ba66cd8126037c475ff4c9b5f0b3f6828eb2237`.

### D1 — resultado que debe reutilizarse, NO REPETIR

- `D1 READ-ONLY: COMPLETADO`; no se ejecutaron pruebas/scripts durante D1 ni se modificó el repositorio.
- La suite previa, en el checkout `6dd7638e…`, falló en `tests/nexo/chronicle-store.test.mjs:621`: dos append concurrentes, esperaba un resultado bloqueado por límite documental y observó cero. Los cuatro comandos previamente autorizados ya fueron consumidos; `npm test` falló después de ~4m16s.
- La prueba prepara 126 entradas de 256 KiB; un append cabe (127), dos exceden 32 MiB (128). El lock exclusivo por `mkdir` serializa read-modify-write; el candidato se valida antes de escribir y la persistencia usa temporal+rename.
- El segundo append tiene presupuesto de adquisición del lock de 2.000 ms. La dependencia de temporización del oráculo está **confirmada estáticamente**; el timeout real del segundo append es **plausible, no demostrado**, porque la salida no imprime el resultado completo de ambos append. Causa raíz UNKNOWN.
- El ganador serializa repetidamente un documento de ~32 MiB bajo lock. Un resultado `blocked / NEXO_CHRONICLE_LOCK_ACQUISITION_TIMEOUT` es compatible con el código y no lo contempla la aserción.
- No hay relación causal demostrada con P01-G: el fallo Chronicle ocurre antes del guard en la cadena `npm test`; el guard directo pasó. No inferir que el PASS del guard representa aceptación integral.
- No declarar doble commit por encima del límite: `committed == 1` pasó.
- Entorno anterior reportado: Ubuntu 24.04, Node 24.22.1. Node 24 vs 22 como causa no demostrada.
- El único untracked mencionado en el clon desechable es `package-lock.json`, generado por el `npm install` autorizado anteriormente. No limpiarlo sin autorización.

### Clasificación de hipótesis

- **Confirmada estáticamente:** la prueba exige que el perdedor adquiera el lock en 2.000 ms y no acepta el timeout legítimo; el costo de serialización bajo lock hace sensible el presupuesto.
- **Plausible, no demostrada:** el segundo append agotó ese plazo. Alternativas: `unknown/APPEND_OUTCOME_UNKNOWN` o `blocked/LOCK_RELEASE_FAILED`.
- **Descartada según evidencia reportada:** doble commit; conflicto/already-present entre claves distintas; throw no capturado como explicación de la aserción; causalidad con el guard P01-G.
- **No demostrada:** incompatibilidad Node 24/22.

### Siguiente acción única

**D2 recomendado, todavía NO AUTORIZADO:** reproducción diagnóstica aislada y acotada del bloque concurrente, capturando resultados completos de ambos append y tiempos de adquisición/retención del lock. No ejecutar suite completa. No cambiar producción, guard, test, workflow, rama, HEAD ni entorno; no limpiar el untracked. Solicitar autorización expresa nueva antes de ejecutar cualquier diagnóstico.

### Gates y restricciones

P01-G OPEN / CANDIDATE UNVERIFIED; Chronicle test FAIL en el SHA de referencia; causa raíz UNKNOWN; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; **NCS M0 INCOMPLETE**.

M0-only. No `main`, no PR #110/#111, no merge, no cambios de producción, no integración de ramas Chronicle divergentes, no R1/Termux/dispositivo, no stores reales, no cleanup/readmission/commissioning ni efectos protegidos.

**Continuidad:** leer STATUS actualizado primero y reutilizar este checkpoint. No repetir D1 ni los cuatro comandos ya consumidos. D2 solo tras nueva autorización expresa.


---

## CONTINUITY CHECKPOINT — CHRONICLE D2 COMPLETADO / 2026-12-18

**Reanudación exacta:** repositorio `snowdenxrp/aldea-ia`; rama `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`. D1 y D2 se realizaron sobre checkout desechable `6dd7638ed410c06435bc3721f5d51cafa24edb4d`; no se debe confundir ese checkout con el HEAD documental actualizado de esta rama.

**Registro autoritativo:** [STATUS.md](../STATUS.md), delta “CHRONICLE D2 CONTROLLED REPRODUCTION / EVIDENCE RECONCILIATION (2026-12-18)”. D2 sustituye la recomendación D2 no autorizada del checkpoint anterior; no cambia el resultado histórico ni cierra ningún gate.

### D2 — resultado reutilizable, NO REPETIR

- Una sola reproducción controlada en Linux x86_64 / Node v24.22.1, con el snapshot Chronicle de D1 y la carga concurrente de 126 entradas de 256 KiB.
- Append `a`: `committed`, 21,216 ms, revisión 127.
- Append `b`: `blocked / NEXO_CHRONICLE_LOCK_ACQUISITION_TIMEOUT`, 2,002 ms, fase `lock_acquisition`, `writeStarted: false`.
- Estado final: 127 entradas; `a` presente; `b` ausente; 33,303,064 bytes < 33,554,432.
- D2 confirma experimentalmente que el timeout de adquisición es un resultado real bajo esa reproducción. No prueba que fuera el resultado exacto del segundo append en el `npm test` original, cuya salida no capturó el objeto completo; la causa exacta de aquella ejecución permanece UNKNOWN.
- Una sola muestra: no extrapolar frecuencia ni comportamiento a Node 22, Android/Termux o R1.
- No se eligió una corrección. No modificar oráculo, presupuesto, serialización ni código Chronicle sin decisión y autorización separadas.

### Evidencia remota preservada

- `NEXO_NCS/RESEARCH/CHRONICLE_D2/2026-12-18/Registro crudo D2.json`, blob `0cee1805c73af033b672326de43bc4be5e7e1841`; JSON parseado y reconciliado.
- `NEXO_NCS/RESEARCH/CHRONICLE_D2/2026-12-18/Script de instrumentación D2.mjs`, blob `2e6b34c70d390a05c4aefd76b653704dfa7d1c6d`; recuperado, no re-ejecutado.
- README del expediente corregido para reflejar los nombres reales y los límites de verificación.

### No repetir

No repetir D1, sus cuatro comandos consumidos, la reproducción D2, la ejecución del script, la carga concurrente ni `npm test` completo para este mismo snapshot. No borrar ni limpiar artefactos de clones desechables sin autorización.

### Estado de gates

P01-G OPEN / CANDIDATE UNVERIFIED; Chronicle `npm test` FAIL histórico en SHA `6dd7638e…`; mecanismo de timeout reproducido en D2, pero resultado exacto del segundo append original UNKNOWN; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; **NCS M0 INCOMPLETE**.

**Siguiente acción única:** solicitar decisión explícita sobre la siguiente línea diagnóstica (oráculo/presupuesto del test frente a costo de serialización) antes de autorizar cualquier cambio. M0-only; no `main`, no PR #110/#111, no merge, no runtime/tests/workflows, no R1/Termux/dispositivo, no stores reales ni efectos protegidos.

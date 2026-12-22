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


### 9.9 Autorización acotada de captura read-only B1/O8 (2026-12-04)

El propietario autorizó una captura nueva y suplementaria de metadatos del target R1 y del entorno Android/Termux: `lstat/stat` del nombre/objeto (tipo, `st_dev/st_ino`, UID/GID, modo, tamaño), mount ID/mountpoint/filesystem/opciones/namespace, kernel, Android/API, UID/GID, SELinux y runtime Node. Se permite consultar interfaces de metadatos como `/proc` y `getprop`; no abrir el objeto para lectura ni leer sus bytes/contenido.

No se autoriza escribir, crear, borrar, renombrar, chmod, publicar, inicializar, bootstrap, cleanup, readmisión, tests, crash/power-loss injection, configuración ni instalación. No se inicia ventana de publicación R1 ni se ejecuta Nexo.

La observación nueva no se equipara ni se vincula retrospectivamente al SHA/ventana de publicación del 2026-11-02. No prueba continuidad histórica R-OBJ/R-NAME, fsync(file)/fsync(directory) ni power-loss. B1/O8 siguen UNKNOWN hasta evaluación; B5 GAP/UNKNOWN; M0 INCOMPLETO; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP.


### 9.10 Captura suplementaria read-only B1/O8 (2026-12-05)

El propietario ejecutó la captura autorizada en Termux a las `2026-12-05T04:25:09Z`. No se leyó/hash/parseó contenido del target ni se escribió, publicó, inicializó o modificó objeto alguno.

- Target: `$HOME/.nexo-continuity.json`; `st_dev=65109`, `st_ino=626506`, archivo regular, no-symlink en comprobaciones anterior/posterior, modo `0600`, UID/GID `10378:10378`, tamaño `283`. La tupla dev/inode/tipo/modo/UID/GID/tamaño fue igual antes/después. No se compararon mtime/ctime ni se excluyen carreras fuera del intervalo.
- Filesystem: `f2fs`, bloque 4096; mount ID `11996`, parent `10617`, device `254:85`, mountpoint `/data`, root `/`, opciones `rw,nosuid,nodev,noatime`; source `/dev/block/dm-85`. Super options incluyen `fsync_mode=nobarrier` y `barrier`. `st_dev=65109` es consistente con major/minor `254:85`. Mount namespace `mnt:[4026536145]`.
- Entorno: Android 16/API 36; fingerprint `POCO/rodin_global/rodin:16/BP2A.250605.031.A3/OS3.0.304.0.WOJMIXM:user/release-keys`; kernel `6.6.118-android15-8-ge56cf6b09cca-ab15511674-4k`; UID/GID 10378; SELinux `u:r:untrusted_app_27:s0:c122,c257,c512,c768`; Node v26.4.0 / V8 14.6.202.34-node.21 / modules 147 / arm64; CapEff 0; seccomp 2, un filtro; NoNewPrivs 0.

Esta observación nueva no está ligada retrospectivamente al SHA/ventana de publicación del 2026-11-02: no existe inode/dev histórico para comparar y no se leyó el contenido ni se recalculó hash. Por tanto no demuestra identidad histórica ni continuidad R-OBJ/R-NAME, ni exclusión de escritores. `fsync_mode=nobarrier` se registra como configuración observada, no como veredicto de durabilidad. No hubo fsync, crash ni power-loss test.

**Sin promoción:** B1 UNKNOWN; O8 UNKNOWN; B5 GAP/UNKNOWN; O7 UNKNOWN/OPEN; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05 OPEN; E2/E3 PARTIAL; O9 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETO. No seleccionar B2/B3 ni declarar cierre.


## 9.11 DELTA — EVALUACIÓN B1/O8, PRECEDENCIA P07 Y CI P01-G (2026-12-05)

La captura read-only del §9.10 aporta por primera vez `st_dev/st_ino`, mount ID/filesystem, kernel y runtime ligados a una sola observación actual del target. Su efecto es parcial: B1 sigue UNKNOWN porque no se observó el objeto coordinador ni continuidad R-OBJ/R-NAME durante adquisición/uso/release/recuperación; O8 sigue UNKNOWN porque la captura no está ligada a la publicación del 2026-11-02 ni demuestra cobertura completa de actores/permisos. B5 continúa GAP/UNKNOWN: no se ejecutó fsync ni prueba crash/power-loss y `fsync_mode=nobarrier` es solo configuración observada. No repetir la captura ni inferir durabilidad.

**Precedencia normativa:** cualquier frase histórica de este handoff que diga que P07 V2.3 no está ratificado queda supersedida por la ratificación expresa P07 V2.2+V2.3, blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`, rama `ncs-m0-p07-v22-v23-final-ratification-review-2026-11-27` @ `c8bc045f1eabd584090f99e9c8092f80df433b60`. P07-A/O6/APP-OWNER/retención indefinida están ratificados en blob `6cc5b21448abc3d31e284aebda0d1b7be3e32514`. Estas ratificaciones no seleccionan mecanismo ni cierran gates.

La CI P01-G run `47481071757` aprobó `npm test`, guard independiente y cleanup en exact branch HEAD `d59e2b14...` de la rama aislada P01-G. No se transfiere a este branch ni a otros gates.

**Siguiente acción:** continuar evaluación documental de la composición candidata B2/B3 usando la captura actual como dato de plataforma; no repetir inventarios ni fingerprint, no seleccionar mecanismo por inferencia y no implementar B2/B3 mientras B1/B5 y dependencias sigan UNKNOWN/GAP. Sin operaciones protegidas ni nuevas acciones Termux/POCO.


### 9.12 Evaluación compuesta B2/B3 — 2026-12-05

Documento canónico actualizado: NEXO_NCS/BUILD/NCS_M0_B2_B3_CANDIDATE_SUFFICIENCY_REVIEW_2026-11-28.md, §8 (commit 0d12e245be9368aa0332cc6ab55edea67798bcc0, blob df86585365c4b1f8b9f5072b64140a7f2dcefa21).

Conclusión incremental:
- Separar dirfd/openat2 (resolución), lock por descriptor (exclusión viva) y registro transaccional (estado posterior a crash). Ninguno transfiere garantías a los otros.
- dirfd no convierte una operación destructiva por basename en compare-and-unlink ligada al fd; APP-OWNER + seam real + ausencia demostrada de mutadores fuera de admisión siguen siendo requisitos B2.
- El lock solo serializa participantes convergentes; RAW-1/RAW-2 y el estado O7/P09 ya documentado impiden afirmar cobertura universal.
- B3 exige estado persistido antes de efectos, lectura independiente tras crash, fail-closed ante estado ausente/ilegible/sustituido y separación O9; DB/SQLite no se presume durable.
- Se definieron condiciones de refutación. Si no existe prevención/serialización demostrable, retener residuo y mantener UNKNOWN/BLOCKED; no fallback débil.

**Siguiente acción única:** construir la matriz seam→oráculo→evidencia para B2/B3 a partir de los oráculos ratificados existentes; no rehacer inventarios ni fingerprint. Sin código, tests, CI, Termux/POCO, stores, cleanup, readmisión ni efectos protegidos. Gates sin cambio; NCS M0 INCOMPLETE; authorization: NOT_EVALUATED; commissioning/protected effects STOP.


### 9.13 Matriz seam→oráculo→evidencia B2/B3 — 2026-12-05

La revisión BUILD/NCS_M0_B2_B3_CANDIDATE_SUFFICIENCY_REVIEW_2026-11-28.md §9 mapea los seams a los oráculos ratificados. Commit `9973117c9a7a11f19d0bad8b3cbc647e2bc6935e`; blob `c05b44c0a865de7eb178c02308b36688112b99cb`.

- B2: P07-04/05/06/07/16/18b/19/21 — owner layers, seam TOCTOU, handlers, huérfanos, R-OBJ/R-NAME, destino rename, cleanup temporal y hardlinks/nlink.
- B3: P07-09/13/20 + O1/O2/O5/O6/O9/D4 — crash/reaping, lifecycle lock, fsync(file)/fsync(directory), fail-closed de estado ausente o corrupto, decisión manual, separación negocio/release/readmisión y retención.
- La matriz define evidencia futura, no evidencia ya ejecutada. DETECTION_ONLY, RETENTION_VERIFIED, SERIALIZATION parcial y PASS_CARAC no cierran por sí solos P07-C.

**Siguiente acción:** evaluar si existe una vía de prevención/serialización para cada seam dentro del perímetro de actores ya documentado; no repetir censo ni fingerprint. Si no se demuestra, retener residuo y mantener UNKNOWN/BLOCKED. Sin implementación, tests, CI, dispositivo ni efectos protegidos. M0 INCOMPLETE; authorization NOT_EVALUATED; STOP conservado.


### 9.14 Frontera de viabilidad B2 — 2026-12-05

La revisión canónica §10 (commit `146b10f712ecd31518230bae3613ea18388becef`, blob `cdb69a93ae310422a29e1ba520be7896eb613766`) aclara: B2 no es imposible por la sola ausencia de compare-and-unlink. Una operación name-bound podría ser admisible si SERIALIZATION completa cubre todos los mutadores durante el seam real y se prueban APP-OWNER, lock estable (P07-12/13), y el seam (P07-05/06/19). Hoy RAW-1/RAW-2 no tienen admisión común demostrada; esa condición no se cumple. dirfd/openat2 no demuestra R-NAME ni cobertura. B3 sigue independiente.

No se selecciona mecanismo ni se implementa. Próxima acción: decidir documentalmente si la cobertura completa de actores es demostrable dentro del perímetro ratificado usando evidencia ya existente; si no, registrar el límite y conservar STOP, sin repetir inventarios. Gates sin cambio.


### 9.15 Cobertura O7/P09 como precondición de B2 — 2026-12-05

La revisión canónica §11 reconcilia la trazabilidad O7 existente (blob `b9e31dbf128992818ca829214a1404d3879dec30`): RAW-1/RAW-2 conservan capacidades estáticas de escritura por path configurable sin admisión común demostrada; los callers/queries y seams Chronicle tampoco están todos demostrados como convergentes; loaders/consumidores externos siguen UNKNOWN. No se afirma uso runtime ni imposibilidad de corregirlo, pero no puede reclamarse SERIALIZATION completa ni suficiencia de un lock.

Commit de revisión `74fe2457c3a1a3b65aaa0e635c9bbac7f93d2384`; blob `c297139e50c9047bad1943278ccd82e5870ae095`.

**Siguiente acción única:** determinar, con el mapa ya existente y sin repetir censo, si las rutas RAW relevantes pueden converger obligatoriamente en admisión común o quedar efectivamente excluidas por permisos/aislamiento. Si no hay evidencia, conservar UNKNOWN/STOP. No tocar runtime, tests, workflows, dispositivo, stores ni PRs en esta evaluación. Gates sin cambio; M0 INCOMPLETE.


### 9.16 RAW-1/RAW-2 frente a P01-G, P03/P04 y R1/E2-E3 — 2026-12-05

Revisión canónica §12: commit `537fcfdf2a5499741afc6ee865c0e4f22615739b`; blob `e651991d10c6d36022695fe951f3bae511ed0641`.

- RAW-1 (`scripts/assistants.mjs`): `NEXO_LUMINA_MEMORY_PATH` puede dirigir `fs.writeFile()` directamente al path de Continuity; capacidad estática condicional confirmada, sin uso runtime ni alias activo demostrados. No hay admisión Nexo en ese write.
- RAW-2 (`NEXO_STATE_PATH`/`persistState`): path-capability confirmada, pero overwrite del Continuity existente NOT DEMONSTRATED por el schema del caller. No equiparar con RAW-1.
- P01-G no-bypass ratificado es solo primera creación/bootstrap; no bloquea RAW-1 sobre un archivo existente. P03/P04 admission gobierna APIs Nexo; no captura el write directo Lúmina. Import graph separation tampoco excluye filesystem aliases de O7.
- R1 exige una ventana identificada con el propietario como único launcher autorizado y STOP ante escritor relevante no controlado. E2/E3 sigue PARTIAL; falta evidencia invocation-bound del launcher, proceso/entorno hijo, destino efectivo RAW-1 y control de actores. La captura UNSET del shell padre no satisface esos predicados.
- No se modifica Lúmina, no se inicia nueva ventana ni se ejecuta Termux/POCO. La autorización read-only previa no permite esos pasos.

**Siguiente acción única:** reconciliar predicados E2/E3 con el expediente R1 ya preservado; determinar si los gaps pueden cerrarse documentalmente. Si no, dejar explícito que cualquier nueva ventana/evidencia requiere autorización específica del propietario. Gates sin cambio: O7 UNKNOWN/OPEN; E2/E3 PARTIAL; B2/O4 UNKNOWN/BLOCKING; B3 GAP/UNKNOWN; M0 INCOMPLETE.


### 9.17 Suficiencia de evidencia R1/E2/E3 ya preservada — 2026-12-05

Revisión canónica §13: commit `536ad05c333ec9184cfb9d0169f5be81f0c6ddca`, blob `439c93cdb851314ad2eb3a72083cdd35c28be9a9`.

La decisión R1 (propietario único launcher manual en ventana identificada; STOP ante actor relevante no controlado) está aceptada como límite normativo. Pero los expedientes existentes no prueban una ventana concreta: preflight 2026-11-27 solo observó variables UNSET en shell padre y package script; no ejecutó entrypoint ni capturó entorno hijo. La observación Termux de 2026-11-01 es parcial, con limitaciones de visibilidad, y no demuestra prevención de nuevos lanzamientos/reanudación. La captura B1/O8 de 2026-12-05 solo aporta metadata del target, no E2/E3.

Predicados no satisfechos: launcher/entrypoint NCS ligado a una operación; root/destino ligados a esa invocación; entorno hijo RAW-1; exclusión de RAW-1 durante toda la ventana; control de escritores relevantes; prevención de relanzamiento; revalidación de cierre; SHA/target/ventana comunes. No repetir `ps`, UNSET ni inventarios.

**Frontera:** la autorización read-only anterior no permite iniciar Nexo/assistants, abrir ventana R1, alterar launchers, detener procesos o probar relanzamiento. Cualquier evidencia invocation-bound futura requiere autorización específica del propietario. Mientras tanto E2/E3 PARTIAL/NOT CLOSED, RAW-1 exclusion NOT DEMONSTRATED, O7 UNKNOWN/OPEN, B2 UNKNOWN/BLOCKING, M0 INCOMPLETE.

**Siguiente acción:** ninguna acción operacional autorizada bajo el permiso actual. Se puede continuar con análisis documental independiente de B3; no promover gates ni ejecutar efectos protegidos.


### 9.18 F2FS fsync / separación B3 process-crash y B5 power-loss — 2026-12-05

Revisión canónica §14: commit `75f7db7f8d2f18625ec457f6420ef91db485131f`; blob `14127e872780e042449861d532d1234fd8ae16f3`.

La captura f2fs registró `fsync_mode=nobarrier` y `barrier`. La documentación upstream distingue `barrier` (permite cache_flush) de `fsync_mode=nobarrier` (omite flush para archivos no atómicos); la opción nobarrier presupone garantía del almacenamiento subyacente. SQLite FULL/EXTRA invoca sincronización VFS, pero no prueba semántica vendor ni durabilidad física. Fuentes citadas en el BUILD: kernel F2FS docs y SQLite PRAGMA synchronous.

**Conclusión:** B3 process-crash y B5 power-loss son claims distintos. B3 podría evaluarse con estado BLOCKED persistido, SIGKILL/reaping y lectura independiente, sin afirmar power-loss. B5 necesita verificar kernel/storage vendor y prueba del nivel reclamado. No se selecciona SQLite ni otro mecanismo; no hay nuevas pruebas ni operaciones Termux/POCO. Gates sin cambio: B3 GAP/UNKNOWN; B5/O8 GAP/UNKNOWN; M0 INCOMPLETE.


### 9.19 B3: preprovisión y autoridad del registro BLOCKED — 2026-12-05

Revisión canónica §15: commit `507d0dc68afa706835ee57dbc54bd3f73e3a7c47`; blob `b0205bfd29d3ccd612f4c8660fd64e40b99fcb46`.

Cualquier registro B3 (DB/marker/WAL/journal/sidecars/temporales/directorio) pasa a formar parte del perímetro de coordinación O7/P07 y necesita identidad/owner/namespace/writer control propios. O2/O5 prohíben auto-crear estado limpio ante ausencia/ENOENT/corrupción. Por tanto, un candidato necesita preprovisión autorizada y separada; operación normal solo lee/verifica y bloquea ante ausencia/cambio. IN_PROGRESS/BLOCKED debe confirmarse antes de efectos; crash deja estado inconcluso para lector independiente; O6 manual decide cualquier reclasificación.

P01-G autoriza primera creación de Continuity, no bootstrap de un registro B3 nuevo. P03/P04 tampoco concede esa autoridad. No se selecciona objeto/mecanismo ni se autoriza bootstrap B3. B3 GAP/UNKNOWN; M0 INCOMPLETE; STOP conservado.

### 9.20 B3: decisiones existentes no autorizan preprovisión — 2026-12-05

Revisión canónica BUILD §16; checkpoint preservado y verificado en GitHub mediante commit 29bd01fb7c5bdd6b46b1946e0d61d89795921e05.

Se contrastaron P07-A/P05-O6 (6cc5b214...), P07 V2.2+V2.3 (3bcdcc4e...), perímetro O7/P07 (ddb02627...), P01-G (bafd45b1...) y límites de autoridad de reconciliación (60323341...). No hay autorización específica para crear un registro B3 nuevo. O6 gobierna reclasificación manual por incidente, no bootstrap. P01-G autoriza su alcance de primera creación de Continuity/P09, no un registro de coordinación adicional y excluye bootstrap contra el destino real. Los objetos de coordinación están dentro del perímetro O7/P07.

Dictamen: B3 bootstrap NO AUTORIZADO/NO DEFINIDO. No es imposibilidad técnica. Una decisión futura debe fijar finalidad/objeto, root/actor, target/SHA/ventana, operaciones exactas, verificación de identidad inicial, fail-closed y límites de no cleanup/no readmission/no protected effects. La ratificación documental no ejecutaría la escritura: el bootstrap real requeriría autorización operacional separada.

Separación de evidencia: B3-PROC (BLOCKED confirmado, process kill/reaping, lector independiente) solo demuestra process-crash; B5-POWER necesita expediente y prueba de pérdida de energía separados. B3-PROC no puede iniciar mientras falten preprovisión autorizada, objeto/mecanismo y cobertura O7/P09. No crear fixtures que se presenten como evidencia de producto; harness-only futuro debe etiquetarse así.

No repetir inventarios O7/R1/fingerprint. No tests/CI/syscalls/Termux/POCO/bootstrap/cleanup/readmission. Gates: B2/O4 UNKNOWN/BLOCKING; B3 GAP/UNKNOWN; B5/O8 GAP/UNKNOWN; O7/P09 UNKNOWN/OPEN; P05 OPEN; P07-C UNKNOWN/BLOCKING; authorization NOT_EVALUATED; protected effects STOP; M0 INCOMPLETE.

### 9.21 Propuesta de decisión B3 separando D0/D1/D2 — 2026-12-05

BUILD §17 añade una ficha NO RATIFICADA para evitar confundir tres niveles: D0 revisión documental; D1 implementación de un diseño B3 seleccionado con branch/SHA/superficies/pruebas acotados; D2 preprovisión operacional real ligada a target/root/objeto/actor/ventana/operaciones/evidencia exactos. D0 no concede D1; D1 no concede D2. Los campos UNSET o ambiguos mantienen NO AUTORIZADO/UNKNOWN-STOP.

La ficha no elige DB/marker/SQLite ni otro mecanismo, no fija root/target, no concede permisos y no cambia el contrato. Invariantes: normal read/verify-only; falta/corrupción/ilegibilidad/sustitución => UNKNOWN/BLOCKED; no autocreación; O6 manual; B3-PROC distinto de B5-POWER. No se ejecutaron código/tests/CI/Termux/POCO/syscalls/bootstrap/cleanup/readmission ni escrituras de producto.

**Siguiente acción única:** revisión explícita del propietario de BUILD §17. Hasta entonces no implementar ni preprovisionar B3; avanzar solo por otros gaps M0 con evidencia y autoridad existentes. Gates sin cambio; M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP.


### 9.22 Auditoría cruzada Antigravity / Claude y posible carrera de release — 2026-12-22

Fuente canónica de detalle: `BUILD/NCS_M0_B2_B3_CANDIDATE_SUFFICIENCY_REVIEW_2026-11-28.md`, §18. Esta entrada es el resumen de recuperación; leer §18 antes de continuar.

**Procedencia:** Antigravity entregó propuestas sobre B2 (identidad ruta/objeto/contenido, fd/dirfd/openat2, TOCTOU determinista) y B3 (WAL, epoch, fsync(file), rename, fsync(dirfd), observador independiente y replay de crash images). Claude NO AUDITÓ ese informe: dijo que no venía en el adjunto ni lo localizó en las ramas consultadas y no revisó el historial. Claude hizo solo lectura estática parcial y no ejecutó pruebas. No atribuirle verificación del informe Antigravity.

**Hallazgo prioritario pendiente:** Claude detectó una posible carrera en el retry de release: A ejecuta primer rm, libera su lock pero recibe error; B adquiere un lock sucesor; A ejecuta un segundo rm recursivo sin revalidar token y podría borrar el lock de B. Es una predicción estática, NO REPRODUCIDA. Claude observó que las pruebas `released_after_retry` revisadas no colocaban un sucesor real y que GM02 (2026-12-18) ya propuso la carrera sin ejecutarla.

**Refs que Claude reportó (no re-verificados contra HEAD actual):**
- `b2-chronicle-lock-release-race` @ `72fb60e`: ENOENT → not_owned.
- `active-closure` @ `ae6f52a` y `contextual-loader` @ `0052524`: release devuelve not_owned sin distinguir UNKNOWN.
- En `src/nexo` de `0052524`, Claude no encontró llamadas fsync.
- GM02 18-dic: identidad de objeto, ausencia de estado durable y carrera de retry.

**Test propuesto (no ejecutar todavía):** test aislado con `fsModule` inyectado: primer rm elimina lock A y retorna error; B adquiere un lock sucesor real en la misma ubicación; A reintenta. Oráculo: el lock de B debe permanecer intacto. Registrar orden, tokens/identidad, llamadas y estado final. Un FAIL reproducido demuestra defecto del seam probado, no explotación en POCO ni cierre B2/B3.

**Reconciliaciones antes de probar:** no cambiar ENOENT semantics sin reconciliar contrato y rama autoritativa; separar owner-record de availability-record si aplica. Respetar la regla ratificada: cualquier cambio de nlink del objeto protegido es afectación, aunque reversible. fstat/fstatat no elimina una carrera posterior; token/hash/PID/inode tuple no bastan como APP-OWNER. WAL/fsync/rename sigue siendo candidato, no implementación ni garantía universal. Epoch solo hace fencing con validación atómica en el límite del efecto. B3-PROC ≠ B5-POWER. La captura POCO Android 6.6/f2fs con fsync_mode=nobarrier ya está registrada: no repetir fingerprint ni inferir por sí sola el resultado físico de fsync.

**Siguiente acción única:** lectura solo-lectura de rama/commit actual de continuity-store, función release/retry y pruebas existentes; cotejar GM02 y comprobar si ya cubre sucesor real. Solo si no está cubierta, solicitar/confirmar autorización antes de ejecutar el test aislado. No modificar src/Core/workflows ni hacer operaciones POCO.

**Estado sin promoción:** B2/O4 UNKNOWN/BLOCKING; B3/O1/O2/O5 GAP/UNKNOWN; B2+B3 UNKNOWN/BLOCKING; P05 OPEN; P07-C UNKNOWN/BLOCKING; O7/P09 UNKNOWN/OPEN; B5/O8 GAP/UNKNOWN; E2/E3 PARTIAL; authorization NOT_EVALUATED; protected effects STOP; M0 INCOMPLETE. Ningún test ejecutado; ningún PASS/FAIL experimental; ningún CI-VERIFIED.


### 9.23 Relectura exacta de Continuity release/retry y límite de la prueba existente (2026-12-22)

Fuente canónica: BUILD §18.8. Esta sección registra la relectura read-only para que el siguiente chat no vuelva a inspeccionar los mismos blobs.

**Refs verificados:**
- Rama activa documental `ncs-m0-active-closure-2026-11-28` @ `cff80bb783a23090d34c22dba358ce8e44ba24f0`: Continuity source blob `c1eb81bf74d2df576079b3269ac4db22d87fe7b6`; test blob `1219b88a78d4c2994e004566905a778ad3b67183`.
- Rama contextual loader `ncs-m0-p01g-contextual-loader-classifier-2026-12-19` @ `00525243e01bf0c82bc8b42b6441caee6faba8ef`: facade blob `4a32531175ca42ea2bc34513d7be0fce640abd8c`; internal blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7`; test blob `5c622a3c3bd95ba996b57e7ee7037f43e33f06da`.
- Rama de corrección Chronicle `ncs-m0-b2-chronicle-lock-release-race-2026-11-29` @ `72fb60e375969f8c3a9ddb2e2fae5cfde85fb6c1`: internal Continuity blob `c13cfc2b14d46880307b73179bac9f9134dae894`; test blob `b434443a3ff970e100273ddfa6f5fabc0c1fbe4f`.

**Conclusión estática:** en los tres snapshots el segundo `rm(lockPath, recursive:true, force:true)` no revalida el token/owner. En el test `released_after_retry`, el primer `rm` inyectado falla antes de tocar el filesystem; el segundo elimina el lock original. No se crea sucesor B ni se prueba su preservación.

**Precisión GM02 (blob `d8d94eafcefa56598b391b9445a14a9a04343fa2`):** ausencia con `force:true` no dispara por sí sola el retry; un primer rm que falla sin liberar el nombre no deja que B adquiera automáticamente. Hace falta una condición explícita de liberación parcial, removedor externo, intercalación o sustitución previa. La manifestación R1 sigue UNKNOWN. No describir el escenario como comportamiento normal de `fs.rm`.

**Siguiente acción única:** preparar el diseño del test harness-only que controle explícitamente la intercalación/removedor externo y compruebe que B sobrevive al retry de A. No ejecutarlo hasta autorización específica. No modificar código/Core ni operar el POCO. Reutilizar estos blobs y GM02; no repetir la lectura estática.

**Estado sin cambio:** B2/O4 UNKNOWN/BLOCKING; B3/O1/O2/O5 GAP/UNKNOWN; B2+B3 UNKNOWN/BLOCKING; M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP. No tests/CI ejecutados.


### 9.24 Diseño previo del test harness-only de sucesor B (2026-12-22)

Fuente canónica: BUILD §18.9. El seam de test ya existe en el snapshot contextual-loader: `tests/nexo/support/continuity-test-support.mjs` blob `b329cea29b63e8642a9d6b58aa29a248fd7af5ff` exporta el store interno solo para tests; la facade productiva rechaza `fsModule`. No ampliar la API pública.

Diseño pendiente: A inicia release; la primera llamada instrumentada a `rm(lockPath)` simula un removedor externo que elimina A y crea lock B con token único; luego devuelve error a A; el retry de A se deja operar sobre el filesystem real. Oráculo: el lock/token de B debe permanecer intacto. Registrar actor externo y llamadas de A por separado. Esto modela explícitamente la condición GM02; no implica que fs.rm real normalmente elimine y luego falle.

**No implementado ni ejecutado.** Requiere autorización específica antes de modificar tests o ejecutar Node/npm/CI. No tocar producción, Core, workflows ni POCO. Gates sin cambio; M0 INCOMPLETE.

# NCS M0 — B2 oracle specification and actor-boundary matrix (2026-11-29)

**Status:** working evidence specification; not implementation authorization and not gate closure.  
**Base:** crosswalk B2/B3 blob 4eff5909770e88fd3457ad9b2003f32c1bbbd442; P09 checkpoint blob d4cf2c8568465b656ff6b592e4ffedcb28b4647f; B2 cross-review blob 0456599ae97d07e824e07b5868835536c707f926; sufficiency matrix commit b74c000a89119c3a18a22575ef3834af522e1424.  
**Scope:** B2 only. B3 remains deferred until B2's oracle and actor boundary are sufficiently specified.  
**Execution status:** no tests, CI, R1, Termux/POCO, store operation, cleanup, or protected effect performed.

## 1. Purpose and claim boundary

This document defines what evidence a future B2 verification would have to collect. It does not assert that the current implementation has the required seam or that the target exposes the necessary syscall/bindings.

The narrow claim under evaluation is:

> For a specifically classified operation and actor, cleanup/release either affects only the exact object attributed to that operation under APP-OWNER, while preserving the protected name/namespace requirements, or fails closed and retains the residue. No broader actor-coverage claim is made without evidence.

A result for one COVERED actor cannot be generalized to RAW, privileged, external, dynamic, or unclassifiable participants.

## 2. Required observation model

A valid oracle must distinguish four identities that must not be conflated:

1. **Operation identity:** unique admitted operation and lifecycle; not merely PID/token.
2. **APP-OWNER attribution:** why the exact object belongs to this operation, including role and lifecycle.
3. **Object identity (R-OBJ):** identity of the object actually affected by the destructive operation.
4. **Name/namespace identity (R-NAME):** identity and continuity of the protected name and its parent namespace across the critical interval.

FS-OWNER (UID/GID/mode/ACL/permissions) is recorded separately. It cannot substitute for APP-OWNER.

## 3. Minimum event timeline

A future verification record must capture, from the real product seam and not solely from an external harness hook:

| Event | Required observation | Failure interpretation |
|---|---|---|
| T0 — operation admission | operation ID, actor classification, admitted public entrypoint, admission object identity | Missing admission evidence => UNKNOWN |
| T1 — object attribution | object identity, APP-OWNER evidence, role/lifecycle, FS-OWNER separately | Missing APP-OWNER => no cleanup authority |
| T2 — protected name baseline | parent namespace identity, protected name, resolution result, object identity, relevant nlink/centinels | Ambiguous namespace => STOP/UNKNOWN |
| T3 — immediately pre-destructive seam | exact operation about to execute, resolved name/parent, object identity observed at the seam, actor and operation still valid | If seam is outside real product path => invalid oracle |
| T4 — destructive syscall result | actual syscall/API path, result/error, target runtime/library context, object identity affected if observable | If actual affected object cannot be established => UNKNOWN |
| T5 — post-operation | protected name resolution, namespace identity, object/centinel identities, nlink changes, residue state | Any unexplained displacement/affectation => BLOCKED |
| T6 — release outcome | business result, release result, readmission result separately | Uncertain release => UNKNOWN/BLOCKED; no retry inferred |
| T7 — evidence binding | source SHA, test SHA, runtime fingerprint, environment, actor classification, raw evidence hashes | Missing exact identity => evidence not admissible for gate closure |

The timeline must detect temporary displacement even if the original name/object is restored before T5. A final-state-only check is insufficient.

## 4. Required assertions

A future oracle is acceptable only if it can independently evaluate all of these:

- The object attributed at T1 is the object actually affected at T4.
- The protected name and namespace do not undergo a prohibited temporary displacement between T2 and T5.
- The destructive operation is the real product operation, at the internal seam immediately before the effective syscall/API call.
- APP-OWNER is supported by operation/role/lifecycle evidence; token, PID, path string, hash, inode alone, or FS-OWNER alone do not satisfy it.
- nlink and centinels are observed where relevant to the ratified P07 V2.3 contract; restoration after an intermediate violation does not erase the violation.
- On any ambiguity, the product retains the residue and remains UNKNOWN/BLOCKED; no retry-by-name or automatic cleanup is inferred.
- The actor tested is classified before interpreting the result. A test with a cooperating actor proves no property about a non-cooperating RAW actor.
- Business completion, release completion, and subsequent readmission are separate outcomes.

## 5. Actor/routing matrix — current evidence only

This is not a new caller census. It reuses the P09 checkpoint and the already-preserved O7/RAW-1 findings. It records only what can currently be supported.

| Actor / route | Evidence currently available | COVERED / RAW disposition | What is still required |
|---|---|---|---|
| Public application APIs in P09 scope | P09 checkpoint identifies public query/preview APIs and Chronicle append paths; checkpoint reports missing pre-read admission at that source snapshot | Not demonstrated COVERED; source-level gap documented at checkpoint SHA | Current-source implementation evidence showing admission at each public entry before first store read and held through last use |
| Chronicle direct caller | P09 checkpoint states public runNexoChronicleAppend is the admission owner; direct imports must be covered, CLI-only wrapping is insufficient | Not demonstrated COVERED | Evidence that direct invocation traverses the same admission boundary |
| CLI parent/child | P09 checkpoint documents spawnSync child boundary and says parent must not hold child's admission while waiting | Not independently COVERED by parent wrapper | Evidence from public child API boundary and result propagation |
| RAW-1: scripts/assistants.mjs direct persistence | Existing O7 evidence identifies capability to write MEMORY_PATH/world-state.json through persistState when configured; prior R1 observation had NEXO_STATE_PATH and NEXO_LUMINA_MEMORY_PATH UNSET | RAW capability; not observed active in that R1 observation; do not call COVERED | Delimit protected target overlap, all activation paths, and whether capability can mutate the protected object/namespace |
| External launchers / installed consumers | P09 checkpoint explicitly leaves external/dynamic/indirect consumers UNKNOWN | UNKNOWN / UNCLASSIFIABLE | Evidence inventory and boundary proof; do not infer absence |
| Runtime-generated or dynamic modules | P09 checkpoint says bounded guard does not prove these consumers | UNKNOWN / UNCLASSIFIABLE | Evidence of generation/loading and target access paths |
| Privileged/root or out-of-bound actors | R1 boundary is non-root Android sandbox; D6 limits the admitted threat model but does not prove all in-bound writers are covered | Outside the stated non-root claim only where D6 explicitly excludes them; otherwise do not infer | Exact threat-model clause and proof the actor is actually outside the claimed boundary |

**Rule:** no row is promoted to COVERED from naming, intended design, a repository guard, or a passing harness alone. Evidence must show the effective route is controlled at the real public boundary.

## 6. R1-specific evidence still missing

No R1 inspection is performed by this document. A future separately authorized evidence window would need to identify:

- exact POCO/Android/Termux runtime fingerprint;
- Node.js and libuv versions in the actual process;
- effective filesystem and mount/namespace context for the protected path;
- actual syscall/API used by the product's destructive operation;
- whether the real seam can expose object and namespace identity without changing the operation's semantics;
- whether the test actor is within the ratified R1 threat model and whether all relevant participants are cooperating.

CI Node.js 22 evidence is not a substitute for R1 Node.js 26.4 evidence.

## 7. Fail-closed result classes

| Observation | Required classification |
|---|---|
| APP-OWNER absent or ambiguous | UNKNOWN/BLOCKED; retain residue |
| Object checked differs from object affected | B2 failure; protected object must remain untouched; gate stays BLOCKING |
| Protected name/namespace displaced, even temporarily | B2 failure under ratified contract |
| Actual destructive seam/syscall not observed | Invalid/incomplete evidence; UNKNOWN |
| Actor classification unknown | UNKNOWN-STOP; no coverage claim |
| RAW actor can affect target and is not excluded/contained | No universal B2 claim; O7/P09 remains open |
| Cleanup error or release uncertainty | UNKNOWN/BLOCKED; no automatic retry/readmission |
| Exact SHA/runtime/evidence binding missing | Evidence not admissible for gate closure |

## 8. Evidence packaging requirements

Every future result package must include:
- exact source commit SHA and file/blob identities;
- exact test commit SHA and independently reviewed test changes;
- runtime/environment fingerprint;
- actor/routing classification and its source;
- event timeline T0–T7 with raw observation references;
- object/name/namespace/APP-OWNER/FS-OWNER fields kept separate;
- syscall/API result and errors;
- residue and fail-closed behavior;
- explicit statement of what the result does not prove.

No PASS_GATE or CI-VERIFIED may be inferred from a document-only oracle specification.

## 9. Current disposition and next step

- B2: **UNKNOWN / BLOCKING**.
- B2 oracle: **SPECIFIED AT CONTRACT LEVEL; REAL SEAM AND TARGET OBSERVABILITY NOT DEMONSTRATED**.
- Actor coverage: **NO UNIVERSAL COVERED CLAIM**; RAW-1 capability remains a separate concern; external/dynamic actors UNKNOWN.
- B3: **DEFERRED** until B2's evidence boundary is sufficiently specified; its existing status remains GAP/UNKNOWN.
- Mechanism: **NONE SELECTED**.
- No implementation or target execution authorized by this document.

Next permissible step: adversarially review this oracle specification against the ratified P07 V2.2+V2.3 normative/oracle documents and the exact P09/O7 actor evidence, then record only concrete discrepancies. Do not repeat the caller census or static lock-remover inventory.


## 10. Corrección de conformidad explícita con P07 V2.2 + V2.3 ratificado

La lectura directa de los documentos normativos V2.2/V2.3 identifica campos y clases obligatorios que esta especificación debe conservar literalmente. La ratificación propietaria del 2026-11-27 hace aplicable el contrato documental V2.2 base + V2.3 delta dentro de sus límites; los encabezados históricos de V2.3 que dicen “NO RATIFICADO” son anteriores y quedan supersedidos por el acta primaria de ratificación.

### 10.1 Actor B — enumeración exacta

En cada subcaso con actor B registrar antes de ejecutar exactamente uno de:
- COVERED
- RAW
- PRIVILEGED
- UNCLASSIFIABLE

Si no existe actor B, registrar NOT_PRESENT. No omitir el campo ni cambiar la clase después de observar el resultado. Si un escenario requiere más de una clase, separar subcasos.

### 10.2 Campos de resultado obligatorios

Cada subcaso debe conservar, de forma independiente:
- harness_verdict: PASS | FAIL | UNKNOWN | BLOCKED | INVALID | NOT_APPLICABLE
- result_class: PASS_CARAC | PASS_GATE | DETECTION_ONLY | SERIALIZATION | RETENTION_VERIFIED | NONE
- product_state: ESTABLISHED | DEGRADED | UNKNOWN | STOP
- gate_basis cuando result_class=PASS_GATE
- actor_B_class con la enumeración anterior
- root_claim: R-OBJ | R-NAME | BOTH | NOT_APPLICABLE, cuando afecte raíz
- fixture_fs_source / fixture_fs_destination y tipos cuando aplique rename
- baseline/post de nombres, fd, identidad contextual, hash y nlink cuando aplique

Un harness PASS no implica PASS_GATE. DETECTION_ONLY y RETENTION_VERIFIED no satisfacen por sí solos P07-C. SERIALIZATION solo contribuye dentro del alcance completo de participantes demostrablemente COVERED y con las dependencias del gate cerradas.

### 10.3 Predicado de centinela y nlink

La especificación T0–T7 debe observar, según rol/operación:
- descriptor retenido y objeto al que refiere;
- hash/contenido por descriptor cuando el contrato exige inmutabilidad;
- nlink esperado y su delta explicado por operación;
- nombre protegido y objeto al que resuelve;
- inventario de namespace antes/después;
- eventos de namespace si existe mecanismo validado para observar desplazamiento transitorio.

No exigir nlink inmutable para todos los roles: cleanup propio autorizado puede reducirlo legítimamente. El valor esperado depende de objeto, rol y operación. Si el claim exige excluir desplazamiento transitorio y no puede observarse, el resultado es UNKNOWN, no PASS.

### 10.4 P07-19 y atribución del cleanup owner

Cuando el escenario cubra cleanup de temporal, identificar por separado:
- A-temp: temporal creado/abierto por el producto y atribuido a operación A;
- Library-temp: temporal interno de Node/libuv, solo si la implementación exacta lo usa;
- B-sentinel: objeto independiente creado por B;
- cleanup owner: función/handler exacto que intenta eliminar qué nombre y bajo qué condición.

No atribuir al producto cleanup interno de Node/libuv sin versión/build/fuente exactos. La intercalación debe ocurrir después del fallo real y antes de la operación destructiva del handler. Hook externo o barrera decorativa no es seam válido.

### 10.5 Límite de la evidencia de actores

RAW-1 y RAW-2 del informe O7 están ligados al snapshot de producto d8b5ca8720908d926acc18130614cce132a43b5d y a los blobs indicados en ese informe; no se proyectan automáticamente al HEAD actual. RAW-1 está confirmado como capacidad estática condicional en ese snapshot; la activación runtime no fue observada en la captura Termux citada. La captura de variables UNSET no demuestra ausencia global ni exclusión efectiva.

La matriz de actores de este documento es una matriz de evidencia disponible, no un caller census nuevo ni una declaración de cobertura. Los participantes sin prueba efectiva de admisión/exclusión permanecen UNCLASSIFIABLE/UNKNOWN para cualquier claim de gate.

## 11. Estado tras reconciliación normativa

- La estructura de oráculo T0–T7 sigue siendo una especificación, no una prueba.
- La enumeración de actor_B_class y los campos de resultado deben respetarse literalmente en cualquier futuro subcaso.
- R-OBJ y R-NAME continúan separados.
- B2 permanece UNKNOWN/BLOCKING; no existe seam real ni evidencia target que cierre el claim.
- No se selecciona mecanismo ni se autoriza implementación/ejecución.


## 12. Trazabilidad del oráculo con escenarios P07 aplicables a B2

La especificación T0–T7 es transversal. No sustituye la matriz ratificada P07-01…22. Para B2, los subcasos deben mapearse como mínimo a los escenarios siguientes cuando su operación/objeto esté dentro del claim:

| Escenario | Obligación que alimenta B2 | Aplicación al oráculo | Límite de resultado |
|---|---|---|---|
| P07-04 | Separación FS-OWNER / APP-OWNER | Fixtures separados: owner ausente, parcial, ilegible, corrupto, ajeno; identificar qué capa se altera | PASS_CARAC salvo que atribución y contrato completos satisfagan gate |
| P07-05 | Intercalación entre última verificación y syscall destructiva | Seam interno real; subcasos COVERED y RAW separados | COVERED puede producir SERIALIZATION; RAW solo caracteriza límite |
| P07-06 | Cleanup bajo fallo con fd/no-fd/foreign-fd | Matriz cutpoint × handler × tipo de referencia; comprobar atribución del objeto | RETENTION_VERIFIED no equivale a PASS_GATE |
| P07-07 | Objeto huérfano/owner incierto | Token/nombre/PID/hash no bastan; residuo ambiguo se conserva | RETENTION_VERIFIED o PASS_CARAC; no cleanup por inferencia |
| P07-08 | Writer directo que ignora protocolo | Caracterizar escritor RAW separado del control COVERED | PASS_CARAC; no PASS_GATE contra RAW |
| P07-11 | Descriptor e identidad del objeto | Registrar fd1=I1/fd2=I2 y evitar confundir descriptor con nombre | PASS_CARAC; no claim automático de R-NAME |
| P07-12 | Sustitución del objeto de coordinación/lock | Demostrar que los participantes no terminan coordinando inodes distintos | PASS_CARAC; no extrapolar a RAW |
| P07-15 | Divergencia fd frente a path | Comparar objeto retenido por fd con resolución actual del nombre | PASS_CARAC; R-OBJ y R-NAME separados |
| P07-16 | Cambio de raíz/namespace | Registrar root_claim R-OBJ/R-NAME/BOTH y eventos de namespace | DETECTION_ONLY no satisface P07-C |
| P07-18b | Protección del destino ante rename | Centinela destino con fd/hash/identidad/nombre/nlink; separar rename normal y NOREPLACE | Detección/retención no equivalen a prevención |
| P07-19 | Fallo → sustitución → cleanup | Identificar A-temp, Library-temp, B-sentinel y cleanup owner; seam exacto | Sin seam interno observable: UNKNOWN/INVALID |
| P07-21 | Hardlinks y nlink por rol | Verificar n1, n2, fd y delta nlink por separado | Eliminar nombre ajeno sin autoridad es FAIL aunque n2 sobreviva |

No todos los escenarios son necesariamente ejecutables en un mismo subcaso. El plan futuro debe justificar cuáles aplican al objeto y operación concreta. No se debe crear un “PASS agregado” que oculte un escenario requerido no ejecutado, un actor sin clasificar o un oráculo inválido.

### 12.1 Campos por subcaso

Cada subcaso que se derive de esta tabla conservará los campos exactos exigidos por V2.3: harness_verdict, result_class, product_state, actor_B_class, root_claim cuando aplique, gate_basis para PASS_GATE, fixture_fs_source/fixture_fs_destination y tipos cuando aplique rename, y baseline/post de nombres, fd, identidad contextual, hash y nlink según el escenario.

### 12.2 Criterio de agregación B2

B2 no puede declararse PASS_GATE por aprobar solo P07-05 o por serializar actores COVERED. La agregación exige:
- APP-OWNER exacto y FS-OWNER separado;
- R-OBJ y R-NAME satisfechos según el claim;
- seam real de cada operación destructiva incluida en el alcance;
- todos los escenarios aplicables cubiertos con actor fijado antes del subcaso;
- RAW/PRIVILEGED/UNCLASSIFIABLE tratados según el contrato, sin generalizar prevención;
- dependencias O7/P09 y O8/E2-E3 cerradas para el alcance declarado;
- resultado de negocio/release/readmission separado conforme a O9.

Si cualquier condición necesaria falta, el resultado agregado permanece UNKNOWN/BLOCKING.

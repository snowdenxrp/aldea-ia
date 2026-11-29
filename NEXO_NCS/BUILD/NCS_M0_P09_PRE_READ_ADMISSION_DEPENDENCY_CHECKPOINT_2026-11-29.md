# NCS M0 — P09 pre-read admission dependency checkpoint

**Date:** 2026-11-29  
**Branch:** `ncs-m0-p09-pre-read-admission-implementation-2026-11-29`  
**Base SHA:** `b2e4238fc645d2717476a89acb74cc3bf681d0ea`  
**Scope:** current-source reconciliation of the already-ratified D1–D6 admission contract against the post-P01-G branch. No runtime changes in this checkpoint.

## 1. Reused evidence — do not repeat

P01-G's bounded first-creation mechanism is implemented and CI-verified on code/test SHA `68bb9469cac6f186c637f84a0d4a5417655d1446`: nine GitHub Actions workflows/check-runs completed SUCCESS with exactly that `head_sha`. The deterministic job ran `npm test` and the P01-G guard independently. The guard's scope and limitations are recorded in the P01-G review checkpoint and the P09 caller reconciliation delta.

The historical caller inventory and D1–D6 ratification are reused. This checkpoint does not repeat the 188-file census, the 3,226/3,289-entry tree scans, the prior Continuity fixture inventory, or the P01-G no-bypass review.

## 2. D1–D6 authority and dependency boundary

The owner ratified D1–D6 on 2026-11-03 in §10 of `NCS_M0_D2_P03_P04_CONTRACT_RATIFICATION_PROPOSAL_2026-11-03.md` (current blob `bbea5dfba737c1bf584bc8d64b3437e491729687`). Engineering may design/implement within those six decisions:

- one admission per public use case, acquired in the public application API before the first persistent store read and held through last snapshot use/write;
- Chronicle admission belongs to public `runNexoChronicleAppend`, including direct callers; parent CLI does not acquire/hold it while waiting for child;
- request→draft acquires once; draft direct has its own wrapper; private helper is non-reentrant;
- normal M0 reads use exclusive admission; D2 forensic lane is restricted to external evidence/protocol metadata and never reads or alters Continuity/Chronicle;
- admission failure/timeout/signal/crash/unknown release yields UNKNOWN/BLOCKED, with no business retry or readmission;
- superficial inputs may be validated before admission without store I/O; root/protocol metadata and external stdin/draft/request inputs retain the ratified D5 classification;
- coverage beyond demonstrated callers remains UNKNOWN/BLOCKED under the accepted R1 trust boundary.

This authority does **not** select the filesystem lock/identity/release mechanism, does not solve durable BLOCKED/re-admission, and does not override P05/P07.

## 3. Current source facts after P01-G

Exact current branch blobs and line locations:

| Surface | Blob | Current fact |
|---|---|---|
| `src/nexo/application/continuity-queries.mjs` | `e1915e94e53e71d37a37952fead37ba62bdae79a` | Five exported query/preview APIs accept a raw `continuityPath` and call `createNexoContinuityStore(...).loadCurrent()` directly: lines 5–10, 33–43, 99–108, 197–215, 263–272. No admitted context is acquired or held through snapshot use. |
| `src/nexo/application/chronicle-append.mjs` | `898c5af1e93734666e2924a675503739ed17e9bf` | `runNexoChronicleAppend` constructs Chronicle and Continuity stores at lines 312–313; calls `chronicleStore.loadCurrent()` at 319 and `continuityStore.loadCurrent()` at 324; opens the owner only at 335. Thus store reads precede the owner open. |
| `src/nexo/application/index.mjs` | `fd2f219f5f3731cb0badfe0b4ab2f26afdea14c3` | Publicly re-exports Chronicle append and the query/preview APIs. The public API is the D1 owner; wrapping only the CLI would not satisfy direct callers. |
| `scripts/nexo.mjs` | `e471eb478a09aa8a9a8323795583e198cdf0a127` | CLI status/mission-status/mission-plan/draft-preview/request-preview call the path-based APIs. Chronicle dispatch uses `spawnSync`; parent must not acquire the child's admission. |
| `scripts/nexo-chronicle-session.mjs` | `30a53de2f108aa255a1dfd61ce78c19788de160b` | Directly executable child entrypoint; delegates to public `runNexoChronicleAppend`. The public API itself must own admission so direct imports are also covered. |
| `src/nexo/core/continuity-service.mjs` | `8dbb81a21139bff03b8887ae9686d19b690deb04` | Owner open is load-only, but is not an instance admission primitive. |
| `src/nexo/core/continuity-store.mjs` | `b573d1dc73292dcc07e4742c8ad1a95a64e80d41` | Production facade exposes only `loadCurrent` and `commitIfCurrent`; this is a store-level API, not a root-admission boundary. |

The findings above are source-level and do not establish that any real protected target was accessed or that a bypass was exercised at runtime.

## 4. Why implementation is presently blocked

The D1–D6 contract specifies the required behavior, but the required executable admission cannot be implemented or truthfully verified by inventing a lock/release primitive:

- **P05 remains OPEN.** P05-C is ratified, but durable/interprocess BLOCKED enforcement, release uncertainty, safe resolution, and readmission evidence are not implemented or demonstrated. D4 requires UNKNOWN/BLOCKED after uncertain termination/release and prohibits business retry/readmission.
- **P07-C remains UNKNOWN/BLOCKING.** Replacement-safe identity/cleanup and the filesystem seam are unresolved. The P07 V2.3 mechanism has not been ratified. No path-based check-then-delete, PID/TTL, or lock-file convention may be substituted as if it satisfied the contract.
- **P08 CLI grammar remains a separate dependency.** The current public entrypoints still accept legacy store paths; the final single-root grammar and compatibility cutover cannot be guessed from a partial source refactor.
- **P09 external/dynamic consumers remain UNKNOWN.** The P01-G guard is bounded to declared repository roots and supported syntax. It is not proof about installed consumers, external launchers, runtime-generated modules, or processes outside the accepted repository universe.

Therefore this branch is a controlled implementation-preparation branch, not permission to invent an admission protocol. Do not modify query/Chronicle runtime until the P05/P07/P08 dependency decisions/evidence make the D1–D6 implementation safe and testable. Continue with non-mutating evidence reconciliation and preserve all gates.

## 5. Next permissible work

1. Keep P01-G result bounded as CI-VERIFIED for its declared repository roots; do not promote P09 overall.
2. Preserve this exact current-source pre-read evidence; do not repeat the same line/blob checks absent a source change.
3. Reconcile P05-C enforcement dependencies and P07-C identity/cleanup obligations against already-ratified evidence, without selecting a new filesystem primitive or changing P07 V2.3 status.
4. Reconcile P08 CLI grammar/compatibility only against existing owner decisions; any unresolved choice remains UNKNOWN/BLOCKED.
5. Once dependencies permit implementation, use a single child implementation unit covering the public query/preview wrappers, Chronicle direct/delegated call, private non-reentrant helpers, parent/child result propagation, architecture guard, affected tests, and workflows. Preserve per-store lock contracts; do not change them by analogy.
6. Bind all tests and CI to exact code SHA and independently review the test changes.

## 6. State

- P01-G bootstrap no-bypass: **CI-VERIFIED within declared repository roots/syntax**.
- P09 pre-read admission (queries/preview/Chronicle): **OPEN / NOT ENFORCED**.
- P09 external/dynamic/indirect callers: **UNKNOWN / OPEN**.
- P05-C: **RATIFIED**; P05: **OPEN**.
- P07-C: **UNKNOWN / BLOCKING**; P07 V2.3 not ratified.
- P08: **OPEN** where CLI grammar/compatibility remains unresolved.
- O7: **UNKNOWN / OPEN**; E2/E3: **PARTIAL / NOT CLOSED**.
- `authorization: NOT_EVALUATED`; commissioning and protected effects **STOP**.
- **NCS M0: INCOMPLETE.**

No runtime/test/workflow/device/Termux/target-store changes, no R1 window, no bootstrap, no cleanup/readmission, no commissioning or protected effect occurred in this checkpoint.


## 7. CORRECCIÓN DE PRECEDENCIA — RATIFICACIONES P07 Y DECISIONES DEL PROPIETARIO (2026-11-29)

La afirmación de §4 y §6 de que P07 V2.3 «no está ratificada» queda **SUPERADA** por el acta primaria posterior recuperada de GitHub:

- Acta: `NEXO_NCS/DECISIONS/NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md`.
- Blob SHA: `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`.
- Rama de registro: `ncs-m0-p07-v22-v23-final-ratification-review-2026-11-27`.
- La decisión registra la aceptación expresa del propietario («Si estás de acuerdo, ratifico!»): tres documentos V2.2 como base y tres documentos V2.3 como delta normativa/oráculos/trazabilidad, prevaleciendo solo donde V2.3 corrige V2.2.

La ratificación es **documental y limitada**. No selecciona mecanismo, no declara participantes COVERED, no cierra P05/P07/P09/O7/O8/O9/E2/E3, no cambia `authorization: NOT_EVALUATED`, no levanta STOP y no autoriza por sí sola efectos protegidos.

También se recuperó el acta primaria de decisiones reservadas:
- `NEXO_NCS/DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md`, blob `6cc5b21448abc3d31e284aebda0d1b7be3e32514`.
- P07-A: raíz única explícita; aliases/rutas/montajes ambiguos => STOP/UNKNOWN; hardlinks de archivos se clasifican por separado. No elige raíz constitucional P01/P02.
- P05 O6/G5: reclasificación manual del propietario por incidente, con expediente de evidencia; ningún PID/lock/token/TTL/timestamp/ausencia autoriza reclasificación.
- APP-OWNER: atribución exacta por operación/objeto/rol/lifecycle, separada de FS-OWNER; si no se demuestra, retener residuo y UNKNOWN/BLOCKED.
- Residuos: retención indefinida durante M0; sin TTL/cuota/purga automática; presión de almacenamiento => STOP y revisión del propietario.
- Estas decisiones fijan política/autoridad, no implementan enforcement ni seleccionan primitivas.

**Efecto en este checkpoint:** eliminar P07 V2.3 no ratificada como dependencia de autoridad. La implementación de pre-read admission sigue bloqueada por dependencias técnicas reales: P05 enforcement durable/interproceso y resolución aprobada por incidente aún no implementados; P07-C/B2 replacement-safe cleanup y B3 durable BLOCKED siguen UNKNOWN/BLOCKING; P08 mapping está ratificado, pero resolver común, gramática CLI y compatibilidad efectiva siguen sin implementación/evidencia; P09 externo/dinámico sigue UNKNOWN. No se reabre ni repite el censo de callers.

## 8. Secuencia técnica actualizada

1. Tratar P07 V2.2+V2.3 y las decisiones P07-A/O6/APP-OWNER/residuos como contratos ratificados dentro de sus límites exactos.
2. No seleccionar una primitiva por inferencia. Mantener mecanismo P07 = NONE SELECTED.
3. La siguiente unidad de análisis será reconciliar los oráculos B2/B3 y O1/O2/O4/O5/O6 contra las decisiones ratificadas, identificando para cada uno: propiedad requerida, seam real, evidencia que ya existe, evidencia faltante y si puede probarse sin R1/target. No repetir los inventarios ni el crash-cut analysis existentes; solo registrar deltas que resulten de las decisiones del 27-11.
4. Mantener separados O7/P09 (cobertura de actores), O8/E2-E3 (fingerprint/target R1) y O9 (resultado de negocio vs release/readmisión). Un PASS de harness o CI de repo no sustituye esas pruebas.
5. No modificar runtime/tests/workflows ni ejecutar Termux/POCO, stores, bootstrap, cleanup, readmission o commissioning hasta que la unidad B2/B3 produzca un diseño suficiente, las dependencias aplicables estén resueltas y exista autorización concreta para el tipo de ejecución.

## 9. Estado corregido

- P07 V2.2+V2.3: **RATIFICADO como contrato documental limitado (2026-11-27)**.
- P07-A: **política ratificada**; implementación/evidencia pendiente.
- P05 O6/G5: **autoridad/procedimiento manual ratificado**; evidencia operativa pendiente.
- APP-OWNER y retención de residuos: **política ratificada**; enforcement pendiente.
- P05-C: **RATIFICADA**; P05: **OPEN**.
- P07-C: **UNKNOWN / BLOCKING**; B2 y B3 no demostrados; mecanismo seleccionado: **NINGUNO**.
- P09 pre-read: **OPEN / NOT ENFORCED**; externos/dinámicos: **UNKNOWN / OPEN**.
- P08 mapping: **RATIFICADO**; implementación/resolución CLI: pendiente.
- O7: **UNKNOWN / OPEN**; O8: **UNKNOWN**; O9: **PARTIAL**; E2/E3: **PARTIAL**.
- `authorization: NOT_EVALUATED`; commissioning/efectos protegidos **STOP**; NCS M0 **INCOMPLETO**.

No hubo cambios de runtime/tests/workflows, pruebas, CI, R1, Termux/POCO, stores, bootstrap, cleanup, readmisión ni efectos protegidos en esta corrección documental.


## 10. EJECUCIÓN DEL SIGUIENTE PASO — CROSSWALK B2/B3 (2026-11-29)

La reconciliación focalizada prevista en §8 ya se completó y quedó preservada en:
`BUILD/NCS_M0_B2_B3_RATIFIED_DECISIONS_TO_EVIDENCE_CROSSWALK_2026-11-29.md`, commit `174947d127e0d22f9f9186ff1fed837d60c02816`.

Conclusiones del crosswalk:
- B2: política APP-OWNER/FS-OWNER, R-OBJ/R-NAME y retención ratificadas; cleanup replacement-safe no demostrado. No se autoriza cleanup.
- B3: P05-C y O6/G5 definen UNKNOWN/BLOCKED y autoridad manual, pero falta enforcement durable observable por proceso nuevo, anti-reinitialization y evidencia crash/target.
- O1/O4/O5 GAP/UNKNOWN; O2 POLICY RATIFIED / ENFORCEMENT OPEN; O6 POLICY DECIDED / INCIDENT EVIDENCE PENDING.
- Ninguna familia evaluada ni la composición candidata satisface conjuntamente B2+B3. Mecanismo seleccionado: NONE.

**Siguiente unidad:** evaluación de suficiencia/no-suficiencia de la composición candidata, propiedad por propiedad, con contraejemplos residuales. Esta evaluación será documental y no elegirá arquitectura. Si el resultado sigue sin demostrar las propiedades, se registrará el límite como UNKNOWN/STOP y se pasará a la siguiente obligación M0 independiente que pueda avanzar sin R1 ni efectos protegidos.

El STATUS canónico registra la corrección de ratificación y este crosswalk en los commits `876a4aadfa3d8d7b7c7b8dfba0d8490533401469` y `cc19b31604abf33a98b88cc1a04c470e2429f240`. La rama sigue aislada; `main` y PR #110/#111 no se modificaron.

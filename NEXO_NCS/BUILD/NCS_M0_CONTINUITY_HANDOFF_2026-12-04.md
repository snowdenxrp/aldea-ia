## DELTA DE AUTORIZACIÓN — RAW-2 / NO DUPLICAR DOCUMENTOS (2026-12-06)

El propietario autoriza preparar la política RAW-2 y el cambio mínimo propuesto **solo bajo condición de no alterar el comportamiento ni afectar stores, datos, workflows o dispositivo**. Esta autorización no se interpreta como permiso para implementar cambios de runtime ni para habilitar persistencia, bootstrap, cleanup, readmission o efectos protegidos.

### Reconciliación con decisiones ya existentes
- No crear un documento nuevo: reutilizar este STATUS/handoff y los expedientes existentes.
- La política general de frontera `persistState()` opción B ya está ratificada en `NEXO_NCS/BUILD/NCS_M0_PERSISTENCE_PATH_POLICY_RATIFICATION_2026-10-26.md`: string nativo o URL `file:`, normalización única a ruta absoluta, rechazo de relativos/tipos/esquemas no admitidos y misma ruta para operaciones auxiliares. No volver a solicitar ni duplicar esa ratificación.
- El paquete LP-1…LP-6 de RAW-1 ya está ratificado en `NEXO_NCS/BUILD/NCS_M0_O7_RAW1_LUMINA_LAUNCH_POLICY_PROPOSAL_2026-12-06.md`; no confundirlo con RAW-2 (`NEXO_STATE_PATH` / world-state).
- P08 sigue OPEN / LAYOUT UNSELECTED. El candidato root→Continuity/Chronicle no está ratificado; la evidencia existente dice expresamente que no se deben aceptar rutas independientes ni fallback ambiental en el contrato normal, pero no autoriza aún el resolver/mapping.
- El delta de writer boundary del 2026-11-01 ya advierte que el lock cooperativo no es sandbox, fencing token ni protección TOCTOU contra un writer que manipule el filesystem.

### Política mínima a preparar (sin implementación)
1. Conservar el contrato de tipos de opción B ya ratificado; no cambiar `persistState()` ni su normalización por esta tarea.
2. Tratar `NEXO_STATE_PATH` como una interfaz de selección de destino, no como prueba de que el destino pertenece a Lúmina. La variable no debe poder seleccionar ni aliasar nombres reservados, stores, sidecars o namespaces protegidos de Nexo.
3. No inventar una ruta fija de producción ni una allowlist hasta que P08 ratifique root/mapping y exista prueba verificable de identidad física y separación. Una comparación textual de paths no resuelve symlinks/alias ni TOCTOU.
4. Mientras P08 no esté resuelto, no se cambia el destino actual ni se prohíbe globalmente el override de forma que rompa la simulación/fixtures existentes. La capacidad permanece documentada como RAW-2 UNKNOWN/OPEN; no se declara protegida.
5. El cambio mínimo futuro deberá ser fail-closed antes de I/O y preservar el uso aislado de tests mediante fixture/seam no expuesto como autoridad ambiental de producción. La forma concreta del seam queda para la autorización de implementación, después de revisar cobertura existente.
6. La validación futura será solo con sandbox temporal y centinelas; no apuntar a stores reales, no leer/escribir R1 y no ejecutar bootstrap/cleanup/readmission.

### No repetición y límites
No repetir la política opción B, el inventario de callers, la matriz P08 ni el inventario Termux ya existentes. No crear archivos nuevos ni duplicar propuestas. Esta nota no cambia código/tests/workflows ni CI y no convierte la autorización documental en D1 implementation authorization.

Gates: RAW-2 UNKNOWN/OPEN; O7 UNKNOWN/OPEN; P08 OPEN/LAYOUT UNSELECTED; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05 OPEN; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.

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

Esta nota supersede la sección histórica inicial que deja pendiente el CI final de modo C. El run #4641 ([47736651085](https://github.com/snowdenxrp/aldea-ia/actions/runs/47736651085)) terminó SUCCESS sobre el SHA exacto `ac01c1f31ac663a8f35b4cffbd6bf0f4afeba056`, rama `ncs-m0-p01g-template-interpolation-fix-2026-12-05`. Pasaron el job `tests`, `npm test`, el guard P01-G independiente y la regresión de limpieza temporal. El árbol probado contiene el blob de test `d3af7ed9cbbd6e6f9c3c15b47adfde88d5aaae23`; los cambios entre el fix y el SHA probado fueron documentales únicamente.

Este PASS se limita a esas verificaciones y no cierra O7, P07-C/B2/B3, P05, P09 ni M0. No autoriza cambios en `main`, PR #110, R1/Termux, stores reales ni efectos protegidos.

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

---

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

# NCS M0 continuity handoff — 2026-12-04

## Mission and authority boundary

The sole active mission remains closing Nexo Continuity System (NCS) M0 with admissible, verifiable evidence. Safe first, powerful later; M0 first.

Do not expand into M1, STEP 7 implementation, YubiKey implementation, broad redesign, Lúmina work, unrelated product work, commissioning, or protected effects. STEP 7 remains observe/propose only; Core admits, validates, and decides. Lúmina is separate and must not be auto-synchronized with Nexo.

The owner's V2.1 authorization permits bounded M0 code/tests/local-CI work only within its recorded scope. It does not authorize P07 V2.3, commissioning, protected-object operations, or protected effects. Keep `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN remains STOP. Documentation or local tests alone do not establish PASS. CI-VERIFIED applies only to the exact SHA whose CI evidence was verified.

## Mandatory continuity / non-repetition protocol

Before any new technical work, follow the owner's required navigation:
1. `NEXO_NCS/STATUS.md`
2. `NEXO_NCS/MASTER/README.md` and the applicable directive
3. `NEXO_NCS/CORE/README.md`
4. Latest handoff
5. The exact active BUILD task/checkpoint

Also read `OPERATIONS/NON_REPETITION_PROTOCOL.md` before work. Check the exact branch, HEAD, worktree status, and remote state before modifying anything. Do not repeat completed inspections or inventories; use their existing evidence and record only genuinely new findings.

The owner requires incremental preservation of relevant decisions, instructions, results, and continuity checkpoints in GitHub. Never claim saved, committed, pushed, or remotely verified unless the corresponding operation and verification actually succeeded. Keep local uncommitted work distinct from remote commits.

## Current workstream: P01-G tokenizer regex-literal correction

Repository: `snowdenxrp/aldea-ia`  
Worktree on the user's device: `~/aldea-ia-p01g-fix`  
Expected branch: `ncs-m0-p01g-f1-f3-correction-2026-11-30`  
Target file: `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`

The completed source inspection is recorded in:
`NEXO_NCS/BUILD/P01G_TOKENIZER_REGEX_COVERAGE_INSPECTION_2026-12-01.md`.

Do not repeat the F1–F3 source inspection. The inspection established that the tokenizer had no regex-literal branch and that `specifiers()` and `hasComputedLoader()` consume its tokens directly. The narrowly scoped correction is to recognize regex literals conservatively in `tokenize()`, emit an opaque `regex` token, honor escaped delimiters and character classes, consume flags, and retain division and `/=` as operators when lexical context requires. Do not implement a complete JavaScript parser. Ambiguous or unsupported malformed constructs must fail closed rather than create false allowed imports.

Required focused regression cases:
- `/'/g` (apostrophe inside regex)
- escaped slash, e.g. `/\\//`
- slash and quote characters inside a character class
- flags after closing delimiter
- arithmetic division remains an operator
- existing F1, F2, F3, static imports, literal dynamic/CommonJS loaders, and computed-loader fail-closed behavior remain intact

### Last verified local and remote state — 2026-12-04

Local Termux worktree: `~/aldea-ia-p01g-fix`.
Branch: `ncs-m0-p01g-f1-f3-correction-2026-11-30`.
Local HEAD reported by the owner: `2213084ed284a03318f7418e4ff165ba9ce89aa3`.
At the time of the local inspection, only `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs` was modified; `git diff --stat` reported 86 insertions. The local `origin` tracking ref showed `224bf10e...`, but this was stale relative to the actual GitHub branch.

GitHub API comparison established that local commit `2213084e...` is an ancestor of the actual remote branch; the remote had advanced through the documentation commits and was at `4cff9448bccb76a0dd927d4b4c61795007817412` before the code checkpoint. The code/test update was committed on that current remote branch as:
- Commit: `890195980ceac813b4ae7cccd07136589f842250`.
- File: `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`.
- Blob: `a5e5d2e6ec1ed17d6b561471ca68a3075c9f0265`.
- The branch was compared against this commit and returned `identical` (ahead 0 / behind 0).

The remote code update preserves the reviewed 86-line patch: `canStartRegex(tokens)`, the regex-literal token branch in `tokenize()`, and the regex regression fixture. The local Termux worktree has not yet been synchronized or byte-for-byte compared with the new remote blob. Do not reset, restore, pull, or overwrite the local file until its content hash is compared with the remote blob and the user-visible local state is rechecked.

### Local validation actually reported by the owner

- `node --check tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`: PASS, `NODE_CHECK_EXIT=0`.
- `git diff --check`: PASS, `DIFF_CHECK_EXIT=0`.
- Focused test `node tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`: PASS, `P01G_TEST_EXIT=0`; output: `P01-G no-bypass architecture guard passed for canonicalized static, literal-dynamic, and literal CommonJS imports across all declared product roots.`
- The full test suite and surrounding tests were NOT run in this checkpoint.
- No CI status/check-run was reported for code SHA `890195980ceac813b4ae7cccd07136589f842250`; the combined commit status was empty. Three workflow runs returned for the push event, but they were not the P01-G deterministic test workflow and must not be treated as validation of this guard.

Do not transfer earlier CI results for other SHAs to `89019598...`. P01-G is locally focused-test validated on the user's Termux worktree, but exact-SHA CI and broader validation remain pending.

## Global M0 gate snapshot — conservative

The last recorded gate picture remains:
- NCS M0: INCOMPLETE / not closed.
- P07-C: UNKNOWN / BLOCKING.
- P05: OPEN; P05-C policy ratified, but P05 closure not established.
- P09: OPEN / UNKNOWN.
- O7 active; O8 UNKNOWN; O9 PARTIAL.
- E2/E3 PARTIAL.
- P08 decision recorded; implementation pending.
- C3/G2 closed by the recorded nlink rule checkpoint `87decf9ec993b24f88ab2fb38bdeb117f458df3a`.
- R1 constraints remain Android sandbox, private Termux HOME, manual foreground, no root. Do not initiate a new R1 window or interact with the protected object absent the specific required authorization.
- `authorization: NOT_EVALUATED`; commissioning and protected effects STOP.

Preserve the recorded rule that any nlink modification affecting the protected inode is an effect, including removing a hardlink owned by the operator. Ambiguous protected-object role remains UNKNOWN/BLOCKED.

## Device / environment context (reference only; re-capture before relying on current state)

Previously recorded R1 environment: POCO X7 Pro 2412DPC0AG / rodin; Android 16 API 36; HyperOS fingerprint previously captured as OS3.0.304.0.WOJMIXM; Dimensity 8400-Ultra; Termux F-Droid 0.119.0-beta.3 (code 1022); Node 26.4.0; Git 2.55. Recorded syscall context: UID 10378, SELinux `untrusted_app_27`, capabilities zero, seccomp mode 2/filter 1. Tool availability limitations were recorded; do not assume the environment remains unchanged without recapture.

## Instruction the owner said was omitted — now supplied and resolved

The owner supplied the previously missing instruction. Its scope was strictly limited to repairing the regression fixture in `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`; the tokenizer was to remain untouched. The two intended repairs were:
1. Remove the surplus backslash before template-literal delimiters in the regex fixture.
2. Reduce the duplicated backslash in the escaped-slash fixture from `\\//` to `\//` in the JavaScript source representation.

The owner-supplied repair instruction, including its original command, is preserved here. It isolates the text between `// Regex literals are opaque tokens:` and `function specifiers(source) {`, and is intended to change only the fixture:

```bash
cd ~/aldea-ia-p01g-fix || exit 1

node --input-type=module <<'NODE'
import fs from "node:fs";

const file = "tests/nexo/p01g-continuity-no-bypass-guard.test.mjs";
const source = fs.readFileSync(file, "utf8");
const bs = String.fromCharCode(92);

const start = source.indexOf("// Regex literals are opaque tokens:");
const end = source.indexOf("function specifiers(source) {", start);

if (start < 0 || end < 0) {
  throw new Error("STOP: regression block not found");
}

let block = source.slice(start, end);

if (block.split(bs + "`").length - 1 !== 4) {
  throw new Error("STOP: unexpected template delimiter count");
}

if (block.split(bs + bs + "//").length - 1 !== 2) {
  throw new Error("STOP: unexpected escaped-slash count");
}

block = block.replaceAll(bs + "`", "`");
block = block.replaceAll(bs + bs + "//", bs + "//");

fs.writeFileSync(
  file,
  source.slice(0, start) + block + source.slice(end)
);

console.log("REPAIR COMPLETE: regression fixture only");
NODE
```

The owner then had to run:

```bash
node --check tests/nexo/p01g-continuity-no-bypass-guard.test.mjs
sed -n '187,208p' tests/nexo/p01g-continuity-no-bypass-guard.test.mjs
```

The instruction explicitly prohibited running the full test battery or committing before the fixture had first been inspected. The original script's `!== 4` precondition was incorrect for the observed block; the read-only count was six, so that original script stopped without writing. The corrected execution used six as the expected delimiter count and retained two as the escaped-slash count.

**Correction discovered while following the instruction:** the supplied script expected four escaped backticks, but the actual block contained six. A read-only diagnostic reported `ESCAPED_BACKTICKS: 6` and `DUPLICATED_ESCAPED_SLASHES: 2`. The original script therefore stopped before writing. The repair was safely repeated with the precondition corrected from six? No: the original expected count was four; the actual and accepted count was six. The corrected script changed the expected escaped-backtick count from four to six, retained the expected count of two duplicated escaped-slash sequences, and then replaced only those sequences inside the regression block. It printed `REPAIR COMPLETE: regression fixture only` and `TOKENIZER: untouched`.

**Verified resulting fixture excerpt:**

```js
const regexFixture = String.raw`const apostrophe = /'/g;
const escapedSlash = /\//;
const classSlashQuote = /[/'"]+/giu;
const ratio = left / right;`;
const regexFixtureTokens = tokenize(regexFixture);
assert.deepEqual(
  regexFixtureTokens.filter(token => token.type === "regex").map(token => token.value),
  ["/'/g", String.raw`/\//`, `/[/'"]+/giu`],
  "regex literals must preserve apostrophes, escaped slashes, character classes, and flags"
);
```

The focused syntax check and fixture excerpt were returned by the owner before the focused P01-G guard test was run. The owner then ran the focused test and it passed. This completes the omitted instruction's requested fixture repair and focused verification; it does not close P01-G or NCS M0.

### Continuity constraints / next action

1. Do not repeat the completed F1–F3 source inspection or fixture diagnosis.
2. First inspect the current local branch, HEAD, worktree status, and actual remote ref. The local `origin` tracking ref was stale; GitHub API verification is authoritative for the remote branch state recorded above.
3. Compare the local target file's Git blob hash (`git hash-object tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`) with remote blob `a5e5d2e6ec1ed17d6b561471ca68a3075c9f0265` before any local synchronization. Do not discard the local patch.
4. After safe synchronization and review, run the relevant surrounding tests and repository-required broader test path; then obtain exact-SHA CI for the code/test commit. Keep P09 and other global gates unchanged.
5. Preserve `authorization: NOT_EVALUATED`, protected effects STOP, UNKNOWN-STOP, P07-C UNKNOWN/BLOCKING, P05 OPEN, P09 OPEN/UNKNOWN, E2/E3 PARTIAL, and NCS M0 INCOMPLETE.
## Next-chat opening procedure

1. State that the objective is still M0 closure with verifiable evidence.
2. Read the mandatory protocol and navigation files listed above.
3. Inspect the branch's actual current remote HEAD and the local Termux branch/worktree; distinguish any documentation-only remote checkpoint from the uncommitted tokenizer patch.
4. Confirm whether the fixture repair completed. Do not repeat F1–F3 inspection.
5. Continue the narrow P01-G tokenizer correction and its regressions, then verify tests and exact-SHA CI as applicable.
6. Preserve every meaningful result/decision incrementally in GitHub and verify the exact remote commit before calling it saved.
7. Do not promote any gate or declare M0 closed without its required evidence and exact-SHA verification.

This handoff records continuity; it does not itself close a gate, authorize new protected actions, or claim that the pending local tokenizer patch is validated.


---

## DELTA — CIERRE DE SESIÓN / CONTINUIDAD P01-G LOCAL VS REMOTO (2026-12-04)

### Evidencia recibida del propietario en Termux

Worktree: `~/aldea-ia-p01g-fix`.
Rama reportada: `ncs-m0-p01g-f1-f3-correction-2026-11-30`.

Salida de `git status --short --branch`:

```text
## ncs-m0-p01g-f1-f3-correction-2026-11-30...origin/ncs-m0-p01g-f1-f3-correction-2026-11-30 [ahead 1]
 M tests/nexo/p01g-continuity-no-bypass-guard.test.mjs
```

El propietario también proporcionó:
- `git show --stat --oneline 89019598`: commit `890195980ceac813b4ae7cccd07136589f842250`, mensaje `test(nexo): cover regex literals in P01-G tokenizer`, un archivo, 84 inserciones.
- `git show --format=fuller --no-ext-diff 89019598 -- tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`: confirma que el commit contiene la cobertura de regex descrita en el checkpoint anterior.
- `git diff --no-ext-diff --unified=5 FETCH_HEAD -- tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`: el fragmento entregado muestra dos líneas en blanco adicionales locales, una después de `canStartRegex()` y otra después del bloque de pruebas `regexFixture`; el índice remoto mostrado por el diff comienza en blob `a5e5d2e6...`. No se informó otra diferencia en la salida compartida.
- `git ls-tree -r --name-only FETCH_HEAD NEXO_NCS/BUILD`: confirma que el árbol consultado incluye `NCS_M0_CONTINUITY_HANDOFF_2026-12-04.md`, los informes P01-G de diagnóstico/cobertura regex, los checkpoints R-TEST-09/10/11 y el conjunto histórico de BUILD. La salida fue extensa; no constituye lectura del contenido de todos esos documentos.
- No se entregó en esta sesión el HEAD local completo ni el SHA exacto de FETCH_HEAD. No inferirlos.

### Verificación remota realizada durante esta sesión

Se consultó GitHub para la rama `ncs-m0-p01g-f1-f3-correction-2026-11-30`:
- El commit `890195980ceac813b4ae7cccd07136589f842250` sí está contenido en la rama remota.
- Comparación GitHub: base `890195980ceac813b4ae7cccd07136589f842250`, head rama `ncs-m0-p01g-f1-f3-correction-2026-11-30`; resultado `ahead`, `ahead_by=5`, `behind_by=0`. Los cinco commits posteriores modifican únicamente `NEXO_NCS/BUILD/NCS_M0_CONTINUITY_HANDOFF_2026-12-04.md` y `NEXO_NCS/STATUS.md`.
- Se leyeron en la rama remota los documentos de navegación `NEXO_NCS/MASTER/README.md`, `NEXO_NCS/CORE/README.md`, el protocolo `NEXO_NCS/OPERATIONS/NON_REPETITION_PROTOCOL.md`, `NEXO_NCS/BUILD/README.md`, el handoff vigente y los dos informes de inspección/diagnóstico regex.
- El protocolo de no repetición se identifica dentro del propio documento como propuesta documental en PR #111, no integrada en la rama canónica. Se usa aquí como regla de continuidad operativa sin afirmar que PR #111 esté integrado.
- La directiva de navegación confirmada es STATUS → MASTER/README + directiva estratégica → CORE/README → handoff → BUILD/tarea. No repetir la inspección del tokenizer ni las auditorías ya registradas.

### Estado técnico al pausar

**Confirmado por las salidas del propietario:**
- El commit `89019598...` existe y contiene el test guard con el soporte de regex literal y su fixture.
- El worktree local tiene una modificación pendiente en el mismo archivo.
- El branch local aparece `ahead 1` respecto de su tracking ref local `origin/ncs-m0-p01g-f1-f3-correction-2026-11-30`; esto no demuestra que la tracking ref esté actualizada.
- La comparación entregada contra `FETCH_HEAD` muestra las dos líneas en blanco indicadas; el contenido local no es byte-a-byte idéntico al blob remoto si esas diferencias están presentes.
- En la sesión anterior el propietario informó PASS para `node --check`, `git diff --check` y el test focalizado P01-G. No se ejecutaron en esta entrega ni se debe transferir esos resultados a otro SHA.

**No demostrado / pendiente:**
- SHA exacto del HEAD local actual y SHA exacto de FETCH_HEAD.
- Hash actual del archivo local mediante `git hash-object`.
- Si las dos líneas en blanco son las únicas diferencias byte-a-byte.
- Si el commit local `89019598...` es el único commit local no presente en la tracking ref; no confiar en `origin/ncs-m0-p01g-f1-f3-correction-2026-11-30` sin actualizar/verificar la referencia.
- Sincronización local con el remoto actual.
- Batería completa, tests circundantes y CI exact-SHA para el estado de código aplicable.
- Revisión adversarial independiente posterior al último cambio, si la matriz de aceptación vigente la exige.

### Instrucciones obligatorias para el próximo chat

1. Objetivo invariable: cerrar NCS M0 solo con evidencia verificable; estado global **M0 INCOMPLETE**.
2. Antes de actuar, navegar por las rutas físicas verificadas y consultar el handoff vigente. No repetir F1–F3, la inspección de las secciones 1–420, el diagnóstico de regex, ni el inventario de BUILD.
3. En `~/aldea-ia-p01g-fix`, primero obtener y registrar sin modificar nada:
   `git status --short --branch`, `git rev-parse HEAD`, `git rev-parse FETCH_HEAD`, `git rev-parse origin/ncs-m0-p01g-f1-f3-correction-2026-11-30`, `git log --oneline --decorate -5`, `git diff --no-ext-diff --unified=3 FETCH_HEAD -- tests/nexo/p01g-continuity-no-bypass-guard.test.mjs` y `git hash-object tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`.
4. Comparar el hash local con el blob remoto confirmado en el commit `89019598...` (`a5e5d2e6ec1ed17d6b561471ca68a3075c9f0265`) y recuperar/confirmar el HEAD real de la rama remota. No confiar en tracking refs obsoletas.
5. **No** ejecutar `reset`, `restore`, `checkout` sobre el archivo, `pull`, `stash`, ni sobrescribir el archivo hasta demostrar el delta exacto y decidir con el propietario cómo preservar la modificación local. Las dos líneas en blanco no justifican por sí solas una operación destructiva.
6. No realizar todavía cambios de código ni nuevos commits en el worktree local. Primero reconciliar el estado local/remoto de forma no destructiva.
7. Después de sincronización segura, continuar solo con validación focalizada y tests circundantes pertinentes; obtener CI ligado al SHA exacto antes de elevar cualquier claim. No transferir CI de otros SHAs.
8. Preservar decisiones y evidencias en GitHub incrementalmente; verificar el commit remoto exacto después de cada actualización. Mantener claro qué cambios son documentales y cuáles son código/tests.
9. No avanzar a M1, implementación STEP 7, YubiKey, commissioning, efectos protegidos, rediseño amplio ni Lúmina. Mantener `authorization: NOT_EVALUATED`, protected effects STOP y UNKNOWN-STOP.
10. Gates conservadores sin promoción: P07-C UNKNOWN/BLOCKING; P05 OPEN (P05-C policy ratified no equivale a cierre); P09 OPEN/UNKNOWN; O7 active; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 decision recorded/implementation pending; C3/G2 closed bajo la regla nlink registrada; NCS M0 INCOMPLETE.

**DO-NOT-REPEAT:** diagnóstico del literal regex, diseño/implementación de `canStartRegex(tokens)`, scanner de regex y fixture, corrección de delimitadores/slashes del fixture, F1–F3, inspección fuente ya documentada, lectura masiva del árbol BUILD. Reabrir solo ante delta verificable de SHA, nueva superficie concreta, test/CI contradictorio ligado a SHA o nueva decisión explícita del propietario.

## DELTA — FAST-FORWARD LOCAL RECUPERADO Y P01-G FOCUSED PASS (2026-12-04)

**Verificación remota directa:** la rama `ncs-m0-p01g-f1-f3-correction-2026-11-30` fue comparada contra `c0482758c0819137be9a371a13ba8f8e5ec8253a`; GitHub devolvió `identical`, `ahead_by=0`, `behind_by=0`. El HEAD remoto de la rama es, por tanto, `c0482758c0819137be9a371a13ba8f8e5ec8253a`.

**Evidencia local proporcionada por el propietario en Termux:**
- Fast-forward completado desde `2213084ed284a03318f7418e4ff165ba9ce89aa3` hasta `c0482758c0819137be9a371a13ba8f8e5ec8253a`; se incorporaron 12 commits, sin merge commit ni reescritura de historial.
- `git status --short --branch` quedó limpio y alineado con la rama de seguimiento, sin `ahead/behind`.
- `node --check tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`: PASS.
- `node tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`: PASS; salida: `P01-G no-bypass architecture guard passed for canonicalized static, literal-dynamic, and literal CommonJS imports across all declared product roots.`
- El blob del test en el HEAD remoto es `a5e5d2e6ec1ed17d6b561471ca68a3075c9f0265`.

**Reconciliación:** el bloqueo del primer fast-forward se debió a que el índice local conservaba el blob anterior `c7320939...` mientras el archivo de trabajo ya contenía `a5e5d2e6...`. Se hizo `git add` únicamente del test después de comprobar que el archivo coincidía con el blob remoto; la comparación staged contra la rama remota quedó vacía. El fast-forward posterior terminó correctamente.

**Límites:** la evidencia es de sintaxis y prueba focalizada local sobre el checkout verificado en `c0482758...`. No se ejecutaron la batería completa ni tests circundantes. No se verificó CI exact-SHA para `c0482758...` ni se debe inferir de otros SHAs. No declarar P01-G cerrado ni transferir CI de otro commit.

**Siguiente acción:** continuar desde el siguiente gap registrado en el handoff y los documentos BUILD existentes; no repetir F1–F3, el diagnóstico del tokenizer, la reparación del fixture ni la sincronización local/remota ya completada. Antes de nuevas modificaciones, volver a comprobar rama/HEAD/worktree. Mantener NCS M0 INCOMPLETE y todos los gates conservadores sin promoción.

## DELTA — FAST-FORWARD DOCUMENTAL LOCAL CONFIRMADO (2026-12-04)

El propietario confirmó en Termux:
- Rama: `ncs-m0-p01g-f1-f3-correction-2026-11-30`.
- Estado previo: HEAD local `c0482758c0819137be9a371a13ba8f8e5ec8253a`; FETCH_HEAD `c5a46430a5c889f42b672b685921b76ad35f12cf`; worktree limpio; relación antecesor confirmada.
- `git merge --ff-only FETCH_HEAD` completado correctamente.
- HEAD local final: `c5a46430a5c889f42b672b685921b76ad35f12cf`; worktree final `CLEAN`.
- Fast-forward: 2 archivos documentales, 36 inserciones; commits superiores `c5a46430` y `79c2e08d`.
- GitHub confirmó HEAD remoto `c5a46430a5c889f42b672b685921b76ad35f12cf`, sin divergencia respecto de `c0482758...`. STATUS y este handoff fueron recuperados desde ese HEAD.

**No repetir:** comprobación de rama/limpieza/ancestría previa, fast-forward documental ni lectura de los mismos dos commits. No hubo cambios de código ni re-ejecución del test P01-G en esta sincronización.

**Límites vigentes:** el PASS focalizado P01-G es evidencia local previamente reportada sobre el checkout `c0482758...`; no equivale a batería completa, tests circundantes ni CI exact-SHA. No transferir CI de otros SHAs. P01-G no se declara CLOSED; NCS M0 sigue INCOMPLETE. Conservar P07-C UNKNOWN/BLOCKING, P05 OPEN, P09 OPEN/UNKNOWN, O7 active, O8 UNKNOWN, O9 PARTIAL, E2/E3 PARTIAL, P08 implementation pending, `authorization: NOT_EVALUATED`, commissioning/protected effects STOP y UNKNOWN-STOP.

**Siguiente acción:** continuar desde el siguiente gap técnico M0 ya registrado, reutilizando los diagnósticos y decisiones existentes. No repetir F1–F3, la reparación del fixture ni la sincronización recién completada. Antes de editar, verificar nuevamente rama/HEAD/worktree y usar solo la autorización M0 vigente.



## DELTA — P01-G RECONCILIACIÓN LOCAL/REMOTA Y VALIDACIÓN EXACT-SHA (2026-12-05)

**Evidencia del propietario (Termux):** branch `ncs-m0-p01g-f1-f3-correction-2026-11-30`; HEAD `1207d091637bc781879a6c15154f0f8fdfbb4652`; sin paths modificados en `git status --short --branch`; tracking ref local reportó `ahead 4`; blob del test `a5e5d2e6ec1ed17d6b561471ca68a3075c9f0265`.

**Comprobación GitHub:** compare de HEAD local contra rama remota real = `identical`, ahead 0 / behind 0; blob remoto del test = `a5e5d2e6ec1ed17d6b561471ca68a3075c9f0265`. La tracking ref `origin` es obsoleta. No hacer operaciones de sincronización por el `ahead 4`.

**Integridad de correcciones previas:** el guard actual conserva R-TEST-10/11 mediante tokenización (comentarios descartados como trivia), resolución URL de archivo y fixtures de regresión para comentarios, query/fragment y percent-encoding. No volver a inspeccionar ni restaurar el código del commit antiguo `412a062...`; sus correcciones ya están representadas en la versión actual.

**CI:** HEAD `1207d091...` es documental y no tiene runs/status asociados. Workflow `.github/workflows/nexo-deterministic-tests.yml`, blob `16c855ad89850a37a1131156f8bddddb86bbedb8`, admite `workflow_dispatch`; el push filter no incluye esta rama. Próxima acción: disparar manualmente el workflow en esta rama y exigir `head_sha=1207d091...`, con éxito de `npm test`, guard P01-G independiente y bounded temporary cleanup. Aún no se ejecutó en este checkpoint.

No se repiten tokenizer, fixtures, F1–F3, R-TEST-10/11 ni reconciliación de refs. No se cambia código ni se altera el worktree. P01-G permanece OPEN hasta CI exact-SHA y cumplimiento de los demás criterios; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05 OPEN; NCS M0 INCOMPLETE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP.


## DELTA — P01-G TEMPLATE INTERPOLATION: HALLAZGO Y REVISIÓN PENDIENTE (2026-12-05)

Se añadió §7 al documento existente `BUILD/NCS_M0_P01G_RTEST10_RTEST11_LITERAL_IMPORT_SCANNER_GAPS_2026-11-30.md`: la rama tokenizer `tokenize()` (guard blob `a5e5d2e6...`, código/tests SHA `890195980ceac813b4ae7cccd07136589f842250`, líneas 163–173) trata todo template literal como token opaco y no inspecciona `${...}`. Por ello, loaders dentro de sustituciones pueden quedar invisibles para `specifiers()` y `hasComputedLoader()`. Ejemplos: `import("./module.mjs")` y `import(target)` dentro de `${...}`. Es una brecha potencial del guard, no evidencia de caller productivo.

CI run `47481071757` está verificado en SHA exacto `d59e2b14...`; compare confirma que los commits desde el código/tests SHA `89019598...` hasta `d59e2b14...` y el HEAD actual `53c41988...` son solo cambios documentales. No volver a ejecutar F1–F3, regex fixture, R-TEST-10/11 ni CI sin nueva modificación de código/tests o contradicción.

Se preparó `BUILD/NCS_M0_P01G_EXACT_SHA_ADVERSARIAL_REVIEW_REQUEST_2026-12-05.md` para revisión independiente exact-SHA. La solicitud antigua R-TEST-10/11 apuntaba a `412a062...` y no satisface la revisión del código actual. El análisis presente es preliminar y no sustituye la revisión externa designada. El checkpoint de corrección limita esta rama a F1–F3: no ampliar implementación hasta delimitar expresamente el nuevo alcance.

**Siguiente acción única:** obtener y adjudicar la revisión independiente del SHA/guard exactos indicados en la nueva solicitud; mantener P01-G OPEN hasta resolver sus criterios restantes. Sin cambios de código, tests, CI, dispositivo ni efectos protegidos. Gates globales sin cambio; NCS M0 INCOMPLETE.



## DELTA — P01-G SECOND REVIEW ADJUDICATED; E1–E8 ASSERTIONS STRENGTHENED (2026-12-05)

- Independent reviewer Claude returned **REQUEST CHANGES** on exact code/test SHA `d347443639cfb62a257c437dbe01944ce343b822` (base `1322a8e8a4a0ff4964c11f242c0f8a9b4f75d94c`). Review found E1–E8 used `assert.throws(fn, undefined)`, which accepts any exception and does not lock the expected lexical failure.
- Claude independently executed the focused guard on both base and target exports (Node v22.23.5): both exited 0. It separately probed E1–E8, R–U, H-3 and H-4, and used two scratchpad scanner mutants to test R–U sensitivity. It did **not** execute full `npm test` or CI.
- Confirmed reported E1–E8 messages: E1 template literal; E2 template interpolation; E3 JavaScript string literal; E4 block comment; E5 regex literal; E6 template interpolation; E7 template literal; E8 template interpolation.
- Minimal code/test correction committed on this isolated branch: `40abc93d57d672afaabffeb398b37ed4a8e7b899`; test blob `aca865e7fdc13f2375fb46cc1c9db775e7e22dca`. Each E1–E8 assertion now matches its expected lexical error message. No runtime, workflow, dependency, or production caller changed.
- GitHub read-back verified the branch file has the new blob and exact assertion block. This is a remote content/commit verification, **not** test execution.
- R–U, H-2, H-3, H-4 and regression conclusions from Claude are retained. H-3 remains pre-existing and unchanged; H-4 remains fail-closed by propagated RangeError at the observed depth. Do not reopen these items without new contradictory evidence.
- **Current disposition:** P01-G OPEN; second review applies to old SHA `d3474436...`, not the new SHA. Request a narrow follow-up review of `40abc93...` covering the E1–E8 expected-error assertions and confirming no collateral diff. Then execute the focused guard and required broader suite on the corrected exact SHA, followed by applicable exact-SHA CI. Do not claim tests/CI passed until actually observed.
- NCS M0 remains INCOMPLETE. P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 active; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 implementation pending; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP. M0-only; no M1, STEP 7, YubiKey, commissioning, or protected effects.




## DELTA — P01-G FOLLOW-UP REVIEW APPROVED (2026-12-05)

Claude's narrow follow-up review of exact SHA `40abc93d57d672afaabffeb398b37ed4a8e7b899` (test blob `aca865e7fdc13f2375fb46cc1c9db775e7e22dca`) returned **APPROVE for the E1–E8 assertion-specificity observation only**. All eight regexes matched the actual tokenizer messages in a probe; a negative control with a deliberately wrong pattern was rejected; the focused guard on an export of this exact commit exited 0. The diff was limited to the E1–E8 assertion block and documentation. R–U were not re-executed in this narrow follow-up; their prior review evidence remains unchanged. Full `npm test` and CI were not run.

This resolves the second-review request for E1–E8. It does **not** close P01-G. Next, execute the focused guard and required broader suite on exact code/test SHA `40abc93...`, then obtain applicable exact-SHA CI. Do not transfer CI from adjacent SHAs or infer test execution from GitHub blob verification. NCS M0 remains INCOMPLETE; all gates and safety boundaries remain unchanged.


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


## DELTA DE CONTINUIDAD — P07-C / O7 RECONCILIADOS; P01-G CI EXACT-SHA (2026-12-06)

### Punto de control CI
- Run 47587724371 (#4636), `workflow_dispatch`, branch `ncs-m0-p01g-template-interpolation-fix-2026-12-05`, exact SHA `58c8683df8d28b72164e1826195ef16a23cb49d2`: job `tests`, `npm test`, guard P01-G independiente y bounded temporary cleanup SUCCESS.
- Compare `40abc93d57d672afaabffeb398b37ed4a8e7b899` → `58c8683df8d28b72164e1826195ef16a23cb49d2`: 11 ahead / 0 behind; solo cuatro archivos documentales, ningún código/test/workflow. No repetir estas pruebas ni comparación salvo nuevo SHA/contradicción. PASS limitado a este set; no cierra M0 ni P09 y no resuelve por sí solo la adjudicación global del gate P01-G.

### Reconciliación P07-C/O7 reutilizada
- Perímetro O7/P07 ratificado por el propietario el 2026-11-27: Continuity primario; locks/coordinación; temporales/publicación/reemplazo; root/namespace relevante; Chronicle separado pero protegido contra interferencia/colisiones. No volver a preguntar ni redefinir el perímetro. La ratificación no selecciona mecanismo ni ratifica P07 V2.3.
- O7: RAW-1 (`scripts/assistants.mjs`) es escritor estático condicional vía `NEXO_LUMINA_MEMORY_PATH`; si apunta al Continuity parseable, escribe directamente sin admisión Nexo visible. Runtime R1 NOT OBSERVED; enforcement/exclusión NOT DEMONSTRATED. `npm run assistants` es launch surface; default `.lumina-assistant-memory.json`; workflow Lúmina inspeccionado no establece override y está fuera de R1. Captura Termux UNSET es puntual, no prueba global. RAW-2 path configurable, pero overwrite del Continuity existente por caller inspeccionado NOT DEMONSTRATED por `loadStateStrict()` previo. No repetir censo P09 ni captura previa.
- P09 y O7 son universos distintos: callers/imports vs todos los writers/affectors. O7 UNKNOWN/OPEN; P09 OPEN/UNKNOWN; no claim universal.
- B2 P07-C: cleanup por path tras token check; sin identidad atómica entre objeto validado y eliminado; test existente no cubre reemplazo entre check y rm. CONTRADICTED-CODE/GAP.
- B3: marcador `lockReleaseFailures` process-local; test persistente same-process; sin prueba de proceso nuevo tras crash/restart observando BLOCKED durable. Ausencia/ENOENT puede limpiar marcador local en seams observados. CONTRADICTED-CODE/GAP.
- Reconocer cobertura parcial existente (owner malformed/oversized, stale lock, contender, cleanup retry, persistencia vs handoff), pero no convertirla en PASS B2/B3 ni afirmar que no hay tests. No son pruebas fsync/power-loss.
- P05-C ratificada; P05 OPEN. O1/O4/O5 GAP/CONTRADICTED-CODE; O6 GAP; O9 PARTIAL; O8 UNKNOWN. B2/P01-B = decisión C (no seleccionar todavía) en el registro de decisiones es distinta de B2 cleanup replacement-safe de P07-C; no confundirlas.
- P07 V2.2 es base propuesta; V2.3 delta no ratificada. No seleccionar primitiva ni diseñar marker/lock hermano/tombstone/epoch/daemon/journal por inferencia.

### Próxima acción única
Reconciliar superficie de configuración RAW-1 con el procedimiento de lanzamiento R1, sin repetir inventario P09, captura Termux anterior ni barrido lock/release del snapshot `d8b5ca8`. Cualquier observación R1 debe ser nueva, invocation-bound y expresamente autorizada; esta delta documental no autoriza ejecutarla. B2/B3 permanecen bloqueados hasta decisión y autorización aplicables.

### Estado y límites
P07-C UNKNOWN/BLOCKING; P05-C RATIFICADA / P05 OPEN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; P09 OPEN/UNKNOWN; E2/E3 PARTIAL; P08 implementation pending; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE. M0-only; no M1, STEP 7, YubiKey, commissioning, device operations or protected effects.


## DELTA — PROPUESTA RAW-1 / POLÍTICA DE LANZAMIENTO LÚMINA (2026-12-06)

**Artefacto:** `NEXO_NCS/BUILD/NCS_M0_O7_RAW1_LUMINA_LAUNCH_POLICY_PROPOSAL_2026-12-06.md` — commit `9751afd954d72734b240db113596716ec60c6933`.

- Propuesta pendiente de ratificación, no implementación. LP-1…LP-6 plantean retirar `NEXO_LUMINA_MEMORY_PATH` como configuración productiva, fallar temprano si se hereda, fijar un destino Lúmina canónico aprobado por P08 y aplicar guard en el entrypoint real para cubrir invocación directa, npm y workflow.
- Evidencia fuente y blobs, test actual que usa override para fixtures, workflow actual y criterios LP-T1…LP-T10 están registrados íntegramente en el artefacto. No repetir esas lecturas sin delta de blob/commit.
- El path canónico exacto queda deliberadamente SIN DECIDIR hasta reconciliar el mapping root→stores P08; no inferir que el default actual es seguro por su nombre o path aparente.
- No se modificó código, tests, package ni workflow; no hubo ejecución local/CI/R1 ni I/O de stores. La autorización de preparar propuesta no se interpreta como autorización automática para implementar.
- RAW-1 static conditional writer confirmado; uso R1 no observado; enforcement no demostrado; O7 UNKNOWN/OPEN. P09 OPEN/UNKNOWN. P07-C UNKNOWN/BLOCKING; B2/B3 sin cambio. P05-C ratificada / P05 OPEN. M0 INCOMPLETE; `authorization: NOT_EVALUATED`; protected effects/commissioning STOP.
- **Siguiente acción única:** adjudicar LP-1…LP-6 y resolver el destino canónico Lúmina conforme a P08; después, y solo dentro de autorización M0 aplicable, preparar el cambio mínimo y sus pruebas.


## DELTA — CONTINUIDAD RAW-1 / P08: DESTINO LÚMINA SIGUE SIN DECISIÓN (2026-12-06)

### Evidencia P08 reutilizada — no repetir
- Rama: `ncs-m0-p01g-template-interpolation-fix-2026-12-05`; HEAD verificado antes de este checkpoint: `e3c06c942c791fcf1418ba6004ae382c8041cfc2`.
- P08: `NEXO_NCS/BUILD/NCS_M0_P08_ROOT_TO_STORE_MAPPING_AND_CHRONICLE_INIT_RECONCILIATION_2026-11-07.md`, blob `1ced1d0d9c435db9d224a5d347e16ea0d89af237`. Estado explícito OPEN / LAYOUT UNSELECTED / NO LAYOUT RATIFIED.
- P08 solo trata Continuity/Chronicle. La pareja `<root>/.nexo-continuity.json` + `<root>/.nexo-chronicle.json` es candidata no ratificada. No define ruta para `.lumina-assistant-memory.json`.
- Separación de stores: `NCS_M0_CONTINUITY_MIGRATION_AND_STORE_SEPARATION_2026-10-24.md`, blob `503fb64dedc999c0ac0f386de798dd3cce65b8f6`; mantiene Lúmina separada de Continuity, sin seleccionar ubicación física de la memoria Lúmina.

### Dictamen y próximo paso
- No existe base documental para inferir que HOME, el default actual o un subdirectorio particular sea el destino canónico de memoria Lúmina.
- LP-2 de la propuesta RAW-1 queda BLOCKED hasta una decisión explícita de namespace/path compatible con Nexo/Lúmina. LP-1…LP-6 siguen sin ratificación; no implementar por inferencia.
- No se repiten inventarios RAW-1/P09, lectura de writers, captura Termux ni barridos de locks. No se ejecutaron runtime/tests/CI/Termux ni I/O de stores en esta continuación.
- Próxima acción única: resolver documentalmente con el propietario el namespace/path canónico de Lúmina y la ratificación LP-1…LP-6; después reevaluar si la autorización M0 cubre el cambio mínimo. La observación R1 requiere autorización separada.

### Gates
P08 OPEN / LAYOUT UNSELECTED; O7 UNKNOWN/OPEN; RAW-1 STATIC CONDITIONAL WRITER CONFIRMED, R1 USE NOT OBSERVED, ENFORCEMENT NOT DEMONSTRATED; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05-C RATIFICADA / P05 OPEN; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.


## DELTA — PAQUETE DE DECISIÓN DEL PROPIETARIO: MEMORIA LÚMINA / RAW-1 (2026-12-06)

- Documento nuevo: `NEXO_NCS/DECISIONS/NCS_M0_O7_RAW1_LUMINA_MEMORY_NAMESPACE_OWNER_DECISION_2026-12-06.md`; commit inicial `d8a3f21cc6bd527fdc9b801244eb3f0a1967c785`.
- Reutiliza P08 y store-separation ya leídos; no repetir esas lecturas. P08 solo propone una pareja Nexo Continuity/Chronicle no ratificada y no define el root Lúmina.
- Alternativas presentadas: A) raíz dedicada Lúmina, arquitectura permanente preferida pero sin path físico aún; B) archivo junto al repo, no recomendado por falta de root estable/aislamiento probado; C) deshabilitar persistencia temporalmente, recomendación provisional fail-closed, no ratificada.
- Recomendación separada: C provisional (si se acepta pérdida temporal de persistencia); A permanente después de fijar root exacto por entorno y validar no colisión/alias con el perímetro protegido.
- Decisiones solicitadas: postura provisional, arquitectura permanente, ratificación LP-1…LP-6 y entornos admitidos (Termux/R1, workflow, desarrollo local). Una ratificación sin root físico no permite escribir.
- Sin cambios ni ejecución de runtime/tests/package/workflow/Termux/CI/stores. No hay autorización de implementación ni observación R1 nueva.
- Gates sin cambio: LP-2 BLOCKED; O7 UNKNOWN/OPEN; P08 OPEN; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05 OPEN; M0 INCOMPLETE; `authorization: NOT_EVALUATED`; protected effects STOP.
- Próxima acción única: recibir decisión explícita del propietario; luego actualizar el registro y evaluar el siguiente paso dentro de M0.


## DELTA — RATIFICACIÓN C/A DEL PROPIETARIO (2026-12-06)

- Ratificación recibida: **Opción C** como protección provisional (persistencia Lúmina deshabilitada, fail-closed, sin fallback ni escrituras hasta raíz aprobada) y **Opción A** como arquitectura permanente (raíz dedicada, propiedad exclusiva de Lúmina, separada del perímetro Nexo). Opción B no adoptada.
- Alcance limitado a la decisión documental/arquitectónica C/A. No presumir ratificación de LP-1…LP-6 ni autorización de implementación.
- El anclaje físico exacto sigue sin seleccionar; tampoco se ha definido si el contrato cubrirá R1/Termux, GitHub Actions y desarrollo local. Reconciliar por entorno con P08 y demostrar aislamiento antes de permitir escrituras.
- No hubo cambios/ejecución de runtime, tests, package, workflow, Termux, stores, filesystem operativo o CI. No hubo I/O de stores.
- Estado: O7 UNKNOWN/OPEN; LP-2 BLOCKED; enforcement NOT DEMONSTRATED; P08 OPEN/LAYOUT UNSELECTED; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05-C RATIFICADA / P05 OPEN; authorization: NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.
- Próxima acción: definir entornos admitidos y anclaje físico de la raíz Lúmina. No repetir el análisis P08/separación de stores; no implementar ni ejecutar observación R1 sin autorización aplicable.


## DELTA — ALCANCE DE ENTORNOS C/A CONFIRMADO POR EL PROPIETARIO (2026-12-06)

- El propietario aceptó la recomendación de incluir **los tres entornos**: R1/Termux, GitHub Actions y desarrollo local.
- Es alcance documental objetivo, no afirmación de que los entornos sean equivalentes. Resolver anclaje físico, ownership y aislamiento de la raíz Lúmina individualmente por entorno.
- Aplicar postura C en los tres: persistencia deshabilitada fail-closed, sin fallback ni escrituras hasta raíz aprobada y enforcement verificado. A sigue siendo la arquitectura permanente.
- No implica ratificación automática de LP-1…LP-6 ni autorización de cambios de runtime/tests/package/workflow, observación R1 o I/O de stores reales.
- Próximo paso: definir anclaje físico exacto por entorno y adjudicar LP-1…LP-6 bajo autorización aplicable. No repetir P08/store-separation ya inspeccionados.
- Estado sin cambio: O7 UNKNOWN/OPEN; LP-2 BLOCKED; P08 OPEN/LAYOUT UNSELECTED; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05-C RATIFICADA / P05 OPEN; authorization: NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.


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


## DELTA — P07-C NEXT-CHAT HANDOFF (2026-12-06)

Continue P07-C from the already-preserved evidence; do not repeat B2/B3 audits. Verified branch HEAD before this documentary checkpoint: `f633db7e146c2242c3d5c508ad6d5ad51ec9ecc4`, 46 ahead / 0 behind `40abc93d57d672afaabffeb398b37ed4a8e7b899`. The only changed paths in that comparison were the Lúmina workflow and documentation; no P07-C code/tests changed. The STATUS checkpoint immediately preceding this handoff records the complete reconciliation and proposed owner clarification.

**Normative precedence:** P07 V2.2 + V2.3 deltas ARE owner-ratified. Use the B2/B3 design package blob `23d37c07686342b74734729d46856eb95d909274` as the precedence correction; older V2.3-unratified wording in the 2026-11-27 traceability document is stale. Ratification does not select a mechanism or close P07-C.

**Reuse / no-repeat blobs:** candidate sufficiency `e5e828c92132eac56f21cd5d2d73277a36175a3b`; composed crash-cut `1c700c023061239819e52c8a6a48a5d11a37747`; actor/obligation traceability `65ab25ffcba51f17ddf94777eaa1ead9ded65129`; proof obligations `7af04a84748bb1174ca5c361d8d0ed24b8d97a43`. These already establish: B2 needs real APP-OWNER linkage at the destructive syscall seam; B3 needs durable blocking across owner death and independent discovery; O6 is manual owner reclassification; no single candidate proves B2+B3+dependencies. The composed candidate is research-only.

**Do not select or implement** any primitive or state format (including lock, marker, tombstone, epoch, daemon, journal, SQLite/VFS, dirfd/openat2 or syscall approach) by inference. No device/Termux/R1 interaction, filesystem/store I/O, protected effects, PR #110 or main changes. No code/tests/workflow actions in this continuation.

**One owner clarification is pending:** proposed rule: only explicitly approved durable `AVAILABLE` admits; every other state (`OWNED/IN_PROGRESS`, incomplete, corrupt, absent, unreadable or replaced) blocks/UNKNOWN-STOP; only an explicit O6 incident decision may restore AVAILABLE. The crash-cut analysis flags the distinction between a literal persisted `BLOCKED` value and interpreting other durable non-AVAILABLE states as blocking. Keep PROPOSED / NOT RATIFIED until owner confirmation.

Gates remain P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; authorization NOT_EVALUATED; protected effects/commissioning STOP; UNKNOWN-STOP; M0 INCOMPLETE.


## OWNER RATIFICATION — P07-C NON-AVAILABLE ADMISSION SEMANTICS (2026-12-06)

The owner explicitly ratified: only an explicitly approved durable `AVAILABLE` state permits admission. Every other state—including `OWNED/IN_PROGRESS`, incomplete, corrupt, absent, unreadable or replaced—blocks admission / remains UNKNOWN-STOP; the persisted state need not literally be named `BLOCKED`. O6 remains the sole manual, incident-specific owner path to restore `AVAILABLE`. No automatic recovery, stale-owner inference, PID/token/age test, lock release or process exit may restore admission. This resolves the semantic ambiguity in the composed crash-cut analysis, but does not select any primitive, state format, path, storage location, syscall strategy or implementation. B2/B3 proof obligations remain open; P07-C UNKNOWN/BLOCKING and NCS M0 INCOMPLETE. No code/tests/workflow/device/filesystem/store/protected-effect/main/PR #110 operation was performed.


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


## CHECKPOINT DE CONTINUIDAD — SESIÓN 2026-12-07 / PREPARACIÓN DE NUEVO CHAT

### Punto remoto verificado
- Rama: `ncs-m0-p01g-template-interpolation-fix-2026-12-05`.
- HEAD: `fee6b2134e83f94a3ca9c10546d0255855ea8e55`.
- Compare `fee6b2134e83f94a3ca9c10546d0255855ea8e55...ncs-m0-p01g-template-interpolation-fix-2026-12-05`: `identical`, 0 ahead / 0 behind. Por tanto la rama remota apuntaba exactamente a ese HEAD al verificarla.
- Commit: `docs(ncs): restore V2.1 authorization provenance in handoff`.
- Blobs previos verificados antes de este checkpoint: STATUS `be199dd7af01fa15e78805cc43e06a0c791d7cb5`; handoff `75eb2df3e7d127f5ddc0ba94c1ecab1621977663`.
- Para el HEAD confirmado, GitHub no reportó workflow runs para evento `push` ni status checks. No existe base para afirmar CI PASS sobre HEAD documental.

### Trabajo de esta continuación
- Relectura de STATUS y handoff existentes, más comprobación de MASTER/README y CORE/README. Se confirmó que el expediente ya conserva la reconciliación P07-C B2/B3, ratificaciones P07 V2.2/V2.3 y V2.1, CI exact-SHA #4641 de RAW-1 y la autorización documental acotada para RAW-2.
- Se verificó que `OPERATIONS/NON_REPETITION_PROTOCOL.md` en la raíz del repo devuelve 404. No se infirió ni se inventó otra ubicación.
- No se encontró una acción de implementación RAW-2 segura bajo la autorización actual: el propietario autorizó preparar política/cambio mínimo, condicionado a no alterar comportamiento ni afectar stores/datos/workflows/dispositivo. La misma nota prohíbe interpretar esto como permiso para modificar runtime. P08 permanece OPEN/LAYOUT UNSELECTED; no hay root/mapping ni prueba de identidad física/alias. Por tanto no tocar `NEXO_STATE_PATH`, `persistState()`, tests ni workflow.
- No se repitieron auditorías P07-C, P05, P09, P01-G, RAW-1 ni inventario Termux. No hubo cambios de código, tests, workflows, configuración, main, PR #110, R1/Termux, stores ni efectos protegidos.
- No se ejecutaron tests/CI porque no hubo cambio ejecutable. No se generó commit de código ni se declaró ningún gate cerrado.

### Instrucciones prioritarias para el nuevo chat
1. Leer primero STATUS, MASTER/README + directiva enlazada, CORE/README y este handoff. Verificar HEAD remoto, rama, blobs y estado Git antes de tocar archivos.
2. Rama de continuidad: `ncs-m0-p01g-template-interpolation-fix-2026-12-05`; HEAD de partida `fee6b2134e83f94a3ca9c10546d0255855ea8e55`. Si existe commit remoto posterior, reconciliarlo antes de actuar; no asumir que el SHA histórico sigue siendo HEAD.
3. M0 es la única meta. No M1/STEP 7/YubiKey, commissioning, efectos protegidos, cleanup/readmission/bootstrap, R1/Termux/dispositivo ni stores reales. No tocar main ni PR #110.
4. No repetir resultados ya probados. P07-C: semántica non-AVAILABLE ya ratificada; B2/B3 siguen sin prueba técnica suficiente y sin primitiva seleccionada. No improvisar locks, tombstones, journal, SQLite, syscalls u otra solución.
5. P05 continúa OPEN y debe tener enforcement durable verificable; P09 no se implementa antes de resolver P07-C/P05. Reusar el diseño D1–D6 y el mapa de callers.
6. O7/RAW-1: reutilizar CI #4641 sobre SHA `ac01c1f31ac663a8f35b4cffbd6bf0f4afeba056`; no ampliar ese PASS a O7 completo. RAW-2: autorización solo documental/preparación; P08 OPEN/LAYOUT UNSELECTED. No cambiar destino/contrato ambiental hasta decisión y prueba física de separación.
7. P01-G: conservar revisión APPROVE de Claude y CI #4636 en el alcance ya documentado; no repetir guard/suite/cleanup ni declarar P01-G CLOSED sin adjudicar criterios residuales.
8. Si se modifican tests, exigir revisión independiente de Claude u otro revisor; el autor no se autoaprueba. Ejecutar CI solo para cambios ejecutables y asociar el resultado al SHA exacto.
9. Cada avance relevante debe guardarse incrementalmente en los archivos STATUS/handoff existentes, sin duplicar documentos; verificar commit, blob read-back y rama remota antes de decir que quedó guardado.
10. Si no hay tarea segura desbloqueada, no fabricar trabajo para aparentar avance: conservar M0 INCOMPLETE, describir dependencia exacta y pedir solo la evidencia imprescindible.

### Estado de gates al cierre de esta sesión
NCS M0 INCOMPLETE; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 OPEN/LAYOUT UNSELECTED; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP.


## DELTA DE CONTINUIDAD — PROTOCOLO NO REPETICIÓN / PR #111 (2026-12-07)

- Ruta verificada del protocolo en este snapshot: `NEXO_NCS/OPERATIONS/NON_REPETITION_PROTOCOL.md`, blob `0b96b8402b9db092b31841d6000723dac047e450`. La ruta raíz `OPERATIONS/NON_REPETITION_PROTOCOL.md` devuelve 404; no inferir rutas.
- PR #111 fue consultado: OPEN / DRAFT / NOT MERGED. El archivo presente en esta rama aislada no significa que el protocolo esté integrado en la rama canónica; no hacer merge ni cambiar el estado del PR sin autorización.
- Se siguió el protocolo: no repetir auditorías, matrices, CI #4641, P01-G, RAW-1, P07-C B2/B3, P05 ni inventario P09/Termux. No existe delta técnico que habilite reapertura.
- Próxima acción ejecutable: NINGUNA de runtime bajo las decisiones actuales. RAW-2 requiere resolver P08 y autorización específica antes de tocar `NEXO_STATE_PATH`, `persistState()`, tests o workflow. P07-C sigue sin primitiva seleccionada y B2/B3 sin evidencia de prueba nueva; P05 sigue OPEN; P09 permanece subordinado a esos bloqueos.
- No hubo cambios funcionales, tests, workflows, CI, main, PR #110, R1/Termux, stores ni efectos protegidos. M0 INCOMPLETE; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; P08 OPEN/LAYOUT UNSELECTED; authorization NOT_EVALUATED; UNKNOWN-STOP.


## PRECEDENCIA CORRECTIVA — P08/P09 RATIFICATION (2026-12-07)

**No reabrir la decisión P08.** La fuente primaria preservada en `NEXO_NCS/STATUS.md`, sección `DELTA PRIORITARIA — RATIFICACIONES P08/P09 DEL PROPIETARIO (2026-11-09; REGISTRADAS 2026-11-12)`, registra que el propietario ratificó el 2026-11-09: una única root canónica deriva `<root>/.nexo-continuity.json` y `<root>/.nexo-chronicle.json`; no se aceptan rutas independientes ni fallback ambiental; Chronicle init es separado y append nunca inicializa Chronicle. Resolver común, admisión y separación init/append siguen pendientes de implementación y pruebas. No se seleccionó aquí un path físico de producción.

**P09:** el propietario ratificó el universo declarado (repositorio/package, entrypoints, procesos hijos, workflows y launchers declarados). Loaders dinámicos y consumidores externos no identificados permanecen UNKNOWN. P09 sigue OPEN/UNKNOWN en cobertura efectiva; no afirmar cobertura universal.

Esta decisión supersede las frases de este handoff que describen P08 como OPEN/LAYOUT UNSELECTED o el mapping como no ratificado. El documento P08 del 2026-11-07 sigue siendo válido como análisis histórico de brechas, no como estado vigente de la decisión del propietario.

**Siguiente trabajo:** no solicitar de nuevo la decisión P08. Mantener P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING. P09 scope RATIFIED — COVERAGE OPEN/UNKNOWN. RAW-2 no recibe permiso de implementación por esta ratificación: la autorización vigente solo permite preparar política/propuesta mínima sin alterar comportamiento. No tocar runtime, tests, workflows, dispositivo, stores ni efectos protegidos sin autorización específica.

Gates: P07-C UNKNOWN/BLOCKING; P05 OPEN; O7 UNKNOWN/OPEN; P09 OPEN/UNKNOWN (coverage); P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.


## PRECEDENCIA CORRECTIVA — P07 V2.2/V2.3 Y SEMÁNTICA NON-AVAILABLE YA RATIFICADAS (2026-12-07)

- P07 V2.2 + V2.3 fue ratificado expresamente por el propietario el 2026-11-27. Fuente primaria ya preservada en esta rama: `NEXO_NCS/DECISIONS/NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md`, blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`. V2.3 aplica como delta normativo únicamente en los puntos que corrige respecto de V2.2.
- También están preservadas las decisiones P07-A, P05-O6, APP-OWNER cleanup attribution y retención indefinida de residuos en `NEXO_NCS/DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md`, blob `6cc5b21448abc3d31e284aebda0d1b7be3e32514`.
- La semántica de admisión P07-C ya fue ratificada el 2026-12-06 y está registrada en STATUS: solo un estado durable, íntegro y explícitamente aprobado `AVAILABLE` permite admisión. `OWNED/IN_PROGRESS`, incompleto, corrupto, ausente, ilegible o sustituido bloquea/produce UNKNOWN-STOP; no se exige que el valor persistido se llame literalmente `BLOCKED`. Solo O6, mediante decisión manual del propietario por incidente y evidencia, puede restaurar AVAILABLE.
- No volver a solicitar ratificación de V2.3 ni de la semántica non-AVAILABLE. Estas ratificaciones no eligen mecanismo, representación, ubicación, syscall ni arquitectura y no prueban B2/B3. No seleccionar SQLite, flock/fcntl/OFD, dirfd/openat2, marker, journal ni composición por inferencia.
- Frontera técnica restante: B2/O4 debe demostrar APP-OWNER y que la operación destructiva afecta al objeto atribuido en el seam real; B3/O1/O2/O5 debe demostrar estado no disponible durable tras muerte del dueño y lectura independiente, con fail-closed ante ausencia/sustitución/ilegibilidad. P07-C UNKNOWN/BLOCKING y P05 OPEN.

Gates: P07 V2.2+V2.3 CONTRACT RATIFIED; P07-C UNKNOWN/BLOCKING; P05-C policy ratified / P05 OPEN; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; P09 scope ratified / coverage OPEN/UNKNOWN; O7 UNKNOWN/OPEN; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.


## DELTA DE VALIDACIÓN RAW-2 — CI EXACT-SHA #4642 (2026-12-12)

- Run [48922910614](https://github.com/snowdenxrp/aldea-ia/actions/runs/48922910614), número #4642; workflow `Nexo — deterministic persistence tests`; `workflow_dispatch`; intento 1; `completed / success`.
- Rama `ncs-m0-p01g-template-interpolation-fix-2026-12-05`; SHA probado exacto `14419197c3529cef744705eac3c3dc2615bb3578`; job `150466214406` SUCCESS.
- `npm test` terminó correctamente. El test `tests/assistant-cli-decoupling.test.mjs` reportó 14/14, incluido el subtest que demuestra que `NEXO_STATE_PATH` no redirige la persistencia del launcher. `simulate-cli-decoupling` reportó 3/3. Guard independiente P01-G PASS; bounded temporary cleanup PASS; integración STEP 3C real `persistState` PASS.
- Este run aporta la validación dinámica que faltaba a RAW-2 para el árbol de código/tests de ese SHA. No demuestra resistencia a symlink/hardlink/mount/alias/TOCTOU, no valida root física P08, y no cierra O7 ni los demás gates M0.
- No hubo cambios ejecutables en este checkpoint. STATUS y el handoff canónico contienen el mismo resultado y sus límites. No repetir este CI mientras los blobs ejecutables permanezcan idénticos.

**Estado:** RAW-2 IMPLEMENTED / CI-VERIFIED en el alcance exacto de #4642; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; O7 UNKNOWN/OPEN; P07-C UNKNOWN/BLOCKING (B2/B3 sin prueba); P05 OPEN; P09 OPEN/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.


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


## DELTA — P01-G REGEX/DIVISION CORRECTION CANDIDATE (2026-12-28)

- Isolated branch `ncs-m0-p01g-template-interpolation-fix-2026-12-05`; candidate [60d820c66d4ed3268acd6d0f43fb76b7fc96c375](https://github.com/snowdenxrp/aldea-ia/commit/60d820c66d4ed3268acd6d0f43fb76b7fc96c375); guard blob `ba50dafde2be332289ab24bfaa6b9df39a4562d5`, only changed file, remote verified. Supersedes the source-level finding's missing correction, not the pending gate. RED reproduced, GREEN guard PASS locally (Node v24.24.0), five injected temporary source cases correctly rejected, no runtime/contract/workflow change. Ambiguous brace/slash context remains fail closed; this is not a complete JavaScript parser.
- STATUS delta of 2026-12-28 contains the canonical evidence, exact scope, eight related test passes and the unchanged continuity-contract test's observed intermittent failure at line 1263 (subsequent diagnostic runs PASS, cause UNKNOWN). No full-suite PASS or CI-VERIFIED claim; no CI dispatch available from signed-out browser/connector. Prior RAW-2 CI #4642 retained as historical evidence; do not repeat.
- Next required steps: owner-designated independent Claude review of exact candidate guard diff/blob, then manual exact-HEAD workflow dispatch on isolated branch, record run and reconcile. No new files, no main/PR changes, no R1/stores/commissioning/implementation outside approved scope. P01-G OPEN pending review + CI; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7/O8 UNKNOWN; O9/E2/E3 PARTIAL; P08 RATIFIED/IMPLEMENTATION PENDING; authorization NOT_EVALUATED; protected effects STOP; NCS M0 INCOMPLETE.


## DELTA DE VERIFICACIÓN — SUITE COMPLETA LOCAL (2026-12-28)

- Candidate `60d820c66d4ed3268acd6d0f43fb76b7fc96c375`, guard blob `ba50dafde2be332289ab24bfaa6b9df39a4562d5`: after fetching missing exact tracked vendor files, `npm test` completed exit 0 (all 90 chained commands), Node v24.24.0 / npm 11.21.3, isolated selective source snapshot with 244/244 matching Git blobs after run, no changed/missing/extra files. STATUS delta preserves full details and local log hash. Initial missing-module attempt and the earlier intermittent continuity-contract line 1263 failure remain documented; successful suite did not reproduce them. This supersedes local full-suite NOT RUN only, not CI or reviewer status. P01-G OPEN pending Claude independent review and exact-SHA GitHub CI; all other gates unchanged; M0 INCOMPLETE / protected effects STOP. No repeated local run unless new evidence justifies it.

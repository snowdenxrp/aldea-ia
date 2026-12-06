# NCS M0 — Adjudicación RAW-1: memoria Lúmina en GitHub Actions

**Fecha:** 2026-12-06  
**Estado:** DICTAMEN DOCUMENTAL / RECOMENDACIÓN PENDIENTE DE RATIFICACIÓN ESPECÍFICA  
**Rama:** `ncs-m0-p01g-template-interpolation-fix-2026-12-05`  
**Gate:** O7 / RAW-1 / LP-1…LP-6  
**Efectos:** ninguno; no implementa ni autoriza cambios de workflow, runtime, tests, stores ni filesystem.

## 1. Decisiones del propietario que se toman como premisa

El propietario ya ratificó:
- Opción C provisional: persistencia Lúmina deshabilitada, fail-closed, sin fallback ni escrituras mientras no exista raíz aprobada.
- Opción A como arquitectura permanente: raíz dedicada y de propiedad exclusiva de Lúmina, separada del perímetro Nexo.
- Alcance documental de R1/Termux, GitHub Actions y desarrollo local.

Esta adjudicación no vuelve a solicitar esas decisiones ni amplía su autorización. La ratificación C/A no seleccionó anclajes físicos, no ratificó por separado LP-1…LP-6 y no autorizó implementación.

## 2. Evidencia remota reutilizada

Rama leída: `ncs-m0-p01g-template-interpolation-fix-2026-12-05`.

Blobs comprobados:
- `scripts/assistants.mjs`: `5d773332acf1f762ea9e2eb48dfcf5a5267470d6`.
- `package.json`: `3e3c5c2b950ef6539a6de2e94268c38190ba5a8d`.
- `.github/workflows/lumina-simulation.yml`: `e11a11b5101c992396737f3520c427c2c6c4f350`.
- `tests/assistant-cli-decoupling.test.mjs`: `fe8aa7f87ed402926669ffbb9fbb748845146da4`.
- Decisión de namespace C/A y tres entornos: `NEXO_NCS/DECISIONS/NCS_M0_O7_RAW1_LUMINA_MEMORY_NAMESPACE_OWNER_DECISION_2026-12-06.md`, blob `f229d2ed59761cfef6d7477c79ed6a38be6e497d`.
- Propuesta LP-1…LP-6 y criterios LP-T1…LP-T10: `NEXO_NCS/BUILD/NCS_M0_O7_RAW1_LUMINA_LAUNCH_POLICY_PROPOSAL_2026-12-06.md`, blob `fc9b7c948a5d97d710a82d1abef24740c87ed723`.

Hallazgos:
1. `scripts/assistants.mjs` selecciona `MEMORY_PATH` desde `NEXO_LUMINA_MEMORY_PATH` cuando está presente; de otro modo usa `.lumina-assistant-memory.json` relativo al módulo. Al final escribe el resultado mediante `fs.writeFile(MEMORY_PATH, ...)`. El escritor condicional RAW-1 continúa presente.
2. `package.json` define `npm run assistants` como ejecución directa de `node scripts/assistants.mjs`.
3. El workflow `lumina-simulation.yml` ejecuta `npm run assistants`, después `npm run simulate`, y agrega explícitamente tanto `world-state.json` como `.lumina-assistant-memory.json` al commit que publica en `main`.
4. El YAML inspeccionado no declara explícitamente `NEXO_LUMINA_MEMORY_PATH`. Esto no demuestra ausencia de variables heredadas en todos los contextos ni neutraliza el destino por defecto.
5. El test `assistant-cli-decoupling.test.mjs` usa `NEXO_LUMINA_MEMORY_PATH` para dirigir escrituras a fixtures temporales. Ese uso de test no es una autorización para conservar el override en producción; cualquier futura política debe mantener aislamiento de fixtures sin reabrir la superficie productiva.

## 3. Dictamen para GitHub Actions bajo la postura C

El workflow actual tiene una ruta explícita de persistencia de la memoria de aprendizaje Lúmina. Por tanto, **su diseño actual no implementa todavía la postura C ratificada**.

No se afirma que el workflow haya apuntado a Continuity/Chronicle, ni que haya ocurrido una colisión, ni que una ejecución concreta haya usado RAW-1. La evidencia prueba la superficie de escritura y publicación, no un incidente de runtime.

### Recomendación provisional

Mientras C esté vigente y no exista una raíz A aprobada para Actions:
- El workflow no debe ejecutar el writer persistente `npm run assistants`.
- El workflow no debe agregar ni publicar `.lumina-assistant-memory.json`.
- La persistencia de `world-state.json` debe tratarse como artefacto distinto; esta decisión no la elimina ni la redefine.
- No sustituir la memoria por Continuity, Chronicle, CWD, HOME, workspace del runner ni otra ruta inferida.
- No crear un path efímero y describirlo como raíz A persistente: un runner hospedado y efímero no demuestra continuidad entre ejecuciones.
- Si una futura tarea necesita diagnóstico de asistentes, debe existir un modo explícito sin persistencia, probado y fail-closed; ese modo no está demostrado por los blobs actuales.

Esto es una recomendación de política, no un cambio ejecutado ni una ratificación nueva del propietario.

## 4. Arquitectura permanente A para Actions

A no queda resuelta por esta adjudicación. Para habilitar persistencia entre ejecuciones de GitHub Actions se necesitaría una raíz/servicio durable, explícitamente propiedad de Lúmina, con contrato de acceso, credenciales, lifecycle y prueba de separación del perímetro Nexo/Chronicle. Ninguno de esos elementos se presume ni se selecciona aquí.

Si no se aprueba y demuestra tal anclaje, Actions permanece en C (sin memoria persistente). La necesidad de persistencia del workflow no justifica convertir el repositorio o el workspace efímero en store canónico.

## 5. Termux/R1 y desarrollo local

- **R1/Termux:** el HOME privado de Termux es un hecho del entorno, pero no basta por sí solo para elegir una ruta de memoria. No se selecciona `$HOME`, un subdirectorio ni el worktree sin decisión explícita y verificación de ownership/separación. C sigue vigente; cualquier observación R1 nueva requiere autorización separada.
- **Desarrollo local:** no se infiere CWD, HOME, raíz del repo ni directorio de usuario. Se necesita un anclaje estable y de propiedad exclusiva de Lúmina por instalación/plataforma, aprobado antes de persistir.
- Cada entorno necesita su propio contrato físico; no se asume que una misma ruta literal funcione en los tres.

## 6. Secuencia de cierre propuesta

1. Mantener C en los tres entornos; reconocer que Actions todavía no lo cumple en su workflow actual.
2. Ratificar por separado LP-1…LP-6, con LP-2 bloqueada hasta resolver los anclajes físicos A.
3. Para Actions, decidir si la memoria persistente entre runs es un requisito real. Si no lo es, mantener no-persistencia como política de ese entorno. Si lo es, especificar el servicio/root durable de Lúmina y su contrato antes de diseñar integración.
4. Para Termux y local, el propietario debe seleccionar anclajes físicos exactos; después se evalúan permisos, aliases, symlinks, traversal, mount/collision y lifecycle.
5. Solo tras decisión y autorización M0 aplicable, diseñar el cambio mínimo de entrypoint/workflow/tests. La ejecución R1 requiere autorización específica. La CI exact-SHA debe corresponder al cambio real; no reutilizar el PASS de otro SHA.

## 7. Límites y estado

- No se modificó runtime, tests, package, workflow, stores ni filesystem.
- No se ejecutó workflow, Termux/R1, CI ni I/O de stores.
- No se borró ni alteró el archivo de memoria ya existente en el repositorio.
- O7 permanece UNKNOWN/OPEN; RAW-1 STATIC CONDITIONAL WRITER CONFIRMED; R1 USE NOT OBSERVED; ENFORCEMENT NOT DEMONSTRATED.
- LP-1…LP-6 siguen pendientes de ratificación específica; LP-2 BLOCKED por falta de anclajes físicos.
- P08 OPEN / LAYOUT UNSELECTED; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05-C RATIFICADA / P05 OPEN.
- `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.

**No hay PASS O7 ni cierre M0 por este documento.**


## DELTA — RATIFICACIÓN DEL PROPIETARIO: ACTIONS SIN MEMORIA PERSISTENTE (2026-12-06)

El propietario aceptó la recomendación: **GitHub Actions no necesita conservar memoria de aprendizaje Lúmina entre ejecuciones**.

Decisión específica:
- En GitHub Actions se mantiene la postura C: no persistir la memoria Lúmina entre runs.
- El workflow no debe ejecutar el writer persistente ni agregar/publicar `.lumina-assistant-memory.json`.
- `world-state.json` puede continuar como artefacto de simulación separado; esta ratificación no lo elimina ni autoriza cambios no relacionados.
- No se crea un path alternativo/efímero que se presente como raíz A durable.
- Si en el futuro surge una necesidad de memoria entre runs, requerirá nueva decisión del propietario y un anclaje durable A aprobado, separado de Nexo Continuity/Chronicle.

Alcance exacto:
- Ratifica la decisión funcional de no persistencia en Actions y la recomendación de política correspondiente.
- No constituye ratificación general de LP-1…LP-6 para Termux y desarrollo local.
- No selecciona raíces físicas A para Termux ni desarrollo local.
- No autoriza por sí sola cambios de workflow, runtime, package, tests, secretos, permisos, ejecución de Actions ni I/O de stores.
- No declara enforcement implementado ni cierra O7.

Estado: la decisión de producto para Actions está RATIFICADA; enforcement sigue NOT IMPLEMENTED / NOT VERIFIED hasta cambio autorizado y CI exact-SHA. O7 UNKNOWN/OPEN; LP-2 sigue bloqueada para Termux/local; P08 OPEN; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.


## DELTA — AUTORIZACIÓN EXPRESA E IMPLEMENTACIÓN MÍNIMA EN WORKFLOW (2026-12-06)

El propietario autorizó expresamente modificar `.github/workflows/lumina-simulation.yml` dentro de estos límites:
1. retirar `npm run assistants`;
2. retirar `.lumina-assistant-memory.json` del staging/publicación;
3. conservar `npm run simulate` y `world-state.json` como artefacto separado;
4. validar el cambio mediante evidencia del SHA exacto.

Cambio aplicado en el workflow:
- Se eliminó el paso `Ejecutar diagnóstico de asistentes` que invocaba `npm run assistants`.
- En el guardado normal y en el camino de reintento por carrera, `git add` ahora incluye solo `world-state.json`.
- Se conservaron `npm test`, `npm run simulate`, la lógica de rebase/retry y la publicación de estado de simulación.
- No se eliminó ni modificó el archivo `.lumina-assistant-memory.json` del repositorio; esta modificación solo impide que este workflow lo regenere mediante el writer o lo agregue en sus commits.

Workflow commit: `e9daf693ccaa394df75518becc47a92465df68db`; blob `dde40bd6f0be1426d8402a5d3744c3ba26a21887`.

**Estado de validación:** el cambio remoto fue escrito; todavía no se ha acreditado una ejecución CI/workflow exitosa sobre este SHA exacto. No declarar enforcement CI-VERIFIED hasta recuperar el run/job/logs y confirmar el SHA ejecutado. No se encontró en las acciones GitHub disponibles una operación de dispatch; no se simula una ejecución ni se reutiliza el PASS previo de P01-G.

Alcance de autorización: únicamente este workflow y los límites anteriores. No autoriza runtime/package/tests, secretos/permisos, cambios a `main`, ejecución R1/Termux ni I/O de stores. O7 permanece UNKNOWN/OPEN hasta la evidencia exact-SHA y hasta resolver los otros entornos; NCS M0 sigue INCOMPLETE.

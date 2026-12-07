## DELTA — RATIFICACIÓN DEL PROPIETARIO LP-1…LP-6 (2026-12-06)

**Decisión:** El propietario ratificó el paquete normativo LP-1…LP-6 como política para el entrypoint RAW-1 de Lúmina.

### Alcance ratificado
- LP-1: no aceptar `NEXO_LUMINA_MEMORY_PATH` como autoridad de escritura; su presencia debe provocar rechazo fail-closed antes de I/O.
- LP-2: destino productivo único dentro de namespace dedicado de propiedad Lúmina, separado del perímetro protegido Nexo. **La ratificación no selecciona un path físico ni autoriza persistencia hasta que exista anclaje explícito aprobado por entorno.**
- LP-3: identidad y separación del destino deben verificarse antes de cualquier I/O; ambigüedad, alias, symlink o traversal no resuelto implica STOP.
- LP-4: la política debe residir en el entrypoint real y cubrir invocación directa e indirecta; wrappers no son bypass aceptable.
- LP-5: mantener separación de stores y payload histórico Nexo opaco; sin sincronización ni fallback hacia Continuity/Chronicle.
- LP-6: fallar antes de efectos parciales ante configuración prohibida, destino no aprobado o identidad/permisos ambiguos.

### Límites que permanecen vigentes
- Opción C continúa como postura provisional: persistencia deshabilitada, fail-closed, sin fallback ni escrituras.
- Opción A permanece como arquitectura permanente objetivo; no se elige ruta literal.
- Opción B no se adopta.
- Entornos dentro del alcance: R1/Termux, GitHub Actions y desarrollo local. Actions conserva la decisión específica de no persistir memoria entre ejecuciones; no requiere un root durable para el contrato actual. R1/Termux y desarrollo local permanecen sin persistencia hasta que exista anclaje físico aprobado si se desea habilitarla.
- Esta ratificación **no autoriza** cambios de runtime, tests, package o workflow; operaciones R1/Termux; observación nueva del dispositivo; ni I/O de stores reales.
- La propuesta LP-T1…LP-T10 sigue siendo el conjunto de criterios de aceptación técnica. Un futuro cambio requiere autorización de implementación aplicable, pruebas y CI en SHA exacto antes de afirmar enforcement.
- No se declara O7 cerrado: RAW-1 enforcement NOT DEMONSTRATED; O7 UNKNOWN/OPEN. P08 OPEN/LAYOUT UNSELECTED; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05 OPEN; NCS M0 INCOMPLETE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP.

### Próximo paso
Preparar el plan mínimo de implementación y pruebas LP-T1…LP-T10, sin modificar código ni ejecutar pruebas/CI/R1. Identificar por separado cualquier punto bloqueado por P08/anclaje y someter el plan a autorización de implementación antes de tocar runtime o workflow.



# NCS M0 — Propuesta de política de lanzamiento Lúmina para cerrar RAW-1 (O7)

**Fecha:** 2026-12-06  
**Estado:** LP-1…LP-6 RATIFICADAS POR EL PROPIETARIO — NO IMPLEMENTADA; LP-2 ROOT FÍSICO BLOCKED  
**Rama de preparación:** `ncs-m0-p01g-template-interpolation-fix-2026-12-05`  
**Alcance:** RAW-1 / `NEXO_LUMINA_MEMORY_PATH` en `scripts/assistants.mjs`; política de lanzamiento y criterios de aceptación O7.  
**No alcance:** selección de primitiva P07-C, cambios de runtime/tests/workflows, operación Termux/POCO, escritura/lectura de stores protegidos, cleanup/readmission, commissioning o efectos protegidos.

## 1. Decisión que se propone

Adoptar una política de **destino Lúmina fijo y no configurable por entorno en producción**:

1. `NEXO_LUMINA_MEMORY_PATH` deja de ser una interfaz de configuración admitida para el entrypoint de producción `scripts/assistants.mjs`.
2. Si la variable está presente en el entorno del proceso, el entrypoint debe detenerse antes de leer o escribir cualquier store, con un error explícito y sin fallback silencioso.
3. El destino de memoria Lúmina se obtiene de una configuración interna única, bajo un directorio de propiedad Lúmina cuya ubicación canónica y separación respecto del perímetro Continuity/Chronicle estén documentadas y verificadas antes de habilitar escritura.
4. El proceso no debe aceptar rutas de destino suministradas por shell, workflow, job, caller, archivo de configuración no ratificado ni proceso padre.
5. Los tests conservan aislamiento mediante fixtures/directorios temporales controlados por sus harnesses, no mediante la variable de entorno de producción. La estrategia exacta de inyección de dependencias para tests se define en el cambio técnico autorizado, sin reintroducir un bypass productivo.
6. Toda invocación directa, incluida `node scripts/assistants.mjs`, y toda invocación indirecta, incluida `npm run assistants` y el workflow de Lúmina, queda sujeta al mismo guard en el entrypoint. Un wrapper externo por sí solo no satisface el requisito.

Esta propuesta elimina la capacidad de redirigir libremente el escritor RAW-1; no afirma que el código actual ya lo haga.

## 2. Evidencia concreta del snapshot inspeccionado

### 2.1 Entry point

En `scripts/assistants.mjs` (blob `5d773332acf1f762ea9e2eb48dfcf5a5267470d6`):

- `MEMORY_PATH` acepta `process.env.NEXO_LUMINA_MEMORY_PATH`.
- La ruta suministrada se resuelve con `resolve()` y se convierte en URL de archivo.
- El flujo lee el JSON de esa ruta y finalmente ejecuta `fs.writeFile(MEMORY_PATH, JSON.stringify(learned, null, 2) + "\n", "utf8")`.
- No aparece en ese tramo una admisión de Continuity ni una comprobación de que el destino permanezca fuera del perímetro protegido.
- Por tanto, si la variable apunta al archivo Continuity y el contenido es JSON parseable, existe una capacidad estática condicional de escritura directa. Esto no demuestra que la ruta se haya usado en R1.

### 2.2 Launcher npm y workflow

En `package.json` (blob `3e3c5c2b950ef6539a6de2e94268c38190ba5a8d`), `assistants` ejecuta `node scripts/assistants.mjs`.

En `.github/workflows/lumina-simulation.yml` (blob `e11a11b5101c992396737f3520c427c2c6c4f350`):

- El workflow se activa por schedule, `workflow_dispatch` y push a `main` sujeto a su condición.
- Ejecuta `npm run assistants` y luego `npm run simulate`.
- Hace stage de `world-state.json` y `.lumina-assistant-memory.json`.
- No declara explícitamente `NEXO_LUMINA_MEMORY_PATH` en el YAML inspeccionado. Esto no demuestra que todos los entornos/workflow variables estén sanitizados; tampoco demuestra que el alias se haya configurado en una ejecución.
- GitHub Actions no es R1, pero su actor/capacidad sigue siendo relevante para el universo O7 ratificado.

### 2.3 Test existente

`tests/assistant-cli-decoupling.test.mjs` (blob `fe8aa7f87ed402926669ffbb9fbb748845146da4`) lanza el entrypoint real en una copia temporal y suministra `NEXO_LUMINA_MEMORY_PATH` para aislar la memoria. Esa técnica de test depende hoy de la misma interfaz ambiental que se propone retirar de producción. El test debe migrar a un seam de fixture no expuesto como configuración de producción, sin reducir su cobertura de preservación de payload Nexo opaco, fallo de JSON malformado, no escritura en Continuity y persistencia aislada.

## 3. Política normativa propuesta

### LP-1 — No confiar en el entorno heredado

El entrypoint no hereda autoridad de escritura a partir de `process.env`. La presencia de `NEXO_LUMINA_MEMORY_PATH` provoca rechazo fail-closed antes de cualquier I/O de estado/memoria. No se permite ignorar silenciosamente una variable configurada, porque eso ocultaría un despliegue mal configurado y haría ambiguo el destino efectivo.

### LP-2 — Un único destino Lúmina

El destino productivo es fijo en código/configuración interna versionada y pertenece a un namespace Lúmina dedicado. Su path canónico debe ser explícitamente distinto del archivo primario Continuity, locks, objetos de coordinación, temporales/publicación/reemplazo, root/namespace protegido y Chronicle protegido contra interferencia/colisión.

**Precondición pendiente:** la ubicación canónica exacta y su relación con el mapping root→stores P08 deben verificarse contra la decisión ya ratificada. Esta propuesta no inventa ni ratifica un nuevo root.

### LP-3 — Validación de identidad de destino

Antes de cualquier lectura/escritura, la implementación debe demostrar que el destino efectivo corresponde al archivo Lúmina aprobado y no puede resolverse mediante symlink/path traversal hacia el perímetro protegido. Si no puede demostrarlo, STOP sin crear, truncar, reemplazar, limpiar ni reparar ningún objeto.

No se presume que `resolve()`, una comparación textual de prefijos, un nombre de archivo distinto o un directorio padre aparente sean por sí solos una frontera de seguridad. La solución concreta debe respetar las restricciones del filesystem/plataforma dentro del modelo R1 y no introducir una primitiva de coordinación P07-C por inferencia.

### LP-4 — Todas las rutas de invocación cubiertas

El guard vive en el propio entrypoint de producción, no solo en un wrapper. Debe cubrir:
- `npm run assistants`;
- `node scripts/assistants.mjs`;
- invocación manual en Termux;
- invocación por workflow/job;
- procesos padre o launchers futuros dentro del universo P09 declarado.

No se puede usar un launcher alternativo para omitir el guard. Nuevos entrypoints, loaders o consumidores quedan sujetos a inventario O7/P09 y UNKNOWN-STOP hasta clasificarlos.

### LP-5 — Separación de stores preservada

Lúmina solo lee/escribe su memoria propia y campos propios. El payload histórico `nexo` continúa opaco y preservado según el contrato ya probado; no se interpreta, normaliza ni convierte en store operativo Nexo. La política no permite sincronización, alias ni fallback a Continuity/Chronicle.

### LP-6 — Fallo seguro sin efectos parciales

Variable prohibida presente, destino no verificable, ruta ausente/inconsistente, symlink inesperado, identidad ambigua o error de permisos: detener antes de modificar archivos. No intentar crear el destino alternativo, copiar datos, reparar, borrar temporales, liberar locks, readmitir ni degradar a otro store.

## 4. Criterios de aceptación verificables

El cambio técnico posterior solo puede declararse satisfecho si evidencia, en un SHA concreto:

| ID | Criterio | Evidencia requerida |
|---|---|---|
| LP-T1 | Variable ambiental prohibida | Con `NEXO_LUMINA_MEMORY_PATH` presente (ruta Continuity, ruta arbitraria, ruta vacía), el entrypoint falla antes de cualquier I/O/escritura; bytes de stores protegidos permanecen idénticos. |
| LP-T2 | Invocación directa cubierta | Ejecutar el entrypoint directamente no evita el rechazo. |
| LP-T3 | npm launcher cubierto | `npm run assistants` hereda la variable de prueba y falla igual, sin escritura. |
| LP-T4 | Workflow explícito | Workflow declara política de entorno limpia/no override y verifica precondición; esto complementa, nunca sustituye, LP-T1 en el entrypoint. |
| LP-T5 | Destino fijo | Sin variable, destino canónico único dentro del namespace Lúmina aprobado; prueba de ruta exacta y de no-colisión con el perímetro protegido. |
| LP-T6 | Ataques de path | Pruebas de symlink, parent symlink, path traversal, archivo preexistente y equivalentes de path soportados por R1; todos los casos ambiguos fallan sin modificar el target. |
| LP-T7 | Integridad de datos | Se preservan los tests actuales de memoria malformada, payload `nexo` opaco, no invención de `nexo`, revisión de estado y ausencia de creación de Continuity. |
| LP-T8 | Cobertura de superficie | Inventario de todos los launchers/workflows/callers del universo P09 y búsqueda de usos restantes de `NEXO_LUMINA_MEMORY_PATH`; ningún caller productivo alterno puede escribir fuera de la política. |
| LP-T9 | CI ligado a SHA | Suite relevante, guard P01-G independiente y pruebas nuevas pasan en el mismo SHA exacto; cualquier commit posterior de código exige nueva CI exact-SHA. |
| LP-T10 | Observación R1 | Solo si se autoriza aparte: invocación manual foreground en Android sandbox/Termux HOME privado, con captura exacta de entorno, path canónico y resultado. Una captura puntual no prueba exclusividad sostenida. |

Los tests de paths deben ejecutarse en directorios temporales desechables y nunca apuntar a stores reales. La observación R1, si se requiere, debe ser no destructiva y no realizar escrituras al perímetro protegido.

## 5. Plan de implementación propuesto (no ejecutado)

1. LP-1…LP-6 ya están ratificadas. Mantener C; no seleccionar ni implementar ubicación canónica hasta anclaje físico aprobado compatible con P08.
2. Preparar cambio mínimo en `scripts/assistants.mjs`: rechazo temprano del env override y uso del destino fijo aprobado.
3. Adaptar `tests/assistant-cli-decoupling.test.mjs` para aislar fixtures sin variable ambiental de producción; añadir LP-T1…LP-T8.
4. Revisar `.github/workflows/lumina-simulation.yml` para declarar explícitamente el entorno esperado y evitar overrides heredados/configurados; no tocar permisos `contents: write` salvo decisión separada, pues excede RAW-1.
5. Ejecutar pruebas focalizadas y suite autorizada; ejecutar guard P01-G de forma independiente; obtener CI para SHA exacto.
6. Reconciliar el resultado con O7 y P09. Si quedan actores, loaders, paths o superficies desconocidas, conservar UNKNOWN/OPEN.
7. Solo después de evidencia suficiente, proponer adjudicación del gate O7; no autocerrar P07-C, P05 ni M0.

## 6. Fuera de alcance y decisiones no tomadas

Esta propuesta no:
- implementa ni autoriza por sí sola el cambio de código;
- ratifica P07 V2.3 ni selecciona flock/fcntl/OFD/dirfd/openat2/marker/tombstone/epoch/daemon/journal;
- resuelve B2 replacement-safe cleanup ni B3 durable BLOCKED;
- convierte P09 en cobertura universal;
- afirma que el workflow actual haya ejercido RAW-1;
- afirma que la variable esté configurada en Termux o GitHub Actions;
- autoriza ejecución de Termux/POCO, escrituras reales, cleanup, readmission, commissioning o efectos protegidos;
- cambia `authorization: NOT_EVALUATED` ni levanta STOP.

## 7. Estado resultante

- RAW-1: STATIC CONDITIONAL WRITER CONFIRMED; R1 runtime use NOT OBSERVED; enforcement NOT DEMONSTRATED.
- Política LP-1…LP-6: RATIFICADA POR EL PROPIETARIO; implementación no autorizada; LP-2 anclaje físico BLOCKED.
- O7: UNKNOWN / OPEN; no PASS.
- P09: OPEN / UNKNOWN; universo declarado, sin claim universal.
- P07-C: UNKNOWN / BLOCKING; B2/B3 sin cambio.
- P05-C: RATIFICADA; P05 OPEN.
- NCS M0: INCOMPLETE.
- `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP.

## 8. Registro de no repetición

No repetir sin delta verificable:
- lectura estática de `scripts/assistants.mjs` y confirmación de `NEXO_LUMINA_MEMORY_PATH` → `fs.writeFile()` (blob citado arriba);
- lectura de `package.json` para `npm run assistants`;
- lectura del workflow Lúmina y confirmación de que el YAML inspeccionado no declara explícitamente el override;
- lectura del test `assistant-cli-decoupling` y constatación de que usa el override para fixtures;
- inventario previo P09, captura Termux UNSET, inventario de writers y perímetro ya ratificado.

Reabrir solo ante cambio de blobs/SHAs, caller/launcher nuevo, prueba contradictoria ligada a SHA/entorno o ratificación de esta política.


## DELTA — P08 ROOT→STORE RECONCILIATION: NO CANONICAL LÚMINA DESTINATION DERIVABLE (2026-12-06)

The existing P08 reconciliation was read from the current branch:
- File: `NEXO_NCS/BUILD/NCS_M0_P08_ROOT_TO_STORE_MAPPING_AND_CHRONICLE_INIT_RECONCILIATION_2026-11-07.md`
- Blob: `1ced1d0d9c435db9d224a5d347e16ea0d89af237`
- Its own status is **P08 OPEN / LAYOUT UNSELECTED / NO LAYOUT RATIFIED**.

P08 addresses the Nexo Continuity and Chronicle stores. It records `<root>/.nexo-continuity.json` and `<root>/.nexo-chronicle.json` only as an unratified candidate pair; the Chronicle filename, common resolver, CLI contract and migration are expressly not selected. It does not specify a canonical root or path for Lúmina's `.lumina-assistant-memory.json`.

The separate store-separation reconciliation (`NCS_M0_CONTINUITY_MIGRATION_AND_STORE_SEPARATION_2026-10-24.md`, blob `503fb64dedc999c0ac0f386de798dd3cce65b8f6`) supports keeping Lúmina learning memory distinct from operational Nexo Continuity. It does not ratify a physical Lúmina path.

**Adjudication:** LP-2's required canonical Lúmina destination cannot be resolved from P08. The current default filename, HOME directory, or any guessed subdirectory is not an approved mapping. Do not select or implement a destination by inference. LP-1…LP-6 were subsequently ratified by the owner on 2026-12-06; this does not select a physical path or authorize implementation. LP-2 remains blocked on an explicit, compatible Lúmina namespace/path decision. P08 remains OPEN and is not closed by this reconciliation.

No runtime, tests, package, workflow, stores, or device were changed or executed. No path was created, inspected operationally, or written. O7 remains UNKNOWN/OPEN; RAW-1 remains STATIC CONDITIONAL WRITER CONFIRMED / R1 USE NOT OBSERVED / ENFORCEMENT NOT DEMONSTRATED. NCS M0 remains INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP.


## DELTA — PAQUETE DE DECISIÓN DEL PROPIETARIO PARA NAMESPACE LÚMINA (2026-12-06)

Se preparó el documento `NEXO_NCS/DECISIONS/NCS_M0_O7_RAW1_LUMINA_MEMORY_NAMESPACE_OWNER_DECISION_2026-12-06.md` (commit inicial `d8a3f21cc6bd527fdc9b801244eb3f0a1967c785`).

Compara tres alternativas sin inventar una ruta:
- **A:** raíz de datos dedicada y de propiedad Lúmina, preferida como arquitectura permanente, pendiente de anclaje físico exacto por entorno.
- **B:** archivo fijo junto al proyecto/repo, no recomendado con la evidencia actual porque CWD/proyecto no demuestra root estable ni separación.
- **C:** deshabilitar temporalmente persistencia Lúmina y fallar explícitamente antes de I/O, recomendada como postura provisional si el propietario acepta que la memoria no persista durante el bloqueo.

La ratificación posterior del propietario adopta C como postura provisional y A como arquitectura permanente objetivo; ninguna está implementada. El paquete pide decisión explícita sobre postura provisional, arquitectura objetivo, LP-1…LP-6 y entornos admitidos (R1/Termux, workflow y desarrollo local). Ratificar arquitectura sin anclaje físico no habilita escrituras.

No se cambió runtime/tests/package/workflow ni se ejecutó Termux/CI/I/O de stores. LP-2 permanece BLOCKED; O7 UNKNOWN/OPEN; P08 OPEN; M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP.

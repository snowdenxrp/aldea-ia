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

# NCS M0 — Plan mínimo de implementación y verificación LP-1…LP-6 (RAW-1)

**Fecha:** 2026-12-06
**Rama:** `ncs-m0-p01g-template-interpolation-fix-2026-12-05`
**Estado:** IMPLEMENTACIÓN PARCIAL EN RAMA AISLADA; CI EXACT-SHA PENDIENTE; NO DESPLEGADO
**Ratificación:** LP-1…LP-6 ratificadas por el propietario el 2026-12-06.
**Gate:** O7 / RAW-1; no sustituye P09, P07-C ni P05.

## 1. Política vigente

- LP-1: rechazar `NEXO_LUMINA_MEMORY_PATH` antes de I/O.
- LP-2: destino único dentro de namespace dedicado de propiedad Lúmina; **no existe ruta física aprobada**. No habilitar persistencia ni inventar destino.
- LP-3: verificar identidad, ownership y separación antes de I/O permitido.
- LP-4: guard en entrypoint real; wrappers no pueden ser bypass.
- LP-5: mantener separación Lúmina/Nexo y payload histórico `nexo` opaco.
- LP-6: STOP antes de efectos parciales ante configuración o identidad ambigua.

Postura C: persistencia deshabilitada, fail-closed, sin fallback ni escrituras. Arquitectura A: raíz dedicada Lúmina como objetivo futuro, pendiente de anclaje por entorno. B no adoptada.

## 2. Límites por entorno

| Entorno | Estado contractual | Trabajo mínimo previsto |
|---|---|---|
| GitHub Actions | No persistencia de memoria entre ejecuciones | No invocar el writer ni stagear/publicar `.lumina-assistant-memory.json`; mantener solo simulación y artefactos permitidos. `main` conserva el flujo histórico; no integrar sin base segura y autorización. |
| R1 / Termux | No persistencia; sin operación nueva autorizada | No ejecutar ni capturar R1. Persistencia futura requiere root dedicado aprobado, aislamiento probado y autorización separada. |
| Desarrollo local | No persistencia; no presumir HOME/CWD/repo | No escribir memoria. Persistencia futura requiere root dedicado aprobado y aislamiento probado. |

P08 sigue OPEN/LAYOUT UNSELECTED y no define el root Lúmina.

## 3. Secuencia técnica mínima propuesta (no ejecutada)

### Fase A — Guard y modo sin persistencia
1. Hacer explícito el modo C como default.
2. Si `NEXO_LUMINA_MEMORY_PATH` está presente (incluida cadena vacía), rechazar al inicio antes de leer/escribir stores.
3. En modo C, no abrir, crear, truncar, reemplazar, borrar ni reparar memoria Lúmina. No usar fallback.
4. Conservar solo procesamiento no persistente que pueda demostrarse libre de I/O de stores protegidos y efectos parciales; en caso contrario, STOP.
5. No implementar LP-2 de persistencia ni LP-T5 hasta anclaje físico aprobado.

### Fase B — Fixtures y regresiones
6. Adaptar `tests/assistant-cli-decoupling.test.mjs`: fixtures mediante seam de test explícito que no sea interfaz ambiental productiva ni bypass activable en producción.
7. Probar override presente: ruta Continuity, ruta arbitraria y cadena vacía; rechazo previo a I/O.
8. Probar invocación directa y `npm run assistants`; ambos aplican el mismo guard.
9. Probar que modo C no crea ni modifica memoria, Continuity, Chronicle, locks ni temporales; comparar bytes/hash en fixtures desechables.
10. Preservar pruebas de JSON malformado, payload `nexo` opaco, no invención de `nexo`, revisión de estado y ausencia de creación de Continuity.
11. Symlink, parent symlink, traversal y target preexistente se prueban solo en fixtures temporales. Sin root aprobado, esos casos no declaran LP-T5 satisfecho.

### Fase C — Workflow y cobertura
12. En workflow Lúmina, retirar invocación del writer y stage/push de `.lumina-assistant-memory.json`; mantener no persistencia entre runs. No cambiar `contents: write`, triggers ni permisos como parte de RAW-1.
13. El guard del entrypoint rechaza override aunque el workflow omita el writer.
14. Reconciliar contra el cambio aislado existente; no duplicar si el blob ya coincide. No desplegar en `main` mientras la divergencia impida integración segura.
15. Reutilizar inventario P09; ampliar solo ante caller/launcher nuevo o cambio de blob. No afirmar cobertura universal por búsquedas parciales.

## 4. Matriz de aceptación

| Criterio | Resultado exigido | Condición |
|---|---|---|
| LP-T1 | Override presente, incluso vacío, provoca rechazo antes de I/O; fixtures protegidos byte-identical | Implementación/tests autorizados |
| LP-T2 | Invocación directa no evade el guard | Implementación/tests autorizados |
| LP-T3 | Launcher npm aplica el mismo rechazo | Implementación/tests autorizados |
| LP-T4 | Workflow no invoca writer ni persiste memoria Lúmina | Cambio autorizado; integración segura |
| LP-T5 | Root/path único, aprobado y no colisionante | **BLOCKED:** anclaje físico no aprobado |
| LP-T6 | Symlink/traversal/alias ambiguo falla sin modificar target | Solo fixtures temporales; persistencia real bloqueada |
| LP-T7 | Integridad y separación de stores conservadas | Implementación/tests autorizados |
| LP-T8 | Callers/launchers del universo P09 clasificados; desconocidos UNKNOWN-STOP | Reutilizar inventario; ampliar solo ante delta |
| LP-T9 | Suite relevante, guard P01-G y pruebas nuevas pasan en SHA exacto CI | CI debe referenciar SHA final exacto |
| LP-T10 | Observación invocation-bound R1 | **FUERA DE AUTORIZACIÓN ACTUAL**; autorización específica |

Los tests de path nunca apuntarán a stores reales.

## 5. Gates y condiciones de parada

- LP-T5 no bloquea mantener modo C; sí bloquea habilitar persistencia.
- Si el writer no puede operar sin memoria, detener explícitamente antes de store I/O; no simular éxito ni fallback.
- Incertidumbre sobre root, symlink, ownership, caller, entorno o efecto parcial implica STOP/UNKNOWN.
- No seleccionar primitiva P07-C. B2 replacement-safe cleanup y B3 durable non-AVAILABLE permanecen independientes.
- No alterar P05 ni ampliar P09 por suposición.
- No ejecutar runtime, tests, CI, workflow, Termux, filesystem operativo ni I/O de stores bajo este plan.

## 6. Autorización requerida antes de implementar

El propietario concedió autorización explícita para cambios acotados en `scripts/assistants.mjs` y tests asociados en rama aislada, manteniendo C sin resolver root A. No incluye R1, stores reales, permisos protegidos, `main`, PR #110 ni efectos protegidos. CI exact-SHA sigue siendo condición de validación; no declarar PASS anticipado.

## 7. Estado

Política LP-1…LP-6 RATIFICADA; implementación modo C PARCIAL en rama aislada; CI exact-SHA PENDING; no desplegado. LP-2 persistence BLOCKED pending approved physical anchor. O7 UNKNOWN/OPEN; RAW-1 enforcement NOT DEMONSTRATED; P08 OPEN/LAYOUT UNSELECTED; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05 OPEN; NCS M0 INCOMPLETE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP.

## 8. No repetición

Reutilizar blobs ya documentados de `scripts/assistants.mjs`, `package.json`, `tests/assistant-cli-decoupling.test.mjs`, workflow Lúmina, matriz de anclajes y P09. No repetir inspecciones sin cambio de blob/SHA, nuevo caller o contradicción concreta. El cambio futuro debe partir de rama aislada con Git status/HEAD verificados; no integrar sobre `main` ni PR #110 por atajo.

# NCS M0 — Plan mínimo de implementación y verificación LP-1…LP-6 (RAW-1)

**Fecha:** 2026-12-06
**Rama:** `ncs-m0-p01g-template-interpolation-fix-2026-12-05`
**Estado:** PLAN DOCUMENTAL; NO IMPLEMENTADO; REQUIERE AUTORIZACIÓN DE IMPLEMENTACIÓN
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

Este documento no autoriza implementación. Antes de Fase A/B/C se requiere autorización explícita para cambios acotados en `scripts/assistants.mjs`, tests asociados y workflow Lúmina en rama aislada; confirmar que el cambio inmediato solo hace cumplir C y no resuelve el root A; mantener excluidos R1, stores reales, permisos protegidos, `main`, PR #110 y efectos protegidos. CI exact-SHA es condición de validación, no PASS anticipado.

## 7. Estado

Política LP-1…LP-6 RATIFICADA; implementación NOT AUTHORIZED / NOT EXECUTED. LP-2 persistence BLOCKED pending approved physical anchor. O7 UNKNOWN/OPEN; RAW-1 enforcement NOT DEMONSTRATED; P08 OPEN/LAYOUT UNSELECTED; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05 OPEN; NCS M0 INCOMPLETE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP.

## 8. No repetición

Reutilizar blobs ya documentados de `scripts/assistants.mjs`, `package.json`, `tests/assistant-cli-decoupling.test.mjs`, workflow Lúmina, matriz de anclajes y P09. No repetir inspecciones sin cambio de blob/SHA, nuevo caller o contradicción concreta. El cambio futuro debe partir de rama aislada con Git status/HEAD verificados; no integrar sobre `main` ni PR #110 por atajo.

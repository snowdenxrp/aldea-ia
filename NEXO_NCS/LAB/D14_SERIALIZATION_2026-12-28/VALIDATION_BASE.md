# D14 — Fijación de base técnica para validación posterior (2026-12-28)

## Propósito

Siguiente delta del laboratorio D14, después de 12 pruebas puntuales aprobadas en dos ejecuciones. Sin repetir tests, sin modificar producto ni declarar candidato final de aceptación. Se comprueban identidades de objetos Git en las ramas relevantes para determinar **dónde es aplicable la evidencia de los archivos ensayados** y qué referencia puede servir de base de validación posterior. No se evalúan los mecanismos de seguridad ni se reactivan ensayos suspendidos.

HEAD del laboratorio antes del delta: `b5102014adcc748cceb9d77ff84a237bbd34232a`. Los cinco árboles recursivos recuperados de GitHub no estaban truncados. Comparación por ruta y blob; `=` significa misma SHA de blob que el laboratorio; `—` significa ruta ausente en la referencia, no prueba de ausencia de funcionalidad equivalente en otros lugares.

## Referencias exactas

| Referencia | Commit | Árbol |
|---|---|---|
| Laboratorio | `b5102014adcc748cceb9d77ff84a237bbd34232a` | `b5102014adcc748cceb9d77ff84a237bbd34232a` |
| `main` | `49495f8105e80ad5a98c63fe5cc0ed64ecfd7cb6` | `11655ab45a6aaa11eb31d75747c2f59eb96c73fa` |
| `ncs-m0-claude-adversarial-audit-2026-12-28` | `593af0a3bd38be943107dd2886583520516dc110` | `d838eb9df1b9cad8ae950689cc017579b9831581` |
| `ncs-m0-b2-lock-release-race-reproduction-2026-12-22` | `70f7757c5167e095690abaf321bf80dbac337f03` | `23e61d22f18f1e58ebd41a3a0e5ef11ed6fb9411` |
| `ncs-m0-p01g-template-interpolation-fix-2026-12-05` | `d73bbfcb84fdc2fe7810cb3894b080d7ced54c9d` | `8934d570daebbd43d872c6cedadad8327646a108` |

## Proyección seleccionada para D14

16 rutas: módulo probado, fuentes y pruebas relacionadas con los límites del inventario §9, configuración de ejecución. No representa un cierre transitivo de dependencias o una lista de todos los entrypoints.

| Referencia | Iguales | Diferentes | Ausentes |
|---|---:|---:|---:|
| `main` | 0/16 | 2 | 14 |
| `ncs-m0-claude-adversarial-audit-2026-12-28` | 16/16 | 0 | 0 |
| `ncs-m0-b2-lock-release-race-reproduction-2026-12-22` | 16/16 | 0 | 0 |
| `ncs-m0-p01g-template-interpolation-fix-2026-12-05` | 13/16 | 3 | 0 |

| Ruta | Blob laboratorio | main | Auditoría 28-dic | B2 22-dic | P01G 05-dic |
|---|---|---|---|---|---|
| `src/nexo/core/resource-limits.mjs` | `98355d5dc8298695233495d4bab2264b3eeba7b3` | — | = | = | = |
| `src/nexo/core/chronicle-store.mjs` | `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a` | — | = | = | = |
| `src/nexo/core/continuity-store.mjs` | `4a32531175ca42ea2bc34513d7be0fce640abd8c` | — | = | = | = |
| `src/nexo/core/continuity-store-internal.mjs` | `440870f546b2ce8e4c497b348945ca3b71253872` | — | = | = | `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7` |
| `src/nexo/core/continuity-contract.mjs` | `6ea25fa828ca7ceb9c82984e2a7e768888b2cd8a` | — | = | = | = |
| `src/nexo/core/mission-admission-contract.mjs` | `d4ddd88c6c59827e944f8811d00e52cea336f0c1` | — | = | = | = |
| `src/nexo/application/mission-request-preview.mjs` | `4e317b646d0c7b7403acfb63732dec8c3fe7778b` | — | = | = | = |
| `scripts/nexo.mjs` | `e471eb478a09aa8a9a8323795583e198cdf0a127` | — | = | = | = |
| `tests/nexo/chronicle-runtime.test.mjs` | `96704027abe6dbde308ce9b86a4597985afe3069` | — | = | = | = |
| `tests/nexo/chronicle-store.test.mjs` | `cef642f262b4456f2a3c39626781ba359c611650` | — | = | = | `8e182932ae98ad40c3655f6be3bf5e0585bfac26` |
| `tests/nexo/continuity-store.test.mjs` | `83793b4f86db9ec070d6d2669032bed25f80216a` | — | = | = | `5c622a3c3bd95ba996b57e7ee7037f43e33f06da` |
| `tests/nexo/mission-request-preview.test.mjs` | `bf3d224261178125f2e06faab58b3527d4369c9c` | — | = | = | = |
| `tests/nexo/mission-preview-input-resource-limit.test.mjs` | `0da8f9caa4dbda97a9ce62c4158c7a255a90fe4c` | — | = | = | = |
| `tests/nexo/support/continuity-test-support.mjs` | `b329cea29b63e8642a9d6b58aa29a248fd7af5ff` | — | = | = | = |
| `package.json` | `3e3c5c2b950ef6539a6de2e94268c38190ba5a8d` | `a9bc2306543d34808f3b5f6ac1ec2d588f77ca14` | = | = | = |
| `.github/workflows/nexo-deterministic-tests.yml` | `16c855ad89850a37a1131156f8bddddb86bbedb8` | `0f8c0881f67ef966c0f7404399ce2e53425ba001` | = | = | = |

## Identidad fuera del árbol documental/laboratorio NEXO_NCS

Comparación adicional de todas las entradas no-directorio fuera de `NEXO_NCS/`, por ruta + tipo + modo + SHA (no sólo las 16 rutas). Se excluye **todo** NEXO_NCS del segundo cotejo; ello no implica que todos sus archivos sean documentación ni que las decisiones sean intercambiables.

| Referencia | Entradas laboratorio | Entradas referencia | Rutas discrepantes |
|---|---:|---:|---:|
| `main` | 2471 | 2374 | 154 |
| `ncs-m0-claude-adversarial-audit-2026-12-28` | 2471 | 2471 | 0 |
| `ncs-m0-b2-lock-release-race-reproduction-2026-12-22` | 2471 | 2471 | 0 |
| `ncs-m0-p01g-template-interpolation-fix-2026-12-05` | 2471 | 2467 | 8 |

Auditoría y B2 tienen identidad completa fuera de NEXO_NCS respecto a la base del laboratorio; el examen de blobs en el árbol completo descubre respectivamente 6 y 14 diferencias, todas dentro de NEXO_NCS. No se examina el contenido de esas diferencias adicionales ni se equiparan las decisiones normativas de las ramas. Main no es una base equivalente a este laboratorio. La rama P01G comparte el módulo ensayado, pero no la proyección completa.

## Adjudicación y siguiente paso

- **Base técnica recomendada para preparar validación (no SHA final):** la referencia de auditoría `593af0a3bd38be943107dd2886583520516dc110`, porque es el padre de partida documental del laboratorio y presenta identidad exacta fuera de NEXO_NCS con el laboratorio y B2. Se mantiene B2 como referencia histórica independiente; no fusionar ramas ni inferir que todos sus expedientes o gates estén cerrados.
- El blob `98355d5dc8298695233495d4bab2264b3eeba7b3` del módulo ensayado coincide en laboratorio, auditoría, B2 y P01G; la prueba local se conserva vinculada a esos bytes, no a la ejecución integral de esas ramas.
- Main no contiene 14/16 rutas seleccionadas y sus otras dos tienen blobs distintos: no trasladar evidencia D14 a main ni usarlo como sustituto del candidato sin decisión explícita.
- Próxima validación funcional integral requiere candidato de producto ratificado, alcance/entorno y autorización correspondientes. D16 requiere CI del SHA exacto, no equivalencia de árboles, recibos de otro SHA ni una mera rama documental. El perfil ratificado 22-oct no acepta presupuesto agregado de disco/heap; la decisión sobre alcance y la evidencia del entorno siguen pendientes; no inventar umbrales ni exigir un servicio concurrente como condición automática.
- **No repetir** inventario §§6–9, pruebas de tamaño ni este cotejo mientras no cambie una referencia relevante. No se abrió tarea Codex, no se ejecutaron pruebas/CI y no se hicieron cambios en Core, gates, workflows, main, producto, dispositivo ni ramas históricas.

Estado: D14 parcial con 12 casos funcionales ejecutados previamente; D16 pendiente; M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP. CJ3-T8 PAUSED/NOT-RUN. No implica avances en otros bloqueos.

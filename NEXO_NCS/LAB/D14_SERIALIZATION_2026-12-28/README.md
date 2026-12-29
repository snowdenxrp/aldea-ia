# NCS M0 — D14 / evidencia de serialización sintética

Fecha: 2026-12-28. **Resultado de tarea funcional acotada: 6/6 PASS.** No declara M0 completo ni D14 global cerrado.

## Alcance y autorización

El propietario autorizó específicamente verificar el checkpoint y SHA candidato, crear una rama aislada, crear y ejecutar pruebas sintéticas y publicar/confirmar el resultado. Esta prueba sólo ejerce las funciones de medición y validación de tamaño serializado de datos sintéticos en memoria. No utiliza una instancia de Nexo, adapters, stores reales, inicialización operacional, locks, red, dispositivo, efectos, pruebas suspendidas ni servicios externos. No cambia código Core, configuración, perfiles, tests preexistentes, package, gates, STATUS, workflows ni main.

El SHA de partida es el checkpoint documental remoto `593af0a3bd38be943107dd2886583520516dc110`, rama `ncs-m0-claude-adversarial-audit-2026-12-28` (árbol `d838eb9df1b9cad8ae950689cc017579b9831581`, no truncado). Es **referencia de laboratorio para esta prueba**, no selección de SHA final de producto. Rama aislada: `ncs-m0-d14-serialized-resource-limit-lab-2026-12-28`, verificada al crearla desde ese SHA. Perfil aprobado: `NEXO_NCS/DECISIONS/NCS_M0_RESOURCE_BUDGET_PROFILE_ACCEPTED_2026-10-22.md`, blob `4c1adaafda91ccf1e9b760d528b6c121c490e19e`.

## Custodia de los bytes

| Artefacto | Git blob | SHA-256 |
|---|---|---|
| `src/nexo/core/resource-limits.mjs` (copia local exacta del checkpoint, sin edición) | `98355d5dc8298695233495d4bab2264b3eeba7b3` | `16cef2c22c4d996ac21e2e75b3eddb256b2e0159f1e85589e720cf0ebc0b5a4e` |
| `serialization-boundaries.test.mjs` (único nuevo archivo de prueba en laboratorio) | `dab527bcaf8a18ff74334ace4f7b7a46daf4e56b` | `0512013cb1fc06c6c195f40fbbfb99d7e0fc51bd0e93ca9f5e6d911f735a25cb` |
| `execution.txt` (salida original, sin edición) | `2d88e816502442fe477e15fd1f851636fb4d8fe2` | `abdb15af294978b8682021e5a7916f0303827ff5e7a066a46b74038732a2a0fe` |

La prueba se ejecutó directamente en un directorio temporal del entorno de trabajo disponible con exactamente la copia del módulo de origen y el archivo de prueba anterior, no mediante checkout íntegro de un commit y no mediante CI. Los hashes de ambos archivos se comprobaron antes de la ejecución. El test se publicó después como commit `399da4c76582bec93fea40cc62d12161dbaf2445`; el árbol remoto confirma el mismo blob de prueba y el módulo fuente intacto. No afirmar que se ejecutó un commit que todavía no existía.

## Método y resultado

Entorno observado: Linux x86_64, Node.js v24.24.0; proceso de prueba con límite de heap configurado de 512 MiB, timeout 120 s y concurrencia de test 1. Una ejecución; exit code 0. Comando desde la raíz de la copia aislada (no se necesita paquete externo):

```sh
timeout 120s node --max-old-space-size=512 --test --test-concurrency=1 NEXO_NCS/LAB/D14_SERIALIZATION_2026-12-28/serialization-boundaries.test.mjs
```

Oráculo de tamaño: codificación UTF-8 mediante TextEncoder de JSON formateado y terminador de línea, comparada con el helper de medición. Fixtures con cadenas Unicode sintéticas distribuidas entre registros; sin carga de archivo real ni contenido de usuario. Los registros son objetos sintéticos del contrato **del helper**, no se presentan como documentos semánticamente válidos de Continuity/Chronicle para el runtime.

| Helper de presupuesto | Límite ratificado (bytes) | Tamaño medido | Resultado esperado y observado | Estado |
|---|---:|---:|---|---|
| Continuity | 16777216 | 16777215 | Aceptado | PASS |
| Continuity | 16777216 | 16777216 | Aceptado | PASS |
| Continuity | 16777216 | 16777217 | Rechazado por límite | PASS |
| Chronicle | 33554432 | 33554431 | Aceptado | PASS |
| Chronicle | 33554432 | 33554432 | Aceptado | PASS |
| Chronicle | 33554432 | 33554433 | Rechazado por límite | PASS |

Se comprobaron los códigos de rechazo esperados en los dos excesos y que el tamaño serializado del fixture no cambió. 6 tests, 6 pass, 0 fail, 0 skip, 0 cancelled. El runner informó 2474.76179 ms como duración, **no** una medición reproducible de rendimiento, memoria residente ni presupuesto agregado.

## Lectura estricta

- **Brecha puntual resuelta para los helpers y los bytes ejecutados:** igualdad exacta en los topes 16/32 MiB y su inmediato entorno funcional. Evidencia nueva, no sólo documental.
- **No queda acreditado:** validación semántica de documentos, lectura real, preservación de archivos/revisiones frente a rechazo, persistencia, concurrencia, recuperación, aplicación a todos los entrypoints, límite total de memoria/disco, el runtime de TH-01 B, CI completo ni el eventual SHA final del producto. No se altera ningún estado técnico fuera de esta tarea.
- Los 10/10 topes de la decisión y sus precedentes siguen inventariados en el documento de aceptación §9. No repetir este test sin cambio pertinente de fuente, contrato, artefacto o entorno. Para aceptación final, aplicar evidencias a la versión candidata real según el criterio D14/D16.
- Se usó ejecución directa del entorno de trabajo; no se abrió tarea remota de Codex Tasks porque esa interfaz no estuvo disponible. No se requirió una compra ni servicio nuevo.

**Estado conservado:** D14 cobertura parcial con evidencia incremental; D16 pendiente para SHA final. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP; TH-01 B viabilidad UNKNOWN. CJ3-T8 PAUSED/NOT-RUN. No mover main ni ramas de producto por esta evidencia.


---

## D14 — lectura UTF-8 de archivos sintéticos en los límites exactos (2026-12-28)

Base de esta ejecución: `7746b1ad6cff3963a064f6327cfd7460a71355a2`. Segundo ensayo funcional complementario, sin repetir el de serialización en memoria. Módulo `src/nexo/core/resource-limits.mjs` intacto: blob `98355d5dc8298695233495d4bab2264b3eeba7b3`, SHA-256 `16cef2c22c4d996ac21e2e75b3eddb256b2e0159f1e85589e720cf0ebc0b5a4e`.

Artefactos: `read-boundaries.test.mjs` (blob `95b131d214388301a76fb1909b4492c97d2961bd`, SHA-256 `88bad6f09e6af7fab5c143f6339a6ddfa351c97ac6abb8bf6c1561d8b548e1fd`) y `read-execution.txt` (blob `9411f53334344cfa49331fefd000800602df3fd3`, salida exacta del runner). Fuente y prueba comprobadas antes de ejecutar en copia aislada de archivos, no checkout integral ni CI. Los artefactos se publican después del ensayo.

Entorno: Linux x86_64, Node v24.24.0; una ejecución, timeout 120 s, heap máximo configurado 512 MiB, concurrencia 1.

```sh
timeout 120s node --max-old-space-size=512 --test --test-concurrency=1 NEXO_NCS/LAB/D14_SERIALIZATION_2026-12-28/read-boundaries.test.mjs
```

Método: archivos temporales creados y eliminados exclusivamente por el propio test; texto UTF-8 sintético con caracteres de dos bytes y carácter ASCII opcional. Se compara el límite declarado con el valor esperado, el tamaño del texto con `stat`, y para lecturas aceptadas se comprueba tamaño en bytes y SHA-256 del texto devuelto contra el original. Para el inmediato superior se comprueba rechazo con el código sintético proporcionado al helper `D14_SYNTHETIC_FILE_LIMIT_EXCEEDED`. Las denominaciones Continuity/Chronicle sólo indican el tamaño ratificado, no la invocación de sus almacenes.

| Perfil | Límite (bytes) | Fixture (bytes) | Resultado observado y esperado | Estado |
|---|---:|---:|---|---|
| 16 MiB | 16777216 | 16777215 | Aceptado, texto íntegro | PASS |
| 16 MiB | 16777216 | 16777216 | Aceptado, texto íntegro | PASS |
| 16 MiB | 16777216 | 16777217 | Rechazado por límite | PASS |
| 32 MiB | 33554432 | 33554431 | Aceptado, texto íntegro | PASS |
| 32 MiB | 33554432 | 33554432 | Aceptado, texto íntegro | PASS |
| 32 MiB | 33554432 | 33554433 | Rechazado por límite | PASS |

**Resultado:** 6/6 pruebas nuevas PASS, 0 fail, 0 skip, 0 cancelled, exit 0. Duración informada 2283.144672 ms (no constituye medición de rendimiento o consumo agregado). Acumulado del laboratorio: 12 casos de dos ejecuciones separadas, 6 de serialización y 6 de lectura; no es cobertura total de D14.

No se acredita validación de documentos reales, integración del runtime, límites agregados, resiliencia/persistencia, ni D16/CI sobre el candidato final. No se accede a almacenes reales ni se cambian Core, workflows, gates o ramas de producto. Ejecución directa del entorno disponible; sin nueva tarea remota Codex. Mantener M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP y CJ3-T8 PAUSED/NOT-RUN. Evitar repetir ambos ensayos sin cambio pertinente; conservar artefactos para trazabilidad y validación posterior del candidato final conforme a los criterios D14/D16.


---

## D14 — compatibilidad documental por identidad de Git (2026-12-28)

Nuevo análisis `VALIDATION_BASE.md` sobre HEAD `b5102014adcc748cceb9d77ff84a237bbd34232a`: 16/16 rutas seleccionadas iguales en auditoría y B2, 13/16 en P01G, 0/16 en main (14 ausentes, 2 diferentes). Auditoría y B2 también coinciden con el laboratorio en todas las entradas externas a NEXO_NCS por ruta, tipo, modo y SHA. La auditoría `593af0a3bd38be943107dd2886583520516dc110` es **base técnica propuesta de preparación**, no candidato final. No se transfieren PASS de ejecución integral ni CI a otras ramas; no se repiten las 12 pruebas. Sin nuevo estado técnico.

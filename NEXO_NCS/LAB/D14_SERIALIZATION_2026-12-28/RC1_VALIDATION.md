# Nexo M0 RC1 · Condiciones de validación D14 y D16

28 de diciembre de 2026

La rama `ncs-m0-rc1-2026-12-28` se creó desde `ncs-m0-claude-adversarial-audit-2026-12-28` en `593af0a3bd38be943107dd2886583520516dc110`, árbol `d838eb9df1b9cad8ae950689cc017579b9831581`. Se conserva el snapshot completo de auditoría sin incorporar los archivos del laboratorio. RC1 queda preparada para evaluación. M0 INCOMPLETE, authorization NOT_EVALUATED, protected effects STOP, UNKNOWN-STOP. Se mantienen los bloqueos y pausas vigentes.

## Control de versión

Antes y después de cada ejecución verificar que la referencia RC1 y el checkout corresponden al SHA anterior. Registrar árbol, cambios locales, entorno, versiones de Node y npm, resolución de dependencias, comando, salida y código de retorno. Si cambia el producto o sus pruebas, identificar el nuevo SHA y reevaluar la evidencia afectada. Conservar los recibos anteriores por separado. Guardar evidencia fuera de RC1.

## D14 · Pendiente

Aplicar NEXO_NCS/DECISIONS/NCS_M0_RESOURCE_BUDGET_PROFILE_ACCEPTED_2026-10-22.md y la trazabilidad del expediente de aceptación §9. Usar datos sintéticos y directorios temporales aislados.

| Recurso | Máximo inclusivo | Referencia en tests/nexo |
|---|---|---|
| stdin | 262144 bytes | chronicle-runtime.test.mjs |
| Entrada Chronicle | 262144 bytes UTF-8 | chronicle-store.test.mjs |
| Entradas Chronicle | 10000 | chronicle-store.test.mjs |
| Documento Chronicle | 33554432 bytes | chronicle-store.test.mjs |
| missions y executions | 10000 por colección | continuity-store.test.mjs |
| attempts, doNotRepeat y effectJournal | 20000 por colección | continuity-store.test.mjs |
| Documento Continuity con envoltura | 16777216 bytes | continuity-store.test.mjs |

1. Para cada uno de los diez topes registrar ruta, caso, valor real, resultado esperado y observado. Verificar aceptación del máximo con datos válidos y rechazo del exceso inmediato sin truncar ni eliminar historial. Medir bytes UTF-8 y contar cada colección por separado. Mantener aparte la cobertura de preview de 4 MiB en mission-request-preview.test.mjs y mission-preview-input-resource-limit.test.mjs.
2. Comprobar lectura acotada del documento existente y control del candidato antes de parsear o materializar el documento completo. Exigir evidencia del punto de comprobación. El tamaño por stat y el resultado de rechazo por sí solos son insuficientes.
3. Verificar tamaño y cardinalidad en admisión y commit bajo la exclusión que protege la escritura. Ante rechazo previo, comparar bytes y revisión antes/después y ausencia de directorios o locks evitables. Si falta evidencia en una ruta, dejarla pendiente. Mantener los ensayos suspendidos en pausa.
4. Documentar qué rutas del producto y entorno local quedan acreditados. Separar Linux CI de Android/Termux R1 y justificar cualquier equivalencia. El presupuesto agregado de heap/disco sigue abierto sin cuota ratificada.
5. Aceptar D14 únicamente con evidencia aplicable de los límites y garantías anteriores en el alcance final. Los 12 casos previos de helpers en el laboratorio `f56bd4d92247a62cae3e84abcd29d6de2480f7d0` son complementarios. Sus archivos de prueba no forman parte de RC1.

## D16 · Pendiente

La consulta de Actions por SHA al preparar el expediente devolvió 0 ejecuciones. El filtro push de .github/workflows/nexo-deterministic-tests.yml excluye RC1. El archivo declara workflow_dispatch. Para la validación autorizada comprobar disponibilidad en GitHub y seleccionar expresamente la referencia RC1. Confirmar el SHA resuelto. Si el disparo no está disponible, conservar D16 pendiente y registrar el impedimento.

- Verificar en el job tests de ubuntu-latest con Node 22 checkout, instalación npm install, npm test, guard P01-G independiente y regresión de limpieza temporal. El script npm test incluye los cinco archivos D14 citados. Comprobar en los logs que se ejecutaron los casos aplicables y revisar las demás suites exigidas por los contratos de la versión final.
- Exigir implementación y pruebas correspondientes en el mismo SHA, head_sha exacto, ejecución completed/success y pasos requeridos exitosos. Conservar enlace, ID de run, intento, job, fecha, logs y versiones efectivas. Una cancelación, omisión o resultado de otro SHA deja evidencia pendiente. Registrar fallos y su resolución sin descartar intentos anteriores.
- Una CI verde con contratos obligatorios aún pendientes resulta insuficiente para D16. No extrapolar a aceptación global, commissioning ni autorización de efectos.

## Registro para cada ejecución

| Criterio y caso | SHA y árbol | Entorno | Comando o run/job | Esperado y observado | Evidencia | Dictamen |
|---|---|---|---|---|---|---|
| D14 | RC1 | Por registrar | Pendiente | Pendiente | Falta validación de producto | PENDING |
| D16 | RC1 | Por registrar | Pendiente | Pendiente | Falta CI aplicable | PENDING |

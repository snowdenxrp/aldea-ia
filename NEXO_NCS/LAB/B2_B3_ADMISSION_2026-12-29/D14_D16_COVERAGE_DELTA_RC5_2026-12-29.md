# D14/D16 · delta de cobertura para RC5, sin repetir ejecuciones

2026-12-29 · Sol Alta · Revisión documental sobre el candidato inalterado

## 1. Identidad y evidencia existente

- RC5: 80534d5dfbfe862b78db4727c225aa7bc789365d, árbol 82ec5dc03611911120c8302571442c05a570460d.
- Recepción de resultados: 72833dadce8776ba00e4d98458a5c1168c26fc44, directorio NEXO_NCS/LAB/D14_SERIALIZATION_2026-12-28: RC5_VALIDATION.md (46bf7f29599c1abe50526216605c77a04fe81464), RC5_RECEIPT.json (577a32017aed6a46bba5ec5bc936034879ad9265), RC5_LOCAL.json (7f3510e4ca3131d8a62e9e5b1c2000254421e95d), RC5_IO.json (83eb9454cfc8d2a39ce0c11cd6aa17ad2ad266a3).
- NCS_M0_FINISH_LINE_AND_ACCEPTANCE_CRITERIA_2026-10-24.md, blob 3d9c0f32413d1f93fc120fb32585dca4451f263a, §3 C11, D14–D17; perfil aceptado NCS_M0_RESOURCE_BUDGET_PROFILE_ACCEPTED_2026-10-22.md, blob 4c1adaafda91ccf1e9b760d528b6c121c490e19e, §Decisión y límites de la aceptación. Ambos en árbol RC5.
- Matriz M0_ACCEPTANCE_MATRIX_RC5_2026-12-29.md: 9ae714616f504e8bafb34107aefba64546c7585a, blob 150e198711f644a1a6309139d18466e3f0cb211b; D14/D16 favorables, no adjudicados.

Control de consistencia de recibos (no nueva ejecución ni recuperación repetida de logs): se cotejó programáticamente el árbol RC5 completo no truncado con los 52 paths/blobs del recibo, los 10 blobs de workflows, package.json (3c9a831a6a8a30ec437215adea307880c2464549) y las 91 posiciones/comandos del script. Correspondencia 52/52, 10/10, 42 por npm, 28 por invocación directa con 18 en ambos conjuntos y 10 exclusivamente directas: unión 52. Los 10 registros de run/job tienen SHA RC5, checkout confirmado y conclusión success; 97 pasos success según recibos. Ningún archivo no mapeado. No se reejecutó CI ni se releyeron sus logs remotos individuales. Este control acredita coherencia de la evidencia histórica, no exhaustividad semántica.

## 2. D14: separar límite de la entrada, capacidad y alcance del resultado

Se conservan los 10 máximos aceptados y los 10 contrastes experimentales exacto/exceso ya registrados en RC5_VALIDATION, con sus propios oráculos. Los 22 casos externos y las 7 mediciones adicionales no cuentan como CI. No repetirlos.

| Superficie | Evidencia selectiva en RC5 | Disposición |
|---|---|---|
| stdin y entrada individual | chronicle-runtime.test.mjs L1628–1677 (npm 56; run 52597204310); chronicle-store.test.mjs L913–945; RC5_IO.entry (cero operaciones de interfaz de archivos) | Favorable; entrada CLI demasiado larga no crea stores, entrada directa demasiado larga no admite misión ni inicializa Chronicle. |
| Cardinalidad y bytes Chronicle/Continuity | chronicle-store.test.mjs L813–948; continuity-store.test.mjs L39 y L846–925; RC5_VALIDATION y RC5_IO | Favorable por store; los tests de dominio no demuestran por sí solos el resultado completo de una operación entre stores. |
| Preview por archivo, 4 MiB (frontera adicional, no un undécimo máximo ratificado en el perfil de 10) | mission-request-preview.test.mjs, blob bf3d224261178125f2e06faab58b3527d4369c9c, L108–164, npm 78, run 52597574321 | Ambos CLI tienen casos válidos en límite exacto y rechazo N+1, no dispatch/persistencia declarados, bytes de Continuity preservados. No abrir otra prueba equivalente. |
| Preview estructural | mismo test L166 y siguientes; reconciliación histórica NCS_M0_E_MISSION_PREVIEW_ADMISSION_RECONCILIATION_2026-10-23.md, b17a15a0853dc8f6971608b1bfaf56a6001135f0 | Existencia de casos de pasos, dependencias, profundidad, nodos, bytes de cadenas y agregado estructural; no son cuota total de heap. No se rediseña admisión de preview. |
| Límites operativos auxiliares | resource-limits.mjs, e0aff457211a8e533f0ec102080d202b49c197a9, L3–19: owner 4096 bytes, escaneo 10000 entradas, temporales obsoletos 4096 | Distintos de los 10 ratificados. chronicle-store.test.mjs L411–418 y continuity-store.test.mjs L288–295 rechazan owner excesivo y preservan objeto. temporary-cleanup-bounds.test.mjs (730c152eeecb9d0f3d0c5f685d27e37159353903, npm 90) prueba exceso de temporales, bytes preservados y cero eliminaciones. No se localizó en estos tests revisados demostración de cada frontera exacta de estos tres topes; comprobar aplicabilidad y cobertura antes de proponer un test. No considerar estos máximos nuevos acuerdos. |
| Heap/disco agregado/concurrencia de servicio | Perfil aceptado excluye aprobación de cuota agregada y mantiene cuestión abierta antes de servicio concurrente/multiusuario. NCS_M0_AGGREGATE_RESOURCE_BUDGET_GAP_ANALYSIS_2026-10-23.md, abec8b1d97e6db64b79a689d113073d2559bfeda | No afirmar garantía agregada; tampoco convertirla en exclusión nueva ni reabrir investigación sin delta. |

Corrección de lectura: el comentario «One byte over» en mission-preview-input-resource-limit.test.mjs L59 no describe la longitud exacta del fixture, que añade un marcador de varios bytes. Esa prueba complementa no-eco/estado preservado. El N+1 verdadero ya existe en mission-request-preview.test.mjs L151–152. No hay motivo para repetir la frontera de preview ni para corregir producto por ese comentario.

## 3. Delta prioritario D14-OP: capacidad en la operación completa

El criterio D14 exige rechazos por exceso sin persistencia, dispatch ni mutaciones laterales no autorizadas. El perfil aceptado exige conservar bytes/revisión y no crear directorios/locks evitables ante rechazo previo. NCS_M0_RESOURCE_BUDGET_CONTRACT_PROPOSAL_2026-10-22.md (f71ffbe23e354889c9c70f9dc2cc83bbb29b0090, sección Semántica de exceso y pruebas mínimas) expresa rechazo de nueva admisión al agotarse capacidad y comprobaciones negativas. Es propuesta, se usa en cuanto coincide con criterios/perfil aceptados, no como nueva ratificación.

En el caso de uso chronicle-append.mjs, blob 898c5af1e93734666e2924a675503739ed17e9bf, L299–300 aplica el tope individual; L317–328 verifica lectura/disponibilidad de ambos stores. El recorrido posterior L351–408 registra misión y delega ejecución. La prevalidación del estado existente no equivale a una reserva o comprobación indivisible de la capacidad de la operación completa. En chronicle-store.mjs (38e08728d2ff8e14282b5d7f1c1d941281d5b883, L344–400) y continuity-store-internal.mjs (440870f546b2ce8e4c497b348945ca3b71253872, L485 y siguientes) se verifican los candidatos al persistir.

Hay evidencia del rechazo de input individual en la aplicación y de capacidad en los stores, pero no se localizó en el expediente RC5 revisado un recibo específico de la operación completa frente a capacidad agotada de uno de los dos stores, con observación de ambos estados. No deducir de esta inspección que se hayan despachado efectos o escrito estado no autorizado: no se ejecutó el escenario. Clasificación: BRECHA DE EVIDENCIA / PREGUNTA DE CONTRATO; no defecto confirmado.

Separar dos resultados:
- Antes de admitir la operación, si la insuficiencia se conoce, exige la política vigente su rechazo y preservación; no confundir con un fallo posterior.
- Una vez existe persistencia durable o PREPARED, una insuficiencia descubierta posteriormente no autoriza borrar historial, fingir que no se escribió, reintentar negocio, ni modificar P05-C/O6. Reconciliar explícitamente cómo satisfacer D14 preservando esa semántica y la distinción de C13. Si hay discrepancia contractual, consultar al propietario antes de cualquier cambio.

**Siguiente caso mínimo de validación funcional (propuesto, no implementado):** comprobar únicamente el resultado funcional de una nueva operación ordinaria sintética ante capacidad agotada conocida, por dimensión aplicable de Chronicle/Continuity. Contrastar estado antes/después de ambos stores, resultado público, revisión, ausencia de efectos protegidos y cualquier registro durable autorizado por el contrato. Comparador positivo con capacidad disponible, y resultado UNKNOWN si falta evidencia independiente. No elegir diseño de reserva, no introducir condiciones artificiales de autoridad, no alterar límites ni interpretar errores ambiguos como éxito. Revisar oráculo y autorización separada antes de ejecutar. Si se confirma evidencia equivalente en otro expediente, reutilizarla; si la contradicción es semántica, entregar sólo esa pregunta residual a Astra, no el inventario.

## 4. D16: delta de regresiones obligatorias

El criterio D16 es por contrato, no por número de ficheros. Tabla de evidencia localizada, sin promoción de C11 u otros gates:

| Obligación | Ejecución existente sobre RC5 / alcance | Brecha restante |
|---|---|---|
| C11 primer uso y competencia | continuity-contract.test.mjs L1250–1270, dos llamadas concurrentes (npm 76, run 52597204310); continuity-bootstrap-positive-cli.test.mjs (npm 72); chronicle-runtime.test.mjs L1372, rechazo de bootstrap combinado | Las llamadas concurrentes en el mismo proceso no son prueba de competencia interproceso en protocolo completo; localizar recibo del supuesto exacto cuando se apruebe protocolo. |
| C11 owner y errores | chronicle-store.test.mjs L198–351, 10 fallos de publicación/9 casos de marcador (npm 54 y run 52597204310); continuity-store.test.mjs L123–141 (npm 73, mismo run) | Evidencia válida en sus fixtures; no extrapolar a autoridad independiente/recuperación de B3. |
| C11/C12 reemplazo/release y segundo intento | chronicle-store.test.mjs L440–519, seis interrupciones y preservación ante identidad no coincidente; continuity-contract.test.mjs L1399–1442, fallo ambiguo y rechazo de escritura posterior; continuity-store.test.mjs L406–477 persistencia separada del release | B2-N1 y B3 no cerrados; el laboratorio B2/B3 y la evidencia histórica no se cuentan como regresiones integradas del candidato. |
| C11/C13 compensación/resultados separados | continuity-contract.test.mjs L1371–1396; integrity/release tests anteriores; chronicle-runtime.test.mjs L949–1064 y L1174–1345; repair-settlement-crash-cuts.test.mjs, npm 67 y run 52597752939 | Conservación de recibos favorables; falta prueba integral de los nuevos predicados del contrato final, no repetir escenarios cubiertos. |
| B06/B07/TH-01 B | P01-G npm 69/run 52597574321 y m0-import-graph-guard.test.mjs npm 65, recibos de RC5 | Controles existentes no equivalen a arquitectura independiente material; P0/O0/P1 no probados. |
| D14-OP y topes auxiliares | evidencia §2–3 | Reconciliar cobertura residual antes de decidir nuevos tests, sin exigir una nueva CI sólo documental. |

El flujo individual Chronicle quedó fuera de los diez runs por filtro/disponibilidad manual; sus tres pruebas sí se ejecutaron en npm test, y almacén/runtime también directamente. Ya documentado en RC5_VALIDATION; no reabrir CI por nombre de workflow. Al cambiar un candidato, ligar todas las regresiones aplicables a una nueva revisión que contenga código y tests. Los recibos del POCO son del paquete previo de seis fuentes y no de todo el árbol Android RC5.

## 5. Recomendación al propietario

1. Mantener RC5 intacta. Atender D14-OP como primera brecha funcional no cubierta por el recuento de límites. Sol puede preparar y validar el oráculo de aceptación y el caso aislado bajo autorización apropiada. Si el caso requiere decisión de capacidad entre stores o no puede resolverse conservando P05-C y D14, entregar el problema residual, con recibo, a Astra. No gastar Astra en documentación, recuento de tests, preview, ni repetir laboratorio.
2. Mantener D16 como cobertura histórica favorable y suficiencia global pendiente según contrato final. Priorizar regresiones de los cambios materialmente necesarios para B2/B3/TH-01 B y D14-OP, no nueva campaña contra SHA intacto.
3. No modificar STATUS canónico, main, RC4/RC5, rama P0, workflows, contratos, gates o datos; no ejecutar nuevos tests, CI, dispositivos ni efectos. No se solicitó cambio de recursos/tecnología ni compras.

M0 INCOMPLETE · authorization NOT_EVALUATED · protected effects STOP · UNKNOWN-STOP. Publicación documental; no se declara PASS global ni un fallo funcional reproducido.

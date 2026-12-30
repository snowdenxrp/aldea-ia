# D14-OP · resultado funcional de capacidad entre almacenes RC5

2026-12-29 · laboratorio aislado · misión autorizada por Kevin Omar Temix Morales tras el expediente de delta D14/D16. Sólo datos sintéticos. No hay cambio de producto.

## Identidad y método

- RC5: 80534d5dfbfe862b78db4727c225aa7bc789365d; árbol 82ec5dc03611911120c8302571442c05a570460d.
- Base documental: 24029f766e5e8c25a01814d7d06d56ce0b4fee55, D14_D16_COVERAGE_DELTA_RC5_2026-12-29.md §3.
- Una copia parcial local de 248 archivos de RC5 fue contrastada antes de copiar y antes/después de ejecutar con los blobs del árbol remoto completo; inventario reproducible en [expected.json](expected.json). Sin symlinks ni dependencias instaladas. Linux x64, Node v24.24.0; HOME y TMPDIR nuevos, entorno mínimo, sin uso de red.
- [d14-op.mjs](d14-op.mjs) prueba el caso de uso público real, con dos stores sintéticos bajo un directorio temporal nuevo por caso. No modifica módulos ni hace inyección de fallos, escrituras concurrentes, cambios de privilegio o llamadas a sistemas reales. Las colecciones se sembraron como fixtures artificiales, con la misma forma mínima de datos de las pruebas históricas de capacidad; no son historial auténtico. Para cada caso un proceso verifica loadCurrent de ambos stores y solicita una sola operación local ordinaria con texto sintético, sin inicialización ni reintentos. Límite cooperativo de espera 30000 ms (parámetro de la API, no cambio del valor por defecto); timeout del proceso 90000 ms.
- Un lector externo al proceso que ejecuta Nexo obtiene bytes, hash, tamaño, revisión, conteos y presencia del nuevo objeto antes/después. Compara bytes completos, directorio y resultado declarado por la API. No se instrumenta de manera independiente la llamada al adaptador: dispatchAttempted se atribuye al resultado público, no al lector. El lector externo al proceso comparte el entorno de laboratorio; no constituye el testigo O0 ni una autoridad independiente. Los controles positivos tienen la misma dimensión cerca del tope y prueban que los fixtures son utilizables. Ningún dato protegido real o efecto protegido se habilitó.

Oráculo fijado antes del ensayo: control positivo completado, nueva entrada/misión y revisiones observables; negativo ideal ante insuficiencia conocida = resultado blocked, dispatchAttempted false, ambos stores idénticos por bytes y sin residuos. Si la aplicación devuelve otro resultado, conservarlo y adjudicar el contrato, sin cambiar el oráculo después de ver la evidencia. Un control fallido o precondición no demostrada requiere UNKNOWN.

## Resultados observados

[report.json](report.json) es el recibo íntegro de una sola ejecución, 4/4 casos válidos, 2/2 controles positivos. El proceso terminó con código 0, stderr vacío y limpieza OK. Código 0 significa que el ensayo pudo observar los casos, no que todos los criterios pasaron.

| Caso | Capacidad al inicio | Resultado API | Continuity revisión | Chronicle revisión | Comparación |
|---|---|---|---:|---:|---|
| J-AVAILABLE | Chronicle 9999 entradas | completed; dispatchAttempted true | 0→5 | 9999→10000 | Ambos cambiaron conforme al control positivo |
| J-FULL | Chronicle 10000 entradas | observed; NEXO_EFFECT_RECONCILIATION_REQUIRED; dispatchAttempted true | 0→4 | 10000→10000 | Continuity cambió, Chronicle idéntico |
| C-AVAILABLE | Continuity 9999 misiones | completed; dispatchAttempted true | 0→5 | 0→1 | Ambos cambiaron conforme al control positivo |
| C-FULL | Continuity 10000 misiones | blocked; NEXO_CONTINUITY_STORE_RESOURCE_LIMIT_EXCEEDED; dispatchAttempted false | 0→0 | 0→0 | Ambos idénticos |

J-FULL: se observó una misión, una ejecución y una fila de journal nuevas en el snapshot sintético; el resultado declaró preparedCommitted true, lineageCommitted true, journalSettled false, terminalOutcomeRecorded false. No hubo entrada nueva en Chronicle ni hubo silencio de un supuesto resultado exitoso. No se prueba qué estados adicionales serían aceptados por otro entorno ni se autoriza recuperación. C-FULL rechazó sin persistencia observable en esta dimensión de cardinalidad. Todos conservaron authorization NOT_EVALUATED, redispatchAuthorized false y directorio sin residuos de locks/temporales. El resultado confirma una **diferencia funcional entre agotamiento de capacidad de ambos almacenes**. No es prueba de efectos protegidos, de B2/B3, TH-01 B o de cuotas agregadas.

D14-OP: **OBSERVED / CONTRACT REVIEW REQUIRED**. El oráculo de rechazo previo sin persistencia no se cumple para J-FULL; se demuestra precisamente para C-FULL en el escenario observado. No etiquetar como fallo de integridad/seguridad confirmado únicamente por que Continuity conserve evidencia durable. No afirmar D14 global PASS. Los 10 topes originales siguen respaldados por sus pruebas de store; no se ensayaron ahora las otras dimensiones de bytes o el servicio concurrente. No se repiten pruebas para convertir un resultado en más favorable.

## Intento de resolución en Sol antes de escalar

La fuente chronicle-append.mjs (898c5af1e93734666e2924a675503739ed17e9bf, L299–328 y L351–408) separa validación de entrada/prelectura de ambos stores del registro de misión y ejecución. La validación candidata del store Chronicle se realiza posteriormente en su propia frontera de persistencia. El límite funcional conocido antes de admitir debería distinguirse de incapacidad aparecida después de un compromiso durable.

Primera alternativa examinada: comprobar capacidad para una operación nueva en admisión, antes de persistir o iniciar trabajo. Es compatible conceptualmente con un rechazo temprano de J-FULL en el caso secuencial. Una observación separada de capacidad no equivale a una garantía de capacidad para toda la operación. No basta como afirmación concurrente, ni cubre automáticamente bytes, estado intermedio o distintas fases de Continuity; tampoco debe bloquear por error la reconciliación de una operación ya admitida ni deshacer evidencia durable. No se implementó ninguna alternativa.

Segunda alternativa: definir presupuesto/reserva de la operación completa dentro de una frontera de admisión efectiva. Depende de un contrato explícito de qué capacidad se consume en cada fase, de la exclusividad de publicación y de que evidencia de reconciliación pueda conservarse, especialmente bajo fallos. Reutilizar el modelo anterior FRESHNESS/P05-C y el corte de autoridad sin inferir que exista esa frontera. No elegir almacenamiento, transacción o tecnología; una nueva regla de admisión requiere aprobación.

**Pregunta residual candidata para Astra (no enviar antes de decidir):** ¿existe una solución de admisión de recursos acotada que adecue el resultado para insuficiencia conocida antes de una operación nueva, sin perder el historial durable de un fallo descubierto posteriormente, y qué hipótesis/contrato adicional son indispensables para extender esa garantía a ambas fronteras de persistencia? Separar un posible ajuste local demostrable del requisito integrado B2/B3/TH-01 B aún no materializado. La propuesta debe conservar D14, C13, P05-C/O6, no-redispatch y UNKNOWN-STOP; no declarar cierre ni resolver modificando tests para aceptar renuncias a las garantías. Si hace falta una decisión de alcance, formularla explícitamente para el propietario.

No hay necesidad de Astra para repetir el ensayo, verificar SHA, extraer los conteos o explicar el orden observado. La pregunta de diseño anterior, si se decide escalar, es la única tarea residual; una respuesta de Astra es propuesta y no autorización. La decisión explícita del propietario precede cualquier cambio de contrato/diseño o implementación.

## Integridad y continuidad

| Artefacto | SHA-256 |
|---|---|
| d14-op.mjs | b073073fd08c5879f316b8d9dfb327d837871fc2162a4e800d212b7ebe9aa5cd |
| report.json | 75f97137d99d0daf996c9da41c8209a55a346ac5c088777e591231dd86f3a064 |
| expected.json | 30d2d730c90fd3d25760d78c693851c8ebc0dfc5d90927a3c2a641ce4bb5220c |

El control posterior de recibo cotejó los 248 blobs, correspondencia hash/tamaño e igualdad registrada, revisión, preflight y limpieza; no equivale a una auditoría independiente. Los archivos sintéticos se eliminaron tras registrar las observaciones. Conservar este resultado sin repetir salvo nueva hipótesis aprobada o revisión exacta distinta. RC5 no cambió. No se ejecutó CI, no se eligió tecnología ni se tocó un dispositivo. D14/D16 globales, B2/B3 y TH-01 B continúan pendientes.

M0 INCOMPLETE · authorization NOT_EVALUATED · protected effects STOP · UNKNOWN-STOP.

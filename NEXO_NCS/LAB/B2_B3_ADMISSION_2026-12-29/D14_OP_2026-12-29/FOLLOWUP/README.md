# D14-OP · competencia por capacidad y agotamiento durante una operación

2026-12-29 · Validación funcional de laboratorio autorizada. Candidata `fe515d7a4fddf26ed5465218a50c42958e81cab8`, árbol `771e12c78c6802451a5f9740f825881b3e4e85f7`. Base de evidencia [CANDIDATE](../CANDIDATE/README.md). Sin cambios de producto.

## Método y alcance

Se copiaron y cotejaron los 248 archivos de la candidata antes y después (véase [expected.json](expected.json), contra árbol remoto no truncado). Linux x64, Node v24.24.0, HOME y TMPDIR aislados. No instalar paquetes, usar red ni modificar el dispositivo.

[d14-followup.mjs](d14-followup.mjs) realiza solicitudes ordinarias de Chronicle con contenido sintético y archivos temporales. No inyecta fallos, no modifica el código y no interviene en los bloqueos. Dos procesos confirman que están preparados y reciben una orden común de inicio. La barrera sincroniza el inicio, no controla el orden interno de lecturas, admisiones o publicaciones. No se atribuye exhaustividad ni una intercalación exacta a una sola observación por caso. Dos escenarios de capacidad inicial (9998 y 9999 entradas) y dos escenarios de presupuesto de bytes de Continuity, fijados mediante una calibración sintética de las dos primeras etapas. La espera máxima cooperativa se fijó en 30 s por invocación como en el ensayo original, sin modificar el valor de producto.

Un lector externo a los procesos observa ambos archivos JSON antes/después: bytes y SHA-256, revisiones, conteos, identidad de las dos solicitudes o de la operación parcial, estados resumidos de journal y outcome y listado del directorio. Comparación posterior de los hashes y manifiesto. El lector comparte el entorno de laboratorio y no constituye testigo O0. dispatchAttempted se lee de la respuesta pública; no se instrumentó el adaptador de modo independiente.

[results.json](results.json) conserva los resultados completos, incluidas las dos repeticiones explícitamente delimitadas de la identidad parcial para evaluar su recuperación sin cambiar capacidad ni estado. No se reintentó ninguna solicitud concurrente, ni se realizó un bucle de reintentos. Los cuatro escenarios y la calibración terminaron; stderr vacío y limpieza OK. Todos los recibos de la aplicación preservan authorization NOT_EVALUATED y redispatchAuthorized false. No se usaron datos reales ni efectos protegidos.

## A. Competencia por espacio

| Inicio Chronicle | Respuestas | Chronicle final | Continuity final | Juicio |
|---|---|---|---|---|
| 9998, dos plazas | ordinary-a unknown / REVISION_CONFLICT con dispatchAttempted true; ordinary-b completed | 10000; una entrada de cada operación | Revisión 7, 2 misiones, 2 journal, 1 resultado terminal. A conserva prepared sin lineage; B settled_observed | Ambas entradas efectivamente persistidas. Una obligación queda sin reconciliar por conflicto de revisión. No hubo exceso de cardinalidad. |
| 9999, última plaza | ordinary-a completed; ordinary-b conflict / REVISION_CONFLICT con dispatchAttempted false | 10000; una entrada de A y cero de B | Revisión 5, 1 misión, 1 journal settled_observed, 1 resultado terminal | Una sola admisión útil observada; B quedó sin admisión persistida. |

El caso de dos plazas es una observación con concurrencia real y capacidad suficiente. No es un control de éxito doble: muestra que la contención en Continuity puede interrumpir el avance incluso cuando hay capacidad en Chronicle. Se conserva PREPARED y no se declaró éxito para A. No se afirma defecto de seguridad ni pérdida de la obligación en este caso. Se requiere reconciliación posterior conforme al contrato; no se ejecutó esa reconciliación en este ensayo, que ya eliminó sus fixtures.

El caso de la última plaza es un resultado favorable del escenario observado. La comprobación anticipada de capacidad y CAS todavía no constituyen una reserva de capacidad de toda la operación. Una intercalación en la que una lectura conserve una observación previa mientras se admite otra operación sigue sin estar demostrada o excluida por esta ejecución. No presentar 1/1 como garantía general ni volver a ejecutar el mismo caso a ciegas. Para validar una futura solución de autoridad, el oráculo debe registrar dos peticiones, punto de decisión de admisión de cada una, capacidad comprometida en ese punto, resultado de publicación, estado durable de las obligaciones, y controles positivos/negativos. Las barreras de ese ensayo futuro deberán estar en la interfaz controlada del laboratorio, sin cambiar la semántica, alterar la autoridad ni reclamar cobertura de actores ajenos. No generar una nueva campaña equivalente sin una hipótesis concreta.

## B. Agotamiento durante una operación

Calibración con una misión local sintética de identidad y contenido fijos, a través de recordMission y recordPrepared reales sobre un recinto separado. La operación de calibración no se despachó. Con el marcador sintético vacío, envoltura inicial 326 bytes, admisión confirmada 982 y PREPARED confirmado 1299. Incrementos observados: 656 y 317 bytes. Se utiliza un payload ASCII previo en la colección sintética doNotRepeat, como en las pruebas históricas del tope de envoltura. Es un fixture válido de capacidad, no historial operativo auténtico. Los tamaños no son constantes universales; varían con registros y revisiones.

Se probaron holguras iniciales de 657 y 974 bytes, con límite de 16777216 bytes. No se modificó ningún archivo entre el primer resultado y la repetición de la identidad.

| Escenario | Primera respuesta | Continuity | Chronicle | Repetición explícita |
|---|---|---|---|---|
| Cabe admisión, no PREPARED | blocked / NEXO_CONTINUITY_STORE_RESOURCE_LIMIT_EXCEEDED; dispatchAttempted false | 0→1, 16777215 bytes, 1 misión, sin journal | 0→0, ninguna entrada | blocked; dispatchAttempted false, ambos hashes iguales al estado posterior |
| Cabe admisión y PREPARED, no lineage | unknown / NEXO_CONTINUITY_STORE_RESOURCE_LIMIT_EXCEEDED; dispatchAttempted true | 0→2, 16777215 bytes, 1 misión, 1 prepared, sin lineage ni resultado terminal | 0→1, entrada de la operación efectivamente persistida | unknown; dispatchAttempted false, ambos hashes iguales al estado posterior |

Los dos escenarios confirman insuficiencia **después de una admisión que cabía**. El segundo confirma que la operación ordinaria puede quedar con PREPARED y la entrada efectiva en Chronicle, sin espacio para el resultado de reconciliación. La repetición no declaró otro despacho y no hay duplicado material de la entrada. Los datos de obligación se conservaron, pero la recuperación no pudo terminar con este presupuesto. No inferir que una declaración de bloqueo implique ausencia de persistencia; distinguir las fases por revisión y hechos durables. No eliminar ni truncar evidencia para recuperar espacio.

Este resultado es un bloqueo concreto de la garantía funcional restante de D14-OP, en el caso con capacidad de envoltura agotada. La corrección secuencial J-FULL de la candidata sigue válida dentro de su alcance. La aceptación global D14/D16 no avanza automáticamente.

## C. Primera resolución intentada con Sol

El problema de espacio no se resuelve aumentando el máximo, aceptando éxito sin journal o borrando registros que impiden readmisión. En una ejecución ordinaria Chronicle, antes de admitir hay que poder presupuestar cada estado durable necesario, además de la capacidad del destino de publicación. La cota debe cubrir el máximo tamaño acumulado alcanzable, incluidos escape UTF-8, dígitos de revisión y registros de recuperación, no sólo el tamaño de PREPARED o el tamaño final en un control exitoso.

Fuentes exactas del candidato revisadas a este efecto:

- `src/nexo/application/chronicle-append.mjs` blob f399fcf8cf572f051db33130d732d30f37253ca3. Comprobación anticipada de Chronicle y máximos de colecciones; una lectura no reserva recursos. Para Chronicle ausente proyecta sólo admisión de misión.
- `src/nexo/core/continuity-operations.mjs` blob cc295e3bf9fe1c0c4ae7e0de172d0d22e8d9b3c5. Registros de misión, lineage y outcome incrementan el documento; reutilizar proyección/serialización existentes.
- `src/nexo/core/continuity-owner.mjs` blob 6d1fa37745ca57e5ab5093b9cdcabf1ff5495261. PREPARED, confirmación de revisiones, reconciliación y settlement son transiciones distintas.
- `src/nexo/core/owner-backed-runtime.mjs` blob a7a014489209273ce78d0103afa785728d4c467c. Admite la fase de preparación antes de despachar, exige lineage después y registra outcome tras settlement; las incertidumbres conservan no-redispatch.
- `src/nexo/adapters/chronicle-effect.mjs` blob 6daf742eb0048724557151a728bf807613a854e9. Resultado ordinario y recibos de error pueden incluir distintas formas de datos. La cota necesita justificar las variantes persistibles, incluida reconciliación; no se demuestra una cota universal mediante los dos incrementos calibrados.
- `src/nexo/core/resource-limits.mjs` blob e0aff457211a8e533f0ec102080d202b49c197a9. Medidor incremental de documento con límite real. No sustituirlo por longitud aproximada del texto.

Alternativa local examinada: proyección previa de los estados durables admisión y PREPARED. Detectaría la primera observación de insuficiencia conocida, pero 973 bytes de crecimiento acumulado en este fixture permiten iniciar y siguen siendo insuficientes para terminar. Por eso no basta ese arreglo parcial. Cota de la operación completa: considerar admisión, preparación, append Chronicle, lineage, settlement y outcome en cada prefijo, así como variantes persistibles de error/resultado desconocido. No se ha demostrado todavía que esos tamaños futuros estén acotados por una función del input en todos los caminos ni se ha ratificado un cambio de esquema de recibos. Es posible avanzar con la revisión del dominio ordinario sin desplegar una reserva.

Alternativa integrada: una única autoridad de admisión debe comprobar, para cada recurso, uso durable más compromisos pendientes más demanda reservada de la operación nueva. El invariante de presupuesto permanece exigible hasta un resultado durable válido. Los compromisos desconocidos no se liberan para hacer sitio. Cota finita y exclusividad son dos condiciones independientes. Una proyección previa con una cota correcta aún puede quedar desactualizada bajo concurrencia. Las obligaciones PREPARED/settled existentes mantienen identidad, reconciliación y no-redispatch. Esta es una obligación lógica de diseño, no una nueva tecnología, gate o contrato aprobado. Materialización de autoridad y prueba de cobertura de escritores dependen de B2/B3 y TH-01 B.

## D. Corte de trabajo y paquete de resolución

Sol ha reproducido dos fronteras parciales y descartado que baste sumar el coste de admisión y PREPARED. La contestación de arquitectura debe entregar una cota computable de los recibos durables de Chronicle, incluida recuperación, y especificar la unidad de exclusión que protege el compromiso de recursos. Debe separar el arreglo secuencial realizable bajo los contratos actuales de la garantía concurrente pendiente de autoridad.

Pregunta residual para Astra sólo cuando se requiera resolver: ¿cómo garantizar, antes de aceptar una operación nueva de Chronicle, capacidad para todas sus transiciones válidas y su reconciliación sin superar los máximos, sin permitir que la contención consuma capacidad comprometida y sin alterar P05-C/O6, la evidencia durable ni no-redispatch? Entregar condiciones de aceptación, cota demostrable o dependencias concretas que impiden demostrarla. No repetir el ensayo ni prometer una garantía física desde razonamiento. No integrar código a partir del informe; cualquier decisión de contrato o mecanismo se presenta al propietario. La siguiente preparación independiente de Sol puede limitarse a cotejar campos persistidos y cotas explícitas del camino Chronicle; no repetir campañas anteriores.

## Integridad

- SHA-256 d14-followup.mjs: `57ad15edebc876caed6fe64768bcacfe44e0071074509aef5f9714826f8edb44`.
- SHA-256 results.json: `d057fdd9b704f255509d68bd29fdf36a01777d0e8f1fa927cb99e5c2ee3b8699`.
- SHA-256 expected.json: `0488f739ad7d47baaaedee2455781bfa86df4e36140b2b008e0c6c52cc693051`.

M0 INCOMPLETE · authorization NOT_EVALUATED · protected effects STOP · UNKNOWN-STOP. Sin promoción de D14/D16, P05-C, B2/B3 ni TH-01 B, sin nueva CI, sin build/dispositivo ni cambios en main/RC5/candidata.

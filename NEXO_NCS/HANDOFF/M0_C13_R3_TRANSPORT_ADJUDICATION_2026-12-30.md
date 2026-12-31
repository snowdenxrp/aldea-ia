# C13-R3-TRANSPORT-01 — Concordancia de hechos y suficiencia documental

Fecha local 2026-12-30. Base 2eb23af05f7684fb1f686e8e11610872a7c8cf8e. RC5 80534d5dfbfe862b78db4727c225aa7bc789365d. Alcance consultivo: concluir la preparación residual C13-R3 sin modificar contrato ni ejecutar pruebas.

## 1. Fuentes y precedencias

Cotejadas en la base (rutas relativas a NEXO_NCS):

| ID | Fuente | Blob |
|---|---|---|
| F | BUILD/NCS_M0_FINISH_LINE_AND_ACCEPTANCE_CRITERIA_2026-10-24.md L55–65, criterio 13 | 3d9c0f32413d1f93fc120fb32585dca4451f263a |
| P | BUILD/NCS_M0_D2_P05_RELEASE_UNCERTAINTY_AND_READMISSION_EVIDENCE_SPEC_2026-10-25.md L22–65 | 5c4b74ecb3924682e5cf3c93275ea40d64be4f8c |
| O | BUILD/NCS_M0_O7_P07C_P05_CONTRACTS_COVERAGE_AND_ENFORCEMENT_2026-11-26.md L157–172 | 43f83749350705c1e1cfc698032652b27228acf4 |
| R | HANDOFF/M0_RC5_C13_RESULT_SEPARATION_DELTA_2026-12-30.md §§2–5 | 068f080b1079e4a4c4b66a84cba5b2052ace886c |
| L | LAB/C13_D14_OWNER_RECEIPT_2026-12-30/README.md | fe91fb8497d01fd85f507d2f800fd2d7a7dbad1d |
| D | LAB/D14_DURABLE_CREDIT_2026-12-30/README.md | b07b2f83d151c7e704b97bf88dd7b892a05a4fd1 |
| H | HANDOFF/M0_BLOCKERS_01_DOCUMENTARY_DELTA_2026-12-30.md | 975cbd006cd704dbb348ff62d2410c004b8c8f1a |

F exige informar persistencia, negocio, liberación y readmisión por separado. P concreta la incertidumbre; sus alternativas históricas no reabren P05-C/O6 ratificadas. O registra O9 PARTIAL. R es la revisión estática ya realizada de RC5, no una nueva lectura exhaustiva de código en esta misión. L conserva los ensayos históricos de R1/R2 y del owner en una copia de laboratorio diferente de RC5. D conserva el diagnóstico finito experimental. No fusionar evidencias de diferentes SHA.

## 2. Correspondencia de los cinco hechos omitidos (resultado documental)

Las identidades de fuente reutilizadas de R son: aplicación pública src/nexo/application/chronicle-append.mjs blob 898c5af1e93734666e2924a675503739ed17e9bf L47–50, L99–107, L222–242; CLI scripts/nexo-chronicle-session.mjs blob 30a53de2f108aa255a1dfd61ce78c19788de160b L75–90. La revisión R documenta que los siguientes campos se conservan en la API cuando son válidos y se omiten en la CLI de RC5. No se reaudita el código.

| Campo | Pregunta que permite contestar cuando está acreditado | Límite de lo que significa | Evidencia residual |
|---|---|---|---|
| missionAdmissionCommitted | ¿Se confirmó el hecho de admisión de misión? | No equivale a permiso actual, ejecución ni cierre | Correspondencia del hecho válido API→CLI |
| preparedCommitted | ¿Hay evidencia del registro PREPARED? | No acredita despacho ni éxito | Correspondencia API→CLI y preservación de incertidumbre |
| lineageCommitted | ¿Hay evidencia de linaje registrado? | No demuestra por sí solo negocio completado | Correspondencia API→CLI |
| journalSettled | ¿Está acreditada la liquidación del journal? | Una observación persistida puede no liquidar; un resultado perdido no equivale a false | Correspondencia trivalente y distinción de los cuatro casos de L |
| storeRevision | ¿Qué revisión reporta el resultado cuando es válida? | No demuestra identidad, frescura, exclusividad ni cierre por sí sola | Correspondencia de valor y alcance, sin añadir inferencias |

Los cinco campos se conservan como anclas concretas de la brecha ya localizada. No se prescribe que todos deban estar presentes en todas las fases, ni se aprueba un nuevo esquema. La ausencia de un campo no se convierte en false, cero, éxito ni permiso. Si la evidencia no permite distinguir falta de dato, inaplicabilidad o resultado incierto, el consumidor no afirma el hecho.

## 3. Criterio de suficiencia de transporte

Si dos resultados de la aplicación contienen hechos distintos que el consumidor necesita distinguir, pero su proyección pública es idéntica respecto de esos hechos, ninguna interpretación del resultado proyectado puede recuperar con certeza cuál era el hecho original. Es una conclusión lógica, no una medición de dos stdout idénticos de RC5: R acredita omisiones estáticas; el impacto real en consumidores permanece UNKNOWN.

La suficiencia de C13-R3 requiere distinguir tres problemas: (a) productor que no aportó el hecho, (b) proyección que pierde un hecho disponible, (c) consumidor que atribuye certeza a información insuficiente. Un cambio de transporte aborda (b), no corrige automáticamente (a) ni (c). La preservación de un hecho confirmado tampoco valida la realidad del hecho por sí sola; necesita su propia evidencia.

Registrar por separado negocio, persistencia, liberación, entrega y autorización de readmisión. Status general, code, exit y entrega no sustituyen ningún hecho de persistencia o liberación. La falta de respuesta no establece ausencia de efecto ni autoriza repetición. No ampliar el acceso al registro interno ni exponer payload, rutas o diagnósticos libres para subsanar la omisión.

## 4. Reutilización de los cuatro casos históricos de L

| Caso previo | Expectativa mínima acreditada por L dentro del laboratorio | Qué permanece pendiente de C13-R3 |
|---|---|---|
| Excepción antes de guardar | journalSettled UNKNOWN, sin dato de liberación | Conservar la misma incertidumbre al proyectar |
| Respuesta perdida después de guardar | journalSettled UNKNOWN, sin dato de liberación | No inferir éxito a partir de estado físico conocido por el lector de laboratorio |
| Observación confirmada, clave presente | journalSettled true, not_owned | Conservar simultáneamente ambos hechos sin derivar readmisión |
| Observación confirmada, clave ausente | journalSettled false, not_owned | Conservar false de liquidación sin convertirlo en no persistencia global |

L reportó cero nuevos despachos y ninguna autorización de redispatch en esos cuatro casos. Los dos primeros recibos eran idénticos a pesar de estados físicos distintos: esa indistinguibilidad expresa incertidumbre legítima, no una pérdida adicional de un hecho conocido por el productor. No se repite el laboratorio ni se considera que el lector cumpla O0. Los resultados son de la copia corregida, no de RC5 exacto.

C13-R1/R2/owner: conservar CORRECTION VERIFIED IN LAB en su alcance. Incorporación futura y regresión del candidato final pendientes. C13-R3: CONFIRMED-SOURCE para las omisiones según R, sin acreditación experimental de corrección. C13 global: PARTIAL. O9: PARTIAL.

## 5. Separación frente a D14-OP

D demuestra históricamente un marcador experimental de 32 bytes, representado como 64 dígitos hexadecimales; no prueba una cota para todo resultado público, todos los productores nativos ni los diagnósticos antes de materializarse. Una proyección semánticamente suficiente puede todavía exceder una envolvente de recursos, y un resultado acotado puede todavía perder hechos. Ninguna de las dos propiedades implica la otra.

Por tanto, conservar dos obligaciones separadas: C13-R3 preservación de hechos legítimos disponibles y D14-OP cota acreditada del conjunto completo de resultados nativos y costes del ciclo, incluidos estados excepcionales. No ratificar tamaño, nuevo catálogo de causas, representación, tipos o versión por este documento. No utilizar la cota experimental como límite universal.

## 6. Disposición y paso mínimo

La adjudicación documental C13-R3-TRANSPORT-01 queda completada. No requiere Astra para repetir la identificación de cinco campos ni para reinterpretar los cuatro recibos. La evidencia faltante es una correspondencia reproducible en un candidato exacto, con las distinciones de §2–4 y el control de no repetición de negocio ya exigido por F/P. Reusar las regresiones R1/R2/owner y sus controles; no volver a demostrar el defecto histórico de ámbito. Registrar la identidad de cada artefacto, entorno y recibo. No sustituir la evidencia experimental que exige DISC-08B para garantías centrales por este dictamen.

Si se propone una implementación, requerirá autorización específica, identificación del candidato y conciliación de la envolvente D14 antes de declarar aceptación. No ejecutar pruebas sin autorización. No confundir C13-R3 con R3/O0. Ninguna nueva evidencia de readmisión, exclusividad o entorno Android resulta de este expediente.

M0 INCOMPLETE · C13/O9 PARTIAL · D14-OP UNKNOWN · B2/B3 OPEN · R3/O0 BLOCKING/UNKNOWN · authorization NOT_EVALUATED · protected effects STOP. Sin producto, contratos, gates, STATUS, ramas protegidas o workflows modificados. No se ejecutaron pruebas ni se solicitaron gastos.

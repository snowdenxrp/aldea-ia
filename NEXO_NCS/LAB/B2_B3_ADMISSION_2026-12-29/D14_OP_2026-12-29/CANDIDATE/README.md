# D14-OP · rechazo antes de admitir una misión nueva

29 de diciembre de 2026 · Candidata aislada [fe515d7a4fddf26ed5465218a50c42958e81cab8](https://github.com/snowdenxrp/aldea-ia/commit/fe515d7a4fddf26ed5465218a50c42958e81cab8) en `ncs-m0-d14-op-capacity-candidate-2026-12-29`. Padre RC5 `80534d5dfbfe862b78db4727c225aa7bc789365d`. Árbol `771e12c78c6802451a5f9740f825881b3e4e85f7`. Sólo cambian la aplicación Chronicle y su prueba de runtime. No se integró en main ni se cambió RC5.

## Resolución acotada

En [J-FULL de RC5](../report.json) se informaba un intento de despacho y Continuity pasaba de revisión 0 a 4 sin una entrada nueva en Chronicle. La prueba de regresión incorporada al runtime reprodujo el resultado observado con el código anterior. Con la candidata, la aplicación devuelve `blocked` y `NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED` antes de registrar la misión nueva. El lector externo al proceso encontró ambos archivos idénticos. El intento de despacho se conoce por la respuesta de la API. No se instrumentó el adaptador de manera independiente.

[Aplicación](https://github.com/snowdenxrp/aldea-ia/blob/fe515d7a4fddf26ed5465218a50c42958e81cab8/src/nexo/application/chronicle-append.mjs#L313-L409) · [Regresión](https://github.com/snowdenxrp/aldea-ia/blob/fe515d7a4fddf26ed5465218a50c42958e81cab8/tests/nexo/chronicle-runtime.test.mjs) · [Comparación con RC5](https://github.com/snowdenxrp/aldea-ia/compare/80534d5dfbfe862b78db4727c225aa7bc789365d...fe515d7a4fddf26ed5465218a50c42958e81cab8)

- Para una misión nueva se usa la lectura existente de Chronicle. Si la clave aún no está, se mide el documento candidato con su siguiente revisión, clave y contenido usando el medidor incremental del store. Así cuentan UTF-8, escapes, formato, revisión y nueva fila. Se contempla el agotamiento de revisión. Se conservan las validaciones definitivas bajo los locks de cada store.
- Para Continuity se rechaza el agotamiento conocido de las colecciones que necesita la operación nueva (missions, effectJournal, executions, attempts). No se carga una fila de doNotRepeat al presupuesto de la ruta ordinaria exitosa. Cuando se solicita crear un Chronicle ausente, antes se proyecta la admisión de misión sobre una copia de Continuity y se comprueba su envoltura. Una insuficiencia conocida en esa fase no debe dejar creado el archivo compañero.
- Las misiones que ya figuran en Continuity conservan su tratamiento de identidad, contenido, reproducción y reconciliación. Una clave ya presente en Chronicle no consume una segunda plaza en la proyección. Una coincidencia por sí sola no declara éxito ni atribuye causalidad. No se alteraron Core, locks, P05-C, O6, gates, límites ni workflows.

## Evidencia del candidato

| Caso | API | Revisión Continuity | Revisión Chronicle | Despacho declarado |
|---|---|---|---|---|
| J-AVAILABLE | completed | 0 → 5 | 9999 → 10000 | sí |
| J-FULL | blocked | 0 → 0 | 10000 → 10000 | no |
| C-AVAILABLE | completed | 0 → 5 | 0 → 1 | sí |
| C-FULL | blocked | 0 → 0 | 0 → 0 | no |

[OPERATION.json](OPERATION.json) conserva lectura previa y posterior, conteos, huellas y resultados. Los cuatro estados de entrada coinciden con el ensayo anterior. Los dos controles positivos terminaron y ambos rechazos preservaron bytes, revisiones y listado de directorio. Limpieza OK. Se reutilizó [el ensayo original](../d14-op.mjs) con la única sustitución del SHA de producto en su etiqueta. Se cotejó el archivo contra GitHub. Parámetro de espera cooperativa de 30 s en los escenarios sintéticos, sin alterar el valor de producto. Sin pruebas de latencia del valor por defecto.

[LOCAL.json](LOCAL.json) recoge el entorno Linux x64 con Node v24.24.0. Se cotejaron antes y después 248 archivos de la copia parcial frente a [expected.json](../expected.json) actualizado con los dos blobs de la candidata. Se aisló HOME, TMPDIR y caché de compilación, npm offline. Los 91 comandos de npm test y los diez archivos adicionales terminaron con código 0, con cobertura de ejecución de 52 archivos Nexo. Los casos de runtime incluyen capacidad de Chronicle por número y por documento de 32 MiB exactos y +1, contenido multibyte, reproducción sin despacho, discrepancia de contenido, PREPARED con entrada existente y reconciliación en Chronicle lleno, además de los cuatro máximos de colección pertinentes y la envoltura de Continuity antes de crear el otro archivo. Se usaron fixtures de contrato sintéticos. La prueba aislada inicial con código previo devolvió observed y NEXO_EFFECT_RECONCILIATION_REQUIRED en over-count, donde se esperaba blocked.

[CI.json](CI.json) vincula 3 runs de push, jobs, sus 32 pasos y el marcador D14-OP del runtime al mismo SHA de producto. Se comprobaron conclusiones de runs, SHA de jobs, pasos y presencia del SHA en los logs. Node v22.24.0, intento 1 en los tres. No se trasladan los diez runs históricos de RC5 ni se declara D16 global.

- [Nexo — STEP 4 semantic validation](https://github.com/snowdenxrp/aldea-ia/actions/runs/52667700276/job/162991137276) · 7/7 pasos.
- [Nexo — bounded mission admission and restart continuity](https://github.com/snowdenxrp/aldea-ia/actions/runs/52667700509/job/162991137820) · 16/16 pasos.
- [Nexo — STEP 5 outcome classification](https://github.com/snowdenxrp/aldea-ia/actions/runs/52667700314/job/162991137399) · 9/9 pasos.

## Garantía pendiente y decisión de diseño

El rechazo temprano cubre insuficiencia ya visible al evaluar la operación nueva. **Una lectura no reserva capacidad**. Si dos operaciones ven una plaza y la primera aún no ha publicado, la segunda puede ser admitida antes de que el store compruebe su capacidad definitiva. El control de revisión de Continuity protege cada escritura individual. Una operación consta de varias escrituras. Las pruebas anteriores no demuestran atomicidad entre ellas. La proyección de Continuity tampoco cuantifica todos los bytes que pueden requerir resultados posteriores. La retención temporal de la lectura de Chronicle puede aumentar memoria transitoria. No se demuestran cuotas agregadas ni comportamiento de Android con esta candidata.

La extensión recomendada para varias operaciones es que la autoridad mediadora serialice la admisión y el consumo de capacidad de todos los escritores cooperantes del mismo par de stores. Requiere demostrar la identidad del par y la cobertura de escritores. El criterio de diseño para cada recurso es que el uso confirmado más el compromiso pendiente más la demanda máxima de la nueva operación nunca rebase el límite en el punto de admisión. Contabilizar por separado entradas y bytes de Chronicle, las colecciones y la envoltura de Continuity. Se necesita una cota para cada transición durable, incluida la reconciliación. Si esa cota o la exclusión no están demostradas, no prometer reserva completa. Evitar contabilizar dos veces una entrada ya confirmada. Descontar sólo según evidencia durable y conservar toda obligación dudosa bajo STOP tras interrupción. Nunca eliminar PREPARED para simular rechazo sin escritura. Esta propuesta no incorpora una segunda autoridad ni selecciona mecanismo. Su realización depende de B2/B3 y TH-01 B.

Siguiente verificación separada y útil para Sol. Contrastar dos solicitudes distintas que compiten por una plaza en el caso de uso completo, con coordinación determinista y lectura de ambos stores. Exigir una sola admisión útil y documentar por separado el rechazo, cualquier persistencia y recuperación sin nuevo despacho. Antes de diseñar una reserva nueva, medir también la fase donde se agotan bytes de Continuity después de una admisión que sí cabe. Reutilizar el resultado secuencial y los casos de store. No repetirlos en el mismo SHA.

## Integridad

- SHA-256 del ensayo reetiquetado `02ffffa8d1a51abbdb62852f56f7828171922117362ad235b76b7ebcfef52366`.
- SHA-256 de OPERATION.json `3681640840c735f9f08eddfe9334e4804d59bcc822977b4049bc6bec3d6dd469`.
- SHA-256 de LOCAL.json `08f9bd82a91b52b4badfeaebeee321cd223707d9ce9b3b61dad82878ac31c133`.

D14-OP J-FULL corregido y verificado en la candidata para el alcance observado. D14/D16 globales abiertos. M0 INCOMPLETE · authorization NOT_EVALUATED · protected effects STOP · UNKNOWN-STOP. Sin efectos protegidos reales, despliegue, cambios en el POCO ni promoción de gates.

# RC3 · Validación de la medición incremental en CI

29 de diciembre de 2026 · NCS M0

La [ejecución #4644](https://github.com/snowdenxrp/aldea-ia/actions/runs/52464974847) acredita los cinco casos de medición incremental en el [commit de RC3](https://github.com/snowdenxrp/aldea-ia/commit/e9c68b92e8b2ccee6d52cea7b7759058e827638a). Queda cubierta la omisión identificada en [D16 de RC2](D16_RC2.md). D14 y D16 siguen pendientes en su alcance global.

## Identidad y cambio

- Rama `ncs-m0-rc3-2026-12-29` en `e9c68b92e8b2ccee6d52cea7b7759058e827638a`. Árbol `864294fac0ffee2cbf3b4520c80fd634b559670f`.
- Padre RC2 `220fa237b189db7b82cfaefe1a5237621f6aabe7`. La comparación recursiva de los árboles encontró un solo archivo modificado, `package.json`. Se mantuvieron los 90 comandos en orden y se añadió al final `node --test tests/nexo/incremental-json-size.test.mjs` mediante `&&`.
- El archivo de prueba ya existía en RC2. Se conservaron el código de producto, las pruebas, los workflows y los controles. No hubo integración en main.

## Evidencia verificada

| Entorno | Resultado | Alcance |
| --- | --- | --- |
| Linux x86_64 local, Node 24.24.0 y npm 11.21.3 | npm test y dos comprobaciones independientes con salida 0 | Copia parcial de 248 archivos. Antes de publicar, se cotejaron los blobs y se verificó que solo cambió package.json. |
| [Continuidad en preparación](https://github.com/snowdenxrp/aldea-ia/actions/runs/52464657829/job/162301625381) | 16 pasos correctos | Push en `ncs-m0-rc3-readiness-2026-12-29`, mismo SHA. |
| [Persistencia en RC3](https://github.com/snowdenxrp/aldea-ia/actions/runs/52464974847/job/162302658101) | 10 pasos correctos, intento 1 | Despacho manual, Node 22.24.0, npm 10.9.9. La cadena de 91 comandos coincide íntegramente con el registro de npm. P01-G y limpieza temporal también pasaron como pasos independientes. |

El reporte TAP del comando 91 registró cinco casos aprobados, cero fallos, cancelaciones u omisiones. Verificó medición por fragmentos, interrupción al exceder el presupuesto en Continuity y Chronicle, formato y escapes con pares sustitutos divididos entre fragmentos, y comparación determinista con 2 000 valores JSON anidados. Los 91 comandos no equivalen a 91 aserciones.

GitHub advirtió que ejecuta checkout@v4 y setup-node@v4 con Node 24 por la retirada de Node 20. Las pruebas usaron la versión 22 indicada arriba. El [recibo](RC3_RECEIPT.json) conserva los identificadores, los pasos, la cadena desglosada y líneas seleccionadas del registro.

## Pendientes por contrato

Los criterios [14 y 16 de aceptación](https://github.com/snowdenxrp/aldea-ia/blob/e9c68b92e8b2ccee6d52cea7b7759058e827638a/NEXO_NCS/BUILD/NCS_M0_FINISH_LINE_AND_ACCEPTANCE_CRITERIA_2026-10-24.md) requieren verificar los límites y el rechazo sin efectos laterales, además de acreditar las regresiones exigidas para cada contrato en el SHA correspondiente.

De los 52 archivos con sufijo `.test.mjs` bajo `tests/nexo/`, 42 aparecen directamente en `npm test`. Al leer los 29 workflows se identificó la siguiente selección de siete flujos con comandos explícitos para los otros diez archivos. Esta tabla solo describe la configuración. No demuestra ejecución indirecta, obligatoriedad ni resultado de esas diez pruebas.

| Workflow de RC3 | Archivos fuera de la cadena |
| --- | --- |
| [nexo-m0-repair-crash-cuts.yml](https://github.com/snowdenxrp/aldea-ia/blob/e9c68b92e8b2ccee6d52cea7b7759058e827638a/.github/workflows/nexo-m0-repair-crash-cuts.yml) | `assistants-runtime-cli.test.mjs` |
| [nexo-step-4-semantic-validation.yml](https://github.com/snowdenxrp/aldea-ia/blob/e9c68b92e8b2ccee6d52cea7b7759058e827638a/.github/workflows/nexo-step-4-semantic-validation.yml) | `final-semantic-validator.test.mjs` |
| [nexo-step-7-negative-resource-equivalence.yml](https://github.com/snowdenxrp/aldea-ia/blob/e9c68b92e8b2ccee6d52cea7b7759058e827638a/.github/workflows/nexo-step-7-negative-resource-equivalence.yml) | `step-7-negative-resource-equivalence.test.mjs` |
| [nexo-step-7-negative-resource-handoff.yml](https://github.com/snowdenxrp/aldea-ia/blob/e9c68b92e8b2ccee6d52cea7b7759058e827638a/.github/workflows/nexo-step-7-negative-resource-handoff.yml) | `step-7-negative-resource-handoff.test.mjs` |
| [nexo-step-7-observation-contract.yml](https://github.com/snowdenxrp/aldea-ia/blob/e9c68b92e8b2ccee6d52cea7b7759058e827638a/.github/workflows/nexo-step-7-observation-contract.yml) | `observation-equivalence.test.mjs`, `observation.test.mjs`, `outcome-classifier.test.mjs`, `reconciliation.test.mjs` |
| [nexo-step-7-policy-context-resolver.yml](https://github.com/snowdenxrp/aldea-ia/blob/e9c68b92e8b2ccee6d52cea7b7759058e827638a/.github/workflows/nexo-step-7-policy-context-resolver.yml) | `policy-context-resolver.test.mjs` |
| [nexo-step-7-semantic-provenance.yml](https://github.com/snowdenxrp/aldea-ia/blob/e9c68b92e8b2ccee6d52cea7b7759058e827638a/.github/workflows/nexo-step-7-semantic-provenance.yml) | `step-7-provenance.test.mjs` |

Primero cotejar esos diez archivos con los contratos de M0. Para los obligatorios, verificar los recibos disponibles en el SHA exacto y ejecutar únicamente los flujos faltantes. Conservar el recibo #4644 y evitar repetirlo mientras no cambie la candidata ni surja evidencia contradictoria. Verificar por separado el entorno Android/Termux R1, B2 y B3.

M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.

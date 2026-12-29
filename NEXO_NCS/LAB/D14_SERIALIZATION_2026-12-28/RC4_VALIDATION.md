# RC4 · Verificación del lanzador y de la CI de Nexo M0

29 de diciembre de 2026 · [bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5](https://github.com/snowdenxrp/aldea-ia/commit/bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5) · `ncs-m0-rc4-2026-12-29`

**Se resolvió el fallo del lanzador que detuvo RC3.** Los diez flujos terminaron correctamente en RC4, con 97 pasos aprobados al primer intento. El primer npm test local falló al limpiar el directorio de Chronicle. Ese incidente queda abierto y registrado por separado.

## Cambio acotado

El único padre es RC3 `e9c68b92e8b2ccee6d52cea7b7759058e827638a`. La comparación de árboles completos encontró una sola diferencia en [tests/nexo/assistants-runtime-cli.test.mjs](https://github.com/snowdenxrp/aldea-ia/blob/bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5/tests/nexo/assistants-runtime-cli.test.mjs). El archivo coincide con la [propuesta verificada](https://github.com/snowdenxrp/aldea-ia/blob/ae1ed6865d25386f7b2643eccd92f658fdc017c1/NEXO_NCS/LAB/D14_SERIALIZATION_2026-12-28/D16_RC3_CLI_PROPOSAL.md). Se mantuvieron idénticos el código de producto, los demás ensayos, package.json, los workflows y los controles.

- Antes, el [paso 10 de RC3](https://github.com/snowdenxrp/aldea-ia/actions/runs/52466182352/job/162306653822#step:10:1) intentaba leer como JSON la salida vacía de un rechazo de configuración. El paso 11 quedó omitido.
- Ahora, cada caso usa su propio directorio temporal, con copias del lanzador y sus fuentes. El ensayo comprueba la ruta fija del estado, la integridad del destino alternativo y la ausencia de archivos finales de memoria y continuidad en las rutas vigiladas.
- El [paso 10 de RC4](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533385599/job/162532345606#step:10:1) registró las seis combinaciones. El [paso 11](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533385599/job/162532345606#step:11:1) ejecutó la verificación de misión persistida y terminó correctamente.

| NEXO_LUMINA_MEMORY_PATH | Normal | Con --nexo-repair-once | Comprobación |
| --- | --- | --- | --- |
| Ausente | PASS | PASS | Informe JSON, revisión 1, memoria histórica preservada, persistencia de aprendizaje deshabilitada y sin sesión Nexo en el informe |
| Vacía | PASS | PASS | Rechazo explícito, salida estándar vacía y estado intacto |
| Con ruta | PASS | PASS | Mismo rechazo y estado intacto |

El resultado describe los datos y archivos observados al finalizar cada escenario. El ensayo no registra todas las operaciones transitorias de E/S.

## Recibos de GitHub Actions

Se cotejaron rama, SHA completo del run y del job, checkout en el registro, comandos, pasos y conclusiones. GitHub ejecutó las pruebas con Node 22.24.0 y npm 10.9.9. El aviso de transición a Node 24 corresponde a checkout@v4 y setup-node@v4.

| Flujo | Inicio | Job | Pasos correctos |
| --- | --- | --- | ---: |
| [Nexo — bounded mission admission and restart continuity #714](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533146767) | Automático | [162531517403](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533146767/job/162531517403) | 16/16 |
| [Nexo — STEP 5 outcome classification #1015](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533146785) | Automático | [162531518074](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533146785/job/162531518074) | 9/9 |
| [Nexo — STEP 4 semantic validation #1023](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533146844) | Automático | [162531517835](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533146844/job/162531517835) | 7/7 |
| [Nexo M0 — repair settlement crash cuts #386](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533385599) | Manual | [162532345606](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533385599/job/162532345606) | 14/14 |
| [Nexo — deterministic persistence tests #4645](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533437404) | Manual | [162532519730](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533437404/job/162532519730) | 10/10 |
| [Nexo — STEP 7 negative-resource equivalence #4](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533483085) | Manual | [162532676858](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533483085/job/162532676858) | 7/7 |
| [nexo-step-7-negative-resource-handoff #3](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533523182) | Manual | [162532816500](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533523182/job/162532816500) | 7/7 |
| [Nexo — M0 non-authority core contracts #130](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533568207) | Manual | [162532968893](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533568207/job/162532968893) | 13/13 |
| [Nexo — STEP 7 policyContext resolver #8](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533612265) | Manual | [162533118720](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533612265/job/162533118720) | 7/7 |
| [Nexo — STEP 7 semantic provenance #3](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533650381) | Manual | [162533251161](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533650381/job/162533251161) | 7/7 |

La cadena íntegra de 91 comandos coincide con el registro del [paso npm test](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533437404/job/162532519730#step:5:1). Incluye 42 archivos de Nexo. Se verificaron los diez restantes por invocación directa y salida de sus jobs. La unión sin duplicados coincide con los 52 archivos de prueba `.test.mjs` bajo `tests/nexo/`. Se verificaron también las cinco pruebas incrementales D14 y los pasos independientes de P01-G y limpieza temporal.

El [recibo reproducible](RC4_RECEIPT.json) incluye los blobs, las posiciones en npm test, las invocaciones directas, los resultados de cada paso y líneas seleccionadas de los registros. Para revisar la cobertura, comparar la lista de archivos del árbol con la unión de ambas fuentes. Un archivo invocado dos veces se cuenta una vez.

## Incidente local de Chronicle

Entorno Linux x86_64, Node 24.24.0 y npm 11.21.3. Se verificó una copia parcial de 248 archivos contra los blobs de RC3 antes de aplicar el diff. Después de las pruebas solo difería el archivo previsto. Las diez pruebas adicionales y los dos controles independientes pasaron.

1. El primer npm test local terminó con salida 1 durante el comando 54, `chronicle-store.test.mjs`. La limpieza informó `ENOTEMPTY` al retirar el directorio temporal de Chronicle. Se encontró `chronicle.json.tmp` de 177 bytes, con revisión 1 y una sola entrada sintética `mission-1:step-1`. El recibo contiene su SHA-256.
2. En un HOME y TMPDIR nuevos, tres ejecuciones consecutivas de `node tests/nexo/chronicle-store.test.mjs` terminaron con salida 0. La segunda ejecución de npm test pasó completa. El mismo archivo pasó en CI tanto en continuidad como en persistencia.
3. La causa sigue sin determinarse. El residuo coincide con los datos del [primer par de escrituras](https://github.com/snowdenxrp/aldea-ia/blob/bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5/tests/nexo/chronicle-store.test.mjs#L42-L57). El error visible proviene de la [limpieza final](https://github.com/snowdenxrp/aldea-ia/blob/bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5/tests/nexo/chronicle-store.test.mjs#L712-L714). La evidencia no permite asignarlo a la prueba del límite documental de la línea 621 ni concluir que hubo corrupción de un almacén real.

Siguiente diagnóstico recomendado en una copia aislada, sin alterar RC4. Conservar por separado cualquier excepción previa a la limpieza y el error de borrado, registrar el fin de las dos operaciones y verificar el contenido temporal antes de retirar el directorio. No ocultar el error con reintentos de borrado ni repetir CI sin un cambio que examinar.

## Estado de cierre

Queda verificada la ejecución de los 52 archivos para este SHA. El [criterio 16](https://github.com/snowdenxrp/aldea-ia/blob/bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5/NEXO_NCS/BUILD/NCS_M0_FINISH_LINE_AND_ACCEPTANCE_CRITERIA_2026-10-24.md) exige además que todas las regresiones necesarias de cada contrato estén representadas. El inventario de archivos no acredita por sí solo esa suficiencia. No se adjudica el cierre global de D14, D16, B2/B3 ni R1.

M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.

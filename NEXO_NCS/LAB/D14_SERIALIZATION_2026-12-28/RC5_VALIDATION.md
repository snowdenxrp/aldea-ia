# RC5 · Chronicle y validación de Nexo M0

29 de diciembre de 2026 · [80534d5dfbfe862b78db4727c225aa7bc789365d](https://github.com/snowdenxrp/aldea-ia/commit/80534d5dfbfe862b78db4727c225aa7bc789365d) · `ncs-m0-rc5-2026-12-29`

**RC5 quedó preparada en una rama aislada.** Los diez flujos de GitHub Actions del ciclo terminaron correctamente en el primer intento. Se verificaron 97 pasos y la ejecución de los 52 archivos de prueba de Nexo. Los diez límites numéricos se comprobaron en las rutas descritas abajo. M0 sigue incompleto.

## Identidad y alcance

| Referencia | Comprobación |
|---|---|
| Árbol de RC5 | `82ec5dc03611911120c8302571442c05a570460d` |
| Padre único | [128828afad2d93bd973413d0a54975f46ebe19f3](https://github.com/snowdenxrp/aldea-ia/commit/128828afad2d93bd973413d0a54975f46ebe19f3) |
| RC4 conservada | [bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5](https://github.com/snowdenxrp/aldea-ia/commit/bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5) |
| Fuente de la propuesta | [Expediente del POCO](https://github.com/snowdenxrp/aldea-ia/tree/c7e26c1a8cbed3210c1479f154992f716ccca528/NEXO_NCS/LAB/CHRONICLE_R1_DIRECTORY_2026-12-29) |
| Evidencia de ejecución | [Jobs y pruebas](RC5_RECEIPT.json) · [Ejecuciones locales](RC5_LOCAL.json) · [Mediciones adicionales](RC5_IO.json) |

Al comparar los árboles completos con el padre y con RC4 solo difieren [chronicle-store.mjs](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/src/nexo/core/chronicle-store.mjs) y [chronicle-store.test.mjs](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/tests/nexo/chronicle-store.test.mjs). Se releyeron las seis fuentes desde GitHub y se cotejaron con el [manifiesto del paquete](../CHRONICLE_R1_DIRECTORY_2026-12-29/manifest.json). No se trasladaron informes ni archivos de laboratorio al árbol de producto. No cambiaron los workflows, package.json, los controles, Continuity ni la autoridad de Core.

El ganador del bloqueo reserva el nombre transitorio `owner.json` como directorio y publica la identidad completa en una sola entrada. El lector distingue el archivo antiguo de la reserva nueva. El titular comprueba identidad y contenido antes de liberar los tres directorios sin borrado recursivo. Los resultados ambiguos bloquean la entrega. Una interrupción todavía puede dejar una revisión manual pendiente.

El [recibo físico](../CHRONICLE_R1_DIRECTORY_2026-12-29/TERMUX_RESULT_2026-12-29.md) corresponde al paquete fijado anterior a RC5. Sirve para las seis fuentes coincidentes en ese ensayo. No se ejecutó el árbol completo de RC5 en Android. La [prueba de interoperabilidad](../CHRONICLE_R1_DIRECTORY_2026-12-29/INTEROP.md) respalda un cambio en reposo, sin escritores activos ni bloqueos pendientes. Conservar cualquier resto incierto. No desplegar versiones mezcladas ni convertir bloqueos automáticamente.

## D16 · CI comprobada para este SHA

Se cotejaron el evento, la rama, el SHA del run y el job, la revisión indicada por checkout en cada registro, los comandos y la conclusión de cada paso. Las diez ejecuciones usaron Node v22.24.0 y npm 10.9.9. El aviso de GitHub sobre la transición de Node 20 a 24 corresponde a checkout y setup-node. Las versiones de las acciones se conservaron.

| Flujo | Inicio | Job | Pasos correctos |
|---|---|---|---:|
| [STEP 5 outcome classification #1017](https://github.com/snowdenxrp/aldea-ia/actions/runs/52597204285) | Automático | [162753511991](https://github.com/snowdenxrp/aldea-ia/actions/runs/52597204285/job/162753511991) | 9/9 |
| [bounded mission admission and restart continuity #716](https://github.com/snowdenxrp/aldea-ia/actions/runs/52597204310) | Automático | [162753512897](https://github.com/snowdenxrp/aldea-ia/actions/runs/52597204310/job/162753512897) | 16/16 |
| [STEP 4 semantic validation #1025](https://github.com/snowdenxrp/aldea-ia/actions/runs/52597204351) | Automático | [162753512015](https://github.com/snowdenxrp/aldea-ia/actions/runs/52597204351/job/162753512015) | 7/7 |
| [deterministic persistence tests #4647](https://github.com/snowdenxrp/aldea-ia/actions/runs/52597574321) | Manual | [162754798867](https://github.com/snowdenxrp/aldea-ia/actions/runs/52597574321/job/162754798867) | 10/10 |
| [STEP 7 negative-resource equivalence #6](https://github.com/snowdenxrp/aldea-ia/actions/runs/52597576216) | Manual | [162754803468](https://github.com/snowdenxrp/aldea-ia/actions/runs/52597576216/job/162754803468) | 7/7 |
| [nexo-step-7-negative-resource-handoff #5](https://github.com/snowdenxrp/aldea-ia/actions/runs/52597577494) | Manual | [162754806303](https://github.com/snowdenxrp/aldea-ia/actions/runs/52597577494/job/162754806303) | 7/7 |
| [M0 non-authority core contracts #132](https://github.com/snowdenxrp/aldea-ia/actions/runs/52597702587) | Manual | [162755238282](https://github.com/snowdenxrp/aldea-ia/actions/runs/52597702587/job/162755238282) | 13/13 |
| [STEP 7 semantic provenance #5](https://github.com/snowdenxrp/aldea-ia/actions/runs/52597704065) | Manual | [162755245134](https://github.com/snowdenxrp/aldea-ia/actions/runs/52597704065/job/162755245134) | 7/7 |
| [Nexo M0 — repair settlement crash cuts #388](https://github.com/snowdenxrp/aldea-ia/actions/runs/52597752939) | Manual | [162755414777](https://github.com/snowdenxrp/aldea-ia/actions/runs/52597752939/job/162755414777) | 14/14 |
| [STEP 7 policyContext resolver #10](https://github.com/snowdenxrp/aldea-ia/actions/runs/52597753965) | Manual | [162755416607](https://github.com/snowdenxrp/aldea-ia/actions/runs/52597753965/job/162755416607) | 7/7 |

El registro de persistencia reproduce exactamente el script de 91 comandos de [package.json](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/package.json). De los 52 archivos `tests/nexo/*.test.mjs`, 42 están en ese script y otros diez se ejecutaron directamente. El recibo vincula cada blob con su posición y sus ejecuciones directas, sin duplicar archivos. Los controles P01-G y de limpieza también pasaron por separado.

El flujo individual de Chronicle no ofreció ejecución manual en la interfaz y su filtro automático excluye RC5. Los tres archivos que invoca, almacén, runtime y punto de entrada, se ejecutaron dentro de npm test. El job de admisión también ejecutó por separado almacén y runtime. En los dos jobs se observaron las marcas de la nueva publicación y las seis interrupciones de liberación. La cuenta de diez flujos excluye cualquier ejecución sin recibo.

## D14 · Evidencia de los límites

Se aplicó el [perfil aceptado](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/NEXO_NCS/DECISIONS/NCS_M0_RESOURCE_BUDGET_PROFILE_ACCEPTED_2026-10-22.md). Unidades de texto en bytes UTF-8. Para las colecciones se contó cada una por separado. En cada fila se aceptó el máximo y se rechazó el exceso indicado. Los ejemplos de Continuity usan datos sintéticos del soporte de pruebas. La validación de cardinalidad se circunscribe a ese contrato del almacén.

| Recurso | Máximo observado | Exceso probado | Observación |
|---|---:|---:|---|
| stdin | 262144 | 262145 | Se completó el caso exacto. El exceso no creó almacenes ni reprodujo el contenido. |
| Contenido de una entrada | 262144 | 262145 | El rechazo multibyte conservó los bytes previos. La medición adicional registró cero llamadas al adaptador de archivos. |
| Entradas de Chronicle | 10000 | 10001 | La revisión quedó en 10000. Dos escritores compitieron por el último lugar. |
| Documento de Chronicle | 33554432 | 33554433 | Desde la misma base se preservó la revisión 127 ante el exceso y se confirmó la 128 con el tamaño exacto. |
| missions | 10000 | 10001 | Se conservaron bytes y revisión 1 al rechazar. |
| attempts | 20000 | 20001 | Se conservaron bytes y revisión 1 al rechazar. |
| doNotRepeat | 20000 | 20001 | Se conservaron bytes y revisión 1 al rechazar. |
| executions | 10000 | 10001 | Se conservaron bytes y revisión 1 al rechazar. |
| effectJournal | 20000 | 20001 | Se conservaron bytes y revisión 1 al rechazar. |
| Documento de Continuity con envoltura | 16777216 | 16777217 | Se conservaron bytes y revisión 1 al rechazar. |

El [runtime](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/tests/nexo/chronicle-runtime.test.mjs) comprueba stdin. El [almacén de Chronicle](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/tests/nexo/chronicle-store.test.mjs) cubre la entrada y la carrera por capacidad en bytes. [Continuity](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/tests/nexo/continuity-store.test.mjs) incluye concurrencia cerca del máximo y rechazo de colecciones. Las cinco comprobaciones de [medición incremental](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/tests/nexo/incremental-json-size.test.mjs) incluyen la comparación diferencial de 2000 valores y el corte temprano. El límite de preview se trata por separado.

En Linux local, los [diez casos del almacén](rc1-store-boundaries.test.mjs), [seis de lectura](read-boundaries.test.mjs) y [seis de serialización](serialization-boundaries.test.mjs) pasaron contra las fuentes de RC5. El prefijo histórico rc1 identifica un archivo reutilizado. Los 22 casos externos y los siete escenarios adicionales de esta entrega no se cuentan como CI.

### Mediciones adicionales

El [ensayo externo](RC5_IO.mjs) usó datos temporales, una interfaz de archivos instrumentada y un contador que delega en el analizador JSON original. [Resultados completos](RC5_IO.json).

- En cuatro lecturas de archivos con 131073 bytes de exceso, dos normales y dos con lecturas parciales de 8191 bytes, se devolvieron exactamente 33554433 bytes para Chronicle y 16777217 para Continuity. En cada caso quedaron 131072 bytes sin leer. Se cerró el descriptor, no se observó análisis JSON del documento y los bytes quedaron intactos. Las solicitudes fueron de hasta 65536 bytes.
- Con 9999 entradas se detuvo al primer escritor antes de publicar el documento. El segundo observó la ocupación del bloqueo. Tras reanudar al primero, el segundo vio la revisión 10000 bajo su bloqueo y rechazó la entrada adicional antes de escribir o renombrar. Se invirtió el orden de los escritores y se cotejaron todos los bytes en ambos casos.
- La entrada de 262145 bytes se rechazó sin operaciones por la interfaz de archivos observada. La carpeta quedó vacía.

En las rutas revisadas, [resource-limits.mjs](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/src/nexo/core/resource-limits.mjs) mide incrementalmente y limita la lectura antes de interpretar el documento. Chronicle comprueba el tamaño de la entrada antes de tomar el bloqueo y vuelve a medir el documento candidato bajo exclusión. [Continuity](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/src/nexo/core/continuity-store-internal.mjs) comprueba el candidato antes de tomar el bloqueo y la envoltura antes de escribir dentro de la sección protegida. Estas observaciones no demuestran exclusión frente a un titular desplazado ni una cuota agregada de heap o disco.

### Reproducción y diagnóstico local

Se usó una copia parcial de 248 archivos verificados por blob, Linux x64, Node v24.24.0 y npm 11.21.3 sin dependencias externas declaradas. Se aislaron HOME y TMPDIR. El primer npm test terminó con salida 0. Después, el control auxiliar de directorio vacío se detuvo al encontrar únicamente `node-compile-cache`. El control con npm --version creó esa misma carpeta en un directorio nuevo. Se completaron los diez ensayos restantes y dos controles independientes en directorios limpios. Otra ejecución de npm test con NODE_COMPILE_CACHE separado terminó con código 0 y TMPDIR vacío. Se conservaron ambos resultados.

Para reproducir las mediciones nuevas, desde una copia limpia de RC5 en Linux, con LAB apuntando a esta carpeta de evidencia y HOME y TMPDIR temporales, ejecutar el archivo externo.

```bash
node "$LAB/RC5_IO.mjs"
```

## Decisión pendiente

Mantener RC5 como candidata aislada. No se realizó integración ni despliegue. Antes de adjudicar D14 y D16 globales hay que vincular las regresiones obligatorias con los [criterios de aceptación](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/NEXO_NCS/BUILD/NCS_M0_FINISH_LINE_AND_ACCEPTANCE_CRITERIA_2026-10-24.md) y determinar qué escenarios de laboratorio deben residir en el producto. Cualquier cambio posterior de código o pruebas requiere revisar la evidencia del nuevo SHA. No repetir por defecto la prueba del POCO ni los flujos de este SHA.

Los bloqueos B2/B3, la aceptación global de R1 y la suficiencia de D14/D16 permanecen abiertos. La siguiente tarea es conciliar los pendientes de B2/B3 con el expediente más reciente antes de decidir un cambio de producto.

**M0 INCOMPLETE · authorization NOT_EVALUATED · protected effects STOP · UNKNOWN-STOP.**

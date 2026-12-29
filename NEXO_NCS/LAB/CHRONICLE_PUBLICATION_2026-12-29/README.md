# Chronicle · Publicación del propietario del bloqueo

29 de diciembre de 2026 · [Corrección 128828afad2d](https://github.com/snowdenxrp/aldea-ia/commit/128828afad2d93bd973413d0a54975f46ebe19f3) · [Recibo de pruebas](RECEIPT.json)

**Resultado en la rama aislada.** La prueba que reveló un archivo de propietario visible antes de escribir sus bytes falla con el almacén de RC4 y pasa con la corrección. En 2,100 rondas posteriores se observaron cero rechazos y cero fallos de limpieza. Esta evidencia cubre la carrera reproducida entre escritores cooperativos en Linux. La causa de la primera excepción histórica de RC4 sigue siendo probable porque aquella ejecución solo conservó el fallo de limpieza.

Rama `ncs-m0-chronicle-owner-publication-2026-12-29` con padre único [RC4](https://github.com/snowdenxrp/aldea-ia/commit/bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5). Se contrastaron los dos archivos publicados con los bytes probados. El resto del árbol conserva su identidad. El recibo separa las ejecuciones locales del resultado de Actions.

## Cambio de comportamiento

El proceso que crea el directorio del bloqueo escribe el registro en un archivo temporal exclusivo dentro de ese directorio y lo cierra. Después crea un enlace físico bajo el nombre `owner.json` y retira el nombre temporal. Si ya existe un propietario, la publicación no lo sustituye. La falta de soporte para enlaces físicos impide continuar. No hay alternativa que trunque el registro.

Un contendiente que encuentra el directorio sin el registro espera como máximo 10 ms por reintento, dentro del plazo de adquisición. La ausencia no concede el bloqueo. Un registro presente pero vacío, ilegible, mal formado o demasiado grande detiene la operación como `NEXO_CHRONICLE_LOCK_STATE_UNKNOWN`. Si la escritura inicial falla sin dejar entradas, solo se intenta retirar el directorio vacío recién creado. Si la publicación es incierta, se conservan los restos y se bloquea la escritura de Chronicle.

Se ajustó el ensayo para esperar a los dos participantes antes de limpiar en las cuatro parejas originales. Si fallan las operaciones y la limpieza, conserva ambos errores. Las aserciones de resultado permanecen vigentes.

## Comparación controlada

Con la [misma prueba](https://github.com/snowdenxrp/aldea-ia/blob/128828afad2d93bd973413d0a54975f46ebe19f3/tests/nexo/chronicle-store.test.mjs#L139-L278) se detuvo al primer escritor tras abrir el archivo y antes de escribir. El segundo intentó abrir el nombre público. En una copia desechable se alternó únicamente [chronicle-store.mjs](https://github.com/snowdenxrp/aldea-ia/blob/128828afad2d93bd973413d0a54975f46ebe19f3/src/nexo/core/chronicle-store.mjs#L48-L147) entre los dos blobs del recibo.

| Almacén | Nombre público mientras el escritor está detenido | Resultado |
| --- | --- | --- |
| RC4 | Visible antes de tener datos | Falla la aserción, salida 1 |
| Corrección | Ausente, ENOENT | Salida 0. Al reanudar se obtiene un committed y un already_present, una entrada y revisión 1 |

Se comprobaron cinco fallos sintéticos de publicación. La escritura parcial, la colisión, la falta de soporte para enlaces, la pérdida de respuesta después del enlace y el fallo al retirar el temporal bloquearon la inicialización sin crear el archivo de datos. La colisión conservó el propietario previo. También se comprobó un propietario vacío con una sola apertura por intento y la ausencia persistente hasta agotar el plazo.

## Repetición del diagnóstico

Se reutilizó el [observador original](https://github.com/snowdenxrp/aldea-ia/blob/affc462c5c62ff3fe9a247703752d9f6d430b7e0/NEXO_NCS/LAB/CHRONICLE_RC4_2026-12-29/REPRODUCTION.md) sin cambios. Para repetir la serie en una copia temporal de la corrección, guardar ese bloque JavaScript en la raíz como `observe.mjs` y usar un directorio temporal dedicado. Ejecutar únicamente los tres modos de la tabla con `node observe.mjs MODO 700`, uno por proceso. Los controles antiguos que interceptan la escritura directa del nombre público son específicos de RC4. La nueva barrera está en la prueba del almacén.

| Modalidad | Rondas por versión | Rechazos RC4 | Rechazos corregidos | Fallos de limpieza RC4 | Fallos de limpieza corregidos |
| --- | ---: | ---: | ---: | ---: | ---: |
| plain | 700 | 10 | 0 | 5 | 0 |
| immediate | 700 | 6 | 0 | 2 | 0 |
| drain | 700 | 8 | 0 | 0 | 0 |
| Total | 2,100 | 24 | 0 | 7 | 0 |

Los errores de limpieza pueden coincidir con un rechazo. Las frecuencias dependen del planificador. La barrera controlada permite comprobar el defecto sin depender de que reaparezca por azar. [Diagnóstico anterior](../CHRONICLE_RC4_2026-12-29/README.md).

## Validación del commit

En Linux x86_64 con Node 24.24.0 pasaron los 91 comandos de `npm test` y diez archivos adicionales. La unión cubre 52 archivos distintos bajo `tests/nexo`. El recibo identifica cada ejecución adicional y las huellas de los registros locales.

En GitHub Actions, las cuatro ejecuciones terminaron correctamente al primer intento sobre `128828afad2d93bd973413d0a54975f46ebe19f3`. Los 42 pasos incluyen preparación y cierre. Se cotejaron la rama, el SHA del trabajo, el SHA en el registro de checkout y las conclusiones.

| Flujo en Node 22.24.0 | Ejecución | Pasos correctos |
| --- | --- | ---: |
| Nexo — bounded mission admission and restart continuity | [52537003417](https://github.com/snowdenxrp/aldea-ia/actions/runs/52537003417) | 16 |
| Nexo — STEP 4 semantic validation | [52537003453](https://github.com/snowdenxrp/aldea-ia/actions/runs/52537003453) | 7 |
| Nexo — STEP 5 outcome classification | [52537003476](https://github.com/snowdenxrp/aldea-ia/actions/runs/52537003476) | 9 |
| Nexo — deterministic persistence tests | [52537334520](https://github.com/snowdenxrp/aldea-ia/actions/runs/52537334520) | 10 |

La prueba nueva figura tanto en admisión y continuidad como en persistencia. La página del flujo independiente de Chronicle no ofreció inicio manual. El registro de persistencia contiene el comando completo de `npm test` con las tres pruebas de ese flujo (almacén, runtime y punto de entrada). No se contabiliza una ejecución independiente.

## Condiciones para avanzar

1. Verificar con datos sintéticos en el HOME real de Termux R1 que la publicación mediante enlace físico funciona, que una colisión conserva el contenido previo y que el ensayo del almacén completa la limpieza. Registrar SHA, Node, sistema de archivos y resultados. Si el entorno no lo admite, mantener STOP y revisar el diseño antes de adoptar el cambio.
2. Conservar la separación entre visibilidad y durabilidad. Esta prueba no cubre pérdida de energía, reemplazo externo del directorio ni escritores no cooperativos. La liberación del bloqueo y el protocolo de Continuity quedan fuera del cambio.
3. Mantener RC4 y main intactas. Una futura aceptación debe identificar el SHA que adopte el cambio y aportar la evidencia de D14 y D16 que corresponda a ese SHA. B2/B3 y R1 siguen pendientes.

M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.

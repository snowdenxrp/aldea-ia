# Chronicle en RC4 · Por qué la limpieza puede ocultar el primer error

29 de diciembre de 2026 · [RC4 bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5](https://github.com/snowdenxrp/aldea-ia/commit/bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5)

**Resultado.** Se reprodujo la secuencia completa en un ensayo local reducido. El segundo escritor puede encontrar el archivo de propietario justo cuando está en creación. Si lee un documento vacío, Chronicle responde con `NEXO_CHRONICLE_LOCK_STATE_UNKNOWN`. El ensayo empieza a retirar el directorio mientras el otro escritor aún trabaja. Si el borrado falla, el error `ENOTEMPTY` puede reemplazar la excepción inicial.

El incidente de [RC4](../D14_SERIALIZATION_2026-12-28/RC4_VALIDATION.md) no registró la primera excepción. Siete repeticiones de la serie principal dejaron, al capturar el error, el mismo nombre de archivo, tamaño y SHA-256. Es una explicación con evidencia directa en las reproducciones y una atribución probable para la ejecución histórica.

## Orden observado

En la ronda 134 de `immediate-obs`, los tiempos relativos en milisegundos fueron los siguientes. Las etiquetas se refieren a llamadas observadas por Node. No son tiempos de cada syscall.

| ms | Evento |
| ---: | --- |
| 4.313 | Comienza la escritura de owner.json. |
| 4.357 | Primer intento de apertura del contendiente con resultado ENOENT. |
| 4.450 | La segunda apertura permite leer, pero la lectura devuelve cero bytes. |
| 4.521 | Se rechaza el append del contendiente por estado desconocido. |
| 4.530 | El ensayo captura el primer error. |
| 4.532 | Empieza la limpieza del directorio compartido. |
| 4.545 | Termina la llamada de escritura de owner.json. |
| 5.336 | El borrado devuelve ENOTEMPTY. Se observa chronicle.json.tmp de 177 bytes. |
| 6.367 | El otro append devuelve blocked, con persistencia committed y fallo de liberación. |

El último resultado pertenece al directorio sintético que el ensayo intentó retirar. Al finalizar ambos escritores, en los siete casos el archivo observado ya se llamaba `chronicle.json`. La captura inmediata explica por qué mirar la carpeta al terminar puede dar una imagen distinta.

## Puntos comprobados en el código

1. [Creación del propietario](https://github.com/snowdenxrp/aldea-ia/blob/bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5/src/nexo/core/chronicle-store.mjs#L59-L73). El directorio de lock y el archivo de propietario se crean en operaciones distintas. La visibilidad del nombre del archivo puede preceder a su contenido.
2. [Lectura del contendiente](https://github.com/snowdenxrp/aldea-ia/blob/bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5/src/nexo/core/chronicle-store.mjs#L93-L117). La primera lectura puede no obtener propietario. En el segundo intento, ausencia permite continuar y un JSON ilegible obliga a detenerse. En las 14 excepciones naturales con lecturas instrumentadas se observó ENOENT seguido de una lectura de cero bytes. La línea 111 rechazó el documento vacío.
3. [Salida de append](https://github.com/snowdenxrp/aldea-ia/blob/bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5/src/nexo/core/chronicle-store.mjs#L303-L316). El error se propaga como rechazo. [Promise.all del ensayo](https://github.com/snowdenxrp/aldea-ia/blob/bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5/tests/nexo/chronicle-store.test.mjs#L42-L57) se rechaza antes de que termine la otra promesa. La escritura pendiente sigue activa.
4. [Limpieza final](https://github.com/snowdenxrp/aldea-ia/blob/bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5/tests/nexo/chronicle-store.test.mjs#L712-L714). Un error de rm dentro de finally puede ocultar el rechazo anterior. El [temporal estable](https://github.com/snowdenxrp/aldea-ia/blob/bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5/src/nexo/core/chronicle-store.mjs#L181-L198) contiene la revisión 1 del primer par. El ensayo de límite documental de la línea 621 es otro caso.

## Serie principal

Linux x86_64, ext4, Node 24.24.0. Cada ronda utilizó un directorio sintético nuevo. Se ejercitó la preparación y el primer par de operaciones con la misma clave. Las tres series de 700 corrieron en tres procesos en paralelo, con directorios separados. No se inyectaron errores de E/S. El observador y la planificación pueden modificar las frecuencias.

| Modo | Rondas | Rechazos primarios | ENOTEMPTY | Temporal igual al original al capturar ENOTEMPTY |
| --- | ---: | ---: | ---: | ---: |
| plain, FS normal y limpieza inmediata | 700 | 10 | 5 | 5 |
| immediate, registro de E/S y limpieza inmediata | 700 | 6 | 2 | 2 |
| drain, registro de E/S y espera de ambas operaciones | 700 | 8 | 0 | 0 |

Los siete errores de limpieza son un subconjunto de los 24 rechazos primarios. En los 16 rechazos con limpieza inmediata, el otro escritor terminó bloqueado. En los ocho rechazos de drain, el otro escritor terminó committed, se observó una entrada en revisión 1 y el error del contendiente siguió visible. La espera evita interferir con el escritor en estos casos. No convierte un rechazo en éxito ni demuestra ausencia universal de carreras.

**Huella del temporal original y de las siete capturas**

`chronicle.json.tmp` · 177 bytes · SHA-256 `9e5162e8b2b63f2084ed6deb8260a3fa92ff895c5d2b9968f6a62acd009049d2`

## Controles y límites de interpretación

- En diez de diez controles con el archivo abierto y vacío hasta que terminó el contendiente, este recibió UNKNOWN. El escritor original terminó committed. Se simula una pausa explícita en la publicación.
- En diez de diez controles con la segunda operación iniciada después de escribir el propietario se obtuvo committed y already_present. Ambos grupos conservaron una sola entrada.
- Las corridas piloto se registran aparte en el [recibo](RECEIPT.json). La segunda serie piloto reprodujo cinco ENOTEMPTY adicionales. Los pilotos no se suman a las frecuencias de la serie principal.
- No se observó ni se ensayó corrupción de datos reales. Este resultado no califica Android/Termux, B2/B3 ni la recuperación de locks. Se mantiene el rechazo de propietarios vacíos, corruptos o de identidad incierta. No se propone reintentar ciegamente, readmitir, retirar directorios de producto ni ignorar errores.

## Decisión siguiente

[Propuesta local para el ensayo](TEST_PROPOSAL.md). Esperar la resolución de los cuatro pares antes de limpiar y conservar los errores de la operación y de la limpieza por separado. Solo se reprodujo el problema en el primer par. El ajuste deja visibles los rechazos de propietario y mantiene las aserciones del contrato. Pasó una ejecución local del archivo completo y cinco controles sintéticos. Sigue sin aplicarse al producto y sin CI.

Por separado, revisar la compatibilidad del contrato de publicación de owner.json con la expectativa de committed y already_present para dos escritores cooperativos. Conservar UNKNOWN ante un registro ilegible. Cualquier cambio al mecanismo de publicación requiere una decisión independiente y pruebas que distingan creación en curso, datos inválidos y ausencia.

[Procedimiento y código de reproducción](REPRODUCTION.md) · [Eventos, resultados y blobs](RECEIPT.json)

RC4 intacta. D14 y D16 globales pendientes. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.

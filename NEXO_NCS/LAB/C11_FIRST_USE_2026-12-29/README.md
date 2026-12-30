# C11 · Primera creación de Continuity entre procesos

29 de diciembre de 2026 · [Criterio C11](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/NEXO_NCS/BUILD/NCS_M0_FINISH_LINE_AND_ACCEPTANCE_CRITERIA_2026-10-24.md#L59) · [Brecha de partida](https://github.com/snowdenxrp/aldea-ia/blob/9ae714616f504e8bafb34107aefba64546c7585a/NEXO_NCS/HANDOFF/M0_RC5_C11_D14_DICTAMEN_DE_EVIDENCIA_2026-12-29.md)

**Resultado local acotado**. Se observó una sola creación confirmada y un conflicto NEXO_CONTINUITY_STORE_ALREADY_EXISTS en los cuatro casos programados. Ambos escritores salieron con código 0. Un tercer proceso leyó únicamente continuity.json antes de la limpieza. El verificador en Python reconstruyó los bytes de los cuatro documentos y validó su huella a partir del recibo. El proceso lector observa el archivo real. La segunda comprobación en Python se limita a la evidencia guardada.

| Estado inicial propuesto | Primero en adquirir | Resultado del otro | Revisión | Bytes | Limpieza |
|---|---|---|---:|---:|---|
| Vacío | A | conflict | 0 | 283 | OK |
| Vacío | B | conflict | 0 | 283 | OK |
| Distinto por actor | A | conflict | 0 | 442 | OK |
| Distinto por actor | B | conflict | 0 | 442 | OK |

## Procedencia y método

- RC5 `80534d5dfbfe862b78db4727c225aa7bc789365d`, árbol `82ec5dc03611911120c8302571442c05a570460d`. Linux x64, Node v24.24.0, ejecución local aislada con HOME y TMPDIR temporales. Copia parcial de [16 archivos](inputs.json) cotejados por blob Git antes y después. Sin instalación, datos reales ni acceso a servicios. Código de salida 0, stderr vacío, HOME y TMPDIR vacíos al terminar.
- [Ensayo](first-use.mjs) con la primitiva [initializeExclusive](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/src/nexo/core/continuity-store-internal.mjs#L391-L476) a través del helper de pruebas existente. Dos procesos se detienen antes del primer mkdir. El coordinador verifica el directorio vacío y deja continuar primero al actor designado. Cuando éste llega a COPYFILE_EXCL, el otro intenta crear el directorio del lock y observa EEXIST real. Antes de permitir publicar, el coordinador comprueba destino ausente y PID del titular. Las barreras no simulan resultados del sistema de archivos. Se mantiene el tiempo de espera del producto. El temporizador del coordinador sólo limita el ensayo.
- Se registran las dos respuestas y los contadores del adaptador, sin asignar la victoria por orden de llegada de respuestas. El lector arranca tras la salida de ambos escritores. No importa módulos de Nexo ni recibe datos del ganador. Para entradas idénticas, los bytes solos no identifican al escritor. Las muestras A y B de 442 bytes tienen distintos identificadores y huellas. No se ejecuta ninguna misión representada por los datos.
- [Recibo original](receipt.json), SHA-256 `b7b40df03588f468eb8263ff2051868422976afba9c24ef29b804ac3d5893902`. Incluye los bytes sintéticos en texto, los PID locales de prueba, orden de recepción de eventos, códigos, huellas de programa y manifiesto. Las doce alteraciones rechazadas por el verificador son controles de memoria, no doce ejecuciones de producto.

## Verificación y alcance

Para cotejar el recibo sin lanzar Nexo, desde esta carpeta de la rama de laboratorio, ejecutar `python3 -I -B verify.py`. [Verificador](verify.py). Para una nueva ejecución autorizada en una copia limpia y temporal del laboratorio, usar `NODE_OPTIONS= node first-use.mjs`. La salida se escribe en stdout. No sobrescribir el recibo histórico. Las repeticiones de adquisición y el orden de recepción de algunos eventos pueden cambiar. Ante una anomalía conservar el resultado sin reintento automático.

Se cubre la concurrencia inicial con procesos cooperantes en los órdenes ensayados. El resultado no acredita la ceremonia CLI, competencia entre actores desplazados, tolerancia a interrupción, recuperación, readmisión, TH-01 B, Android o CI de producto. La presencia del ensayo en una rama de laboratorio no modifica RC5 ni convierte en completa la totalidad de C11 o D16.

M0 INCOMPLETE · authorization NOT_EVALUATED · protected effects STOP · UNKNOWN-STOP.

## Ampliación · competencia antes y después de publicar

El [primer checkpoint](https://github.com/snowdenxrp/aldea-ia/commit/bea2eda8e8745aa7fbff25ab3cdefd9ee5f09e96) conserva los cuatro casos de la tabla anterior. Se añadieron cuatro casos con entradas distinguibles, en la misma copia de 16 archivos y el mismo entorno Linux. [Programa](windows.mjs) · [Recibo](windows.json) · [Comprobación independiente del recibo](check_windows.py).

| Variante | Orden de señales | Titular observado | Destino al observar competencia | Lectura final |
|---|---|---|---|---|
| open | AB | A | Ausente | A, revisión 0 |
| open | BA | B | Ausente | B, revisión 0 |
| late | AB | A | Huella de A | Misma huella, revisión 0 |
| late | BA | B | Huella de B | Misma huella, revisión 0 |

- En open se envían dos señales sin esperar al primer titular. El coordinador identifica al ganador por los eventos y comprueba su PID en el registro. Los mensajes se envían en secuencia y el planificador decide cuándo corre cada proceso. No se infiere equidad ni prioridad garantizada.
- En late se deja pasar al segundo participante después de que COPYFILE_EXCL haya terminado y antes de devolver el control a la primera operación. La observación intermedia ocurre con el bloqueo presente. No se interviene en la liberación. En ambas variantes se pausa el retorno del EEXIST real para verificar la condición y se propaga el mismo error. Orden de eventos medido por recepción en el coordinador.
- En los cuatro casos nuevos se observó una copia, una respuesta committed, una conflict, revisión 0, 442 bytes iguales al documento esperado y sólo el archivo canónico antes de limpiar. Todos los procesos terminaron con código 0 y la limpieza fue correcta. Los dos hashes intermedios de late coincidieron con los finales. La prueba no mide visibilidad durante la copia.
- SHA-256 de windows.json `01b9162831a4053a051a88743a681ece5103cdf27be3bf6fc9d08714c097b853`. Para verificar los recibos sin lanzar el producto, desde esta carpeta ejecutar `python3 -I -B verify.py` y `python3 -I -B check_windows.py`. El comando de la ampliación fue `NODE_OPTIONS= node windows.mjs` con directorios privados temporales. No repetir sin un cambio relevante.

**Balance**. Ocho observaciones favorables en tres modalidades de primera creación. La comprobación de los recibos no suma ejecuciones. No cambia el alcance de C11, D16 o los estados canónicos. Siguiente prioridad propuesta, revisar si existe evidencia nueva de B2 y B3 antes de decidir cualquier cambio de producto.

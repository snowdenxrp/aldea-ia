# Chronicle en Termux · ensayo de publicación mediante directorios

29 de diciembre de 2026 · **Prueba física reportada y revisada.** [Resultado del POCO y alcance](TERMUX_RESULT_2026-12-29.md) · [Recibo](TERMUX_RECEIPT_2026-12-29.json)

El [diagnóstico anterior](../CHRONICLE_R1_2026-12-29/TERMUX_RESULT_2026-12-29.md) localizó el error en la llamada de enlace físico. La pregunta ahora es si una identidad completa publicada con `mkdir` permite a los escritores cooperativos de Chronicle trabajar en el HOME privado de Termux sin sustituir un propietario existente.

## Instrucciones del ensayo ya realizado en el POCO X7 Pro

El recibo de esta versión ya se verificó. Conservar el bloque para reproducibilidad. Evitar repetirlo sin una hipótesis nueva.

Usar Bash en Termux en primer plano, sin root, con al menos 160 MiB libres. El bloque requiere conexión para descargar un único archivo de 97,656 bytes. Comprueba su SHA-256 antes de ejecutarlo. El ensayo es local y usa únicamente datos sintéticos. No instala paquetes ni solicita cambios de permisos.

```bash
(
set -e
f=$(mktemp "$HOME/nexo-dir-XXXXXX.mjs")
trap 'rm -f -- "$f"' EXIT
rev=75283e210bf6b10c0b497a0edc7b9d8d70431f19
kit=NEXO_NCS/LAB/CHRONICLE_R1_DIRECTORY_2026-12-29/r1-dir.mjs
curl -qfsS --max-time 90 "https://raw.githubusercontent.com/snowdenxrp/aldea-ia/$rev/$kit" -o "$f"
echo "ffd1af6675d1cf62e59df8302880f352ba056d0845e2c6243d7af4076f097814  $f" | sha256sum -c -
NODE_OPTIONS= node "$f"
)
```

Enviar la última línea JSON completa, incluso con `STOP`. Si falla la descarga o la verificación de integridad, conservar el error y detenerse. No ejecutar el kit antiguo, no usar `--lab` en el teléfono y no eliminar manualmente ningún bloqueo de Nexo. Si la limpieza indica `RETAINED` o un fallo, revisar primero la carpeta sintética indicada. El bloque retira el archivo de descarga al salir.

El programa comprueba el HOME privado, su propietario, la ruta de Node, Android arm64, el identificador de modelo y el espacio libre. Lee `ro.product.device` con getprop. Verifica la identidad de las seis fuentes, las materializa dentro de una carpeta nueva en el HOME y crea un área temporal para la prueba y sus procesos hijos. Usa una duración máxima de 180 segundos para el proceso del contrato. Ante una señal o un error de arranque o de espera, conserva la carpeta por si un descendiente sigue activo. El ensayo de directorios comprueba también las tres colisiones y la identidad de los directorios. El resultado se imprime en la terminal.

**Criterio de revisión.** Se espera `CHRONICLE-DIR/1`, `TERMUX`, `OBSERVED_REVIEW_REQUIRED`, `cleanup=OK`, salida cero, cero residuos y el entorno observado anteriormente en rodin, con Android arm64, f2fs y Node v26.4.0. Revisar el JSON con [review.py](review.py) y [manifest.json](manifest.json) de esta entrega. Una diferencia de entorno, una salida incompleta o un error requiere revisión. La coherencia del recibo no acredita su origen, ni autoriza ninguna integración.

## Procedencia

- [Referencia de producto](https://github.com/snowdenxrp/aldea-ia/commit/128828afad2d93bd973413d0a54975f46ebe19f3) en `128828afad2d93bd973413d0a54975f46ebe19f3`.
- [Kit fijado](https://github.com/snowdenxrp/aldea-ia/blob/75283e210bf6b10c0b497a0edc7b9d8d70431f19/NEXO_NCS/LAB/CHRONICLE_R1_DIRECTORY_2026-12-29/r1-dir.mjs) en `75283e210bf6b10c0b497a0edc7b9d8d70431f19`. SHA-256 `ffd1af6675d1cf62e59df8302880f352ba056d0845e2c6243d7af4076f097814`.
- SHA-256 del almacén experimental `a1fa9ff02c3616ea864eb3d382b9191aadd30b1b43f84a0db8bf15323bbd9f43`. El campo `base` del recibo identifica el punto de partida. El campo `proposal` distingue el almacén probado.
- [Diferencia revisable](lab-only.diff) entre la referencia y las copias del ensayo. Dos de seis fuentes varían en el paquete. El almacén usa la representación propuesta y la prueba ubica las pausas y fallos en las nuevas operaciones. Las otras cuatro fuentes son idénticas a la referencia. No se aplica el diff al proyecto.
- La evidencia anterior de Linux y Actions pertenece a su SHA original. Las pruebas de esta carpeta se adjudican únicamente al prototipo.

## Decisión provisional de diseño

La [política de Android 16 en AOSP](https://android.googlesource.com/platform/system/sepolicy/+/android16-release/private/app_neverallows.te) prohíbe la operación de enlace físico de archivos a los dominios de aplicaciones clasificados como `all_untrusted_apps`. Es consistente con la observación `link EACCES`. No se ha determinado el dominio, la política efectiva o la causa exacta en ese dispositivo. No se atribuye la denegación a f2fs. La [API de archivos de Node 26.4.0](https://nodejs.org/download/release/v26.4.0/docs/api/fs.html) documenta la creación de directorios sin recursión, el error ante una ruta existente y los lectores de directorio.

La escritura directa del JSON expondría un intervalo con el archivo vacío o incompleto. Un reemplazo ordinario mediante rename sobre un archivo ocupado perdería la exclusión de reemplazo. Esta variante representa la identidad entera en un solo nombre bajo una reserva exclusiva. El [recibo del teléfono](TERMUX_RESULT_2026-12-29.md) respalda esta variante en el entorno probado. La decisión de producto queda pendiente.

| Estado observado | Respuesta |
|---|---|
| No existe el directorio exterior de bloqueo | Intentar crearlo con mkdir exclusivo. Solo el ganador continúa. |
| Existe el bloqueo, falta la reserva o la reserva sigue vacía | Esperar dentro del plazo original. Al agotarlo, bloquear antes de escribir. |
| Existe un archivo regular heredado llamado owner.json | Lectura acotada por el límite original. Un registro válido bloquea o requiere recuperación. Un registro vacío, corrupto o sobredimensionado detiene la operación. Nunca sirve para liberar un bloqueo nuevo. |
| Reserva nueva con un único marcador válido y vacío | El titular relee su identidad antes de escribir. El competidor espera o informa la necesidad de recuperación. |
| Colisión, doble identidad, tipo o nombre inesperado, lectura incierta o respuesta perdida tras publicar | Detener la operación. Conservar cualquier resto ambiguo. |
| Liberación incierta después de escribir | Informar por separado la persistencia observada y el fallo de liberación. Bloquear la entrega. |

La ruta de bloqueo exterior sigue siendo `<archivo>.lock`. El ganador reserva el nombre fijo `owner.json` como directorio privado y crea dentro el directorio vacío `v2-<pid>-<32 hex>`. Los 32 dígitos proceden de 16 bytes aleatorios. No hay enlace físico ni escritura de contenido en el marcador. Cada lectura de directorio solicita un elemento por vez y se detiene como máximo en el segundo. Se rechazan entradas adicionales. El PID y la antigüedad solo intervienen en el diagnóstico de un bloqueo antiguo. No dan autoridad para retirarlo.

La liberación exige que la representación y el identificador correspondan al escritor. Usa tres operaciones rmdir sin recursión, desde el marcador hasta el directorio exterior. No hay un segundo intento después de un resultado ambiguo. La limpieza recursiva del ensayo se limita a su propio directorio temporal.

### Compatibilidad y límites

El esquema y los bytes de Chronicle siguen la versión 1. El nombre transitorio `owner.json` cambia de tipo y requiere revisión de lectores y herramientas antes de cualquier adopción. La prueba inicial de ida y vuelta usa versiones en secuencia. El [ensayo adicional de interoperabilidad](INTEROP.md) examina también el comportamiento ante bloqueos activos. No se admite operación simultánea con versiones antiguas. Una transición futura requeriría detener escritores, comprobar el estado bajo el procedimiento autorizado y conservar cualquier residuo incierto para revisión.

Se presupone un padre privado de confianza y escritores cooperativos. Siguen fuera de la demostración la sustitución de rutas por terceros, un proceso hostil del mismo UID, la durabilidad frente a pérdida de energía, el retroceso del historial y la exclusión de un titular desplazado en el punto de escritura. Un cierre abrupto puede dejar el almacén indisponible. No se autoriza recuperación por ausencia, tiempo, PID o token. Chronicle permanece separado del estado de continuidad y de las decisiones de admisión.

## Evidencia de Linux

Node v24.24.0 x64. Pruebas locales con datos sintéticos. Las cuentas de la tabla se refieren a casos únicos del experimento. No suman repeticiones durante el desarrollo ni la evidencia histórica.

| Prueba | Resultado observado |
|---|---|
| [Comparación con EACCES inyectado en link](replay.json) | La base hizo una llamada, devolvió estado desconocido y conservó el bloqueo sin documento. La propuesta hizo cero llamadas, creó la revisión 0 y retiró su bloqueo. |
| [Escrituras concurrentes](concurrent.mjs) | 128 pares en ext4 y 128 en tmpfs. En total, 128 pares con claves diferentes y 128 con la misma clave. 384 escrituras confirmadas y 128 respuestas de entrada ya presente. Tras cada par se cotejaron contenidos, revisión y ausencia de residuos. La versión previa releyó la revisión 193 en cada medio, incluida la entrada inicial. |
| [Contrato adaptado y cinco pruebas sin cambios](regression.json) | Seis archivos de prueba terminaron con código 0. Se cubrieron el escritor pausado, dos procesos, diez fallos de publicación, nueve estados del marcador y seis interrupciones de liberación. En los seis cortes de liberación se observó una única entrada persistida y la entrega quedó bloqueada. |
| [Salida abrupta de otro proceso](restart.json) | Siete puntos en ext4. Antes de la escritura se conservó la revisión 0 en tres casos. Desde el reemplazo del documento se observó la revisión 1 en cuatro casos. En seis reintentos persistía el bloqueo y se agotó el plazo sin escribir. Tras la retirada completa se reconoció la entrada existente. Los siete reintentos conservaron los bytes y las rutas. |
| [Paquete autónomo](linux.json) | LAB_OK para ext4 y tmpfs. Quince controles negativos produjeron STOP. La carpeta de prueba se conservó en los escenarios de limpieza fallida o espera agotada y la retiró después el laboratorio. |
| [Revisor](test_review.py) | 71 entradas rechazadas. Un control sintético en memoria llegó solo a revisión humana. Ninguna salida de Android se generó como evidencia. |

La interrupción con [restart.mjs](restart.mjs) usa salida deliberada del proceso hijo justo después de la operación elegida. No simula un apagado del dispositivo. Los fallos de liberación del contrato usan excepciones antes y después de cada retirada, de modo que prueban una conducta diferente. El bloque de Bash se comprobó con una descarga local simulada para archivo íntegro, alteración y error del descargador. El archivo íntegro en Linux se detuvo por entorno ajeno a Termux.

## Reproducción fuera del teléfono

En Linux, usar una copia aislada de esta carpeta en ext4, con tmpfs en /dev/shm, Node 24.24.0, Python 3 y la variable BASE apuntando a una copia de la referencia de producto fijada arriba. No se necesita red durante la reproducción. El ensayo de comparación usa la operación de enlace solo en la copia previa de Linux para producir los datos iniciales de compatibilidad. La nueva variante se mide con esa operación denegada.

```bash
python3 -B replay.py "$BASE"
python3 -B test_kit.py
python3 -B test_review.py
TMPDIR="$PWD" node restart.mjs
```

[replay.py](replay.py) coteja los seis blobs, el parche y el paquete, y materializa dos copias mínimas temporales para [compare.mjs](compare.mjs) y las pruebas por pares. [test_kit.py](test_kit.py) usa [fault.mjs](fault.mjs) únicamente en los procesos de control. Las otras cinco pruebas de regresión de la copia ampliada se enumeran en [regression.json](regression.json). Se verificaron 248 archivos locales contra sus blobs de referencia antes de crear las dos variantes aisladas.

## Próxima decisión

La [revisión del recibo físico](TERMUX_RESULT_2026-12-29.md) terminó con datos consistentes. La [revisión de interoperabilidad](INTEROP.md) respalda el cambio con escritores detenidos. La próxima decisión es la preparación de una rama de producto aislada. Cualquier SHA adoptado requerirá sus propias comprobaciones finales, incluidas D14 y D16. Sin promoción de candidata ni cambios en RC4, main, el producto experimental anterior, Core, controles o flujos de CI.

**M0 INCOMPLETE · authorization NOT_EVALUATED · protected effects STOP · UNKNOWN-STOP.** R1, B2/B3 y D14/D16 globales pendientes.

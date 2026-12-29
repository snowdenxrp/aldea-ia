# Chronicle en Termux · ensayo para el POCO X7 Pro

29 de diciembre de 2026 · **Prueba física reportada: STOP** · [Producto 128828afad2d](https://github.com/snowdenxrp/aldea-ia/commit/128828afad2d93bd973413d0a54975f46ebe19f3) · [Paquete fijado](https://github.com/snowdenxrp/aldea-ia/commit/6d76a41fbf6cb5ad50370242ffefc7bf68110d48)

Actualización: el propietario ejecutó el ensayo y obtuvo STOP en la fase link con EACCES. Un diagnóstico posterior identificó específicamente la llamada link como denegada, con limpieza OK. Ver [resultado físico y diagnóstico acotado](TERMUX_RESULT_2026-12-29.md) antes de repetir el ensayo o proponer la adopción.

La pregunta es si el almacenamiento privado de Termux permite publicar un registro completo del propietario sin reemplazar uno existente y ejecutar el contrato original de Chronicle. El único dato pendiente para evaluar esa compatibilidad es la salida real del teléfono. El laboratorio Linux no acredita Android.

## En el teléfono

Abrir Bash en Termux en primer plano, sin root. El ensayo requiere Node 22 o posterior, curl, sha256sum, mktemp y al menos 160 MiB disponibles por el tamaño de los documentos de prueba. El bloque descarga un archivo de 89,411 bytes desde un commit fijo, comprueba SHA-256 antes de ejecutarlo y retira la descarga al salir. Si ya se dispone del recibo completo de esta versión, revisarlo antes de repetir.

```bash
(
  set -e
  f=$(mktemp "$HOME/nexo-r1-XXXXXX.mjs")
  trap 'rm -f -- "$f"' EXIT
  curl -qfsS --max-time 90 'https://raw.githubusercontent.com/snowdenxrp/aldea-ia/6d76a41fbf6cb5ad50370242ffefc7bf68110d48/NEXO_NCS/LAB/CHRONICLE_R1_2026-12-29/r1.mjs' -o "$f"
  echo "e8b31a576e81b723ac9975806a25783af254d59d30965abd4a8d015b98e177ad  $f" | sha256sum -c -
  NODE_OPTIONS= node "$f"
)
```

Compartir solo la última línea JSON. Si falla la descarga o la comprobación de integridad, detenerse y conservar el error. Si hay un fallo de limpieza o una señal, el campo `folder` puede identificar un directorio sintético pendiente. No borrar por patrón ni manipular bloqueos del producto.

La ejecución de Node funciona sin red ni instalación de paquetes. Comprueba el HOME privado y su propietario, el ejecutable de Termux, arm64 y el nombre de dispositivo rodin. Registra la versión de Node y el tipo de sistema de archivos. Verifica las huellas de las seis fuentes [del manifiesto](manifest.json) antes y después de copiarlas a un directorio temporal nuevo. La copia de trabajo y los temporales del ensayo son privados. El script no arranca el asistente ni usa los almacenes reales.

1. Publica el registro sintético mediante un enlace físico en el mismo directorio y comprueba dispositivo, inodo, número de enlaces y contenido al retirar el primer nombre.
2. Intenta publicar otro archivo en el nombre ocupado. Exige EEXIST y comprueba que el propietario original conserva identidad y contenido.
3. Ejecuta el [contrato de Chronicle](https://github.com/snowdenxrp/aldea-ia/blob/128828afad2d93bd973413d0a54975f46ebe19f3/tests/nexo/chronicle-store.test.mjs) sin editar, incluidos los dos procesos cooperativos, la barrera de publicación, cinco fallos, los límites y la limpieza. Comprueba la salida, ambos marcadores y ausencia de restos. Un límite de 180 segundos protege el ensayo. No modifica los plazos del producto.

## Cómo revisar el resultado

Un recibo con `STOP`, incompleto, de otro SHA, de laboratorio o con restos impide aceptar el ensayo. `OBSERVED_REVIEW_REQUIRED` requiere revisión humana. Cotejar el contexto del propietario, la ejecución manual en el teléfono y los campos del recibo. La referencia anterior era Node 26.4.0 y f2fs. Si la versión o el sistema de archivos cambió, revisar la diferencia antes de extrapolar la evidencia. No se exige reinstalar una versión anterior.

[review.py](review.py) permite contrastar la línea por entrada estándar en el laboratorio. Rechaza discrepancias y duplicados. Su salida máxima es CONSISTENT_FOR_MANUAL_REVIEW_ONLY. Una línea JSON por sí sola no autentica el dispositivo ni demuestra control sostenido de los escritores. No se incluye ningún recibo ficticio de teléfono en la evidencia.

## Verificaciones anteriores a la entrega

- [local.json](local.json) contiene dos ejecuciones completas con Node 24.24.0 en Linux x86_64, ext4 y tmpfs. Ambas observaron EEXIST sin sustitución y cero residuos. Los doce controles negativos se detuvieron. Incluyen entorno incorrecto, argumento inesperado, contenido embebido alterado, poco espacio, enlace no soportado, sustitución, fallo del contrato, ausencia de marcador, fallo de limpieza, doble fallo, tiempo agotado y residuo. Los fallos simulados pertenecen al laboratorio.
- Para reproducir los controles en Linux desde una copia del directorio sobre ext4, ejecutar `python3 test_kit.py` con tmpfs en /dev/shm y `python3 test_review.py`. El segundo ensayo rechaza 53 entradas y comprueba un control positivo sintético de formato en memoria. No usar el modo `--lab` como evidencia del teléfono.
- Se comparó la descarga directa con el archivo ensayado. Se probó el bloque de Bash con una copia válida y otra alterada en lugar de curl. La alterada se detuvo antes de iniciar Node.

## Preparación de la siguiente candidata

El commit de producto `128828afad2d93bd973413d0a54975f46ebe19f3` tiene como padre único [RC4](https://github.com/snowdenxrp/aldea-ia/commit/bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5). La comparación de árboles completos limita los cambios a `src/nexo/core/chronicle-store.mjs` y `tests/nexo/chronicle-store.test.mjs`. El [diagnóstico y la comparación controlada](../CHRONICLE_PUBLICATION_2026-12-29/README.md) se conservan. El paquete de laboratorio no forma parte de ese árbol.

[CI.json](CI.json) vincula cada archivo de prueba con su blob y ejecución. Se conservaron los cuatro flujos ya comprobados en este SHA y se iniciaron solo los seis que faltaban para igualar el inventario de RC4. Las diez ejecuciones usaron el SHA del producto, con Node 22.24.0 y 97 pasos correctos al primer intento, incluidas preparación y limpieza. El registro de npm coincide con la cadena de 91 comandos. Se identificaron 42 archivos distintos de tests/nexo mediante npm, incluido el último con `node --test`, y otros diez por ejecución directa. La unión coincide con los 52 archivos del árbol. El último grupo de cinco pruebas de tamaño incremental terminó sin fallos ni omisiones.

| Flujo | Ejecución | Pasos |
| --- | --- | ---: |
| Nexo — bounded mission admission and restart continuity | [52537003417](https://github.com/snowdenxrp/aldea-ia/actions/runs/52537003417) | 16 |
| Nexo — STEP 4 semantic validation | [52537003453](https://github.com/snowdenxrp/aldea-ia/actions/runs/52537003453) | 7 |
| Nexo — STEP 5 outcome classification | [52537003476](https://github.com/snowdenxrp/aldea-ia/actions/runs/52537003476) | 9 |
| Nexo — deterministic persistence tests | [52537334520](https://github.com/snowdenxrp/aldea-ia/actions/runs/52537334520) | 10 |
| Nexo M0 — repair settlement crash cuts | [52539990913](https://github.com/snowdenxrp/aldea-ia/actions/runs/52539990913) | 14 |
| Nexo — STEP 7 negative-resource equivalence | [52540072965](https://github.com/snowdenxrp/aldea-ia/actions/runs/52540072965) | 7 |
| nexo-step-7-negative-resource-handoff | [52540191026](https://github.com/snowdenxrp/aldea-ia/actions/runs/52540191026) | 7 |
| Nexo — M0 non-authority core contracts | [52540335833](https://github.com/snowdenxrp/aldea-ia/actions/runs/52540335833) | 13 |
| Nexo — STEP 7 policyContext resolver | [52540380903](https://github.com/snowdenxrp/aldea-ia/actions/runs/52540380903) | 7 |
| Nexo — STEP 7 semantic provenance | [52540435953](https://github.com/snowdenxrp/aldea-ia/actions/runs/52540435953) | 7 |

Tras revisar un resultado físico favorable, la propuesta es conservar exactamente ese SHA al crear la referencia de la siguiente candidata y verificar la nueva referencia y su árbol. No trasladar resultados a un SHA diferente. Si falta soporte para enlaces físicos, mantener el bloqueo y revisar el mecanismo de publicación. No añadir una escritura directa sobre el nombre público.

El ensayo acota la compatibilidad de la publicación. Quedan fuera la pérdida de energía, el reemplazo externo del directorio y el control de escritores y relanzadores E2/E3. No se promueve una versión ni se cierran R1, D14/D16 globales o B2/B3. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.

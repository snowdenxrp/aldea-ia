# C13 y D14-OP · Recuperación de una observación confirmada con entrega incierta

30 de diciembre de 2026 · Laboratorio de Nexo NCS M0 · CORRECTION VERIFIED IN LAB · incorporación al producto pendiente.

## Dictamen

El propietario de Continuity perdía un hecho de persistencia ya confirmado. En [continuity-owner.mjs, líneas 828–892](https://github.com/snowdenxrp/aldea-ia/blob/ddc55dfcb0159abf40bd3f9fc134b44d5c4bbf1d/src/nexo/core/continuity-owner.mjs#L828-L892) se declaraba `chronicleApplied` dentro de un bloque try y se leía fuera al construir el recibo si la escritura se había confirmado pero el resultado general indicaba fallo. El ensayo instrumentado registró `ReferenceError: chronicleApplied is not defined` en L886. El runtime conservó la parada, degradó el resultado a NEXO_CHRONICLE_RECOVERY_UNKNOWN y perdió la liquidación confirmada y el dato de liberación.

[scope.patch](scope.patch) declara la variable en el ámbito de la operación y conserva la evaluación dentro del mismo try. Dos líneas añadidas y una retirada en un archivo. La ruta de excepción sigue retornando anticipadamente. Sin cambio de predicado, esquema, política de admisión o permisos. El blob del owner pasó de `6d1fa37745ca57e5ab5093b9cdcabf1ff5495261` a `85130022410781ff57d1a26052a69a902309b208` en copia temporal. Git comprobó la aplicabilidad del parche. La referencia GitHub sólo incorpora material de laboratorio.

## Evidencia experimental

La suite de runtime previa, aun combinando ambas candidatas, terminó en 0. La regresión R1 usaba respuestas de owner prefabricadas y R2 comprobaba la proyección pública. Esta prueba ejecuta el owner real entre esas fronteras. El primer sondeo cruzado falló al faltar el recibo. Se añadió registro de la excepción y de las respuestas, preservando el oráculo. El mismo [cross.mjs](cross.mjs) instrumentado dio RED antes del parche y GREEN después.

En cada directorio sintético hay 10 000 entradas de Chronicle y una misión ya preparada en Continuity. Primero, la aplicación real rechazó una misión distinta por capacidad y se contrastaron bytes de ambos archivos. Después se usaron el runtime, el owner, el verificador y los stores de la copia junto con la proyección pública real. En esta segunda fase se sustituyó la respuesta de commit mediante el adaptador de prueba y se contaron las llamadas que debían quedar a cero. El lector Python posterior contrastó estados persistidos, revisiones, ausencia de residuos en cada directorio y huellas de Chronicle. No se provocó una carrera de locks, un fallo físico ni una interrupción real.

| Condición simulada | Persistencia leída tras la prueba | journalSettled corregido | Liberación pública |
|---|---|---|---|
| Excepción antes de escribir | revisión 1, prepared | UNKNOWN | sin dato |
| Respuesta perdida después de escribir | revisión 2, settled_observed | UNKNOWN | sin dato |
| Escritura confirmada y not_owned, clave presente | revisión 2, settled_observed | true | not_owned |
| Escritura de observación confirmada y not_owned, clave ausente | revisión 2, reconciled_observed, not_applied | false | not_owned |

Los primeros dos recibos públicos resultaron idénticos aun con estados físicos diferentes. El consumidor debe conservar UNKNOWN cuando pierde la respuesta. En los cuatro casos corregidos el estado global quedó en unknown, sin autorización de redispatch ni resultado terminal. La recuperación instrumentada registró cero llamadas a dispatch, recordPrepared, recordExecutionLineage y recordOutcome. En el rechazo inicial, el dato de despacho proviene de la API. Todos los archivos de Chronicle conservaron sus bytes respectivos. El lector separado comparte el entorno del laboratorio y carece de la independencia requerida para O0/R3.

La suite completa del archivo chronicle-runtime.test.mjs terminó de nuevo en 0 con stderr vacío después del ajuste. Incluye R1 2/2, R2 3/3 y 8/8 controles, además de la regresión D14-OP. La suite no cubre todo npm test ni D16. El primer intento de lanzamiento terminó en 127 antes de Node por el PATH del entorno. Se corrigió sólo la ubicación del ejecutable. La suite conserva el permiso de procesos hijo por los casos CLI y el ajuste preexistente de PERM0002. La prueba cruzada y el control negativo se ejecutaron sin hijos permitidos, sin desactivar avisos y con escritura limitada a sus temporales.

## Procedencia y reproducción

- [Checkpoint previo](https://github.com/snowdenxrp/aldea-ia/commit/30330dbe2afca211c535206f7611d478ed530b96). RC5 `80534d5dfbfe862b78db4727c225aa7bc789365d`, C13-R2 acumulativo `ddc55dfcb0159abf40bd3f9fc134b44d5c4bbf1d`, D14 secuencial `fe515d7a4fddf26ed5465218a50c42958e81cab8`.
- [inputs.json](inputs.json) contiene las identidades de la copia parcial. Se cotejaron los árboles remotos y las cinco rutas en la unión de los cambios. Se combinaron las dos rutas comunes en ambos órdenes mediante git merge-file, con resultados idénticos. Los 35 archivos de cada versión de laboratorio se cotejaron con sus manifiestos. Sólo cambió el owner entre las dos versiones. No hay commit de producto combinado.
- [receipt.json](receipt.json) contiene manifiestos, salidas, códigos de salida, lecturas independientes y SHA-256 de los diez archivos auxiliares. La raíz temporal se sustituyó por <LAB> en trazas. El control negativo deriva del mismo ensayo con otra clave y con la expectativa de observación guardada sin liquidación.
- Para reproducir en un directorio temporal vacío con estos auxiliares, disponer los 35 archivos C13 bajo c13/ con las rutas de inputs.json. Bajo rc5/ y d14/ disponer las dos rutas compartidas de cada SHA, src/nexo/application/chronicle-append.mjs y tests/nexo/chronicle-runtime.test.mjs. No usar datos reales. [compose.py](compose.py) verifica y combina. En Linux x64 con Node 24.24.0 y Python 3.12.16, la secuencia de referencia es la siguiente.

```bash
set -eu
umask 077
mkdir home tmp logs cross-home cross-tmp negative-home negative-tmp red
python3 compose.py
cp -r combined original
bash run.sh
if bash cross.sh; then exit 1; fi
mv cross-tmp red/
mv logs/cross-* red/
cp -r logs red/suite
cp before.json red/
mkdir cross-tmp
(cd combined && git apply --check ../scope.patch && git apply ../scope.patch)
python3 - <<'PY'
from pathlib import Path
import json
m = json.load(open("receipt.json"))
Path("before.json").write_text(json.dumps(m["after"],indent=2)+"\n")
PY
python3 verify.py --red
bash cross.sh
python3 negative.py
bash negative.sh
mv logs/out logs/err logs/exit red/
bash run.sh
python3 verify.py
python3 confirm.py
```

La secuencia reúne las etapas en orden reproducible. La ejecución original realizó la edición local equivalente al parche. Los SHA de las versiones del owner son la referencia para cotejar esa equivalencia. El control RED se evalúa por la excepción identificada y por el estado persistido, nunca por exit 1 aislado.

## Continuidad

Incluir el parche y la regresión cruzada al evaluar una futura candidata conjunta. El ensayo evita dar por cubierta esta ruta con las pruebas separadas. Quedan fuera la envolvente de resultados nativos, reservas duraderas, autoridad concurrente, B2/B3, C13-R3, O0/R3, Android y D16 final. Mantener las precedencias y el alcance de los demás expedientes. Sin cambios de gates, contratos, workflows ni ramas de producto. Sin gastos adicionales solicitados ni efectos protegidos.

M0 INCOMPLETE · authorization NOT_EVALUATED · protected effects STOP · UNKNOWN-STOP.

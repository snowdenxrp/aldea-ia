# Chronicle · resultado físico de la propuesta por directorios

29 de diciembre de 2026 · [Recibo original](TERMUX_RECEIPT_2026-12-29.json) · [Paquete examinado](https://github.com/snowdenxrp/aldea-ia/blob/75283e210bf6b10c0b497a0edc7b9d8d70431f19/NEXO_NCS/LAB/CHRONICLE_R1_DIRECTORY_2026-12-29/r1-dir.mjs)

**La propuesta funcionó en el ensayo sintético reportado desde el POCO X7 Pro.** El resultado constituye evidencia específica de compatibilidad en ese entorno. Se conserva el estado emitido por el programa, `OBSERVED_REVIEW_REQUIRED`. La revisión documental del recibo se completó. El producto y la aceptación global de R1 siguen pendientes.

## Procedencia y cotejo

El propietario comunicó la salida de Termux. La línea de verificación de la descarga indicó OK. Se conserva el JSON literal con salto de línea final, sin el historial de la terminal ni el nombre del archivo temporal. El origen es el reporte del propietario. La comprobación de consistencia no constituye una atestación independiente del dispositivo.

| Elemento | Valor verificado |
|---|---|
| Kit y revisor fijados | [75283e210bf6](https://github.com/snowdenxrp/aldea-ia/commit/75283e210bf6b10c0b497a0edc7b9d8d70431f19) |
| Base de comparación | [128828afad2d](https://github.com/snowdenxrp/aldea-ia/commit/128828afad2d93bd973413d0a54975f46ebe19f3) |
| SHA-256 del archivo de ensayo | `ffd1af6675d1cf62e59df8302880f352ba056d0845e2c6243d7af4076f097814` |
| SHA-256 del almacén incluido en la propuesta | `a1fa9ff02c3616ea864eb3d382b9191aadd30b1b43f84a0db8bf15323bbd9f43` |
| SHA-256 del recibo con salto de línea final | `0db0fc2257f16417f36057b537ff18c486e3be8b389a875753be6ba56aa9d441` |

Se cotejaron el paquete, el manifiesto y el revisor del commit fijado con el checkpoint [e9472bbbfb18](https://github.com/snowdenxrp/aldea-ia/commit/e9472bbbfb18eb703e1089fed4b5e3a8f2b42f05). Se recalculó la huella del programa y de cada una de las seis fuentes incluidas. Los seis identificadores de origen coinciden con el árbol Git de referencia. Cuatro archivos se conservaron. Las copias del almacén y del ensayo difieren de la referencia y coinciden con las huellas experimentales.

Desde esta carpeta se revisa la línea conservada con el siguiente comando.

```bash
python3 -B review.py < TERMUX_RECEIPT_2026-12-29.json
```

El [revisor fijado](https://github.com/snowdenxrp/aldea-ia/blob/75283e210bf6b10c0b497a0edc7b9d8d70431f19/NEXO_NCS/LAB/CHRONICLE_R1_DIRECTORY_2026-12-29/review.py) terminó con código 0 y devolvió `CONSISTENT_FOR_MANUAL_REVIEW_ONLY`. Verificó el conjunto de 24 campos, los valores y tipos exigidos, la ausencia de duplicados y una duración entera positiva.

## Lectura del resultado

| Observación reportada | Interpretación dentro del ensayo |
|---|---|
| TERMUX, rodin, Android arm64, Node v26.4.0, f2fs f2f52010 | Coincide con el perfil esperado del teléfono. |
| directory OK, collision EEXIST_INTACT, release OK | Las tres creaciones sobre rutas ya ocupadas devolvieron EEXIST y conservaron sus identidades. Se retiraron los tres directorios de prueba en orden. |
| store OK, exit 0 | La prueba incluida finalizó y el programa encontró las marcas de finalización exigidas. Incluye el escritor pausado y dos procesos cooperativos. |
| 10 fallos de publicación, 9 casos del marcador, 6 fallos de liberación | Son 25 escenarios previstos. Los contadores resumen grupos de aserciones del programa. No significan 25 errores operativos del teléfono. |
| 5854 ms, residue 0, cleanup OK | El área temporal del contrato quedó vacía. El programa retiró su directorio de ensayo y comprobó su ausencia. |

El [STOP anterior](../CHRONICLE_R1_2026-12-29/TERMUX_RESULT_2026-12-29.md) conserva su vigencia para la versión que exige enlaces físicos. En este ensayo funcionó una representación distinta. Se mantiene sin determinar la causa del EACCES anterior.

## Límites de la decisión

Este resultado cubre un ensayo en primer plano con datos sintéticos. No trasladar al teléfono los resultados Linux de 256 pares o siete interrupciones de proceso. No se ha demostrado recuperación tras apagado, compatibilidad simultánea de versiones, seguridad frente a sustituciones externas, ni aceptación de una versión de producto.

Conservar el recibo y evitar otra ejecución de este mismo paquete sin una pregunta nueva. Antes de cambiar de versión, revisar el tipo transitorio de `owner.json` y la convivencia de los lectores y escritores. No promover una candidata desde la rama de laboratorio. D14 y D16 requieren evidencia sobre el SHA de producto que llegue a seleccionarse.

**M0 INCOMPLETE · authorization NOT_EVALUATED · protected effects STOP · UNKNOWN-STOP.** B2/B3 y D14/D16 globales abiertos.

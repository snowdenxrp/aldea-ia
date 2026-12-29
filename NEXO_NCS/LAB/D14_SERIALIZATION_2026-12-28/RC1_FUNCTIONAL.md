# RC1 · Validación funcional de D14 · 28 de diciembre de 2026

**Dictamen local.** Cinco scripts de RC1 terminaron con código 0. El ensayo externo de almacenes obtuvo 10/10, sin omisiones. D14 sigue parcial por la medición del candidato de escritura y por los límites del alcance verificado. D16 queda pendiente. M0 INCOMPLETE, authorization NOT_EVALUATED, protected effects STOP, UNKNOWN-STOP.

## Procedencia

- Rama `ncs-m0-rc1-2026-12-28`, commit `593af0a3bd38be943107dd2886583520516dc110`, árbol `d838eb9df1b9cad8ae950689cc017579b9831581`. Referencia comprobada antes y después. Base del expediente `e413f5e352b69ade772eec857f6f222324a2c7fc`, criterios en [RC1_VALIDATION.md](RC1_VALIDATION.md).
- Copia parcial de 59 archivos contrastados con los blobs del árbol recursivo completo. Se reutilizaron copias locales idénticas y se recuperaron de GitHub los archivos faltantes. Verificación del inventario antes y después de cada script y del ensayo externo. La copia carece de .git y de archivos ajenos al conjunto seleccionado. Sin cambios a RC1.
- Linux x86_64, Node v24.24.0, npm 11.21.3 disponible. Sin instalación de paquetes. Ejecución secuencial, entorno de proceso reducido, HOME y TMPDIR aislados. Sólo datos sintéticos. Directorios temporales de prueba vacíos al terminar.
- [Manifiesto de blobs](rc1-files.txt) · [Salida y códigos](rc1-results.txt) · [Prueba externa](rc1-store-boundaries.test.mjs). La prueba externa se ejecutó antes de publicarla, blob local `6f4184ba81b4a159d4c2905b795238bc43aded3d`. Utiliza los módulos de la copia desde el directorio de trabajo. Se mantiene fuera de la candidata y del script npm test.

## Alcance de los resultados

| Recurso | Máximo y exceso inmediato | Evidencia |
|---|---|---|
| stdin | 262144 y 262145 bytes | chronicle-runtime.test.mjs L1611–1652. Éxito en el máximo, rechazo del exceso sin crear los dos archivos. |
| Contenido Chronicle | 262144 y 262145 bytes | chronicle-store.test.mjs L670–690. Exceso UTF-8 multibyte rechazado y bytes anteriores intactos. |
| Entradas Chronicle | 10000 y 10001 | Ensayo externo de append, recarga y comparación binaria. |
| Documento Chronicle | 33554432 y 33554433 bytes | Ensayo externo desde la misma base de 127 entradas. Rechazo del exceso y posterior append exacto. |
| missions, executions | 10000 y 10001 por colección | Dos casos externos de commit, recarga y comparación binaria. |
| attempts, doNotRepeat, effectJournal | 20000 y 20001 por colección | Tres casos externos independientes con la misma comprobación. |
| Envoltura Continuity | 16777216 y 16777217 bytes | Commit exacto y rechazo de la revisión siguiente por un byte, seguido de recarga. |

En los ocho casos externos de escritura, el rechazo conservó bytes y revisión. Otros dos casos compararon todos los bytes de archivos existentes sobredimensionados después del rechazo de lectura. Al terminar cada caso sólo quedó el archivo esperado dentro del directorio antes de limpiarlo. Esto no descarta directorios o locks transitorios. Las colecciones usan registros sintéticos admitidos por el validador de snapshot. La prueba de cardinalidad no valida el significado de cada registro ni ejecuta efectos del journal.

Los dos scripts de preview terminaron sin salida con código 0. El caso de 4 MiB de mission-preview-input-resource-limit usa JSON null y relleno. Comprueba el límite del lector y el rechazo de dominio. El exceso usa un marcador de varios bytes. Esta cobertura es adicional a los diez máximos. No se suman los 12 casos históricos ni se cuentan los cinco scripts como cinco aserciones individuales.

## Brecha de aceptación

[Perfil aceptado en RC1](https://github.com/snowdenxrp/aldea-ia/blob/593af0a3bd38be943107dd2886583520516dc110/NEXO_NCS/DECISIONS/NCS_M0_RESOURCE_BUDGET_PROFILE_ACCEPTED_2026-10-22.md#L29-L32). La lectura acotada y la medición previa a materializar el documento también aplican al candidato de escritura.

- **Lecturas existentes.** En src/nexo/core, resource-limits.mjs L33–55 limita la lectura a máximo más un byte antes de decodificar. chronicle-store.mjs L142–147 y continuity-store-internal.mjs L155–160 llaman al lector antes de JSON.parse. Los dos casos de rechazo verifican el resultado observable. El orden interno se comprobó por lectura de fuente.
- **Escritura.** [resource-limits.mjs L57–86](https://github.com/snowdenxrp/aldea-ia/blob/593af0a3bd38be943107dd2886583520516dc110/src/nexo/core/resource-limits.mjs#L57-L86) construye con JSON.stringify la representación completa con sangría y LF antes de medir sus bytes. Aunque el rechazo evita persistir el exceso observado, este orden incumple la lectura literal del requisito de medición previa. No se midió el pico de memoria ni se atribuye un fallo de ejecución a los casos aprobados.
- **Exclusión en las rutas revisadas.** Chronicle adquiere la exclusión en L306, comprueba el candidato en L344 y vuelve a comprobar al escribir en L183. Continuity valida antes en L485, adquiere en L491 y comprueba de nuevo en writeEnvelope L195–196 al llamarlo desde L533. Los scripts de RC1 también incluyen los casos concurrentes de chronicle-store.test.mjs L597–655 y continuity-store.test.mjs L867–923. El primero permite dos causas de bloqueo. La salida no distingue cuál ocurrió. Una ejecución no demuestra todos los escenarios de concurrencia o recuperación.

**Siguiente cambio propuesto.** Preparar por separado una medición incremental acotada que mantenga exactamente la codificación UTF-8, escapes, sangría, LF y revisiones del formato actual. Probar equivalencia de tamaño y parada temprana antes de construir el texto completo. Conservar RC1 como referencia. Falta acreditar las rutas restantes y la aplicabilidad a Android/Termux R1. No hay cuota agregada de heap/disco ratificada.

## D16

Workflow nexo-deterministic-tests.yml activo, ID 367420741. La consulta por el SHA devolvió cero ejecuciones antes y después. No se inició CI ni se ejecutó npm test completo. Quedan pendientes el job con Node 22 en el SHA aplicable, sus pasos independientes y la revisión de contratos obligatorios. Sin promoción de otros criterios.

## Reproducción de la ejecución local

Desde un directorio temporal nuevo con subdirectorios work, home, tmp y receipts, colocar dentro de work sólo los archivos del manifiesto desde el SHA indicado. Guardar rc1-files.txt como manifest y rc1-store-boundaries.test.mjs junto a work. Guardar como verify el siguiente control.

```bash
set -eu
find . -type f -printf '%P\n' | while read -r p; do printf '%s  %s\n' "$(git hash-object "$p")" "$p"; done | LC_ALL=C sort > ../actual
diff -u ../manifest ../actual
wc -l ../manifest
```

Ejecutar cada bloque desde el directorio padre de work en una shell independiente. La salida de cada proceso se combina en su log. El resumen conserva los códigos incluso cuando el log está vacío.

```bash
set -eu
cd work
bash ../verify
for name in mission-preview-input-resource-limit mission-request-preview chronicle-store continuity-store chronicle-runtime; do
  file="tests/nexo/$name.test.mjs"
  code=0
  env -i PATH="$PATH" HOME="$PWD/../home" TMPDIR="$PWD/../tmp" LANG=C.UTF-8 timeout -k 5s 180s node "$file" >"../receipts/$name.log" 2>&1 || code=$?
  printf '%s exit=%s\n' "$file" "$code" | tee -a ../summary
  head -c 650 "../receipts/$name.log"
  bash ../verify
done
```

```bash
set -eu
cd work
bash ../verify
code=0
env -i PATH="$PATH" HOME="$PWD/../home" TMPDIR="$PWD/../tmp" LANG=C.UTF-8 timeout -k 5s 180s node --test --test-concurrency=1 ../rc1-store-boundaries.test.mjs > ../receipts/store.log 2>&1 || code=$?
cat ../receipts/store.log
echo "extra exit=$code" | tee -a ../summary
bash ../verify
exit "$code"
```

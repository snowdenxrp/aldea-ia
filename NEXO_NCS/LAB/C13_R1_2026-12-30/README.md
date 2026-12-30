# C13-R1 — validación experimental del recibo de recuperación en RC5
30 diciembre 2026 · Investigación de laboratorio autorizada por Kevin Omar Temix Morales únicamente para C13-R1. No es autorización de implementación ni cierre M0.

## Resultado

**CONFIRMED-EXPERIMENTAL — discrepancia de reporte reproducida en dos respuestas sintéticas**, en la función real de RC5. Los dos casos llevaron el estado superior a unknown y preservaron el recibo interno, pero journalSettled superior fue false tanto para true como para UNKNOWN. Se observaron cero nuevas invocaciones de recordPrepared, recordExecutionLineage, recordOutcome o executePrepared. Un load y una reconciliación por caso, revisión solicitada 5, identidad del objeto sintético comprobada. No se invocó un store ni un adaptador real.

| Caso | Recibo de owner (simulado) | journalSettled esperado | journalSettled retornado | Otros seis campos del oráculo | Nuevos despachos/outcomes |
|---|---|---|---|---|---|
| Asentamiento confirmado, handoff inseguro | failed / persistenceStatus committed | true | false | 6/6 conformes | 0/0 |
| Respuesta de commit de observación desconocida | blocked / observationCommitted UNKNOWN | UNKNOWN | false | 6/6 conformes | 0/0 |

Exit 1 intencional por discrepancias del oráculo; no confundir con fallo del entorno ni PASS. stderr vacío. Las dos rutas fueron válidas bajo los controles del harness. No se reejecutó el control positivo previamente acreditado en el test RC5 L949–987 ni se repitió la prueba de excepción directa L989–1017. Esta evidencia agrega dos respuestas estructuradas no cubiertas por esos controles. Las comprobaciones de recibo no son nuevas ejecuciones del producto.

## Procedencia

- RC5: 80534d5dfbfe862b78db4727c225aa7bc789365d, árbol 82ec5dc03611911120c8302571442c05a570460d. Función executeNexoStepWithContinuityOwner en src/nexo/core/owner-backed-runtime.mjs, blob a7a014489209273ce78d0103afa785728d4c467c, L204–233 y L616–624. La ruta de despacho ordinaria L450–472 preserva los estados correspondientes; no se probó nuevamente.
- Antecedente: [C13 delta documental](https://github.com/snowdenxrp/aldea-ia/blob/aba9f65b314613e3a9cca30c22517c40361b4624/NEXO_NCS/HANDOFF/M0_RC5_C13_RESULT_SEPARATION_DELTA_2026-12-30.md), blob 068f080b1079e4a4c4b66a84cba5b2052ace886c. La forma de ambos recibos se deriva de continuity-owner.mjs RC5, blob 6d1fa37745ca57e5ab5093b9cdcabf1ff5495261 L860–895 y continuity-store-internal.mjs blob 440870f546b2ce8e4c497b348945ca3b71253872 L552–566. No se simula un cambio en esos archivos ni se afirma que ocurrió una interrupción real.
- Copia local parcial de ocho fuentes exactas, resolución de imports estáticos del módulo, hashes Git y SHA-256 en inputs.json. Se cotejaron los ocho archivos con el árbol RC5 antes y después; el directorio rc5 sólo estaba en el laboratorio y no se publica. No se instaló ningún paquete. Node v24.24.0, Linux x64, Python 3.12.16.
- Se verificó la rama documental en el padre aba9f65b314613e3a9cca30c22517c40361b4624, se buscaron nombres de ramas/expedientes C13 equivalentes y se releyó el bloque existente del test. No se localizó ejecución equivalente en esa búsqueda focal, que no equivale a ausencia global.

## Artefactos y reproducción

- probe.mjs: prueba de contrato de reporte en memoria, usa la entrada real del runtime y capacidades sintéticas que cuentan y rechazan nuevos despachos, preparaciones, lineage y outcomes. Sin escritura de producto ni acceso a hardware/servicios.
- inputs.json: procedencia por archivo. Verificar cada blob Git del candidato antes de importar las fuentes (ubicadas en rc5/ conservando su ruta relativa).
- receipt.json: stdout bruto, SHA-256 8037f9a9cd6b0ef778274d76c889bac4a7ec2c66a4543a86f5eb2eb4fb491943.
- stderr.txt: vacío. exit-code.txt: 1. Se conservan, no se reinterpretan como éxito.
- verify.py: cotejo independiente de bytes y consistencia del recibo, no reejecución del runtime. Recalcula los hashes del recibo, de los artefactos y, si se suministró rc5/, verifica los ocho blobs exactos. Su propia salida no es un ensayo adicional.

Comando ejecutado una sola vez en un directorio privado, con HOME y TMPDIR nuevos vacíos, entorno sin variables heredadas, permiso Node de lectura limitado al laboratorio, sin permisos Node de escritura, procesos hijos o workers (stdout y stderr redirigidos por el shell):

```sh
NODE_PATH_FIXED="$(command -v node)"
env -i PATH="/usr/bin:/bin" HOME="$PWD/home" TMPDIR="$PWD/tmp" "$NODE_PATH_FIXED" --permission --allow-fs-read="$PWD" probe.mjs > receipt.json 2> stderr.txt
```

Se registró el retorno 1 por separado antes de otros comandos, se comprobaron home/tmp vacíos y luego se ejecutó python3 -I -B verify.py. El verificador informó 8/8 fuentes preservadas y dos discrepancias. La cuenta de archivos fuente y la ausencia de mutaciones se limitan a esta copia y a los fixtures en memoria. Para una futura repetición autorizada usar copia nueva y no sobrescribir los recibos históricos.

## Límite y paso siguiente

Este experimento demuestra la pérdida de precisión del indicador superior journalSettled ante las dos formas sintéticas suministradas por owner. No demuestra corrupción o divergencia del estado persistido, falla física de liberación, alcanzabilidad en Android, mecanismo de readmisión, falla de no redispatch fuera de estos fixtures ni autorización. Es independiente de B2/B3, R3/O0 y D14-OP. C13-R2 y C13-R3 siguen sólo revisados estáticamente.

Siguiente paso propuesto: solicitar autorización separada para una corrección mínima y su regresión focal que preserve la trivalencia de journalSettled en la recuperación sin cambiar el estado global unknown ni las guardas de no despacho/outcome. Reusar el oráculo existente como regresión; no tocar contrato, esquema, CLI, locks, reserva D14 ni otros hallazgos sin coordinación. No ejecutar CI por esta entrega documental. C13 aún parcial; M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. Sin gastos adicionales.

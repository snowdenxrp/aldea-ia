# M0 · V0/V1 · Correspondencia de recibos históricos por identidad

1 de enero de 2027. Base 4cab5db9a0eb9af5184e5edde606f545fcfc1638, rama ncs-m0-external-review-continuity-2026-12-30. HEAD idéntico al inicio. Se consultaron las tres entregas de Dot y el historial accesible de asignaciones. Sin vista exhaustiva de trabajos activos.

## Recepción de Dot

Se cotejaron las tres copias aportadas con los SHA256 comunicados. Los sufijos de las copias no alteran el contenido.

- M0-CONTINUITY-AND-PENDING-DELTA-01 · cacf0f168980c57e427f02afec5e57baae11c0c48b9598df6ab84cf42dcab60f · libfile_b9aa0dee72f48191aeaf26ef3647ecac
- M0-INTEGRAL-IDENTITY-DELTA-01 · df8d88be7393e8152798e9b86e639f9142fdd768ecb9bb3ab667507a315f00b3 · libfile_df6eea0ab638819190bd691d32b6ad90
- M0-GUARANTEE-IMPACT-DELTA-01 · ae70d864a165e4ea4b1ac8ab5cab8ddda2d0109700f594de562b3338575eb84b · libfile_b823b19a4fa88191926db0cd6ab21bc5

Se conservan las clasificaciones de impacto de Dot, sus dos puentes de identidad y sus límites. No se repitieron las comparaciones entre plantillas ni se reejecutaron los oráculos históricos. Los conteos de fuentes remotas de Dot se conservan como reportados.

## Nuevo cruce documental

Se asociaron por ruta dentro de cada ZIP los índices de INDICES_SCOPE.json con comandos, salidas originales y códigos de proceso. Se verificó la identidad de los cinco ZIP de laboratorio y los miembros consultados contra sus manifiestos. Se conservaron los hashes de índices de Dot. En lab1 y lab2 se comprobó el subconjunto de la plantilla frente a files.json por invocación. Para la ruta padre e hijo se cotejaron PID y PPID en las trazas disponibles. Se excluyeron las suites agregadas y la preparación de fixtures del recuento de recibos.

- 117 registros de índice enlazados a salidas de aplicación. Los otros 2 de los 119 pertenecen a preparación de datos de admisión. Se clasificaron por separado. Son registros de índice, no configuraciones únicas.
- 241 archivos de salida. Uno contiene dos recibos y dos registran una pausa seguida de terminación forzada sin recibo. Total de 240 recibos JSON, 136 por API directa, 53 por CLI directa y 51 por padre y CLI. Los dos casos sin recibo se conservan en filas distintas. El total incluye controles, bloqueos y variantes intermedias.
- G01/G02. En el conjunto revisado hay cinco recibos con missionAdmissionCommitted=true y storeRevision=1. Corresponden a handoff-api y handoff-cli en lab1 y lab2 y a evidence/parent-fault en admisión. Se distingue el fallo tras admitir misión del fallo posterior a completar el resultado en el escenario uncertain de concurrencia.
- En los nueve escenarios asociados a concurrency-final se conservaron 31 recibos API y una terminación sin recibo. En 16 aparecen preparedCommitted, lineageCommitted y journalSettled. Ninguno contiene los otros dos campos citados. La ausencia es compatible con el tipo de escenario. No demuestra pérdida de campos. No hay en esos nueve escenarios una comprobación de transporte por CLI o padre.
- G06. Quedaron enlazadas explícitamente las cuatro invocaciones paired a sus respectivos índices, comando común y trazas padre/hijo. Su alcance sigue siendo sintético. G08, G10 y G12 conservan los límites de las campañas originales. No se atribuyen garantías a una identidad distinta.

## Disposición

V0 UNKNOWN. En el material revisado falta una declaración auténtica de versión integral, insumos y dependencias, entorno y consumidores efectivos. No se selecciona la variante de concurrencia. V1 parcial para evidencia histórica. La pertenencia a una plantilla cercana proviene de Dot y no acredita equivalencia funcional.

Al recibir una identidad declarada, cotejar primero la ruta productora de los hechos de admisión, el transporte y el consumidor con los cinco recibos precisos anteriores. Si no se puede justificar aplicabilidad, conservar pendiente la comprobación diferencial de ese escenario, separada de la liberación final. No repetir las campañas completas por defecto. Sin evidencia nueva Android, P05/R3 ni RCC. D16 NOT-RUN. No se ejecutó Nexo ni se modificaron producto, main, contratos, gates, STATUS o workflows.

M0 INCOMPLETE · Authorization NOT_EVALUATED · Protected effects STOP.

## Custodia

NEXO_M0_V1_RECIBOS_POR_IDENTIDAD_20270101.zip · libfile_74ea0c1217308191b493487f08340769 · file_0000000077d4922f878feb63f2d34d4d · v0 · 31561 bytes. SHA256 6c3529eb66b517d6b573d026f2331e0acf70cfb5fa9fa479644a7fa8c61ff2bf. CRC correcto y manifiesto 12/12 verificado. Relectura de Library con SHA256 idéntico. Solo este informe documental en GitHub.

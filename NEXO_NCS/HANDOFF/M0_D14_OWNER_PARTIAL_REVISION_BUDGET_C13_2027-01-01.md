# M0 · D14/Owner · Margen de revisiones de Continuity y recibos C13

1 de enero de 2027. Base 2a37a6e6f99a818cdee39bae03418e5aa1ba3270 en ncs-m0-external-review-continuity-2026-12-30. HEAD y contenido del último informe idénticos al inicio. Nuevas pruebas experimentales privadas sobre la composición P08 con turno sintético. Linux x86_64 y Node 24.24.0. Solo append de un paso, pareja de prueba ya provisionada, escritor secuencial.

## Resultado diferencial

Al comenzar con cuatro revisiones disponibles en Continuity, la composición anterior admitió la misión, guardó PREPARED, publicó en Chronicle, guardó el linaje y asentó la observación. Agotó el contador antes de registrar el resultado. Con una misión admitida y tres revisiones ocurrió lo mismo desde PREPARED. Con PREPARED aplicado y una revisión se consumió la última en la observación, sin nuevo despacho pero sin resultado terminal. Los tres recibos fueron blocked con NEXO_CONTINUITY_STORE_REVISION_EXHAUSTED, journalSettled true y terminalOutcomeRecorded false.

La corrección experimental conserva exactamente los bytes de ambos archivos en esos tres estados iniciales. Cambia la comprobación de margen antes del alta de misión, antes de PREPARED tras recargar la misión y al observar una entrada aplicada antes de asentarla. Usa la diferencia con Number.MAX_SAFE_INTEGER. Se evita empezar esas transiciones si el margen ya es insuficiente para la trayectoria evaluada. Los códigos LAB son privados. Una recuperación con obligación abierta conserva UNKNOWN y no autoriza reenvío. La corrección no restituye revisiones agotadas ni resuelve una obligación ya varada.

| Estado al comenzar | Revisiones C para la trayectoria probada | Comportamiento con margen exacto |
| --- | --- | --- |
| Misión nueva | 5 | Alta, preparación, linaje, observación y resultado. Una publicación J |
| Admitida sin PREPARED | 4 | Preparación, linaje, observación y resultado. Una publicación J |
| PREPARED y J aplicada, con o sin linaje previo | 2 | Observación y resultado, sin despacho |
| Observación ya asentada | 1 | Solo resultado |
| Resultado ya registrado | 0 | Reintento idéntico sin publicación |
| PREPARED y J ausente como entrada en un store existente | 1 | Solo reconciliación, resultado UNKNOWN sin despacho |

Son costes de las trayectorias observadas. No se introduce una cuota ni una reserva. En recuperación, si la entrada está ausente se conserva la posibilidad de documentar esa observación aunque quede una sola revisión. Una obligación pendiente no se convierte en completada.

## Corrección adicional C13

En la primera variante, al recuperar después de persistir linaje, la primera respuesta mostraba lineageCommitted UNKNOWN y el reintento true aunque ya existía un registro coincidente. El oráculo de consistencia falló en los dos sentidos entre API y CLI, con los dos controles sin linaje correctos. Se conservan red.exit 1 y los recibos de ambos momentos. La variante final reutiliza el criterio del replay al finalizar una recuperación aplicada. Exige una única fila con clave, misión, paso, acción y destino coincidentes y objeto de resultado. No autentica el snapshot ni demuestra por sí mismo éxito de la operación. Sin fila, mantiene UNKNOWN. Mismo oráculo sin cambios, green.exit 0 y 4/4 pares consistentes. Alcance limitado a esos resultados de recuperación y reintento.

## Qué se midió

- 3 reproducciones de referencia, 32 invocaciones en la primera variante y 18 seleccionadas en la final. Son 53 recibos en tres identidades. No sumar como éxitos. En la final se obtuvieron 11 completed, 2 blocked y 5 unknown previstos. Diez invocaciones finales conservaron los dos archivos. Las comparaciones entre interfaces y la prueba de margen son subconjuntos de las series.
- Se reutilizó la pareja vacía del ZIP anterior. El contador se colocó sintéticamente cerca del máximo. Se guardaron bytes después de cada rename observado y se tomaron cortes de esa trayectoria para las entradas siguientes, ajustando solo el contador cuando correspondía. Para el caso de entrada ausente se usó J vacía. Las tres entradas que mostraron el agotamiento coinciden byte por byte con las de las dos variantes. La instrumentación usa Node y lectura posterior dentro del mismo proceso. No acredita cortes de energía, atomicidad global, O0 ni alcanzabilidad histórica del contador.
- La API directa y el padre RC5 con CLI hijo recibieron un turno ficticio por proceso. El aviso PERM0002 del padre por subprocesos queda en stderr. Sin pretensión de aislamiento operativo. El cotejo fuera de línea verificó identidades, revisiones consecutivas, secuencias de publicación, contenido, hashes, recibos y salidas.

## Identidades y continuidad

ZIP anterior SHA256 6027dd02c389c23c1f6e1eaa4c4b1a1cf6316efd5cfef3513911a5bcb9c47f54. Se comprobaron 40 archivos del árbol de laboratorio y dos archivos semilla. Índices de plantilla con soporte, antes de aplicar la configuración temporal de cada ejecución, ordenados por ruta y con SHA256 de cada archivo.

- Referencia original c2d95edcd4b6c5a20e05d81be604bf675dafd15f6dcc889b89e15567b5405b3e.
- Primera variante d03955ff88746947611b76012629412338cf38078153e19737b876bbdf21e661.
- Variante final f432b596bf91fc1635498c83ba6a9efc58d37cdab0d2d9c8907e136ecf7af45c. Cambios privados en chronicle-append.mjs, continuity-owner.mjs y owner-backed-runtime.mjs más lab-revision-budget.mjs. Los stores, límites, launcher, CLI y contratos permanecieron idénticos. El índice de cada proceso incluye su configuración y observador.

Expedientes cotejados en NEXO_NCS/HANDOFF de la base, M0_P08_PARENT_CHILD_SYNTHETIC_ADMISSION_2027-01-01.md, M0_ASTRA_D14_OP_CHAT_RECOVERY_2027-01-01.md, M0_ASTRA_04_DICTAMEN_RELEVO_B2_B3_2026-12-30.md, M0_D14_NATIVE_ENVELOPE_ACCEPTANCE_DELTA_2026-12-31.md, M0_C13_R3_TRANSPORT_ADJUDICATION_2026-12-30.md y M0_C13_D14_OWNER_P08_FUNCTIONAL_LAB_2027-01-01.md. Historial de misiones disponible consultado, sin visibilidad exhaustiva de Dot. La aritmética de la trayectoria y el caso límite conjunto ya estaban documentados. El avance consiste en la comprobación ejecutada por etapa y la corrección del recibo sobre la composición posterior. No repetir campañas de diciembre, INT ni estos casos sobre iguales identidades.

La suficiencia durante toda la operación sigue abierta. Un escritor intercalado puede consumir margen después de comprobarlo. No se acreditan capacidad en bytes, restricciones simultáneas de colecciones, cargos de control o persistencia de reservas. Reutilizar los cortes y el oráculo para cualquier delta futuro de suficiencia. Mantener A vigente, B sin seleccionar y RCC suspendido. D14-OP integral UNKNOWN, P08 integral UNKNOWN, B2/B3 abiertos, P05/P07-C, P09 y R1 Android pendientes. D16 NOT-RUN e INT-M0-01 STOP. Sin cambios de producto, main, gates, contratos, STATUS ni workflows.

M0 INCOMPLETE · Authorization NOT_EVALUATED · Protected effects STOP.

## Custodia verificada

NEXO_M0_D14_OWNER_REVISIONES_PARCIALES_C13_20270101.zip en Library libfile_bc57e20a18048191a892755aaac3cfcf, file_00000000b874922f9288446a126e103c, v0. 711657 bytes. SHA256 53bf1e82f2deeda841d361e964680812fc3e71cb434033d1d592a12e07c17289. SHA256 de SHA256SUMS dd6a5724cddf2ace518ed4622c5283fe5617891803eb10241f85f3e29c143cfb. CRC correcto. Relectura de Library con cmp exit 0, 814/814 entradas verificadas desde la copia extraída y 53 recibos cotejados por verify.py exit 0 sin iniciar Node. Se conservan las tres plantillas privadas, cambios, instrumentos, estados, publicaciones observadas y registros. Únicamente se publica este informe documental.

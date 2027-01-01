# M0 · Composición experimental C13/D14/Owner/P08 · 2027-01-01

Base 07c1354564426f1fb11b4e7ad8a1d23e5e944ae1 en ncs-m0-external-review-continuity-2026-12-30. Compare idéntico al inicio. Historial pertinente y ramas C13 consultados, sin encontrar otra resolución aplicable a esta propuesta. Sin vista exhaustiva en vivo de Dot. Se reutilizaron los resultados anteriores y los criterios de M0_P08_SEM_RC5_REGRESSION_SCOPE_2026-12-30.md, M0_INT_02_06_C13_R3_EVIDENCE_CHECKPOINT_2026-12-31.md y M0_P08_DOT_EVIDENCE_CUSTODY_2026-12-31.md.

## Resultado nuevo y alcance

Composición funcional demostrada para los escenarios de laboratorio indicados en Linux x86_64, Node 24.24.0. Owner, stores y adaptador de Chronicle sobre datos temporales sintéticos. ZIP histórico 79cfc13f9a4ea5d91e12b0e5b6662bb0281aee037ec9d965909037bc47d8a0dd, 33 rutas de combined más los dos archivos de la propuesta 41c1f00eaf6bfae5061a55647179f9709a345629d08717f2bb112392523f9f36. Sobre el CLI P08 se aplicó transport-only.patch del ZIP C13-R3 cdecbd87b86ade4d7756639b0e1f01af999afca19fa666cf99684ae46e4eaf3a. CLI conjunto SHA256 d64e5d24096b21c41667895546b4f6847cd3406d9202ba2e0caca7e151f52f4f. Append SHA256 e1cc7b8724500c417a42b4232ccd6ea5c6475ef191c659764335c5ec017e1eea.

Los scope.json incluyen 30 archivos de laboratorio (src, scripts y package.json). Los cinco archivos históricos restantes son de pruebas y soporte. SHA256 del índice lab1 3ef3702481d4f6f014462ba540de7b4e4cf4bc3bb277ee3ebecf50c5ecc31642. SHA256 final lab2 419b84f7dc24decd91a9c8055acb4c6408a60e8cc095086d726e581d6a7e0051. Son manifiestos privados del universo acotado. El índice candidate.json de lab1 precede al parche CLI.

## Reintento tras recuperación

La comparación de API y CLI coincidió en las dos versiones, pero la primera comunicaba un hecho injustificado por igual en ambas interfaces. Al recuperar PREPARED con la entrada ya aplicada y cero registros de ejecución, lineageCommitted cambiaba de UNKNOWN a true con C y J idénticos en el reintento. El oráculo específico falló en ambas interfaces y los dos controles ordinarios pasaron (lab1/red.exit 1). Se conservó la evidencia original.

En lab2 se modificó únicamente src/nexo/core/owner-backed-runtime.mjs, blob local 9dd91ed5a58d276012fa2829ec744559a82d66c0, SHA256 b3a846da46211bb4d5e0897d8dee5300f00e5453d1a435438d23b150d540d5e2. En la ruta ya asentada, el recibo positivo de ejecución requiere un único registro con clave, misión, paso, acción y destino coincidentes y objeto de resultado. Sin evidencia suficiente devuelve UNKNOWN. No implica autenticidad externa del snapshot ni validación integral del resultado. Mismo instrumento sin cambios, lab2/green.exit 0, 4/4 combinaciones esperadas. Se preservaron la finalización, la ausencia de nuevo despacho y los bytes de ambos stores al reintentar.

## Evidencia integrada y límites

- Suite adaptada exit 0 en ambas variantes. Se conservaron el original y el diff de fixtures. Se separó el plazo de inicialización del store de los rechazos públicos de append. Cobertura local de cantidad, bytes, límites de entrada, capacidad, recuperación PREPARED a capacidad llena, reintento, concurrencia e identidad. Incluye casos simulados y reloj virtual. No atribuir estos resultados a recibos históricos faltantes.
- Paridad de los cinco campos C13-R3 comprobada entre API y CLI en cinco escenarios por variante. Alta de misión ordinaria, PREPARED aplicado, PREPARED sin entrada, Chronicle ausente y fallo EIO simulado en limpieza tras admitir misión. El último conservó missionAdmissionCommitted=true y revisión 1, con bloqueo sin despacho. Los otros cuatro usaron E/S real temporal. La bandera de inicialización combinada se rechazó sin cambios sobre directorio vacío y pareja preparada en lab2. El padre de la suite permite subprocesos para CLI, aviso PERM0002 conservado. Hijos con restricciones de archivos. Sin afirmación de aislamiento de seguridad.
- El bloqueo de ejecución funcional de esta composición acotada queda resuelto. No repetir sobre los mismos bytes. Prevalecen las obligaciones de raíz canónica y autoridad, garantía global de capacidad D14-OP, B2/B3, P05/P07-C, P09 y R1 Android. Sin cambio de mecanismo o límites, RCC suspendido. Identidad de despliegue integral UNKNOWN, sin freeze. D16 NOT-RUN. INT-M0-01 STOP.

## Custodia

NEXO_M0_COMPOSICION_FUNCIONAL_C13_D14_OWNER_P08_20270101.zip (Library libfile_6e7b3ea46b7081919b909cce0c42d1f6, file_000000002c94922fbaa4fc7c885373d1, v0). 518729 bytes. SHA256 875053891f4fe0c71440ad8661e3b7763833896afcad97c9a1080c9caf8fbb8c. SHA256SUMS 94933cc2fdadec39aab5135231fabd79f33600c7dd688aae71338022a065abe9. 488/488 entradas verificadas y CRC correcto. Lectura independiente de Library, cmp exit 0 y SHA256 idéntico. Árboles privados, instrumentos, diffs, recibos y registros de salida. Los stores sintéticos temporales se descartaron tras tomar comprobaciones y resúmenes. Únicamente informe documental en GitHub. Sin cambios de producto, main, contratos, STATUS, gates ni workflows.

M0 INCOMPLETE · Authorization NOT_EVALUATED · Protected effects STOP.

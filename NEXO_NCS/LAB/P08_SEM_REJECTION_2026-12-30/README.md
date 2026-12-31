# P08-SEM — rechazo de operación combinada, candidato local de laboratorio

30 diciembre 2026 · RC5 base `80534d5dfbfe862b78db4727c225aa7bc789365d` · expediente previo `7c5404d03cf4feda254ed409ecf1be34a7bc3c8c`.

El propietario autorizó la intervención mínima propuesta. Se preparó una copia local aislada, se cotejaron los 122 blobs del índice RC5 preexistente y se copiaron 93 archivos de fuente/scripts/package identificados. Dos archivos de esa copia cambiaron y 91 conservan la identidad del manifiesto. El parche se comprobó aplicable a la copia original sin editarla. No se modifica ningún archivo de los árboles fuente remotos: se publica el parche probado como artefacto de laboratorio para evitar rutas de disparo CI observadas en RC5. El parche se aplica únicamente a una copia local aislada de la base indicada. No fusionar ni aplicar al producto por inferencia.

## Alcance del cambio

La API de append rechaza la petición de alta de Chronicle y no la realiza; se conserva el rechazo de alta Continuity. CLI normal deja de aceptar la opción de alta Chronicle. Se reutilizan códigos de rechazo existentes, sin catálogo nuevo. Por compatibilidad limitada se acepta el valor legado false de la opción en la API como valor inerte; el candidato no constituye eliminación completa de esa propiedad del contrato público. No se añade ninguna operación de alta, autorización, mecanismo de admisión, resolver común ni implementación MED. No se cambian P08/P05/P07-C ni otras ratificaciones.

## Recibo

`focal.mjs` se ejecutó una vez sobre la copia modificada, con Node v24.24.0 en Linux y permisos de lectura limitados a código, scripts, package y laboratorio. Sin grants de escritura ni subprocess, sin operación de red solicitada. Se acreditaron cuatro casos API bloqueados, rechazo de opción en parser CLI y control de parsing normal (seis casos), exit 0, stderr vacío. La ruta sintética no fue provisionada; el propio ensayo verificó ausencia de permiso de lectura/escritura allí. No se invocó un append exitoso ni se ejecutó el CLI como proceso; el positivo comprueba únicamente parsing. No se ha hecho trazado independiente de operaciones del sistema: los resultados apoyan la propiedad focal y el orden en la fuente, no ausencia universal de I/O, B2/B3, R3/O0, autoridad o compatibilidad Android. Los tests históricos de runtime no fueron reescritos ni ejecutados; su adaptación y preservación de objetivos siguen pendientes según P08-SEM previo. No se declara una suite final ni PASS de P08 integral.

`P08-SEM.patch` y `receipt.json` fijan las identidades antes/después y los hashes de artefactos. `stdout.txt`, `stderr.txt` y `exit.txt` preservan el registro de la corrida local. El parche no debe aplicarse en una instancia auténtica, ni reutilizar sus fixtures como autorización operativa. Cualquier nueva validación o integración exige alcance/autorización específicos y preservar todas las regresiones aplicables.

Estado: IMPLEMENTACIÓN LOCAL EXPERIMENTAL / FOCAL PASS ACOTADO / PRODUCTO NO INTEGRADO. M0 INCOMPLETE · P08 implementación integral pendiente · B2/B3 OPEN · D14-OP UNKNOWN · R3/O0 BLOCKING/UNKNOWN · Authorization NOT_EVALUATED · Protected effects STOP. Sin build, CI, dispositivo, ramas de referencia, contratos, gates o gastos solicitados.

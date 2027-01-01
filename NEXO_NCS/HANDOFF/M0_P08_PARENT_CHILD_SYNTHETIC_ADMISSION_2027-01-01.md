# M0 · P08 · Admisión simulada en el proceso que realiza append

1 de enero de 2027. Rama ncs-m0-external-review-continuity-2026-12-30. Base 34b44826e954a1fd30e13655b26e352712d0b8d2. HEAD y lectura del informe anterior idénticos al inicio. Verificados el paquete de origen y el historial pertinente disponible, sin equivalente identificado para lab3. La consulta de misiones no ofrece una vista completa en vivo de Dot.

## Resultado y alcance

Queda comprobado en una variante privada de laboratorio que el hijo lanzado por scripts/nexo.mjs puede detener append antes de consultar la raíz si carece de un turno sintético coincidente. Se ensayaron también la llamada directa a la API y al CLI hijo. El padre de referencia RC5 se utilizó sin modificar. Solo se evaluó el comando chronicle-append. La autoridad del propietario y la admisión operativa siguen sin demostrarse.

El turno es un dato ficticio del instrumento, local a un proceso. Se consume sin espera antes de resolver la pareja, tras la validación de entrada. Compara tipo de fixture, raíz, acción, misión, paso, contenido y plazo de espera. La ausencia, la incertidumbre o una discrepancia devuelven LAB_FIXTURE_TURN_UNAVAILABLE, código exclusivo del ensayo. La API pública y los argumentos del CLI no proporcionan el turno. La plantilla lo deja ausente. El módulo de prueba y la precarga pueden suministrarlo deliberadamente y carecen de autoridad real. No instalar. La comprobación tampoco establece vigencia, no desplazamiento, HOLD durable, crédito, identidad de archivos durante el uso ni consumo único entre procesos o reinicios.

## Evidencia nueva

Linux x86_64, Node 24.24.0. 33 invocaciones en la primera serie, incluido un control de referencia con el append anterior. Otras cuatro en el control de permisos iguales. En total 37 invocaciones y 38 recibos porque una llamada del instrumento inició dos solicitudes API concurrentes. 31 bloqueos previstos y 7 finalizaciones. Todos los recibos conservaron authorization NOT_EVALUATED y redispatchAuthorized false. Salidas de ambos instrumentos y del cotejo de registros en 0. Las dos preparaciones de datos quedan aparte.

- Con el append de lab3 y el lanzador padre se completó el control ordinario sin turno del hijo. En la variante se observaron 25 invocaciones de la primera serie sin llamadas instrumentadas a archivos y sin cambio final. Esas 25 también tenían permisos restringidos, motivo del control adicional.
- La serie enlazada conservó comando, stdin, entorno, permisos de lectura y escritura sobre la misma raíz y pareja preparada. Solo cambió la configuración sintética del turno. Turno del padre, rechazo. Turno del hijo para otra raíz, rechazo. Turno del hijo coincidente, una entrada pair:r y ambos archivos actualizados. Turno nuevamente solo del padre con la entrada ya existente, rechazo sin cambio. El observador contó 0, 0, 115 y 0 llamadas en el hijo, respectivamente. Las 115 incluyen operaciones de metadatos y bloqueo. No representan 115 escrituras. Ninguna llamada del padre en ese observador.
- Dos solicitudes concurrentes en la misma instancia API y un solo turno produjeron una finalización y un rechazo con una única entrada. Alcance limitado a esa ejecución en un proceso.
- En el recorrido por el padre, la recuperación PREPARED ya aplicada conservó lineageCommitted UNKNOWN sin despacho. Con 10 000 entradas en Chronicle se rechazó la nueva misión por el límite D14 y se conservaron los bytes finales. Ante un fallo EIO inducido durante la limpieza, el recibo conservó missionAdmissionCommitted true y storeRevision 1, sin despacho. Quedaron el bloqueo de C y su archivo owner en el directorio temporal hasta descartarse la prueba. No se ensayó readmisión ni recuperación del bloqueo.
- El observador de JavaScript registra métodos seleccionados de node:fs/promises, entre ellos lstat y realpath. No acredita ausencia universal de E/S, independencia ni O0. Se conserva el aviso PERM0002 del padre por la creación de subprocesos. El hijo carecía de ese permiso. Sin afirmación de aislamiento de seguridad o de equivalencia Android.

## Identidad y precedencias

- ZIP anterior SHA256 f628303ea82840ac5dac292aa543cd2443baf8110def5a1f33b2f09215c4661f. Verificadas 32 rutas contra el índice 1d1ed5a8903cb29d46cba6f543a3c48e6d15fa6f93eca5f5c876a13724312705. En la plantilla se conservaron 31 de las 32, incluido el hijo CLI. Se modificó en privado chronicle-append.mjs, SHA256 4434c2dfd4a6f4faa4e2665cd0959e9153e0c39f644220f7089f9eec7bba5eca, y se agregó lab-turn.mjs, SHA256 cda56a595fb9a0b487df9139520a3479ee4546ef95e2d97dfddb34c7c92e9dda, más soporte de prueba.
- Padre scripts/nexo.mjs obtenido de RC5 80534d5dfbfe862b78db4727c225aa7bc789365d, Git blob e471eb478a09aa8a9a8323795583e198cdf0a127. Se trata de una referencia histórica acoplada al árbol privado, sin atribución de despliegue.
- Índice de la plantilla completa con soporte e instrumentos SHA256 c2d95edcd4b6c5a20e05d81be604bf675dafd15f6dcc889b89e15567b5405b3e. Cada proceso de ensayo se vincula al índice de su configuración, incluida la raíz temporal. Índice de la tercera invocación de permisos iguales eb267c26fdc81d0428e9e56e599c9bd91e0585b56902d5f1d342a5803acd0d74.
- Referencias en NEXO_NCS de la base, HANDOFF/M0_P08_SINGLE_ROOT_C13_D14_OWNER_LAB_2027-01-01.md, LAB/AUTHORITY_01_2026-12-30/RUTAS.md, HANDOFF/M0_B3_O1_O2_O5_RECEIPT_SCOPE_DELTA_2026-12-31.md, LAB/MED_AUTORIZACION_2026-12-30/MED-AUTH-05_COMPOSICION_DOCUMENTAL_2026-12-31.md y HANDOFF/M0_P09_DEPLOYMENT_COVERAGE_DELTA_01_2027-01-01.md.

## Continuidad

No repetir las 37 invocaciones ni las 49 de lab3 sobre las mismas identidades. MED-AUTH y B3 no se reabren por este ensayo. Falta evidencia material de la fuente legítima, vigente e independiente de la decisión ligada a raíz, operación y titular, así como custodia y cumplimiento en destino. No extrapolar el turno local a exclusión entre procesos. Mantener líneas suspendidas hasta su condición de reanudación. El siguiente avance independiente debe centrarse en obligaciones C13/D14/Owner pendientes que dispongan de material diferencial.

P08 integral y D14-OP UNKNOWN. B2/B3 abiertos. P05/P07-C, P09 y R1 Android pendientes. RCC suspendido, A vigente y B sin seleccionar. Sin freeze ni cambios de producto, main, STATUS, contratos, gates o workflows. D16 NOT-RUN · INT-M0-01 STOP.

M0 INCOMPLETE · Authorization NOT_EVALUATED · Protected effects STOP.

## Custodia

NEXO_M0_P08_ADMISION_LOCAL_PADRE_HIJO_20270101.zip en Library libfile_a3b2a9fc56a081918b7c5e854b0831bf, file_0000000028ec922f9428abd78bd503dc, v0. 356171 bytes. SHA256 6027dd02c389c23c1f6e1eaa4c4b1a1cf6316efd5cfef3513911a5bcb9c47f54. SHA256 de SHA256SUMS bc7dd97af80c7ec31f36267f77f6cb79cbe73b14ed0cc8e6f055a2e9018b89d4. CRC correcto. Relectura de Library idéntica con cmp exit 0. Desde la copia extraída se verificaron 476/476 entradas y se cotejaron de nuevo los registros con audit.py exit 0 sin iniciar Nexo. En GitHub únicamente el informe documental.

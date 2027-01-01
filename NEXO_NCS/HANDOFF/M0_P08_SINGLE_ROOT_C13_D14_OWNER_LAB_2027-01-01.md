# Nexo M0 · P08 en la composición experimental C13/D14/Owner

1 de enero de 2027. Base 1a4558a8b1da808ea1d83fcede826d491b837b7e en ncs-m0-external-review-continuity-2026-12-30. Compare inicial idéntico. Se consultaron los expedientes de composición y P08, las ramas P08 y el historial de misiones disponible. Sin equivalente localizado sobre lab2 ni visibilidad exhaustiva en vivo de Dot. Se reutilizaron los originales custodiados. No se repitieron las búsquedas históricas, maquetas ni la suite de lab2.

## Qué se demuestra

En la variante privada de append, la API y la CLI usan una misma raíz explícita fijada por el laboratorio antes de iniciar el proceso. El cliente queda sin selector de raíz ni de rutas independientes. La plantilla se entrega sin raíz y se bloquea por defecto. Las dos rutas se derivan con los nombres .nexo-continuity.json y .nexo-chronicle.json. La pareja de control quedó intacta aun con cwd, HOME, TMPDIR y variables de rutas dirigidos a ella.

Solo se modificaron en copia privada el append y el CLI de lab2. Se agregaron dos módulos de laboratorio. Owner, stores, adaptador, límites y plazo compartido se conservaron. Elegí para el ensayo exigir una ruta absoluta existente ya canónica, archivos regulares con un único enlace y opciones API enumeradas expresamente. Los controles rechazan alias estáticos y no fijan la política de producción. El valor de la raíz proviene del constructor de fixtures. No se ha acreditado una fuente de autoridad para ese valor.

## Resultados

Linux x86_64 y Node 24.24.0. Instrumento y cotejo de registros exit 0. 49 invocaciones evaluadas en 7 configuraciones, 25 API y 24 CLI. Las dos preparaciones de fixtures quedan fuera del recuento. Se observaron 41 bloqueos previstos y 8 finalizaciones, con despacho sintético inicial en solo 2. Los 49 resultados mantuvieron Authorization NOT_EVALUATED y redispatchAuthorized=false.

| Grupo | Resultado acotado |
| --- | --- |
| 12 con raíz sin configurar, relativa, no normalizada, ausente, archivo o enlace simbólico | Bloqueo sin cambio final de archivos |
| 13 con selección por cliente, opción oculta, inicialización o exceso de entrada | Rechazo con código según interfaz y causa |
| 12 con C o J ausente, enlace simbólico o enlace duro adicional | Bloqueo y ninguna creación observada al finalizar |
| 6 sobre la última revisión numérica de J | Desde MAX_SAFE_INTEGER menos uno, append completó, la otra interfaz releyó sin despacho y la siguiente misión recibió NEXO_CHRONICLE_REVISION_EXHAUSTED |
| 6 sobre J con 10 000 entradas y PREPARED ya aplicado | Recuperación cambió solo C. La otra interfaz conservó lineageCommitted=UNKNOWN sin nuevo despacho. La siguiente misión recibió NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED |

Las cuatro secuencias se cotejaron uniendo los hashes finales e iniciales entre llamadas consecutivas en los dos sentidos API y CLI. El reintento y la nueva misión bloqueada conservaron ambos archivos en cada secuencia. El estado próximo al máximo de revisión y las entradas de relleno se construyeron sintéticamente. No se acredita su alcanzabilidad histórica ni una garantía global de capacidad.

## Trazabilidad y continuidad

- Origen privado lab2 en ZIP SHA256 875053891f4fe0c71440ad8661e3b7763833896afcad97c9a1080c9caf8fbb8c. Se verificaron 30 rutas por bytes, SHA256 y Git blob sobre el índice 419b84f7dc24decd91a9c8055acb4c6408a60e8cc095086d726e581d6a7e0051. De ellas, 28 se mantuvieron idénticas.
- Manifiesto de plantilla de 32 rutas SHA256 1d1ed5a8903cb29d46cba6f543a3c48e6d15fa6f93eca5f5c876a13724312705. Manifiesto de la copia con raíz válida SHA256 503d89a1ab08be1d4acdcba2afa7fac60e388a25cf6aff31d5c63d0a138e9a84, usado en 37 casos. Los 12 restantes corresponden a seis configuraciones de rechazo con identidades propias.
- Antecedentes en NEXO_NCS/HANDOFF, M0_C13_D14_OWNER_P08_FUNCTIONAL_LAB_2027-01-01.md, M0_P08_SEM_RC5_REGRESSION_SCOPE_2026-12-30.md, M0_P08_INIT_03_EXISTING_FIXTURE_EVIDENCE_2026-12-31.md, M0_P08_O7_W4_CANDIDATE_ADJUDICATION_2026-12-30.md y M0_SYNTHETIC_EVIDENCE_INTAKE_2027-01-01.md. Se respetó la separación del cliente indicada en NEXO_NCS/LAB/AUTHORITY_01_2026-12-30/RUTAS.md.
- Queda resuelta la derivación funcional acotada de la pareja para append en laboratorio. No repetir sobre los mismos bytes. Pendiente vincular raíz y pareja a autoridad y admisión antes de cualquier acceso operativo. No existe aquí garantía de estabilidad bajo sustituciones concurrentes, de exclusión, de durabilidad, ni observación completa de accesos transitorios. El cambio de interfaz experimental exige conciliar consumidores, incluido el lanzador padre, antes de cualquier integración. Las consultas y el alta operativa quedan fuera.
- P08 integral y D14-OP UNKNOWN. B2/B3, P05/P07-C, P09 y R1 Android siguen abiertos. RCC suspendido. A vigente y B sin seleccionar. Sin freeze. D16 NOT-RUN. INT-M0-01 STOP. Sin cambios de producto, contratos, gates, STATUS, main o workflows.

M0 INCOMPLETE · Authorization NOT_EVALUATED · Protected effects STOP.

## Custodia verificada

NEXO_M0_P08_RAIZ_UNICA_C13_D14_OWNER_20270101.zip en Library libfile_08dfe92b3f148191810f8aed8d57280e, file_0000000014dc922fa0cb4616a6b2eee0, v0. 247121 bytes. SHA256 f628303ea82840ac5dac292aa543cd2443baf8110def5a1f33b2f09215c4661f. SHA256 de SHA256SUMS 4e40ca50e81d9a1f42fb0e34fb00d50438d4fd60be78e5130dbd1693b36d0156. CRC correcto, 376/376 entradas cotejadas. Relectura de Library con cmp exit 0 y SHA256 idéntico. Paquete privado con plantilla, configuraciones de prueba, instrumentos, diff, entorno, registros por proceso y huellas de estado antes y después. Se descartaron las parejas sintéticas temporales tras registrar las mediciones. Solo este informe se publica en la rama aislada.

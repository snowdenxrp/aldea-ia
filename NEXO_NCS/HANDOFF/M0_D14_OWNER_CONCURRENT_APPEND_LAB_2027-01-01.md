# M0 · D14/Owner · Dos escritores durante append parcial

1 de enero de 2027. Base ed77e1cede53bbc0e6bb2490b351fc2ca578218e, rama ncs-m0-external-review-continuity-2026-12-30. HEAD inicial y lectura del informe idénticos. Se consultaron el expediente M0_D14_OWNER_PARTIAL_REVISION_BUDGET_C13_2027-01-01.md, el original privado y las misiones accesibles, sin localizar una solución previa sobre esa variante ni disponer de vista exhaustiva de Dot. Se conserva la suspensión de RCC y de las investigaciones MED-AUTH. Sin repetir las campañas anteriores.

## Reproducción y corrección privada

Linux x86_64 con Node 24.24.0, API de append, dos procesos cooperantes y turnos sintéticos independientes. Las barreras del instrumento detienen al titular después de soltar el bloqueo individual de cada archivo. Se usa un directorio temporal privado estable, una pareja ya provisionada y revisiones iniciales sintéticas cercanas al máximo. El observador registra métodos seleccionados de Node. No hay medición O0.

En la referencia lab5, con siete revisiones disponibles en Continuity, alpha gastó dos y publicó en Chronicle. Mientras alpha estaba suspendido, beta completó su propia operación y gastó las cinco restantes. Al volver, alpha obtuvo NEXO_CONTINUITY_STORE_REVISION_CONFLICT y quedó UNKNOWN con PREPARED pendiente. El control y final2 parten de archivos idénticos.

Se modificó únicamente la copia privada de chronicle-append.mjs. Tras validar el turno sintético, la creación exclusiva de un directorio hermano .busy coordina toda la operación antes de consultar la pareja. No hay espera, expiración, toma forzosa ni borrado automático tras interrupción. El marcador es experimental, externo a ambos JSON. Requiere el mismo nombre canónico, padre estable y colaboración de todos los participantes. No es un mecanismo aprobado de autoridad o reserva.

La primera variante de ocho escenarios protegió las cinco pausas, pero al reintentar beta con margen insuficiente dejó un marcador innecesario. La variante final permite liberar también ante el rechazo específico por revisiones insuficientes antes de admitir una misión nueva. Se usa una señal interna en esa rama. Otros rechazos o excepciones pueden mantener la indisponibilidad. Ante fallo de liberación se conserva el recibo del resultado persistido y se informa bloqueo.

## Nueve escenarios finales

- Cinco pausas con siete revisiones, tras admitir la misión, guardar PREPARED, publicar en Chronicle, guardar el linaje y asentar la observación. En cada una beta recibió LAB_PAIR_HELD, sin despacho ni cambios de archivos, y alpha terminó. Ya libre la pareja, beta se detuvo por margen insuficiente y el reintento de alpha completó sin despacho ni cambios.
- Con cinco revisiones se consumió el margen exacto. Beta fue rechazado por agotamiento y alpha pudo recuperar el recibo. Con diez revisiones beta completó al reintentar después de alpha. Quedó una entrada por misión en orden y el reintento de alpha no escribió. Los siete reintentos de alpha conservaron la pareja.
- Tras matar con SIGKILL exclusivamente al proceso sintético alpha después de publicar en J, quedó el marcador y PREPARED pendiente. Beta no entró. La salida -9 se conserva. No se probó pérdida de energía ni se realizó readmisión.
- Con fallo EIO simulado antes de retirar el marcador, alpha devolvió LAB_PAIR_RELEASE_UNKNOWN con resultado terminal registrado y beta quedó bloqueado. No se infiere comportamiento ante una eliminación ya efectuada con respuesta perdida.

En los nueve casos el único método registrado para el primer intento de beta fue mkdir sobre el marcador. Se cotejaron los estados y las trazas. Los resultados de API mantuvieron authorization NOT_EVALUATED y redispatchAuthorized false. No se extiende a escritores externos, acceso directo a stores, procesos que sustituyan rutas, cambios de versión, reinicio del dispositivo o Android 17. La retención tras fallo exige mantener STOP. No hay procedimiento nuevo de recuperación.

## Identidades y continuidad

Origen SHA256 del ZIP 53bf1e82f2deeda841d361e964680812fc3e71cb434033d1d592a12e07c17289. Índice de origen f432b596bf91fc1635498c83ba6a9efc58d37cdab0d2d9c8907e136ecf7af45c. Índice de la primera variante 4a97a0b7bad21ccf12e95eb38fc1b5e8645eb16cd69f63301ef9dfe04f9aa426. Índice final b263336ce9a24556a50a0f45ab7499a0ff130316388e85170fe2fd62312af598. Append final SHA256 a65b1a9685c052ecdcd98c3152b4c2ad0bd3bf3ac4a5c618fb29562f45ee27e5. El índice por escenario incluye la raíz e instrumento efectivos. Un control, ocho escenarios intermedios y nueve finales conservados por separado. No repetir estas series sobre las mismas identidades.

Se resolvió la interferencia ensayada entre procesos cooperantes del laboratorio. Falta exclusión sostenida y verificada de todos los escritores, custodia del marcador, tratamiento autorizado de interrupciones y suficiencia integral de recursos. B2/B3 abiertos, D14-OP integral UNKNOWN, P08 integral UNKNOWN, D16 NOT-RUN. Sin cambios de producto, main, gates, contratos, STATUS ni workflows.

M0 INCOMPLETE · Authorization NOT_EVALUATED · Protected effects STOP.

## Custodia

NEXO_M0_D14_OWNER_CONCURRENCIA_20270101.zip en Library libfile_94f5666592c481918e35ee1972252b28, v0. 532975 bytes. SHA256 a325170567ee027108ed4e7ba0627251f3f0f7d5b902a3fe215d3743f4e61d26. SHA256 de SHA256SUMS 86e9f96745583d1c4daf334c549d24502db7d4ceb9b07e006ee1d916cf8a195c. CRC correcto. Relectura de Library con cmp exit 0. Desde la copia extraída se verificaron 784/784 archivos y audit.py exit 0 sin reiniciar Node. Solo informe en GitHub.

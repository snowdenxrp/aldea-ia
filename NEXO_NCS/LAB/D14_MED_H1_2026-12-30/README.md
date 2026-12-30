# D14-MED-H1 · Capacidad de control antes de HOLD

30 de diciembre de 2026 · Nexo NCS M0 · Dictamen documental

**H1 queda delimitado en diseño. La suficiencia real sigue UNKNOWN.** Para una pareja Continuity (C) y Chronicle (J) ya provisionada, hay dos decisiones distintas. Antes de HOLD debe estar garantizada la capacidad de controlar el turno, incluso si luego se rechaza la misión. Sólo tras HOLD durable y vigente se puede consultar el dominio de negocio X para calcular la admisión efectiva. El saldo pendiente de X nunca financia la apertura ni el último acto necesario para decidir su liberación.

La [misión de origen](../D14_MED_04_2026-12-30/RESIDUAL.md) pedía un mapa finito de costes, límites y autorizaciones. [Criterio y argumento](CRITERIO.md) · [Mapa por fase](FASES.md) · [Cálculo reproducible](EVIDENCIA.md) · [Tabla de bytes](CAMPOS.tsv).

## Qué se resolvió

- **Apertura sin circularidad.** Una dotación previa, verificable con los únicos datos permitidos de control, debe cubrir la entrada, un turno fresco, el examen autorizado de X, el rechazo, el cierre y la contención que procedan. Si un recurso se comparte con X, la dotación debe sobrevivir al peor uso compatible de X. Un saldo que sólo puede comprobarse abriendo X llega tarde.
- **Retención sin permiso implícito.** Tras admitir negocio, cada cambio debe quedar cubierto conjuntamente con la continuación de control. Se incluyen trabajo ya emitido y costes de su desenlace aun tras STOP. Reservar para una acción no habilita emitirla.
- **Último registro.** El bloqueo tras HOLD confirmado debe seguir siendo efectivo aunque no se pueda escribir el diagnóstico. Un fallo antes de confirmar HOLD tiene un tratamiento diferente. La mera ausencia de un marcador de fallo jamás acredita un cierre limpio.
- **Magnitud comprobable.** En el recibo archivado, cuatro campos lógicos suman 451 bytes en HOLD y 463 en ADMIT. Los 256 bytes fijos de marcadores no cubren toda esa representación. Para los mismos campos, identidad y límites, 494 bytes son una cota condicional por versión bajo los supuestos de EVIDENCIA. Ninguna de esas cifras determina espacio físico, suficiencia de un nuevo formato ni el tamaño de la coordinación G.

## Adjudicación de las obligaciones

| ID provisional | Conclusión documental | Pendiente para la instancia real |
|---|---|---|
| H1.01 | Mapa de entrada, concurrencia, apertura, seguimiento, cierre y fallo | Coste y concurrencia máximos por recurso |
| H1.02 | Condición previa a HOLD independiente de X | Procedencia, disponibilidad y exclusión efectiva de la dotación |
| H1.03 | Cierre y contingencia cubiertos hasta el último consumo pendiente | Cobertura de pasos internos, registro, observación y pérdidas de respuesta |
| H1.04 | Un cargo por obligación identificada y recurso, con separación de control y negocio | Vinculación de cargos, saldos y recibos en el mismo destino |
| H1.05 | Criterio de pico en cada transición y ante fallos | Prueba de cotas durante publicación, reinicio y contención |

Se mantienen A02, A04, B01, B02, COMP-03 y las obligaciones O5/O10/O14 de Claude dentro de la [matriz de 28](../D14_MED_04_2026-12-30/MATRIZ.md). La preasignación es premisa del diseño residual. La forma de demostrarla aquí es una propuesta analítica sin ratificación. No se fija motor, formato, nueva cuota o mecanismo de recuperación.

**Siguiente decisión técnica.** Para la frontera candidata de MED, identificar qué capacidad está garantizada antes de la primera lectura de X, quién impide que terceros la consuman y qué evidencia externa lo respalda. Bastaría empezar por una sola dimensión compartida, el almacenamiento persistente de control. Si sólo se conoce el tamaño lógico o el espacio libre instantáneo, el resultado de esa vía sigue UNKNOWN. Sin esa garantía no iniciar la admisión. No repetir dimensionamiento de negocio, ensayos ni recuentos históricos.

M0 INCOMPLETE · H1 integrado UNKNOWN · B2/B3 abiertos · D14-OP UNKNOWN · R3/O0 BLOCKING/UNKNOWN · D16 pendiente · authorization NOT_EVALUATED · protected effects STOP.

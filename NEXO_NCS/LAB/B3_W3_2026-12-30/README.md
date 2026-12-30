# W3 · Cerrar un turno sin dejar una liberación pendiente

Nexo NCS M0 · 30 de diciembre de 2026 · Diseño condicional · [Base df6b6e45](https://github.com/snowdenxrp/aldea-ia/commit/df6b6e451231604d417c1f8cc5d21fb4d857bb3b)

**Resultado.** Dentro de una ventana manual con un único MED continuo, se puede colocar la última liberación falible de W antes del acto que habilita el turno siguiente. El acto final propuesto es una sustitución atómica de una referencia privada del mediador. No requiere que el llamador suelte otro bloqueo de archivo. La prueba es condicional a la exclusividad, la retirada del trabajo y la persistencia que se detallan abajo. La implementación en el POCO y el relevo entre dos procesos MED distintos siguen UNKNOWN.

[Protocolo y prueba](PROTOCOLO.md) · [Orden en AndroidX](ANDROIDX.md) · [Cortes y obligaciones](CORTES.md) · [Manifiesto](SHA256SUMS)

## El cambio decisivo

El [expediente anterior](../B3_CONFIRMACION_2026-12-30/FUENTE_ANDROIDX.md) verificó que el archivo puede cambiar antes de liberar el bloqueo interno. Esta revisión sigue el resultado de esa liberación hasta quien solicitó la actualización. La respuesta satisfactoria de la llamada aporta un hecho posterior al cambio del archivo. Aún se necesita retirar todo trabajo relevante del turno.

La propuesta separa dos comprobaciones obligatorias. Cada registro durable lleva el alcance de la ventana ya provisionada y prohíbe transferirla a otro MED. El mismo MED debe conservar además una habilitación viva de un solo uso, que desaparece al morir. El valor de disco jamás reconstruye esa habilitación. El proceso nuevo nace detenido incluso si encuentra dos registros AVAILABLE aparentemente perfectos.

| Situación | Decisión de diseño |
|---|---|
| Otro cliente autorizado dentro de la misma ventana y del mismo MED | Puede competir por un turno nuevo tras un cierre acreditado. Sin cola, reenvío ni reutilización del anterior. |
| Cambio de archivo seguido de liberación incierta | La habilitación sigue retirada. Ni el MED actual ni uno nuevo pueden usar el valor visible. |
| Muerte de MED antes o después del acto final | STOP. El siguiente MED carece de continuidad y el registro durable excluye la transferencia. |
| Nueva ventana tras terminar la anterior | Fuera de esta solución. Ningún arranque, instalación, PID, plazo o dato local abre una ventana. Un incidente sigue sujeto a O6. |

**Precio de seguridad.** La propuesta permite dos o más operaciones en la misma ventana, pero sacrifica la reanudación automática al cambiar de mediador. Tampoco establece cómo autorizar otra ventana limpia. Se estudia esta variante por la regla de parada de R1 ante reinicio o pérdida de control. No se presupone que cubra por sí sola todo el alcance de B3.

## Estado y siguiente decisión

- **W3, orden de cierre por turno.** Resuelto en el modelo de ventana continua. Ningún turno habilitado tiene una liberación de ese turno pendiente bajo las premisas.
- **W3, persistencia y cobertura reales.** UNKNOWN. Es indispensable acreditar la barrera de ventana fuera del proceso, que no pueda duplicarse MED y que ningún otro escritor pueda omitirla.
- **W4, invalidación.** Se especifica cómo ordenar una duda comunicada frente al cierre. La detección completa y oportuna de fallos sigue sin demostrarse.

La primera evidencia útil sería identificar en la frontera TH-01 B quién instala una única ventana duradera, quién puede operar como MED y qué impide que un nuevo proceso recupere la habilitación anterior. Si la única respuesta es un dato legible o una variable local reinicializable, descartar la realización. Ninguna ceremonia nueva queda autorizada.

M0 INCOMPLETE · B2/B3 abiertos · MED y D14-OP UNKNOWN · R3/O0 BLOCKING/UNKNOWN · P0/P1 NOT-RUN · D16 pendiente · authorization NOT_EVALUATED · protected effects STOP · UNKNOWN-STOP.

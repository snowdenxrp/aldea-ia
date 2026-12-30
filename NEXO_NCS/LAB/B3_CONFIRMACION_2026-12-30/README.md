# B3 · Confirmación de cierre independiente de los datos de negocio

Nexo NCS M0 · 30 de diciembre de 2026 · Propuesta de diseño sin ratificación · [Base 35d4a6bd](https://github.com/snowdenxrp/aldea-ia/commit/35d4a6bd8ee315b28341ff16123bd14856bba5f9)

**Resultado.** El siguiente proceso puede distinguir un cierre normal acreditado de un AVAILABLE meramente visible si una autoridad de coordinación conserva una constancia posterior a la confirmación de G y a su liberación, y consume la constancia anterior antes de iniciar el turno. Se demuestra el orden y la suficiencia condicional de ese protocolo. AndroidX DataStore aporta parte de la semántica necesaria. La evidencia disponible no demuestra toda la garantía en Android. **B3 sigue abierto.**

[Protocolo y demostración](PROTOCOLO.md) · [Cortes de interrupción](CORTES.md) · [Evaluación de Android y obligaciones](ANDROID.md) · [Orden en el código de AndroidX](FUENTE_ANDROIDX.md) · [Integridad](SHA256SUMS)

## Decisión que faltaba en el expediente anterior

El [caso A/B](../B2_B3_G_2026-12-30/CORTES.md) permite observar los mismos bytes de G en dos historias. Se introduce una única fuente adicional de coordinación, W, bajo custodia de MED e independiente de X, del cliente y del proceso saliente. W conserva la última decisión y su titular. No es un observador O0 ni una segunda autoridad de negocio.

| Historia con idéntico AVAILABLE legible en G | Estado exigido en W | Resultado para otro proceso |
|---|---|---|
| A. Se acreditaron persistencia, liberación y cierre normal. W confirmó la decisión. Sólo se perdió la respuesta al cliente. | AVAILABLE del mismo turno y cierre, vigente y sin consumir | Se permite evaluar una solicitud distinta. Todavía debe consumir W, confirmar HOLD y cumplir B2. |
| B. El proceso se interrumpió antes de confirmar la persistencia de G. | Ocupado para ese turno, o información insuficiente | STOP sin abrir X. |
| C. G se confirmó, pero la liberación quedó incierta. | Ocupado o incierto | STOP, aunque el cierre de negocio sea conocido. |
| D. Se perdió la confirmación de W y no se puede establecer el resultado autoritativo completo. | UNKNOWN | STOP. Ningún proceso completa el cierre pendiente. |

**El cambio de diseño es deliberado.** Ambas fases externas de W son necesarias en esta propuesta. Añadir sólo una constancia al final deja utilizable el permiso anterior durante una apertura incierta. Emplear sólo una marca inicial deja indistinguibles los dos cierres. El coste de W se suma al de G y debe estar cubierto antes del primer intento. No se modifican los contratos.

## Qué queda por decidir

El punto pendiente se reduce a una propiedad concreta del almacenamiento de W. Una operación condicional debe consumir una única decisión vigente o publicar el cierre completo de forma durable, consultable y sin dejar liberaciones ambiguas pendientes fuera de esa decisión. Un fallo interno de W que deje visible una decisión anterior o una nueva aún dudosa debe impedir admisiones incluso tras reinicio. Ninguna lectura del mismo G sustituye esa propiedad.

En la [ruta por archivo de AndroidX examinada](FUENTE_ANDROIDX.md), el cambio de archivo precede a una liberación interna que puede informar un error. El valor escrito no prueba por sí mismo el éxito de esa liberación posterior. Se descarta usarlo como constancia suficiente. Este resultado procede de una revisión de fuente fijada por SHA, sin equivalencia acreditada con una versión instalada.

La [evaluación documental](ANDROID.md) identifica el alcance de las API y el criterio para aceptar o rechazar un backend. Sigue faltando evidencia del destino concreto, de la custodia efectiva y del coste bajo presión. No se autorizan implementación, pruebas, recuperación ni elección de plataforma.

M0 INCOMPLETE · B2/B3 abiertos · MED UNKNOWN · D14-OP UNKNOWN · R3/O0 BLOCKING/UNKNOWN · P0/P1 NOT-RUN · D16 pendiente · authorization NOT_EVALUATED · protected effects STOP · UNKNOWN-STOP.

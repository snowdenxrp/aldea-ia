# B2 · Cuándo puede MED entregar el turno al siguiente escritor

Nexo NCS M0 · 30 de diciembre de 2026 · [Checkpoint de partida](https://github.com/snowdenxrp/aldea-ia/commit/16062a7b5fd4175adbeb7c4985cb989d80cb3cdd) · [Pregunta P08/O7](../P08_O7_2026-12-30/EVIDENCIA.md#6-criterios-que-decidirían-la-viabilidad)

**Dictamen.** Para que una operación anterior no publique después de la siguiente, MED debe impedir el relevo mientras quede trabajo capaz de tocar el estado. Además debe impedir que una continuación antigua vuelva a adquirir esa capacidad. Se propone que sólo MED ejecute las operaciones de almacenamiento, de una en una, y que el cliente nunca reciba el escritor. Este criterio de relevo se sostiene en el modelo documentado. La exclusividad real en RC5 y Android sigue sin acreditarse. B2/O4 permanece abierto.

[Mapa de responsabilidades en RC5](RUTAS.md) · [Argumento y comprobación reproducible](MODELO.md) · [Tabla de transiciones](TRANSICIONES.tsv)

## 1. El problema que resuelve este corte

El [ensayo de cierre normal](https://github.com/snowdenxrp/aldea-ia/blob/fbd15cd38db1943f307de1d67df23030b29e1430/NEXO_NCS/LAB/B2_B3_ADMISSION_2026-12-29/finish.py#L127-L175) usa un coordinador vivo, libera un recurso y comprueba disponibilidad e identidad. Su [transacción final](https://github.com/snowdenxrp/aldea-ia/blob/fbd15cd38db1943f307de1d67df23030b29e1430/NEXO_NCS/LAB/B2_B3_ADMISSION_2026-12-29/finish.py#L87-L111) exige release confirmado, publicación y recibo atribuibles. Esa evidencia se conserva. Aquí se estudia qué debe terminar en un mediador con trabajo diferido para poder afirmar que la liberación se confirmó.

Un intervalo vacío entre dos escrituras de la misma operación es el ejemplo decisivo. Tras confirmar J y retirar la tarea de append, puede haber cero llamadas en curso y todavía quedar tres actualizaciones de C. El turno conserva el derecho a iniciarlas. Si el negocio ya terminó pero sigue pendiente retirar un bloqueo, tampoco se puede entregar la instancia. Por eso un contador de tareas a cero, por sí solo, no resuelve B2.

## 2. Diseño propuesto

Se mantienen [las responsabilidades de AUTHORITY-01](../AUTHORITY_01_2026-12-30/README.md). G es la coordinación durable. X comprende documentos, saldos y recibos. MED es el único decisor y ejecutor de almacenamiento. SUP supervisa manualmente su grupo. La propuesta no selecciona proceso, motor, tecnología de IPC ni ruta de instalación.

1. **Entrada y custodia.** Un cliente presenta valores limitados. No recibe identificadores utilizables como permisos, rutas seleccionables, descriptores, métodos de store, funciones de liberación ni callbacks con acceso a X. Los auxiliares de cálculo sólo devuelven datos. Ninguna versión antigua, otro proceso o tarea de mantenimiento puede conservar acceso directo al destino. Esta última condición es obligatoria y aún no se ha demostrado.
2. **Admisión exclusiva.** MED exige una instancia auténtica y G vigente, explícitamente AVAILABLE. Confirma HOLD durable antes de abrir X. Se mantiene un solo turno por raíz. Las solicitudes competidoras reciben rechazo sin tocar X ni heredar una reserva. No se encolan para activarlas automáticamente al liberar.
3. **Registro antes de la entrega.** Dentro del mismo orden que usa para cerrar, MED reserva una única posición de trabajo. Vincula instancia, generación irrepetible, operación, ordinal, fase, rol, objeto autorizado y versión base. El registro precede a cualquier entrega de capacidad. No existe un intervalo entre dar trabajo y empezar a contarlo. Si se agota el espacio de identidades, STOP.
4. **Emisión única.** Sólo MED puede pasar de registrado a emitido. Una solicitud de cancelación que se ordena antes de emitir inutiliza el registro. Si la emisión ya ocurrió, MED mantiene el turno y observa el desenlace. Ningún actor puede sustituir al titular mientras la operación todavía pueda publicar. Si el entorno puede desplazarlo de todos modos, este protocolo es insuficiente.
5. **Fin, acuse y retirada.** MED distingue el fin efectivo de la llamada, la recepción e interpretación del resultado y la retirada de su capacidad. La confirmación nativa se asocia al registro exacto. Antes de retirar deben haberse extinguido todas las continuaciones capaces de iniciar trabajo, incluso cierre de handles, gestión de temporales, finally y liberación. Un mensaje tardío de otro ordinal no modifica la posición actual. La retirada se consume una vez. No decrementar un contador basándose sólo en la llegada de un mensaje.
6. **Cierre de X.** Tras el último uso permitido, MED cierra la entrada de comandos de negocio. Sólo quedan los pasos terminales de sellado y liberación previamente delimitados, con la misma disciplina de registro. El sellado impide más cambios de negocio del turno. La liberación sólo termina accesos propios, sin reabrir el negocio. Ambos deben concluir. Se comprueban resultado, recibos, obligación pendiente, identidad, residuos y liberación por separado. Si queda trabajo sin identificar, la evidencia no basta para cerrar.
7. **Cierre de G.** Una vez retirado X, el único acto pendiente es la decisión final del coordinador. G debe validar indivisiblemente el turno, su cierre de X, el resultado terminal permitido y la prueba de liberación. La propia confirmación se serializa con cualquier siguiente admisión. No puede quedar un segundo escritor de G, una actualización aplazada del turno anterior ni una liberación suya pendiente tras hacer utilizable AVAILABLE. El cliente sólo recibe datos del resultado.
8. **Siguiente operación.** Otra solicitud, expresa, válida y distinta todavía debe obtener su propio HOLD. Una respuesta perdida no habilita reenvío. Si la identidad de negocio es dudosa, cambiar el identificador de transporte no la vuelve una misión nueva.

El cierre de una orden individual consume su permiso de ejecución. La autorización para ordenar el paso siguiente sólo reside en el estado interno de MED. Una tarea que terminó no puede encadenar por sí misma otra escritura. Ésta es la diferencia entre una pausa con cero tareas en curso y el fin del turno.

### El último bloqueo

El coordinador vivo pertenece a MED y debe abarcar la decisión de G. La operación anterior pierde su última facultad sobre X antes de esa decisión. Si el diseño concreto requiere que después de publicar AVAILABLE el cliente borre un lock, cierre un escritor o emita otra mutación que pueda afectar al sucesor, el diseño se rechaza. Si la capa de coordinación aún debe liberar una exclusión interna, tiene que impedir toda nueva admisión hasta que sea seguro y acreditar el comportamiento ante fallo. El modelo no presupone que una fila AVAILABLE aislada resuelva ese intervalo.

No se crea un segundo procedimiento de recuperación. G no debe poder admitir en otra instancia mientras sólo un indicador volátil conoce una duda de liberación. Si el cierre final queda incierto y un proceso nuevo no puede distinguir esa situación de un cierre válido, la composición sigue en UNKNOWN/STOP. Ni la ausencia de proceso ni la liberación automática de recursos del sistema permite reclasificar un incidente.

## 3. Cancelación y cortes

| Momento | Qué puede haber ocurrido | Regla |
|---|---|---|
| Antes de obtener HOLD | Ningún acceso a X del solicitante | Rechazar sin liberar recursos de otros. La tabla comienza después de HOLD confirmado. |
| Registrado antes de emitir | No se entregó trabajo al almacenamiento | Cerrar la entrada e invalidar el registro. Mantener indisponibilidad ante la cancelación del turno. |
| Después de emitir | Puede terminar una escritura aunque el cliente haya desistido | Mantener titularidad, registrar hechos conocidos, impedir nuevas órdenes y relevo. No volver a emitir la misma orden. |
| Tras fin nativo, antes de acuse o retirada | La escritura puede estar confirmada y aún faltar retirada | Conservar el hecho confirmado. Una respuesta al cliente o un callback aislado no prueba extinción. |
| Tras guardar J y antes del linaje | J puede haber consumido su última plaza | Retener la obligación restante de C. En el [ejemplo archivado](../P08_O7_2026-12-30/FASES.tsv) eran tres revisiones y 2675 bytes. No reconstruir linaje por inferencia. |
| Durante liberación o sellado | Queda capacidad terminal que podría afectar al siguiente titular | No entregar el turno. Conservar residuos y resultado de negocio. No repetir limpieza por nombre. |
| Durante la confirmación final | Ya terminó X. La decisión sobre G puede estar en curso | El desistimiento del cliente no cancela físicamente el acto ya emitido ni autoriza otro. Con desenlace no acreditado, STOP. |
| Tras cierre confirmado y antes de entregar la respuesta | El estado durable puede ser conocido aunque el cliente no lo sepa | Separar pérdida de respuesta de incertidumbre del cierre. Sólo una petición distinta con evidencia vigente puede iniciar su propio turno. |

Si el titular cae durante el trabajo, el nuevo proceso sólo puede consultar la coordinación permitida. Un HOLD anterior, sustitución, historial dudoso, liberación incierta o evidencia insuficiente impone STOP. El diagnóstico D2 no abre C/J. O6 sigue reservado al propietario por incidente.

## 4. Resultado y límite

Se construyó una tabla finita para un turno de append nativo de un paso y el primer relevo. Los 77 estados resultaron alcanzables. Las 459 transiciones definidas incluyen 263 que no alteran el estado. Se comprobó que ninguna trayectoria de cancelación anterior al envío del cierre final alcanzaba al sucesor y que la trayectoria normal sí llegaba a su admisión. Hay 73 posiciones anteriores a ese envío, incluidas las rutas ya en cancelación. Son propiedades de la tabla, no ejecuciones de Android.

La condición de un único publicador y la veracidad de los hechos nativos son **premisas**. La tabla no demuestra que MED exista como autoridad independiente, que el destino haga indivisible la decisión de publicar, que no haya otro escritor ni que se impida sustituir el objeto de cleanup. Tampoco demuestra disponibilidad, terminación, durabilidad física o ausencia de rollback. Se mantiene el [dictamen previo sobre los límites de la composición](https://github.com/snowdenxrp/aldea-ia/blob/366b945d62f700f76fcd07cf088452594d25d75c/NEXO_NCS/BUILD/NCS_M0_B2_B3_COMPOSITION_SUFFICIENCY_NO_GO_2026-11-29.md#L31-L57).

**Siguiente dependencia material.** Antes de implementar, identificar una frontera de ejecución concreta que pueda acreditar quién posee el último escritor, qué señal demuestra que terminó y cómo se excluye otra instancia de MED durante el cierre. La [ruta de J](RUTAS.md) es el primer caso a exigir, desde entrada aceptada hasta liberación de los tres componentes de su lock. Si no existe evidencia independiente suficiente, mantener UNKNOWN. No repetir el ensayo de reservas ni el de liberación histórica.

Sin cambios de producto, contratos, gates, workflows o STATUS. Sin ejecución de producto, CI solicitada, dispositivo, efectos protegidos ni gastos. M0 INCOMPLETE · B2/O4 abierto · B3/P07-C UNKNOWN · P08/O7 sin promoción · O0/R3 BLOCKING/UNKNOWN · D14-OP integrado UNKNOWN · D16 pendiente · authorization NOT_EVALUATED · protected effects STOP.

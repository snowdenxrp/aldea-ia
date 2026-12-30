# Último acto del turno y prueba de seguridad

## 1. Dominio y precedencias

El [protocolo anterior](../B3_CONFIRMACION_2026-12-30/PROTOCOLO.md) exige que G se confirme y se libere mientras W sigue negando admisión. X contiene datos, obligaciones y recibos de negocio. G registra la coordinación del turno. W conserva la decisión exterior. MED es el único rol autorizado propuesto para operar. Se mantiene la separación de X y la regla de [B2-MED](../B2_MED_2026-12-30/MODELO.md) sobre fin efectivo, acuse y retiro.

La [ventana R1, líneas 30–44](../../BUILD/NCS_M0_TERMUX_R1_OWNER_ACCEPTANCE_AND_E2_E3_EVIDENCE_2026-11-02.md#L30-L44) exige detenerse ante reinicio, cambio relevante o pérdida de control. [TH-01 B, líneas 838–846](../../BUILD/NCS_M0_CLAUDE_ADVERSARIAL_CLOSURE_AUDIT_2026-12-28.md#L838-L846) exige además independencia efectiva respecto de Termux. La aplicación de la parada de R1 a todo reemplazo de MED es una decisión conservadora de esta propuesta. No se ratifica el host ni un nuevo canal. El cliente y SUP no pueden escribir o restaurar la decisión.

## 2. Dos condiciones con distinta duración

**Condición durable.** Se parte de una raíz y una instancia ya aprobadas. Antes del primer turno debe estar confirmada una reserva persistente y exclusiva de esa instancia para una ventana e. Todo lector ordinario ajeno a la continuidad original encuentra una instancia ocupada por esa ventana, incluso entre turnos. Esta reserva no se borra, vence, libera ni transfiere al cerrar un turno. Las fases de W son internas a la reserva. La decisión completa incluye la restricción de ventana en cada versión. Un lector antiguo que interprete un campo aislado como disponibilidad general invalida la propuesta. Si la reserva se pierde, se sustituye, resulta dudosa o no puede verificarse, conservar STOP. No existe alta implícita.

**Condición viva.** Sólo el MED original dispone de la continuidad de ejecución de e. Un control privado L comienza cerrado en todo arranque. No hay transición ordinaria de arranque a habilitado. Se presupone una apertura inicial legítima, única y acreditada externamente antes de este horizonte. El control no es exportable, restaurable desde el disco ni derivable de un identificador. Es una restricción adicional sobre decisiones durables. Ningún valor de L acredita por sí solo titularidad, persistencia o autorización.

La reserva debe seguir siendo observable independientemente del proceso. Esta premisa es más fuerte que conservar un indicador STOP en memoria. Si la plataforma sólo aporta memoria privada, no se cumplen O1/O2/O5. El diseño no demuestra la existencia de la reserva inicial ni resuelve la disponibilidad entre ventanas.

## 3. Estados del control vivo

En una sola referencia atómica de MED residen estados inmutables con identidad de objeto nueva en cada transición. Cada uno vincula ventana, versión de decisión y turno. El estado ocupado añade intento y titular. No se reciclan objetos, contadores o generaciones. CAS designa una comparación y sustitución atómicas de la referencia exacta. El trabajo con efectos está fuera de la operación atómica.

| Origen | Hecho requerido | Destino |
|---|---|---|
| Cerrado al arrancar | Lectura, petición, reinicio, timeout o archivo disponible | Sigue cerrado |
| Listo(i) | Una solicitud fresca autorizada gana la comparación contra ese objeto exacto | Tomado(j), con j sucesor de i |
| Tomado(j) | Cierre de X, retirada, confirmación durable de G y liberación de G acreditados | Finalizando(j) |
| Finalizando(j) | Cambio terminal de W confirmado, liberaciones acreditadas y ningún trabajo relevante pendiente | Listo(j) mediante una sola CAS |
| Estado operativo | Duda, invalidación o pérdida de control | Detenido, sin salida ordinaria |

Un cliente que llega durante la ocupación se rechaza. Si dos solicitudes tenían el mismo Listo(i), la perdedora no recarga el valor para volver a intentarlo. La autoridad sólo conserva una referencia de estado actual. Un token del cliente, una respuesta o un contador coincidente carecen de poder de sustitución.

## 4. Secuencia completa

1. **Retirar la habilitación antes de cualquier I/O falible del turno.** Tras la validación superficial permitida, consumir Listo(i) mediante CAS. La toma local permite examinar el control dentro del alcance autorizado. No concede acceso de negocio. Verificar reserva, identidad, vigencia, dotación de todo el ciclo y AVAILABLE previo de W. No devolver Listo por una ruta de error. Un rechazo tardío puede detener la ventana.
2. **Apertura durable.** Consumir condicionalmente en W la decisión anterior exacta. Confirmar OCUPADO(j) antes de tomar G. Validar el AVAILABLE correspondiente en G bajo exclusión. Confirmar HOLD(j) antes de abrir X. Una discrepancia o un acuse ambiguo detiene. Las publicaciones de X conservan titularidad y autorización vigentes en el destino.
3. **Cierre interior.** Acreditar por separado resultado de negocio, conciliación, fin de trabajo y retiro de capacidades de X. Confirmar el cierre normal de G y su liberación. Mantener bloqueado todo competidor. Sólo el titular vigente puede pasar a Finalizando(j).
4. **Última operación persistente.** Publicar condicionalmente el AVAILABLE interno de W para e y j. El registro conserva la prohibición de relevo a otro MED. Exigir éxito atribuible del cambio exacto, retorno satisfactorio de la coordinación y evidencia de todas las liberaciones. Si se exige cualquier escritura auxiliar, observación activa, sincronización, cierre de descriptor, retiro de tarea o recibo obligatorio, completarlo dentro de Finalizando. Si no cabe demostrar su fin, detenerse.
5. **Último acto de seguridad.** Con el estado sucesor ya construido y sin recursos del turno por soltar, comparar la referencia exacta Finalizando(j) y cambiarla por Listo(j). La misma transición retira el derecho a finalizar y habilita una sola toma futura. Sin reintento en caso de discrepancia. No colocar este paso dentro de un bloque cuyo finally, destructor, devolución de conexión o salida de una transacción tenga obligaciones pendientes.
6. **Después.** Sólo se admite trabajo incapaz de alterar el resultado, la autoridad, el registro o la admisión, como entregar una respuesta ya determinada. Si la entrega tiene efectos de seguridad, debe haberse resuelto antes o el diseño no aplica. Perder una respuesta no autoriza repetir la misión.

La escritura terminal de W es evidencia necesaria para la fase interna. Su visibilidad anterior a la liberación no habilita a nadie. No se añade una escritura para registrar el éxito de la CAS. De exigirse que un futuro MED reconstruya ese éxito, esta variante sería insuficiente.

## 5. Prueba condicional

**Invariante.** Listo(i) sólo puede existir en el MED continuo de e, con un cierre interno durable y vigente para i, sin liberaciones relevantes pendientes del turno i ni capacidad saliente de modificar el dominio. La base exige origen ya acreditado. La autoridad efectiva debe serializar también las invalidaciones pertinentes.

**Paso de toma.** Sólo una comparación contra la misma referencia tiene éxito. Ésta retira Listo antes de que la operación nueva pueda tocar W. El estado ocupado no es elegible, incluso si la toma durable aún no comenzó. Una continuación tardía conserva una referencia antigua que nunca reaparece.

**Paso de cierre.** Sea r la última liberación relevante, a el acuse de terminación y retiro completo, p la comparación final satisfactoria y t la toma siguiente. El protocolo exige r antes de a, a antes de p y p antes de t. Si r falla o su resultado queda incierto, falta a y no existe transición válida a p. Si r se exige después de p, el diseño concreto incumple el orden y se descarta. Así se evita inferir el resultado de r a partir de bytes escritos antes de r.

**Duda concurrente.** La invalidación del estado exacto y p se ordenan en la misma referencia. Si gana la duda, la comparación antigua falla. Si gana p, una invalidación de ventana debe detener también el estado posterior, aunque ya esté tomado. No se acepta ignorarla por llevar una versión antigua. Un nuevo intento ya emitido conserva sus obligaciones. Se exige que toda duda relevante preexistente sea conocida o excluida antes de p y que la pérdida de autorización impida las siguientes publicaciones en sus destinos. Un fallo oculto descubierto tarde suspende la acreditación afectada. La atomicidad local no resuelve por sí sola W4.

**Interrupción.** Si se pierde el hilo antes de p, no existe una habilitación consumible. Si p ya tuvo efecto, los requisitos de seguridad ya se cumplieron. Nunca repetir la comparación por pérdida de respuesta. Si muere MED, desaparece la condición viva en ambos casos. La reserva durable sigue negando el relevo. El proceso siguiente no distingue los dos historiales, pero ambos exigen la misma decisión de parada. No se necesita un último callback de apagado para bloquear.

**Progreso acotado.** Con origen acreditado, capacidad suficiente y sin incidentes, el turno j puede recorrer Tomado, Finalizando y Listo. Otro cliente autorizado puede consumir ese Listo para j+1 bajo el mismo MED. Al terminar la ventana se detiene toda admisión ordinaria. No se promete terminación, nueva ventana ni restablecimiento tras crash.

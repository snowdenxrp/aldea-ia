# Dónde termina la llamada de AndroidX

[Fuente AndroidX fijada en bc67a4cd2cf47d329d931d0d15aebfe84bd0fa88](https://github.com/androidx/androidx/commit/bc67a4cd2cf47d329d931d0d15aebfe84bd0fa88) · 30 de diciembre de 2026 · Lectura estática

El [cotejo anterior](../B3_CONFIRMACION_2026-12-30/FUENTE_ANDROIDX.md) cubrió la escritura, el movimiento del archivo y la liberación interna. Se conserva su límite de versión. No se atribuye esta revisión a DataStore 1.2.1 ni a una instalación en el POCO. La pregunta nueva es si el mediador puede esperar un hecho posterior a la liberación antes de habilitar el relevo.

## 1. Hecho posterior al movimiento del archivo

Ruta de actualización ya inicializada por archivo, con transformación real del valor y sin reparación ni migración.

| Paso de la llamada | Fuente | Qué puede concluirse |
|---|---|---|
| Petición | [DataStoreImpl L188–216](https://github.com/androidx/androidx/blob/bc67a4cd2cf47d329d931d0d15aebfe84bd0fa88/datastore/datastore-core/src/commonMain/kotlin/androidx/datastore/core/DataStoreImpl.kt#L188-L216) | La llamada construye un acuse propio, entrega un mensaje al actor y espera ese acuse. |
| Trabajo | [DataStoreImpl L274–327](https://github.com/androidx/androidx/blob/bc67a4cd2cf47d329d931d0d15aebfe84bd0fa88/datastore/datastore-core/src/commonMain/kotlin/androidx/datastore/core/DataStoreImpl.kt#L274-L327) y [L424–456](https://github.com/androidx/androidx/blob/bc67a4cd2cf47d329d931d0d15aebfe84bd0fa88/datastore/datastore-core/src/commonMain/kotlin/androidx/datastore/core/DataStoreImpl.kt#L424-L456) | El resultado que completa el acuse incluye el retorno de la transformación ejecutada bajo el coordinador. Si el valor no cambia, puede omitirse la escritura. |
| Liberación | [MultiProcessCoordinator L42–55](https://github.com/androidx/androidx/blob/bc67a4cd2cf47d329d931d0d15aebfe84bd0fa88/datastore/datastore-core/src/androidMain/kotlin/androidx/datastore/core/MultiProcessCoordinator.android.kt#L42-L55) | El bloque sale por finally, con llamada a release y salida del ámbito del stream antes del retorno normal del coordinador. [Android FileLock.release](https://developer.android.com/reference/java/nio/channels/FileLock#release()) contempla errores de E/S. |
| Resultado | [Kotlin completeWith](https://kotlinlang.org/api/kotlinx.coroutines/kotlinx-coroutines-core/kotlinx.coroutines/complete-with.html) y [Deferred.await](https://kotlinlang.org/api/kotlinx.coroutines/kotlinx-coroutines-core/kotlinx.coroutines/-deferred/await.html) | Se distingue resultado normal de excepción. Una espera cancelada puede perder incluso un resultado que ya estaba listo. No acredita aborto ni autoriza reenvío. |

**Inferencia acotada.** En esa ruta, el retorno normal de la llamada atribuible está causalmente después de la salida del coordinador. Si la liberación propaga una excepción, esa ruta no da un retorno normal. La escritura visible por sí sola carece de esa propiedad. Sólo considerar el resultado de la petición propia, con identidad verificable y cambio de la versión exacta. Una coincidencia del valor o una transformación sin cambio no certifican una toma. No se infiere que el recurso siguiera siendo válido, que el entorno entero esté en reposo o que se haya demostrado durabilidad física universal.

## 2. Qué todavía puede quedar vivo

El archivo adicional es [SimpleActor.kt L99–117](https://github.com/androidx/androidx/blob/bc67a4cd2cf47d329d931d0d15aebfe84bd0fa88/datastore/datastore-core/src/commonMain/kotlin/androidx/datastore/core/SimpleActor.kt#L99-L117), blob Git `372b26bd9229996986c863ae3733ea610f013d7e`. El actor procesa el mensaje y después descuenta una unidad del contador para decidir si sigue. El acuse se completa dentro del tratamiento del mensaje. Por tanto, el acuse no acredita por sí solo que el actor haya salido del bucle. [DataStoreImpl L230–252](https://github.com/androidx/androidx/blob/bc67a4cd2cf47d329d931d0d15aebfe84bd0fa88/datastore/datastore-core/src/commonMain/kotlin/androidx/datastore/core/DataStoreImpl.kt#L230-L252) asocia además el cierre de la conexión al fin del ámbito del actor y trata mensajes no entregados.

Conviene separar tres hechos.

- La liberación relativa a esa llamada puede haber retornado normalmente.
- El actor puede conservar infraestructura de la ventana. Que su contador cambie no demuestra que haga otra publicación. Es preciso determinar qué capacidad conserva.
- Otro mensaje, tarea, migración o cierre capaz de afectar al turno anterior impediría habilitar el siguiente. Se exige una sola orden pendiente, ninguna cola de operaciones de negocio, ninguna fuente alternativa de escritura y prueba de retiro para todo trabajo delegado.

No se autoriza clasificar un recurso como «de ventana» sólo por durar más que la llamada. Debe tener titular, alcance y coste identificados, no poder actuar por orden del turno retirado y no condicionar la validez de su cierre. Si la conexión debe liberarse para que el turno sea válido, su liberación va antes de Listo. Si la biblioteca no permite acreditar ese orden, descartar ese uso. Un fallo al terminar la ventana mantiene STOP y no autoriza otra.

## 3. Último cambio de estado del propio MED

La referencia oficial de [AtomicReference.compareAndSet](https://developer.android.com/reference/java/util/concurrent/atomic/AtomicReference) especifica una actualización atómica condicionada a la identidad de la referencia esperada. En la interfaz de esta operación el llamador no adquiere un FileLock que deba liberar después. Se propone usar una referencia privada y objetos nuevos e inmutables en un único MED, con el candidato sucesor ya preparado. Nunca ejecutar E/S en una función de actualización que pueda repetirse.

Esta semántica cubre competencia local sobre la misma referencia. No constituye almacenamiento durable, exclusión entre procesos, prueba de identidad, garantía de ejecución sin pausas ni acreditación del código de máquina de un dispositivo. La [documentación del ciclo de vida de procesos Android](https://developer.android.com/guide/components/activities/process-lifecycle) tampoco garantiza una llamada final a onDestroy cuando el sistema mata un proceso. Por ello la denegación a otro MED debe ser anterior al primer turno y sobrevivir por sí misma.

Las referencias públicas son documentación viva consultada para esta revisión. El código de AndroidX se cita por commit independiente. No se verificó una implementación concreta de la máquina virtual del equipo. No se ejecutó Android, Nexo, una prueba de concurrencia ni una medición.

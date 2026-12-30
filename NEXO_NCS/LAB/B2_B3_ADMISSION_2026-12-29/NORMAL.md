# B2 y B3 · Dos operaciones consecutivas y cierre normal

29 de diciembre de 2026 · [Base exacta del laboratorio](https://github.com/snowdenxrp/aldea-ia/commit/276e35852afb2de2227b54ad0023076a7e11c942) · OBSERVED_REVIEW_REQUIRED · Producto NOT_TESTED

**En los dos controles normales, la operación u avanzó de la revisión 3 a la 4 y v de la 4 a la 5. Quedó un recibo por operación.** Si el primer proceso murió con el cierre sin confirmar, v se detuvo. Si murió después de confirmar el cierre y antes de responder, v pudo avanzar y repetir u siguió prohibido. Este resultado exige identificadores distintos y una historia local íntegra durante el ensayo.

El [control anterior](JOINT.md) se detenía en la revisión 4 incluso al recibir una respuesta normal. Se contrastó su registro con la nueva expectativa de dos recibos, sin repetir esa campaña. El ensayo nuevo conserva [la transacción de publicación](publication.py) y añade una maqueta distinta de finalización. No se altera el resultado histórico.

## Resultados por punto de interrupción

Cada fila comprende A seguido por B y B seguido por A. La operación inicial siempre es u. La columna de estado procede del registro de admisión que leyó el segundo cliente al entrar. La última columna indica los datos persistidos tras las solicitudes posteriores.

| Primer escritor | Liberación y admisión vistas por v | Respuesta de v | Revisión y recibos por caso |
|---|---|---|---|
| [Normal](finish.json#L1-L2) | CONFIRMED, AVAILABLE | FINISHED | 5, dos |
| [Corte con el recurso en uso](finish.json#L3-L4) | PENDING, OWNED | STOP_OWNED | 4, uno |
| [Corte tras liberar sin registrar](finish.json#L5-L6) | PENDING, OWNED | STOP_OWNED | 4, uno |
| [Corte tras registrar la liberación](finish.json#L7-L8) | CONFIRMED, OWNED | STOP_OWNED | 4, uno |
| [Corte con el cambio a AVAILABLE aún sin confirmar](finish.json#L9-L10) | CONFIRMED, OWNED | STOP_OWNED | 4, uno |
| [Corte tras confirmar, con la exclusión aún retenida](finish.json#L11-L12) | CONFIRMED, AVAILABLE | FINISHED | 5, dos |
| [Corte tras soltar la exclusión y antes de responder](finish.json#L13-L14) | CONFIRMED, AVAILABLE | FINISHED | 5, dos |
| [Se suprime la constancia de liberación](finish.json#L15-L16) | UNKNOWN, BLOCKED | STOP_BLOCKED | 4, uno |
| [Se presenta otro titular al cerrar](finish.json#L17-L18) | CONFIRMED, OWNED | STOP_OWNED | 4, uno |
| [Se presenta contenido distinto al cerrar](finish.json#L19-L20) | CONFIRMED, OWNED | STOP_OWNED | 4, uno |

- En 6 de 20 escenarios completaron ambas operaciones. En los otros 14 se conservó únicamente la primera. Las 12 terminaciones del escritor dieron salida −9 y cero bytes de respuesta.
- Durante las barreras, 10 solicitudes recibieron STOP_BUSY. Esto incluye los dos cortes con AVAILABLE ya confirmado y la exclusión todavía retenida. En los dos cortes con la exclusión libre, una repetición de u se detuvo antes de terminar al escritor.
- Después de v, las 46 solicitudes de repetición se detuvieron. Hubo 18 STOP_REPLAY, 24 STOP_OWNED y 4 STOP_BLOCKED. Las dos lecturas completas por escenario coincidieron antes y después de esos intentos. Al sumar las 12 solicitudes durante las barreras, 14 segundas operaciones rechazadas y 46 repeticiones posteriores, en 72 rechazos se observó `store=false`. El indicador registra accesos SQL a slot o receipts mediante set_authorizer, no bloques físicos de SQLite. Las inyecciones de prueba sobre el primer escritor sí ocurren después de publicar u.

## Qué se implementó en la maqueta

[Protocolo experimental](finish.py) · [Coordinador](run_finish.py) · [Salida original](finish.json) · [Verificador sin SQLite](verify_finish.py)

1. El padre crea una base temporal por caso con origen explícito y conserva descriptores de dos archivos distintos. Cada cliente usa aperturas propias. El archivo guard serializa solicitudes cooperativas. El archivo resource representa un recurso de la operación. La identidad inicial de cada objeto se proporciona al proceso por separado. Es una hipótesis del laboratorio.
2. Quien obtiene guard consulta el historial de turnos. Una solicitud nueva exige origen explícito, generaciones consecutivas, turnos anteriores completos y un identificador sin usar. El cliente confirma su turno OWNED antes del acceso SQL de negocio. La publicación de revisión, contenido y recibo comparte una transacción.
3. El escritor libera resource por descriptor, comprueba la identidad y prueba una adquisición independiente del mismo recurso mientras conserva guard. Registra por separado el resultado de liberación. El caso lost_ack suprime deliberadamente la confirmación. El ensayo no provoca un fallo real de LOCK_UN.
4. La [transacción final](finish.py#L87-L111) verifica el turno vigente, titular, operación, publicación y correspondencia con un recibo único de esa operación. La transición de las dos filas a AVAILABLE se confirma en conjunto o se revierte. Sólo el escritor de este ensayo llama a esa función como parte de la operación en curso. No hay rutina para completar el turno de otro proceso, salir de BLOCKED ni limpiar un objeto por nombre.
5. Cada corte se coordina por tubería sin esperas temporizadas para ordenar eventos. El padre observa la exclusión sobre resource, lanza un cliente independiente y termina exclusivamente al escritor detenido en la barrera. Tras esperar su salida, el primero en volver a abrir la base es el cliente de v. Ningún auditor prepara la base entre el fin del escritor y ese cliente. Se comprueban las tablas y la integridad en lectores nuevos.

## Controles adicionales

[Pruebas directas](check_finish.py) · [Registro de controles](finish_checks.json)

- Se evaluaron 1 080 combinaciones de una fila histórica y una solicitud sobre un origen fijo. Sólo cuatro permitieron una operación distinta. Las demás dieron 640 STOP_UNKNOWN, 216 STOP_OWNED, 216 STOP_BLOCKED y 4 STOP_REPLAY. Se probó el predicado en memoria, sin lanzar clientes.
- Con dos titulares, 2 controles completos finalizaron y 30 variaciones se rechazaron conservando exactamente las filas de las tres tablas. Incluyen liberación pendiente, desconocida o nula, bloqueo, turno posterior y discrepancias de recibo. Son pruebas directas de la transacción en memoria, independientes de las interrupciones.
- El verificador del registro multiproceso detectó 17 alteraciones deliberadas en copias en memoria. Comparte autoría con el ensayo. Falta revisión externa.

## Revisión y límites

Se aplica la [secuencia hipotética de cierre normal](../../BUILD/NCS_M0_COMPOSED_ADMISSION_CRASH_CUT_ANALYSIS_2026-11-28.md#L21-L64), con las restricciones de [P05-C](../../BUILD/NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md#L151-L170) y [O6](../../DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md#L28-L54). Ningún caso convierte un incidente en permiso. La decisión manual del propietario y el expediente siguen siendo obligatorios para reclasificar un incidente.

Este ensayo abarca dos operaciones conocidas y procesos cooperativos con ficheros de coordinación estables. Las identidades de actores son etiquetas sintéticas. El vínculo con el escritor vivo depende del flujo del programa y de guard. La función SQL por sí sola no autentica al proceso. No hay prueba de frescura si retroceden todas las filas a la vez, pérdida de un sufijo válido, sustitución de rutas, manipulación por otros escritores ni consistencia entre sistemas de almacenamiento. Los cortes rodean commit, sin interrupción interna de la llamada ni pérdida de energía. No se ensayaron Android, Termux, RC5, Chronicle, effectJournal, DOT-T01 ni efectos externos. Ningún resultado selecciona tecnología o cierra un gate.

**Próximo paso recomendado.** Revisar de forma independiente qué evidencia de identidad y vigencia se conserva fuera de la base si una copia antigua sigue pareciendo válida. Antes de integrar, exigir que la revisión distinga una operación nueva de la repetición de una tarea anterior con otro identificador. Mantener STOP donde no se pueda demostrar esa distinción.

## Reproducibilidad

Linux x86_64, ext4, Python 3.12.16 y SQLite 3.55.0. En disco se usó journal DELETE y synchronous FULL para las conexiones de ensayo, con HOME y TMPDIR aislados. Los dos programas de prueba dieron salida 0 y stderr vacío. Se retiraron los directorios temporales de la maqueta. Para verificar la salida sin ejecutar la campaña, desde esta carpeta usar `python3 -I -B verify_finish.py finish.json`. Los comandos de origen fueron `python3 -I -B run_finish.py` y `python3 -I -B check_finish.py`. Conservar cualquier reproducción por separado. Los PID pueden variar.

| Registro | SHA-256 |
|---|---|
| finish.json | `a7f14a16b747115bc07cd88f30382671a60759316761a978a7f68d126efcc3a1` |
| finish_checks.json | `851de45225e250e42dd082e1115b8e0d48f80b864f6a20ca31d58180e7668018` |

M0 INCOMPLETE · authorization NOT_EVALUATED · protected effects STOP · UNKNOWN-STOP.

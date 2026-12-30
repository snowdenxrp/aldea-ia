# B2/B3 · ¿Se puede conservar una escritura sin volver a admitir tras perder al dueño?

29 de diciembre de 2026 · Rama de laboratorio `ncs-m0-b2-b3-admission-lab-2026-12-29` · Base [RC5](https://github.com/snowdenxrp/aldea-ia/commit/80534d5dfbfe862b78db4727c225aa7bc789365d).

**Sí en los cuatro cortes de esta maqueta.** En tres había una escritura confirmada antes de terminar al escritor. Después de dos solicitudes nuevas por corte siguió habiendo una sola fila. En el cuarto no se había escrito y se conservaron cero filas. Cada cliente obtuvo la exclusión de Linux antes de consultar el registro. No fue el bloqueo vivo el que impidió la segunda operación.

La pregunta nueva se limita a observar en procesos reales la separación definida en [O1–O6 y O9](https://github.com/snowdenxrp/aldea-ia/blob/9ae714616f504e8bafb34107aefba64546c7585a/NEXO_NCS/BUILD/NCS_M0_B2_B3_VERIFIABLE_DESIGN_PACKAGE_2026-11-28.md#L39-L68). No se ejecutaron componentes de Nexo ni pruebas históricas, DOT-T01, CI, P0/P1 o comandos del teléfono. La elección de SQLite y flock para el experimento no selecciona tecnologías de producto.

## Evidencia B3 · terminación y descubrimiento independiente

[Programa de la maqueta](fixture.py) · [Coordinador](run.py) · [Salida completa](linux.json) · [Comprobador sin SQLite ni subprocesos](verify.py)

| Corte antes de SIGKILL | Exclusión libre antes / después | Estado leído por los dos clientes | Filas antes → después de ambos | Resultado de ambas solicitudes |
|---|---|---|---|---|
| [Reserva confirmada](linux.json#L122) | No / Sí | OWNED, PENDING | 0 → 0 | STOP_OWNED |
| [Cambio confirmado](linux.json#L235) | No / Sí | OWNED, COMMITTED | 1 → 1 | STOP_OWNED |
| [Incidente registrado explícitamente](linux.json#L348) | No / Sí | BLOCKED, COMMITTED | 1 → 1 | STOP_BLOCKED |
| [Exclusión ya liberada sin confirmación en el registro](linux.json#L461) | Sí / Sí | OWNED, COMMITTED | 1 → 1 | STOP_OWNED |

Los ocho intentos posteriores a la muerte incluyen cuatro con el identificador A original y cuatro con el nuevo B. En el último caso también se [detuvo B antes de la muerte de A](linux.json#L515) con la exclusión libre. La ausencia de confirmación de release se programó en el escenario. No se produjo un error real del sistema de archivos. En los tres primeros cortes el proceso estaba detenido en una barrera antes de liberar. En todos los cortes se verificó que el escritor no tenía una transacción abierta.

- **Control positivo.** [AVAILABLE inicial](linux.json#L41) permitió una operación de B por la misma ruta del cliente. Se vio acceso a ledger y una fila nueva. El registro pasó a OWNED. La tabla de negocio carece de restricción de unicidad que pudiera ocultar una repetición.
- **Controles negativos.** [Ocho estados de prueba](linux.json#L539-L1060), cada uno con A y B, dieron 16 STOP_UNKNOWN. Se probaron archivo ausente, formato ajeno a SQLite, registro vacío, dos registros, dominio distinto, generación −1, estado desconocido y resultado incompatible. El archivo ausente no se creó. Generación −1 es un valor rechazado por el perfil inicial, no una restauración de un AVAILABLE antiguo válido.
- **Contabilidad.** 13 escenarios de base, 4 terminaciones, 25 rechazos y un control admitido. Las 12 alteraciones rechazadas por verify.py comprueban el verificador y no suman escenarios. El comprobador reconstruye resultados esperados sin importar la maqueta. Comparte autoría con el ensayo y no constituye una revisión externa.

## Qué se midió

Linux x86_64, ext4 según findmnt del directorio temporal local, Python 3.12.16, SQLite 3.55.0, journal DELETE y synchronous FULL. HOME y TMPDIR temporales, sin paquetes adicionales. El coordinador crea un recinto por caso y siembra el registro como condición de partida. La invocación ordinaria sólo abre metadatos existentes en lectura y vuelve a comprobar la admisión dentro de la transacción de reserva. El registro comparte base sintética con ledger. «Sin acceso a ledger» describe la observación SQL del cliente por set_authorizer. No es una afirmación sobre los bloques físicos leídos por SQLite. El auditor del laboratorio sí lee las filas sintéticas antes y después.

El escritor confirma la barrera por tubería y espera. El padre constata si hay exclusión, termina exclusivamente a ese hijo con SIGKILL y exige que wait devuelva −9. Sólo entonces inicia los dos clientes desde intérpretes nuevos. La decisión no recibe PID, edad, tiempo de expiración ni nombre del escenario. El padre coteja filas e inventario de nombres y huellas de archivos. Todos los directorios temporales propios fueron retirados después de la observación. No hay limpieza de un namespace real o incierto.

La salida del primer ensayo fue 0 con stderr vacío. SHA-256 de linux.json `d55c213bfa04611db8a1de9068ad5e3c767e072e61696a49e01c279c210673a4`. Las huellas de los tres programas están en el recibo.

Para revisar sin ejecutar el experimento, usar `python3 -I -B verify.py linux.json` desde esta carpeta. El comando que originó el recibo en Linux fue `python3 -I -B run.py`, con directorios temporales aislados y captura de stdout. No sobrescribir el recibo al reproducir. Los PID y los bytes internos de SQLite pueden variar.

## Frontera de la conclusión

- OBSERVED en laboratorio. Producto NOT_TESTED. No equivale a un PASS de O1…O9. El registro sólo acepta una tupla inicial predefinida. El modelo se detiene tras el primer uso y no implementa finalización normal, readmisión, atestación, limpieza ni recuperación. No ha demostrado progreso indefinido.
- SIGKILL entre transacciones no cubre corte eléctrico, interrupción de una transacción, reinicio de Android, pérdida de directorios, identidad continua, permisos adversos, restauración coherente ni rollback. El rechazo de estados malformados no resuelve la frescura de un registro de apariencia válida.
- En particular, la maqueta no demuestra TH-01 B ni la protección frente a escritores no mediados. Ningún resultado prueba la atomicidad entre archivos reales, Chronicle, effectJournal o efectos externos. No se elige mecanismo, cambia contrato, altera gate ni se autoriza una operación real.
- Vigentes [P05-C](https://github.com/snowdenxrp/aldea-ia/blob/9ae714616f504e8bafb34107aefba64546c7585a/NEXO_NCS/BUILD/NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md#L151-L170) y [O6](https://github.com/snowdenxrp/aldea-ia/blob/9ae714616f504e8bafb34107aefba64546c7585a/NEXO_NCS/DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md#L28-L54). Sin procedimiento aprobado y decisión válida por incidente, se conserva la indisponibilidad.

M0 INCOMPLETE · authorization NOT_EVALUATED · protected effects STOP · UNKNOWN-STOP.

## Evidencia adicional de B2

El [ensayo de publicación](PUBLICATION.md) estudia por separado el momento de confirmar un cambio. No sumar sus combinaciones a los intentos interproceso de B3.

## Evidencia conjunta de B2 y B3

El [ensayo de pérdida de respuesta](JOINT.md) combina ambas funciones en una base sintética en disco. Los cortes a ambos lados del commit produjeron el mismo silencio con dos resultados de persistencia distintos. El control sin interrupción también conserva la reserva, por lo que la finalización normal queda pendiente.

## Finalización normal y segunda operación

El [ensayo de dos operaciones](NORMAL.md) amplía la maqueta anterior. En 6 escenarios se completaron dos operaciones distintas y en 14 se conservó sólo la primera. Se separaron la liberación del recurso, la confirmación del cierre y la respuesta al cliente. La vigencia de un historial restaurado sigue sin demostrarse.

# B2 y B3 · Qué quedó guardado cuando el cliente perdió la respuesta

29 de diciembre de 2026 · OBSERVED_REVIEW_REQUIRED · [Base del laboratorio](https://github.com/snowdenxrp/aldea-ia/commit/2a0439b9369be74435c41742f3ad4a9e4832d808)

**Una respuesta ausente es ambigua.** Los cuatro escritores interrumpidos entregaron cero bytes de respuesta. En dos casos la actualización y el recibo estaban guardados y en dos faltaban ambos. En los cuatro se conservó la reserva previa. Tratar el silencio como permiso para repetir la operación ignoraría los dos casos ya confirmados.

| Momento | Respuesta del escritor | Revisión y contenido al reabrir | Recibos por caso | Estado reservado | Solicitudes posteriores |
|---|---|---|---|---|---|
| Control sin interrupción [A](joint.json#L14) y [B](joint.json#L125) | COMMITTED | 4, v4 | 1 | OWNED, COMMITTED | 4 STOP_OWNED |
| Justo antes del commit [A](joint.json#L236) y [B](joint.json#L326) | 0 bytes | 3, v3 | 0 | OWNED, PENDING | 4 STOP_OWNED |
| Justo después del commit [A](joint.json#L416) y [B](joint.json#L530) | 0 bytes | 4, v4 | 1 | OWNED, COMMITTED | 4 STOP_OWNED |

## Cómo se obtuvo

[Coordinador y procesos](joint.py) · [Registro completo](joint.json) · [Comprobador del registro](verify_joint.py)

1. Cada caso usa un directorio temporal nuevo y una base en disco con una única posición inicial predefinida. Las huellas de [la decisión de admisión](fixture.py) y [la transacción de publicación](publication.py) se comprueban antes de cargar ambos archivos. Se reutilizan sus funciones sin ejecutar las campañas anteriores. Este adaptador proyecta la fila de publicación sobre cinco campos de admisión y deriva el sexto de la fase. La liberación se supone sin confirmar tras la reserva. No se está verificando una señal real de liberación.
2. El escritor toma la exclusión de Linux y confirma primero la reserva. Sólo entonces se activa la barrera sobre el segundo commit. Para el corte anterior, UPDATE e INSERT ya terminaron dentro de una transacción abierta. Para el posterior, commit ya regresó y la conexión indica que no hay transacción abierta. El escritor señala por stderr y espera por una tubería privada. La respuesta al cliente usaría stdout.
3. En cada corte, el coordinador comprueba la señal, termina exclusivamente a ese hijo con SIGKILL y espera salida −9. Exige stdout vacío. El control termina por la ruta ordinaria y devuelve COMMITTED.
4. Un lector nuevo abre la base en modo de lectura y escritura, lo que permite a SQLite recuperarla si corresponde. Comprueba integridad y extrae las dos tablas. Después solicita acceso el mismo titular desde un proceso nuevo y luego el otro. Se repite la lectura después de cada solicitud. Las tres instantáneas coincidieron en cada caso. Cada solicitante adquirió la exclusión de Linux y se detuvo por la reserva. No se midió qué sucedería si el primer proceso en reabrir fuese el solicitante.

Seis casos, cuatro terminaciones, dos controles, doce solicitudes posteriores y dieciocho lecturas. Entorno Linux x86_64, ext4, Python 3.12.16, SQLite 3.55.0, journal DELETE, synchronous FULL. HOME y TMPDIR aislados. Salida del coordinador 0 y stderr vacío. Se retiraron los seis directorios propios de prueba.

Para revisar el registro desde esta carpeta, ejecutar `python3 -I -B verify_joint.py joint.json`. El comprobador reconstruye las filas esperadas sin importar la maqueta ni abrir SQLite. Rechazó 12 alteraciones en memoria del registro. Son controles del comprobador, sin revisión externa. SHA-256 de joint.json `48147e254a07ebd4ae1986b1548b933cdf240ecde45d45c850fdd8c9c35f78b7`. La ejecución original usó `python3 -I -B joint.py` en Linux. Si se reproduce, conservar la nueva salida por separado. Los PID pueden variar.

## Qué queda por demostrar

El control positivo confirma una publicación. También queda en OWNED. **Esta maqueta se detiene después del primer uso incluso cuando todo sale bien.** El siguiente ensayo propuesto debe especificar qué evidencia de finalización normal exige el contrato para permitir otra operación legítima. Debe incluir un caso positivo de dos operaciones distintas y cortes alrededor de la finalización. Una exclusión libre, un recibo aislado o una respuesta ausente no bastan para readmitir. Un incidente sigue sujeto a O6 y a una decisión válida por incidente. No se propone readmisión automática.

Los cortes rodean la llamada a commit. No cubren su interior, fallo de energía, reinicio de Android, restauración de un registro antiguo, escritores no mediados, ni efectos fuera de la transacción. El entorno sintético usa una única base y procesos cooperativos secuenciales. No prueba un mecanismo de producto ni el comportamiento de RC5, Chronicle o effectJournal. No se ejecutó DOT-T01 ni se seleccionó tecnología.

M0 INCOMPLETE · authorization NOT_EVALUATED · protected effects STOP · UNKNOWN-STOP.

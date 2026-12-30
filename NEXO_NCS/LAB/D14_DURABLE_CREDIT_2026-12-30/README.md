# D14-OP · Reserva durable de recuperación en una autoridad transaccional

30 de diciembre de 2026 · Nexo NCS M0 · Laboratorio sintético autorizado por Kevin Omar Temix Morales

**Resultado**. En Linux, dos escritores cooperantes que acudieron al mismo destino transaccional no consumieron dos veces la última plaza. Después de la entrada de Chronicle (J), la operación conservó 2675 bytes y tres revisiones reservadas de Continuity (C). Los cortes ensayados mantuvieron juntos documentos, saldo y recibos. Se preservó la indisponibilidad tras el inicio confirmado de la operación. D14-OP integrado en R1 sigue UNKNOWN.

## Referencias y precedencias

- [LIFECYCLE_BUDGET §6](https://github.com/snowdenxrp/aldea-ia/tree/56385e371ba27e90446df57acc9bdb8df3bba2fe/NEXO_NCS/LAB/B2_B3_ADMISSION_2026-12-29/D14_OP_2026-12-29/LIFECYCLE_BUDGET) y [RESIDUAL_DESIGN](https://github.com/snowdenxrp/aldea-ia/blob/fbd15cd38db1943f307de1d67df23030b29e1430/NEXO_NCS/LAB/B2_B3_ADMISSION_2026-12-29/D14_OP_2026-12-29/RESIDUAL_DESIGN.md). Sólo se añadió ese diseño entre los dos árboles. Se reutilizaron las formas de budget.mjs, blob 70b0012833b792522964016d8dbe766509190f29, y las fórmulas previas. Se evitaron las cinco mediciones de tamaño, FOLLOWUP y la enumeración idealizada anteriores.
- [Expediente B2/B3](https://github.com/snowdenxrp/aldea-ia/tree/fbd15cd38db1943f307de1d67df23030b29e1430/NEXO_NCS/LAB/B2_B3_ADMISSION_2026-12-29). PUBLICATION, JOINT, NORMAL, FRESHNESS y AUTHORITY_DECISION_CUT separan titularidad en la publicación, admisión vigente, evidencia de cierre y exclusividad frente a Termux. El ensayo añade el consumo del crédito por transición. No acredita la vigencia externa.
- [P05-C L151–170](https://github.com/snowdenxrp/aldea-ia/blob/fbd15cd38db1943f307de1d67df23030b29e1430/NEXO_NCS/BUILD/NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md#L151-L170) y [raíz única y O6 L18–54](https://github.com/snowdenxrp/aldea-ia/blob/fbd15cd38db1943f307de1d67df23030b29e1430/NEXO_NCS/DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md#L18-L54). Los lectores sólo abrieron bases propias desechables. No se implementó recuperación de incidente, readmisión, limpieza de producto ni diagnóstico D2 sobre stores canónicos. El saldo conservado no autoriza continuar.
- Referencias de producto D14 fe515d7a4fddf26ed5465218a50c42958e81cab8 y C13 ddc55dfcb0159abf40bd3f9fc134b44d5c4bbf1d. [Recibo previo C13](https://github.com/snowdenxrp/aldea-ia/blob/baaed19c244fc3f6e95f55ba9ebcd82879122475/NEXO_NCS/LAB/C13_D14_OWNER_RECEIPT_2026-12-30/receipt.json) cotejado por blob 4e806d1af6299ae84563a63f1d7a1e052db7d007. Sin ejecución del producto.

## Propuesta y alcance de la maqueta

Una autoridad posee ambos documentos, turno, saldo y recibos. Cada transición los publica en una sola transacción. Si una vía independiente puede consumir crédito o sustituir el contenido, la garantía deja de estar demostrada. Las vistas JSON externas tendrían que perder toda autoridad de escritura. SQLite se usó para la maqueta y queda abierta la elección para R1.

[lab.py](lab.py) y [race.py](race.py) emplean una base por escenario con una fila de control y otra con ambos documentos. El solicitante comprueba AVAILABLE y confirma HOLD antes de consultar documentos. Bajo exclusión de escritura comprueba la base, el turno, la fase y el crédito. En la admisión publica la misión y la reserva restante juntas. Después descuenta sólo el crecimiento materializado. Usa estados de referencia exactos, una secuencia de negocio fijada y dos identidades de igual longitud. Los registros de control disponen de ocho posiciones de 32 bytes preasignadas. La cuota lógica excluye índices, vínculo, histórico, archivos temporales y costes del motor.

Se exige demanda ≤ límite − uso antes de admitir. Para el escenario de ajuste exacto, uso + reserva pendiente = límite desde la admisión. Los 13 recursos comprenden bytes C/J, cinco conteos, revisiones C/J, nodos y bytes de cadenas en snapshot y proyección. La plantilla incluye caracteres escapados y Unicode, 25 bytes crudos y 33 escapados. Se usa max(2846 + 7Z, 2911 + 7Z − E(contenido)) + 512 para C, 62 + Z para J y ancho de revisión máximo. Se inmoviliza el sobrante.

| Fase | Bytes C pendientes | Bytes J pendientes | Revisiones C | Revisiones J |
|---|---:|---:|---:|---:|
| Presupuesto del ciclo | 3630 | 95 | 5 | 1 |
| Admisión | 2983 | 95 | 4 | 1 |
| PREPARED | 2675 | 95 | 3 | 1 |
| Publicación J | 2675 | 0 | 3 | 0 |
| Linaje | 1491 | 0 | 2 | 0 |
| Observación | 1093 | 0 | 1 | 0 |
| Resultado y parada por liberación incierta | 553 | 0 | 0 | 0 |

Ambos documentos alcanzaron 9007199254740991. El titular pudo completar el guion sin cupo J para altas nuevas. El ensayo de reinicio sólo constata lo retenido. No se reanuda automáticamente.

## Resultados

- [16 cortes de proceso](results.json). SIGKILL antes y después de confirmar HOLD, admisión, PREPARED, entrada J, linaje, observación, resultado y STOP. Se reabrieron las bases y se comprobó integridad. En los 15 casos con HOLD o fase posterior confirmada se rechazó otra admisión sin alterar el estado. El corte anterior al primer commit dejó la base inicial intacta. No se interrumpió el interior de commit ni se ensayó pérdida de energía.
- Reducir en una unidad cada cuota por separado produjo 13 rechazos de capacidad en HOLD, sin modificación de C/J. Se varió el presupuesto de revisiones, manteniendo fijo el máximo numérico. Siete propuestas de otro titular fueron rechazadas. Un indicador de deuda antigua bloqueó la entrada, sin reconstruir un historial legado real.
- [Dos misiones distintas](race.json). En dos bases se forzó por barreras que A y B, respectivamente, fueran el primero. El competidor obtuvo BUSY durante la toma de posesión y STOP_STATE tras la admisión. Una sola misión y una entrada quedaron confirmadas por escenario. La repetición de la misma identidad en lab.py es un control separado.
- [Verificador Node](verify.mjs) y [resultado](verification.json). Se contrastaron 43 estados con documentos, huellas, saldos, revisiones y los 256 bytes de control. Ocho alteraciones deliberadas fueron detectadas. El verificador no importa la maqueta Python y comparte las plantillas. Carece de la separación exigida para O0/R3.

## Diagnóstico acotado

[incident.py](incident.py) añade una rama terminal de laboratorio. Tras la entrada J, un texto de 1 MiB produjo un marcador en la última posición preasignada. Sólo cambiaron fase y marcador. Se conservaron documentos, revisiones, saldo y recibos previos. Otra admisión y un segundo registro del incidente se detuvieron. Se contrastó el resultado con [verify-incident.mjs](verify-incident.mjs).

Las [siete muestras](incident.json) separan pérdida de respuesta antes y después de guardar, liquidación verdadera y falsa con not_owned, exceso de diagnóstico, causa sin clasificar y contradicción. Las dos respuestas perdidas conservan UNKNOWN. False por sí solo no prueba ausencia. El formato experimental v2 codifica 32 bytes en 64 dígitos hexadecimales. El objeto JSON de ejemplo mide 157 bytes antes de sangría exterior. El texto libre se omite de forma explícita. La prueba clasifica por caracteres y el texto ya estaba materializado en RAM. El catálogo de causas y la omisión no están ratificados. Queda pendiente la cota en el productor para todas las ramas nativas. Las muestras previas no se atribuyen a la operación sintética nueva.

## Verificación y continuidad

Linux x86_64, Python 3.12.16, SQLite 3.55.0, journal DELETE, synchronous FULL y Node 24.24.0. Los tres coordinadores terminaron con salida 0 y stderr vacío. HOME y TMPDIR privados terminaron vacíos. Tras la interrupción de la conversación se reconstruyó el manifiesto desde los 13 auxiliares y recibos locales. Ambos verificadores reprodujeron exactamente los resultados almacenados, sin repetir la campaña. Para comprobar la copia publicada desde esta carpeta se usan los comandos siguientes.

```sh
sha256sum -c SHA256SUMS
node --permission --allow-fs-read="$PWD" verify.mjs
node --permission --allow-fs-read="$PWD" verify-incident.mjs
```

Si se requiere una reproducción futura, utilizar un directorio temporal vacío con los scripts. Generar shapes.json con shapes.mjs y ejecutar launch.sh con Bash. Ejecutar race.py e incident.py con Python -I -B y HOME/TMPDIR privados, pasando a incident.py la ruta del recibo C13 indicado. Guardar sus salidas en race.json e incident.json en la copia temporal. Conservar aparte las observaciones nuevas, cuyos PID pueden variar.

**Próxima dependencia**. Acreditar que en R1 la frontera propuesta puede controlar exclusivamente todos los escritores de C, J y el registro de reservas, incluidos alta, reparación y versiones anteriores. Exigir evidencia independiente de vigencia, identidad y O0/R3. Faltan además espacio físico, compatibilidad de validadores de producto, cierre normal integrado, recuperación autorizada y formato completo de incidentes. Agregar una reserva lateral a dos archivos mutables por separado no obtiene la indivisibilidad ensayada.

M0 INCOMPLETE · D14-OP integrado UNKNOWN · B2/B3 abiertos · authorization NOT_EVALUATED · protected effects STOP · D16 pendiente.

# Cortes de W3 y criterios de rechazo

Deducciones del protocolo propuesto, sin ensayos. Las decisiones se refieren a una única ventana de MED previamente acreditada. «Otro cliente» significa una petición distinta y autorizada dentro de esa misma ventana. El reinicio del entorno o la pérdida de control detienen la ventana.

| Corte | Dentro de MED continuo | Después de perder MED |
|---|---|---|
| 01. Dos peticiones observan el mismo Listo | Sólo una toma. La segunda se rechaza sin esperar otro turno. | STOP |
| 02. Toma local sin publicación en W | Sin permiso reutilizable aun si persiste el cierre anterior. | STOP |
| 03. W ocupado y HOLD de G incierto | No abrir X. Sin devolución del turno. | STOP |
| 04. Negocio confirmado y retiro de X dudoso | Preservar negocio y crédito pendiente. Sin repetir. | STOP |
| 05. G legible y liberación incierta | Sin cierre terminal válido de W. | STOP |
| 06. W muestra AVAILABLE interno antes de su liberación | Finalizando impide la siguiente toma. | STOP |
| 07. Liberación interna o cierre de descriptor arroja error | Detener. La lectura posterior del archivo no corrige el error. | STOP |
| 08. Espera de resultado cancelada | No asumir que el trabajo terminó ni que se abortó. Retener. | STOP |
| 09. Retorno normal, pero queda un auxiliar con capacidad | No habilitar hasta retiro acreditado. Duda efectiva implica STOP. | STOP |
| 10. Todas las liberaciones terminaron, aún falta la comparación final | Ningún competidor puede tomar el turno. La desaparición del finalizador no transfiere el derecho. | STOP |
| 11. Duda gana antes de la comparación final | Una continuación tardía no encuentra el objeto esperado. | STOP |
| 12. Comparación final efectiva y se pierde sólo la respuesta | Otra solicitud válida puede competir. Sin reenvío de la anterior. | STOP |
| 13. Cierre completo y fin de ventana | Deshabilitar admisión antes de retirar infraestructura. No abrir otra ventana. | STOP |
| 14. Registro ausente, sustituido, restauración sospechada o identidad insuficiente | Sin recreación ni selección de una copia anterior. | STOP |

## Prueba de que la restricción de ventana es sustantiva

Supóngase que el MED siguiente pudiera construir Listo exclusivamente desde la última copia de disco. En el corte 07 y el corte 12 puede observar el mismo registro. La primera historia obliga a detenerse. Permitir que la segunda progrese por esa lectura también admitiría la primera. Con la reserva de ventana, la nueva instancia encuentra la prohibición de relevo en ambas historias. En cambio, dentro del mismo MED sólo la segunda alcanzó Listo. Se conserva un recorrido positivo sin extrapolarlo a otra instancia.

La prueba falla si se puede abrir una segunda autoridad desde una ruta anterior, iniciar dos mediadores con el mismo origen, transferir o restaurar la capacidad viva, sustituir la reserva de ventana o hacer que un lector ignore su alcance. La captura de un PID, la igualdad de ruta y una bandera en memoria no acreditan su exclusión.

## Costes y condiciones mínimas

Se mantienen los cargos por apertura y cierre de G y W del [presupuesto anterior](../B3_CONFIRMACION_2026-12-30/CORTES.md). El cambio local no exige un tercer registro **por turno** para anunciar Listo. Añade la reserva durable para la ventana, evidencia de provisión y fin, memoria de control y contención de toda operación pendiente. Su coste debe cubrirse antes de usarla. Si el esquema de ventana cambia tamaños o necesita metadatos adicionales, las cuotas anteriores no se heredan. No se reclama espacio físico suficiente.

La transición terminal sólo es válida si ya se produjeron todos los registros obligatorios cuyo fallo afectaría al turno. Si la política exige registrar durablemente el éxito del propio acto final antes de permitir otro cliente, esta variante no demuestra esa condición. Si exige relevo normal tras sustituir a MED, tampoco. Ninguna se da por dispensada.

| Obligación | Evidencia que cambiaría el dictamen |
|---|---|
| O1/O2/O5 | Un lector independiente reconoce una reserva durable vigente y deniega el acceso después de la terminación del MED original, también si el último resultado interno fue AVAILABLE. |
| O3/O4/O9 | Identidad, resultado atribuible de cada liberación y separación entre negocio, liberación, cierre y transporte. |
| O6 | Ningún incidente se reclasifica por reinicio, espera o saldo. La resolución corresponde al propietario conforme al procedimiento vigente. |
| O7/O8 y TH-01 B | Perímetro de todos los escritores, autoridad única independiente de Termux y observación válida en el entorno real. |
| W4 y B2 | Orden efectivo de invalidaciones y retiro de capacidades en todos los destinos, incluso ante trabajo ya emitido. |
| H1 | Capacidad previa de ventana, turno, cierre, contención y evidencia obligatoria en el peor corte. |

Se conservan [P05-C](../../BUILD/NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md#L151-L170), [O6 y residuos](../../DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md#L29-L54) y [P07 V2.2/V2.3](../../DECISIONS/NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md). Diagnóstico D2 limitado a evidencia externa y metadata permitida. No abrir X para resolver incertidumbre. Sin limpieza, migración, restauración, reintento ni readmisión automática.

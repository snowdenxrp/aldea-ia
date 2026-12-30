# B3-N2 · Momento de registrar la indisponibilidad y vigencia

29 de diciembre de 2026 · OBSERVED_REVIEW_REQUIRED · Producto NOT_TESTED. Continuación del ensayo preparado anteriormente y del [protocolo de coordinación](INSTANT_COORDINATION_2026-12-29.md). Se reutilizó el verificador local de la misión interrumpida, conservando su contenido original.

## Resultado y decisión de diseño propuesta

Una referencia independiente comprobada al final de una operación es insuficiente para justificar que una copia anterior sigue vigente durante la operación. En una composición que mantiene una referencia separada, proponemos dejar la referencia en **HOLD confirmado antes de cualquier I/O de negocio** y conservar su indisponibilidad hasta que estén satisfechos todos los requisitos de finalización normal. Si hay incertidumbre, mantener STOP y exigir O6 para cualquier recuperación por incidente.

Este ensayo estudia el orden lógico de las transiciones. No demuestra que exista una autoridad independiente en la plataforma ni que una tecnología pueda mantener el registro duradero en el POCO. La alternativa de tener todo el estado autoritativo en el mediador independiente sigue siendo una opción de diseño frente al dominio Termux; no se deduce de ella que D-RB-04 A quede satisfecha. No se selecciona ningún mecanismo físico.

### Comparación de órdenes

Se usan datos ficticios de [dos operaciones previamente registradas](NORMAL.md), con titulares A y B en ambos órdenes. La referencia inicial corresponde a la primera historia completada. Se observa esa misma historia a lo largo de una hipotética segunda operación. Se contrasta actualizar la referencia al final con registrar HOLD antes de la reserva y mantenerlo hasta finalizar.

| Punto lógico | Referencia actualizada sólo al final | HOLD anterior a la reserva |
|---|---|---|
| Estado inicial | MATCH_ONLY | MATCH_ONLY |
| Reserva | MATCH_ONLY | STOP_HOLD |
| Publicación | MATCH_ONLY | STOP_HOLD |
| Resultado de liberación | MATCH_ONLY | STOP_HOLD |
| Cierre local | MATCH_ONLY | STOP_HOLD |
| Confirmación final de la referencia nueva | STOP_MISMATCH | STOP_MISMATCH |

Ocho comparaciones intermedias (cuatro por orden de actores) dejan de mostrar coincidencia al usar HOLD. La confirmación final se representa con referencia a la historia nueva; la antigua deja de coincidir. MATCH_ONLY describe igualdad entre entradas de la maqueta y nunca es permiso, ni readmisión. Las 24 comparaciones del cuadro ampliado (seis puntos, dos estrategias, dos órdenes) son evaluaciones de un calendario abstracto fijo, no cortes de procesos ni pruebas de durabilidad.

### Controles de comparación

| Conjunto | Observado |
|---|---:|
| Casos sintéticos individuales (21 por orden) | 42 |
| STOP por discrepancia de referencia | 18 |
| STOP por restauración declarada o sospechada | 4 |
| STOP por evidencia desconocida | 4 |
| STOP por referencia ausente | 2 |
| STOP por HOLD | 2 |
| STOP por repetición, OWNED o BLOCKED | 6 |
| MATCH_ONLY | 6 |

Los seis MATCH_ONLY corresponden a dos coincidencias legítimas de las muestras y cuatro controles que exhiben limitaciones informativas de la comparación: dos con referencia antigua junto a la historia antigua y dos con observación suministrada que describe una historia anterior en vez de la muestra actual. Estos cuatro controles **no son éxitos de seguridad**. Una comparación de datos puede coincidir aunque falte evidencia de procedencia o actualidad. Es necesario que la autoridad observe el estado real dentro de su frontera, conserve por sí misma la identidad y la evidencia vigente, y no base la decisión exclusivamente en un valor suministrado por el cliente. La referencia debe vincular dominio, instancia, almacén, generación, revisión, fase y contenido/historial.

## Reproducción y trazabilidad

- Base de las muestras: [f7b0d4327883b708c90a5cbdea9178d8894364f0](https://github.com/snowdenxrp/aldea-ia/commit/f7b0d4327883b708c90a5cbdea9178d8894364f0). Se verificaron los bytes de finish.json, finish.py y publication.py frente a esa revisión remota. SHA-256 incluidos en el registro.
- [Comparador](fresh_compare.py) · [Coordinador](run_freshness.py) · [Observaciones](freshness.json) · [Comprobador del registro](verify_freshness.py).
- La ejecución nueva reutilizó las filas del recibo, la función de decisión local y las huellas exactas de los tres archivos. No ejecutó nuevamente los 20 casos de finalización ni mutó ninguna base, archivo de estado o proceso real. Las variaciones están en memoria.
- Linux / Python 3.12.16. Comandos desde el directorio de laboratorio: `python3 -I -B run_freshness.py` y `python3 -I -B verify_freshness.py freshness.json`. Salida del ensayo 0, stderr vacío. Comprobador: 42 observaciones coherentes y 10 alteraciones deliberadas rechazadas. Es un segundo programa preparado por el mismo equipo de IA; falta revisión independiente.
- SHA-256 de freshness.json: `5b8bae70bd30250a805dd779ad6edd7074cf76b5e1485b74735d4011992f783e`.

## Próximas obligaciones

1. Una autoridad efectiva debe consumir el estado disponible y registrar el estado no disponible de manera indivisible respecto a nuevas admisiones. La aplicación debe observar confirmación durable antes de autorizar I/O. Este ensayo presupone las transiciones de referencia de su calendario y no implementa esa garantía.
2. La evidencia del estado final debe proceder de la autoridad y estar vinculada a la misma operación/instancia vigente. Se mantiene la publicación inseparable del titular autorizado en el sink y la exclusión de escritores no mediados. Un comparador separado no demuestra B2.
3. Sólo publicar una nueva disponibilidad tras negocio y liberación confirmados, identidad demostrada, evidencia vigente y autorización normal expresamente establecida. Cualquier incidente, restauración conocida o sospechada, o evidencia faltante mantiene STOP; P05-C/O6 siguen intactos.
4. Para el objetivo TH-01 B falta probar la separación real y el observador O0 según el [expediente de Antigravity](O0_R3_ANTIGRAVITY_REVIEW_2026-12-29.md). Ninguna coincidencia prueba anti-rollback completo si toda la evidencia retrocede; la restauración global no declarada no se incorpora al alcance por este ensayo. D-RB-04 A sigue ratificada/no satisfecha; D-RB-01 moratoria.

El delta técnico resuelve la pregunta de orden a nivel de modelo. El siguiente impedimento es materializar y comprobar la autoridad que registra y consulta esa evidencia. Evitar nuevos ensayos equivalentes y evitar escalar a Astra para volver a derivar el mismo orden. Preparar primero la revisión de la frontera independiente y sus decisiones pendientes. Si la implementación viable sigue sin encontrarse después de esa revisión, escalar sólo el problema residual.

M0 INCOMPLETE · authorization NOT_EVALUATED · protected effects STOP · UNKNOWN-STOP. Sin cambio de producción, tests existentes, workflows, dispositivo, llaves ni gates.

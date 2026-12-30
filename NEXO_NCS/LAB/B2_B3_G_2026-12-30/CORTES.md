# Qué puede decidir el siguiente solicitante

Análisis de una representación candidata de G, sin ejecución. Se conservan las precedencias y el alcance de [las decisiones vigentes](FUENTES.md). Las filas describen decisiones de diseño condicionadas. Ninguna habilita operar.

## 1. El último registro legible no basta

Supóngase que el siguiente MED sólo dispone del archivo de pares de [CAPACIDAD](CAPACIDAD.md), de su identidad y de exclusión viva recién obtenida. Considérense dos historias permitidas por una especificación que separa visibilidad de confirmación durable.

- **A.** Negocio, retiro, conciliación y liberación acreditados. Se escriben los bytes completos de AVAILABLE, se confirma su persistencia y concluye normalmente el control vivo. Se pierde únicamente la respuesta al cliente.
- **B.** Mismos hechos previos y mismos bytes finales visibles. La autoridad se interrumpe antes de obtener la confirmación durable requerida. Ya no hay titular vivo. El lector nuevo puede observar la misma imagen y carece de otra constancia.

El historial, las longitudes, la generación, la integridad de cada registro y el resultado de una lectura inmediata pueden coincidir. Cualquier regla que dependa únicamente de esas entradas da la misma decisión. Permitir ambas historias toma por confirmado un cierre incierto. Denegar ambas preserva el criterio conservador, pero deja sin justificar el relevo ordinario en A. La distinción requiere un hecho adicional o una semántica acreditada que excluya B. Esta conclusión versa sobre las observaciones disponibles. No presupone una restauración global, un fallo de energía ni un comportamiento medido del teléfono.

Añadir un marcador escrito con las mismas garantías tras confirmar el registro desplaza la pregunta a la confirmación de ese marcador si él mismo determina la decisión. Una lectura posterior tampoco certifica por sí sola que el antiguo MED terminó sus tareas. Un sistema con confirmación y consulta autoritativa de la decisión podría distinguirlas si acredita su semántica, identidad, vigencia y coste. No se presupone que exista. Una nueva sincronización efectuada por un tercero no acredita el resultado histórico ni autoriza recuperación.

## 2. Cortes y oráculos para la adjudicación

| Corte | Hecho separable | Decisión y obligación residual |
|---|---|---|
| Antes de tocar G | Sólo existe una estimación de espacio, falta capacidad auxiliar o no cabe el par | No comenzar HOLD ni abrir X. Un rechazo previo sin incidente no consume un turno. Presupuestar el coste de rechazar. |
| Sin intento y con evidencia íntegra de origen o cierre normal | Exclusión, vigencia, historial y dotación acreditados | Sólo evaluar un turno fresco. Rechazar competidores sin encolar ni liberar por cuenta ajena. |
| HOLD solicitado, respuesta dudosa o escritura corta | Puede seguir visible el AVAILABLE anterior | Cero acceso a X. El nuevo proceso necesita discriminar ausencia de intento frente a incidente. Nunca retroceder al último registro legible. |
| HOLD confirmado y vigente | Indisponibilidad efectiva entre procesos | Sólo el titular y dentro de su alcance puede iniciar comprobaciones en X. HOLD no admite la misión ni autoriza gasto. |
| Orden emitida, cancelación o duda | Puede continuar el trabajo ya emitido | Retener obligaciones y cobertura. Sin órdenes nuevas por saldo disponible. Acreditar fin, acuse y retiro por separado. |
| Negocio confirmado y liberación dudosa | El recibo de negocio conserva su significado | Retener HOLD y residuos. No repetir negocio. La falta de espacio para el diagnóstico no crea permiso de cierre. |
| Cierre de X confirmado, aún sin FINAL de G | X sellado sigue siendo compatible con G indisponible | Exigir identidad, autoridad normal, retirada, contabilidad y evidencia completa antes de publicar. No permitir que un sucesor termine el turno. |
| FINAL en curso, escritura parcial, fallo de sincronización o confirmación incierta | Puede verse un registro legible | STOP incluso si coincide la generación. Sin nueva publicación, limpieza, reenvío ni entrada a X. |
| Cierre durable acreditado, pendiente la liberación del control vivo | Puede seguir existiendo un titular | Mantener exclusión hasta concluir. Una liberación ambigua exige preservar el bloqueo, incluso con AVAILABLE visible. |
| Sólo se perdió la respuesta al cliente tras cierre completo | Se acredita independientemente la historia A y no hay incidente | Una solicitud distinta puede volver a evaluarse con todos los requisitos. Nunca reemitir la anterior. |
| Agotamiento, cola ambigua, sustitución, ausencia o restauración sospechada | Falta capacidad o vigencia | Sin recreación, reciclaje ni purga. Incidente sujeto a O6. El agotamiento limpio tampoco concede autoridad de ampliación. |

**Dos costes distintos.** Tras HOLD confirmado, si la barrera sobrevive y no se ha publicado otra disponibilidad, mantener la denegación por ese HOLD puede requerir cero escrituras adicionales en G. Esto no cubre el coste de demostrar la barrera, generar evidencia obligatoria, registrar un incidente, retirar trabajo pendiente ni resolver una publicación final incierta. Antes de confirmar HOLD o cuando ya puede verse AVAILABLE, el argumento de cero escrituras no basta.

## 3. Evidencia mínima que cambiaría el dictamen

Exigir a una única fuente candidata un discriminador de decisión verificable sin X. Debe distinguir intento inexistente, operación en curso, incidente e identificación positiva de un cierre normal vigente. Puede responder UNKNOWN y detenerse si no discrimina. Para acreditar progreso ordinario debe además mostrar un caso positivo utilizable.

1. Vincular raíz, instancia, operación, generación, fase y cierre previo a un único acto de autoridad. Especificar quién puede cambiarlo, qué observa un competidor y quién acredita la retirada del trabajo anterior.
2. Identificar el punto de confirmación y qué observa un lector nuevo en ambos lados, incluida la pérdida del acuse y la liberación incierta. Excluir que un registro anterior legible reabra la admisión tras incidente.
3. Justificar la independencia efectiva de todos los escritores y la cobertura O0. La observación externa y la autoridad que decide son funciones distintas.
4. Cargar a control el coste total de conservar y consultar la decisión antes de HOLD. Si para demostrar la capacidad del testigo hace falta abrir X o su propio cierre depende de otro registro sin garantía, la demostración sigue abierta.
5. Mantener diagnóstico D2 limitado a evidencia externa y metadata autorizada. Ante incidente se conserva UNKNOWN/BLOCKED hasta decisión expresa del propietario por incidente y cumplimiento de las condiciones de O6. Este análisis no aporta procedimiento de recuperación.

# Decisiones ante interrupción y concurrencia

Derivación documental sobre el [protocolo](PROTOCOLO.md). No son resultados de ensayos. Se distinguen una orden nunca emitida, una decisión comprometida cuyo mensaje se perdió y una decisión que la autoridad misma no puede acreditar. La última obliga a STOP. Ante incidente no se ofrece transición ordinaria de recuperación.

## Qué puede observar un sucesor

| Corte | Hecho que debe poder acreditar MED | Única consecuencia admisible |
|---|---|---|
| 01. Sin intento | Origen o cierre positivo anterior vigente, sin consumo ni incidente | Evaluar una solicitud nueva ligada a esa versión. |
| 02. Dos tomas para el mismo cierre | Una sola publicación condicionada al valor anterior exacto | Sólo el ganador con confirmación puede seguir. El perdedor no libera ni espera otro turno. |
| 03. Toma de W enviada, sin respuesta | Falta la constancia de éxito para el solicitante | El emisor no toca G ni X. Una toma comprometida conserva OCUPADO. Un resultado indeterminado bloquea incluso si se lee el valor anterior. |
| 04. Toma abortada antes de admitir | Autoridad acredita que nada se concedió, nada queda pendiente y no hubo incidente | Sólo cabe evaluar otra solicitud si el cierre anterior sigue vigente. La ausencia de efectos visibles no acredita aborto. |
| 05. W confirmado y G aún intacto | OCUPADO subsiste aunque G diga AVAILABLE anterior | Bloqueo de sucesores. Sin restaurar el permiso tras una caída. |
| 06. HOLD parcial o sin confirmación | W quedó OCUPADO antes de intentar G | Cero acceso a X. Retener el turno aun si no cabe diagnóstico. |
| 07. HOLD confirmado, orden pendiente o cancelada | No se ha acreditado fin y retirada | Retener saldo y trabajo pendiente. La cancelación no autoriza una nueva orden. |
| 08. Negocio confirmado y liberación de X incierta | Recibo de negocio independiente de la liberación | Conservar el resultado. Sin repetición ni cierre normal. |
| 09. G muestra AVAILABLE sin confirmación durable | W no pudo recibir prueba válida para el cierre | STOP. Coincide con la historia B del expediente anterior. |
| 10. G confirmado, liberación del control vivo incierta | Falta el último antecedente de W | Conservar OCUPADO. Ni un lock libre ni la muerte del proceso prueban liberación normal. |
| 11. G liberado, caída antes de publicar en W | W continúa OCUPADO | STOP aunque el trabajo de negocio haya terminado limpiamente. Coste de disponibilidad aceptado sólo en esta propuesta. |
| 12. Publicación de W pendiente al aparecer una duda | El destino ordena la invalidación frente al cierre y excluye publicaciones tardías | Si la duda afecta al cierre, STOP. Un evento posterior sólo es pérdida de transporte si se prueba que el acto ya terminó válido y completo. |
| 13. W muestra el cierre, pero queda trabajo interno de liberación o persistencia incierto | No hay decisión completa verificable | STOP. Descartar el backend si ofrece ese valor como elegible. |
| 14. W confirmó y sólo se pierde la respuesta al cliente | Identidad, vigencia, retiro y publicación terminal acreditados sin X | Caso A. Se evalúa otra solicitud, sin repetir la anterior. |
| 15. W antiguo, ausente, incoherente, sustituido, ilegible o con restauración sospechada | La última decisión vigente no se puede acreditar | Sin inicializar, retroceder, borrar o reconstruir desde G o X. |
| 16. Capacidad o generación agotada | Falta cobertura de todo el ciclo siguiente | Rechazar antes de tomar W. Un cierre anterior válido no crea capacidad. |

## Por qué hacen falta los dos cambios de W

- **Sólo constancia terminal.** Si el turno siguiente inicia HOLD sin retirar la constancia anterior, una interrupción antes de que el cambio en G sea reconocible deja la observación del cierre anterior. Un lector podría confundir un intento incierto con la ausencia de intento.
- **Sólo retirada inicial.** Mantener W ocupado evita el relevo incluso tras un cierre normal. Reabrir a partir de G legible vuelve a aceptar la historia B. Falta un hecho positivo posterior a la liberación.
- **Lectura y consumo separados.** Dos solicitantes pueden leer el mismo valor. Comparar la decisión dentro del consumo permite rechazar el segundo incluso cuando G vuelve a indicar AVAILABLE para otra generación. Un valor leído fuera de esa operación sólo sirve para rechazar de antemano.
- **Publicación antes de la liberación.** Un cierre con liberación incierta y otro con liberación confirmada dejan la misma constancia. La liberación de G tiene que preceder a la decisión positiva de W y la exclusión exterior debe mantenerse durante el intervalo.

## Presupuesto previo a la toma

La [geometría de G](../B2_B3_G_2026-12-30/CAPACIDAD.md) sigue cubriendo sólo dos rangos por turno. La propuesta añade dos cambios lógicos en W durante el recorrido normal. El segundo utiliza la misma generación de turno, pero una versión de decisión distinta. Para un contador independiente de W que aumenta en uno por cambio, con v como versión actual y m como máximo inclusivo, quedan a lo sumo piso((m−v)/2) turnos normales completos. Si sólo queda un incremento, rechazar antes de tomar. Esta cuenta presupone enteros exactos y ningún cambio adicional del contador. No usar como contador de producto la versión interna de una biblioteca.

Si W conserva historial de sólo adición con dos registros fijos por turno, sean B los bytes asignados a W, b el origen y prefijo ya ocupado, u y z los máximos positivos de ambos registros. Para B ≥ b caben como máximo piso((B−b)/(u+z)) turnos adicionales. Este ejemplo es independiente del contador anterior. No se atribuye esa representación a AndroidX. Si se reescribe un objeto completo, se deben justificar el pico simultáneo, metadatos, versiones retenidas, temporales, coordinación interproceso, sincronización y conservación de incidentes.

El límite estructural conjunto es el mínimo de los horizontes aplicables de W y G, una vez descontados los usos previos. Para recursos compartidos se exige además una cota conjunta del pico. No contar dos veces los mismos bytes ni financiar W con un saldo de X todavía invisible. Una falla al guardar el incidente no habilita el cierre. Si el backend necesita una tercera escritura para mantener el bloqueo después de una falla, esa escritura requiere capacidad garantizada y su propio análisis de cortes.

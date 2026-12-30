# Protocolo de decisión y prueba condicional

## 1. Alcance y propiedad

Una instancia ya provisionada, una raíz aprobada y un turno a la vez. MED es el único rol de confianza propuesto. G contiene la coordinación mínima anterior. X conserva negocio, deuda y recibos. W sería un registro transaccional de control separado de G y de X, accesible sólo a la autoridad. Puede ser otro objeto dentro de la misma frontera de MED. La separación lógica no implica independencia de fallos físicos.

**Propiedad.** Si un proceso nuevo llega al primer acceso de negocio de un turno j, debe existir un cierre normal acreditado del turno anterior i, o un origen previamente aprobado. Debe existir además exactamente una toma vigente de j y un HOLD confirmado de j. Ningún otro solicitante puede usar el cierre de i. En presencia de un incidente sin resolver no hay toma normal utilizable. Se exige un recorrido positivo sin incidente. Denegar siempre no demuestra progreso ordinario.

## 2. Premisas que debe aportar el destino de W

| Clave | Premisa comprobable | Si falta |
|---|---|---|
| W1 | Una identidad estable por instancia. Todos los accesos pasan por el mismo MED. Vigencia verificable, custodia independiente del solicitante y retiro efectivo de permisos anteriores. | Una copia o ruta distinta podría conservar una autorización obsoleta. |
| W2 | Las decisiones tienen un orden único entre procesos. Una actualización condicional verifica la versión exacta y el estado vigente en el punto en que lo consume. Una lectura vieja jamás concede un turno. | Dos lectores del mismo AVAILABLE podrían actuar. |
| W3 | Las decisiones aceptadas son durables para el alcance reclamado. Un lector independiente distingue una decisión comprometida de una provisional. Ningún error interno de persistencia o liberación pendiente permite ver como elegible una decisión dudosa. | Se reproduce el caso A/B en W. |
| W4 | Incidente, cancelación efectiva y cierre se ordenan con el mismo control. Un cierre tardío carece de capacidad de publicar después de una invalidación. Un fallo al registrar el incidente conserva la denegación entre procesos. | Un acuse tardío podría reabrir un turno detenido. |
| W5 | Se acredita el hecho que habilita cada cambio, incluida la retirada de subtrabajo, la autorización vigente y la confirmación de G. Hay capacidad protegida hasta el último consumo de control. | El registro podría guardar con precisión una afirmación falsa o quedarse sin recursos. |

W1–W5 son premisas de una propuesta. La prueba no afirma que el equipo las satisfaga. No se añade protección universal frente a la restauración simultánea no declarada de toda la evidencia. Una restauración conocida o sospechada, una versión no identificable o dudas de vigencia bloquean.

## 3. Datos y orden

W vincula la raíz y la instancia aprobadas, la época de provisión, la versión de reglas, el número de decisión, la generación, el identificador irrepetible de operación e intento, el titular, la fase y la referencia exacta al cierre anterior. El estado terminal liga además el cierre de X, la confirmación de G, la retirada y la liberación verificadas. Cada referencia exige evidencia conservada e identificable mediante metadata de control, sin inspeccionar X. El cliente no puede suministrar la prueba por sí mismo. No se guardan documentos ni saldos de X en W.

Se usan dos estados normales de W. AVAILABLE es una conclusión positiva consumible una vez. OCUPADO deniega a todo sucesor aunque el titular haya muerto. La incertidumbre impide usar cualquier estado como permiso. No se prescribe un nuevo literal de contrato.

1. **Preparación.** Comprobar sin X el alcance, la autoridad para la admisión de control, la identidad, la vigencia y la capacidad completa de control. Una instancia ausente no se inicializa. La consulta previa sólo puede descartar. Un solicitante ocupado se rechaza sin cola. Un intento se vincula a la decisión observada al llegar y nunca se redirige a la siguiente.
2. **Tomar W.** Bajo la exclusión de admisión de MED, consumir indivisiblemente AVAILABLE(i,cierre) y dejar OCUPADO(j,titular,intento,cierre). Exigir sucesor fresco, autorización de control y ausencia de incidente. Sin confirmación positiva atribuible a esta toma no intentar G ni X. Una coincidencia posterior de identificador no concede el turno al proceso que reinició. W es una reserva de coordinación previa a la admisión de negocio.
3. **Tomar G.** Sólo el titular confirmado adquiere el control vivo de G y comprueba su AVAILABLE explícito y vigente, exactamente ligado al anterior cierre de W. Ante discordancia se conserva la denegación. Sólo tras confirmar HOLD(j) puede iniciarse el examen autorizado de X. Cualquier mutación de X sigue condicionada a B2 en su destino.
4. **Terminar X.** Separar resultado, obligaciones, fin efectivo del trabajo, retirada de capacidades, sellado y liberación de X. Una cancelación no borra trabajo emitido. Una deuda incierta se retiene. No se inventa un cierre normal para agotar un turno.
5. **Cerrar G.** Con la exclusión viva todavía vigente y sólo si procede el cierre normal, publicar AVAILABLE(j,cierre nuevo) en G. Exigir confirmación durable del destino. Después acreditar la liberación del control vivo de G y el retiro de todo trabajo previo salvo el acto final de W. Durante este intervalo W continúa OCUPADO. Nadie puede tomar G por verlo libre.
6. **Cerrar W.** La autoridad de control consume su último derecho a cerrar mediante una única decisión condicional sobre OCUPADO(j,titular,intento). Comprueba las evidencias anteriores, la vigencia, la ausencia de incidente y que no queda trabajo capaz de modificar el turno. Publica AVAILABLE(j,cierre nuevo) y extingue ese derecho conjuntamente. Nada que afecte a la seguridad puede quedar para después del punto de decisión. Sólo puede faltar la entrega de la respuesta. Si quedan un desbloqueo incierto, una tarea diferida o un recibo obligatorio por producir, W3 no se ha satisfecho.
7. **Nueva invocación.** Ante una decisión terminal auténtica y vigente sólo una solicitud distinta puede volver al paso 1. El solicitante anterior no reenvía ni termina una orden a partir de un acuse perdido. D2 queda limitado a evidencia externa y metadata permitida. Un incidente real queda sujeto a O6.

W aporta serialización exterior mientras se suelta G. La exclusión de MED para el acto final debe estar integrada en la decisión de W. Si exige otro cierre falible externo del cual depende la admisión, la composición se rechaza. Ninguna llamada de negocio, publicación de G o liberación se ejecutaría dentro de una transformación de datos de W.

## 4. Prueba por transiciones

**Base.** Se parte de un origen explícito ya acreditado y coherente en W y G, sin trabajo vivo. La existencia de bytes iniciales no demuestra esta premisa.

**Unicidad.** Ordenar dos tomas rivales contra la misma decisión por W2. La primera que publica sustituye la versión y consume AVAILABLE. La segunda ya no encuentra la versión exigida. Incluso si se procesa tras un cierre posterior, la versión original se consumió. Sin toma confirmada no hay acceso a G ni X. Esto exige versiones sin reciclaje y rechazo de trabajo diferido ajeno.

**Exclusión del hueco.** Entre la toma confirmada y la decisión terminal W sigue OCUPADO. Por W1 y W3, muerte del titular, fallo de diagnóstico, visibilidad anticipada de G o liberación del control vivo de G no habilitan a un tercero. Si el proceso se detiene antes de confirmar HOLD, tampoco el titular puede haber abierto X conforme al paso 3.

**Evidencia de cierre.** La única transición normal a AVAILABLE en W exige hechos anteriores al propio acto. En particular, la confirmación de G y su liberación ocurrieron antes de solicitar la publicación positiva. Por W4 una invalidación anterior impide ese acto. Por W5 las evidencias son atribuibles. En la historia B falta la confirmación de G, por lo que esa transición no existe. En A puede completarse. Un lector con W3 distingue las historias sin leer X. La pérdida posterior del mensaje al cliente no altera los hechos.

**Inducción.** La decisión terminal válida establece la base del próximo turno sin trabajo saliente. El resto de transiciones conserva exclusión o detiene la sucesión. El recorrido positivo es origen, toma de W, HOLD, culminación acreditada de X, confirmación y liberación de G, cierre de W, toma de una solicitud distinta. Demuestra posibilidad lógica bajo las premisas, sin garantía de tiempo, disponibilidad continua ni terminación.

**Necesidad de un punto final.** Una constancia posterior acredita hechos anteriores sólo si su producción es exclusiva y está condicionada a ellos. Su mera presencia no demuestra su propia vigencia. Si dos historias de W tienen las mismas observaciones admisibles y una exige bloqueo, ningún decisor basado en ellas puede dar paso sólo a la otra. Repetir indefinidamente el último archivo conserva esa ambigüedad. Por eso se exige una decisión autoritativa consultable en W y se deja explícitamente abierta su realización física.

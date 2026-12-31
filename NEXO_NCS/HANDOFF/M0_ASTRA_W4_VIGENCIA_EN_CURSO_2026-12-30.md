# W4 · Vigencia de la autorización de una orden en curso

Nexo NCS M0 · 30 de diciembre de 2026 · Delta de diseño sobre [ASTRA-04 §3](https://github.com/snowdenxrp/aldea-ia/blob/a3beccf3aa8bcdfc6323930e22232fc53bb7e411/NEXO_NCS/HANDOFF/M0_ASTRA_04_DICTAMEN_RELEVO_B2_B3_2026-12-30.md) · Base `a3beccf3aa8bcdfc6323930e22232fc53bb7e411`

**Dictamen.** La decisión de emitir y la de publicar pueden quedar a lados distintos de una invalidación. Para la operación en curso se obtiene una solución lógica condicionada. Cada acto aún evitable necesita conservar la vigencia hasta su propio punto de efecto. La autoridad debe poder impedirlo si la invalidación gana el orden. Un acto ya comprometido conserva su resultado y su cargo, aunque su respuesta llegue después. La decisión de admitir al sucesor se evalúa por separado.

**Límite demostrado.** Si la política permite retirar autoridad antes de que el destino pueda saberlo y el acto todavía puede publicarse durante ese intervalo, una comprobación local anterior al intervalo no garantiza W4. El tiempo de espera, el número de consultas previas y el acuse posterior no corrigen esa insuficiencia. En el expediente falta acreditar cómo se excluye ese intervalo para las decisiones reales de X y del cierre. W4 integrado permanece UNKNOWN.

Esta deducción consultiva cubre una operación interna sobre una pareja ya provisionada, en una ventana de un único MED. X custodia los datos y sus cargos, G coordina el turno, W decide el cierre exterior y Listo es la habilitación viva de W3. Permanecen P08, P05-C, O6 y TH-01 B. No se presume que exista permiso de apertura. La solución desarrolla una premisa de los modelos, sin elegir backend, crear un permiso ni cambiar su vigencia normativa.

## 1. La unidad de decisión

Para un acto concreto a se distinguen cuatro hechos.

| Hecho | Significado |
|---|---|
| E(a) | La autoridad emite una orden concreta. La orden puede seguir pendiente. |
| P(a) | Punto en que la modificación exacta queda comprometida según el contrato del destino. En un acceso protegido se trata del primer acceso efectivo. En la habilitación viva es el cambio que entrega Listo. |
| I(s) | Primera invalidación efectiva del alcance s que comprende a. La política determina su efecto. Una duda relevante obliga a suspender lo afectado. |
| R(a) | Llega un resultado atribuible, si llega. Su contenido se evalúa por hecho. |

Se exige la identidad común de raíz, instancia, ventana, titular, turno, intento, operación, fase, base y destino que corresponda. La relación de orden expresa precedencia causal o una decisión indivisible acreditada. Si el contrato exige autoridad continua durante un intervalo completo, se debe cubrir el intervalo entero. La evidencia de continuidad debe excluir pérdidas intermedias y estar disponible a tiempo para impedir cada efecto afectado. Los relojes independientes, el orden de mensajes del cliente y una fila aún provisional no fijan P. Cuando un acto se descompone en varias decisiones con efectos propios se evalúa cada una. No adelantar P al envío de la orden para acomodar una revocación posterior.

La retirada por el cliente que M clasifica como mero desistimiento después de FINAL no equivale por sí sola a I(s). Una cancelación efectiva, pérdida de autoridad, incidente o resultado requerido ausente se trata bajo la política aplicable. D4 y P05-C prevalecen si un campo necesario para liberar o readmitir es incierto. Una pérdida exclusivamente de transporte sólo se puede aislar con evidencia independiente de que todas las condiciones pertinentes ya se cumplieron y el contrato permite esa distinción. Una orden pendiente jamás obtiene una extensión por silencio.

## 2. Regla suficiente para las decisiones en curso

Para razonar sobre W4 basta distinguir, para cada acto, si todavía está pendiente, si ya quedó comprometido o si quedó imposibilitado definitivamente. Son categorías de análisis. La duda de quien observa es independiente del estado real. Se conservan las reglas vigentes de emisión, tabla y recibos.

**Cobertura por causa.** Para cada causa que pueda retirar la autorización de a, la candidata debe justificar al menos una de estas dos vías.

1. **Orden común.** El cambio de vigencia y el efecto se deciden en un orden que respeta su precedencia real y la política. La operación condicional del destino usa ese estado en el mismo acto que hace efectivo el cambio. Una invalidación ya efectiva no puede quedar en una cola detrás de ese cambio. Si los actos son concurrentes sólo se admite un desempate que la política permita y que la autoridad haga exigible.
2. **Estabilidad probada.** Una garantía independiente y aplicable excluye que esa causa surta efecto desde la comprobación válida hasta P, incluidos retrasos y trabajo delegado. Si el acto puede quedar pendiente más allá de esa garantía, se necesita impedir en destino su publicación fuera de ella. Un límite de espera del cliente no acota el momento de efecto.

Las vías pueden combinarse por causa. La vigencia debe abarcar todas en el mismo acto. La estabilidad nunca se supone por conveniencia de ingeniería. Para un origen externo con efecto previo al aviso, ordenar sólo la llegada del aviso no cumple la primera vía. Pedirle al propietario que espere, redefinir el instante de revocación o introducir un periodo de gracia cambiaría el problema. Aquí no se hace ese cambio.

**Transiciones abstractas.** Se supone que todos los destinos afectados respetan la cobertura anterior y que existe una única decisión por acto. Un veto de ventana alcanza también las continuaciones y turnos que dependan de ella. La clasificación por alcance procede de la política. Para la invalidación de un permiso retirado no hay transición ordinaria que lo restaure, aunque reaparezca el mismo valor visible. Una procedencia dudosa no se descarta como mensaje antiguo.

| Evento | Regla sobre la operación | Efecto sobre el relevo |
|---|---|---|
| Emitir | Autoridad, intención aplicable, fase, base y cobertura de costes vigentes. Registrar el trabajo y retener su peor desenlace permitido antes de entregarlo. | La emisión ocupa el turno. |
| Invalidar | Retirar emisión y todo acto afectado aún pendiente de decisión. Conservar el trabajo emitido hasta acreditar su desenlace y retirada. | Impedir cierre habilitante, toma y avance afectados, aun cuando falle el registro del incidente. |
| Publicar | En el destino, comprobar vigencia, identidad y estado exactos, consumir una sola vez la facultad de esa fase y aplicar su efecto en una decisión indivisible. En X se incluyen datos, fase, saldo y recibo. | Una publicación de X no concede por sí misma disponibilidad. |
| Recibir respuesta | Conservar únicamente lo demostrado. Una respuesta tardía puede precisar el resultado. No restaura la vigencia ni concede otra emisión. | Si persiste un incidente se mantiene la denegación. |
| Acreditar fin o retirar acceso | Distinguir fin, acuse, retirada y conciliación. Toda actuación adicional que consuma recursos o modifique estado necesita cobertura y autoridad propias. | El agotamiento de trabajo por sí solo no reclasifica un incidente. |

Cada decisión de emisión también se somete al criterio de cobertura en su punto de entrega. Que E sea válido no predetermina P. La regla de invalidar expresa la obligación del diseño. Su realización para un acto ya entregado deriva de la cobertura en destino, nunca de suponer que enviar una cancelación lo detuvo. Si la ejecución subyacente puede todavía comprometerlo sin la condición de vigencia, la regla no está implementada.

**Demostración.** Considérese la primera publicación afectada posterior a una invalidación efectiva del mismo alcance. Si la causa se cubre por orden común, la decisión debe ver el veto anterior. El predicado vigente requerido para comprometer el acto es falso. Si se cubre por estabilidad, o la causa ya hacía falsa la comprobación inicial o cayó en el intervalo que la garantía excluye. Si la garantía terminó antes del acto, la exclusión exigida al destino impide publicarlo. En todos los casos se contradice una premisa identificable. Una orden tardía no puede reutilizar un permiso consumido, ni una continuación restaurar la vigencia porque recibió un acuse.

El argumento se aplica a cada efecto con su propia base y autoridad. No requiere que X, G y W se escriban simultáneamente. Sí exige que sus órdenes sean **compatibles con una misma historia** de autoridad. Un orden local distinto en cada registro sólo basta si la unión de las precedencias, dependencias y actos de invalidación admite un orden común respetado por la ejecución. Una secuencia elegida a posteriori entre varias posibles no acredita la historia real.

**Recorrido positivo.** Bajo el origen legítimo supuesto, con autorización estable, dotación suficiente y sin incidente, la orden puede emitirse, comprometerse una vez y retirarse. Con los requisitos de M y W3 cumplidos, G y W pueden cerrar, se habilita Listo y otra solicitud autorizada puede alcanzar su HOLD. Este recorrido acredita posibilidad lógica. No garantiza plazos ni disponibilidad tras una pérdida de MED.

## 3. Construcción para la parte ordenable y sus límites

Para una causa cuya efectividad esté ya definida en la autoridad común, se puede expresar la solución mediante el estado lógico existente del acto. Sea k la identidad exacta de la decisión pendiente y s el alcance. Se consideran dos transformaciones condicionadas sobre la misma historia, sin prescribir campos físicos ni un nuevo registro.

- La decisión positiva consume la posición pendiente k si coincide el titular, todas las condiciones siguen siendo válidas y s sigue habilitado. En el mismo punto compromete el cambio exacto. Deja constancia del acto consumido y sólo permite considerar la fase siguiente bajo sus propias condiciones.
- La invalidación retira la habilitación de s en **la fase que esté vigente**. No necesita que k continúe pendiente para surtir efecto sobre el resto del alcance. Conserva los hechos ya consumados. Si la identidad o el alcance son dudosos se detiene el dominio afectado hasta resolución.

| Orden en la autoridad | Acto k | Continuación afectada |
|---|---|---|
| Invalidación primero | El predicado de la decisión positiva falla, aunque E(k) fuera anterior. | Denegada |
| Publicación primero, después invalidación | El cargo y el hecho de k se conservan. La invalidación cubre la fase ya avanzada. | Denegada |
| Orden sin acreditar o publicación incierta | Conservar la obligación y las posibilidades compatibles. | Denegada |

**Asimetría necesaria.** Un permiso positivo queda ligado a un paso exacto. Una invalidación de ventana conserva el alcance de la ventana cuando el paso cambia. Si se condicionaran ambos a que k aún fuera la fase actual, el éxito de k podría dejar sin efecto una invalidación válida para el siguiente paso. Por eso un aviso relativo a la ventana actual no se descarta sólo porque cambió el turno. Tampoco se propaga automáticamente a otra ventana una cancelación inequívocamente limitada a una orden antigua.

**Paso entre dos destinos.** Al terminar el acto en X puede continuar el cierre en G. Si I aplicada a ambos se ordena antes del compromiso de X, el primer cambio queda excluido. Si se ordena entre X y G, X conserva su efecto y G no puede cerrar normalmente. Si es posterior a G, se preservan los dos hechos y se evalúa el siguiente acto. La misma partición se aplica al pasar de G a W y de W al control vivo. Por inducción, en un tramo de actos ordenados alcanzados por una misma invalidación, los compromisos válidos sólo pueden formar un prefijo. Este paso exige que el destino sucesor esté sujeto a la vigencia original incluso si todavía no estaba activo al producirse I. Transportar sólo un recibo de éxito del predecesor no acredita esa condición.

Esta construcción resuelve el orden en el modelo para causas que comparten el punto de decisión. Un indicador de MED consultado antes de una escritura independiente deja abierta la cuestión en X. Una revocación en una fuente distinta exige probar que participa en el mismo orden o que existe la estabilidad del §2. La asignación de una causa a cualquiera de estas categorías se debe justificar con la política y las garantías de la candidata.

### Aplicación a W3

| Momento del veto aplicable | Consecuencia |
|---|---|
| Antes de decidir X, incluso tras E | Impedir el efecto pendiente. Mantener los costes posibles hasta acreditar el desenlace. |
| Después de X y antes de cerrar G | Preservar lo acreditado de X. Queda prohibido el cierre normal afectado. |
| Después de G y antes de completar W | El valor de G no habilita a otro cliente. La decisión de W necesita su propia vigencia. |
| Después del cambio interno de W y antes de Listo | Conservar la historia de W. El último paso vivo no puede habilitar al sucesor. |
| Después de Listo y antes del HOLD sucesor | El veto de ventana alcanza también una toma ya iniciada. Un HOLD enviado con desenlace incierto no habilita acceso a X. |
| Después del HOLD y antes del primer acceso | El HOLD permanece como obligación de control. El acceso al negocio requiere vigencia propia. No usar X para investigar el bloqueo. |

Si la invalidación ocurre después del primer acceso, se repite el análisis en el siguiente acto. Lo que ya se leyó o escribió no se deshace por inferencia. La prohibición de publicar un cierre tardío y la prohibición de usarlo son dos comprobaciones. Que el sucesor se detenga no prueba que se haya impedido una publicación indebida anterior.

**Fallo al guardar el incidente.** En la variante V/W3 la exclusión tras morir MED se puede apoyar en la reserva durable previa de ventana y la imposibilidad de heredar la habilitación viva. Durante la vida de MED deben quedar cerrados el acceso nuevo y las decisiones pendientes afectadas aun si falla la anotación. Si falta alguna de estas garantías, el veto lógico no basta. Un fallo del registro tampoco concede un segundo intento ni dispensa una evidencia obligatoria. Antes de confirmar la reserva inicial no se puede invocar esta demostración.

## 4. Cómo decidir un caso con evidencia parcial

**Regla de verificación deducida.** Para una única invalidación efectiva I que alcanza una serie de actos confirmados en orden P₁, …, Pₙ, sea K el conjunto de posiciones posibles de I según evidencia admisible. Una posición k significa que exactamente los primeros k actos precedieron a I. Sólo se usan hechos de orden independientes de la propiedad que se quiere demostrar. Por ejemplo, no se deduce que P ocurrió antes de I por el mero hecho de que P fue aceptado. No se necesita sincronizar relojes si el orden causal es verificable.

| Dato verificable | Consecuencia para el acto Pᵣ |
|---|---|
| r ≤ mínimo de K | El acto precedió a esta invalidación en todas las historias compatibles. |
| r > máximo de K | La invalidación fue anterior al acto en todas las historias compatibles. Si el acto requería esa vigencia, W4 queda refutada para el caso. |
| mínimo de K < r ≤ máximo de K | Hay historias compatibles a ambos lados. Orden UNKNOWN. |
| K vacío, orden incoherente o alcance sin acreditar | Evidencia incompatible o insuficiente. Suspender la conclusión y conservar STOP. |

La regla se sigue de que los actos anteriores a I forman un prefijo de la serie. Para este cálculo se admiten también historias donde se publicó indebidamente después de I, de modo que el criterio puede refutar W4 sin darla por cumplida. Es exacta si K describe todas y sólo las historias compatibles. Si sólo hay cotas exteriores, los extremos pueden certificar lo que ocurre en todos los casos, pero un intervalo abierto sólo permite concluir que falta evidencia. Una orden de resultado incierto se evalúa también en las historias donde no llegó a publicarse. No inventar P para completar la serie. Si hay varias causas se exige cobertura de todas y compatibilidad conjunta. Ante trabajo concurrente sin orden demostrado se conservan todos los órdenes posibles. El silencio de la fuente no prueba ausencia de I.

**Ejemplo de escritorio.** Se acreditan dos hechos de una misma ventana, primero una entrada J y después su linaje en C. Consta que J precedió a I. Para el linaje sólo se sabe que fue solicitado antes de I y que su respuesta positiva llegó después. Si ambas posiciones siguen siendo posibles, K = {1, 2}. La entrada J está ordenada antes de I. La persistencia del linaje puede estar confirmada y su vigencia seguir UNKNOWN. Un recibo del destino atribuible al compromiso del linaje y ordenado antes de I reduciría K a {2}. Una prueba de que I precedió al compromiso lo reduciría a {1} y refutaría la vigencia de esa publicación. Ningún caso autoriza repetir J. Este ejemplo no es un ensayo ni una observación de Nexo.

El criterio sirve para adjudicar evidencia. La prevención se exige en el momento del acto según §2. Un control posterior que únicamente descubra una violación no satisface esa exigencia.

## 5. Decisión sobre la evidencia de Nexo

| Evidencia existente | Qué resuelve | Qué sigue sin acreditar para W4 |
|---|---|---|
| PUBLICATION, B2 | La maqueta acopla comparación de titular y turno, modificación y recibo. La cancelación local anterior al commit conserva el estado en los casos documentados. | Una invalidación efectiva independiente que compita con la decisión real y siga siendo exigible al cambiar de fase. |
| NORMAL y FRESHNESS, B3 | Se distinguen cortes antes y después de la confirmación. Una referencia coincidente no concede vigencia. | En NORMAL otro proceso pudo avanzar tras un cierre confirmado del ensayo. V/W3 prohíbe heredar la ventana si muere MED. Son horizontes distintos. El ensayo no prueba la reserva de V ni W4 en R1. |
| M, W y V | Se separan emisión, retirada, habilitación final y ventana. W3 ordena la duda comunicada frente al cambio vivo. | Cobertura oportuna de cada causa, incluidos el intervalo anterior al aviso y los demás destinos. La unicidad de MED no acredita estas relaciones. |
| Crédito durable, H1 y D14 E04 | Tras J el caso documentado conserva tres revisiones de C. Hay cobertura lógica de pasos pendientes en esa maqueta. | Con I antes de LINEAGE no se emite otra orden afectada para gastar esas revisiones. Si LINEAGE ya fue emitida se aplica §2. Se cubre su desenlace posible sin duplicar cargos. Una reserva persistente no acredita vigencia. |
| P05-C, D4 y O6 | Retención ante duda, separación de hechos y revisión por incidente. | Identidad del objeto, bloqueo durable real, orden exigible en cada destino y procedimiento aplicable. Sin recuperación automática. |

**Decisión de ingeniería.** Se descarta como justificación suficiente una propuesta que sólo aporte comprobación en MED, operación posterior independiente y notificación tardía. La conclusión se mantiene aunque consulte la vigencia varias veces. Entre su última consulta y P caben dos historias idénticas para el destino, una con I efectiva y otra sin ella. Si se permite progresar en la segunda, se permite también en la primera. Por contraposición, cuando la única evidencia disponible permite ambas historias, ningún permiso positivo basado sólo en ella es seguro. La imposibilidad se limita a esa clase de propuestas y a las causas que pueden hacerse efectivas en ese intervalo. No se deduce imposibilidad general de una solución local u offline.

**Punto exacto que sigue abierto.** En la primera publicación de X que pueda seguir pendiente tras E, identificar una causa material y su alcance según política, el instante que la hace efectiva, el acto que fija el cambio en destino y la evidencia que obliga a ordenar ambos o a excluir la pérdida de vigencia hasta ese acto. Incluir qué conserva la denegación si se pierde la respuesta y falla la anotación del incidente. Si la única relación demostrable es entre E, el aviso y R, la candidata no acredita ese caso. No hace falta repetir los conteos de M ni la campaña de crédito para llegar a esa conclusión.

Se dispone así de una condición de suficiencia y un criterio de descarte de diseño. La acreditación integrada requiere también cubrir el resto de los actos, la autoridad original, el entorno y los observadores exigidos. Esta revisión no fija el instante de revocación del propietario ni lo traslada a la recepción por MED.

M0 INCOMPLETE · W4 integrado UNKNOWN · B2/B3 OPEN · D14-OP UNKNOWN · R3/O0 BLOCKING/UNKNOWN · authorization NOT_EVALUATED · protected effects STOP. Sin cambios de producto, contratos, gates o workflows. Sin ensayos nuevos ni operaciones en el dispositivo.

## Referencias y procedencia

[ASTRA-04](https://github.com/snowdenxrp/aldea-ia/blob/a3beccf3aa8bcdfc6323930e22232fc53bb7e411/NEXO_NCS/HANDOFF/M0_ASTRA_04_DICTAMEN_RELEVO_B2_B3_2026-12-30.md) se cotejó íntegro con el checkpoint remoto, blob `5e787ffe9f93b89f869446d74718cf6f8a944dd1`. Se reutilizan sus fuentes fijadas para M, W3, V, W4, H1, O6 y crédito. Las cuatro últimas referencias se consultaron en su rama histórica, commit `fbd15cd38db1943f307de1d67df23030b29e1430`. D14 residual se recuperó allí al no estar disponible en esa ruta de la base. Los resultados experimentales proceden de los informes previos.

| Referencia | Parte utilizada | Blob Git |
|---|---|---|
| [D1–D6](https://github.com/snowdenxrp/aldea-ia/blob/a3beccf3aa8bcdfc6323930e22232fc53bb7e411/NEXO_NCS/BUILD/NCS_M0_D2_P03_P04_CONTRACT_RATIFICATION_PROPOSAL_2026-11-03.md) | L234–256 | `bbea5dfba737c1bf584bc8d64b3437e491729687` |
| [P05-C](https://github.com/snowdenxrp/aldea-ia/blob/a3beccf3aa8bcdfc6323930e22232fc53bb7e411/NEXO_NCS/BUILD/NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md) | L32–46, 151–170 | `97e24c03d2c63dbab025a8a9912d788a63d9c125` |
| [O6](https://github.com/snowdenxrp/aldea-ia/blob/a3beccf3aa8bcdfc6323930e22232fc53bb7e411/NEXO_NCS/DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md) | L29–54 | `6cc5b21448abc3d31e284aebda0d1b7be3e32514` |
| [TH-01 B](https://github.com/snowdenxrp/aldea-ia/blob/a3beccf3aa8bcdfc6323930e22232fc53bb7e411/NEXO_NCS/BUILD/NCS_M0_CLAUDE_ADVERSARIAL_CLOSURE_AUDIT_2026-12-28.md) | L838–846 | `3b734f55b9688575403ee855ff90d9312caa08e4` |
| [MED-AUTH-02](https://github.com/snowdenxrp/aldea-ia/blob/a3beccf3aa8bcdfc6323930e22232fc53bb7e411/NEXO_NCS/LAB/MED_AUTORIZACION_2026-12-30/CLAUDE_ADJUDICACION.md) | temporalidad e invalidación | `c7038373105f1406963ac14fab0cb97b453b07e0` |
| [W4](https://github.com/snowdenxrp/aldea-ia/blob/a3beccf3aa8bcdfc6323930e22232fc53bb7e411/NEXO_NCS/LAB/B3_CONFIRMACION_2026-12-30/PROTOCOLO.md) | §2, L16 | `e267446f5680be2379814e2f7f9e0471a434d399` |
| [M](https://github.com/snowdenxrp/aldea-ia/blob/a3beccf3aa8bcdfc6323930e22232fc53bb7e411/NEXO_NCS/LAB/B2_MED_2026-12-30/MODELO.md) | L5–42 | `c220092a4465d64015a6ab33d244c30b262241ba` |
| [W3](https://github.com/snowdenxrp/aldea-ia/blob/a3beccf3aa8bcdfc6323930e22232fc53bb7e411/NEXO_NCS/LAB/B3_W3_2026-12-30/PROTOCOLO.md) | §§3–5 | `08bc36c427973a58e44dd9a6fb390b9c01f7cf9a` |
| [V](https://github.com/snowdenxrp/aldea-ia/blob/a3beccf3aa8bcdfc6323930e22232fc53bb7e411/NEXO_NCS/LAB/MED_VENTANA_2026-12-30/README.md) | toma y cortes | `8d7b8f463b745b1ab87fa9b8a2a9b0ae8891f621` |
| [H1](https://github.com/snowdenxrp/aldea-ia/blob/a3beccf3aa8bcdfc6323930e22232fc53bb7e411/NEXO_NCS/LAB/D14_MED_H1_2026-12-30/CRITERIO.md) | §§2–4 | `af17d26717d7bc3c99ddc053c77857064e3aac1f` |
| [Crédito](https://github.com/snowdenxrp/aldea-ia/blob/a3beccf3aa8bcdfc6323930e22232fc53bb7e411/NEXO_NCS/LAB/D14_DURABLE_CREDIT_2026-12-30/README.md) | L15–45 | `b07b2f83d151c7e704b97bf88dd7b892a05a4fd1` |
| [D14 residual](https://github.com/snowdenxrp/aldea-ia/blob/fbd15cd38db1943f307de1d67df23030b29e1430/NEXO_NCS/LAB/B2_B3_ADMISSION_2026-12-29/D14_OP_2026-12-29/RESIDUAL_DESIGN.md) | L17–39 | `a41f30fc7e18f33b3ca7f0255e2876c5f93422b8` |
| [PUBLICATION](https://github.com/snowdenxrp/aldea-ia/blob/fbd15cd38db1943f307de1d67df23030b29e1430/NEXO_NCS/LAB/B2_B3_ADMISSION_2026-12-29/PUBLICATION.md) | resultado y límites | `9094d86bd197ec93fc611d0ff3f5872dffa4c380` |
| [NORMAL](https://github.com/snowdenxrp/aldea-ia/blob/fbd15cd38db1943f307de1d67df23030b29e1430/NEXO_NCS/LAB/B2_B3_ADMISSION_2026-12-29/NORMAL.md) | L5–22 | `6daf6250cdd422f5f0dd9767f25cd83ae3e5883b` |
| [FRESHNESS](https://github.com/snowdenxrp/aldea-ia/blob/fbd15cd38db1943f307de1d67df23030b29e1430/NEXO_NCS/LAB/B2_B3_ADMISSION_2026-12-29/FRESHNESS.md) | L51–55 | `9f6cd10954b95a666c1dba04b45e24dc416ea32d` |

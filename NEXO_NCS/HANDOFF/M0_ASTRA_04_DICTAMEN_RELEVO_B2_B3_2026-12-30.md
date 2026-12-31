# ASTRA-04 · Dictamen sobre el relevo B2/B3 y la reserva D14-OP

30 de diciembre de 2026 · Base documental `055f385318b349a4bce0efb3f2c1adf7a27c1f9b` · RC5 de referencia `80534d5dfbfe862b78db4727c225aa7bc789365d`

**Resultado.** Se puede justificar la exclusión entre turnos consecutivos dentro de la ventana continua de W3, condicionada a los supuestos de §2. La correspondencia requiere distinguir la toma en curso del HOLD confirmado. La tabla M pierde esa distinción. Además, el caso límite de crédito C excluye todo cierre que necesite incrementar otra vez una revisión de negocio ya agotada. La suficiencia conjunta en el sistema real sigue sin demostrarse.

Dictamen para el encargo A §6. Análisis de propiedades, sin cambiar tabla, contrato, representación P08 ni gates. Alcance de la prueba limitado al append fresco de un paso sobre pareja provisionada, bajo raíz aprobada y durante una sola ventana legítima. La legitimidad inicial es una hipótesis pendiente según AUTH. Se reutilizan los resultados históricos.

## 1. Qué representa cada cambio de turno

M es el modelo de relevo B2. X contiene negocio, obligaciones y recibos. G coordina el turno. W conserva la decisión exterior de coordinación. W3 añade el control vivo privado del MED original. Los identificadores de fuente están al final. Se conserva el significado de las filas Z, F, A, B y S de MT. B marca el primer HOLD del sucesor. El estado R1 de M significa que ese HOLD ya fue confirmado y se distingue del entorno Android homónimo.

| Hecho en la variante W3 | Lectura en M para probar exclusión | Consecuencia |
|---|---|---|
| Terminan sellado, fin, acuse y retiro de RELEASE_X | D9 con RETIRE normal llega a Z | Sólo cabe iniciar el cierre exterior si el contrato lo admite. Una retirada cancelada DC9 llega a S. |
| FINAL solicita el cierre de G | Z pasa a F | Una cancelación anterior impide FINAL. El desistimiento tardío del cliente en F conserva F. Una duda efectiva lleva a S. |
| G se confirma y libera. W se publica y aún faltan liberaciones o retiro | Se mantiene F a efectos de disponibilidad | Ni el valor visible de G ni el de W basta para marcar A. |
| La comparación atómica final de W3 habilita Listo(i) con todas las obligaciones relevantes satisfechas | Interpretar aquí CONFIRM y el paso F a A | Se permite competir por otra solicitud dentro de la ventana. Una discrepancia no habilita. |
| Una solicitud j consume Listo(i), toma W y todavía espera la confirmación de G | Intervalo interno de NEXT, con j identificado y sin acceso a X | El permiso anterior ya se consumió. Nadie más puede tomarlo. Si hay duda, se detiene sin devolverlo. |
| El titular de j recibe confirmación durable atribuible del HOLD vigente | Se completa NEXT y se alcanza B | Sólo entonces procede el examen autorizado de X. La admisión de la misión aún depende de base, deuda, permiso y capacidad. |

**Por qué importa el intervalo.** En MT, A con NEXT da B. Considérese que la toma local tuvo éxito y el acuse de HOLD se perdió. Asignar B a la toma local afirmaría una confirmación que falta. Volver a tratar A como libre ofrecería otra vez una toma ya consumida. Para el argumento se conservan la identidad de la solicitud pendiente y el hecho de que la habilitación está gastada. Es información del estado Tomado de W3. No se agrega una fila al contrato.

La proyección a M sólo conserva el orden de **admisiones confirmadas**. Durante ese intervalo una petición rival puede recibir rechazo. No se representa ese rechazo con otro NEXT desde A, pues MT lo convertiría en éxito. Si se pretende verificar cada solicitud, rechazo y trabajo pendiente, la tabla sola resulta insuficiente. El intervalo no puede desaparecer tampoco al calcular costes. Un acuse perdido deja desconocido el resultado físico de HOLD aunque no exista admisión acreditada para proceder.

## 2. Demostración condicional del relevo

Para cada turno i fijar la misma raíz, instancia, ventana, titular, turno, operación e intento a lo largo de la prueba. En cada paso distinguir fase, base, revisión, obligación y recibo aplicables. El sucesor j tiene su propia identidad y referencia al cierre exacto de i. Para componer M con W3 se supone que la exclusión durante FINAL cubre la coordinación exterior hasta la última liberación relevante. El acuse interno de G por sí solo no satisface CONFIRM en esta lectura. Una referencia a la misma revisión numérica aislada no establece esa relación.

Premisas tomadas de M, W, B, V y X, pendientes de acreditación en destino.

1. Una sola continuidad de MED por ventana. La restricción durable de V sigue vigente independientemente de MED. Se excluyen capacidades no mediadas y restauración de habilitaciones.
2. Cada trabajo y sus auxiliares quedan atribuidos antes de emitir. Fin, acuse y retirada son veraces. El sellado excluye nuevas publicaciones de X por el turno saliente. Las publicaciones condicionan en destino titular, autoridad, autorización vigente, fase, base y cargo en un mismo acto.
3. La confirmación de G, su liberación, el cierre de W y sus últimas obligaciones falibles preceden a Listo. La habilitación se consume una sola vez. Las invalidaciones cumplen W4 en los actos afectados.
4. La dotación de control cubre desde antes de la toma hasta el último coste atribuible. Los cargos y reservas satisfacen §4. La evidencia requerida se conserva sin depender de liberar el recurso que la financia.

**Orden necesario para dos turnos normales.** El símbolo < indica precedencia acreditada, sin exigir relojes sincronizados.

    retiro final de X(i) < FINAL(i) < confirmación y liberación de G(i)
    < cierre de W(i) con último retiro acreditado < Listo(i)
    < toma única de j < W ocupado por j < HOLD confirmado de j < primer acceso a X(j)

**Base.** El primer acceso presupone un origen acreditado y una toma de ventana vigente. V sólo permite entregar la continuidad al intento propio confirmado. El primer HOLD requiere además su propia toma de turno. Si falta el origen, la prueba queda sin instancia.

**Paso.** Supóngase que j alcanza un primer acceso permitido. Por la regla de entrada de X tuvo que confirmar su HOLD. Por W y V, éste procede de una única toma del Listo anterior bajo el mismo MED. Para un turno anterior ordinario, ese Listo sólo se produjo después de retirar los accesos de i, sellar X y acabar las obligaciones de coordinación. Una acción posterior de i exigiría trabajo omitido en el retiro, una nueva emisión desde un turno cerrado o una capacidad externa. Cada posibilidad contradice una premisa identificada. Dos sucesores del mismo Listo requerirían consumir dos veces la misma habilitación. El argumento se repite sobre cada prefijo finito de turnos admitidos.

**Interrupción.** Antes de Listo falta el derecho a tomar. Entre la toma y HOLD se aplica §1. Tras HOLD sin cierre acreditado el siguiente turno sigue excluido. Al morir MED, V impide heredar el permiso incluso si W quedó legible como AVAILABLE interno. Al comparar dos historias con igual imagen durable y distinta suerte del acto vivo final, el proceso nuevo debe denegar en ambas. Para esta decisión de denegación basta acreditar la restricción durable común a ambas historias. Reconstruir el éxito de la última comparación viva sólo sería pertinente si se pretendiera transferir la ventana, caso excluido. O1/O2/O5 siguen exigiendo demostrar lectura independiente y bloqueo efectivo.

**Caso positivo y límite.** Con dos solicitudes distintas autorizadas, dotación suficiente para ambas, hechos confirmados y sin incidente, el orden descrito admite la segunda en la misma ventana. No promete progreso después de una caída. El paso B a la base del turno siguiente sólo conserva el argumento si las obligaciones sobrevivientes se incorporan a la nueva base, incluida cualquier carga que continúe entre turnos. El resultado no demuestra la identidad de un objeto afectado por cleanup.

## 3. W4 y E04 cuando una orden ya salió

Para un hecho que invalida una autorización distinguir su **efecto según la política**, el instante en que MED se entera y la publicación que aún podría ocurrir. No se presupone que coincidan. La secuencia de avisos recibidos por MED sólo acredita su propio orden. El dictamen depende de cuál de los siguientes casos respalda la evidencia.

| Relación acreditada para el acto afectado | Tratamiento |
|---|---|
| El acto quedó comprometido válidamente antes de la invalidación | Conservar el hecho y su cargo. Una respuesta tardía no lo revierte. Suspender actuaciones nuevas afectadas. |
| La invalidación efectiva precede a la decisión de publicar | Debe quedar excluida esa publicación. El trabajo emitido puede seguir consumiendo recursos previamente cubiertos hasta su terminación. |
| Se desconoce el orden, la vigencia o el resultado | Mantener UNKNOWN, retener la cobertura de los desenlaces posibles y bloquear avance afectado y relevo. No concluir que el trabajo cesó. |
| Sólo desistió el cliente después de FINAL | Aplicar M en F mientras no exista una invalidación efectiva. Si aparece una duda real, se aplica DOUBT. |

**Límite de la evidencia local.** Sean dos historias con igual información disponible al decidir una publicación. En una la autorización sigue vigente. En la otra, una invalidación ya efectiva y aplicable aún no se ha comunicado. Toda decisión fundada sólo en la información común dará el mismo resultado en ambas. Permitir en la primera permite también en la segunda. Por tanto, para acreditar a la vez publicación ordinaria y exclusión tras invalidación hace falta excluir la segunda historia con evidencia de orden o vigencia aplicable en el punto de publicación. Si ambas siguen siendo posibles, sólo la denegación común conserva la garantía para esa decisión. El argumento se aplica también al acto que habilita al sucesor. No afirma que el dispositivo haya sufrido ese incidente.

La comparación final de W3 ordena los cambios que llegan a su control. Para una publicación de X aún se necesita el vínculo con el orden efectivo en X. No se puede resolver una pérdida de vigencia anterior definiendo retrospectivamente que sólo empieza al recibir el aviso. Si una evidencia posterior desmiente una premisa, suspender también la acreditación del tramo afectado y conservar los hechos que sigan sustentados. La política real de vigencia y su aplicación permanecen UNKNOWN.

## 4. Crédito entre la última orden y el turno siguiente

**Primera conclusión verificable con C.** Después de APPEND quedan tres revisiones de Continuity y cero de Chronicle. Linaje, observación y resultado consumen las tres restantes en el guion documentado. Ambos contadores llegan a 9007199254740991. Para esa misma trayectoria, sean c y j los incrementos adicionales obligatorios de esos contadores para completar el cierre. Si se preservan los límites, se requiere c ≤ 0 y j ≤ 0. Al ser incrementos no negativos, ambos deben ser cero. Los 553 bytes pendientes de C no compran una revisión. Este razonamiento excluye extrapolar el recibo a cualquier variante que cobre una sola revisión adicional en esas condiciones.

M y FASE ya separan SEAL_X y RELEASE_X de las revisiones de negocio. El requisito numérico anterior es compatible con esa separación. Falta demostrar la capacidad y atribución de los cargos de control en el destino completo. C terminó con parada por liberación incierta. Ese recibo no recorre por sí mismo el camino hasta Listo ni el HOLD siguiente. No se afirma que RC5 haya excedido una cuota.

**Segunda conclusión.** S es terminal para la exploración de M, pero puede contener trabajo ya emitido. Incluso en una salida normal, W3 permite una entrega posterior que no influya en la seguridad. Si esa entrega consume un recurso compartido hay que conservar su coste en H1 mientras exista. Para una dimensión aditiva, al pasar al turno siguiente exigir

    ocupación ya materializada + obligaciones anteriores aún no materializadas
    + control pendiente y nuevo + demanda nueva cubierta ≤ límite aplicable

Los términos son disjuntos por obligación y recurso. Se usa la misma base, descontando una sola vez cualquier dotación protegida. Antes de HOLD se evalúa sólo con la información de control permitida y cotas conservadoras de competidores. La misión se calcula después de HOLD al conocer X. Para picos no aditivos rige el máximo conjunto de H1. Si dos desenlaces son excluyentes para un mismo cargo incierto se cubre el peor compatible. Si pueden coexistir se cubre la simultaneidad. No se suman dos veces el mismo consumo confirmado y su reserva anterior.

**Comprobación lógica del relevo contable.** Si queda una unidad de consumo futuro del turno i en un fondo con una unidad libre y j reserva esa misma unidad, los dos presupuestos aislados caben por separado. Juntos pueden exigir dos. La situación se excluye demostrando que el consumo acabó, que el fondo es independiente o que la unidad sigue descontada al decidir j. Es un ejemplo abstracto. La entrega posterior no puede alterar autoridad ni resultado. Si los altera, W3 ya excluye posponerla. El mero paso a Listo no descarga una obligación contable.

## 5. Adjudicación por proposición

Las filas remiten a la matriz D. La última columna especifica qué resultado sería incompatible con la pretensión. Una medición ausente conserva UNKNOWN.

| Proposición | Dictamen y evidencia pendiente | Condición que la refutaría |
|---|---|---|
| Control previo y cierre, A02–04 B01–02 | H1 condicional. Falta cota conjunta y custodia del margen antes de abrir X | El rechazo o el cierre necesitan crédito que sólo se obtiene después de liberar o abrir X sin admisión |
| Titular y consumo, C01–04 D01 E04 | Para la operación exacta falta acreditar vigencia y cargo indivisible en el destino de todos los escritores | Un cambio aceptado bajo otra titularidad, fase, reserva o autorización vencida |
| Relevo, B03–04 E01–02 F03 | §2 condicional para admisiones confirmadas. Falta correspondencia de órdenes, subtrabajo y retiro reales | Existe capacidad anterior todavía operante al admitir al sucesor |
| Cierre contable, D02–04 F01 F03 G01 | §4 descarta cargo adicional de revisión en el extremo de C. Falta cubrir control, recibos y residuos | Se reutiliza crédito todavía comprometido o se requiere una revisión agotada |
| Bloqueo entre procesos, E03–04 F01–02 F04 | Denegación condicional de la variante V. Faltan evidencia O1/O2/O5 y procedimiento O6 aplicable a incidentes | Un arranque hereda el permiso o la duda habilita una readmisión ordinaria |
| Identidad, C02 C04 F03 G02–03 | Independiente del relevo. Faltan atribución APP-OWNER y evidencia del objeto realmente afectado conforme P y O6 | La operación afecta un objeto diferente al atribuido |
| Resultado nativo, A04 B02 D02–03 G01 | C13-R3 mantiene la brecha de transporte. Faltan cota del productor y conservación de hechos en la cadena completa | El consumidor pierde un hecho disponible necesario o se excede la cota alegada |

## 6. Decisión de continuidad

El encargo de suficiencia de ASTRA-04 queda contestado. Las evidencias parciales no acreditan en conjunto B2/B3. El primer punto discriminante para una candidata es aportar, para una misma operación, la correspondencia entre autorización vigente, publicación en X y orden de invalidación de §3. Si la candidata sólo aporta orden de avisos locales y no excluye la historia incompatible, detener esa pretensión sin repetir la exploración de M. En paralelo, comprobar en su descripción si el cierre cabe con cero incrementos extra en el extremo de §4. Si exige alguno, el recibo C deja de respaldar esa variante en dicho extremo.

Sobrevive la obligación separada de acreditar con otro proceso la restricción durable de ventana antes de acceso de negocio. Ningún hecho obtenido sólo de la maqueta Linux o de una respuesta de MED acredita esa observación en R1. Se preservan P08 con alta separada, O6 por incidente, TH-01 B y los límites de observación. No se elige motor ni se concede permiso de ventana.

M0 INCOMPLETE · B2/B3 OPEN · D14-OP y MED UNKNOWN · R3/O0 BLOCKING/UNKNOWN · authorization NOT_EVALUATED · protected effects STOP. Análisis exclusivamente documental. Sin ejecución de Nexo, ensayos, CI solicitado, cambios de producto, contratos o gates.

## Fuentes fijadas en la base

A reúne el encargo y las precedencias. P, P5 y O6 conservan la autoridad de las decisiones del propietario. O registra los criterios de aceptación. Las propuestas de laboratorio se usan dentro de su alcance. Los enlaces fijan el contenido consultado en esta rama.

| Ref. | Documento y tramo pertinente | Blob Git |
|---|---|---|
| A | [HANDOFF/M0_ASTRA_04_B2_B3_COMPOSITION_ADJUDICATION_2026-12-30.md](https://github.com/snowdenxrp/aldea-ia/blob/055f385318b349a4bce0efb3f2c1adf7a27c1f9b/NEXO_NCS/HANDOFF/M0_ASTRA_04_B2_B3_COMPOSITION_ADJUDICATION_2026-12-30.md) §§2–6 | `f1593e8010664301db8794481687fd4de6156c8e` |
| M | [LAB/B2_MED_2026-12-30/MODELO.md](https://github.com/snowdenxrp/aldea-ia/blob/055f385318b349a4bce0efb3f2c1adf7a27c1f9b/NEXO_NCS/LAB/B2_MED_2026-12-30/MODELO.md) L5–42 | `c220092a4465d64015a6ab33d244c30b262241ba` |
| MT | [LAB/B2_MED_2026-12-30/TRANSICIONES.tsv](https://github.com/snowdenxrp/aldea-ia/blob/055f385318b349a4bce0efb3f2c1adf7a27c1f9b/NEXO_NCS/LAB/B2_MED_2026-12-30/TRANSICIONES.tsv) filas Z, F, A, B, S, D9 y DC9 | `c88aa44e7f26015639a2b15769f237e5d48af62b` |
| W | [LAB/B3_W3_2026-12-30/PROTOCOLO.md](https://github.com/snowdenxrp/aldea-ia/blob/055f385318b349a4bce0efb3f2c1adf7a27c1f9b/NEXO_NCS/LAB/B3_W3_2026-12-30/PROTOCOLO.md) §§2–5 | `08bc36c427973a58e44dd9a6fb390b9c01f7cf9a` |
| WC | [LAB/B3_W3_2026-12-30/CORTES.md](https://github.com/snowdenxrp/aldea-ia/blob/055f385318b349a4bce0efb3f2c1adf7a27c1f9b/NEXO_NCS/LAB/B3_W3_2026-12-30/CORTES.md) cortes 02–14 | `c218bd492811655bc36568133d3dc7a0cc456813` |
| V | [LAB/MED_VENTANA_2026-12-30/README.md](https://github.com/snowdenxrp/aldea-ia/blob/055f385318b349a4bce0efb3f2c1adf7a27c1f9b/NEXO_NCS/LAB/MED_VENTANA_2026-12-30/README.md) toma y cortes | `8d7b8f463b745b1ab87fa9b8a2a9b0ae8891f621` |
| B | [LAB/B3_CONFIRMACION_2026-12-30/PROTOCOLO.md](https://github.com/snowdenxrp/aldea-ia/blob/055f385318b349a4bce0efb3f2c1adf7a27c1f9b/NEXO_NCS/LAB/B3_CONFIRMACION_2026-12-30/PROTOCOLO.md) W1–W5 | `e267446f5680be2379814e2f7f9e0471a434d399` |
| X | [LAB/AUTHORITY_01_2026-12-30/README.md](https://github.com/snowdenxrp/aldea-ia/blob/055f385318b349a4bce0efb3f2c1adf7a27c1f9b/NEXO_NCS/LAB/AUTHORITY_01_2026-12-30/README.md) L34–52 | `ab38d657dc65588d5f800642acdc97859b075dfe` |
| H1 | [LAB/D14_MED_H1_2026-12-30/CRITERIO.md](https://github.com/snowdenxrp/aldea-ia/blob/055f385318b349a4bce0efb3f2c1adf7a27c1f9b/NEXO_NCS/LAB/D14_MED_H1_2026-12-30/CRITERIO.md) §§1–4 | `af17d26717d7bc3c99ddc053c77857064e3aac1f` |
| FASE | [LAB/D14_MED_H1_2026-12-30/FASES.md](https://github.com/snowdenxrp/aldea-ia/blob/055f385318b349a4bce0efb3f2c1adf7a27c1f9b/NEXO_NCS/LAB/D14_MED_H1_2026-12-30/FASES.md) SEAL_X, RELEASE_X y relevo | `cf01dfdcca73fbf396156a37c71b90e05cf8f572` |
| CR | [LAB/D14_DURABLE_CREDIT_2026-12-30/README.md](https://github.com/snowdenxrp/aldea-ia/blob/055f385318b349a4bce0efb3f2c1adf7a27c1f9b/NEXO_NCS/LAB/D14_DURABLE_CREDIT_2026-12-30/README.md) L15–45 | `b07b2f83d151c7e704b97bf88dd7b892a05a4fd1` |
| D | [LAB/D14_MED_04_2026-12-30/MATRIZ.md](https://github.com/snowdenxrp/aldea-ia/blob/055f385318b349a4bce0efb3f2c1adf7a27c1f9b/NEXO_NCS/LAB/D14_MED_04_2026-12-30/MATRIZ.md) L1–34 | `bb23138376716561d8af3240466f91a2cff3e50e` |
| P | [DECISIONS/NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md](https://github.com/snowdenxrp/aldea-ia/blob/055f385318b349a4bce0efb3f2c1adf7a27c1f9b/NEXO_NCS/DECISIONS/NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md) §§1–5 | `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94` |
| P5 | [BUILD/NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md](https://github.com/snowdenxrp/aldea-ia/blob/055f385318b349a4bce0efb3f2c1adf7a27c1f9b/NEXO_NCS/BUILD/NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md) L151–170 | `97e24c03d2c63dbab025a8a9912d788a63d9c125` |
| O6 | [DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md](https://github.com/snowdenxrp/aldea-ia/blob/055f385318b349a4bce0efb3f2c1adf7a27c1f9b/NEXO_NCS/DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md) L29–54 | `6cc5b21448abc3d31e284aebda0d1b7be3e32514` |
| O | [BUILD/NCS_M0_D2_P05_P07_O1_O9_VERIFICATION_MATRIX_2026-11-25_RECONCILED_2026-11-26.md](https://github.com/snowdenxrp/aldea-ia/blob/055f385318b349a4bce0efb3f2c1adf7a27c1f9b/NEXO_NCS/BUILD/NCS_M0_D2_P05_P07_O1_O9_VERIFICATION_MATRIX_2026-11-25_RECONCILED_2026-11-26.md) L20–45 | `44559bd80a6872cdc0a6a4621953de0d7facba6b` |
| P8 | [HANDOFF/M0_BLOCKERS_01_DOCUMENTARY_DELTA_2026-12-30.md](https://github.com/snowdenxrp/aldea-ia/blob/055f385318b349a4bce0efb3f2c1adf7a27c1f9b/NEXO_NCS/HANDOFF/M0_BLOCKERS_01_DOCUMENTARY_DELTA_2026-12-30.md) L1–9 | `975cbd006cd704dbb348ff62d2410c004b8c8f1a` |
| AUTH | [LAB/MED_AUTORIZACION_2026-12-30/README.md](https://github.com/snowdenxrp/aldea-ia/blob/055f385318b349a4bce0efb3f2c1adf7a27c1f9b/NEXO_NCS/LAB/MED_AUTORIZACION_2026-12-30/README.md) matriz de aceptación | `c69f1c3ef28c722ff5b4ef46af0fe1ef68e89800` |

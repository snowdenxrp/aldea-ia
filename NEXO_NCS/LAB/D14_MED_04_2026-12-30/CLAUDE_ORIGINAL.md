# D14-MED-02: composición de garantías MED y D14-OP

Informe completo. Revisión conceptual independiente. 30 de diciembre de 2026.
No se consultó GitHub, no se ejecutó código, no se modificaron contratos y no se repitieron investigaciones anteriores.

**Origen:** **[S]** expediente. **[Dot]** evidencia documental aportada por Dot, no verificada por mí. **[GPT]** precisiones y propuesta de GPT. **[D]** deducción propia.

**Clases:**

- **DEMONSTRATED-ABSTRACT (DA):** se sigue de las definiciones; no afirma nada del sistema real.
- **CONDITIONAL (C):** depende de premisas no acreditadas.
- **NOT-DEMONSTRATED (ND):** falta la prueba.
- **UNKNOWN (U):** falta evidencia sobre un hecho.

---

## 0. Veredicto

**Composición integrada: NOT-DEMONSTRATED. Sistema real: UNKNOWN. No hay PASS.**

- Las garantías locales no implican la garantía integrada (§4.1). [GPT] lo acepta preliminarmente.
- [Dot] no halló contradicciones normativas directas, sino brechas de alcance y composición. [D] Coincide con mi lectura. La ausencia de contradicción no demuestra compatibilidad.
- [D] H1 muestra que el modelo B2-MED no cubre la apertura de la operación: empieza cuando HOLD ya está confirmado.
- [D] Corrijo mi versión anterior en dos puntos: exigía autoridad vigente para **todo consumo** (demasiado fuerte ante órdenes ya emitidas) y mezclaba cierre de ejecución con cierre de autoridad.

Se mantienen: M0 INCOMPLETE, Authorization NOT_EVALUATED, Protected effects STOP, B2 OPEN, B3 OPEN, MED integrado UNKNOWN, D14-OP UNKNOWN, R3/O0 BLOCKING/UNKNOWN, DOT-T01 NOT-RUN.

---

## 1. Propiedad global

### 1.1 Mi formulación

[D] Hipótesis analítica **G**, no ratificada. Distingue **emitir** una acción nueva de **consumir** por una orden ya emitida.

**G1. Emisión.** Toda acción nueva que pueda consumir recursos o crear obligaciones, incluidas las de observación, registro, cierre y relevo, solo se emite si en ese instante:

1. está ligada a una operación identificada y a sus obligaciones;
2. quien la emite tiene autoridad exclusiva vigente que la cubre;
3. existe autorización de consumo vigente para ella;
4. la suficiencia está acreditada para todo su consumo posible, en cada dimensión aplicable, con estados intermedios y cierre incluidos.

**G2. Conservación.** Toda obligación existente sigue contabilizada, sin duplicarse, hasta su descargo o reclasificación acreditados. STOP, suspensión, cancelación y relevo no la eliminan.

**G3. Límite.** En todo estado alcanzable, incluidos los intermedios, y contando lo que consuman órdenes ya emitidas: T(d) ≤ L(d), y para costes no aditivos C(d,s) ≤ Φ(d,s) ≤ L(d).

**G4. Incertidumbre.** La incertidumbre material suspende las acciones nuevas afectadas. Si no puede descartarse que una acción esté afectada, se trata como afectada. Observar un desenlace no autoriza consumo adicional.

**G5. Apertura, relevo y liberación.** La apertura exige suficiencia inicial y, según el diseño residual, espacio y turno preasignados antes de HOLD. El relevo exige las condiciones acreditadas de MED. La liberación contable exige el descargo acreditado de esa obligación.

**Alcance:** G es safety. No afirma terminación ni disponibilidad. Vale bajo premisas verdaderas, no solo registradas. Si una orden pendiente carece de cota acreditada, G3 no puede establecerse: suspender nuevas acciones no basta para acotarla.

### 1.2 Comparación con la candidata de GPT

[D] La candidata acierta en limitarse a **acciones nuevas** y a las **afectadas**, y en conservar las obligaciones. En esos puntos mejora mi versión anterior.

| Aspecto | Candidata GPT | Insuficiencia | Corrección mínima |
|---|---|---|---|
| Consumo ya emitido | Solo regula acciones nuevas | Un consumo pendiente podría rebasar L sin violar la formulación | Añadir un invariante sobre todos los estados (G3) |
| Autoridad | "Autoridad vigente" | No exige exclusividad ni cobertura de esa acción | "Autoridad exclusiva vigente que la cubra" |
| Autorización | No aparece | Autoridad y contabilidad correctas no equivalen a permiso de consumo | Añadir autorización vigente |
| Enlace | Operación identificada y obligaciones contabilizadas | No dice que sean de la misma operación | "Y a sus obligaciones" |
| Suficiencia | "Durante su transición" | Puede leerse como el instante de emisión, sin el consumo posterior | Cubrir todo el consumo posible y su cierre |
| Apertura | No aparece | [Dot, H1] Queda fuera la preasignación previa a HOLD | Añadir condición de apertura |
| Relevo y liberación | "Sus respectivas condiciones" | Es vacía mientras no se enumeren | Nombrarlas o remitir a una definición cerrada |
| Alcance de la suspensión | "Afectadas" | Sin regla para la duda | La duda cuenta como afectada |

Frente a G(a) y G(b) de mi informe anterior, las reemplaza G1 más G3: una orden ya emitida puede seguir consumiendo tras una suspensión; no habilita órdenes nuevas y su consumo debe estar cubierto.

---

## 2. Premisas compartidas

| ID | Premisa | Si falta | Relación |
|---|---|---|---|
| S1 | Identidad común de titular, operación, instancia de relevo, reserva y obligación | Cada modelo acierta sobre objetos distintos | P1, P2 |
| S2 | El retiro de capacidades cubre todo origen de acciones que D14-OP contabiliza | Relevo formal con actividad residual | P2, P5 |
| S3 | El relevo no borra U, Q, R ni K, ni reinicia L | El sucesor hereda margen ficticio | P3, P6 |
| S4 | Autoridad, contabilidad, evidencia y emisión admiten un orden coherente común | Se decide con datos ya no vigentes | P7 |
| S5 | Cada uso de "cierre" declara cuál es | Un cierre se toma como prueba de otro | P6 |
| S6 | "Acreditado" no se confunde con "verdadero" | La garantía vale sobre registros, no sobre hechos | P8, P10 |
| S7 | La invalidación de una evidencia alcanza a ambos modelos | Uno suspende y el otro permite | P10 |
| S8 | UNKNOWN no se convierte en permiso al pasar de un modelo a otro | La composición debilita sus partes | P10 |
| S9 | El estado inicial compuesto comienza antes de HOLD | La apertura queda sin demostrar | P1, P4 |
| S10 | Hay correspondencia declarada entre magnitudes modeladas y límites aplicables | Un resultado se atribuye a un límite que no midió | P3, P9 |
| S11 | Se distingue acción nueva de orden ya emitida | STOP se interpreta como terminación | P5, P6 |

[S] MED condiciona el relevo a publicador único, evidencia auténtica de terminación, retiro efectivo de capacidades y cierre acreditado. [D] La composición hereda las cuatro.

### 2.1 Efecto de la evidencia de Dot

- **H1 (apertura).** [Dot] El diseño residual exige espacio y turno preasignados antes de HOLD; B2-MED empieza con HOLD confirmado. [D] Los resultados de MED se limitan a lo que ocurre desde ese punto. No acreditan la suficiencia de la apertura ni del registro del cierre. Una preasignación retiene recursos; no concede autorización.
- **H2 (universos).** [Dot] Diez límites ratificados y trece magnitudes experimentales no tienen equivalencia automática. [D] Ningún resultado del laboratorio se transfiere a un límite ratificado sin correspondencia justificada, y cada límite aplicable necesita cobertura propia.
- **H3 (STOP).** [Dot] STOP no prueba que una orden anterior terminó; el saldo retenido no autoriza órdenes nuevas; observar no es autorizar consumo. [D] STOP no es cierre de ejecución. El coste de observar, si existe, necesita cobertura y autorización propias.

---

## 3. Autorización, suficiencia y cierres

### 3.1 Propiedades que no deben sustituirse

| No implica | Estado testigo abstracto |
|---|---|
| Reserva retenida ⇏ suficiencia | La reserva sigue registrada y nueva evidencia refuta la cota Q |
| Reserva retenida ⇏ autorización | [S] La reserva contable no equivale a autorización |
| Suficiencia ⇏ autorización | El balance cabe en L, pero quien solicita no es el titular |
| Autoridad ⇏ autorización de consumo | Hay titular exclusivo y falta una cota |
| Suficiencia ⇏ cierre | Hay margen y la orden anterior sigue pendiente |

### 3.2 Cuatro cierres

[GPT] Ninguno implica automáticamente los demás. [D] Definiciones de trabajo:

- **CE, ejecución:** lo ya emitido alcanzó un desenlace y no seguirá ejecutándose.
- **CA, autoridad:** el titular anterior no puede emitir acciones nuevas.
- **CC, contable:** las obligaciones están cuantificadas, descargadas o reclasificadas con acreditación.
- **CD, durable:** el registro de un cierre persiste ante las fallas consideradas.

| Se tiene | No basta para | Testigo |
|---|---|---|
| CE | CA, CC, CD | Terminó la orden; el titular aún puede emitir, quedan costes por cuantificar o el registro no persiste |
| CA | CE, CC, CD | Se retiró la autoridad y una orden previa sigue en curso (H3) |
| CC | CE, CA, CD | Se cargó la cota completa como consumo mientras la orden sigue pendiente, sin retirar autoridad ni asegurar el registro |
| CD | CE, CA, CC | Persiste el registro de un cierre parcial o de otra clase |

El testigo de CC depende de admitir un cargo conservador antes de terminar. Si un contrato exige CE para declarar CC, la implicación existe por definición y debe declararse.

[D] **Precisión sobre CD:** la durabilidad califica a un registro. Conviene escribir CD(CE), CD(CA) o CD(CC). Un "cierre durable" sin objeto es ambiguo; si significara los tres juntos, implicaría a los demás por definición. Además, persistir no hace verdadero lo registrado.

[D] Las premisas de MED mencionan terminación (cercana a CE) y retiro de capacidades (cercano a CA). El "cierre acreditado" no queda especificado en el expediente, y no aparece en ellas el descargo contable. [S] La persistencia de indisponibilidad sigue UNKNOWN.

---

## 4. Dependencias y circularidades

### 4.1 Por qué lo local no basta

[D] Contramodelo: B es el único titular legítimo (MED se cumple). Existe una reserva válida de la operación de A y T ≤ L (D14-OP se cumple). Un paso de B se admite contra la reserva de A. Ambas propiedades locales son verdaderas y G1 es falsa. Refuta la inferencia; no afirma que Nexo permita ese paso.

### 4.2 Esquema inductivo

[D] Sea I = I_MED ∧ I_D14 ∧ J, con J como invariante de enlace (S1 a S11). Si el estado inicial compuesto cumple I, cada transición atómica compuesta y sus estados intermedios preservan I, e I implica G, entonces G vale en toda ejecución del modelo. La regla es **DA**; su aplicación es **C**, porque faltan las transiciones y J.

Las pruebas separadas solo se transfieren si se demuestra que un modelo no altera variables ni premisas de las que depende el otro.

### 4.3 Circularidades

[GPT] Se clasifican **CONDITIONAL** mientras no haya evidencia de que se materializan. [D] Acepto: la estructura es condicional y su presencia en el sistema real, desconocida.

| Ciclo | Cadena | Clase |
|---|---|---|
| Recursos para cerrar | Relevar exige cierre; cerrar o registrar consume; consumir exige suficiencia; liberar margen exige cierre | C |
| Autoridad para aclarar | La incertidumbre suspende la autorización; solo una acción autorizada produciría la evidencia que la resuelve | C |
| Justificación circular | La suficiencia supone terminación, y la terminación se infiere de que el balance no muestra consumo | C como situación; el argumento no es válido |

[Dot, H1] La preasignación de espacio y turno antes de HOLD puede evitar el primer ciclo si cubre todo el coste del cierre y su registro. [D] No resuelve por sí sola la autorización para usarla. Que el diseño la exija no acredita que se cumpla.

[D] Para excluir la circularidad lógica, las acreditaciones necesitan un orden bien fundado: ninguna depende, directa o indirectamente, de lo que pretende probar. Un bloqueo que conserve STOP no viola safety, pero impide afirmar progreso. No se propone recuperación automática.

### 4.4 Evidencia tardía

[S] Evidencia nueva puede invalidar acreditaciones. [D] Suspender entonces protege acciones futuras, pero no deshace consumos ni efectos ya producidos.

---

## 5. Matriz de obligaciones de composición

| ID | Obligación de prueba | Se refuta con | Estado |
|---|---|---|---|
| O1 | Correspondencia de estados e identidades | Objetos sin correspondencia o ambiguos | ND |
| O2 | El retiro de capacidades cubre todo origen de acciones nuevas | Una emisión del titular relevado | ND; hecho U |
| O3 | El relevo conserva U, Q, R, K y L | T baja por relevo sin descargo | ND |
| O4 | Trabajo residual y repetición se cuentan como obligaciones distintas | Una partida para dos consumos posibles | ND |
| O5 | Costes de relevo, observación, verificación y registro cubiertos una vez | Un coste fuera de la contabilidad o de Φ | ND |
| O6 | Φ cubre estados conjuntos e intermedios | Estado alcanzable con C > Φ | ND |
| O7 | Autoridad, autorización y suficiencia siguen vigentes al emitir | Cambio entre la decisión y la emisión | ND; hecho U |
| O8 | Relaciones entre CE, CA, CC y CD | Un cierre usado como prueba de otro sin premisa | ND |
| O9 | La invalidación se propaga a ambos | Acción permitida sobre una premisa refutada | ND |
| O10 | La apertura cumple suficiencia y preasignación antes de HOLD | HOLD sin espacio, turno o margen de cierre | ND; hecho U |
| O11 | Toda transición compuesta preserva I, con fallas y cancelaciones | Un paso o punto intermedio que rompa I | ND |
| O12 | Orden bien fundado de acreditaciones | Un ciclo de evidencia | ND |
| O13 | Correspondencia entre magnitudes y límites ratificados | Un límite sin cobertura o una equivalencia sin prueba | ND |
| O14 | El consumo de órdenes pendientes está acotado tras STOP o suspensión | Una orden pendiente sin cota o que la exceda | ND; hecho U |

[S] Las 73 posiciones de cancelación pertenecen al modelo MED. [D] No acreditan el comportamiento de las obligaciones de D14-OP en ellas.

---

## 6. Condiciones mínimas de aceptación

[D] Son propuestas; no modifican gates ni contratos.

**Nivel 1: composición abstracta**

1. G y los cuatro cierres definidos sin ambigüedad.
2. Sistema compuesto desde antes de HOLD, con transiciones y estados intermedios.
3. O1 a O14 demostradas sobre ese sistema, con premisas enumeradas. O13 puede limitarse al alcance declarado de dimensiones.
4. Revisión independiente con todo contraejemplo resuelto.

Resultado máximo: garantía abstracta **CONDITIONAL**.

**Nivel 2: garantía integrada**

1. Nivel 1 aceptado.
2. P1 a P10 y las premisas de MED acreditadas en el sistema real.
3. Correspondencia demostrada entre sistema y modelo, incluidos los límites ratificados.
4. Observación independiente de exclusividad efectiva y persistencia de indisponibilidad.
5. Supuestos, alcance y condiciones de invalidación declarados.

La promoción de estados requiere la autoridad correspondiente; este informe no la concede.

**Resultado matemático frente a garantía integrada:** el primero dice "si las premisas valen, G se cumple". La segunda debe mostrar además que las premisas valen en el sistema real, con evidencia vigente.

---

## 7. Información faltante

1. Ratificación, corrección o rechazo de una propiedad global.
2. Variables y transiciones de ambos modelos.
3. Definiciones contractuales de autoridad, autorización, relevo y cada cierre.
4. Qué comprenden "espacio" y "turno", cuánto se preasigna y si incluye observar y registrar.
5. Cómo pasa el sistema de la preasignación a HOLD confirmado.
6. Correspondencia entre los diez límites, las trece magnitudes y las dimensiones del invariante.
7. Qué órdenes pueden quedar pendientes tras STOP y qué cota tiene cada una.
8. Bajo qué autorización se observan desenlaces y con qué recursos.
9. Qué orden común abarca autoridad, contabilidad y emisión.
10. Quién produce y verifica la evidencia, y con qué independencia.
11. Modelo de fallas que da sentido a "durable".
12. Tratamiento de efectos ya producidos cuando se invalida su acreditación.

---

## 8. Clasificación de conclusiones

| # | Conclusión | Clase |
|---|---|---|
| 1 | Las propiedades locales no implican G sin enlace | DA |
| 2 | Regla de inducción para el sistema compuesto | DA |
| 3 | Su aplicación a MED con D14-OP | C |
| 4 | G es una formulación adecuada del objetivo | C (requiere ratificación) |
| 5 | La candidata de GPT, tal como está, no acota el consumo ya emitido | DA |
| 6 | Reserva, suficiencia, autoridad y autorización no se sustituyen | DA |
| 7 | CE, CA, CC y CD no se implican sin premisa o definición adicional | DA |
| 8 | Equivalencia del "cierre" entre MED y D14-OP | ND |
| 9 | El relevo en MED garantiza terminación y retiro de autoridad | C |
| 10 | MED no demuestra la suficiencia de su apertura, dado H1 | DA sobre la evidencia de Dot |
| 11 | Equivalencia entre límites ratificados y magnitudes experimentales | ND |
| 12 | STOP no acredita cierre de ejecución | DA (coincide con H3) |
| 13 | Ciclos de dependencia | C; materialización U |
| 14 | La evidencia tardía no deshace efectos | DA |
| 15 | Cumplimiento de O1 a O14 | ND |
| 16 | P1 a P10, exclusividad, persistencia y observación independiente | U |
| 17 | Terminación y disponibilidad | ND |
| 18 | Garantía integrada MED + D14-OP | ND |

**Límite:** análisis sobre descripciones resumidas y sobre H1–H3 tal como se reportaron. No verifica fuentes, modelos ni demostraciones anteriores.

M0 INCOMPLETE. D14-OP UNKNOWN. Authorization NOT_EVALUATED. Protected effects STOP.

SEGURO PRIMERO, PODEROSO DESPUÉS.

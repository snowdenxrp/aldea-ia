# ASTRA-04 · B2/B3 — Conciliación de alcance y condiciones de aceptación

Fecha local 2026-12-30. Base 69243362fb5d89934dd20580a936b0d5d9336010. RC5 80534d5dfbfe862b78db4727c225aa7bc789365d. Dictamen documental consultivo, sin nueva ratificación ni selección de tecnología.

## 1. Fuentes cotejadas en la base

Rutas relativas a NEXO_NCS; cada blob identifica el contenido leído.

| ID | Ruta | Blob |
|---|---|---|
| M | LAB/B2_MED_2026-12-30/MODELO.md | c220092a4465d64015a6ab33d244c30b262241ba |
| G | LAB/B2_B3_G_2026-12-30/README.md | 9dd617aeb67b6950ce2810e493f2ca3f81586f6c |
| B | LAB/B3_CONFIRMACION_2026-12-30/README.md | c54e7904c2a54dfbb4f81cd99bf4e0cede677448 |
| W | LAB/B3_W3_2026-12-30/README.md | dc08edb197dabc80a1f13c320bb5078bed9a9aee |
| V | LAB/MED_VENTANA_2026-12-30/README.md | 8d7b8f463b745b1ab87fa9b8a2a9b0ae8891f621 |
| A | LAB/AUTHORITY_01_2026-12-30/README.md | ab38d657dc65588d5f800642acdc97859b075dfe |
| C | LAB/D14_DURABLE_CREDIT_2026-12-30/README.md | b07b2f83d151c7e704b97bf88dd7b892a05a4fd1 |
| D | LAB/D14_MED_04_2026-12-30/MATRIZ.md | bb23138376716561d8af3240466f91a2cff3e50e |
| P | BUILD/NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md L151–170 | 97e24c03d2c63dbab025a8a9912d788a63d9c125 |
| O | DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md D2–D4 | 6cc5b21448abc3d31e284aebda0d1b7be3e32514 |
| N | BUILD/NCS_M0_B2_B3_CANDIDATE_SUFFICIENCY_REVIEW_2026-11-28.md §§1–6 | d3abeec5da15e8d8d46d7c59aae853c3fc1b2bfd |
| U | LAB/MED_AUTORIZACION_2026-12-30/CONSOLIDACION_MED_AUTH_01_04.md | c9af5c41c46b6faeceb40ea733d69c28646301c9 |
| H | HANDOFF/M0_BLOCKERS_01_DOCUMENTARY_DELTA_2026-12-30.md | 975cbd006cd704dbb348ff62d2410c004b8c8f1a |
| S | HANDOFF/M0_ASTRA_SELECTIVE_ESCALATION_PREPARATION_2026-12-30.md | 9e8eeac691b508c68af7af06d70da8041c9e8232 |

P/O son decisiones ratificadas. A/G/B/W/V/M son propuestas o demostraciones condicionadas de modelos, no reemplazos normativos. C es evidencia experimental previamente registrada; D/H/S son índices/adjudicaciones. No se vuelven a contar estados, medir tamaños, consultar documentación de tecnologías o ejecutar recibos.

## 2. Conciliación de los ámbitos de cierre

B describe una constancia que permitiría evaluar cierre normal desde otro proceso bajo premisas. W y V restringen la variante posterior a una ventana continua, sin herencia de habilitación al morir MED. No hay contradicción normativa: son propuestas de alcance distinto. Sí sería una extrapolación inválida afirmar que W/V demuestran el relevo entre dos MED. B3 exige además evidencia durable independiente fuera del proceso, conforme P/O/N. Que un nuevo proceso nazca cerrado es una decisión de seguridad del modelo; no acredita por sí sola la persistencia real de indisponibilidad.

| Situación de alcance | Conclusión conservada | Lo que no se ha acreditado |
|---|---|---|
| Turno sucesor en la misma ventana continua | M/W: relevo y orden de cierre condicionados | Exclusividad, cobertura de tareas, autenticidad de evidencias |
| Pérdida del cliente | M: no prueba fin de trabajo emitido | Resultado y retirada real, reserva hasta conciliación |
| Terminación de MED | W/V: control vivo no heredable en el diseño | Indisponibilidad durable observada y exigible por otro proceso |
| Nueva ventana después de cierre limpio | V excluye esa apertura de su demostración | Autorización original vigente y condiciones aplicables |
| Incidente sin resolución | P/O: retención y decisión manual por incidente | Procedimiento concreto y enforcement; ninguna recuperación automática aprobada |

La posibilidad de abrir otra ventana normal y la resolución de un incidente son proposiciones distintas. O6 no concede una autorización normal de apertura. V no acredita el origen del permiso supuesto. No se deduce que el propietario deba ratificar otra vez P05-C/O6 o TH-01 B.

## 3. Obligaciones comunes con D14-OP (IDs existentes)

| Frente | Filas D | Evidencia conservada | Residual no transferible |
|---|---|---|---|
| Suficiencia antes del primer HOLD | A02 A03 A04 B01 B02 | G: geometría lógica bajo premisas; H1 | Capacidad de control y costes transitorios aplicables, deuda y límites reales |
| Autoridad vigente de cada operación | C01 C02 C03 C04 D01 E04 | M y A: alcance de publicación condicional; C: maqueta cooperativa | Autoridad común aplicada y cobertura independiente del universo declarado |
| Fin de trabajo y retiro | B03 B04 E01 E02 F03 | M: 77 estados/459 aristas históricos; W: orden condicional | Correspondencia de todas las obligaciones reales y cota de trabajo pendiente |
| Evidencia de cierre y obligación contable | D02 D03 D04 F01 F03 G01 | B/W/C: resultados acotados y distinción persistencia/liberación | Evidencia independiente de cierre efectivo y cargos exactos; ningún recibo parcial equivale al cierre completo |
| Bloqueo entre procesos y resolución | E03 E04 F01 F02 F04 | P/O: política; V/W: no herencia condicional | Persistencia real de indisponibilidad y procedimiento de incidente aprobado |
| Identidad del objeto protegido | C02 C04 F03 G02 G03 | O D3/D4 y N: requisito independiente | APP-OWNER y objeto real acreditados; relevo lógico no demuestra cleanup seguro |
| Resultados y límites nativos | A04 B02 D02 D03 G01 | C: marcador acotado experimental; H: delta C13-R3 | Cota completa del productor, separación de hechos y compatibilidad del consumidor |

## 4. Cierre de la revisión de composición (no de B2/B3)

Distinguir cuatro preguntas de aceptación: ejecución efectivamente terminada; autoridad efectivamente retirada; obligaciones contables conciliadas; disponibilidad vigente acreditada. Una respuesta favorable a cualquiera no acredita las demás. La sola reserva no establece autorización. Una orden ya emitida cuyo resultado se desconoce mantiene obligaciones; no se presume nueva autorización ni resolución por silencio. Tampoco se exige evidencia de cierre de una futura orden como premisa previa de apertura: se exige que las obligaciones y condiciones de cierre estén cubiertas antes de admitir, y evidencia del cierre cuando corresponda.

Estas distinciones concilian los resultados de M/W/V, P/O y D, sin inventar una transición productiva. El balance de los recursos dentro del modelo y la exclusividad del relevo son garantías diferentes. Ambas pueden ser condicionalmente correctas sin que se haya acreditado la identidad común de la operación, la vigencia y el alcance del sistema integrado. Clasificación: conciliación DOCUMENTED; composición integrada UNKNOWN. Finitud numérica no implica terminación ni disponibilidad indefinida.

## 5. Frontera de representación P08 (sin decisión nueva)

A §5 deja indicada una condición: representar C/J en un dominio transaccional conjunto con JSON como proyecciones puede cambiar la representación ratificada. H confirma que P08 mantiene destinos derivados de raíz única y alta separada de append. No se detecta en estas fuentes una autorización para alterar esa representación. Esta lectura no constituye una búsqueda exhaustiva de decisiones posteriores. Mantener los contratos actuales. No seleccionar motor ni llevar una alternativa de representación a implementación por inferencia. Si el análisis futuro realmente depende de modificar el contrato, presentar la incompatibilidad precisa y verificar primero si existe una decisión aplicable del propietario; no solicitar una ratificación redundante.

## 6. Encargo residual único para Astra

Pregunta: con P05-C/O6/P08/TH-01 B vigentes, ¿las garantías de alcance limitado de M/W/V y C constituyen una evidencia suficiente de composición? Evaluar únicamente la correspondencia de obligaciones de la tabla de §3 y los ámbitos de §2; identificar qué falta para una conclusión integrada y qué depende de evidencia aún inexistente. No diseñar una nueva frontera, ni repetir el catálogo de candidatos, modelos, auditorías de actores, dimensionamiento o experimentos. Entregable: un dictamen documental de suficiencia por proposición, con premisas, evidencia faltante y condición de refutación en términos de propiedades, no procedimientos de explotación. Si falta evidencia de entorno, autoridad, persistencia o identidad, conservar UNKNOWN y detener esa línea de análisis. No duplicar ASTRA-01 (autorización), ASTRA-02 (suficiencia D14) ni ASTRA-03 (criterio de observación).

Astra no necesita investigar otra vez el relevo abstracto de 77 estados, W3, la ventana de un intento, el dimensionamiento G ni las reglas O6. El problema de integración debe decidirse con evidencia propia. Esta preparación tampoco justifica ejecutar nuevas pruebas.

M0 INCOMPLETE · B2/B3 OPEN · MED/D14-OP UNKNOWN · R3/O0 BLOCKING/UNKNOWN · P0/P1 NOT-RUN · D16 pendiente · authorization NOT_EVALUATED · protected effects STOP. No se modificaron producto, contratos, gates, STATUS, RC4, RC5, main o workflows. Sin ejecución o gastos adicionales.

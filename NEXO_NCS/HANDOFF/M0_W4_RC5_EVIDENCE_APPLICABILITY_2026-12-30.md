# W4 — Aplicabilidad de evidencia RC5
30 diciembre 2026 · SOL-MEDIO · revisión documental focal · base 4291a0db84ffbb594d807591aeabccf00274cf55

## Dictamen
El criterio abstracto W4 ya está establecido condicionalmente en el dictamen Astra. No se repite la demostración. La nueva cuestión es la correspondencia entre sus premisas y la evidencia disponible de RC5. **W4 integrado: UNKNOWN.** RC5 es referencia histórica exacta, no una candidata integrada MED/X/W3 acreditada. No se identifica en las fuentes focales un recibo que establezca la vigencia exigible en la primera decisión de efecto. Esto no es una afirmación de inexistencia global de otros recibos.

RC5: `80534d5dfbfe862b78db4727c225aa7bc789365d`; árbol `82ec5dc03611911120c8302571442c05a570460d`. Los resultados históricos se reutilizan sin volver a ejecutar pruebas ni releer logs completos.

## Correspondencia de obligaciones
| Obligación W4 | Evidencia existente | Dictamen acotado | Evidencia aún necesaria |
|---|---|---|---|
| Vigencia en el punto de efecto; no sólo en emisión | W4 §§2–5; AUTHORITY-01 §5; C12, T14 L426–452 y T10 L1399–1440 en TRAZ | Condición abstracta demostrada; rechazo tras fallo de liberación acreditado en los casos históricos | Destino candidato identificado y evidencia de exigibilidad de vigencia según la política aplicable. La parada posterior no demuestra prevención de una actuación anterior. |
| Separar hecho comprometido de comunicación del resultado | C13, T14 L455–478 y T06 L438–519 en TRAZ; C13-R3 §§4–5 | Casos de persistencia confirmada y entrega bloqueada, alcance histórico. Correcciones R1/R2/owner sólo en su copia de laboratorio. | Evidencia atribuible al acto y orden pertinente; C13-R3 transporta hechos, no acredita por sí sola autorización ni orden. |
| Retener obligaciones bajo incertidumbre, sin conceder nueva autoridad | MATRIZ D14-MED E04/F01/F03; W4 §5; D14 en TRAZ | Perfil histórico de diez límites con evidencia favorable acotada; crédito durable y finitud sólo en su dominio modelado | Correspondencia de obligaciones, vigencia y recursos del candidato; no extrapolar límites individuales a capacidad conjunta ni física. |
| Frontera independiente y cobertura | B05 T23/T34 en TRAZ; O7-C residual LP-T1/T6/T7/T8/T10 | Controles e indicios de separación históricos; cobertura efectiva no demostrada | Evidencia independiente de instancia, entorno, identidad y operación donde la requiera TH-01 B. Linux CI no acredita R1/O0. |
| Cierre y readmisión | C12 en TRAZ; D14-MED F01–F04; W4 §§3–5 | Regla de O6 y retención ante duda documentadas; W3 y W4 condicionales | Evidencia de cierre y disponibilidad vigentes, sin inferirlas de la persistencia o liberación observadas. |
| Validación final | RC5_RECEIPT ci.runs/ci.tests y TRAZ D16 | 10 jobs, 97 pasos, 52 archivos de prueba registrados para RC5; resultado histórico reutilizable | Identidad y correspondencia de un candidato combinado exacto; D16 de ese candidato no acreditada. |

## Disposición focal para evitar repetir Astra
La brecha que impide aplicar W4 no es otro argumento inductivo ni más conteos. Es la instanciación de una premisa de autoridad efectiva en el destino, bajo la política aplicable. La primera ficha de evaluación de una candidata deberá identificar: artefacto exacto, acto de negocio primero, autoridad aplicable, evidencia de vigencia en el punto efectivo y alcance de la observación. Si cualquiera no consta, registrar UNKNOWN para esa fila; no extraer un resultado positivo de un recibo de éxito o de una comprobación anterior. Conservar los recibos históricos como activos de regresión. No se propone una técnica de intervención ni se autoriza una prueba.

La selección de candidata es anterior a su aceptación. AUTHORITY-01 y P08-SEM ya establecieron el problema de compatibilidad: conservar la separación de Continuity y Chronicle y el alta separada de append conforme a P08; no asumir que una representación distinta está ratificada. La cuestión documental de representación de un eventual motor conjunto no es autorización operativa ni debe convertirse en una petición de decisión al propietario sin propuesta identificada. No se elige motor ni se cambia representación en este delta.

**Siguiente paso mínimo:** identificar, a partir del expediente de diseño existente, una candidata concreta y su correspondencia con P08/O7, con evidencia de autoridad y vigencia aún faltante declarada explícitamente. Si no existe candidata acreditable, detener ese frente en UNKNOWN y conservar la condición W4 como filtro. No recurrir otra vez a Astra por la misma demostración; sólo remitir una decisión de diseño delimitada o evidencia genuinamente nueva. En paralelo, conservar el trabajo C13-R3 y la evidencia histórica sin trasladar sus garantías a W4.

## Fuentes leídas (identidad Git)
| Fuente | Commit | Blob |
|---|---|---|
| [W4](https://github.com/snowdenxrp/aldea-ia/blob/4291a0db84ffbb594d807591aeabccf00274cf55/NEXO_NCS/HANDOFF/M0_ASTRA_W4_VIGENCIA_EN_CURSO_2026-12-30.md) §§1–5 | 4291a0db84ffbb594d807591aeabccf00274cf55 | 3082f7d7bfff7ca714a59e80788b8ccf86dcc652 |
| [TRAZ](https://github.com/snowdenxrp/aldea-ia/blob/9ae714616f504e8bafb34107aefba64546c7585a/NEXO_NCS/HANDOFF/M0_RC5_TRAZABILIDAD_Y_REGRESIONES_2026-12-29.md) C12/C13/D14/D16/B05 | 9ae714616f504e8bafb34107aefba64546c7585a | 58f60bc8ad0e0aff2d9f6ed0c27c31bd7509f031 |
| [RC5_RECEIPT](https://github.com/snowdenxrp/aldea-ia/blob/72833dadce8776ba00e4d98458a5c1168c26fc44/NEXO_NCS/LAB/D14_SERIALIZATION_2026-12-28/RC5_RECEIPT.json) ci | 72833dadce8776ba00e4d98458a5c1168c26fc44 | 577a32017aed6a46bba5ec5bc936034879ad9265 |
| [C13-R3](https://github.com/snowdenxrp/aldea-ia/blob/4291a0db84ffbb594d807591aeabccf00274cf55/NEXO_NCS/HANDOFF/M0_C13_R3_TRANSPORT_ADJUDICATION_2026-12-30.md) §§4–6 | 4291a0db84ffbb594d807591aeabccf00274cf55 | e173cc0cfe0ae94fd29b518c627960df27e9d151 |
| [O7-C residual](https://github.com/snowdenxrp/aldea-ia/blob/4291a0db84ffbb594d807591aeabccf00274cf55/NEXO_NCS/HANDOFF/M0_O7_C_RESIDUAL_ADJUDICATION_2026-12-30.md) | 4291a0db84ffbb594d807591aeabccf00274cf55 | be6db6e8a18e7ddfb3386f16861ad7faf4c27f46 |
| [AUTHORITY-01](https://github.com/snowdenxrp/aldea-ia/blob/4291a0db84ffbb594d807591aeabccf00274cf55/NEXO_NCS/LAB/AUTHORITY_01_2026-12-30/README.md) §§5–6 | 4291a0db84ffbb594d807591aeabccf00274cf55 | ab38d657dc65588d5f800642acdc97859b075dfe |
| [D14-MED matriz](https://github.com/snowdenxrp/aldea-ia/blob/4291a0db84ffbb594d807591aeabccf00274cf55/NEXO_NCS/LAB/D14_MED_04_2026-12-30/MATRIZ.md) | 4291a0db84ffbb594d807591aeabccf00274cf55 | bb23138376716561d8af3240466f91a2cff3e50e |
| [P08-SEM](https://github.com/snowdenxrp/aldea-ia/blob/4291a0db84ffbb594d807591aeabccf00274cf55/NEXO_NCS/HANDOFF/M0_BLOCKERS_01_DOCUMENTARY_DELTA_2026-12-30.md) sección P08 | 4291a0db84ffbb594d807591aeabccf00274cf55 | 975cbd006cd704dbb348ff62d2410c004b8c8f1a |

Revisión de documentos y recibos históricos, no inspección exhaustiva del producto, no prueba independiente nueva, no verificación del entorno Android. Sin nuevas ratificaciones ni cambios de producto, contratos, gates, STATUS, workflows, main, RC4 o RC5. Sin ejecución de pruebas ni efectos protegidos ni solicitud de gastos.

M0 INCOMPLETE · W4 integrado UNKNOWN · B2/B3 OPEN · D14-OP UNKNOWN · R3/O0 BLOCKING/UNKNOWN · D16 final pendiente · Authorization NOT_EVALUATED · Protected effects STOP.

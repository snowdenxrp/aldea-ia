# P1 — Delta focal de compatibilidad RC5 y alcance de las pruebas
30 diciembre 2026 · Base d4f35d7a490b84d6ea600c3df23da16b05f31dfe · Dictamen documental, sin autorización operativa.

## Resultado
Se han cotejado directamente los bytes de las cuatro diferencias identificadas en M0_H0_A01_REUSE_P1_RC5_DELTA: dos módulos y dos pruebas, en sus dos versiones. **8/8 identidades Git coinciden con los índices previos.** No se revisan los 22 módulos y seis pruebas sin cambio para volver a demostrar su identidad.

La distinción relevante es entre paridad de cálculo JavaScript, servicios del host y compatibilidad del entorno de pruebas. El resultado histórico Linux no acredita ninguna de estas capas en Android. P1 permanece NOT-RUN; host y paridad UNKNOWN.

## 1. Delta nuevo, limitado a las cuatro diferencias
| Artefacto | Hallazgo de fuente | Obligación de compatibilidad residual |
|---|---|---|
| resource-limits.mjs | L3–20 y L22–55 idénticas textualmente entre ambas versiones; se conservan los límites de configuración y la lectura acotada. El cálculo histórico L57–58 serializaba el documento completo; RC5 L57–165 utiliza medición de JSON, con tratamiento de texto Unicode, estructura y formato. | Paridad de medición de bytes UTF-8 y tratamiento de datos JSON admitidos, sin alterar cifras ni errores contractuales. No inferir cota de RAM ni disponibilidad física. |
| chronicle-store.mjs | RC5 añade randomBytes de node:crypto (L3,122) y uso de Buffer (L86); la versión previa no contenía esas referencias. | Evidencia del funcionamiento de esas APIs en el host exacto y de semántica de almacenamiento/error aplicable. El soporte de nombres de módulos por sí solo no acredita las propiedades de autoridad, persistencia ni disponibilidad. Mantener el esquema y las reglas vigentes. |
| chronicle-store.test.mjs | Mismos nueve imports principales, incluido node:child_process; tanto la versión anterior como la RC5 usan creación de fixture temporal y una llamada léxica a spawn. | La suite completa presupone capacidades de procesos hijos y filesystem. Su compatibilidad es independiente de la del Core; necesita revisión de custodia, alcance de I/O y soporte del runner. No se aprueba ejecución por encontrar un directorio temporal. |
| continuity-contract.test.mjs | Mismos nueve imports principales; referencia a helper local; 16 sitios léxicos de mkdtemp en ambas versiones, sin llamada léxica a spawn en el archivo. | No hay nueva dependencia directa de subprocesos identificada en esta lectura focal. El helper y sus dependencias no fueron auditados en esta misión; la suite sigue sin acreditación de aislamiento/compatibilidad en Android. |

Conteos léxicos, no pruebas de comportamiento, cierre transitivo o ausencia de otras capacidades. Se mantiene la lista de ocho candidatos de §15.6; no se selecciona automáticamente una suite segura. En particular, la falta de soporte de una facilidad del runner no prueba un fallo del Core. Tampoco convierte una omisión de casos en PASS de paridad.

## 2. Reutilización de evidencia histórica
El dictamen RC5 C11/D14, blob 034ffefec91a6526f3fba21788e6c14885565a64, ya traza las diez dimensiones ratificadas, los bordes de serialización y los 22 casos externos Linux. No se recalcula su dimensionamiento, ni se repiten esos casos. Los recibos de CI de RC5 y el dictamen de alcance documentan una base comparativa histórica. La equivalencia en un nuevo host requeriría evidencia de ese host identificado y de las mismas semánticas; las garantías integradas de D14-OP son otra cuestión.

Separa, para una futura evaluación autorizada:
- **Cálculo:** semántica de datos y medición JSON en la versión exacta.
- **Host:** disponibilidad/semántica real de las APIs requeridas por el Core, bajo entorno independiente y offline.
- **Runner:** soporte y alcance no operativo de la suite seleccionada, incluido I/O auxiliar, dependencias y recursos.
- **Integración:** autoridad original, W4, B2/B3, P08/O7, observación independiente y D14-OP; ninguno se deriva de los tres puntos anteriores.

No se propone nuevo harness, cambio de tests, mecanismo de autoridad o ejecución. La revisión focal no certifica la suite completa ni reemplaza la revisión pendiente de §15.6.

## 3. Disposición y condición de parada
El trabajo documental de las cuatro diferencias se encuentra delimitado. No hay evidencia nueva de un host exacto o de sus capacidades reales; no merece otra búsqueda general de runtimes ni un escalamiento de razonamiento sobre los mismos documentos. P1 no está listo para declarar una ejecución válida. Antes de cualquier nueva campaña se requieren identidad del artefacto, entorno, alcance de pruebas y autorización expresa.

Dejar P1 en espera de esos prerrequisitos. No convertir una investigación de host en requisito artificial de P0, ni P0 en acreditación de paridad. Si se prepara otra intervención, distinguir el trabajo de implementación de contratos ya ratificados (por ejemplo P08-SEM) de los bloqueantes de evidencia del entorno; no reabrir sus decisiones ni modificar código sin autorización específica. Esta disposición no cambia gates ni aprueba implementación.

## 4. Trazabilidad
Candidata RC5 80534d5dfbfe862b78db4727c225aa7bc789365d.
| Ruta | Ref histórica y blob leído | Blob RC5 leído |
|---|---|---|
| src/nexo/core/chronicle-store.mjs | e637796afc4d58bad3d30eba72f4dc03cfc1c25d / 59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a | 38e08728d2ff8e14282b5d7f1c1d941281d5b883 |
| src/nexo/core/resource-limits.mjs | e637796afc4d58bad3d30eba72f4dc03cfc1c25d / 98355d5dc8298695233495d4bab2264b3eeba7b3 | e0aff457211a8e533f0ec102080d202b49c197a9 |
| tests/nexo/chronicle-store.test.mjs | b9e6e20f534030c8bb815bf2739d1a9f9058442f / cef642f262b4456f2a3c39626781ba359c611650 | 7b0dddb3862fb988c89bdc84c7224ff412ab5591 |
| tests/nexo/continuity-contract.test.mjs | b9e6e20f534030c8bb815bf2739d1a9f9058442f / e7b69e8f103ae119ff2314d266d933e70ae66bb6 | a1daa08b53ca1f53f4e3e4882b94543954b05f06 |

Referencia de continuidad: HANDOFF/M0_H0_A01_REUSE_P1_RC5_DELTA_2026-12-30.md @ d4f35d7a490b84d6ea600c3df23da16b05f31dfe, blob 10de9395fb92f5e0a08abf3f557fac1a0fa2d82f. Dictamen D14 histórico: HANDOFF/M0_RC5_C11_D14_DICTAMEN_DE_EVIDENCIA_2026-12-29.md @ 9ae714616f504e8bafb34107aefba64546c7585a, blob 034ffefec91a6526f3fba21788e6c14885565a64. Se reutilizan las premisas de TH-01 §15.6 identificadas en la continuidad, sin una nueva lectura global ni consulta de documentación de plataforma.

Sin ejecutar código, build, CI, pruebas, dispositivo ni efectos protegidos. Sin cambios de producto, contratos, gates, STATUS, workflows, main, RC4 o RC5. Sin gastos adicionales solicitados. M0 INCOMPLETE · P1 NOT-RUN · paridad UNKNOWN · R3/O0 BLOCKING/UNKNOWN · B2/B3 OPEN · D14-OP UNKNOWN · Authorization NOT_EVALUATED · Protected effects STOP.

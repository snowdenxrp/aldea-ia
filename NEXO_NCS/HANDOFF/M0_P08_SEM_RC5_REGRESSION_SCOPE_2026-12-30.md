# P08-SEM — alcance de implementación y preservación de regresiones RC5
30 diciembre 2026 · Base a3c53453ee242772271d910b8a29edbb3f5a6e21 · Diseño documental, sin ejecución ni autorización de cambio.

## 1. Reutilización de decisiones y correcciones previas
P08 ratificada el 09-nov: raíz canónica única, dos destinos normales derivados, sin rutas independientes/fallback ambiental, inicialización J separada y append sin alta. La reconciliación del 07-nov §5 ya propuso la separación; AUTHORITY-01/RUTAS actualizó el diagnóstico en RC5, C13 y D14. No se repite la inspección de append ni se reabre la decisión. La implementación del resolver, admisión e inicialización independiente completa sigue condicionada por las precedencias B2/B3/P05/P07-C y autoridad. No afirmar que el rechazo semántico aislado soluciona esos frentes.

**Nuevo trabajo:** identificar la dependencia de las regresiones de RC5 respecto del antiguo comportamiento, antes de autorizar una intervención. Base exacta RC5 80534d5dfbfe862b78db4727c225aa7bc789365d. Se consultaron sólo tres archivos de pruebas ya referenciados, estáticamente, no una nueva auditoría del universo.

## 2. Evidencia nueva de alcance en pruebas existentes
| Archivo RC5 | Blob Git verificado | Referencias textuales y disposición |
|---|---|---|
| tests/nexo/chronicle-runtime.test.mjs | 96704027abe6dbde308ce9b86a4597985afe3069 | 13 referencias textuales a initializeChronicle (11 true, 2 false); cuatro referencias al flag CLI; 13 llamadas textuales .initialize de fixture. No equivalen a un conteo de casos. Se localizaron aserciones de resultado completado en el bloque que conserva el flujo combinado (L1600–1629) y otras referencias en casos negativos de entrada, bootstrap y recursos. |
| tests/nexo/chronicle-store.test.mjs | 7b0dddb3862fb988c89bdc84c7224ff412ab5591 | Cero referencias textuales a opción/flag de append; 27 llamadas textuales .initialize. La inicialización de fixtures por API de prueba no demuestra una ceremonia operativa. No eliminar esas preparaciones sólo por su nombre. |
| tests/nexo/chronicle-session-input-guard.test.mjs | 76d27ddee20ed84fb26f2ef5dc6039e4e7ecc648 | Cero referencias textuales a opción/flag o .initialize; no acredita por sí mismo la separación semántica P08. |

La lectura verifica referencias léxicas y aserciones focales; no enumera todos los callers, ni certifica I/O o efectos de las pruebas. RC5 obtuvo resultados favorables en su suite histórica, no en una corrección aún inexistente.

## 3. Criterios de preservación y disposición de aceptación
- No conservar como requisito de éxito un flujo combinado que contradice la decisión posterior de P08; tampoco transformar todos sus rechazos existentes en un único rechazo nuevo y contarlos como cobertura equivalente.
- Preservar el propósito de las regresiones de append sobre pareja previamente provisionada, recursos y resultados separados. Si dependen de la opción anterior, separar las precondiciones de fixture de la operación evaluada. Las preparaciones de fixture no constituyen aprobación de alta operativa.
- Conservar los oráculos históricos de bootstrap, identidad, recursos, C13 y P09 dentro de su alcance. La evidencia faltante no puede suplirse reduciendo la suite. Si una expectativa anterior es incompatible, conservar trazabilidad y explicar la sustitución de ese objetivo, sin promover gates.
- A03/C09/D15 son criterios más amplios que la separación semántica; D16 requiere la candidata final exacta. La evidencia de una corrección local en una copia aislada no los cierra. P08 completa tampoco se acredita por retirar una opción del CLI.

## 4. Propuesta mínima de intervención, pendiente de autorización específica
El expediente histórico exige B2/B3 y P05/P07-C para la integración operativa. Se recomienda **separar** un eventual delta local no operativo de rechazo de solicitudes combinadas, sobre copia aislada de RC5, de la implementación de alta, resolver definitivo y MED. El primero sólo podría acreditar una propiedad de semántica de entrada en su fixture. NO habilita append real, primera creación ni efectos. Aplicar las reglas vigentes, sin inventar nuevos permisos o condiciones más débiles.

Antes de editar, requerir autorización expresa de crear rama de laboratorio separada desde RC5, limitar cambios a la corrección semántica de rechazo y a las regresiones sintéticas estrictamente relacionadas, preservar pruebas de recursos/bootstrap, y ejecutar únicamente las comprobaciones focales autorizadas en un entorno aislado. Si la corrección requiere alterar un contrato, abrir otro mecanismo de inicialización, intervenir datos reales o elegir arquitectura, detener y solicitar evaluación separada. No modificar ni fusionar main, RC4/RC5, ramas de referencia, workflows, gates o STATUS. No habilitar nueva ceremonia, MED, commissioning ni efectos protegidos. No lanzar CI ni generar gastos. Publicar el delta y resultados únicamente en rama aislada una vez autorizado; verificar el checkpoint. No ejecutar ahora.

Si el propietario no autoriza esta intervención, mantenerla como expediente listo, P08 UNKNOWN en implementación y seguir sólo con obligaciones documentales nuevas. No repetir esta propuesta en otros ciclos de análisis. El trabajo pendiente de P08 integral, B2/B3, P09 y O0 sigue separado.

## 5. Fuentes fijadas
| Fuente (relativa a NEXO_NCS) | Ref | Blob |
|---|---|---|
| STATUS.md L5–12 | 53c1524b858e069c9af181d8e0b8715ddd94dd9b | 5ec8f7a656978b034561a4fc8faa570441073fff |
| BUILD/NCS_M0_P08_ROOT_TO_STORE_MAPPING_AND_CHRONICLE_INIT_RECONCILIATION_2026-11-07.md §5–6 | base | 1ced1d0d9c435db9d224a5d347e16ea0d89af237 |
| LAB/AUTHORITY_01_2026-12-30/RUTAS.md §P08 | base | 90acb27ce1c6cf6e600bb125a4c91f21d7653b19 |
| LAB/P08_O7_2026-12-30/README.md §4 | base | 3f2140db2d0a020e9810d676c2adae9f258f077e |
| HANDOFF/M0_P08_O7_W4_CANDIDATE_ADJUDICATION_2026-12-30.md | base | 9a911ea9a168a67b93424a9d97a220626c689a9b |
| HANDOFF/M0_RC5_TRAZABILIDAD_Y_REGRESIONES_2026-12-29.md A03,C09,D15,D16 | 9ae714616f504e8bafb34107aefba64546c7585a | 58f60bc8ad0e0aff2d9f6ed0c27c31bd7509f031 |
| BUILD/NCS_M0_FINISH_LINE_AND_ACCEPTANCE_CRITERIA_2026-10-24.md §3 | 80534d5dfbfe862b78db4727c225aa7bc789365d | 3d9c0f32413d1f93fc120fb32585dca4451f263a |

Sin cambios en producto, pruebas, contratos, gates, workflows, STATUS, main, RC4 o RC5; no ejecución, dispositivo, CI, gastos ni efectos protegidos. No se afirma que una corrección esté implementada ni se modifica la autorización vigente.

M0 INCOMPLETE · P08 ratificada/implementación pendiente · B2/B3 OPEN · R3/O0 BLOCKING/UNKNOWN · D14-OP UNKNOWN · Authorization NOT_EVALUATED · Protected effects STOP.

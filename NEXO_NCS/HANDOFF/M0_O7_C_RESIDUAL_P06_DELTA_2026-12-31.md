# NCS M0 — O7-C-RESIDUAL-01 / P06 documental
Fecha 2026-12-31. Base de rama documental 7c5404d03cf4feda254ed409ecf1be34a7bc3c8c; rama de candidato separada eeff034e8861c924dd11d110d6ed559dc9d1076b. RC5 80534d5dfbfe862b78db4727c225aa7bc789365d. No se combinan árboles ni se transfiere CI.

## A. Expediente autónomo para Qwen — O7-C-RESIDUAL-01
Rol consultivo; solo decidir suficiencia documental de oráculos T1/T6/T7 en modo C, sin GitHub, código, experimentos o búsqueda nueva. No diseñar técnicas de ataque, mecanismos ni pruebas. No modificar criterios ni declarar PASS integrado.

Fuentes primarias fijadas y recuperadas por GPT:
- NEXO_NCS/DECISIONS/NCS_M0_O7_RAW1_LUMINA_MEMORY_NAMESPACE_OWNER_DECISION_2026-12-06.md @ 6d40599336fe65046db694d3b4e7639643bd4966, blob 8517b63a181b523a1bdbba837f023fffec7f1e0e. El DELTA inicial prevalece sobre §§1–9 históricos.
- Plan mínimo NCS_M0_O7_RAW1_LP1_LP6_MINIMAL_IMPLEMENTATION_AND_VERIFICATION_PLAN_2026-12-06.md, blob f0eacf87fd8e2275e1879168fb4d0779580cc449, §§1,3–5.
- Adjudicación preliminar M0_O7_RC5_EVIDENCE_ADJUDICATION_2026-12-30.md, blob cdd338474590abe3f47fa4a7133499775eb36525. RC5_RECEIPT.json @ 72833dadce8776ba00e4d98458a5c1168c26fc44, blob 577a32017aed6a46bba5ec5bc936034879ad9265, identidad y referencias de jobs cotejadas anteriormente por GPT. Los logs completos no se recotejaron independientemente.

Resumen fiel de normas, suficiente para evaluar la lógica de la aceptación (no se adjuntan fuentes o logs crudos completos):
LP-1 rechazar presencia de configuración ambiental de destino de memoria antes de I/O; LP-2 destino único dedicado Lúmina, no existe anclaje físico aprobado; LP-3 identidad y separación antes de I/O, ambigüedad STOP; LP-4 guard en entrypoint real, directo/indirecto; LP-5 stores separados, payload histórico Nexo opaco, sin sincronización ni fallback hacia Nexo; LP-6 STOP antes de efectos parciales ante configuración prohibida o identidad/destino ambiguos. Modo C ratificado: persistencia deshabilitada, fail-closed, sin fallback ni escrituras; modo A arquitectura futura, B no adoptado. R1/Termux, Actions y desarrollo local incluidos, sin equivalencia demostrada. Actions no persiste memoria entre ejecuciones.
Criterios exactos en esencia: T1 rechazo antes de I/O incluso si variable vacía y fixtures protegidos byte-idénticos; T6 ambigüedad de identidad/destino debe fallar sin modificar target (solo fixtures temporales); T7 preservar integridad y separación. T5 raíz física aprobada NO bloquea mantener C; sí bloquea persistencia futura (§5). T4 workflow no invoca writer ni persiste; T8 cobertura del universo declarado; T9 CI exacto; T10 observación invocation-bound R1 autorizada específicamente. Plan histórico previo al CI de RC5 y a la reconciliación de P08; no devolver decisiones a estados históricos.

Evidencia reportada por Dot, no una observación nueva de Qwen:
- E1 run 52597574321 job 162754798867, checkout RC5, Linux Actions Node 22.24.0 npm 10.9.9, 14/14 pruebas Lúmina favorables y guard P01-G acotado.
- E2 run 52597752939 job 162755414777, checkout RC5, seis escenarios CLI correctos.
- E3 RC5_LOCAL.json @ 72833dadce8776ba00e4d98458a5c1168c26fc44, blob 7f3510e4ca3131d8a62e9e5b1c2000254421e95d, Linux Node24.24.0 npm11.21.3, exit0 seis escenarios. Copia parcial 248 archivos.
- T1: rechazo de configuración prohibida y conservación de fixtures, no se observaron creaciones previstas; no acreditado todo I/O/perímetro.
- T6: no hay recibo específico completo; evidencia indirecta de modo C sin persistencia.
- T7: preservación de memoria válida/malformada, ausencia no provoca creación, payload opaco, separación sintética. No prueba integridad universal.
- T2/T3: CI acotado; T4: aserción YAML, runtime del workflow específico UNKNOWN; T8: parcial; T9: CI acotado RC5; T10: sin recibo equivalente Android. No repetir tests ya ejecutados ni convertir Linux en R1.
Identidades RC5 reportadas por Dot: assistants 37d9f902a197aa757807e4af4520527a69459395; test CLI c257cd5633782a4f9781a7ebf96c336c42db5b36; squad f427224d80023f65063767ba5afed419cb21f406; runtime CLI 7b85c0e5bfad3be10bea432c4db2d50c67c7719c; simulate CLI 62beefccbf6dff4e3e6abc46024ac005efb78928. Los IDs no equivalen a acceso a bytes.

Preguntas únicas para Qwen:
1. ¿Qué afirmaciones limitadas sostienen los oráculos reportados de T1/T7, y cuáles no? Distinguir estado final, ausencia de I/O y cobertura.
2. ¿Qué parte de T6 sigue aplicando al modo C por el contrato ratificado, sin exigir resolver una raíz futura? Si no basta la evidencia, identificar la premisa exacta faltante sin diseñar nuevos medios.
3. Dar matriz requisito / fuente declarada / evidencia reportada / alcance / faltante / clasificación / siguiente paso documental. Separar DOCUMENTED, CONDITIONAL, UNKNOWN y N/A (solo si justificado).
4. Identificar dependencias reales con T4/T8/T10; no convertir T5 ni nuevas tecnologías en dependencias artificiales.
No inventar citas, líneas, cobertura, logs ni mediciones. No verificar por inferencia la procedencia de lo reportado. No repetir inventarios, CI, R1, P0/P1, MED-AUTH ni O0. No proponer explotación, evasión, implementación ni recuperación automática. Entregar respuesta breve consultiva y sin autoridad.

Disposición GPT: T1/T7 favorable acotado y parcial según Dot; T6 UNKNOWN, no N/A general; T5 N/A para mantener C, BLOCKED para persistencia; no nueva ratificación de LP; O7 global abierto. La revisión externa queda pendiente, no se simula su entrega.

## B. P06 — Separación de decisión normativa y parámetros técnicos
Fuentes recuperadas por GPT, blobs:
- Registro D0–D3 8c6136f5c9904a68aac83788803962f7e0b473ef, §8.2 y §12.3 P-06: política de timeout/stale y recuperación; valores anteriores candidatos, no decisiones.
- NCS_M0_D2_P03_P04_CONTRACT_RATIFICATION_PROPOSAL_2026-11-03.md, bbea5dfba737c1bf584bc8d64b3437e491729687, §10.1 D4: timeout no equivale a release; incertidumbre bloquea; sin retry automático; §10.2 delega a ingeniería presupuestos separados de espera de admisión, locks per-store y duración de operación; §10.3 no ratifica números ni mecanismo.
- NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md, 6cc5b21448abc3d31e284aebda0d1b7be3e32514, §2 D2–D4 y §4: revisión expresa por propietario por incidente, expediente, retención de residuos ambiguos y no purga automática. Esta disposición posterior prevalece sobre estados anteriores de P05 no ratificada.
- META 3d9c0f32413d1f93fc120fb32585dca4451f263a §2–5: construcción y autorización de efectos separadas.

| Subobligación | Disposición documental | Residual |
|---|---|---|
| Semántica de timeout/señal/cancelación/crash | RATIFICADA en D4 | Evidencia de comportamiento del candidato exacto |
| Autoridad de recuperación/readmisión | RATIFICADA en O6 por incidente; no automática | Procedimiento acreditado, expediente y decisión específica, B2/B3 |
| Presupuestos separados | DELEGADOS a ingeniería, no valores ratificados | Justificar parámetros aplicables a entorno y contrato; no inferir tiempo universal |
| Presión de almacenamiento/residuo ambiguo | Retención y STOP ratificados | D14 capacidad y evidencia, no purga por límite |
| Disponibilidad/terminación | UNKNOWN | Garantías separadas de safety; no deducir de reserva o timeout |

Conclusión: no reabrir votación de la política P06 ni exigir aprobación de un valor meramente porque fue candidato histórico; la delegación permite diseñar y justificar, no atribuir una selección existente ni autorizar implementación. No hay números seleccionados en esta revisión. La aceptación técnica de P06 permanece pendiente; no convertir la separación documental en PASS, ni reducir garantías de B2/B3, P05/P07-C o TH-01 B. Siguiente paso mínimo: localizar únicamente una especificación vigente de presupuestos temporales ya existente o, si no está acreditada, formular la obligación de ingeniería para el candidato sin repetir pruebas.
 
## C. Continuidad y restricciones
Se preserva NEXO DISTILL fuera de la ruta crítica. No cambios de producto, contratos, STATUS, gates, main, RC4/RC5, workflows ni pruebas. No ejecución ni gastos solicitados. Sin nueva autoridad ni efectos protegidos. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP. O7/P09 abiertos; P06 aceptación técnica pendiente; B2/B3/D14-OP y R3/O0 sin promoción.

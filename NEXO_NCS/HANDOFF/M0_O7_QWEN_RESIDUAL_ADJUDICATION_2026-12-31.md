# O7-C-RESIDUAL-01 — Adjudicación del informe externo Qwen
31-12-2026. Base documental 5077c6edb43ca12da08c77694068b2ddc51f84af. Encargo entregado a Qwen: 4feb39c0bd24bc7feeb91cc673c4e2e7ef7200c7. RC5 80534d5dfbfe862b78db4727c225aa7bc789365d. Fuente externa: informe Markdown entregado por Kevin en conversación, secciones 1–4; recibida la matriz de nueve filas. Este documento conserva la adjudicación y el resumen, no los bytes exactos del informe externo ni un hash de archivo original. Qwen no consultó GitHub ni ejecutó pruebas; su independencia interpretativa no equivale a adquisición independiente de E1–E3.

## 1. Precedencias cotejadas
Lectura en la base indicada: decisión LP-1…LP-6 blob 8517b63a181b523a1bdbba837f023fffec7f1e0e (delta inicial prevalece sobre encabezados históricos); plan mínimo blob f0eacf87fd8e2275e1879168fb4d0779580cc449 §§2–5; adjudicación O7-C-RESIDUAL del 30-12 blob be6db6e8a18e7ddfb3386f16861ad7faf4c27f46; adjudicación RC5 blob cdd338474590abe3f47fa4a7133499775eb36525. No se modifican estas fuentes.
Modo C: no persistencia de memoria Lúmina, fail-closed, sin fallback ni escrituras de memoria. El plan permite estado de simulación separado y artefactos permitidos; no es una prohibición universal de todo I/O. T5 no bloquea mantener C; persistencia A no habilitada. T6 conserva sus casos aplicables según el plan, no obliga a resolver una identidad física de destino que no se utiliza en C. Si existe un caso de ambigüedad que afecta identidad o destino dentro del contrato, se mantiene STOP; no crear un nuevo requisito de resolución positiva de raíz ni asumir N/A general.

## 2. Informe Qwen: disposición por proposición
| Afirmación | Disposición GPT |
|---|---|
| Conservación final no demuestra ausencia de I/O previa ni integridad de todo el ciclo (T1/T7) | ACEPTADA, coincide con dictámenes previos; no constituye nueva medición |
| T6 UNKNOWN con evidencia indirecta insuficiente | ACEPTADA, con límite de aplicabilidad de §1 y del plan §4 |
| T5 y persistencia A no son condición de mantener C | ACEPTADA; ya resuelto normativamente antes de Qwen; no inferir que O7 esté cerrado |
| Android no acreditado por Linux, candidato integrado no acreditado por RC5 | ACEPTADA |
| No consta cobertura directa/indirecta a Qwen | Correcto para el paquete suministrado; precisar con evidencia primaria §3: directo/npm sí están en RC5, cobertura integral P09/T8 sigue PARTIAL/UNKNOWN |
| No hay recibo T6 específico | No localizado en las fuentes reportadas; no convertir búsqueda parcial en prueba de inexistencia |
| Dependencia artificial activa | UNKNOWN según Qwen; los documentos de preparación y adjudicación ya desacoplan T5; no se confirma que exista un bloqueo activo en el seguimiento restante |
| Exigir nuevos registros de toda operación, ausencia universal de cualquier I/O o nuevos requisitos de persistencia A | NO RATIFICADO por la revisión; no extender LP, T1/T6/T7, P09 ni TH-01 B |

El informe se acepta como revisión consultiva de suficiencia, con las precisiones anteriores. La mayoría de sus llamados hallazgos nuevos corroboran conclusiones ya registradas. No contar como observación o raíz experimental adicional.

## 3. Delta real: cotejo focal de evidencia primaria ya existente
Se recuperaron logs de E1 (run 52597574321/job 162754798867) y E2 (run 52597752939/job 162755414777); se observaron los SHA exactos RC5 (E1 L107; E2 L106). No se ejecutó CI ni se repitieron pruebas.
Se recuperaron los tramos exactos de RC5, tests/assistant-cli-decoupling.test.mjs blob c257cd5633782a4f9781a7ebf96c336c42db5b36 L63–183 y tests/nexo/assistants-runtime-cli.test.mjs blob 7b85c0e5bfad3be10bea432c4db2d50c67c7719c L59–101. Se cotejan sólo sus aserciones de alcance, no se reaudita el producto. E1 L137–227 registra prueba de memoria efímera con seis subcasos (directo y npm × válida/malformada/ausente), rechazo de configuración mediante las dos formas de invocación, y comprobación estática de workflow. E1 L148–178 confirma los seis positivos; L191–215 confirma los escenarios de rechazo y la prueba agrupada; L221 confirma la aserción del YAML. E2 L152–153 registra la ejecución de la prueba CLI aislada; sus seis resultados se conservan como reportados previamente por Dot, sin nueva comprobación de sus líneas de resultado aquí.
Las aserciones leídas verifican resultado público, comparación de bytes en fixtures existentes, ausencia de archivos seleccionados al terminar, revisión permitida de estado sintético, payload opaco y rechazo. El nombre del test que menciona rechazo anterior a I/O no equivale a un registro de toda actividad del ciclo. No se afirma observación de ausencia universal de I/O. El alcance RC5 Linux de T2/T3 queda cotejado con fuente y log ejecutado de E1; no cubre la totalidad del universo P09.
Distinción adicional: conservar estado de simulación no significa persistir memoria Lúmina (el plan §2 lo permite). No convertir una escritura autorizada de estado sintético en infracción por analogía.

## 4. Residual operativo, no nuevos gates
- T1/T7: evidencia primaria favorable ACOTADA para los escenarios de E1 cotejados; residual específico de orden/ausencia de I/O pertinente, componentes no cubiertos, integración y entorno. No repetir RC5 para el mismo oráculo.
- T6: UNKNOWN; verificar sólo la aplicabilidad y evidencia de los casos del plan; no habilitar persistencia ni agregar mecanismo.
- T2/T3: conservar evidencia de directo/npm acotada; T4: YAML comprobado en E1, runtime/despliegue específico UNKNOWN; T8: cobertura integral pendiente, reutilizar inventario; T9: CI exacto RC5 acotado; T10: R1 requiere condiciones y autorización propia.
- T5: no bloquea C; no pedir nueva decisión al propietario.
No solicitar a Astra que repita clasificación O7-C-RESIDUAL-01. No generar recibos experimentales sin autorización y condiciones de observación aplicables. Continuar D14 A04/B01/D01 sólo si existe delta material frente a H1/ASTRA-04; preservar la evidencia existente.

M0 INCOMPLETE; O7/P09 UNKNOWN/OPEN; authorization NOT_EVALUATED; protected effects STOP. No cambios de producto, contratos, STATUS, gates, main, RC4/RC5 o workflows. Sin nuevas pruebas ni gastos solicitados.

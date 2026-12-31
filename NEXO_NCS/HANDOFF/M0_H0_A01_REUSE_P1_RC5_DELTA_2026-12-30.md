# H0/A-01 — Reutilización y delta de identidad P1 sobre RC5
30 diciembre 2026 · Base b3c664406e2dda7aa2c5d0248ac0ea3b444cea47 · Trabajo documental acotado.

## 1. Evitar repetir H0
La fuente ya existente TH-01 §15.2 contiene la conciliación conceptual A-01/TH-01 B. La ratificación D-A01 del 12-nov se recuperó en dos registros históricos de la misma raíz documental: MED escritor único, clientes sin acceso directo a RES, SUP manual/foreground limitado a su grupo cooperativo, IPC Unix en el claim restringido y RAW fuera de aquel claim. No se interpreta como prueba ni como autorización de implementación. TH-01 B §13 conserva A-01 y exige conciliación antes de seleccionar mecanismo; el objetivo ampliado de independencia local/offline no se satisface con el claim antiguo. H0 §15.2 ya distingue la omisión del IPC en P0 de una revisión del transporte operativo. No se vuelve a elaborar esa matriz, ni se selecciona canal. Una nueva ratificación sería pertinente si una propuesta concreta cambia la decisión existente, no por el hecho de revisar documentalmente el alcance.

**Disposición:** A-01-MED-DELTA reutilizado en §15.2, COMPLETO sólo como conciliación consultiva; materialización de H0 UNKNOWN. El H0 existente no demuestra independencia, P0, MED-AUTH, B2/B3, W4, O0 ni autorización operativa. Se conserva la candidata P08/O7 como hipótesis de diseño y el criterio de selección posterior.

## 2. Trabajo nuevo: cotejo de los candidatos P1 con RC5
TH-01 §§14.2 y 15.6 contienen un perfil histórico de 24 módulos del Core y una lista de ocho pruebas candidatas de paridad. No se repite grafo, análisis semántico ni búsqueda de tecnología. Se cruzaron los identificadores de los 24 módulos con el HOST.tsv previamente archivado de AUTHORITY-01 (columna rc_blob, no c13/d14) y los ocho candidatos de prueba con ci.tests del manifiesto RC5_RECEIPT. Se trata de comparación de índices documentales, no una nueva extracción directa de los 32 blobs ni una ejecución.

RC5: 80534d5dfbfe862b78db4727c225aa7bc789365d. Resultado: los 24 módulos están representados, 22 conservan blob y dos difieren. En las mismas filas de HOST.tsv aparecen siete especificadores Node distintos (ignorando el indicador de ausencia), frente a seis en §14.2. El delta listado es node:crypto en Chronicle. No se deduce compatibilidad del host ni cierre transitivo completo de esa tabla.

| Módulo de las 24 filas históricas que difiere | Blob §14.2 | Blob RC5 en HOST.tsv | Delta de perfil |
|---|---|---|---|
| src/nexo/core/chronicle-store.mjs | `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a` | `38e08728d2ff8e14282b5d7f1c1d941281d5b883` | node:crypto adicional según los dos índices |
| src/nexo/core/resource-limits.mjs | `98355d5dc8298695233495d4bab2264b3eeba7b3` | `e0aff457211a8e533f0ec102080d202b49c197a9` | Mismo conjunto de imports Node registrados; semántica no inferida |

Las otras 22 identidades coinciden en las dos fuentes. No volver a inspeccionarlas para establecer el mismo perfil histórico. Los dos cambios requieren evaluación focal de compatibilidad si se prepara P1 para RC5. Conservar independencia de los deltas C13/D14; no inferir un candidato integrado.

### Ocho pruebas candidatas P1
| Archivo (tests/nexo/) | Blob en §15.6 | Blob RC5 en recibo | Identidad | Posición npm / run directo adicional registrado |
|---|---|---|---|---|
| chronicle-runtime.test.mjs | `96704027abe6dbde308ce9b86a4597985afe3069` | `96704027abe6dbde308ce9b86a4597985afe3069` | Igual | 56 / 52597204310 |
| chronicle-store.test.mjs | `cef642f262b4456f2a3c39626781ba359c611650` | `7b0dddb3862fb988c89bdc84c7224ff412ab5591` | Distinto | 54 / 52597204310 |
| continuity-contract.test.mjs | `e7b69e8f103ae119ff2314d266d933e70ae66bb6` | `a1daa08b53ca1f53f4e3e4882b94543954b05f06` | Distinto | 76 / 52597204310 |
| continuity-service-options-input-guard.test.mjs | `6fb56545e237db75e4b9b9e07b6c3e7da50a4103` | `6fb56545e237db75e4b9b9e07b6c3e7da50a4103` | Igual | 86 / — |
| continuity-store-public-facade-runtime.test.mjs | `15d54560f82da85910d7c56ecb7b5530f6d993cb` | `15d54560f82da85910d7c56ecb7b5530f6d993cb` | Igual | 70 / — |
| continuity-store.test.mjs | `83793b4f86db9ec070d6d2669032bed25f80216a` | `83793b4f86db9ec070d6d2669032bed25f80216a` | Igual | 73 / 52597204310 |
| mission-preview-input-resource-limit.test.mjs | `0da8f9caa4dbda97a9ce62c4158c7a255a90fe4c` | `0da8f9caa4dbda97a9ce62c4158c7a255a90fe4c` | Igual | 88 / — |
| mission-request-preview.test.mjs | `bf3d224261178125f2e06faab58b3527d4369c9c` | `bf3d224261178125f2e06faab58b3527d4369c9c` | Igual | 78 / — |

8/8 tienen correspondencia de ruta y recibo RC5, 6/8 conservan blob, 2/8 son distintos. Los ocho tienen posición npm registrada en el recibo de RC5 (run 52597574321 / job 162754798867); cuatro tienen además run directo 52597204310 / job 162753512897. Estos son recibos históricos exactos a RC5, no medición nueva. No se transfieren resultados al host Android por coincidencia de blob ni se declara seguridad del runner. §15.6 mantiene expresamente pendiente la revisión del alcance de la suite, y no autoriza ejecutar ninguna prueba.

## 3. Disposición útil
- H0 documental ya elaborado; no reabrir su conciliación completa. Mantener el residual de identidad material, independencia y eventual decisión de transporte operativo concreta.
- P1: reutilizar la matriz histórica, actualizar únicamente los dos módulos y los dos tests con identidad diferente cuando exista una tarea de compatibilidad autorizada. No volver a explorar familias de motores ni repetir ensayos de escritorio por este delta. Las cuatro diferencias identificadas no son defectos confirmados.
- La nueva dependencia registrada exige acreditar su compatibilidad si se evalúa un host, no instalarlo ni seleccionar tecnología hoy. P1 sigue NOT-RUN, paridad UNKNOWN; autorización de build/pruebas y alcance de la suite siguen separados. R3/O0 sigue bloqueando la acreditación de P0.
- Próximo frente documental si no aparece evidencia nueva de plataforma: revisar sólo la aceptación de la suite P1 ya existente en cuanto a su alcance no operativo, a partir de sus fuentes/recibos, sin instrumentar ataques, ejecutar ni preparar un harness. Detener esa vía si requiere un artefacto o decisión no disponible. Mantener lista de excepciones/decisiones sin inferir cambios de alcance.

## 4. Fuentes leídas
Rutas relativas a NEXO_NCS, excepto donde se indica. No realizar búsqueda global ni reinterpretar decisiones ya ratificadas.
| Fuente | Ref | Blob |
|---|---|---|
| RESEARCH/EXTERNAL_AI_REVIEWS/SNOW/NCS_M0_OWNER_DECISIONS_AND_AUTHORIZATION_REQUIRED_2026-11-10.md | 3875ca36c8b7cfd8a26db393c2c6297b1f0e3fbc | e4cc29e622e7810e50e6fc229361b7fe8cb9048a |
| RESEARCH/EXTERNAL_AI_REVIEWS/SNOW/NCS_M0_MINIMUM_SAFE_CLOSURE_PLAN_2026-11-10.md | 3875ca36c8b7cfd8a26db393c2c6297b1f0e3fbc | 4bd82da146779a4507a71b047afde8442340f23d |
| BUILD/NCS_M0_CLAUDE_ADVERSARIAL_CLOSURE_AUDIT_2026-12-28.md §§13–15.6 | base | 3b734f55b9688575403ee855ff90d9312caa08e4 |
| LAB/AUTHORITY_01_2026-12-30/README.md | base | ab38d657dc65588d5f800642acdc97859b075dfe |
| LAB/AUTHORITY_01_2026-12-30/HOST.tsv | base | b3b0ef291795acca3908173e5dcef6e3cd78eb09 |
| LAB/D14_SERIALIZATION_2026-12-28/RC5_RECEIPT.json | 72833dadce8776ba00e4d98458a5c1168c26fc44 | 577a32017aed6a46bba5ec5bc936034879ad9265 |
| HANDOFF/M0_P08_O7_W4_CANDIDATE_ADJUDICATION_2026-12-30.md | base | 9a911ea9a168a67b93424a9d97a220626c689a9b |

Sin ejecución, build, cambios de producto, contratos, gates, STATUS, workflows, main, RC4/RC5, efectos protegidos ni gastos solicitados. Cotejo documental de metadatos preexistentes, no garantía de paridad ni revisión exhaustiva de código.

M0 INCOMPLETE · H0 material UNKNOWN · P1 NOT-RUN · R3/O0 BLOCKING/UNKNOWN · B2/B3 OPEN · D14-OP UNKNOWN · Authorization NOT_EVALUATED · Protected effects STOP.

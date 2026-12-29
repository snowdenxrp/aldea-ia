# Evidencia, clasificación y recibos del expediente

**Fecha de consulta:** 2026-12-29 UTC. Sólo evidencia remota de GitHub y razonamiento estático; sin ejecutar pruebas, sin Nexo real, dispositivo, código/workflows/gates modificados ni efectos. Este registro no es firma/atestación propietaria ni resultado R1.

## 1. Referencias verificadas

| Ref de arranque | SHA remoto | Relación |
|---|---|---|
| ncs-m0-d14-serialized-resource-limit-lab-2026-12-28 | `008cba3552835a7be19ef85562884de6c7152c4d` | checkpoint solicitado; rama devuelta por branches-where-head. Base de este expediente. |
| ncs-m0-rc4-2026-12-29 | `bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5` | candidato RC4, sin modificación. |
| ncs-m0-chronicle-owner-publication-2026-12-29 | `128828afad2d93bd973413d0a54975f46ebe19f3` | padre RC4; commit altera sólo Chronicle store y test. No integrado aquí. |
| ncs-m0-claude-adversarial-audit-2026-12-28 | `593af0a3bd38be943107dd2886583520516dc110` | auditoría de fuente y TH-01 B. |
| ncs-m0-b2-lock-release-race-reproduction-2026-12-22 | `70f7757c5167e095690abaf321bf80dbac337f03` | evidencias B2 históricas. |
| ncs-m0-th01-b-p0-lab-source-2026-12-28 | `2019cdd593585ce894e86e021d043f7b1352922d` | laboratorio P0 en fuente; README declara R3/O0 UNKNOWN y NOT-BUILT/NOT-RUN. |

GET commits/branches/trees, ningún árbol consultado estaba truncado. Compare experimental Chronicle → checkpoint divergente (17 ahead, 5 behind); no mezclar bases. Todos los primeros cinco árboles tienen continuidad-store interno 440870f5…, bootstrap interno e23a6d00…, bootstrap contract 84f357f8…, en contraste Chronicle store/test diferentes en el experimental:

| Archivo | checkpoint / RC4 | Chronicle experimental |
|---|---|---|
| src/nexo/core/chronicle-store.mjs | 59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a | 9b0f3f3b2c043e61caafd81fe860b99724141dc4 |
| tests/nexo/chronicle-store.test.mjs | cef642f262b4456f2a3c39626781ba359c611650 | aa34470ed55306062146b50b7a988c7deccd8e12 |

**Ancla refutable:** esta equivalencia por blob es para fuente concreta y no significa mismo árbol, test ejecutado, ni cierre de Chronicle/B2. No reabrir RC1–RC3.

## 2. Reconciliación nueva de un error de referencia histórico

El BUILD Candidate Sufficiency §19.2, L157–158, menciona blobs anteriores 129ece5a… y 5c622a3c… para el ensayo pre-delete. Se verificaron por lectura remota del árbol de las **dos ejecuciones** mencionadas por el propietario (`aa7c81a1e660bcb773e7331a04f8f3a39e8d2ef4`, `05b0d4ec7c0d0244fc4ebd125fa8f74622d65e3d`):

| Artifact | aa7c81a1 (retry fix) | 05b0d4ec (pre-delete) | checkpoint |
|---|---|---|---|
| src/nexo/core/continuity-store-internal.mjs | 440870f546b2ce8e4c497b348945ca3b71253872 | idem | idem |
| tests/nexo/continuity-store.test.mjs | 83793b4f86db9ec070d6d2669032bed25f80216a | idem | idem |
| scratch/ncs/b2-lock-release-successor-race.test.mjs | 264e695ad7dda5ed4a47ebac9c15fc26e062040d | idem | idem |
| scratch/ncs/b2-lock-release-predelete-swap.test.mjs | ausente | 3352e08e5d7f2e70a2988f6cc33dacbd24b1d325 | idem |

**CONFIRMED:** desactualización de las dos referencias L157–158 (no modificar documento canónico aquí). El árbol exacto prueba identidad de los blobs corregidos y pruebas. **No** inferir ejecución de suite en checkpoint. La ejecución reportada retry/suite fue aa7c81a1; pre-delete FAIL fue 05b0d4ec; no transferir resultado runtime entre SHA, Node y entorno. El historial ya concilia esto en auditoría L445–448 y HANDOFF L68–85; esta tabla aporta verificación directa de los árboles históricos que cierra la discrepancia documental local. La corrección de release no se altera. Mantener no repetición.

## 3. Índice de fuentes exactas (checkpoint)

| Archivo | blob Git | Líneas/secciones reutilizadas |
|---|---|---|
| NEXO_NCS/STATUS.md | 8a9e20c9a86318d4f9ad1095d04e72d56e1c1d8f | 3–23 TH-01, 5250–5267 ratificación non-AVAILABLE |
| NEXO_NCS/MASTER/README.md | a369465f43e7a6f12cefe277b17b3b995d0d6f4f | completo |
| NEXO_NCS/MASTER/NEXO_STRATEGIC_VISION_AND_AUTONOMY_DIRECTIVE.md | 1da6463c8d80235483ced9cfeffa1105bb6a60c4 | 8–39 autonomía, autoridad y seguridad |
| NEXO_NCS/CORE/README.md | 82db0ac21edcb9a9bdcbb2760da8f48c7ad3ca36 | completo |
| NEXO_NCS/DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md | 6cc5b21448abc3d31e284aebda0d1b7be3e32514 | 19–45, D4 a continuación |
| NEXO_NCS/DECISIONS/NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md | 3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94 | 16–50 |
| NEXO_NCS/DECISIONS/NCS_M0_O7_P07_PROTECTED_ASSET_PERIMETER_OWNER_RATIFICATION_2026-11-27.md | ddb026275b64027f9fc95aab3861ed0614143c34 | 13–23 |
| NEXO_NCS/BUILD/NCS_M0_D2_P07_V2_2_NORMATIVE_CORRECTION_2026-11-03.md | 7ce10f7e02516da4438358c3d637a275001c6019 | 103–104, 137–151, 179–187 |
| NEXO_NCS/BUILD/NCS_M0_D2_P07_V2_3_NORMATIVE_DELTA_2026-11-03.md | 7a6fcd2e3d1c93fc725b43dd903f1d117efb9ee3 | 60, 78–119, 151–162 |
| NEXO_NCS/BUILD/NCS_M0_B2_B3_VERIFIABLE_DESIGN_PACKAGE_2026-11-28.md | 23d37c07686342b74734729d46856eb95d909274 | §§2–6 |
| NEXO_NCS/BUILD/NCS_M0_B2_B3_CANDIDATE_SUFFICIENCY_REVIEW_2026-11-28.md | d3abeec5da15e8d8d46d7c59aae853c3fc1b2bfd | §§2–6, 19–19.2 (L146–218) |
| NEXO_NCS/BUILD/NCS_M0_COMPOSED_ADMISSION_CRASH_CUT_ANALYSIS_2026-11-28.md | 1c700c023061239819e52c8a6a48a5d11a37747c | 25–64, 74–110 |
| NEXO_NCS/BUILD/NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md | 97e24c03d2c63dbab025a8a9912d788a63d9c125 | 21–44, 153–166 |
| NEXO_NCS/BUILD/NCS_M0_D2_P05_P07_CRASH_PERSISTENCE_AND_ADMISSION_PROOF_OBLIGATIONS_2026-11-07.md | 7af04a84748bb1174ca5c361d8d0ed24b8d97a43 | 16–22,43–48, 60–86 |
| NEXO_NCS/BUILD/NCS_M0_A1_A5_B1_B6_ACTOR_AND_OBLIGATION_TRACEABILITY_2026-11-28.md | 65ab25ffcba51f17ddf94777eaa1ead9ded65129 | 9–13, 60–87, §8 |
| NEXO_NCS/BUILD/NCS_M0_TERMUX_R1_OWNER_ACCEPTANCE_AND_E2_E3_EVIDENCE_2026-11-02.md | 3ba45d5fd9e9e3912047f198fc2838e46849ed6f | R1/E2/E3, L124–141; no actual device touched |
| NEXO_NCS/BUILD/NCS_M0_CLAUDE_ADVERSARIAL_CLOSURE_AUDIT_2026-12-28.md | 3e5ef6a9b58d65287440ebf840a150c5baf937a0 | §§2–3, L445–502, §12.5–13, §14–15 |
| NEXO_NCS/RESEARCH/NCS_M0_CLAUDE_B2_N1_SOURCE_REVIEW_PACKET_2026-12-28.md | 44b4c30a80498a19f7f8dd3f5023d4291ecbf02f | §5–6, predelete/retry probes |
| NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-12-19_CONTINUITY_CHECKPOINT.md | 01f36855e6e01e339ea4b0d23a0999f73495552b | 40–85, historial y no repetición |
| src/nexo/core/continuity-store-internal.mjs | 440870f546b2ce8e4c497b348945ca3b71253872 | L13,41–135,140–209,241–320,349–477,479–565 |
| src/nexo/core/continuity-store.mjs | 4a32531175ca42ea2bc34513d7be0fce640abd8c | 43–47 fachada load/commit |
| src/nexo/core/continuity-bootstrap-internal.mjs | e23a6d001d79faef4d32ceff90e520788ed9d8af | 4–22 |
| src/nexo/core/continuity-bootstrap-contract.mjs | 84f357f8b91642b3ac09b8cc5c0137e0a915c2d7 | 27–91 |
| scripts/nexo-continuity-bootstrap.mjs | 865459620a77f78b7848e64fceca848bef588663 | 29–84 |
| tests/nexo/continuity-bootstrap-positive-cli.test.mjs | 9e892cb98deb5821b716dd9b93b9295b2d55282f | 18–69,74–172 |
| tests/nexo/continuity-bootstrap-launcher.test.mjs | 0142713322cd8913f39c10c83f3e6c66de41a044 | 25–55 |

## 4. Ledger de hallazgos, sin duplicar

| ID | Clasificación | Evidencia / alcance |
|---|---|---|
| B2-R1 | CONFIRMED (histórico / fuente) | no segundo rm en blob actual; PASS reportado únicamente aa7c81a1 |
| B2-R2 | CONFIRMED (inyección histórica) | 05b0d4ec, caso pre-delete; R1 alcance UNKNOWN |
| B2-DOT-01 / B2-N1 | CONFIRMED falta de fence; CONDITIONAL pérdida r+1 | revisión/autoridad separadas y prueba propuesta; no ejecución |
| B2-DOT-02 | CONFIRMED seams, CONDITIONAL afectación | cleanup publicación/temporales por nombre; no actor real comprobado |
| B3-DOT-01 | CONFIRMED gap de fuente; CONDITIONAL readmisión | Set process-local, ausencia registro durable y O6 en módulo; no integración demostrada |
| B3-DOT-02 / B3-N1 | CONFIRMED predicado no histórico; CONDITIONAL recreación/efecto posterior no demostrado | cadena bootstrap devuelve STOPPED; indistinguibilidad H0/H1 |
| B3-DOT-03 / B3-N2 | PLAUSIBLE rollback de entorno, CONFIRMED argumento de indistinguibilidad bajo premisas | D-RB-04 no satisfecha; no ancla/restore real |
| Doble lectura token, FD libre o contador local como solución completa | REFUTED | contrato y contraejemplo de ventana/historial; no equivalencia a fence/monotonía |
| Frontera Android UID independiente y CAS ligado al sink | UNKNOWN, candidato PLAUSIBLE | P0/P1/O0 pendientes; no selección |

## 5. Recibos de publicaciones incrementales

Los siguientes archivos se crearon en la rama aislada, cada uno con HEAD y contenido exactos releídos de GitHub. Commit padre verificado desde el segundo fichero y path único; al final se verificará diff acumulado y los ocho blobs.

| Archivo | commit | blob | Verificación |
|---|---|---|---|
| README.md | `ba3446c20450de5247a3fdca1faf8d0cf191fa0d` | `28a2ace95279a45ae43a5b7a59387a09ad61b513` | HEAD, parent, único path y read-back exacto |
| B2_FINDINGS.md | `c1424b1584b2a9e25e13648843bf6c39bde7b5a7` | `87882119b315c7d7911a9b3341966d9f3fd9ee62` | HEAD, parent, único path y read-back exacto |
| B3_FINDINGS.md | `63204841169f2ff4c9069d64d6c9fb8817b3799a` | `077620f6554f6770b82969e250e0ce4fa21f5941` | HEAD, parent, único path y read-back exacto |
| PROPOSED_SOLUTIONS.md | `33c2f2fc9b17c18cc7ed0e631be67d41fc0b8731` | `6e29974808dde629e1cb04b42e609b52c9bc9457` | HEAD, parent, único path y read-back exacto |
| TEST_PLAN.md | `6c67dc98b5e20d9f0e3905407b52bef984405492` | `1ab325e74865b79375523afe07fc7b2dc8f82a4f` | HEAD, parent, único path y read-back exacto |

Este archivo y siguientes reciben SHA después de publicarse; no incluir su propio SHA dentro de sí. HANDOFF fijará anclas previas y la entrega externa incluirá el HEAD final verificado. No sobreescribimos STATUS canónico ni trabajo de otros agentes.

M0 INCOMPLETE; Authorization NOT_EVALUATED; Protected effects STOP; UNKNOWN-STOP.
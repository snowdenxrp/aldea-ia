# M0 — matriz de procedencia completa del conjunto histórico y preparación no operativa
Fecha 2027-01-01. Base f817ab261a9cda3708c8239d6e7e358795c86a2d, rama ncs-m0-external-review-continuity-2026-12-30, compare idéntico antes de trabajar. Complemento diferencial del expediente EXPERIMENTAL-COMPOSITION-IDENTITY-01, no nueva candidata de producto, no nueva ratificación, no ejecución.

## Fuentes y método
1. NEXO_NCS/LAB/C13_D14_OWNER_RECEIPT_2026-12-30/inputs.json, recuperado en 021220ce80e6dcc512b9b6cef6fd32cebfdfe830, blob be6241b5e40d07eb8ae792f0aca06999aae3e522. Contiene tres mapas nominales de 35 rutas: RC5 80534d5dfbfe862b78db4727c225aa7bc789365d, C13 ddc55dfcb0159abf40bd3f9fc134b44d5c4bbf1d, D14 fe515d7a4fddf26ed5465218a50c42958e81cab8. Se comparan los valores declarados de estos mapas, no se vuelve a consultar cada blob de producto.
2. NEXO_NCS/HANDOFF/M0_C13_D14_OWNER_ORIGINAL_CUSTODY_RECOVERY_2027-01-01.md, blob 6912b8041fc84437a3bdcca9a485e29838d49e11, índice nominal original/combined de los bytes previamente verificados. ZIP 228634 bytes SHA256 79cfc13f9a4ea5d91e12b0e5b6662bb0281aee037ec9d965909037bc47d8a0dd; manifiesto SHA256 140d31a84fb81e351b66d84fdcd9e226013a093f94b0d05e4f9b6956fa85b3f4. Library libfile_dbc15d1d14f4819184962768418607dc versión 0. No se extraen ni alteran los originales; se reutiliza custodia verificada.
3. M0_EXPERIMENTAL_COMPOSITION_IDENTITY_AND_COMPATIBILITY_2027-01-01.md, blob 790a31da622ff27170200a50df820416050fba93: cotejo P08 ya realizado; M0_INT_01_PREFLIGHT_CUSTODY_2026-12-31.md blob 4a49a23e56931083d1272dd32797e2a3208b0132: cinco artefactos P08 verificados históricamente, no contienen acreditación de append positivo. Se reutilizan, no se repite el preflight, hash de ZIP, inspección de los 26 ZIP ni cotejo INT13/14/15.
4. M0_INT_02_06_C13_R3_EVIDENCE_CHECKPOINT_2026-12-31.md blob 20e5dd5e93ab721100c42ab732237357d696cc0c; M0_INT_09_11_EVIDENCE_CHECKPOINT_2026-12-31.md blob 445d460e109fb5e2d119efb7dd7e62cd4a4e5ac7; M0_INT_12_13_EVIDENCE_CHECKPOINT_2026-12-31.md blob 847e95583100937f0c2e9c7a3be45f8ba1cc1786. Se conservan los alcances individuales de cada resultado.
Método nuevo: analizar exclusivamente los cinco mapas nominales (tres inputs, original y combined), comprobar coincidencia de conjuntos de rutas y comparar identificadores Git por ruta. No se inspeccionó código ni se aplicó parche. El registro es un índice derivado y referenciado; no es el manifiesto original del ZIP ni el de una candidata integral.

## Resultado de procedencia sobre las 35 rutas
Coinciden los conjuntos nominales 35/35 de los tres mapas de inputs y el índice histórico combined. Hay 29 iguales a los tres inputs; tres coinciden con C13 (incluidas dos rutas cuyo valor RC5 y D14 es null en inputs); dos coinciden con original pero no con ninguno de los tres inputs; una coincide únicamente con el resultado Owner histórico, no con original ni con los inputs. Frente a RC5: 29 iguales, cuatro diferentes con valor de partida, dos null declarados. Frente a original: 34 iguales y una diferente. No se confunde null de inputs con ausencia en todo el repositorio. No se infiere compatibilidad ni independencia de las rutas.

| Ruta | Bytes históricos | Git blob histórico combined | SHA256 histórico combined | Procedencia por igualdad documental |
|---|---:|---|---|---|
| package.json | 4730 | 3c9a831a6a8a30ec437215adea307880c2464549 | 2fe39368d19dc6c8942dfafbafddd19315b5430b32aa06a66f91d82d55ad4a31 | RC5/C13/D14 |
| scripts/nexo-chronicle-session.mjs | 3736 | 30a53de2f108aa255a1dfd61ce78c19788de160b | 91b1ebcbffee1499ad1c161731e007513ce7b911036415742ca8f0cbeb9ac829 | RC5/C13/D14 |
| src/nexo/adapters/chronicle-effect.mjs | 4886 | 6daf742eb0048724557151a728bf807613a854e9 | 032dc6c121d8d179d2d804ccc29d6b4cad508b9e58cbb9b0cdf201ae2f402b25 | RC5/C13/D14 |
| src/nexo/adapters/chronicle-observation.mjs | 4721 | 82c7531fcb143f38a5f121ffcc5b5ab44a9d419f | 42ad5def5d98f3bfa81a48ea14715a5585c9cfd44a371af60c394a18258babd1 | RC5/C13/D14 |
| src/nexo/application/chronicle-append.mjs | 20379 | a4084df45068ae66b3e0e2e4258ec62fa1e98286 | d23ee70de78285f2c5fd46dd90f9f65ca3f8288c11294f5df16a7de7e31b4212 | COMPOSICION HISTORICA |
| src/nexo/application/continuity-queries.mjs | 15442 | e1915e94e53e71d37a37952fead37ba62bdae79a | f83cb2a67fbccbb700a99fd785f675be1b62719d0a1f0f5e26877a2192e925d7 | RC5/C13/D14 |
| src/nexo/application/index.mjs | 501 | fd2f219f5f3731cb0badfe0b4ab2f26afdea14c3 | 5ab5b3fba2e372c35c70e7f284f15280dbc89fb093de33b938c55e7b6886e110 | RC5/C13/D14 |
| src/nexo/application/mission-request-preview.mjs | 1965 | 4e317b646d0c7b7403acfb63732dec8c3fe7778b | 27132dc4debf8da95008ad9f87f558738da1c511e42ce4f604fa44a66ab619ee | RC5/C13/D14 |
| src/nexo/core/chronicle-settlement-contract.mjs | 2451 | 4d04930cbf67b5943916cc497dd44b14c87e27bd | bba85b2340f560c35ca9f92fcc8b5dc885c161da48a3c96ec41c274ff6f22da6 | RC5/C13/D14 |
| src/nexo/core/chronicle-store.mjs | 19398 | 38e08728d2ff8e14282b5d7f1c1d941281d5b883 | a1fa9ff02c3616ea864eb3d382b9191aadd30b1b43f84a0db8bf15323bbd9f43 | RC5/C13/D14 |
| src/nexo/core/continuity-bootstrap-contract.mjs | 5253 | 84f357f8b91642b3ac09b8cc5c0137e0a915c2d7 | 7f03c39e3a0461c897476b965f4cbd8cd8f063517ffe7257ee189a8fe12609e3 | RC5/C13/D14 |
| src/nexo/core/continuity-bootstrap-internal.mjs | 1396 | e23a6d001d79faef4d32ceff90e520788ed9d8af | 700cd02a80f985677860a1c3ff1e3c4d8519d60f42252536cd0100b2315153b5 | RC5/C13/D14 |
| src/nexo/core/continuity-contract.mjs | 5841 | 6ea25fa828ca7ceb9c82984e2a7e768888b2cd8a | 65e74e853a5fbaf48a21f37620fd0968ad340f0058677f462dd0badb6b242573 | RC5/C13/D14 |
| src/nexo/core/continuity-data-guard.mjs | 2276 | 1aaca792c710be1f66021c1384510eb621d09401 | 339b34e22075ebe510ce01469b02f90a25f2599bf3ac6fe2c5aa052451bc5cf5 | RC5/C13/D14 |
| src/nexo/core/continuity-operations.mjs | 27337 | cc295e3bf9fe1c0c4ae7e0de172d0d22e8d9b3c5 | 2113fec1f16cb2ecff00b426a16492133bfc0668ec585143638e7f739d38ca53 | RC5/C13/D14 |
| src/nexo/core/continuity-owner.mjs | 44710 | 85130022410781ff57d1a26052a69a902309b208 | bf31e71f85b223b2c887a297d88d6f9c0bbf4b9f70dcfed8e587cb8224d09f7e | OWNER HISTORICO |
| src/nexo/core/continuity-service.mjs | 2912 | 8dbb81a21139bff03b8887ae9686d19b690deb04 | acb753803e9c33eb442a16adb90415c276c1b029e5012d1bf5e245fa90c689d3 | RC5/C13/D14 |
| src/nexo/core/continuity-snapshot.mjs | 2546 | 56cbd1753f1fa3fb67c3592e5a5664b58d96c4c3 | 441f9ab1e49b39aaf23d96fe14156723e458432c3abde92a42b066ff291eaf61 | RC5/C13/D14 |
| src/nexo/core/continuity-store-internal.mjs | 24377 | 440870f546b2ce8e4c497b348945ca3b71253872 | d8b728e4e4d509e255b822bf44068b7a713b3df5d742bb653597e41440737067 | RC5/C13/D14 |
| src/nexo/core/continuity-store.mjs | 1984 | 4a32531175ca42ea2bc34513d7be0fce640abd8c | 275f4ddcff2ceafa83b5c60cf49ec4b14d93d3c7e7645ad1e81d1c0ac85c619e | RC5/C13/D14 |
| src/nexo/core/contracts.mjs | 12776 | 47a60aa0414e0282ade8e39b7544745678dfb135 | e4f5d1873a5175f002a710aad0d596e537e8a47836c0d3c8298ae35511a5e89e | RC5/C13/D14 |
| src/nexo/core/lock-deadline.mjs | 1240 | 60f80eeb5f213fff539f5e4224a387898899d668 | 58be8ff797ac91d12dd1890bc7e24f729f59f86259d5161b1a7e05328f973123 | RC5/C13/D14 |
| src/nexo/core/mission-admission-contract.mjs | 5804 | d4ddd88c6c59827e944f8811d00e52cea336f0c1 | 5f662a5114ba82eb83fb00e2aeadead039d00fd1d030d19ef4561c62c1443b92 | RC5/C13/D14 |
| src/nexo/core/owner-backed-runtime.mjs | 25688 | 08aec6d152b9bbe5b8668761e575507ed6cbb9df | 73fe98ad52ac51db549d4b1cc0af30b901ce071c53801b3a15a2f8cb37dc2b5b | C13 |
| src/nexo/core/resource-limits.mjs | 5622 | e0aff457211a8e533f0ec102080d202b49c197a9 | 88e96c068a2ac1008bbd47b999bf928dfcf13dcb15ffcaa6a4d28b98541fb1e8 | RC5/C13/D14 |
| src/nexo/effect-adapter.js | 157 | e9d1c6983f33df2deeba4c0abb4ad929cb89cf81 | 60cbf6c0c4fdf57b0762a6e3cb6de2aee17d3b9ca0bab8ededee9ead200e03fa | RC5/C13/D14 |
| src/nexo/mission-memory.mjs | 9122 | 7154c1a2632328e14ca873f24f90b7c650f33956 | 6b69d75b25a48363c6caf698c335d7516142cb25a772b01687e095436a02a4e3 | RC5/C13/D14 |
| src/nexo/orchestrator.js | 10982 | 9f87a53fee59163c05dde30c8260cfe9b46208fa | 59220538170b71896cb9d2d41ccdbef4c111ad50aa95d7201ea3b4a1876b782d | RC5/C13/D14 |
| src/nexo/runtime.js | 9117 | 30095725e6676fb3dddfd510fbf1915c22694c50 | 58a8f82ce4f734ace9576055788837c9f72ac4c818b0965b636116a58ea02b21 | RC5/C13/D14 |
| src/shared/effect-adapter.mjs | 23818 | fd9dbbb55a5be8fff389f5e9f645920967e10415 | a04615afc4b090a2f2b7003b023bc7152ab41e75d570981b9ea1169fb7c679e8 | RC5/C13/D14 |
| tests/nexo/chronicle-lock-release-public-result.test.mjs | 3546 | ac714d6a33e88f50b10e19f131db9a8087a05380 | d65d5403329036dd7445344ff6493d6d222b7362c28fa729c00792cb0683a6e6 | C13 |
| tests/nexo/chronicle-recovery-receipt.test.mjs | 3943 | 4e9e30f9c02afec699e12f871787e124ca4cd7df | 8abddafcac1d67df2e8bfe7e1488c6ac7c149dd88b36a1824bec52c1ff4f1c38 | C13 |
| tests/nexo/chronicle-runtime.test.mjs | 113282 | 8e612adfc3de53b2f55105ce67de822f3c2252ec | ddac2917ecafb194b57063f74ce7ff3d21ba353803a9f6fb114d3c8f1befe638 | COMPOSICION HISTORICA |
| tests/nexo/helpers/virtual-time.mjs | 3607 | e6cd7fb8779bf465779c77a18a9b3b9c63734f55 | b24482933fa80fc03c0d200b4cb4c3eb65c18a3159361293bcc985e382cd8d29 | RC5/C13/D14 |
| tests/nexo/support/continuity-test-support.mjs | 2919 | b329cea29b63e8642a9d6b58aa29a248fd7af5ff | 61531fe1b77b4a44cc37c350e91699f0071d06e3bb5d5673d90d3edc0fcd63f3 | RC5/C13/D14 |

### Seis diferencias nominales frente a RC5
| Ruta | RC5 declarado | C13 declarado | D14 declarado | Original de laboratorio | Combined de laboratorio |
|---|---|---|---|---|---|
| src/nexo/application/chronicle-append.mjs | 898c5af1e93734666e2924a675503739ed17e9bf | edd13f5e52f504324e29d20c0624a4a4dba2c2a0 | f399fcf8cf572f051db33130d732d30f37253ca3 | a4084df45068ae66b3e0e2e4258ec62fa1e98286 | a4084df45068ae66b3e0e2e4258ec62fa1e98286 |
| src/nexo/core/continuity-owner.mjs | 6d1fa37745ca57e5ab5093b9cdcabf1ff5495261 | 6d1fa37745ca57e5ab5093b9cdcabf1ff5495261 | 6d1fa37745ca57e5ab5093b9cdcabf1ff5495261 | 6d1fa37745ca57e5ab5093b9cdcabf1ff5495261 | 85130022410781ff57d1a26052a69a902309b208 |
| src/nexo/core/owner-backed-runtime.mjs | a7a014489209273ce78d0103afa785728d4c467c | 08aec6d152b9bbe5b8668761e575507ed6cbb9df | a7a014489209273ce78d0103afa785728d4c467c | 08aec6d152b9bbe5b8668761e575507ed6cbb9df | 08aec6d152b9bbe5b8668761e575507ed6cbb9df |
| tests/nexo/chronicle-lock-release-public-result.test.mjs | null | ac714d6a33e88f50b10e19f131db9a8087a05380 | null | ac714d6a33e88f50b10e19f131db9a8087a05380 | ac714d6a33e88f50b10e19f131db9a8087a05380 |
| tests/nexo/chronicle-recovery-receipt.test.mjs | null | 4e9e30f9c02afec699e12f871787e124ca4cd7df | null | 4e9e30f9c02afec699e12f871787e124ca4cd7df | 4e9e30f9c02afec699e12f871787e124ca4cd7df |
| tests/nexo/chronicle-runtime.test.mjs | 96704027abe6dbde308ce9b86a4597985afe3069 | 8447fb73f3d962b7e49439ceca06a48784241c67 | 64f7532c15a2113254458f1de0720b3e9bfc2a2b | 8e612adfc3de53b2f55105ce67de822f3c2252ec | 8e612adfc3de53b2f55105ce67de822f3c2252ec |

## Límite de composición y residuales
- C13/D14/Owner: conjunto histórico de 35 rutas identificado. Los dos resultados de composición histórica no están en los tres inputs y sus bytes ya están custodiados; no es necesario reconstruirlos. El Owner posterior INT13/14 de otra identidad no sustituye al Owner histórico. La equivalencia funcional sigue UNKNOWN.
- P08: sus dos rutas declaradas pertenecen a esas 35. Una base igual y otra distinta, ambos resultados de identidad diferente, según expediente 790a31da622ff27170200a50df820416050fba93. No asumir que las otras 33 rutas históricas correspondan al conjunto P08 de 93; no se dispone aquí de identidad combinada. No materializar código, elegir versión, aplicar parche ni certificar composición.
- C13-R3 transporte: propuesta aislada y proyección 30/30 históricas; INT06 sólo contexto textual. No atribuir la propuesta al CLI combinado ni promover un resultado de interfaz. P08-SEM-C13-CLI-COMPOSITION-01 es una maqueta histórica, no una candidata.
- D14: B-envelope no seleccionado, evidencia parcial de representación y capacidad no transferible a otro Owner; suma de recibos no crea evidencia integrada. RCC suspendido según M0_INT_21_RCC_CONTROL_BOUND_CHECKPOINT_2027-01-01.md blob aa1f46765688055767839b1a1ad3c31c62eeb027; no reabrir.
- P05: M0_P05_FRESHNESS_DELTA_01_2026-12-31.md blob 2fc5dfb3638c397bce6fe3c9db91dc391ef5fb74, dictamen UNKNOWN, sin nuevo cotejo externo. B2/B3/O0 y P09: expedientes M0_O0_B3_CHAT_RECOVERY_2027-01-01.md blob de9a23f8a3d3be9d1a5f0acb263146193178b0f4 y M0_P09_DEPLOYMENT_COVERAGE_DELTA_01_2027-01-01.md blob 3346afd7d95e162af8b36de1e8f373b585ee12c5. Garantías integradas no acreditadas; no reiterar campañas.
- Candidata integral: UNKNOWN. Falta identidad auténtica completa y vínculo de evidencia con su entorno y alcance; no congelar. Los 35 son una copia histórica parcial, no tamaño total de producto. La cifra de 93 corresponde a otro laboratorio y no constituye el universo objetivo. D16 NOT-RUN. STOP ante UNKNOWN en la composición; ningún gate promovido.

## Directriz operativa del propietario (ratificada en conversación, 2027-01-01)
Maximizar avance útil por ronda sin comprometer integridad. Completar bloques de verificación, trabajo, documentación, publicación y comprobación remota; no solicitar 'continúa' o permisos redundantes. Consultar antecedentes y reutilizar resultados, distinguir hechos y pendientes, cambiar a una obligación independiente si existe evidencia nueva; no repetir investigación por falta de progreso. Usar razonamiento avanzado selectivamente cuando haga falta. Detenerse justificadamente ante incertidumbre real, límites técnicos o decisiones reservadas al propietario. La directriz es de coordinación, no cambia contratos, alcance M0, autorización de efectos ni garantías existentes. No implica autonomía de autorización de Nexo. Seguro primero, poderoso después; evolucionar sin perder su integridad.

## Disposición
Expediente de procedencia diferencial DOCUMENTED; preparación no operativa limitada a esta matriz de identidades. Sin nuevos bytes de producto ni identidad de candidata integral. Preservar los originales en sus ubicaciones verificadas; no volver a generar un manifiesto original. No repetir este cotejo sin cambio de inputs. No se ejecutó Nexo, pruebas, Codex ni instrumentos históricos; sin cambios de producto, contratos, gates, STATUS, main o workflows, sin efectos protegidos ni gastos adicionales solicitados. Publicación exclusivamente documental en rama aislada.

M0 INCOMPLETE · Authorization NOT_EVALUATED · Protected effects STOP.

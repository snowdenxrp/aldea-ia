# C13/D14/Owner — recuperación y custodia de originales (2027-01-01)
Base solicitada 7d8ea9fa7255bfea4fb8c92c79a3516ca4489175; HEAD comprobado 021220ce80e6dcc512b9b6cef6fd32cebfdfe830, +1/-0, único delta M0_CHAT_RECOVERY_RELEVO_2027-01-01.md. No se reejecutó Nexo ni se reconstruyeron archivos.
## Hallazgo primario
Se localizó en el espacio histórico retenido de este chat el directorio joint-01, con original/ (antes de la corrección owner), combined/ (después) y evidence/. Se leyeron bytes existentes sin cambiar fuentes. La procedencia declarada es esta copia retenida, no un nuevo checkout ni una nueva composición. Las fechas de origen no se prueban por timestamps del sistema; la identidad se fija con el recibo histórico remoto.
Fuente: LAB/C13_D14_OWNER_RECEIPT_2026-12-30/inputs.json blob be6241b5e40d07eb8ae792f0aca06999aae3e522 y receipt.json blob 4e806d1af6299ae84563a63f1d7a1e052db7d007, ambos en 021220ce80e6dcc512b9b6cef6fd32cebfdfe830; también índice del relevo y misiones Dot previas. Se verificó identidad de Git blob por bytes y cálculo SHA-256, sin ejecutar instrumentos históricos.
- combined/: 35/35 coinciden exactamente con receipt.after, cero faltantes, diferentes o extras.
- original/: 35/35 coinciden exactamente con receipt.before, cero faltantes, diferentes o extras.
- evidence/: 10/10 auxiliares coinciden con los SHA-256 del recibo, y receipt.json coincide con el blob remoto. inputs.json también coincide con su blob remoto.
- Resultado: RECUPERACIÓN DE BYTES 35/35, ambas versiones conservadas (70 archivos por ruta, con duplicidad de contenido entre versiones), 11 auxiliares/recibo. No es una nueva validación de producto.
## Custodia
Archivo privado de Library: NEXO_C13_D14_OWNER_ORIGINALES_2026-12-30.zip; library_file_id libfile_dbc15d1d14f4819184962768418607dc; file_id file_000000000870922f85358e85533330cf; versión 0.
Bytes: 228634; SHA-256 ZIP: 79cfc13f9a4ea5d91e12b0e5b6662bb0281aee037ec9d965909037bc47d8a0dd. SHA-256 MANIFEST.json: 140d31a84fb81e351b66d84fdcd9e226013a093f94b0d05e4f9b6956fa85b3f4.
ZIP contiene 81 archivos de evidencia y dos manifiestos (83 entradas); comprobación de integridad ZIP y recalculo de SHA-256 y Git blob por entrada favorable. Se guardó y materializó nuevamente la versión exacta en directorio distinto: igualdad byte a byte confirmada. Los originales permanecen intactos. No se publican bytes de producto en GitHub; sólo el presente índice de custodia.
## Registro nominal de 26 ZIP
UNKNOWN / STOP exclusivamente para ese registro. El relevo anterior y las misiones Dot informaron cifras 16/35, 17/35 y 19 pendientes sin instrumento/salida nominal. Consulta focal de historial no localizó archivo ni salida primaria; no se han reinspeccionado ZIP anteriores, no se tomó el historial narrativo como inventario original. No se necesita ese cotejo para identificar los 35 bytes originales ya recuperados, pero no se da por recuperado el registro histórico. Si aparece por separado, conservarlo; no repetir la campaña. No hay originales faltantes de receipt.before/after.
## Índice nominal actual (no es el registro de los 26 ZIP)
| Ruta en ZIP | Bytes | Git blob | SHA-256 |
|---|---:|---|---|
| original/package.json | 4730 | 3c9a831a6a8a30ec437215adea307880c2464549 | 2fe39368d19dc6c8942dfafbafddd19315b5430b32aa06a66f91d82d55ad4a31 |
| original/scripts/nexo-chronicle-session.mjs | 3736 | 30a53de2f108aa255a1dfd61ce78c19788de160b | 91b1ebcbffee1499ad1c161731e007513ce7b911036415742ca8f0cbeb9ac829 |
| original/src/nexo/adapters/chronicle-effect.mjs | 4886 | 6daf742eb0048724557151a728bf807613a854e9 | 032dc6c121d8d179d2d804ccc29d6b4cad508b9e58cbb9b0cdf201ae2f402b25 |
| original/src/nexo/adapters/chronicle-observation.mjs | 4721 | 82c7531fcb143f38a5f121ffcc5b5ab44a9d419f | 42ad5def5d98f3bfa81a48ea14715a5585c9cfd44a371af60c394a18258babd1 |
| original/src/nexo/application/chronicle-append.mjs | 20379 | a4084df45068ae66b3e0e2e4258ec62fa1e98286 | d23ee70de78285f2c5fd46dd90f9f65ca3f8288c11294f5df16a7de7e31b4212 |
| original/src/nexo/application/continuity-queries.mjs | 15442 | e1915e94e53e71d37a37952fead37ba62bdae79a | f83cb2a67fbccbb700a99fd785f675be1b62719d0a1f0f5e26877a2192e925d7 |
| original/src/nexo/application/index.mjs | 501 | fd2f219f5f3731cb0badfe0b4ab2f26afdea14c3 | 5ab5b3fba2e372c35c70e7f284f15280dbc89fb093de33b938c55e7b6886e110 |
| original/src/nexo/application/mission-request-preview.mjs | 1965 | 4e317b646d0c7b7403acfb63732dec8c3fe7778b | 27132dc4debf8da95008ad9f87f558738da1c511e42ce4f604fa44a66ab619ee |
| original/src/nexo/core/chronicle-settlement-contract.mjs | 2451 | 4d04930cbf67b5943916cc497dd44b14c87e27bd | bba85b2340f560c35ca9f92fcc8b5dc885c161da48a3c96ec41c274ff6f22da6 |
| original/src/nexo/core/chronicle-store.mjs | 19398 | 38e08728d2ff8e14282b5d7f1c1d941281d5b883 | a1fa9ff02c3616ea864eb3d382b9191aadd30b1b43f84a0db8bf15323bbd9f43 |
| original/src/nexo/core/continuity-bootstrap-contract.mjs | 5253 | 84f357f8b91642b3ac09b8cc5c0137e0a915c2d7 | 7f03c39e3a0461c897476b965f4cbd8cd8f063517ffe7257ee189a8fe12609e3 |
| original/src/nexo/core/continuity-bootstrap-internal.mjs | 1396 | e23a6d001d79faef4d32ceff90e520788ed9d8af | 700cd02a80f985677860a1c3ff1e3c4d8519d60f42252536cd0100b2315153b5 |
| original/src/nexo/core/continuity-contract.mjs | 5841 | 6ea25fa828ca7ceb9c82984e2a7e768888b2cd8a | 65e74e853a5fbaf48a21f37620fd0968ad340f0058677f462dd0badb6b242573 |
| original/src/nexo/core/continuity-data-guard.mjs | 2276 | 1aaca792c710be1f66021c1384510eb621d09401 | 339b34e22075ebe510ce01469b02f90a25f2599bf3ac6fe2c5aa052451bc5cf5 |
| original/src/nexo/core/continuity-operations.mjs | 27337 | cc295e3bf9fe1c0c4ae7e0de172d0d22e8d9b3c5 | 2113fec1f16cb2ecff00b426a16492133bfc0668ec585143638e7f739d38ca53 |
| original/src/nexo/core/continuity-owner.mjs | 44690 | 6d1fa37745ca57e5ab5093b9cdcabf1ff5495261 | 28bd6ee62363c5c803f4e8b816bb2f12a82c33c192fbc57d5012e2ec0a8c91d0 |
| original/src/nexo/core/continuity-service.mjs | 2912 | 8dbb81a21139bff03b8887ae9686d19b690deb04 | acb753803e9c33eb442a16adb90415c276c1b029e5012d1bf5e245fa90c689d3 |
| original/src/nexo/core/continuity-snapshot.mjs | 2546 | 56cbd1753f1fa3fb67c3592e5a5664b58d96c4c3 | 441f9ab1e49b39aaf23d96fe14156723e458432c3abde92a42b066ff291eaf61 |
| original/src/nexo/core/continuity-store-internal.mjs | 24377 | 440870f546b2ce8e4c497b348945ca3b71253872 | d8b728e4e4d509e255b822bf44068b7a713b3df5d742bb653597e41440737067 |
| original/src/nexo/core/continuity-store.mjs | 1984 | 4a32531175ca42ea2bc34513d7be0fce640abd8c | 275f4ddcff2ceafa83b5c60cf49ec4b14d93d3c7e7645ad1e81d1c0ac85c619e |
| original/src/nexo/core/contracts.mjs | 12776 | 47a60aa0414e0282ade8e39b7544745678dfb135 | e4f5d1873a5175f002a710aad0d596e537e8a47836c0d3c8298ae35511a5e89e |
| original/src/nexo/core/lock-deadline.mjs | 1240 | 60f80eeb5f213fff539f5e4224a387898899d668 | 58be8ff797ac91d12dd1890bc7e24f729f59f86259d5161b1a7e05328f973123 |
| original/src/nexo/core/mission-admission-contract.mjs | 5804 | d4ddd88c6c59827e944f8811d00e52cea336f0c1 | 5f662a5114ba82eb83fb00e2aeadead039d00fd1d030d19ef4561c62c1443b92 |
| original/src/nexo/core/owner-backed-runtime.mjs | 25688 | 08aec6d152b9bbe5b8668761e575507ed6cbb9df | 73fe98ad52ac51db549d4b1cc0af30b901ce071c53801b3a15a2f8cb37dc2b5b |
| original/src/nexo/core/resource-limits.mjs | 5622 | e0aff457211a8e533f0ec102080d202b49c197a9 | 88e96c068a2ac1008bbd47b999bf928dfcf13dcb15ffcaa6a4d28b98541fb1e8 |
| original/src/nexo/effect-adapter.js | 157 | e9d1c6983f33df2deeba4c0abb4ad929cb89cf81 | 60cbf6c0c4fdf57b0762a6e3cb6de2aee17d3b9ca0bab8ededee9ead200e03fa |
| original/src/nexo/mission-memory.mjs | 9122 | 7154c1a2632328e14ca873f24f90b7c650f33956 | 6b69d75b25a48363c6caf698c335d7516142cb25a772b01687e095436a02a4e3 |
| original/src/nexo/orchestrator.js | 10982 | 9f87a53fee59163c05dde30c8260cfe9b46208fa | 59220538170b71896cb9d2d41ccdbef4c111ad50aa95d7201ea3b4a1876b782d |
| original/src/nexo/runtime.js | 9117 | 30095725e6676fb3dddfd510fbf1915c22694c50 | 58a8f82ce4f734ace9576055788837c9f72ac4c818b0965b636116a58ea02b21 |
| original/src/shared/effect-adapter.mjs | 23818 | fd9dbbb55a5be8fff389f5e9f645920967e10415 | a04615afc4b090a2f2b7003b023bc7152ab41e75d570981b9ea1169fb7c679e8 |
| original/tests/nexo/chronicle-lock-release-public-result.test.mjs | 3546 | ac714d6a33e88f50b10e19f131db9a8087a05380 | d65d5403329036dd7445344ff6493d6d222b7362c28fa729c00792cb0683a6e6 |
| original/tests/nexo/chronicle-recovery-receipt.test.mjs | 3943 | 4e9e30f9c02afec699e12f871787e124ca4cd7df | 8abddafcac1d67df2e8bfe7e1488c6ac7c149dd88b36a1824bec52c1ff4f1c38 |
| original/tests/nexo/chronicle-runtime.test.mjs | 113282 | 8e612adfc3de53b2f55105ce67de822f3c2252ec | ddac2917ecafb194b57063f74ce7ff3d21ba353803a9f6fb114d3c8f1befe638 |
| original/tests/nexo/helpers/virtual-time.mjs | 3607 | e6cd7fb8779bf465779c77a18a9b3b9c63734f55 | b24482933fa80fc03c0d200b4cb4c3eb65c18a3159361293bcc985e382cd8d29 |
| original/tests/nexo/support/continuity-test-support.mjs | 2919 | b329cea29b63e8642a9d6b58aa29a248fd7af5ff | 61531fe1b77b4a44cc37c350e91699f0071d06e3bb5d5673d90d3edc0fcd63f3 |
| combined/package.json | 4730 | 3c9a831a6a8a30ec437215adea307880c2464549 | 2fe39368d19dc6c8942dfafbafddd19315b5430b32aa06a66f91d82d55ad4a31 |
| combined/scripts/nexo-chronicle-session.mjs | 3736 | 30a53de2f108aa255a1dfd61ce78c19788de160b | 91b1ebcbffee1499ad1c161731e007513ce7b911036415742ca8f0cbeb9ac829 |
| combined/src/nexo/adapters/chronicle-effect.mjs | 4886 | 6daf742eb0048724557151a728bf807613a854e9 | 032dc6c121d8d179d2d804ccc29d6b4cad508b9e58cbb9b0cdf201ae2f402b25 |
| combined/src/nexo/adapters/chronicle-observation.mjs | 4721 | 82c7531fcb143f38a5f121ffcc5b5ab44a9d419f | 42ad5def5d98f3bfa81a48ea14715a5585c9cfd44a371af60c394a18258babd1 |
| combined/src/nexo/application/chronicle-append.mjs | 20379 | a4084df45068ae66b3e0e2e4258ec62fa1e98286 | d23ee70de78285f2c5fd46dd90f9f65ca3f8288c11294f5df16a7de7e31b4212 |
| combined/src/nexo/application/continuity-queries.mjs | 15442 | e1915e94e53e71d37a37952fead37ba62bdae79a | f83cb2a67fbccbb700a99fd785f675be1b62719d0a1f0f5e26877a2192e925d7 |
| combined/src/nexo/application/index.mjs | 501 | fd2f219f5f3731cb0badfe0b4ab2f26afdea14c3 | 5ab5b3fba2e372c35c70e7f284f15280dbc89fb093de33b938c55e7b6886e110 |
| combined/src/nexo/application/mission-request-preview.mjs | 1965 | 4e317b646d0c7b7403acfb63732dec8c3fe7778b | 27132dc4debf8da95008ad9f87f558738da1c511e42ce4f604fa44a66ab619ee |
| combined/src/nexo/core/chronicle-settlement-contract.mjs | 2451 | 4d04930cbf67b5943916cc497dd44b14c87e27bd | bba85b2340f560c35ca9f92fcc8b5dc885c161da48a3c96ec41c274ff6f22da6 |
| combined/src/nexo/core/chronicle-store.mjs | 19398 | 38e08728d2ff8e14282b5d7f1c1d941281d5b883 | a1fa9ff02c3616ea864eb3d382b9191aadd30b1b43f84a0db8bf15323bbd9f43 |
| combined/src/nexo/core/continuity-bootstrap-contract.mjs | 5253 | 84f357f8b91642b3ac09b8cc5c0137e0a915c2d7 | 7f03c39e3a0461c897476b965f4cbd8cd8f063517ffe7257ee189a8fe12609e3 |
| combined/src/nexo/core/continuity-bootstrap-internal.mjs | 1396 | e23a6d001d79faef4d32ceff90e520788ed9d8af | 700cd02a80f985677860a1c3ff1e3c4d8519d60f42252536cd0100b2315153b5 |
| combined/src/nexo/core/continuity-contract.mjs | 5841 | 6ea25fa828ca7ceb9c82984e2a7e768888b2cd8a | 65e74e853a5fbaf48a21f37620fd0968ad340f0058677f462dd0badb6b242573 |
| combined/src/nexo/core/continuity-data-guard.mjs | 2276 | 1aaca792c710be1f66021c1384510eb621d09401 | 339b34e22075ebe510ce01469b02f90a25f2599bf3ac6fe2c5aa052451bc5cf5 |
| combined/src/nexo/core/continuity-operations.mjs | 27337 | cc295e3bf9fe1c0c4ae7e0de172d0d22e8d9b3c5 | 2113fec1f16cb2ecff00b426a16492133bfc0668ec585143638e7f739d38ca53 |
| combined/src/nexo/core/continuity-owner.mjs | 44710 | 85130022410781ff57d1a26052a69a902309b208 | bf31e71f85b223b2c887a297d88d6f9c0bbf4b9f70dcfed8e587cb8224d09f7e |
| combined/src/nexo/core/continuity-service.mjs | 2912 | 8dbb81a21139bff03b8887ae9686d19b690deb04 | acb753803e9c33eb442a16adb90415c276c1b029e5012d1bf5e245fa90c689d3 |
| combined/src/nexo/core/continuity-snapshot.mjs | 2546 | 56cbd1753f1fa3fb67c3592e5a5664b58d96c4c3 | 441f9ab1e49b39aaf23d96fe14156723e458432c3abde92a42b066ff291eaf61 |
| combined/src/nexo/core/continuity-store-internal.mjs | 24377 | 440870f546b2ce8e4c497b348945ca3b71253872 | d8b728e4e4d509e255b822bf44068b7a713b3df5d742bb653597e41440737067 |
| combined/src/nexo/core/continuity-store.mjs | 1984 | 4a32531175ca42ea2bc34513d7be0fce640abd8c | 275f4ddcff2ceafa83b5c60cf49ec4b14d93d3c7e7645ad1e81d1c0ac85c619e |
| combined/src/nexo/core/contracts.mjs | 12776 | 47a60aa0414e0282ade8e39b7544745678dfb135 | e4f5d1873a5175f002a710aad0d596e537e8a47836c0d3c8298ae35511a5e89e |
| combined/src/nexo/core/lock-deadline.mjs | 1240 | 60f80eeb5f213fff539f5e4224a387898899d668 | 58be8ff797ac91d12dd1890bc7e24f729f59f86259d5161b1a7e05328f973123 |
| combined/src/nexo/core/mission-admission-contract.mjs | 5804 | d4ddd88c6c59827e944f8811d00e52cea336f0c1 | 5f662a5114ba82eb83fb00e2aeadead039d00fd1d030d19ef4561c62c1443b92 |
| combined/src/nexo/core/owner-backed-runtime.mjs | 25688 | 08aec6d152b9bbe5b8668761e575507ed6cbb9df | 73fe98ad52ac51db549d4b1cc0af30b901ce071c53801b3a15a2f8cb37dc2b5b |
| combined/src/nexo/core/resource-limits.mjs | 5622 | e0aff457211a8e533f0ec102080d202b49c197a9 | 88e96c068a2ac1008bbd47b999bf928dfcf13dcb15ffcaa6a4d28b98541fb1e8 |
| combined/src/nexo/effect-adapter.js | 157 | e9d1c6983f33df2deeba4c0abb4ad929cb89cf81 | 60cbf6c0c4fdf57b0762a6e3cb6de2aee17d3b9ca0bab8ededee9ead200e03fa |
| combined/src/nexo/mission-memory.mjs | 9122 | 7154c1a2632328e14ca873f24f90b7c650f33956 | 6b69d75b25a48363c6caf698c335d7516142cb25a772b01687e095436a02a4e3 |
| combined/src/nexo/orchestrator.js | 10982 | 9f87a53fee59163c05dde30c8260cfe9b46208fa | 59220538170b71896cb9d2d41ccdbef4c111ad50aa95d7201ea3b4a1876b782d |
| combined/src/nexo/runtime.js | 9117 | 30095725e6676fb3dddfd510fbf1915c22694c50 | 58a8f82ce4f734ace9576055788837c9f72ac4c818b0965b636116a58ea02b21 |
| combined/src/shared/effect-adapter.mjs | 23818 | fd9dbbb55a5be8fff389f5e9f645920967e10415 | a04615afc4b090a2f2b7003b023bc7152ab41e75d570981b9ea1169fb7c679e8 |
| combined/tests/nexo/chronicle-lock-release-public-result.test.mjs | 3546 | ac714d6a33e88f50b10e19f131db9a8087a05380 | d65d5403329036dd7445344ff6493d6d222b7362c28fa729c00792cb0683a6e6 |
| combined/tests/nexo/chronicle-recovery-receipt.test.mjs | 3943 | 4e9e30f9c02afec699e12f871787e124ca4cd7df | 8abddafcac1d67df2e8bfe7e1488c6ac7c149dd88b36a1824bec52c1ff4f1c38 |
| combined/tests/nexo/chronicle-runtime.test.mjs | 113282 | 8e612adfc3de53b2f55105ce67de822f3c2252ec | ddac2917ecafb194b57063f74ce7ff3d21ba353803a9f6fb114d3c8f1befe638 |
| combined/tests/nexo/helpers/virtual-time.mjs | 3607 | e6cd7fb8779bf465779c77a18a9b3b9c63734f55 | b24482933fa80fc03c0d200b4cb4c3eb65c18a3159361293bcc985e382cd8d29 |
| combined/tests/nexo/support/continuity-test-support.mjs | 2919 | b329cea29b63e8642a9d6b58aa29a248fd7af5ff | 61531fe1b77b4a44cc37c350e91699f0071d06e3bb5d5673d90d3edc0fcd63f3 |
| evidence/compose.py | 1016 | b398736c08ea4cc9a82c03b168826ff419bc476b | b6a1997610aa7add91cc9f3e18ae374db613994334ebbd433624e3ddee1bc084 |
| evidence/confirm.py | 3036 | 33b1c0ad50749e3028374d39a6163ead799e0519 | abf6ebea1968664bf848e27913aac13dfd21ddbe0129def8ef2bce54b67c122b |
| evidence/cross.mjs | 6050 | 8b29b81e70f0c509b1a3af8fe6903e46e15c7aca | 1eb36152359b8c2e0d2b6e62a45f7445d0d4baf12236fe9d0615a9e17799439c |
| evidence/cross.sh | 540 | f000f70eca983fd9dc39784ded7ac81aadc0f6b4 | b04efef9a1e78aacf22be2e2d6da3bfb73d1832de372cc925f9514a7ea8fbb81 |
| evidence/inputs.json | 9432 | be6241b5e40d07eb8ae792f0aca06999aae3e522 | 20e42ba7e8bd9b7c106a60f81a36ce1b8301e1e9866063832ca21921ce46fe80 |
| evidence/negative.py | 567 | 2679f350efed5f4d165d6f463b0cfa0f551a8322 | 067078669ace3de41ac2334cefddd00efe71ed35ae62d98614b666574245b466 |
| evidence/negative.sh | 487 | 90835ae44a3777d38c6072b849e8aa62366af93c | 00c21a5d15c66c3e79864eae7fe2f5fb59cd099c1abca65b0e22c85a64afc212 |
| evidence/receipt.json | 18047 | 4e806d1af6299ae84563a63f1d7a1e052db7d007 | 92d7c11e094e5f5515d6a31baadb7a4f4aee8b6d9d255ed3efb95924e6f9135c |
| evidence/run.sh | 518 | 6229c10ae61358677e06f1e9306dbeec12232617 | c571e4fdc13588f3de5e6079edf44f744a588e58688e4c969e897a7e91b016d2 |
| evidence/scope.patch | 904 | f88df58ee1e89505f4c7d8e81ff81a74783e6597 | 2c54d903c5d5d7f6fb25525705e26666eda29618808c68b48b724b948f225ec6 |
| evidence/verify.py | 2599 | d8d91ee66411eb143223d64849bfa890c7bf97f1 | 8ee802ddc6785e8e0994304ae1470e286e33205b34e0f3830c105a7809fbcec4 |
## Disposición
Se resuelve la brecha de custodia de los 35 archivos históricos. No se acredita igualdad con otra candidata posterior sin su propio cotejo; no se autoriza reconstrucción, freeze, integración, nuevo laboratorio ni D16. Mantener M0 INCOMPLETE, Authorization NOT_EVALUATED, Protected effects STOP. C13/D14 y otros gates sin cambios. Próximo chat: reutilizar el paquete verificado; no volver a buscar los 35 ni repetir inspección de los 26 ZIP. Sin gastos adicionales ni cambios a producto/contratos/STATUS/gates/main/RC4/RC5/workflows.

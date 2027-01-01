# M0 — expediente documental de identidad y compatibilidad C13/D14/Owner/P08
Fecha 2027-01-01. Misión: EXPERIMENTAL-COMPOSITION-IDENTITY-01. Base aabdc84d592216ab2263b337a0680d53db6d561f; compare con rama ncs-m0-external-review-continuity-2026-12-30: identical, 0 ahead/0 behind, antes de publicar. Alcance: identificación de insumos y compatibilidad documental, no composición de código, no freeze, no ejecución. M0 INCOMPLETE; Authorization NOT_EVALUATED; Protected effects STOP.

## 1. Fuentes y antecedentes reutilizados
- Custodia M0_C13_D14_OWNER_ORIGINAL_CUSTODY_RECOVERY_2027-01-01.md, blob 6912b8041fc84437a3bdcca9a485e29838d49e11, leído en la base. ZIP original 228634 bytes SHA256 79cfc13f9a4ea5d91e12b0e5b6662bb0281aee037ec9d965909037bc47d8a0dd; MANIFEST.json SHA256 140d31a84fb81e351b66d84fdcd9e226013a093f94b0d05e4f9b6956fa85b3f4. Library libfile_dbc15d1d14f4819184962768418607dc versión 0. Custodia anterior verificó 35/35 antes y 35/35 después por bytes, además de auxiliares. Se reutiliza el índice publicado, sin recalcular el ZIP ni reconstruirlo. El registro nominal del antiguo cotejo de 26 ZIP continúa UNKNOWN y no se repite.
- D16 delta de identidad M0_D16_CANDIDATE_IDENTITY_DELTA_2026-12-31.md, blob 2b40b7891b501fd21b8dca6db10bfbeead85e771, leído en base; unión de siete rutas conocidas, no censo integral. RC5 80534d5dfbfe862b78db4727c225aa7bc789365d; C13 ddc55dfcb0159abf40bd3f9fc134b44d5c4bbf1d; D14 fe515d7a4fddf26ed5465218a50c42958e81cab8.
- P08 recibo primario NEXO_NCS/LAB/P08_SEM_REJECTION_2026-12-30/receipt.json, blob b2109da44c4875042c446803d285a0dd44394941, leído en eeff034e8861c924dd11d110d6ed559dc9d1076b. No se localiza esa ruta en la base documental; se usó el SHA histórico declarado. Declara RC5 como base, copia parcial de 93 archivos, 91 sin cambio y dos cambios. P08-SEM.patch SHA256 25c1700d5bd4b0cc1cea50784c76ec44e5cdc542ea24384c8088bd603774c9cb según recibo; no se aplica ni inspecciona el parche. El SHA documental eeff034e no es un árbol de producto con P08 aplicado.
- M0_INT_C13_D14_OWNER_IDENTITY_COTEJO_2027-01-01.md blob aecb1a37f9031433840d8a2c579caa149fca6a21: 10 iguales, 1 diferente, 24 sin cotejo comparable; se preserva su alcance, no se repite INT-M0-13/14/15.
- M0_P08_CLI_ORIGINAL_RECOVERY_2027-01-01.md blob 4cb60357612ac100bd73a53e040131026ce0ed72: ZIP 3479 bytes SHA256 d59350a810908c088b8ad16119dd37a9a47245413f6f7cd5826c3ead9969acf4; SHA256SUMS d7a646d95d04e364d8ca24890afb5d29561c9652400c8ceef13b218aca80c450; 8/8 verificados anteriormente; maqueta de representación, no producto ni CLI funcional. Segunda identidad auténtica sigue UNKNOWN; no se recotejan copias.
- M0_P08_INTEGRATION_READINESS_01_CHECKPOINT_2027-01-01.md blob 9ea26bd9388ba315e3dded1431e0d79640efded9 y M0_CANDIDATE_FREEZE_READINESS_01_2027-01-01.md blob 79bdfc4a269207f72b97c0b3218ff4d1eee8c771: identidad de candidata integral UNKNOWN. No repetir pruebas ni búsquedas equivalentes.

## 2. Delta nuevo: cruce de identidades por ruta
Se compararon los identificadores Git del índice de custodia con changed.before/after del recibo P08. No se leyó ni modificó código; no se ratifica ninguna semántica nueva. La comparación de nombres por sí sola no se usa como prueba de identidad.

| Ruta | Histórico combined (Git blob) | P08 before (Git blob) | P08 after (Git blob) | Resultado documental |
|---|---|---|---|---|
| src/nexo/application/chronicle-append.mjs | a4084df45068ae66b3e0e2e4258ec62fa1e98286 | 898c5af1e93734666e2924a675503739ed17e9bf | bf6eac7eb51e2bf4ac23833e060e63f0442b5bbc | BASE DIFFERENT; resultado diferente |
| src/nexo/core/owner-backed-runtime.mjs | 08aec6d152b9bbe5b8668761e575507ed6cbb9df | — | — | Sin delta P08 declarado para esta ruta |
| tests/nexo/chronicle-runtime.test.mjs | 8e612adfc3de53b2f55105ce67de822f3c2252ec | — | — | Sin delta P08 declarado para esta ruta |
| tests/nexo/chronicle-lock-release-public-result.test.mjs | ac714d6a33e88f50b10e19f131db9a8087a05380 | — | — | Sin delta P08 declarado para esta ruta |
| tests/nexo/chronicle-recovery-receipt.test.mjs | 4e9e30f9c02afec699e12f871787e124ca4cd7df | — | — | Sin delta P08 declarado para esta ruta |
| src/nexo/core/continuity-owner.mjs | 85130022410781ff57d1a26052a69a902309b208 | — | — | Sin delta P08 declarado para esta ruta |
| scripts/nexo-chronicle-session.mjs | 30a53de2f108aa255a1dfd61ce78c19788de160b | 30a53de2f108aa255a1dfd61ce78c19788de160b | 0d6287f1b062a4a6a71bd99fc6654d1adb8f0787 | BASE EQUAL; resultado diferente |

Resultados: las siete rutas están representadas en el índice histórico; 2/2 rutas modificadas por P08 son comparables. Una tiene base idéntica y otra base distinta; los dos resultados P08 son diferentes de los bytes históricos correspondientes. Esto acredita divergencia de identidades, no una incompatibilidad funcional ni compatibilidad demostrada. Las otras cinco rutas no tienen delta P08 declarado, lo cual no acredita que una ejecución combinada sea independiente de ellas.

Identidades SHA256 para las dos rutas P08:
| Ruta | Histórico combined | P08 after declarado |
|---|---|---|
| scripts/nexo-chronicle-session.mjs | 91b1ebcbffee1499ad1c161731e007513ce7b911036415742ca8f0cbeb9ac829 | cf7b16c7ad766fb2adb3740a92458f793e2bbdc3519cc457a90ec3d4528e95b6 |
| src/nexo/application/chronicle-append.mjs | d23ee70de78285f2c5fd46dd90f9f65ca3f8288c11294f5df16a7de7e31b4212 | d3890b7e7fefa309e9cee8ab38101fd3f32d2b8f31aa94eb9b1c1adb5c3f10f4 |

Se confirma por comparación del índice de 35 rutas original/combined que sólo continuity-owner.mjs cambia entre ambas versiones archivadas. Original 6d1fa37745ca57e5ab5093b9cdcabf1ff5495261 y combined 85130022410781ff57d1a26052a69a902309b208. No confundir original (antes de la corrección Owner dentro del laboratorio ya compuesto) con RC5. La diferencia con el Owner posterior de INT13/14 ya está documentada; no seleccionamos ni sustituimos una variante por otra.

## 3. Compatibilidad documental y límites
| Obligación | Resultado de este delta | Pendiente |
|---|---|---|
| Identidad de composición histórica C13/D14/Owner | DOCUMENTED; custodia exacta anterior reutilizada | No extrapolar recibos a otro conjunto |
| P08: dos identidades de partida y resultado | DOCUMENTED por recibo fijado | Bytes de resultado no recuperados ni recotejados en esta misión |
| Relación por ruta entre ambos linajes | DOCUMENTED: una base igual, otra distinta | Igualdad de base no prueba composición funcional |
| Compatibilidad de conjunto | UNKNOWN | Artefacto candidato auténtico, manifiesto de todas sus rutas y evaluación documental de obligaciones aplicables, sin asumir compatibilidad por nombre o hash |
| P08/C13 CLI | Sólo representación sintética histórica | No acredita productor/CLI integrado ni append positivo |
| D14/Owner | Recibos históricos de alcance limitado | No trasladar evidencia INT a otra identidad Owner; D14-OP integrado UNKNOWN |
| D16 | NOT-RUN | Toda evidencia de candidato final debe referirse a identidad exacta |

## 4. Disposición
Se termina el expediente de insumos identificados y la conciliación documental diferencial; la candidata experimental C13/D14/Owner/P08 no tiene identidad integral acreditada, no se crea ni congela aquí. No se seleccionan hashes finales por inferencia; no se declara compatibilidad ni PASS. La divergencia de base cae en una sola de las dos rutas P08, pero la identidad de todo el conjunto queda pendiente. STOP de composición ante UNKNOWN; reabrir sólo con un artefacto auténtico y manifiesto exacto o autorización separada que delimite una nueva candidata, sin presentar nuevos bytes como originales. No reabrir investigación de los 26 ZIP, INT13/14/15 o la maqueta CLI sin nueva evidencia. Preservar por separado las identidades y recibos originales. Las decisiones y los oráculos vigentes permanecen intactos; B2/B3 y O0/R3 no se promueven.

Sin ejecución Nexo, pruebas, Codex, cambios de producto, contratos, gates, STATUS, main, RC5 o workflows; sin efectos protegidos ni gastos adicionales solicitados. Único delta previsto: este documento en rama aislada.

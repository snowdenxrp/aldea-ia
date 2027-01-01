# M0 — cotejo de identidad C13/D14/Owner vs INT-M0-13/15
2027-01-01. Base remota verificada: c8748eabd1b774043bdb35cd0c4970284f7abcde. Alcance exclusivo: metadatos, manifiestos y hashes de bytes archivados. Sin ejecución ni reconstrucción.

## Fuentes fijadas
- Custodia histórica: M0_C13_D14_OWNER_ORIGINAL_CUSTODY_RECOVERY_2027-01-01.md, blob 6912b8041fc84437a3bdcca9a485e29838d49e11. ZIP NEXO_C13_D14_OWNER_ORIGINALES_2026-12-30.zip, 228634 bytes, SHA256 79cfc13f9a4ea5d91e12b0e5b6662bb0281aee037ec9d965909037bc47d8a0dd; MANIFEST.json 140d31a84fb81e351b66d84fdcd9e226013a093f94b0d05e4f9b6956fa85b3f4. Copia de readback local, 35/35 SHA256 combined coincidentes.
- INT-M0-12/13 checkpoint blob 847e95583100937f0c2e9c7a3be45f8ba1cc1786; INT-M0-14 blob f7235ea077364d0b382fef2fa9c622c47d201a98; INT-M0-15 blob ef3083643863b0bfe9b1b8ab5b29371d7c9829c1; INT-M0-09/11 blob 445d460e109fb5e2d119efb7dd7e62cd4a4e5ac7. Freeze readiness blob 79bdfc4a269207f72b97c0b3218ff4d1eee8c771. No repetir sus pruebas.
- INT-M0-13-REPRESENTATION.zip recuperado de Library, 375725 bytes, SHA256 ca09399952fb0c813d1355dd2699379babc5141b58ce7d5392c8005f1cc17b53, SHA256SUMS 65d23fcdcd37591daff53449af40167b3a45e7520c6cf0d04aa2b1a9c039f40c; SOURCE_MANIFEST.json 892a976dda1dda74037a53b52263e7082a88df46438927f4307df8bf026e63f1, 9/9 hashes de fuentes comprobados.
- INT-M0-15-CAPACITY-BOUNDARY.zip recuperado de Library, 553386 bytes, SHA256 29329ba2e82f1af25ace9eca5ab30c2faf1b4cf49be5efb6793c01c3b6cc0c29, SHA256SUMS f9c0c5f1088e2ce8c3bb6ae91922ac593b8b33aa3837158cb8416481f7fbe0e5; SOURCE_MANIFEST.json daf47cb9c99abf2bdbcc64d9208da1bd681aaf540b194b7855200db90f311969, 10/10 hashes de fuentes comprobados.
- INT-M0-14 anidado en 15 (no nueva búsqueda): SHA256 a4119b407e8b125c3d9e4bd42f12dcb5b927e0a3fa335113600d620f061caae8, SOURCE_MANIFEST.json 7fc650d8f08ccc15fd9800df19f51bb09654f827b2f4faa46992c2dff822a121, 13/13 hashes de fuentes comprobados. Declara identidad ZIP 13 coincidente. Identidad del instrumento b-envelope-evaluation.mjs de 15 comprobada: f452ef2c92d5c1868f32bd07cbc2058b4924a991149065ce5f5457152a4d5284. Es un instrumento de laboratorio, no manifiesto de un candidato integral.

## Cotejo exclusivamente por identidad
SHA256 y Git blob recalculados sobre bytes almacenados, sin interpretar fuentes. Rutas lab/ normalizadas al prefijo de producto; las cinco fuentes con nombre plano de 13 se vincularon al árbol Git remoto completo de D14 fe515d7a4fddf26ed5465218a50c42958e81cab8 (cinco blobs coincidentes, sin ambigüedad). No equiparar nombres de archivo por sí solos. 13: 4 iguales, 1 distinto, 30 de 35 sin cotejo directo; 15: 8 iguales, 0 distintos, 27 sin cotejo directo; 14 anidado: 10 iguales, 1 distinto, 24 sin cotejo. Unión sin doble conteo: 10 iguales, 1 distinto, 24 sin evidencia comparable en los tres manifiestos (35 total).

| Ruta bajo src/nexo/core | Blob histórico / posterior | Identidad | Fuente posterior |
|---|---|---|---|
| chronicle-settlement-contract.mjs | 4d04930cbf67b5943916cc497dd44b14c87e27bd | EQUAL | 14/15 |
| continuity-contract.mjs | 6ea25fa828ca7ceb9c82984e2a7e768888b2cd8a | EQUAL | 14/15 |
| continuity-data-guard.mjs | 1aaca792c710be1f66021c1384510eb621d09401 | EQUAL | 14/15 |
| continuity-operations.mjs | cc295e3bf9fe1c0c4ae7e0de172d0d22e8d9b3c5 | EQUAL | 13/14/15 |
| continuity-owner.mjs | 85130022410781ff57d1a26052a69a902309b208 / 6d1fa37745ca57e5ab5093b9cdcabf1ff5495261 | DIFFERENT | 13/14; no directo en 15 |
| continuity-snapshot.mjs | 56cbd1753f1fa3fb67c3592e5a5664b58d96c4c3 | EQUAL | 13/14/15 |
| continuity-store-internal.mjs | 440870f546b2ce8e4c497b348945ca3b71253872 | EQUAL | 13/14 |
| contracts.mjs | 47a60aa0414e0282ade8e39b7544745678dfb135 | EQUAL | 14/15 |
| lock-deadline.mjs | 60f80eeb5f213fff539f5e4224a387898899d668 | EQUAL | 14 |
| mission-admission-contract.mjs | d4ddd88c6c59827e944f8811d00e52cea336f0c1 | EQUAL | 14/15 |
| resource-limits.mjs | e0aff457211a8e533f0ec102080d202b49c197a9 | EQUAL | 13/14/15 |

Owner histórico combinado SHA256 bf31e71f85b223b2c887a297d88d6f9c0bbf4b9f70dcfed8e587cb8224d09f7e; Owner posterior de 13/14 SHA256 28bd6ee62363c5c803f4e8b816bb2f12a82c33c192fbc57d5012e2ec0a8c91d0. Diferencia de identidad CONFIRMED, no juicio de compatibilidad, regresión ni funcionamiento. 14 no aporta corroboración independiente: comparte linaje de fuentes de 13. El manifiesto 15 no contiene directamente Owner.

## Disposición / STOP
La recuperación de manifiestos experimentales está DOCUMENTED. Identidad completa de candidata integral UNKNOWN: los 24 miembros restantes no están representados en los manifiestos cotejados y no se identificó un manifiesto integral en las referencias consultadas. No declarar que los archivos faltan globalmente. No transferir la evidencia de equivalencia de dos muestras INT-M0-14 al Owner corregido del 30 de diciembre; tampoco las tres clasificaciones de límite de INT-M0-15 a la composición histórica o futura. Conservar su alcance original. Candidata integral no congelada; comparación semántica, ejecución, nueva candidata e integración fuera del encargo. Reabrir sólo ante evidencia auténtica de un manifiesto integral exacto, sin reconstrucción de originales, sin repetir experimentos ni cotejos equivalentes.

Sin modificaciones de producto, contratos, gates, STATUS, main, RC4, RC5 o workflows. Sin ejecución Nexo, pruebas, Codex, efectos protegidos ni gastos adicionales solicitados. M0 INCOMPLETE · Authorization NOT_EVALUATED · Protected effects STOP.

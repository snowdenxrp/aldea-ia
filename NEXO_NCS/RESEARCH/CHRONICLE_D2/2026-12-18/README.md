# Chronicle D2 — 2026-12-18

Directorio de recepción de evidencia experimental de D2.

## Artefactos recibidos y verificados en esta rama

1. `Registro crudo D2.json`
   - Git blob: `0cee1805c73af033b672326de43bc4be5e7e1841`
   - Tamaño reportado por GitHub: 263,995 bytes.
   - JSON parseado correctamente; contiene `root`, `filePath`, `limits`, `log`, `transitions`, `results` y `final`.
   - SHA-256 comunicado por Snow: `509be5fe4c6b68c3435f8cfba6d4e08ea38c903780aeb78e268547c1e0fb28dd` (valor comunicado; no recalculado durante el read-back).

2. `Script de instrumentación D2.mjs`
   - Git blob: `2e6b34c70d390a05c4aefd76b653704dfa7d1c6d`
   - Tamaño recuperado: 2,558 caracteres/bytes según la respuesta de fetch; no se volvió a ejecutar.
   - SHA-256 comunicado por Snow: `ba29e5a2ddd74acada7a7ad249ea1dea8c1bea1827d4b5834f7d660aaf54b66f` (valor comunicado; no recalculado durante el read-back).

## Límite de la recepción

La presencia, lectura y consistencia semántica del registro JSON fueron verificadas contra el informe D2. El script fue recuperado para preservación, no re-ejecutado. La recepción documental no equivale a repetir el experimento, validar CI, modificar código ni cerrar P01-G, P05, P07-C o NCS M0.


# NCS M0 — investigación documental DOT B2/B3 (2026-12-29)

## Alcance y autoridad

Misión del propietario Kevin: investigación exclusivamente B2 y B3; propuestas y pruebas **documentales**, sin ejecutar pruebas, cambiar contratos, código productivo, Core, main, RC4, workflows, gates, dispositivo, datos reales ni efectos protegidos. No merge, PR ni commissioning. Los archivos de este directorio son un expediente auxiliar, no reemplazan STATUS/MASTER/CORE/BUILD/DECISIONS/HANDOFF canónicos.

**M0: INCOMPLETE | Authorization: NOT_EVALUATED | Protected effects: STOP | Política: UNKNOWN-STOP.**

## Base remota, comprobada por SHA

- Rama de esta investigación: `ncs-m0-dot-b2-b3-research-2026-12-29`, creada desde el checkpoint solicitado `008cba3552835a7be19ef85562884de6c7152c4d`, identificado también como HEAD de `ncs-m0-d14-serialized-resource-limit-lab-2026-12-28` al inicio.
- RC4: `bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5` (HEAD verificado de `ncs-m0-rc4-2026-12-29`).
- Chronicle experimental: `128828afad2d93bd973413d0a54975f46ebe19f3` (HEAD verificado de `ncs-m0-chronicle-owner-publication-2026-12-29`, padre directo RC4). **No merge**. Compare remoto Chronicle experimental → checkpoint: diverged, 17 ahead/5 behind; no asumir equivalencia del árbol entero.
- Auditoría anterior: `593af0a3bd38be943107dd2886583520516dc110`; B2 release evidence: `70f7757c5167e095690abaf321bf80dbac337f03`. Ambos HEADs remotos verificados.
- Los cinco snapshots comparten el blob `440870f546b2ce8e4c497b348945ca3b71253872` de `src/nexo/core/continuity-store-internal.mjs`, el bootstrap interno `e23a6d001d79faef4d32ceff90e520788ed9d8af` y el contrato de bootstrap `84f357f8b91642b3ac09b8cc5c0137e0a915c2d7`. El delta Chronicle no altera esas tres fuentes; no trasladar resultados de ejecución entre SHA.
- En STATUS del checkpoint, líneas 13–23, TH-01 B ratificada: objetivo de cierre incluye T-TERMUX hostil, separado de R1 histórico (control operacional, excluye mismo UID hostil y OS/root). La viabilidad de frontera independiente sigue UNKNOWN. Esto no ratifica T-MED, ancla ni rollback ni una tecnología. No sustituir una frontera Android distinta por permisos del mismo UID.

## Entregables

README (este índice), STATUS (estado local del expediente), B2_FINDINGS, B3_FINDINGS, PROPOSED_SOLUTIONS, TEST_PLAN, EVIDENCE, HANDOFF. Cada avance se registra con commits sólo documentales y read-back remoto. Las etiquetas CONFIRMED/CONDITIONAL/PLAUSIBLE/UNKNOWN/REFUTED describen evidencia, nunca un PASS de gate.

**No repetir** pruebas de release retry/pre-delete, suite Chronicle, RC1–RC3, captura R1 histórica ni auditorías concluidas salvo delta de fuente o nueva obligación explícita. Los informes anteriores son evidencia histórica con su SHA y entorno, no una demostración actualizada por semejanza.
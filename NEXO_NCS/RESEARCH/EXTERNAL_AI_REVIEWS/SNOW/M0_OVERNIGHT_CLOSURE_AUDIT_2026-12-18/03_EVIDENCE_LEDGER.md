# 03 — Evidence ledger
Afirmación → fuente primaria → ref/blob → alcance → veredicto. Detalle A–D.
| Claim | Fuente primaria | Alcance | Veredicto |
|---|---|---|---|
| Retry 2º rm sin revalidar | continuity-store-internal.mjs blob 129ece5a L74/L78 | defecto estático; manifestación R1 UNKNOWN | FACT (defecto) / UNKNOWN (runtime) |
| B2 identidad objeto | mismo + specs P07 | token≠objeto destruido | NO DEMOSTRADO |
| B3 BLOCKED durable | código locks/Set/stale | residuo parcial sí, garantía no | GAP/UNKNOWN |
| P01-G falso negativo | guard aca865e7 L23-44/L96-101 | defecto scanner; bypass árbol no demostrado | FACT / NO DEMOSTRADO |
| RAW-2 CI #4642 | STATUS@b1134e18 L5315-5324 registro run 48922910614 head 14419197 | documental, suite 14/14, no Actions, no e912 | PARCIAL |
| E2/E3 criterio | STATUS@fc713a1a L640-660 | criterio sí, ventana no | PARTIAL |
| P08 divergencia | código CLI --initialize-chronicle | implementación≠decisión | FACT |
| Integridad 9+9 docs | blobs remotos vs locales D-05 | byte-idénticos; README/homónimos no | PARCIAL |
| GM02/nocturna en GitHub | blobs 107cb14a/b88d6f69 | principales sí; fragmentos sin read-back | FACT/PARCIAL |
| NON_REPETITION | blob 0b96b840, autodeclarada propuesta PR#111 | presente, no norma ratificada | PARCIAL (C-14/D-12) |
Repetición entre informes Snow ≠ corroboración (D-13).

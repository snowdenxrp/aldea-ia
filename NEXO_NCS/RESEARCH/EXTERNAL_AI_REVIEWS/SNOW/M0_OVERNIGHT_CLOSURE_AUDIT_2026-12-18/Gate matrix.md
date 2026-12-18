# 02 — M0 gate matrix
Inventario derivado de STATUS canónico e91212f (blob b1134e18) + handoff, no de listas previas. Detalle: fragment C (niveles 1–6, C-01…C-19), A (B2/B3/O1–O9), B (P01-G/P05/P09/O7).
| Gate | Estado | Razón / evidencia | Dependencias | PASS exige |
|---|---|---|---|---|
| P07-C / B2 | UNKNOWN/BLOCKING, NO DEMOSTRADO | identidad ruta≠objeto, retry sin revalidar (A-01/A-04) | claim actores, alcance R-OBJ/APP-OWNER | oráculo 06 + mecanismo autorizado + revisión + CI exact-SHA |
| B3 / O1-O2 | GAP/UNKNOWN (no «AUSENTE») | residuo durable parcial, garantía BLOCKED independiente no demostrada (A-09) | B2, durabilidad/power-loss | oráculo 06 + ventana/crash evidence |
| O3–O6 | abiertos, ninguna O en PASS | matriz 44559bd8; O6 política ratificada sin enforcement (C-03/C-06) | P07-C | evidencia por obligación |
| O7 | UNKNOWN/OPEN conjunción | RAW-1 mitigado acotado, RAW-2 registro documental, alias/pre-read abiertos (B-09,C-04) | P05,P09,P07-C,main | conjunción completa |
| O8 | UNKNOWN | fingerprint vs fsync/power-loss, criterio no único (C-05) | ventana R1 | criterio fijado + evidencia R1 |
| O9 | PARTIAL | O9b/c GAP; no confundir registro durable con B3 (C-06) | O6 | evidencia faltante C-06 |
| E2/E3 | PARTIAL, criterio canónico STATUS L640-660@fc713a1a | falta ventana R1 sostenida (C-07) | R1 | ventana documentada |
| P01-G | OPEN, HIGH | canStartRegex falso negativo guard aca865e7; loaders extra B-03 | corrección+Claude+CI | regresiones ampliadas + revisión + CI exact-SHA |
| P05 / P05-C | OPEN / política ratificada | checklist mezcla capas ratificadas y propuestas (C-10,B-07) | decisión documental, P07-C parcial | checklist único + enforcement |
| P09 | OPEN/UNKNOWN | pre-read NOT ENFORCED (B-08); P03/P04 enforcement separado (C-09) | P08 resolver parcial | pre-read enforced o claim acotado |
| P08 | RATIFIED / IMPLEMENTATION PENDING | divergencia --initialize-chronicle verificada (C-08) | paquete decisión | resolver común + evidencia |
| P07-A/B/D/E, P07 global | OPEN omitidos por Snow | C-11 | — | inventario C-11 |
| B1–B6/A1–A5/G1/G4/G5 | propuestas usadas como gates | C-12; G-4/G-5 sin identificar | propietario | ratificación o retiro |
| DISC-08A/B, T-01, ROOT_READY, commissioning, acta | abiertos/minimizados | C-15 | autoridad | evidencia/decisión |
| U2 active-closure, PR #110/#111, main | UNKNOWN-STOP / remoto UNKNOWN | D-11, C-17 | propietario | decisión integración |
| L415 revisión suficiente | pendiente | C-13 | propietario | decisión |
Ninguna fila PASS/CLOSED. M0 INCOMPLETE.

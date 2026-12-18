# 01 — Executive adjudication · NCS M0 Overnight Closure Audit (2026-12-18)

Auditoría adversarial read-only. Snow investigador, no autoridad. Anclas: rama misión `ncs-m0-overnight-closure-audit-2026-12-18 @ 9e18ec358baa08dfaeb809ebe8061ac871496c3e`; canónica `ncs-m0-p01g-template-interpolation-fix-2026-12-05 @ e91212f4705ceac9842ed0580af80da4542146c6`; snapshot código `14419197` (ancestro, código idéntico, delta solo documental). Detalle y evidencia primaria en fragments/A–D (hallazgos A-01…A-16, B-01…B-10, C-01…C-19, D-01…D-15).

## Estado M0 real
**M0 INCOMPLETE. `authorization: NOT_EVALUATED`. UNKNOWN-STOP preservado. Ningún gate cerrable hoy, ningún PASS nuevo.** El núcleo de los informes previos sobrevive la refutación (retry race defecto estático, B2 no demostrado, garantía BLOCKED durable no demostrada, P01-G HIGH defecto del scanner, O7/P09/P05 abiertos, P08 ratificada sin implementación), pero esta auditoría **refutó o acotó afirmaciones concretas de Snow** (ver §Refutaciones) y encontró gates omitidos en las matrices previas.

## Refutaciones confirmadas contra informes previos de Snow
1. «B3 AUSENTE» es literalmente falso: hay residuo durable ante muerte de proceso con fail-closed parcial; lo ausente es la garantía BLOCKED durable independiente. Etiqueta canónica: GAP/UNKNOWN (A-09, D-A5, C-03).
2. Conteos exagerados: no hay «6 rutas ENOENT que readmiten» (3 readmisoras) ni «solo 1 de 14 causas legitima AVAILABLE» (≥3 legítimas indistinguibles) (A-10, D-A6).
3. α/β/γ/δ no son cuatro vías independientes suficientes: γ es amplificador, δ presupone adversario (A-02, D-A7).
4. Claim de actores no está totalmente sin firmar: límite R1 ratificado excluye actor activo mismo-UID malicioso; membresía COVERED UNKNOWN (A-11, D-A4). La imposibilidad central de Snow usaba un actor fuera del claim ratificado.
5. R-OBJ/R-NAME y APP-OWNER aplicados al lock mediante design package no ratificado; alcance ratificado es raíz P07-16/temporales propios (A-05/A-06, D-A8 NO RESUELTA documental).
6. Chronicle no está en el perímetro protegido al nivel de Continuity (A-12).
7. P01-G: Snow exageró tres subcasos (comilla en cuerpo, `/=/`, `new /…/`) y minimizó loaders silenciosos fuera del regex (alias, `?.`, paréntesis, escape Unicode); su corrección propuesta es insuficiente y contradice su propio negativo N12; R1–R8/N1–N12 necesarias en mayoría, no suficientes (B-02…B-05).
8. Dependencias exageradas: P05←O7/P09 dura y P09 totalmente dependiente de P05/P07-C/P08 no se sostienen tal cual (B-07/B-08/B-10); RAW-2(a)/(b) es taxonomía de Snow, no canónica (B-09).
9. «npm test 14/14» (reconciliación doc 08) falso: 14/14 = suite assistant-cli-decoupling (B-06, D-07). «CI-VERIFIED» RAW-2 = registro documental en STATUS sobre head_sha 14419197, no reverificación contra Actions ni sobre e91212f.
10. Procedencia: c15c6efe subió reconciliación, no Closure Intelligence (D-01); GM02 y nocturna principales SÍ están en GitHub (blobs 107cb14a/b88d6f69), contra «pendiente/sin subir» de memoria (D-02/D-03); «integridad documental cerrada salvo README» excede lo probado (D-05); citas de línea mezclan STATUS fc713a1a/b1134e18 (D-09); corroboración circular Snow→Snow (D-13).
11. Matrices previas incompletas: gates omitidos P07-A/B/D/E y P07 global, P03/P04 enforcement, DISC-08A/B, T-01, ROOT_READY, commissioning/acta final, capas B/G/A propuestas usadas como gates (C-11/C-09/C-15/C-12); «gates sin cambio» del delta canónico falso en detalle (C-01).

## Lo que NO se pudo refutar
Retry sin revalidar (A-01/A-03), B2 no demostrado (A-04), HIGH P01-G núcleo (B-01), pre-read P09 NOT ENFORCED (B-08), O7 conjunción abierta (B-09), O8 UNKNOWN/O9 PARTIAL/E2-E3 PARTIAL con criterio/P08 divergencia (C-05…C-08), U2 conteo 34 (D-11).

## Pasadas de consistencia y criterio de parada
Pasada 1: extracción y refutación por áreas A–D contra fuentes primarias. Pasada 2: contraste cruzado entre fragmentos (etiqueta B3 A/C/D, líneas STATUS A/C/D, alcance CI B/D, dependencias B/C, alcance R-OBJ A/C) — produjo correcciones de clasificación registradas en 04, sin discrepancias nuevas de fondo. Pasada 3: reverificación de anclas/hashes y de que ninguna conclusión excede su oráculo — sin discrepancias nuevas ni cambios de clasificación. Dos pasadas consecutivas estables (2 y 3): parada conforme al README §5. Limitación: plumbing git bloqueado intermitentemente en área D; lo afectado quedó UNKNOWN.

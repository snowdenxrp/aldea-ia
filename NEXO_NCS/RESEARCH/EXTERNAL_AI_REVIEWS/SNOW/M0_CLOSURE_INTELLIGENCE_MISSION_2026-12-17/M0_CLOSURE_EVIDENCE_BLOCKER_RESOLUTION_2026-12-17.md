# MISIÓN NOCTURNA M0 — CLOSURE EVIDENCE & BLOCKER RESOLUTION (2026-12-17)

Informe de Snow, READ-ONLY. Destino previsto al incorporarse: NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/SNOW/ (carpeta nueva; Snow no escribe en el repo, se entrega como archivo independiente). Detalle completo con líneas por área en fragments/ (A 71f0a004…, B 65750af2…, C 14d4755b…, D 3ee65275…, EF a33c7d91… SHA-256).

## 1. Resumen ejecutivo
M0 INCOMPLETE; authorization: NOT_EVALUATED; UNKNOWN-STOP preservado; ningún PASS nuevo. Cuello de botella P07-C (B2/B3 NO DEMOSTRADO/AUSENTE). Incertidumbres eliminadas esta noche: (i) integridad de los 9 documentos preexistentes de Closure Intelligence: byte-idénticos a los originales locales 9/9 (solo README UNKNOWN); (ii) mecanismo exacto y alcance completo del falso negativo P01-G, con regresiones R1–R8 y negativos N1–N12 definidos; (iii) hallazgos B2/B3 nuevos, el más fuerte: reintento de release sin releer token puede destruir el lock de un sucesor legítimo sin adversario; (iv) mapa de dependencias P09/P05/O7: gran parte es consecuencia de P07-C+P08, no trabajo independiente. Ningún requisito es cerrable con la evidencia actual.

## 2. Alcance y metodología
Cinco investigaciones paralelas A–F sobre fuentes ya demostradas (9+9 documentos, reconciliación 08 prevalente), con verificación fresca de blobs/líneas en el clon. Sin ejecutar código/tests/workflows, sin modificar repo/ramas/PR/main, sin seleccionar mecanismos B2/B3. Niveles: DEMOSTRADO/PARCIAL/UNKNOWN/NO DEMOSTRADO por afirmación en fragmentos.

## 3. Anclas exactas
Fuente canónica ncs-m0-p01g-template-interpolation-fix-2026-12-05 @ e91212f4705ceac9842ed0580af80da4542146c6; snapshot 14419197c3529cef744705eac3c3dc2615bb3578 ancestro directo, delta 10 commits docs +209/−0 cero código (blobs de código idénticos, continuidad DEMOSTRADA). Entregas @ c15c6efe91986e4629f3d5bf8fc87965ebc01ba4. STATUS blob b1134e18 (e91212f) / fc713a1a (14419197); guard P01-G aca865e7fdc13f2375fb46cc1c9db775e7e22dca; continuity-internal 129ece5a; chronicle 59d2fdeb; chronicle-append 898c5af1; workflow 16c855ad.

## 4. Matriz de requisitos M0
| Requisito | Estado | Evidencia | Falta | Depende de | Autorización humana |
|---|---|---|---|---|---|
| P07-C B2 | UNKNOWN/BLOCKING | token por path | identidad de objeto | decisión alcance | Sí |
| P07-C B3 | UNKNOWN/BLOCKING | residuo .lock sin fsync | BLOCKED durable descubrible | B2/mecanismo | Sí |
| P01-G | OPEN, HIGH | CI #4636/#4642 acotados | corrección guard+regresión+CI+Claude | autorización impl. | Sí |
| P09 | OPEN/UNKNOWN | marco ratificado, guards parciales | pre-read enforced, loaders UNKNOWN | P05/P07-C/P08 | Sí |
| P05 | OPEN | política ratificada | checklist único + enforcement | P07-C + decisión doc | Sí |
| O7 | UNKNOWN/OPEN | RAW-1/2a en alcance | conjunción 6 condiciones | P09/RAW-2b/alias/main/P08/O8 | Sí |
| O8 | UNKNOWN | fingerprint histórico parcial | ventana R1 completa, fsync/power-loss | R1 | Sí |
| O9 | PARTIAL | O9a parcial | O9b/c registro durable+oráculos crash | B3/P05 | Sí |
| E2/E3 | PARTIAL | criterio STATUS L640–660 | ventana R1 sostenida | R1 | Sí |
| P08 | RATIFIED/IMPL. PENDING | mapping 2026-11-09 | resolver común, paquete decisión | decisión | Sí |
| RAW-2 | CI-VERIFIED alcance #4642 | registro STATUS L5315–5324 | RAW-2(b) adjudicación | decisión | Sí |

## 5. B2 y B3 (fragmento A)
B2 NO DEMOSTRADO: se valida contenido de una cadena token leída por path (Continuity L68–71, Chronicle L75–78; open+close sin fstat/fd, resource-limits L41–53), no el objeto. Nuevos: reintento rm L78 sin releer token destruye lock de sucesor; conjunto destruido = subárbol vigente al recorrer rm recursivo ≠ validado (hijos insertados, hardlink C3); release valida menos que contender (sin esquema/pid); cleanup tras fallo owner con cero validación (L64/L71); Set indexado por path léxico, alias esquiva marca. Garantías: exclusión cooperativa PARCIAL; R-OBJ/R-NAME/APP-OWNER AUSENTE. Evidencia admisible y alternativas solo-análisis en fragmento A.
B3 AUSENTE: sin registro de admisión; residuo .lock+owner.json sin fsync interpretado por PID+edad; cortes C-c/C-d/C-e indistinguibles; lock vacío nunca clasifica stale/BLOCKED (owner-ENOENT salta antes que edad) → timeout eterno; 5 rutas de readmisión por ENOENT. Pruebas necesarias y UNKNOWNs en fragmento A.

## 6. P01-G (fragmento B)
Mecanismo DEMOSTRADO: canStartRegex() guard L23–44 decide por token anterior sin pila gramatical; ) / } / . → false; el regex desarmado produce // crudo que dispara comentario L96–101 y traga el import() de la línea. Condiciones C1–C4 exactas; interpolación multilínea con arrow-bloque también falso negativo, una línea fail-closed accidental (L185). Alcance: specifiers() y hasComputedLoader() comparten tokenize(): desaparecen literal, calculado, estático, require/createRequire. Defecto de soundness DEMOSTRADO; bypass real/importador no autorizado hoy NO DEMOSTRADO (grep PARCIAL). Regresiones R1–R8, negativos N1–N12, corrección mínima como texto (pila paréntesis/llaves clasificados, unknown fail-closed, eliminar exclusión /= L109) y evidencia para Claude+CI en fragmento B.

## 7. P09, P05, O7 (fragmento C)
P09: brecha demostrada pre-read NOT ENFORCED (5 queries loadCurrent() directo, append pre-read ambos stores+init, CLI --continuity+spawnSync); loaders computados/externos UNKNOWN. P05: 4 capas sin checklist único; enforcement contradicho en código (Set process-local L13, ENOENT L43–51, rm por nombre L67–93, stale PID+edad). O7: solo sub-partes condición 3 demostradas; main divergente verificado origin/main=49495f81 persiste memoria Lúmina sin guard; RAW-2(b) fail-open loadState revisión 0 sin adjudicar; alias sin probar. Dependencias: P05 consecuencia de P07-C + decisión documental; P09 pre-read consecuencia de P05+P07-C+P08; O7 hereda todo. Adjudicables ya sin código: RAW-2(b), checklist P05, alcance O7, paquete P08.

## 8. O8, O9, E2, E3, P08 (fragmento D)
Ninguno cerrable con evidencia actual. O8: faltan st_dev/ino, mount/FS, kernel/runtime misma ventana, fsync/power-loss (código declara no reclamarla, chronicle L202). O9b/c GAP: falta registro durable outcome/release y oráculos crash. E2/E3: criterio canónico, falta ventana R1 sostenida (cerrable con evidencia de ventana, sin código nuevo; nota desfase línea matriz 02 L657–658 vs clon L656–657). P08 RATIFIED/IMPLEMENTATION PENDING: append inicializa Chronicle (898c5af1 L31/L329/L343–365) contra STATUS L535–536; acción mínima paquete de decisión sin código.

## 9. RAW-2 / CI (fragmento EF)
Registro DEMOSTRADO en STATUS b1134e18 L5315–5324: run 48922910614 #4642, workflow_dispatch, success, head_sha exacto 14419197, job 150466214406; assistant-cli-decoupling 14/14 (conteo de esa suite, no total npm test), simulate 3/3, guard PASS, cleanup PASS, STEP 3C PASS (mapeo fino UNKNOWN). Evidencia PARCIAL: registro documental, no reverificado contra Actions. NO DEMOSTRADO: alias/symlink/hardlink/TOCTOU, no-bypass incondicional, R1/main/PR#110. No cerrable con #4642: O7, P07-C, P05, P09, P01-G, P08, E2/E3, O8, O9, M0.

## 10. Integridad de documentos entregados (fragmento EF)
9/9 preexistentes de Closure Intelligence byte-idénticos a originales locales (hash-object = blob remoto registrado); sin pérdida al renombrar. README e8b26db2 sin fuente local: UNKNOWN. Duplicación solo nominal «(1)». Contradicción solo temporal ya reconciliada (docs 08/09).

## 11. Contradicciones detectadas
Temporal: nueve documentos describen 14419197 (RAW-2 sin dinámico, sin bloqueador P01-G) — supersedido, reconciliado. Desfase una línea criterios E2/E3 matriz 02 vs clon. P08 decisión vs implementación append-init. Rama entrega divergente vs fuente (archivo, no canónica). U2 active-closure ae6f52ad sin fuente que declare qué rama manda: UNKNOWN-STOP.

## 12. Evidencia faltante
Mecanismo+oráculos B2/B3 con fingerprint R1; corrección guard+rojo/verde+CI exact-SHA+Claude; checklist único P05; pre-read enforced; adjudicación RAW-2(b); alias físico; ventana R1 E2/E3/O8; paquete P08; README fuente; CI contra Actions; PR #110/#111.

## 13. Bloqueos que requieren decisión humana
Alcance claim B2/B3; checklist P05; paquete P08; RAW-2(b); alcance O7/claim P09; autorizar corrección P01-G; ventana R1; U2; L415/PR#111; archive P01-G (bfb08abd); package-lock.

## 14. Bloqueos que requieren trabajo técnico
Corrección scanner P01-G con regresiones; mecanismo B2/B3 tras decisión; enforcement P05/P09; resolver P08 tras paquete; registro durable O9b/c; pruebas alias/TOCTOU/crash con oráculos.

## 15. Ruta mínima de cierre por dependencias
1) Decisiones sin código (alcance B2/B3, checklist P05, paquete P08, RAW-2(b), alcance O7). 2) Corrección P01-G + CI exact-SHA + Claude (paralelizable ya con autorización). 3) Oráculo B2/B3 + sonda target autorizada → mecanismo. 4) Enforcement P05 → pre-read P09 (con resolver P08). 5) Conjunción O7. 6) Ventana R1 E2/E3/O8. 7) Revisión independiente + CI exact-SHA + adjudicación gate por gate.

## 16. Riesgos por acción
Decisiones sin código: riesgo bajo, reversible. Corrección guard: falso positivo que rompa división ordinaria (mitigado N1–N12) o falsa confianza si regresiones incompletas. Mecanismo B2/B3: elegir sin oráculo/fingerprint reproduce falsos PASS; Node puro no iguala RESOLVE_BENEATH ante escritor mismo-UID. Ventana R1: tocar dispositivo/stores reales — solo con autorización y límites. Cualquier CI: no transferir resultados entre SHAs.

## 17. Conclusión
Puede cerrarse con evidencia futura acotada: E2/E3 (ventana), P01-G (corrección+evidencia), integridad documental (ya cerrada salvo README). No puede cerrarse hoy: ningún requisito M0; P07-C es el cuello de botella y O7 la conjunción final. M0 INCOMPLETE, authorization NOT_EVALUATED, UNKNOWN-STOP preservado. Sin M1 ni STEP 7.

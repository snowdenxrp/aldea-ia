# Área C — Inventario completo de gates abiertos desde STATUS canónico + handoff vigente; refutación de informes previos de Snow

**Misión:** NCS M0 Overnight Closure Audit (2026-12-18), Área C. **Método:** read-only, análisis estático, plumbing git de solo lectura (`show/ls-tree/rev-parse/diff/log/grep` sobre objetos locales). No se ejecutó código ni tests, no se modificó el repo, no se hizo fetch. Los informes previos de Snow se tratan como afirmaciones a refutar, no como evidencia primaria.

**Anclas verificadas en esta área:**

- Worktree/HEAD local: `14419197c3529cef744705eac3c3dc2615bb3578`; `FETCH_HEAD=9e18ec358baa08dfaeb809ebe8061ac871496c3e` (rama de misión; añade solo 2 documentos de misión sobre el canónico, verificado por `git diff --stat e91212f FETCH_HEAD`).
- Canónico evaluado: `e91212f4` (commit completo citado en informes previos: `e91212f4705ceac9842ed0580af80da4542146c6`). `14419197` es ancestro directo de `e91212f` y `e91212f` es ancestro de `FETCH_HEAD` (verificado con `merge-base --is-ancestor`).
- `NEXO_NCS/STATUS.md`: blob `b1134e18f3a2e27069381d67641964934538e83c` en `e91212f` y en `FETCH_HEAD`; blob `fc713a1add9c9a98861029485274fdff55a324d0` en HEAD local. 5.388 líneas en el canónico. Delta HEAD→canónico: 10 commits `docs(ncs):`, 4 archivos, +209/−0; STATUS +76 líneas al final (L5313–5388). Cero código/tests/workflows: los blobs de código citados son idénticos en ambos snapshots.
- Handoff vigente señalado por STATUS: `NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-11-07_M0_CONTINUITY_CORRECTED.md`, blob `e1e0daa6b083ee4b48a9526f4359c9c32b47d12c` en `e91212f` (377 líneas; STATUS L584–596 lo declara punto de entrada vigente y L5282 lo reitera como «Handoff canónico»). Handoff detallado BUILD: `NEXO_NCS/BUILD/NCS_M0_CONTINUITY_HANDOFF_2026-12-04.md`, blob `10645787f3cc2a7b0c2a39d776ffa8a275cbae79` (986 líneas).
- Matriz O1–O9: `NEXO_NCS/BUILD/NCS_M0_D2_P05_P07_O1_O9_VERIFICATION_MATRIX_2026-11-25_RECONCILED_2026-11-26.md`, blob `44559bd80a6872cdc0a6a4621953de0d7facba6b` (idéntico en HEAD, canónico y FETCH_HEAD).
- Protocolo: `NEXO_NCS/OPERATIONS/NON_REPETITION_PROTOCOL.md`, blob `0b96b8402b9db092b31841d6000723dac047e450` (idéntico en los tres refs; 98 líneas).

**Cadena de precedencia reconstruida (no posicional).** STATUS no es cronológico ni «lo último manda» por posición: (1) bloque prependido de deltas dic-06/07 en L1–~560, internamente contradictorio y corregido por notas de precedencia insertadas (L3, L40, L59, L83, L136–138); (2) deltas nov/oct en orden decreciente hasta ~L1800; (3) bloque histórico oct-22…28 en orden mixto L1804–~4123; (4) bloque appendido cronológico nov-07→dic-12 en L4124–5388, que contiene las correcciones más recientes (L4956–5388) y la línea final de gates L5388. Una entrada manda sobre otra solo cuando lo declara («supersede», «prevalece», «corrección de precedencia») o cuando es posterior en fecha **y** trata el mismo objeto. Leer el primer párrafo como estado actual produce al menos tres estados falsos (C-01).

**Estado global que sobrevive a la refutación:** `NCS M0 INCOMPLETE; authorization: NOT_EVALUATED; protected effects/commissioning STOP; UNKNOWN-STOP` (STATUS L5388 y passim). Ningún gate de este inventario es cerrable con la evidencia documental actual. Ningún PASS/CLOSED nuevo se declara aquí.

---

## Inventario completo de gates abiertos/parciales/desconocidos

Leyenda «Snow» = ¿aparece como gate en la matriz consolidada nocturna §4 o en la matriz Closure Intelligence 02 §A–B? (El fragmento transversal E de Closure Intelligence, embebido en 02 §F, es más completo que ambas matrices; se indica cuando solo está ahí.)

### Nivel 1 — Línea final de gates (STATUS L5388, delta 2026-12-12) y su entorno inmediato

| Gate | Estado canónico vigente | Fuente primaria | Snow |
|---|---|---|---|
| M0 | INCOMPLETE | STATUS L5388 | Sí |
| `authorization` / protected effects / commissioning | NOT_EVALUATED / STOP / STOP | STATUS L5388; L660 | Sí |
| P01-G | OPEN (diseño ratificado 2026-12-11; hallazgo HIGH regex/división bloquea claim incondicional) | STATUS L5327–5388 | Sí |
| P09 | OPEN/UNKNOWN (alcance ratificado; cobertura abierta) | STATUS L5388; L539–545 | Sí |
| P05 | OPEN (P05-C ratificada como política) | STATUS L5388; L4124–4138 | Sí |
| P07-C | UNKNOWN/BLOCKING (B2 UNKNOWN/BLOCKING; B3 GAP/UNKNOWN) | STATUS L5388; L70–79 | Sí, con B3 mal etiquetado (C-03) |
| O7 | UNKNOWN/OPEN | STATUS L5388; L40–55 | Sí |
| O8 | UNKNOWN | STATUS L5388; matriz L32 | Sí |
| O9 | PARTIAL (O9a PARTIAL; O9b/O9c GAP) | STATUS L5388; matriz L33, L39–41 | Sí |
| E2/E3 | PARTIAL / NOT CLOSED, con criterio canónico | STATUS L640–660 | Sí |
| P08 | DECIDED/RATIFIED — IMPLEMENTATION PENDING | STATUS L526–552; L5388 | Sí |
| RAW-2 | IMPLEMENTED / CI-VERIFIED solo alcance run #4642 en `14419197`; alias/TOCTOU no demostrados; RAW-2(b) sin adjudicar | STATUS L5315–5325 | Sí (tras reconciliación) |
| RAW-1 | Guard modo C implementado + CI #4641 acotado; anclaje físico futuro sin path; LP-T5 BLOCKED | STATUS L83–87, L120–131 | Parcial: LP-T5 solo en fragmento E |

### Nivel 2 — Obligaciones O1–O9 (matriz blob `44559bd8`, L21–41; ninguna en PASS, L68)

| Gate | Estado | Fuente | Snow |
|---|---|---|---|
| O1 BLOCKED durable | GAP | Matriz L25 | Solo plegado en B3 |
| O2 descubrimiento sin PID/edad/ausencia | CONTRADICTED-CODE + GAP de escenario | Matriz L26 | Solo plegado en B3 |
| O3 identidad estable del objeto | DEFINIDO-NO-EJECUTADO; target UNKNOWN | Matriz L27 | **Omitido** como fila |
| O4 cleanup solo objeto adquirido | CONTRADICTED-CODE + GAP de seam | Matriz L28; STATUS L71 | Solo como B2/O4 |
| O5 sin readmisión por ausencia/sustitución | CONTRADICTED-CODE + GAP | Matriz L29 | Solo plegado en B3 |
| O6 reclasificación solo por procedimiento aprobado | GAP de enforcement; política manual por incidente ratificada 2026-11-27 | Matriz L30; STATUS L4533; handoff L281 | Solo fragmento E/03 |
| O7 cobertura de callers/writers | UNKNOWN | Matriz L31 | Sí |
| O8 garantía = entorno R1 real | UNKNOWN | Matriz L32 | Sí |
| O9 separación negocio/admisión | PARTIAL (a PARTIAL, b/c GAP) | Matriz L33–41 | Sí |

### Nivel 3 — Capas B/G/A (propuestas usadas como gates en STATUS/handoff; ver C-12)

| Gate | Estado | Fuente | Snow |
|---|---|---|---|
| B1 fingerprint target (=O8) | UNKNOWN | STATUS L4578, L4614; handoff L200 | Solo fragmento E |
| B2 cleanup replacement-safe (=O4/G1) | UNKNOWN/BLOCKING; CONTRADICTED-CODE/GAP | STATUS L71, L4578 | Sí |
| B3 BLOCKED durable (=O1/O2/O5) | GAP/UNKNOWN | STATUS L72, L4578; handoff L200 | Sí, etiquetado UNKNOWN/BLOCKING |
| B4 reclasificación | Política ratificada; enforcement GAP | STATUS L4578; handoff L200 | Solo fragmento E |
| B5 crash consistency/durabilidad target | GAP/UNKNOWN | STATUS L4578, L4614, L5148 | Solo fragmento E |
| B6 cierre conjunto | UNKNOWN/BLOCKING (depende B1–B5 + O7/P09) | Handoff L200 | Solo fragmento E |
| G1 (prop. O10) atribución demostrada | GAP; propuesta no ratificada como obligación | Matriz L49 | Solo fragmento E |
| G2/C3 afectación por desplazamiento/`nlink` | Decisión ratificada; cobertura de oráculo P07-21 GAP | Matriz L50, L55; STATUS L501–509 | Solo fragmento E |
| G3 separación commit/release/readmisión | PARTIAL (=O9a–c) | Matriz L51 | Solo fragmento E |
| G4 cuarentena durable | GAP (propuesta) | Matriz L52 | Solo fragmento E |
| G5 recuperación autorizada | GAP de enforcement (propuesta; política O6 ratificada) | Matriz L53 | Solo fragmento E |
| A1–A5 actores | A1 normativo aceptado, evidencia PARTIAL; A2/A3 PARTIAL/UNKNOWN; A5 = P09/O7 abiertos | STATUS L4572–4582 | Solo fragmento E |
| G-4/G-5 (STATUS L552) | No cerrados por ratificación P08/P09; identidad vs G4/G5 de matriz UNKNOWN | STATUS L552 | Solo fragmento E, como UNKNOWN |

### Nivel 4 — Familias P

| Gate | Estado | Fuente | Snow |
|---|---|---|---|
| P01-A | =L decidido; brecha de reconocimiento de pérdida persiste | STATUS L763–810 | Solo fragmento E/01 |
| P01-B | =C registrado, no seleccionar launcher todavía | STATUS L548; L1654 | Solo fragmento E |
| P01-C/D/E/F/H | Sin cierre registrado; vigencia como gates independientes UNKNOWN | Matriz histórica citada en fragmento E | Solo fragmento E, sin prueba de vigencia |
| P01-G | OPEN + HIGH (ver Nivel 1) | STATUS L5346–5388 | Sí |
| P-02 / P-HIST-08 | Abiertos históricos; excepciones DESIGN ONLY; vigencia UNKNOWN | STATUS L1654, L1660–1674 | Solo fragmento E |
| P03/P04 | D1–D6 ratificadas; enforcement pre-read pendiente/NO DEMOSTRADO | STATUS L4132, L4171, L4195 | **Omitido** en matriz nocturna §4 |
| P05 / P05-C | OPEN / política ratificada | STATUS L4124–4138 | Sí |
| P-06 | Solo mención histórica; vigencia UNKNOWN | STATUS L1654 | Solo fragmento E |
| P07 (global) | OPEN | STATUS L4547, L4569; handoff L198 | Parcial |
| P07-A aliases/raíz única | Decisión ratificada; enforcement OPEN | STATUS L4292, L4532, L5204 | **Omitido** como gate (solo como decisión) |
| P07-B target | OPEN (sin cierre posterior localizado) | STATUS L4292 | **Omitido** |
| P07-C | UNKNOWN/BLOCKING | STATUS L70–79 | Sí |
| P07-D | PARTIAL/OPEN | STATUS L4291 | **Omitido** |
| P07-E permisos/ownership/fingerprint/actores | OPEN | STATUS L4243, L4292 | **Omitido** |
| P08 | RATIFIED / IMPLEMENTATION PENDING | STATUS L526–552 | Sí |
| P09 | Alcance ratificado / cobertura OPEN-UNKNOWN | STATUS L539–545 | Sí |
| P-10 | Sin estado vigente localizado; UNKNOWN | STATUS L1654 | Solo fragmento E |

### Nivel 5 — Entorno, raíz, aceptación

| Gate | Estado | Fuente | Snow |
|---|---|---|---|
| E1 entorno objetivo | Identificado (POCO X7 Pro/Android, R1) — no es gate abierto | STATUS L1321–1330 | Solo fragmento E |
| E2/E3 | PARTIAL/NOT CLOSED | STATUS L640–660 | Sí |
| E4 post-write check | VERIFIED en alcance limitado 2026-11-02; no acredita exclusividad ni power-loss | STATUS L665–675 | Solo fragmento E |
| Raíz constitucional / ROOT_READY | PENDING/UNKNOWN / no establecido | STATUS L596, L624, L660, L675 | Solo fragmento E/03 |
| Acta final de aceptación M0 criterio por criterio | No existe; condición de cierre documental | STATUS L4158, L1265 | **Omitida** como gate |
| FB-01 gate ambiental bootstrap | OPEN/UNKNOWN (contrato validado en alcance; raíz/destino reales PENDING) | STATUS L1030–1039 | Solo fragmento E |
| FB-02 no combinar init Continuity + operación Chronicle | PASS/CERRADO en ese alcance (2026-10-29) — **no** es el init/append de Chronicle de P08 | STATUS L1040–1050 | Solo fragmento E |
| FB-03/FB-04 writers/estado previo | OPEN/UNKNOWN (=E2/E3 y estado previo) | STATUS L1046, L1289 | Solo fragmento E |
| FB-05…FB-07 | Sin estado vigente localizado en gates dic; vigencia UNKNOWN | STATUS L1289 | Solo fragmento E |
| RE-01/RE-02 | IMPLEMENTED/CI-VERIFIED/EXERCISED en alcance histórico | STATUS L665–710 | Solo fragmento E |
| RE-03…RE-09 | PARTIAL/CLASSIFIED según fotografía 2026-11-02; sin actualización dic localizada | STATUS L711–725 | Solo fragmento E |
| NC-01/NC-02 no-continuation | Criterio documental, no prueba implementada/ejecutada; vigencia UNKNOWN | STATUS L1103–1112 | **Omitido** |
| D0–D3 instance-root | Históricamente OPEN; estado consolidado vigente no aparece en gates dic: UNKNOWN de vigencia, no asumir cierre | STATUS L596, L622 | Solo fragmento E |
| D1–D6 admisión/locks | Ratificadas; enforcement pendiente (=P03/P04) | STATUS L4132 | Parcial |

### Nivel 6 — Documental / integración / decisión

| Gate | Estado | Fuente | Snow |
|---|---|---|---|
| DISC-08A/B | NO LOCALIZADOS (no demuestra inexistencia) | STATUS L549 | Sí (02 §B) |
| T-01/B-DOC-1 | PARTIAL por DISC-08A/B | STATUS L550 | Solo fragmento E |
| NON_REPETITION_PROTOCOL / PR #111 | Presente y obligatorio en la rama activa; autodeclarado propuesta PR #111 no integrada en rama base; estado remoto actual UNKNOWN | Protocolo L3, L75, L85; STATUS L557–559, L5247–5255 | Sí, con ambigüedad de «canónica» (C-14) |
| PR #110 | OPEN/DRAFT/NOT MERGED histórico dic; estado remoto actual UNKNOWN; no tocar | STATUS L624 y passim | Sí |
| Decisión STATUS L415 (ChatGPT vs Claude, R-TEST-09) | Pendiente del propietario | STATUS L405–417 | Sí |
| U2 rama `ncs-m0-active-closure-2026-11-28` @ `ae6f52ad` | UNKNOWN-STOP: sin fuente que declare qué rama manda | Informes Snow; STATUS L4542 registra su existencia | Sí |
| Divergencia `main` (memoria Lúmina sin guard) | Mitigación no desplegada; alcance O7 sin decidir; estado remoto actual UNKNOWN | STATUS L152; ref local `origin/main=49495f81…` | Sí |
| Validación aislada P01-G `bfb08abd…` | Preparación autorizada, archive no recibido (fuera del repo) | Memoria/handoff Snow, no STATUS | Sí |
| `package-lock.json` Codespaces | Origen UNKNOWN, no tocar | Handoff Snow | Sí |

---

## Hallazgos C-01…C-19

### C-01 — La precedencia de STATUS no es posicional; «gates sin cambio» del delta canónico es falso en detalle

- Claim: el estado vigente se obtiene reconstruyendo precedencias declaradas; el primer párrafo y varias líneas de gates intermedias están supersedidos, y el delta HEAD→canónico sí cambia estados (RAW-2, P01-G), contra «sin cambio de gates» de la reconciliación 08 punto 5 repetido por el fragmento nocturno D.
- Classification: FACT
- Status: OPEN (riesgo documental permanente)
- Primary source: `NEXO_NCS/STATUS.md` blob `b1134e18…` @ `e91212f`, L1–36, L113, L127, L131, L151, L158, L138, L5256–5269, L5284–5388.
- Evidence: L3 (corrección 2026-12-07) supersede «P08 OPEN/LAYOUT UNSELECTED» de L113/L127/L131/L151/L158; L138 declara prevalecer «sobre los párrafos iniciales anteriores» estando físicamente debajo de ellos; L25/L36 («no autoriza implementar», «RAW-2 UNKNOWN/OPEN») quedan supersedidos por L5284–5298 (implementación autorizada) y L5315–5325 (CI-VERIFIED alcance #4642); el delta canónico añade ratificación de diseño P01-G (L5327–5344) y hallazgo HIGH (L5346–5388), inexistentes en HEAD local.
- Counter-evidence: la línea final L5388 y la de L5325 coinciden en el conjunto núcleo de gates; en ese sentido estrecho «sin cambio» es defendible.
- Reconciliation attempts: comparación línea a línea del diff HEAD→canónico (+76 líneas, solo al final) y de las notas de precedencia explícitas.
- What is proven: posición ≠ precedencia; RAW-2 y P01-G cambiaron de estado entre HEAD local y canónico.
- What is not proven: que exista una única línea de gates que enumere todos los gates abiertos (no existe: L5388 omite O1–O6, P03/P04, B1–B6, DISC, raíz, etc.).
- Gate impact: cualquier inventario derivado de una sola línea de gates es incompleto por construcción.
- Owner authority required: ninguna para leer; sí para declarar una línea canónica única si se quiere.
- Reopen condition: nuevo delta con precedencia declarada.
- No-repeat instruction: no volver a derivar el estado del primer párrafo ni de L36/L158 sin aplicar L3/L138/L5256/L5315.

### C-02 — Núcleo de gates de la línea final: confirmado, pero no exhaustivo

- Claim: P01-G OPEN, P09 OPEN/UNKNOWN, P05 OPEN, P07-C UNKNOWN/BLOCKING, O7 UNKNOWN/OPEN, O8 UNKNOWN, O9 PARTIAL, E2/E3 PARTIAL, P08 RATIFIED/IMPLEMENTATION PENDING, M0 INCOMPLETE.
- Classification: FACT
- Status: OPEN
- Primary source: STATUS blob `b1134e18…` L5388; handoff blob `e1e0daa6…` L299, L356, L377.
- Evidence: triple coincidencia STATUS final / handoff §13 / handoff delta final, con fechas dic-11/12.
- Counter-evidence: el handoff final L377 omite O7/O8/O9 en su enumeración («does not close P01-G, P09, P05, P07-C, E2/E3, O7/O8/O9, or M0» los menciona como no cerrados, pero su línea de gates no los lista con estado); las enumeraciones varían entre documentos.
- Reconciliation attempts: cotejo de las tres líneas de gates más recientes.
- What is proven: el núcleo y sus estados.
- What is not proven: exhaustividad; ningún documento declara su línea exhaustiva.
- Gate impact: base mínima; todo lo demás del inventario es adicional, no redundante.
- Owner authority required: decisiones por gate (ver C-03…C-18).
- Reopen condition: evidencia nueva por gate.
- No-repeat instruction: no re-derivar el núcleo; trabajar desde los niveles 2–6.

### C-03 — O1–O6 plegados u omitidos por Snow; B3 mal etiquetado como UNKNOWN/BLOCKING

- Claim: O1 GAP, O2 CONTRADICTED-CODE+GAP, O3 DEFINIDO-NO-EJECUTADO/target UNKNOWN, O4 CONTRADICTED-CODE+GAP, O5 CONTRADICTED-CODE+GAP, O6 GAP de enforcement; B3 es GAP/UNKNOWN, no UNKNOWN/BLOCKING (el BLOCKING es de P07-C/B2).
- Classification: FACT
- Status: OPEN / BLOCKED según fila
- Primary source: matriz blob `44559bd8…` L25–30, L61–68; STATUS L70–79; handoff L200.
- Evidence: matriz L68 «Ninguna fila está en PASS. Ninguna fila tiene evidencia de ejecución»; STATUS L72 «B3/O1/O2/O5: GAP / UNKNOWN» frente a L71 «B2/O4: UNKNOWN/BLOCKING».
- Counter-evidence: la matriz nocturna §4 etiqueta B2 y B3 ambos «UNKNOWN/BLOCKING» y no lista O1–O6; Closure 02 §A pliega O1/O2/O5 en B3 y O4 en B2, sin fila O3 ni O6.
- Reconciliation attempts: lectura completa de la matriz O1–O9 en el blob canónico (idéntico en los tres refs).
- What is proven: estados por obligación y la distinción B2/B3.
- What is not proven: que O3 se cierre con los escenarios definidos (target UNKNOWN) ni que O6 carezca de política (la hay, ratificada; falta enforcement/registro).
- Gate impact: O3 y O6 son trabajo separable (target/identidad; procedimiento/registro) que el plegado en B2/B3 esconde.
- Owner authority required: mecanismo/alcance del claim; procedimiento O6 ya ratificado en política, falta su implementación/registro.
- Reopen condition: mecanismo seleccionado + oráculos ejecutados en SHA exacto.
- No-repeat instruction: no repetir la matriz; citarla por blob/línea.

### C-04 — O7 UNKNOWN/OPEN: conjunción, no un solo subgate; LP-T5 y alcance `main` omitidos en la matriz nocturna

- Claim: O7 no cierra por RAW-1 (#4641) ni RAW-2 (#4642); quedan alias físico/TOCTOU, RAW-2(b) fail-open sin adjudicar, cobertura P09, anclaje LP-T5 BLOCKED y decisión de alcance sobre `main`/Actions.
- Classification: FACT (estados) / UNKNOWN (alcance)
- Status: OPEN / UNKNOWN
- Primary source: STATUS L40–55, L83–87, L120–131 (LP-T5 L125), L152 (main), L5315–5325.
- Evidence: L49 «RAW-2 continúa como capacidad estática configurable» (pre-implementación, supersedido en parte por #4642 solo para el seam CLI); L125 «LP-T5 sigue BLOCKED hasta anclaje físico aprobado»; L152 divergencia de `main` sin desplegar.
- Counter-evidence: Snow sí lista alias, RAW-2(b) y main en 02 §A/D; la omisión es de LP-T5 en la matriz nocturna y de la conjunción explícita en su §4 (dependencias sí citadas).
- Reconciliation attempts: reconstrucción de la conjunción desde STATUS + matriz L31 (O7 depende de P09 y R1).
- What is proven: ningún sub-resultado cierra O7; LP-T5 BLOCKED es un gate con nombre propio.
- What is not proven: si `main`/Actions están dentro del claim O7 (decisión del propietario) ni el estado remoto actual de `main`.
- Gate impact: O7 es gate de conjunción final; cerrarlo exige decisión de alcance previa.
- Owner authority required: alcance O7, adjudicación RAW-2(b), anclaje físico.
- Reopen condition: decisión de alcance + evidencia por condición.
- No-repeat instruction: no repetir inventarios RAW ni CI #4641/#4642 en su alcance.

### C-05 — O8 UNKNOWN confirmado; el criterio de cierre no es único (fingerprint vs fsync/power-loss)

- Claim: O8 sigue UNKNOWN; Snow exige «fingerprint completo + fsync/power-loss» para cerrarlo, pero la matriz define O8 solo como fingerprint reproducible asociado al SHA, y fsync/power-loss pertenece a B5; STATUS los agrupa (B1/O8/B5) sin fijar qué cierra qué.
- Classification: FACT (estado) / UNKNOWN (criterio exacto)
- Status: UNKNOWN
- Primary source: matriz L32; STATUS L4612–4631, L5148; handoff L188–195.
- Evidence: matriz L32 oráculo «fingerprint reproducible asociado al SHA», evidencia «fingerprint del dispositivo; observación de actores» — sin fsync. STATUS L4629 lista faltantes de «B1/O8/B5» incluyendo fsync(file)/fsync(directory)/power-loss; L5148 lo asigna a «B5/O8 — target-specific crash claim». El código declara no reclamar durabilidad (citado en fragmento D: chronicle-store L202; no reverificado aquí por ser área B, pero el blob es idéntico entre snapshots).
- Counter-evidence: handoff L192–195 incluye fsync entre los faltantes para «completar el fingerprint» B1/O8, apoyando la lectura de Snow.
- Reconciliation attempts: cotejo matriz vs STATUS vs handoff; no hay documento que separe el criterio O8 del B5.
- What is proven: fingerprint histórico parcial 2026-11-02 insuficiente; faltan st_dev/st_ino, mount/FS/opciones, kernel/runtime misma ventana, R-OBJ/R-NAME simultáneos.
- What is not proven: que una ventana con fingerprint completo sin prueba power-loss cierre O8 (o que no lo cierre).
- Gate impact: sin criterio singular, una ventana R1 podría ejecutarse y no cerrar nada adjudicable.
- Owner authority required: fijar si O8 exige durabilidad o solo correspondencia de entorno; autorizar ventana R1.
- Reopen condition: criterio fijado + captura invocation-bound autorizada.
- No-repeat instruction: no repetir el fingerprint histórico parcial ni tocar el objeto protegido.

### C-06 — O9 PARTIAL confirmado; «registro durable» es conflación con B3/O1, y O6 ya tiene política ratificada

- Claim: O9a PARTIAL, O9b/O9c GAP; la matriz pide para O9b un registro `released_after_retry` separado y oráculos por subproceso, no necesariamente el mecanismo durable de B3; y O9c/O6 tienen política manual ratificada (2026-11-27), contra la lectura «sin procedimiento aprobado» de la matriz (2026-11-25/26, anterior).
- Classification: FACT
- Status: PARTIAL
- Primary source: matriz L33, L39–41; STATUS L4533–4536, L4578; handoff L281.
- Evidence: matriz L40 evidencia necesaria «Registro de `released_after_retry` separado de `released`»; STATUS L4533 «O6/G5: reclasificación manual del propietario por incidente, con expediente»; handoff L281 la lista entre decisiones ratificadas.
- Counter-evidence: sin durabilidad, un registro process-local no sobrevive al crash que O9b debe oracular; Snow (02 §B, nocturna §4) pide «registro durable outcome/release», defendible como requisito derivado, pero no es el texto de la matriz.
- Reconciliation attempts: orden temporal matriz (nov-25/26) → decisiones (nov-27) → STATUS dic.
- What is proven: separación de campos parcial; O9b/c sin oráculo ejecutado; política O6 ratificada, enforcement GAP.
- What is not proven: que O9 exija por sí mismo el mecanismo B3 completo, ni que la política O6 tenga registro verificable implementado.
- Gate impact: O9 podría avanzar con registro+oráculos sin esperar todo B3, o no: depende de fijar el criterio.
- Owner authority required: fijar criterio O9b (registro durable sí/no); mecanismo/procedimiento de registro.
- Reopen condition: criterio fijado + oráculos ejecutados tras crash.
- No-repeat instruction: no promover O9 por la sola separación de campos.

### C-07 — E2/E3 PARTIAL con criterio canónico: confirmado; cierre «con ventana, sin código» es condicional y las líneas de Snow están desfasadas

- Claim: E2/E3 tienen definición y criterio (STATUS L640–660); criterios en L656 (E2) y L657 (E3), protocolo de ventana L658, «publicación/E4 no cierran» L659. Closure 02 §B cita L657/L658 para los criterios: desfase de una línea (el fragmento nocturno D ya lo corrigió). El cierre por ventana es condicional: E2.3 depende de rutas/callers (P09) y cualquier actor no clasificado ⇒ UNKNOWN-STOP, luego la ventana puede terminar en STOP, no en cierre.
- Classification: FACT
- Status: PARTIAL
- Primary source: STATUS blob `b1134e18…` L640–660 (verificado línea a línea en esta área).
- Evidence: E2.1/E2.5 ACCEPTED BY OWNER (L644, L648); E2.2–E2.4 PARTIAL (L645–647); E3.1–E3.6 snapshots puntuales (L650–655); L658 «Protocolo para una ventana futura, no autorización de ejecución».
- Counter-evidence: el criterio L656 no exige cerrar P09 global, solo clasificar/controlar escritores relevantes en la ventana; en ese sentido «sin código nuevo» es correcto si la ventana sale limpia.
- Reconciliation attempts: lectura directa L640–662 del blob canónico.
- What is proven: criterio existe; falta evidencia sostenida de ventana; la afirmación antigua «sin definición» está refutada.
- What is not proven: que una ventana concreta vaya a satisfacer el criterio, ni el estado actual de boot/scheduler/servicios (snapshots de 2026-11-02).
- Gate impact: E2/E3 son los gates más cercanos a cerrables, pero solo tras ventana autorizada con resultado limpio.
- Owner authority required: autorizar la ventana R1 read-only ligada a SHA/target.
- Reopen condition: ventana ejecutada y registrada contra L656–658.
- No-repeat instruction: no repetir censo genérico ni bootstrap; reutilizar inventario y examinar cambios/gaps.

### C-08 — P08 RATIFIED/IMPLEMENTATION PENDING confirmado y divergencia verificada en código canónico; procedencia débil y criterio de cierre propuesto, no ratificado

- Claim: mapping ratificado 2026-11-09; la implementación diverge hoy: append inicializa Chronicle en la misma invocación vía `--initialize-chronicle`, no hay resolver común root→stores y se aceptan rutas independientes. La ratificación es transcripción de handoff conversacional sin hash; path físico, tabla de excepciones de «operación normal» y criterio de cierre de Snow son propuesta/decisión pendiente, no texto ratificado.
- Classification: RATIFIED DECISION (mapping) / FACT (divergencia) / PROPOSAL (criterio de cierre)
- Status: OPEN (implementación pendiente)
- Primary source: STATUS L526–552 (procedencia L528; mapping L532–537); código en `e91212f`: `src/nexo/application/chronicle-append.mjs` blob `898c5af1e93734666e2924a675503739ed17e9bf` L31, L39, L289, L329, L345 (`chronicleStore.initialize()`) y continuación a admisión en la misma invocación; `scripts/nexo-chronicle-session.mjs` blob `30a53de2f108aa255a1dfd61ce78c19788de160b` L13–14, L32–38 (`--continuity`/`--chronicle` independientes, `--initialize-chronicle`); `scripts/nexo.mjs` blob `e471eb478a09aa8a9a8323795583e198cdf0a127` (`--continuity` independiente); `scripts/nexo-continuity-bootstrap.mjs` blob `865459620a77f78b7848e64fceca848bef588663` L15–16 (único `--root`, solo Continuity, `--relative-path` libre). `git grep` en `src/nexo/**` y `scripts/**` de `e91212f`: cero resultados para `resolveNexoRoot` y `.nexo-chronicle.json`.
- Evidence: verificación estática propia en esta área sobre blobs canónicos (idénticos a HEAD local por delta solo documental).
- Counter-evidence: la separación init/append de **Continuity** sí está enforced en append (bloqueo `NEXO_M0_CONTINUITY_BOOTSTRAP_OPERATION_SEPARATION_REQUIRED`, chronicle-append L293–298 aprox.) y FB-02 cerró ese alcance en 2026-10-29; eso no cubre Chronicle. El default de `initializeChronicle` es false (L39), pero la capacidad sigue expuesta en CLI y API, contra L535–536.
- Reconciliation attempts: cotejo ratificación vs código vs FB-02; distinción Continuity/Chronicle.
- What is proven: divergencia de implementación; ausencia de resolver común en las superficies buscadas.
- What is not proven: ausencia de fallback ambiental en todo el universo P09 (UNKNOWN); que el path físico de producción sea requisito de cierre de P08 (STATUS L3 lo lista pendiente, la ratificación L532–537 no lo exige); alcance exacto de «operación normal».
- Gate impact: P08 no puede cerrarse por documentación; exige paquete de decisión + implementación autorizada + tests reescritos + CI exact-SHA.
- Owner authority required: excepciones, path físico sí/no como condición de cierre, secuencia vs P05/P07, autorización de implementación.
- Reopen condition: paquete decidido e implementación verificada.
- No-repeat instruction: no reabrir la ratificación del mapping ni confundirla con RAW-2; no repetir el inventario de divergencia sobre los mismos blobs.

### C-09 — P09 alcance ratificado/cobertura abierta confirmado; P03/P04 enforcement es gate separado omitido en la matriz nocturna

- Claim: P09 sigue OPEN/UNKNOWN en cobertura efectiva; además P03/P04 (D1–D6 ratificadas, enforcement pre-read NO DEMOSTRADO) es un gate con nombre propio que la matriz nocturna §4 no lista y Closure 02 pliega dentro de P09.
- Classification: RATIFIED DECISION (alcance P09, D1–D6) / FACT (enforcement pendiente)
- Status: OPEN / UNKNOWN
- Primary source: STATUS L539–545 (P09), L4132, L4171, L4195, L4206–4223 (seams P03/P04); handoff L44, L46, L89.
- Evidence: STATUS L4171 «enforcement en las rutas citadas NO DEMOSTRADO»; L4189 cinco queries leen Continuity directamente y Chronicle hace `loadCurrent()` antes del owner.
- Counter-evidence: Closure 02 §A sí lista «P09 pre-read admission NOT ENFORCED» como fila; la omisión es de nombre (P03/P04) y de la matriz nocturna, no del fenómeno.
- Reconciliation attempts: cotejo STATUS nov-07 vs matrices Snow.
- What is proven: alcance ≠ cobertura; pre-read no enforced en rutas citadas.
- What is not proven: cobertura de loaders computados/consumidores externos (UNKNOWN por diseño del alcance).
- Gate impact: sin enforcement pre-read, un mecanismo P05/P07 correcto puede ser rodeado por otra API.
- Owner authority required: autorización de implementación acotada; claim P09 (inventariar externos vs acotar).
- Reopen condition: grafo cerrado en el universo declarado + tests + CI exact-SHA.
- No-repeat instruction: no repetir censo histórico de callers; solo delta sobre blobs nuevos.

### C-10 — P05 OPEN / P05-C ratificada confirmado; el «checklist único» mezcla capas ratificadas y propuestas

- Claim: P05 no es cerrable porque no hay un único conjunto de criterios fijado: O1–O9 (criterios), E1–E9 de aceptación P05 y B1–B6 (propuesta no ratificada, cuyo B6 exige además O7) coexisten sin que una fuente declare cuál manda.
- Classification: RATIFIED DECISION (P05-C) / PROPOSAL (B1–B6) / UNKNOWN (checklist)
- Status: OPEN
- Primary source: STATUS L4124–4138 (P05-C), L4140–4165 (matriz E1–E9 blob citado), L4260 (O1–O9 formalizadas); matriz L82–90.
- Evidence: STATUS L4131 «P-05: OPEN — C RATIFICADA; MECANISMO/ENFORCEMENT/RESOLUCIÓN/EVIDENCIA PENDIENTES»; matriz L83–89 mecanismo ninguno, harness no implementado, pruebas ninguna ejecutada.
- Counter-evidence: Snow 03 §5 ya identifica el problema de capas; la refutación es solo contra presentaciones que tratan B6/O7 como requisito ya vigente de P05.
- Reconciliation attempts: orden temporal y estado de ratificación por capa (ver C-12, C-18).
- What is proven: política ratificada ≠ gate cerrado; enforcement durable ausente.
- What is not proven: qué conjunto cierra P05 ni si «durable» exige power-loss.
- Gate impact: aunque existiera mecanismo, P05 seguiría sin definición única de cierre.
- Owner authority required: fijar checklist único y alcance de «durable».
- Reopen condition: checklist versionado + evidencia por criterio.
- No-repeat instruction: no re-solicitar P05-C; no tratar B1–B6 como ratificado.

### C-11 — P07-A/B/D/E y P07 global OPEN: gates omitidos por Snow

- Claim: además de P07-C, STATUS registra P07-A/B/E OPEN (2026-11-07), P07-D PARTIAL/OPEN y P07 global OPEN (2026-11-28), sin cierre posterior localizado; P07-A tiene decisión ratificada (raíz única/aliases STOP) pero enforcement abierto. Snow los omite como gates (A solo aparece como decisión ratificada; B solo como dependencia de O3/G1).
- Classification: FACT (registro) / UNKNOWN (vigencia detallada de B/D/E)
- Status: OPEN / PARTIAL
- Primary source: STATUS L4243 (P07-E), L4291–4292 (P07-D, P07-A/B/E), L4532 (P07-A decisión), L4547/L4569 (P07 OPEN), L5204 (ratificaciones); handoff L198, L281.
- Evidence: ninguna delta posterior a 2026-11-28 localizada en STATUS/handoff que cierre A/B/D/E; las líneas de gates dic solo citan P07-C.
- Counter-evidence: A/B/D/E podrían estar absorbidos por P08 (root), O8 (fingerprint) y P07-C en la práctica; ninguna fuente declara esa absorción.
- Reconciliation attempts: búsqueda de `P07-[ABDE]` en STATUS y handoffs canónicos.
- What is proven: registro OPEN sin cierre; decisión A ratificada ≠ enforcement.
- What is not proven: definición operativa actual de B/D/E ni si siguen siendo gates independientes.
- Gate impact: inventario que solo lista P07-C subestima el frente P07; cerrar C no cerraría automáticamente A/B/D/E sin declaración.
- Owner authority required: declarar absorción/cierre o mantenerlos como gates con criterio.
- Reopen condition: declaración documental de estado por subgate.
- No-repeat instruction: no re-decidir P07-A; pedir solo su estado de enforcement.

### C-12 — B1–B6, A1–A5 y G1/G4/G5 son propuestas usadas como gates; G-4/G-5 de STATUS no están identificados

- Claim: el contrato B1–B6 y la trazabilidad A1–A5 son propuesta/contract-for-review no ratificada, y G1/G3/G4/G5 son «propuesta de cobertura, no ratificadas» (matriz §3), pero STATUS/handoff y el fragmento E de Snow los listan como gates sin esa salvedad. G2/C3 sí es decisión ratificada con oráculo GAP. Los G-4/G-5 de STATUS L552 no están identificados con los G4/G5 de la matriz.
- Classification: PROPOSAL / RATIFIED DECISION (solo G2/C3 y política O6) / UNKNOWN (G-4/G-5)
- Status: OPEN / UNKNOWN
- Primary source: matriz L43–55; STATUS L4572–4582 (A1–A5/B1–B6 usados como estado), L552 (G-4/G-5); handoff L200.
- Evidence: matriz L43 título «Obligaciones añadidas en esta fase (propuesta de cobertura, no ratificadas)»; L45 «Una propuesta no revoca ni convierte en pendiente una decisión del propietario ya existente».
- Counter-evidence: Snow 03 L384–385 sí distingue O1–O9 ratificadas vs B propuesta; el fragmento E (02 §F) no lo hace en su tabla.
- Reconciliation attempts: cotejo matriz §3 vs uso en STATUS/handoff.
- What is proven: estatuto propuesto de B/G (salvo G2); uso operativo como si fueran gates.
- What is not proven: identidad G-4/G-5 ≡ G4/G5; que B6 deba condicionar P05.
- Gate impact: tratar propuestas como requisitos infla el cierre; ignorarlas pierde el único mapa B1–B6 existente. Hace falta ratificar o retirar.
- Owner authority required: ratificar/retirar B1–B6 y G1/G4/G5 como criterios; identificar G-4/G-5.
- Reopen condition: declaración de estatuto por capa.
- No-repeat instruction: no citar B/G como ratificados; citarlos como propuesta vigente de trabajo.

### C-13 — Familia P01: solo P01-G es gate vivo demostrado; el resto es decisión registrada o vigencia UNKNOWN; L415 sigue pendiente

- Claim: P01-G OPEN+HIGH es el único P01 con estado dic demostrado. P01-A=L y P01-B=C son decisiones registradas (B: no seleccionar launcher todavía). P01-C/D/E/F/H, P-02/P-HIST-08, P-06 y P-10 aparecen solo en registros históricos; Snow fragmento E los lista como abiertos sin prueba de vigencia. La decisión STATUS L415 (si la revisión suplementaria de ChatGPT basta o se requiere Claude) sigue pendiente y no debe confundirse con el APPROVE E1–E8 de Claude ni con la revisión del hallazgo HIGH.
- Classification: FACT / UNKNOWN
- Status: OPEN (G) / UNKNOWN (resto)
- Primary source: STATUS L405–417 (L415), L548 (P01-B=C), L763–810 (P01-A), L1651–1674 (P-01…P-10, P-02), L5327–5388 (P01-G).
- Evidence: ninguna delta dic menciona C/D/E/F/H, P-02, P-06 o P-10; L415 texto expreso de decisión pendiente.
- Counter-evidence: ausencia en gates dic no prueba cierre; por UNKNOWN-STOP no pueden darse por cerrados tampoco.
- Reconciliation attempts: búsqueda de cada ID en STATUS canónico completo.
- What is proven: estados de A, B, G y L415.
- What is not proven: vigencia, absorción o cierre de los demás IDs.
- Gate impact: inflar el inventario con IDs históricos sin vigencia distrae; darlos por cerrados sería falso PASS documental.
- Owner authority required: L415; declarar vigencia/absorción de IDs históricos si se quiere un inventario cerrado.
- Reopen condition: declaración documental por ID o evidencia nueva.
- No-repeat instruction: no reabrir A/B; no repetir revisión E1–E8 ni CI #4636/#4642 en su alcance.

### C-14 — NON_REPETITION_PROTOCOL: presente y obligatorio en la rama activa, autodeclarado propuesta PR #111 no integrada en la base; «no integrada canónicamente» es ambiguo

- Claim: el protocolo está físicamente en el árbol canónico evaluado (`e91212f`, blob `0b96b840…`, introducido por commits ancestros del canónico) y STATUS/handoff lo imponen como obligatorio; simultáneamente su propio texto se declara «propuesta documental en PR #111; vigente operativamente solo después de integrar este cambio en la rama canónica» y STATUS dice que su presencia en «esta rama aislada» no equivale a integración canónica. Ambas cosas son ciertas bajo dos sentidos distintos de «canónica» (rama activa de trabajo vs rama base `ncs-strategic-vision-preservation-2026-11-05`/`main`). En el ref local `origin/main` el archivo está ausente. El estado remoto actual de PR #111 es UNKNOWN en esta área (sin fetch/API).
- Classification: FACT (presencia/ausencia local) / UNKNOWN (estado remoto PR #111)
- Status: OPEN (integración/decisión) — no es gate técnico M0 (protocolo §8)
- Primary source: protocolo blob `0b96b840…` L3, L60–85 (§6, §6.1), §8; STATUS L557–559 (obligatorio), L220, L519, L4969, L5247–5255, L5278; handoff L15 (obligatorio), L26 (PR #111).
- Evidence: `git rev-parse` del blob idéntico en HEAD/canónico/FETCH_HEAD; `git log e91212f -- <ruta>` muestra introducción y registro de incidente como ancestros; `git ls-tree origin/main <ruta>` vacío en el ref local.
- Counter-evidence: Snow/memoria «presente ≠ integrada canónicamente» es correcto si «canónica» = base/main; es engañoso si se lee como «no está en el árbol que STATUS manda leer», porque sí está y STATUS L559 manda seguirlo.
- Reconciliation attempts: distinción de sentidos de «canónica»; verificación de presencia por ref.
- What is proven: presencia en rama activa + obligatoriedad operativa declarada + ausencia en `origin/main` local + autodeclaración de propuesta.
- What is not proven: estado actual de PR #111 en GitHub, ni que integrarlo/rechazarlo cambie algún gate técnico (protocolo §8: «no es una nueva fase de M0 ni un gate técnico adicional»).
- Gate impact: documental/de continuidad; no bloquea ni cierra gates técnicos, pero su ambigüedad alimenta disputas de precedencia (C-01).
- Owner authority required: integrar/rechazar/mantener PR #111 y declarar qué rama es «la canónica» a estos efectos.
- Reopen condition: decisión registrada + read-back remoto.
- No-repeat instruction: aplicar la disciplina sin afirmar integración en la base; no recrear el protocolo ni otro handoff.

### C-15 — DISC-08A/B, T-01, raíz constitucional/ROOT_READY, commissioning y acta final: gates documentales/de autoridad omitidos o minimizados

- Claim: DISC-08A/B NO LOCALIZADOS y T-01/B-DOC-1 PARTIAL siguen abiertos; raíz constitucional PENDING/UNKNOWN y ROOT_READY no establecido persisten desde nov sin delta dic que los cierre; no existe acta final de aceptación criterio por criterio. Snow lista DISC en 02 §B pero la matriz nocturna los omite, y raíz/acta solo aparecen en fragmento E/03.
- Classification: FACT / UNKNOWN
- Status: OPEN / PARTIAL / UNKNOWN
- Primary source: STATUS L549–552, L596, L624, L634, L660, L675, L1265, L4158.
- Evidence: búsqueda de cada término en STATUS canónico: última mención de raíz/ROOT_READY en bloque nov; ninguna delta dic los declara cerrados ni retirados.
- Counter-evidence: podrían ser gates de una fase posterior a M0 (commissioning/efectos protegidos STOP es límite, no necesariamente criterio de cierre M0); ninguna fuente lo declara así para raíz/acta.
- Reconciliation attempts: cotejo menciones vs líneas de gates dic (ausentes).
- What is proven: registro abierto sin cierre localizado.
- What is not proven: si raíz/ROOT_READY condicionan el cierre M0 o solo commissioning.
- Gate impact: sin declaración, un «M0 cerrado» podría coexistir con raíz PENDING sin que nadie lo haya decidido.
- Owner authority required: declarar si condicionan M0; aportar fuente DISC-08A/B o registrar búsqueda exhaustiva.
- Reopen condition: declaración de alcance + fuente o UNKNOWN permanente registrado.
- No-repeat instruction: no inventar contenido DISC; no elevar ROOT_READY por CI o publicación histórica.

### C-16 — FB/RE/D0–D3/NC: vigencia UNKNOWN; FB-02 cerrado no debe confundirse con P08

- Claim: FB-01 OPEN/UNKNOWN y FB-03/FB-04 OPEN/UNKNOWN tienen registro oct-29 sin cierre posterior; FB-02 PASS/CERRADO solo para «no combinar inicialización de Continuity y operación Chronicle en una misma invocación», alcance distinto del init/append de Chronicle de P08 (que sigue divergente, C-08). FB-05…07, RE-03…09, D0–D3 y NC-01/NC-02 carecen de estado vigente dic: listarlos como abiertos vigentes (fragmento E) o darlos por absorbidos son ambas inferencias.
- Classification: FACT (FB-02 alcance) / UNKNOWN (vigencia resto)
- Status: OPEN / UNKNOWN
- Primary source: STATUS L1030–1062 (FB-01/FB-02), L1083–1112 (ruta FB, NC-01/NC-02), L1285–1298 (FB-01…07), L711–725 (RE), L596/L622 (D0–D3).
- Evidence: FB-02 L1042 alcance textual; ninguna mención FB/RE/NC en deltas dic de STATUS.
- Counter-evidence: FB-03/FB-04 ≈ E2/E3 y FB-05 ≈ P05, luego su contenido sigue vivo aunque el ID no se cite; la absorción es plausible pero no declarada.
- Reconciliation attempts: búsqueda de IDs en todo STATUS y mapeo semántico contra gates dic.
- What is proven: alcance exacto de FB-02; ausencia de cierre dic para el resto.
- What is not proven: vigencia independiente de cada ID histórico.
- Gate impact: confundir FB-02 con P08 produciría falso cierre de la divergencia `--initialize-chronicle`.
- Owner authority required: declarar absorción/vigencia por familia si se quiere inventario cerrado.
- Reopen condition: declaración documental de mapeo ID histórico → gate vigente.
- No-repeat instruction: no citar FB-02 como evidencia P08; no repetir censos FB/RE.

### C-17 — PR #110, PR #111, U2 y divergencia `main`: gates de integración con estado remoto UNKNOWN, no gates técnicos

- Claim: PR #110 y PR #111 constan OPEN/DRAFT/NOT MERGED en registros dic; U2 (rama active-closure divergente) sigue UNKNOWN-STOP; `main` diverge de la mitigación RAW-1. Ninguno es un gate técnico M0 en sí mismo, pero U2 y el alcance sobre `main` condicionan qué evidencia es citable y si O7 puede cerrar. En esta área no se verificó estado remoto actual (sin fetch/API): todo estado PR/`main` es histórico o de ref local.
- Classification: UNKNOWN (estado remoto) / FACT (registro histórico)
- Status: UNKNOWN / BLOCKED (decisión)
- Primary source: STATUS L152, L220, L519, L624, L4542; handoff L34–40 (PR #110), L26 (PR #111).
- Evidence: registros dic coincidentes; ref local `origin/main=49495f8105e80ad5a98c63fe5cc0ed64ecfd7cb6` sin archivo de protocolo (C-14).
- Counter-evidence: Snow lista PR #110/#111 y U2 como decisiones del propietario (07.1, 07.10), correctamente; la refutación es solo contra tratarlos como evidencia técnica o como estado remoto verificado hoy.
- Reconciliation attempts: separación gate técnico vs integración vs decisión.
- What is proven: divergencias documentadas y ausencia de fuente que declare qué rama manda (U2).
- What is not proven: estado actual en GitHub de PRs, `main` o rama active-closure.
- Gate impact: U2 bloquea citar conclusiones de la rama divergente como vigentes; `main` bloquea O7 solo si entra en su alcance (C-04).
- Owner authority required: U2, alcance O7/`main`, destino PR #110/#111.
- Reopen condition: consulta remota autorizada + decisión registrada.
- No-repeat instruction: no tocar `main`/PRs; no afirmar estado remoto desde refs locales viejos.

### C-18 — Ledger ratificado vs propuesta: varias «ratificaciones» descansan en autodeclaración o transcripción

- Claim: no todas las decisiones que Snow lista como ratificadas tienen la misma procedencia. Fuertes (documento de decisión con blob): P07 V2.2+V2.3, P07-A/O6/APP-OWNER/retención, P05-C, D1–D6, C3/G2. Débiles (transcripción/autodeclaración sin artefacto con hash localizado en esta área): P08/P09 (handoff conversacional, STATUS L528), O1–O9 «ratificadas como criterios 2026-11-07» (autodeclaración de la matriz L21; STATUS L4260 dice «se formalizaron», no «se ratificaron»), RAW-2 (delegación registrada en STATUS L14–25), LP-1…LP-6 (STATUS L129–131), diseño P01-G (STATUS L5327–5344, dic-11). Propuestas, no ratificaciones: B1–B6, A1–A5, G1/G3/G4/G5, criterio de cierre P08 de Snow, checklist P05. La ratificación offline-autonomy/ciberseguridad del commit canónico `e91212f` (directiva MASTER +43 líneas) no aparece en los inventarios Snow y no altera gates técnicos según reconciliación 08.4, pero es una decisión ratificada posterior a HEAD local que un inventario «completo» debería registrar como no-gate.
- Classification: RATIFIED DECISION / PROPOSAL / UNKNOWN (procedencia)
- Status: OPEN (procedencia por reforzar)
- Primary source: STATUS L14–25, L129–131, L501–552, L4124–4138, L4260, L4532–4536, L5204, L5327–5344; matriz L21, L43.
- Evidence: cotejo de cada «ratificada» contra su fuente citada en STATUS/handoff.
- Counter-evidence: transcripción en STATUS puede ser suficiente autoridad operativa aunque no haya hash; Snow ya marca la debilidad de P08 (fragmento D §5). La debilidad es de procedencia, no prueba de que la decisión no exista.
- Reconciliation attempts: clasificación por tipo de fuente.
- What is proven: heterogeneidad de procedencia; estatuto propuesto de B/G/criterios Snow.
- What is not proven: que O1–O9 fueran ratificadas por acto del propietario distinto de su formalización documental.
- Gate impact: cerrar contra un criterio solo propuesto, o reabrir una decisión débilmente registrada, son errores simétricos.
- Owner authority required: confirmar/ratificar O1–O9 y B/G si deben ser criterios; registrar procedencia P08/P09 con artefacto si se quiere reforzar.
- Reopen condition: acto de ratificación registrado con fuente identificable.
- No-repeat instruction: no re-solicitar decisiones fuertes; no presentar propuestas como ratificadas.

### C-19 — Refutación de completitud de las matrices Snow y de tres cierres «fáciles»

- Claim: la matriz nocturna §4 (11 filas) y Closure 02 §A–B no son el inventario completo de gates: omiten o pliegan O1–O6 (O3/O6 sin fila), P03/P04, P07-A/B/D/E, B1/B4/B5/B6, G1–G5, LP-T5, DISC/T-01 (nocturna), raíz/ROOT_READY, acta final, NC-01/NC-02 y las vigencias UNKNOWN de FB/RE/D0–D3/P01 históricos. El fragmento E de Closure cubre gran parte, pero lista IDs históricos como abiertos sin prueba de vigencia y B/G sin salvedad de propuesta. Además: E2/E3 «cerrable con ventana sin código» es condicional (C-07), O8 exige fsync solo bajo una de dos lecturas (C-05) y P08 lista path físico como faltante sin que la ratificación lo exija (C-08).
- Classification: INFERENCE (sobre documentos Snow) apoyada en FACT de C-03…C-18
- Status: OPEN
- Primary source: informes Snow citados (no evidencia primaria) contrastados con STATUS/handoff/matriz canónicos de C-01…C-18.
- Evidence: tabla de inventario de esta área, columna «Snow».
- Counter-evidence: las matrices Snow se presentan como matriz de requisitos/bloqueos, no necesariamente como inventario exhaustivo de IDs; el fragmento E sí se titula «inventario completo». La refutación alcanza a cualquier uso posterior de §4/02 como inventario cerrado.
- Reconciliation attempts: cruce fila a fila inventario canónico vs matrices.
- What is proven: omisiones y pliegues concretos; condicionalidad de los tres cierres.
- What is not proven: que Snow pretendiera exhaustividad en §4; que los IDs históricos sigan vivos.
- Gate impact: usar §4 como checklist de cierre M0 dejaría gates sin adjudicar.
- Owner authority required: ninguna para corregir el inventario; las de cada gate.
- Reopen condition: inventario adjudicado gate por gate (acta, C-15).
- No-repeat instruction: no volver a presentar §4/02 §A–B como inventario completo; usar este inventario + fragmento E con sus salvedades.

---

## Registro de discrepancias (clasificadas)

| ID | Discrepancia | Clasificación | Resolución / razón |
|---|---|---|---|
| C-D1 | P08 OPEN/LAYOUT UNSELECTED (STATUS L113 etc.) vs RATIFIED (L3, L526–552) | RESUELTA | Precedencia declarada L3/L551/L5256; manda RATIFIED/IMPLEMENTATION PENDING |
| C-D2 | RAW-2 UNKNOWN/OPEN y «no autoriza implementar» (L25/L36) vs implementado + CI-VERIFIED #4642 (L5284–5325) | RESUELTA | Deltas posteriores dic-07/12; alcance #4642 acotado |
| C-D3 | «Delta canónico sin cambio de gates» (reconciliación 08.5, fragmento D) vs RAW-2/P01-G/HIGH nuevos | PARCIALMENTE RESUELTA | Núcleo sin cambio; estados RAW-2/P01-G sí cambiaron (C-01) |
| C-D4 | E2/E3 «sin definición» (memoria/continuación antigua) vs criterio STATUS L640–660 | RESUELTA | Criterio canónico existe; falta ventana (C-07) |
| C-D5 | Líneas de criterio E2/E3: Closure 02 L657–658 vs clon L656–657 | RESUELTA | Manda el blob canónico; desfase de una línea |
| C-D6 | B3 UNKNOWN/BLOCKING (matriz nocturna) vs GAP/UNKNOWN (STATUS L72) | RESUELTA | Manda STATUS; BLOCKING es de P07-C/B2 (C-03) |
| C-D7 | O8 cierre con fsync (Snow) vs matriz sin fsync / B5 con fsync | NO RESUELTA | Criterio no singular; decisión del propietario (C-05) |
| C-D8 | O9b registro durable (Snow) vs registro separado (matriz L40) | NO RESUELTA | Requisito derivado no fijado (C-06) |
| C-D9 | P08 path físico como faltante (Snow) vs ratificación sin exigirlo | NO RESUELTA | Paquete de decisión P08 (C-08) |
| C-D10 | NON_REPETITION presente+obligatorio vs propuesta PR #111 no integrada | PARCIALMENTE RESUELTA | Dos sentidos de «canónica»; estado remoto PR UNKNOWN (C-14) |
| C-D11 | G-4/G-5 (STATUS L552) vs G4/G5 (matriz) | NO RESUELTA | Identidad no localizada (C-12) |
| C-D12 | B/G usados como gates vs propuesta no ratificada | NO RESUELTA | Falta ratificar/retirar capas (C-12) |
| C-D13 | O1–O9 «ratificadas» (matriz L21) vs «formalizadas» (STATUS L4260) | NO RESUELTA | Procedencia débil (C-18) |
| C-D14 | FB-02 cerrado vs divergencia P08 `--initialize-chronicle` | FALSA DISCREPANCIA | Alcances distintos: Continuity vs Chronicle (C-16) |
| C-D15 | IDs históricos FB/RE/D/P01 listados abiertos vs ausencia dic | NO RESUELTA | Vigencia UNKNOWN; ni cierre ni vigencia probados (C-13, C-16) |
| C-D16 | P07-A decisión ratificada vs P07-A OPEN | FALSA DISCREPANCIA | Decisión ≠ enforcement (C-11) |
| C-D17 | O6 «sin procedimiento» (matriz nov-25) vs política ratificada nov-27 | RESUELTA | Posterior manda en política; enforcement sigue GAP (C-06) |
| C-D18 | Línea final de gates como inventario vs niveles 2–6 | RESUELTA | La línea es núcleo, no exhaustiva (C-02, C-19) |

## UNKNOWNs que quedan (con causa concreta)

1. Estado remoto actual de PR #110, PR #111, `main` y rama active-closure (U2): sin fetch/API en esta área; solo registros dic y refs locales.
2. Criterio singular de cierre O8 (fingerprint solo vs +durabilidad) y de O9b (registro durable sí/no): fuentes en tensión, decisión del propietario.
3. Alcance de «operación normal» P08, path físico como condición de cierre, identidad/alias de root y sidecars, recuperación ante pareja rota.
4. Checklist único P05 y alcance de «durable» (crash vs power-loss); estatuto de B1–B6/G1/G4/G5 y de O1–O9 como ratificadas.
5. Vigencia/absorción de P07-B/D/E, FB-05…07, RE-03…09, D0–D3, NC-01/NC-02, P01-C/D/E/F/H, P-02, P-06, P-10; identidad G-4/G-5.
6. Si raíz constitucional/ROOT_READY condicionan M0 o solo commissioning; contenido/fuente de DISC-08A/B.
7. Estado actual del entorno R1 (boot/scheduler/servicios/actores) y fingerprint completo: snapshots de 2026-11-02, sin ventana nueva.
8. Alcance O7 sobre `main`/Actions y claim P09 sobre externos; adjudicación RAW-2(b); decisión L415.

**Cierre del área:** inventario derivado de STATUS canónico + handoff vigente con precedencia reconstruida; refutadas la completitud de las matrices Snow, la etiqueta B3, el desfase E2/E3 y tres cierres presentados como más simples de lo que las fuentes permiten; confirmados el núcleo de gates, E2/E3 con criterio, O8 UNKNOWN, O9 PARTIAL y P08 RATIFIED/IMPLEMENTATION PENDING con divergencia verificada en código canónico. M0 INCOMPLETE; `authorization: NOT_EVALUATED`; UNKNOWN-STOP preservado. Ningún PASS nuevo.

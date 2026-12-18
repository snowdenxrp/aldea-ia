# F4 — FASE III inventario de gates + FASE IV incertidumbres + FASE V plan mínimo (borrador para consolidación)

**Misión:** GRAND MISSION 03, NCS M0, READ-ONLY. **Fecha de corte:** 2026-12-18 (ls-remote ejecutado en esta pasada).
**Método:** derivación desde fuentes canónicas (STATUS/handoff/matriz O1–O9/documentos de decisión en el árbol canónico) con plumbing git de solo lectura (`show/ls-tree/rev-parse/diff/log/grep/merge-base`) y `git ls-remote` real. No se ejecutó código ni tests, no se modificó el repo, no se hizo fetch. Los informes previos (Overnight Audit fragmentos A–D, GM02, Closure Intelligence, memoria) se trataron como afirmaciones a contrastar, no como evidencia primaria; donde se citan es como procedencia de una afirmación, nunca como prueba de estado.
**Sin equivalencias inventadas:** B/G/A no se asumen gates canónicos (ver §1.3); los mapeos B2≈O4, B3≈O1/O2/O5, G1≈«propuesta O10» etc. son los que declaran las propias fuentes y se citan como tales, sin convertirlos en identidad de cierre. G-4/G-5 (STATUS L552) **no** se equiparan a G4/G5 (matriz §3): identidad UNKNOWN.

## 0. Anclas verificadas en esta pasada

| Ancla | Valor verificado | Cómo |
|---|---|---|
| Rama canónica de trabajo `ncs-m0-p01g-template-interpolation-fix-2026-12-05` | `e91212f4705ceac9842ed0580af80da4542146c6` (2026-12-14) | `ls-remote` real + objeto local |
| Rama auditoría `ncs-m0-overnight-closure-audit-2026-12-18` | `32fc79ac07fbfd4d8e890a28bcada38946091276` (2026-12-18) | `ls-remote` real + objeto local |
| Snapshot `14419197c3529cef744705eac3c3dc2615bb3578` | ancestro de `e91212f4`; HEAD local del clon | `merge-base` |
| `ncs-m0-active-closure-2026-11-28` (U2) | `ae6f52ad1bd4ff5b275b9fb379177d9049810ab3` | `ls-remote` real |
| `main` | `49495f8105e80ad5a98c63fe5cc0ed64ecfd7cb6` (2026-11-21) | `ls-remote` real (= ref local) |
| STATUS canónico `NEXO_NCS/STATUS.md` @`e91212f4` y @`32fc79ac` | blob `b1134e18f3a2e27069381d67641964934538e83c`, 5.388 líneas, **idéntico en ambas** | `rev-parse` + diff vacío |
| STATUS @`14419197` / @`ae6f52ad` / @`main` | `fc713a1a…` (5.312 L) / `953780dd…` (4.348 L) / `7b0eacd6…` | `rev-parse` |
| Delta `14419197→e91212f4` en STATUS | +76 líneas al final (L5313–5388): CI RAW-2 #4642, ratificación diseño P01-G, hallazgo HIGH | diff directo |
| Delta `e91212f4→32fc79ac` | 4 commits, 16 archivos, +1.571/−0, **solo documentos de auditoría**; STATUS intacto | `diff --stat` + `log` |
| Guard P01-G `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs` @`e91212f4` | blob `aca865e7fdc13f2375fb46cc1c9db775e7e22dca` | `rev-parse` |
| `src/nexo/core/continuity-store-internal.mjs` @`e91212f4` | blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7` | `rev-parse` |
| Matriz O1–O9 `…/NCS_M0_D2_P05_P07_O1_O9_VERIFICATION_MATRIX_2026-11-25_RECONCILED_2026-11-26.md` | blob `44559bd80a6872cdc0a6a4621953de0d7facba6b` | `ls-tree` |
| Handoff vigente `NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-11-07_M0_CONTINUITY_CORRECTED.md` | blob `e1e0daa6b083ee4b48a9526f4359c9c32b47d12c` | `ls-tree` |
| Handoff BUILD 2026-12-04 | blob `10645787f3cc2a7b0c2a39d776ffa8a275cbae79` | `ls-tree` |
| NON_REPETITION_PROTOCOL @`e91212f4`/`14419197`/`ae6f52ad`/`32fc79ac` | blob `0b96b8402b9db092b31841d6000723dac047e450` en las cuatro; **ausente en `main`** | `rev-parse` |
| Trazabilidad A1–A5/B1–B6 (2026-11-28) | blob `65ab25ffcba51f17ddf94777eaa1ead9ded65129`; design package B2/B3 blob `23d37c07686342b74734729d46856eb95d909274` | `ls-tree` |
| PR #110 head / PR #111 head (remoto) | `d8b5ca8720908d926acc18130614cce132a43b5d` / `ae6234f71d773a4d9276bbc1810fa71edd6f1eee`; **ambos ancestros de `e91212f4`**; ninguno ancestro de `main` (verificado #111; #110 es el snapshot `d8b5ca8` citado en STATUS) | `ls-remote` + `merge-base --is-ancestor` |
| PR #110/#111 merge refs (remoto) | `df79c04d…` / `ec1de7ae…` existen en remoto, **objetos no locales**; su existencia no prueba merge (GitHub genera merge refs de prueba) | `ls-remote` + `cat-file` fallido |
| Rama entrega Closure Intelligence (remoto, hoy) | `6ba490e726b971e3ed157c12eae87ef3701426de` — **se movió** desde el `c15c6efe…` registrado en memoria; objeto no local, contenido UNKNOWN | `ls-remote` real |
| Rama `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12` (remoto) | `6dd7638ed410c06435bc3721f5d51cafa24edb4d`; objeto **no local**, contenido UNKNOWN; no consta en memoria ni en la Overnight Audit | `ls-remote` real |

**Precedencia de STATUS (reconstruida, no posicional):** STATUS es un log de deltas no cronológico por posición (bloque dic-06/07 prependido L1–~560 con correcciones de precedencia insertadas L3/L40/L59/L83/L138; bloque appendido nov-07→dic-12 L4124–5388 con las correcciones más recientes y la línea final de gates L5388). Una entrada manda sobre otra solo si lo declara («supersede/prevalece/corrección de precedencia») o es posterior en fecha sobre el mismo objeto. Todas las citas de línea de este fragmento son sobre el blob canónico `b1134e18…` salvo indicación contraria; mezclar líneas del snapshot `fc713a1a…` (14419197) con las del canónico es el error D-09 ya registrado.

**Estado global que sobrevive:** `NCS M0 INCOMPLETE; authorization: NOT_EVALUATED; protected effects/commissioning STOP; UNKNOWN-STOP` (STATUS L5388). **Ningún gate del inventario está en PASS/CLOSED completo**; el único «verificado» es RAW-2 en el alcance acotado del run #4642 (registro documental, no reverificado contra Actions en esta pasada).

---

## 1. FASE III — Inventario de gates (55 filas)

Columnas: **Estado** (bucket primario para el conteo §1.4 + precisión) · **Fuente canónica / evidencia** (blob/SHA/líneas) · **Dependencias** · **Oráculo de cierre** · **Trabajo pendiente** · **Autoridad propietario** · **Reapertura** (qué evidencia nueva reabre o mueve la fila).
Abreviaturas: S = STATUS blob `b1134e18…` @`e91212f4`; M = matriz O1–O9 blob `44559bd8…`; T = trazabilidad A/B blob `65ab25ff…`; H = handoff blob `e1e0daa6…`.

### 1.1 Familia P

| ID | Estado | Fuente / evidencia | Dependencias | Oráculo de cierre | Pendiente | Autoridad propietario | Reapertura |
|---|---|---|---|---|---|---|---|
| P01-A | RATIFICADO (=L); brecha de reconocimiento de pérdida persiste | S L763–810 | — | No consta oráculo de cierre independiente en S | Declarar si la brecha residual es gate vivo o absorbida | Declaración de vigencia | Delta que lo declare cerrado/absorbido |
| P01-B | RATIFICADO (=C, no seleccionar launcher todavía); §10.6 registro D0–D3 | S L548, L4968, L4986 | No confundir con B2 de P07-C (S L4986) | Selección futura expresa si se quiere launcher | Ninguno hasta decisión | Solo propietario selecciona | Decisión expresa |
| P01-C/D/E/F/H | UNKNOWN de vigencia (solo registro histórico) | S L1651–1674; sin mención dic | — | UNKNOWN (sin fuente) | Declarar vigencia/absorción/cierre por ID | Declaración documental | Fuente que los reactive o los retire |
| P01-G | **OPEN + HIGH** (diseño ratificado 2026-12-11; falso negativo regex/división bloquea claim incondicional) | S L5327–5388; guard blob `aca865e7…`; loaders extra alias/`?.`/paréntesis/escape Unicode (fragmento B B-03, afirmación a verificar en consolidación) | Claim no-bypass en raíces declaradas; P09 cobertura | Corrección scanner + regresiones ampliadas (top-level + interpolación + división negativa + loaders B-03 o adjudicación de alcance) + revisión Claude del blob exacto + CI exact-SHA | Corrección no presente en canónica; **existe rama candidata remota `6dd7638e…` sin inspeccionar** | Autorizar corrección y alcance de sintaxis; revisión independiente designada | Nuevo blob de guard / read-back de la rama candidata |
| P03 | OPEN (D1–D6 ratificadas; enforcement pre-read NO DEMOSTRADO) | S L4132, L4171, L4189, L4195 | P05/P07-C para admisión común; P08 resolver parcial | Admisión antes de leer en las 5 queries + Chronicle `loadCurrent()`; tests + CI exact-SHA | Enforcement en rutas citadas | Autorización de implementación acotada | Nuevo blob en seams citados |
| P04 | OPEN (idem P03; S los trata juntos, sin estado separado localizado) | S L4132, L4171 | Idem P03 | Idem P03 (sin oráculo separado en fuente) | Idem; separar criterio P03 vs P04 si son distintos | Idem + aclarar si P03≠P04 en criterio | Fuente que los separe |
| P05 | OPEN (política P05-C ratificada; mecanismo/enforcement/evidencia pendientes; **sin checklist único de cierre**) | S L4124–4138 (L4131), L4260; M L82–90 | P07-C (parcial), checklist por fijar; O7 solo si B6 se ratifica | Checklist único versionado + enforcement durable/interproceso demostrado por criterio | Fijar checklist (O1–O9 vs E1–E9 vs B1–B6) y alcance de «durable» | Fijar checklist y «durable» (¿power-loss?) | Checklist ratificado |
| P05-C | RATIFICADA como política (conservar UNKNOWN/BLOCKED, sin recuperación automática) | S L4124–4138; blob política `97e24c03…` citado S L4140s | No selecciona primitiva | N/A (política; su enforcement es P05) | Ninguno como política | Ya decidida; no re-solicitar | Solo decisión expresa contraria |
| P07-A | RATIFICADA decisión (raíz única, aliases STOP/UNKNOWN); enforcement OPEN | S L4292, L4532, L5204; decisiones blob `6cc5b214…` | P08 root, O3 | Enforcement de aliases/raíz demostrado | Evidencia de enforcement | Ya decidida; no re-decidir | Nuevo blob enforcement |
| P07-B | OPEN (target; sin cierre posterior localizado; definición operativa actual no localizada) | S L4292; M O2/O3 dependencias | O2, O3, G1 | UNKNOWN sin definición vigente localizada | Declarar definición/estado o absorción (¿O8/B1?) | Declaración documental | Fuente que lo defina/retire |
| P07-C | **UNKNOWN/BLOCKING** (cuello de botella; semántica non-AVAILABLE ratificada, prueba B2/B3 ausente) | S L70–79, L4981–4993, L5107–5159, L5388 | B2, B3, claim actores, alcance R-OBJ/APP-OWNER, P09/O7 | B2+ B3 demostrados con evidencia admisible ligada a target (S L5157) | Mecanismo no seleccionado; oráculo/sonda sin ejecutar | Claim, alcance, mecanismo, autorización | Mecanismo autorizado + evidencia |
| P07-D | PARTIAL/OPEN | S L4291 | — | UNKNOWN (sin criterio localizado) | Declarar criterio/estado | Declaración documental | Fuente nueva |
| P07-E | OPEN (permisos/ownership/fingerprint/actores no demostrados) | S L4243, L4292 | O8, E2/E3, ventana R1 | Fingerprint + permisos/ownership + control actores en ventana | Evidencia R1 | Autorizar ventana | Captura R1 autorizada |
| P07 global | OPEN | S L4547, L4569 (2026-11-28); sin cierre dic | A–E | Cierre declarado de A–E o absorción declarada | Adjudicación por subgate | Declarar absorciones | Delta de cierre por subgate |
| P08 | RATIFICADO mapping / IMPLEMENTATION PENDING (divergencia: append inicializa Chronicle vía `--initialize-chronicle`; sin resolver común; rutas independientes aceptadas) | S L526–552 (procedencia transcripción handoff conversacional, L528, sin hash), L5256–5269, L5388; código @`e91212f4`: `chronicle-append.mjs` blob `898c5af1…`, `nexo-chronicle-session.mjs` blob `30a53de2…` (citados fragmento C C-08) | Paquete decisión (excepciones «operación normal», path físico sí/no) | Resolver común root→stores + init/append separados en CLI y API + tests + CI exact-SHA (criterio propuesto, no texto ratificado) | Paquete + implementación autorizada | Excepciones, path físico como condición sí/no, secuencia vs P05/P07 | Paquete decidido |
| P09 | OPEN/UNKNOWN (alcance ratificado; cobertura efectiva abierta; pre-read NOT ENFORCED) | S L539–545, L4171–4223, L5388 | Guard P01-G (cobertura), P03/P04 enforcement, claim externos | Grafo cerrado en universo declarado + pre-read enforced o claim acotado adjudicado + tests/CI | Censo delta, sintaxis/loaders soportados fail-closed, claim externos | Claim (acotar vs cobertura completa), autorización | Nuevo blob en raíces/seams |

### 1.2 Obligaciones O1–O9 (matriz M; ninguna en PASS, M L68)

Procedencia: M L21 se autodeclara «ratificadas como criterios de aceptación, 2026-11-07»; S L4260 dice «se formalizaron». No se localizó acto de ratificación del propietario distinto de la formalización (incertidumbre U-14). Se tratan como criterios de trabajo vigentes, no como ratificación probada.

| ID | Estado | Fuente / evidencia | Dependencias | Oráculo de cierre (M) | Pendiente | Autoridad propietario | Reapertura |
|---|---|---|---|---|---|---|---|
| O1 | GAP (BLOCKED durable; estado release solo process-local) | M L25; S L72 | Mecanismo cuarentena, P05, fingerprint R1 | Crash real del dueño + reaping confirmado + lectura BLOCKED por proceso independiente sin inferir PID/edad/ausencia | Mecanismo + evidencia | Mecanismo/autorización | Evidencia crash admisible |
| O2 | GAP + CONTRADICTED-CODE (predicado PID+edad) | M L26 | P07-B, P05 | Matriz descubrimiento con predicados aislados; resultado solo del estado persistido | Escenario edad>60s PID muerto + mecanismo | Idem | Idem |
| O3 | UNKNOWN (escenarios DEFINIDO-NO-EJECUTADO; target UNKNOWN) | M L27 | P07-A, P07-B, R1 | Identidad objeto (st_dev/st_ino observados) pre/post sustitución; R-OBJ/R-NAME separados | Target real + ejecución | Autorizar sonda/ventana | Fingerprint target |
| O4 | GAP + CONTRADICTED-CODE (`rm` por nombre tras validar token; retry sin revalidar token en Continuity, blob `129ece5a…`) | M L28; S L71 | G1 atribución, seam producto, P07-C | Centinela fd/nombre/identidad/nlink; sustituto no eliminado; seam interno real | Seam + mecanismo | Claim/alcance/mecanismo | Sonda target autorizada |
| O5 | GAP + CONTRADICTED-CODE (ENOENT borra marca y readmite) | M L29 | O1, P05 resolución | Matriz error/ausencia/tipo; ausencia no habilita adquisición | Mecanismo durable | Idem | Idem |
| O6 | GAP de enforcement (política manual por incidente ratificada 2026-11-27, posterior a M) | M L30; S L4533; H L281 | Propietario, O1 | Procedimiento aprobado + registro verificable | Implementación/registro del procedimiento | Ya ratificada política; falta registro | Registro implementado |
| O7 | UNKNOWN/OPEN (conjunción: RAW-1 mitigado acotado, RAW-2 alcance #4642, alias/TOCTOU, RAW-2(b) sin adjudicar, P09, LP-T5 BLOCKED, alcance main/Actions) | M L31; S L40–55, L83–87, L120–131, L152, L5315–5325, L5388 | P09, P05, P07-C, P08, alcance main, E2/E3+O8 para claim target | Cobertura demostrada en universo + límite crudos caracterizado; conjunción completa | Decisión alcance + evidencia por condición | Alcance O7/main, RAW-2(b), anclaje físico | Decisión alcance |
| O8 | UNKNOWN (fingerprint histórico parcial 2026-11-02 insuficiente; criterio no singular: M=fingerprint vs S agrupa fsync/power-loss en B1/O8/B5) | M L32; S L4612–4631, L5148 | E2/E3, ventana R1 | M: fingerprint reproducible asociado a SHA. ¿Exige durabilidad? UNKNOWN | Fijar criterio + captura invocation-bound | Fijar criterio O8 vs B5; autorizar ventana | Criterio fijado |
| O9 | PARTIAL (O9a PARTIAL; O9b/O9c GAP; «registro durable» es requisito derivado no fijado, M pide registro separado) | M L33, L39–41 | P03/P04, P05, O6 | Oráculos separados por subproceso; `released_after_retry` ≠ `released`; readmisión solo tras procedimiento | Fijar criterio O9b + oráculos tras crash | Fijar criterio O9b | Criterio fijado |

### 1.3 Capas B / A / G — estatuto: propuestas usadas como gates, NO gates canónicos ratificados

Fuente del estatuto: M §3 L43 «propuesta de cobertura, no ratificadas» (G); T L5 «No es decisión propietaria» (A/B trazabilidad); S L4572–4582 y H L200 los usan como estado sin esa salvedad. Excepciones ratificadas dentro de la capa: G2/C3 (decisión 2026-11-07, M L50/L55; fuera del mínimo pedido, se registra para no confundir), política O6/G5 y APP-OWNER (S L4532–4536), R1 normativo (A1). Ratificar/retirar/reclasificar la capa es decisión del propietario (docket #12).

| ID | Estado (bucket) | Fuente / evidencia | Dependencias | Oráculo propuesto | Pendiente | Autoridad propietario | Reapertura |
|---|---|---|---|---|---|---|---|
| B1 | PROPUESTA; contenido UNKNOWN (identidad coordinador/datos, fingerprint incompleto) | T L58, L87–89; S L4578, L4614 | O8, ventana R1 | Fingerprint completo ligado a SHA/ventana | Ratificar como criterio + captura | Ratificar capa; autorizar ventana | Ratificación o captura |
| B2 | PROPUESTA; contenido UNKNOWN/BLOCKING + CONTRADICTED-CODE/GAP (cleanup replacement-safe) | T L59; S L71, L4578 | O4, claim, alcance APP-OWNER | Seam real + centinelas R-OBJ/R-NAME/fd/nlink | Oráculo/sonda/mecanismo | Claim/alcance/mecanismo | Sonda autorizada |
| B3 | PROPUESTA; contenido GAP/UNKNOWN (no «AUSENTE»: residuo durable parcial, garantía no demostrada) | T L60; S L72, L4578 | O1/O2/O5, durabilidad | BLOCKED fuera de proceso + crash + lectura independiente | Mecanismo + evidencia | Idem | Evidencia crash |
| B4 | PROPUESTA; política ratificada, enforcement GAP | T L61; S L4578 | O6 | Procedimiento verificable implementado | Registro/enforcement | Ratificar capa | Registro |
| B5 | PROPUESTA; contenido GAP/UNKNOWN (crash consistency/durabilidad target) | T L62; S L4578, L4614, L5148 | B1/O8, fsync/power-loss | Secuencia persistente + crash tests en target | Criterio durabilidad + evidencia | Fijar alcance durabilidad | Criterio fijado |
| B6 | PROPUESTA; contenido UNKNOWN/BLOCKING (cierre conjunto B1–B5+O7/P09) | T L63; H L200 | Todo lo anterior | Conjunción completa | No condicionar P05 a B6 sin ratificación | Ratificar o retirar | Ratificación |
| A1 | RATIFICADO normativo (R1 ACCEPTED BY OWNER, control operacional delimitado); evidencia ventana PARTIAL | T L7–13; S L644, L648 | E2/E3 | Ventana concreta bajo criterio S L656–658 | Evidencia de ventana | Autorizar ventana | Ventana ejecutada |
| A2 | PROPUESTA; matriz actores/capacidades PARTIAL/UNKNOWN | T L15–33 | P09/O7 | Membresía COVERED exacta dentro de límite R1 | Claim de actores por fijar | Fijar claim (docket #2) | Claim fijado |
| A3 | PROPUESTA; idem A2 (T los trata juntos) | T L15–33 | Idem | Idem | Idem | Idem | Idem |
| A4 | PROPUESTA; incluido/excluido sin adjudicar | T L34–53 | O7 alcance | Alcance adjudicado | Decisión alcance | Alcance O7 | Decisión |
| A5 | PROPUESTA; salida/bloqueo = P09/O7 abiertos | T L49–53 | P09, O7 | Cierre P09/O7 | Idem | Idem | Idem |
| G1 | PROPUESTA (O10 propuesta); GAP (atribución demostrada; token/PID/edad no bastan) | M L49 | P07-B, P05 | Registro atribución verificable + conservación ante incertidumbre | Ratificar + escenario | Ratificar capa | Ratificación |
| G4 | PROPUESTA; GAP (cuarentena durable = O1+O5+G1) | M L52 | P05 mecanismo | BLOCKED persiste, sin readmisión sin procedimiento | Mecanismo | Ratificar capa | Ratificación |
| G5 | PROPUESTA; GAP enforcement (recuperación autorizada = O6+O9c; política O6 ratificada) | M L53; S L4533 | Propietario | Reclasificación solo por procedimiento registrado | Registro | Ratificar capa | Registro |
| G-4/G-5 | UNKNOWN de identidad (no cerrados por ratificación P08/P09; ¿≡G4/G5? sin fuente) | S L552 | — | UNKNOWN | Identificar o retirar | Identificación propietario | Fuente que los identifique |

### 1.4 Documental / integración / entorno / autoridad

| ID | Estado | Fuente / evidencia | Dependencias | Oráculo de cierre | Pendiente | Autoridad propietario | Reapertura |
|---|---|---|---|---|---|---|---|
| DISC-08A/B | UNKNOWN (NO LOCALIZADOS; no demuestra inexistencia; búsqueda en esta pasada: solo menciones en S y H dentro de NEXO_NCS) | S L549 | T-01 | Fuente exacta localizada o búsqueda exhaustiva registrada | Aportar fuente o registrar búsqueda | Aportar/registrar | Fuente localizada |
| T-01 / B-DOC-1 | PARTIAL (P08/P09 registrables, P01-B=C referenciado; falta DISC-08A/B) | S L550 | DISC-08A/B | Constancia DISC con fuente exacta | Idem DISC | Idem | Idem |
| ROOT_READY / raíz constitucional | STOP / no establecido (PENDING/UNKNOWN desde nov, sin delta dic que lo cierre ni declare si condiciona M0 o solo commissioning) | S L596, L624, L660, L675 | Commissioning | UNKNOWN (sin criterio localizado) | Declarar si condiciona cierre M0 | Declaración alcance | Declaración |
| U2 rama active-closure `ae6f52ad` | UNKNOWN-STOP (34 commits solo-en-rama vs merge-base `d69f1e3b…`; delta = 3 archivos .md, +759/−0 — verificado en esta pasada; 266 commits solo-en-canónica; sin fuente que declare qué rama manda) | `ls-remote` + `rev-list`/`diff` esta pasada; S L4542 registra existencia | Cita de conclusiones B2/B3/O7/O8/E2-E3 de esa rama | Decisión propietario + reconciliación commit a commit si se integra | Decisión rama gobernante | **Solo propietario** (docket #1) | Decisión registrada |
| NON_REPETITION_PROTOCOL / integración PR #111 | OPEN documental (presente y obligatorio en rama activa, blob `0b96b840…`; autodeclarado «propuesta en PR #111, vigente solo tras integrar en rama canónica» L3/L75; ausente en `main`; commits introductorios `54555fc0`/`e357cf68` ancestros del head PR #111 y de la canónica; no es gate técnico, §8) | Protocolo L3, L60–85, §8; S L557–559 | Sentido de «canónica» (rama activa vs base/main) | Decisión integrar/rechazar/mantener + read-back remoto | Decisión + estado PR en GitHub UNKNOWN | Integrar/rechazar; declarar rama canónica a estos efectos | Decisión + read-back |
| PR #110 | UNKNOWN estado GitHub (registro dic OPEN/DRAFT/NOT MERGED, S L624 y passim, base `ncs-clean-architecture` @`4d6432cd…` según S L4542s; head remoto hoy `d8b5ca87…` ancestro de canónica; merge ref remota existe, objeto no local) | `ls-remote` esta pasada; S L4542s | No tocar; snapshot de código de referencia | Consulta GitHub (API/UI) autorizada | Estado actual open/closed/merged y base actual | Destino PR | Consulta remota autorizada |
| PR #111 | UNKNOWN estado GitHub (registro OPEN/DRAFT/NOT MERGED en protocolo L75/L85 y H L26; head remoto hoy `ae6234f7…` ancestro de canónica, no de `main`) | `ls-remote` esta pasada | NON_REPETITION | Idem PR #110 | Idem | Destino PR | Idem |
| Divergencia `main` | OPEN (main @`49495f81…` 2026-11-21; merge-base con canónica `d2d2a3ab…` 2026-10-08; 4.772 commits solo-en-canónica / 750 solo-en-main; diff 877 archivos; mitigación RAW-1 y protocolo ausentes en main; alcance O7 sobre main sin decidir) | `ls-remote` + `rev-list`/`diff` esta pasada; S L152 | O7 alcance | Decisión alcance + integración si entra | Decisión alcance O7/main | Alcance e integración | Decisión |
| Commissioning / efectos protegidos | STOP (límite vigente; `authorization: NOT_EVALUATED`) | S L660, L5388 | ROOT_READY, acta, gates técnicos | Autorización expresa posterior con gates cerrados (sin criterio único localizado) | Declarar si es criterio de cierre M0 o fase posterior | Solo propietario levanta STOP | Decisión expresa |
| Acta final de aceptación M0 | OPEN (no existe acta criterio por criterio localizada) | S L4158, L1265 (citados fragmento C C-15) | Todos los gates | Acta con adjudicación gate por gate y evidencia exacta | Crear al final, no antes | Propietario adjudica | Gates cerrados |
| E2 | PARTIAL/NOT CLOSED con criterio canónico (E2.1/E2.5 ACCEPTED; E2.2–E2.4 PARTIAL) | S L640–660 (criterio L656, protocolo ventana L658) | Ventana R1, P09 parcial (E2.3) | Ventana autorizada limpia contra L656–658; actor no clasificado ⇒ UNKNOWN-STOP (cierre condicional) | Ventana | Autorizar ventana | Ventana ejecutada |
| E3 | PARTIAL/NOT CLOSED con criterio canónico (E3.1–E3.6 snapshots puntuales 2026-11-02) | S L650–660 (criterio L657) | Ventana R1 | Idem E2 contra L657–658 | Ventana | Autorizar ventana | Ventana ejecutada |
| RAW-1 | PARTIAL (guard modo C + CI #4641 acotado a SHA `ac01c1f3…`; anclaje físico LP-T5 BLOCKED, S L125) | S L83–87, L120–131 | O7, anclaje | Anclaje físico aprobado + evidencia | Path/anclaje futuro | Anclaje físico | Decisión anclaje |
| RAW-2 | VERIFICADO solo alcance run #4642 en `14419197` (registro documental S L5315–5325; alias/TOCTOU no demostrados; RAW-2(b) fail-open es taxonomía Snow sin adjudicar, fragmento B B-09) | S L5315–5325 | O7 conjunción | No cierra O7/P09/P05/M0 (S L5321) | Adjudicar RAW-2(b); alias | Adjudicación | Evidencia alias |
| L415 revisión suficiente | OPEN (¿revisión suplementaria ChatGPT R-TEST-09 basta o se requiere Claude?; no confundir con APPROVE E1–E8 ni revisión HIGH) | S L405–417 (L415) | P01-G aceptación | Decisión propietario registrada | Decisión | Solo propietario | Decisión |

### 1.5 Conteo por estado (55 filas, bucket primario; PASS/CLOSED completo = 0)

| Bucket | N | Filas |
|---|---:|---|
| OPEN | 12 | P01-G, P03, P04, P05, P07-B, P07-E, P07-global, P09, NON_REPETITION, main, acta, L415 |
| PROPUESTA no ratificada (contenido GAP/UNKNOWN dentro) | 13 | B1–B6, A2–A5, G1, G4, G5 |
| UNKNOWN / UNKNOWN-BLOCKING | 7 | P07-C, O3, O7, O8, U2, PR #110, PR #111 |
| RATIFICADO/DECIDIDO — implementación/enforcement pendiente | 6 | P01-A, P01-B, P05-C, P07-A, P08, A1 |
| PARTIAL | 6 | P07-D, O9, T-01, E2, E3, RAW-1 |
| GAP / CONTRADICTED-CODE | 5 | O1, O2, O4, O5, O6 |
| UNKNOWN de vigencia/identidad | 3 | P01-C/D/E/F/H, G-4/G-5, DISC-08A/B |
| STOP / no establecido | 2 | ROOT_READY, commissioning |
| Verificado solo en alcance acotado | 1 | RAW-2 (#4642) |
| **PASS/CLOSED completo** | **0** | — |
| **Total** | **55** | M0 INCOMPLETE |

Nota de conteo: los buckets son excluyentes por construcción (estatuto manda sobre contenido en B/A/G; «OPEN/UNKNOWN» cuenta como OPEN). El contenido técnico dentro de PROPUESTA sigue siendo GAP/UNKNOWN/BLOCKING según su fila; el conteo no lo suaviza.

---

## 2. FASE IV — Incertidumbres resolubles sin ejecutar código

Por incertidumbre: **resuelta / parcial / abierta**, evidencia, SHA/blob, pendiente, reapertura. Sin fuente = UNKNOWN; histórico ≠ actual (todo estado «actual» de esta sección viene del `ls-remote` de esta pasada o se marca histórico).

### 2.1 Resueltas en esta pasada (12)

| ID | Incertidumbre | Resolución | Evidencia / SHA | Pendiente | Reapertura |
|---|---|---|---|---|---|
| U-01 | Snapshots STATUS: ¿qué blob manda y difieren canónica/auditoría? | STATUS `b1134e18…` idéntico en `e91212f4` y `32fc79ac`; `14419197`=`fc713a1a…`, `ae6f52ad`=`953780dd…`, `main`=`7b0eacd6…`. Citas de línea solo válidas por blob | `rev-parse` esta pasada | Ninguno | Nuevo commit STATUS |
| U-02 | Delta `14419197→e91212f4`: ¿código o documentos? | STATUS +76 L al final (RAW-2 #4642, diseño P01-G, HIGH); conclusiones de código sobre blobs idénticos siguen vigentes por continuidad de blob | Diff directo esta pasada | Ninguno | — |
| U-03 | Delta `e91212f4→32fc79ac`: ¿la rama auditoría cambia estado M0? | No: 4 commits, 16 archivos de auditoría, +1.571/−0, STATUS intacto. Es archivo de auditoría, no fuente canónica | `diff --stat`/`log` esta pasada | Ninguno | Nuevos commits en la rama |
| U-04 | U2: conteo y naturaleza de los 34 commits active-closure | 34 solo-en-`ae6f52ad` vs merge-base `d69f1e3b…`; delta total = **3 archivos .md, +759/−0** (documental, verificado aquí; la Overnight Audit D-11 lo dejaba sin reverificar). 266 solo-en-canónica | `rev-list`/`diff` esta pasada | Qué rama manda: decisión propietario | Decisión U2 |
| U-05 | Estado remoto actual de ramas clave | Canónica `e91212f4`, auditoría `32fc79ac`, active-closure `ae6f52ad`, `main` `49495f81…`: coinciden con lo registrado. **Excepción:** entrega Closure Intelligence hoy `6ba490e7…` ≠ `c15c6efe…` registrado (ver U-25) | `ls-remote` real esta pasada | Contenido de `6ba490e7…` UNKNOWN (sin fetch) | Fetch autorizado |
| U-06 | NON_REPETITION: ¿presente o propuesta? | Ambas, por sentido de «canónica»: blob `0b96b840…` presente en canónica/snapshot/active-closure/auditoría y obligatorio según S L557–559; autodeclarado propuesta PR #111 no integrada en base (L3/L75); ausente en `main`; introducción `54555fc0`+`e357cf68` ancestros de head PR #111 y de canónica | `rev-parse`/`merge-base` esta pasada | Integración en base/main: decisión | Decisión + read-back |
| U-07 | PR #110/#111: ¿su contenido está en la canónica? | Sí: heads remotos `d8b5ca87…`/`ae6234f7…` son ancestros de `e91212f4`. No están en `main` (#111 verificado). Esto resuelve contenido, **no** estado del PR en GitHub | `ls-remote` + `is-ancestor` esta pasada | Estado PR (U-17) | Consulta GitHub |
| U-08 | Procedencia ratificaciones fuertes vs débiles | Fuertes (documento con blob): P07 V2.2+V2.3 (`3bcdcc4e…`), P07-A/O6/APP-OWNER (`6cc5b214…`), P05-C, D1–D6, C3/G2. Débiles (transcripción/autodeclaración sin artefacto con hash): P08/P09 (S L528), RAW-2 (S L14–25), LP-1…LP-6 (S L129–131), diseño P01-G (S L5327–5344), O1–O9 (M L21) | S/M líneas citadas | Reforzar procedencia si se quiere (U-14) | Acto registrado con fuente |
| U-09 | Estatuto B/G/A: ¿gates canónicos? | No: propuesta (M L43; T L5) usada como gate en S/H. Excepciones ratificadas: G2/C3, política O6/G5, APP-OWNER, R1/A1 | M/T/S líneas citadas | Ratificar/retirar/reclasificar (docket #12) | Decisión propietario |
| U-10 | E2/E3: ¿sin definición? | Refutado: definición y criterio canónicos S L640–660 (criterios L656/L657, protocolo L658). Falta ventana, no criterio. Cierre condicional (actor no clasificado ⇒ STOP) | Lectura directa blob canónico | Ventana R1 | Ventana ejecutada |
| U-11 | CI registrados: alcance exacto #4636/#4641/#4642 | #4636 run `47587724371` SUCCESS @`58c8683d…`; #4641 run `47736651085` SUCCESS @`ac01c1f3…`; #4642 run `48922910614` SUCCESS @`14419197`, job `150466214406`; «14/14» = suite `assistant-cli-decoupling`, no total `npm test` (S L5319). Todo registro documental en S; **no reverificado contra Actions** en esta pasada | S L4942, L4959, L5186, L5315–5325, L5338 | Reverificación Actions (U-18) | Consulta Actions autorizada |
| U-12 | Contradicciones entre los 14 documentos Overnight (10 + fragmentos A–D) y previos | Resueltas como discrepancia: B3 «AUSENTE» falso (GAP/UNKNOWN), «npm test 14/14» falso, RAW-2(a)/(b) taxonomía Snow, dependencias P05/P09 exageradas, matrices §4/02 no exhaustivas (omiten O3/O6, P03/P04, P07-A/B/D/E, DISC, raíz, acta). Los 01–10 locales son stubs (7–25 líneas); los fragmentos A–D son la fuente completa; en remoto `32fc79ac` van ambos | Fragmentos A–D + S/M cotejo | Ninguno documental; no usar §4/02 como inventario cerrado | Nuevo informe que los reintroduzca |

### 2.2 Parcialmente resueltas (4)

| ID | Incertidumbre | Qué está resuelto | Qué sigue abierto | Evidencia | Reapertura |
|---|---|---|---|---|---|
| U-13 | Criterios de cierre P05/O8/O9b/P08 | Existen criterios parciales por capa (O1–O9, E1–E9, M O8/O9, ratificación P08) | Checklist único P05; O8 ¿fingerprint o +durabilidad?; O9b ¿registro durable?; P08 ¿path físico condición? Ninguna fuente fija el conjunto singular | S L4124–4165, L4612–4631; M L32, L40 | Decisión propietario que fije cada criterio |
| U-14 | Ratificación O1–O9 | Formalizadas 2026-11-07 (S L4260) y usadas como criterios | Acto de ratificación del propietario distinto de la formalización: no localizado; M L21 es autodeclaración | M L21 vs S L4260 | Acto registrado o declaración |
| U-15 | Claim de actores / alcance R-OBJ/R-NAME/APP-OWNER sobre el lock | Límite R1 ratificado; APP-OWNER ratificado en su alcance original (S L4532s) | Membresía COVERED exacta; extensión del design package al lock sin ratificación localizada (fragmento A/D-A8) | T L7–53; S L4532s | Decisión propietario (docket #2/#3) |
| U-16 | P07-B/D/E y P01 históricos: vigencia | Registro OPEN/PARTIAL sin cierre localizado | Definición operativa actual y absorción por otros gates: UNKNOWN | S L4243, L4291–4292, L1651–1674 | Declaración documental |

### 2.3 Abiertas — UNKNOWN sin fuente o sin consulta autorizada (12)

| ID | Incertidumbre | Estado | Evidencia disponible | Pendiente / qué la resuelve | Reapertura |
|---|---|---|---|---|---|
| U-17 | Estado GitHub actual PR #110/#111 (open/closed/merged, base actual, draft) | UNKNOWN (histórico dic: OPEN/DRAFT/NOT MERGED; heads ancestros de canónica, U-07; merge refs remotas existen sin objeto local) | `ls-remote` esta pasada; S L624; protocolo L75 | Consulta API/UI GitHub autorizada; `ls-remote` no lo resuelve | Consulta autorizada |
| U-18 | CI contra Actions (runs #4636/#4641/#4642 y cualquier run posterior) | UNKNOWN actual; registro documental en S (U-11) | S líneas citadas | Consulta Actions autorizada por run/SHA exacto | Consulta autorizada |
| U-19 | G-4/G-5 identidad | UNKNOWN (S L552; sin fuente que los identifique con G4/G5 de M) | S L552; M L52–53 | Identificación propietario o fuente | Fuente localizada |
| U-20 | DISC-08A/B contenido/fuente | UNKNOWN (NO LOCALIZADOS; búsqueda NEXO_NCS en esta pasada solo halla menciones S/H) | S L549 | Fuente exacta o búsqueda exhaustiva registrada | Fuente localizada |
| U-21 | ROOT_READY/commissioning/acta: ¿condicionan cierre M0? | UNKNOWN de alcance | S L596, L624, L660, L675, L4158 | Declaración propietario | Declaración |
| U-22 | RAW-2(b) fail-open y alias físico/TOCTOU | UNKNOWN sin adjudicar (taxonomía Snow, no canónica) | Fragmento B B-09; S L5321 | Adjudicación + evidencia alias si se exige | Adjudicación |
| U-23 | Archive P01-G `bfb08abd…` + manifiesto (validación aislada, 10 condiciones) | UNKNOWN recepción (fuera del repo; consta en memoria/handoff Snow, no en S) | Memoria tema Nexo NCS | Recepción + verificación integridad antes de ejecutar; sin `npm test` hasta aprobación | Recepción del archivo |
| U-24 | `package-lock.json` sin rastrear en Codespace de Kevin | UNKNOWN origen; no tocar | Memoria/handoff | Decisión propietario (docket #13) | Decisión |
| U-25 | Contenido de `6ba490e7…` (entrega Closure Intelligence movida) y de `6dd7638e…` (candidata corrección regex P01-G) | UNKNOWN (objetos no locales; sin fetch en esta misión). Riesgo de repetición: autorizar corrección P01-G sin leer la candidata puede duplicar trabajo ya hecho | `ls-remote` esta pasada | Fetch solo-lectura autorizado + read-back de blobs/rutas | Fetch autorizado |
| U-26 | Fragmentos GM02 01–04 en GitHub | UNKNOWN read-back (informe principal preservado según memoria commit `5c374172…` blob `107cb14a…`; fragmentos sin verificar en esta pasada) | Memoria; no reverificado aquí | Read-back remoto autorizado | Consulta autorizada |
| U-27 | Manifestación en R1 de retry race / syscalls / power-loss | UNKNOWN (defecto estático demostrado; destrucción del sucesor condicionada; sin ejecución) | Blob `129ece5a…`; fragmentos A/GM02 | Sonda target autorizada (Clase 4) | Autorización sonda |
| U-28 | Claim P09 sobre externos/loaders computados y alcance O7 sobre `main`/Actions | UNKNOWN por diseño del alcance ratificado + decisión pendiente | S L539–545, L152 | Decisión claim/alcance | Decisión propietario |

**Resumen FASE IV:** 28 incertidumbres — **12 resueltas, 4 parciales, 12 abiertas (UNKNOWN)**. Ninguna abierta se resuelve por inferencia; cada una nombra la consulta/decisión que la cierra.

---

## 3. FASE V — Plan mínimo por clases, en orden de dependencia real

Clases: **1** documental (sin código, sin decisión de fondo) · **2** decisión propietario · **3** implementación autorizada · **4** validación en entorno (CI exact-SHA, sonda, ventana R1). Cada paso: bloqueadores, paralelismo, no-repetir, evidencia de aceptación, condición de finalización. Ningún paso autoriza por sí mismo el siguiente; cada Clase 3/4 exige autorización expresa separada.

### 3.1 Secuencia

| # | Paso (clase) | Bloqueadores | Paralelo con | No repetir | Evidencia de aceptación | Finaliza cuando |
|---|---|---|---|---|---|---|
| 1 | **Read-back solo-lectura de refs movidos/nuevos** `6dd7638e…` (candidata P01-G) y `6ba490e7…` (entrega) — fetch autorizado, sin ejecutar (1) | Autorización de fetch | 2 | No re-derivar HIGH ni inventario; no asumir contenido por nombre de rama | Blobs/rutas leídos y cotejados contra guard `aca865e7…` y paquete registrado | Se sabe si la corrección P01-G ya existe y qué contiene la entrega actual |
| 2 | **Decisiones propietario sin código** docket §3.2 ítems 1–3 (U2, claim actores, alcance R-OBJ/APP-OWNER) (2) | Ninguno técnico | 1, 3 | No re-solicitar decisiones fuertes ya ratificadas (U-08) | Respuestas registradas con fuente identificable | Oráculo B2/B3 tiene claim y alcance fijados; se sabe qué rama manda |
| 3 | **Fijar criterios singulares** checklist P05, O8 vs B5, O9b, paquete P08, estatuto capas B/G/A + G-4/G-5, vigencia P07-B/D/E e históricos, alcance ROOT/commissioning/acta, L415, PR #111/NON_REPETITION, claim P09/O7-main, RAW-2(b) (2, con preparación 1) | 2 solo para lo que depende de claim/U2 | 1, 4 | No tratar propuestas como ratificadas mientras tanto | Cada criterio versionado y registrado; capas ratificadas/retiradas/reclasificadas | Ningún gate queda sin definición única de cierre |
| 4 | **Corrección guard P01-G ampliada** (HIGH + loaders B-03 o adjudicación de alcance) + regresiones + revisión Claude del blob exacto + CI exact-SHA (3→4) | 1 (no duplicar candidata), autorización expresa, alcance sintaxis (3) | 2, 3, 5 | No repetir CI #4636/#4642 ni revisión E1–E8 en su alcance; no cerrar P09 por el guard | Blob nuevo + regresiones que fallan en `aca865e7…` y pasan en el nuevo + APPROVE Claude acotado + run exact-SHA registrado | P01-G adjudicable; claim incondicional en raíces declaradas sostenido o acotado |
| 5 | **Oráculo B2/B3 + sonda target autorizada** antes de elegir mecanismo (1 diseño, 4 sonda) | 2 (claim/alcance), autorización sonda | 4 | No repetir barrido `d8b5ca8`, matriz O1–O9 ni fingerprint histórico | Oráculo con centinelas/seam real; resultado sonda registrado ligado a SHA/target | Se sabe qué mecanismo puede satisfacer B2/B3 o que ninguno documentado basta |
| 6 | **Mecanismo B2/B3 autorizado** e implementación + revisión independiente + CI exact-SHA (3→4) | 5, decisión mecanismo propietario | — (cuello de botella) | No seleccionar primitiva por inferencia; no cleanup destructivo sin identidad demostrada | O1/O2/O4/O5/O6 evidenciados por oráculo; P07-C adjudicable | P07-C/B2/B3 cerrados o UNKNOWN-STOP fundamentado |
| 7 | **Enforcement P05 → pre-read P03/P04/P09 con resolver P08** (3→4) | 3 (checklist/paquete), 6 parcial (admisión durable), autorización | Resolver P08 puede avanzar en paralelo tras 3 | No reabrir mapping P08 ni alcance P09 ratificados | Checklist P05 por criterio; pre-read enforced en rutas citadas; resolver común + init/append separados; CI exact-SHA | P05, P03/P04, P08, P09 adjudicables |
| 8 | **Conjunción O7** (RAW-1 anclaje, alias, alcance main adjudicado) (3/4 según condición) | 3 (alcance), 6, 7 | — | No repetir CI #4641/#4642 en su alcance | Cada condición de la conjunción con evidencia propia | O7 cerrado o claim acotado adjudicado |
| 9 | **Ventana R1** E2/E3 + fingerprint O8/B1 (+B5 si el criterio lo exige) (4) | 3 (criterio O8), autorización ventana expresa | Puede prepararse (1) en paralelo desde 3; ejecutarse cuando el claim target esté fijado | No repetir censo genérico ni bootstrap; no tocar objeto protegido | Registro invocation-bound contra S L656–658 + fingerprint completo ligado a SHA/ventana | E2/E3/O8 adjudicables; actor no clasificado ⇒ STOP registrado, no cierre |
| 10 | **Adjudicación gate por gate + acta final** (1/2) | 4, 6, 7, 8, 9; U2/PR/main decididos (2/3) | — | No declarar PASS por suma de alcances parciales | Acta criterio por criterio con evidencia exacta por gate; UNKNOWNs restantes explícitos | M0 cerrado solo si cada gate adjudicado PASS; en caso contrario INCOMPLETE fundamentado |

**Dependencia dura que manda:** 2→5→6→7→8 y 3→9; la corrección P01-G (4) y las decisiones sin código (2/3) son paralelizables y no acortan el camino si P07-C sigue sin mecanismo. Nada de Clase 3/4 se adelanta por silencio: autorización expresa por paso.

### 3.2 Decisiones del propietario (docket, 13; ninguna decidida aquí, D-01–D-12 intactas)

1. ¿Qué rama manda: canónica `e91212f4` o active-closure `ae6f52ad` (U2)? ¿Se integra, se archiva o se descarta la divergente?
2. Claim de actores: ¿membresía COVERED exacta dentro del límite R1 ratificado?
3. Alcance R-OBJ/R-NAME/APP-OWNER sobre el lock: ¿se ratifica la extensión del design package o se limita al alcance original?
4. Checklist único P05: ¿qué capas (O1–O9 / E1–E9 / B1–B6) lo componen y qué exige «durable»?
5. Paquete P08: excepciones de «operación normal», path físico ¿condición de cierre?, resolver común, secuencia.
6. RAW-2(b) fail-open: ¿adjudicación y alcance?
7. Alcance O7/`main`/Actions y claim P09: ¿claim acotado o cobertura completa?
8. Autorizar corrección guard P01-G ampliada (tras read-back de la candidata `6dd7638e…`) + revisión Claude + CI exact-SHA; alcance de sintaxis/loaders.
9. Ventana R1 E2/E3/O8: ¿cuándo, con qué registro y con qué criterio O8 (fingerprint solo o +durabilidad)?
10. PR #111/NON_REPETITION (integrar/rechazar/mantener; qué rama es «la canónica»), destino PR #110, y L415 revisión suficiente.
11. Archive P01-G `bfb08abd…`: recepción y siguiente paso de la validación aislada (sin `npm test` hasta aprobación).
12. Capas B/G/A propuestas como gates: ¿ratificar, retirar o reclasificar? Identidad G-4/G-5; vigencia P07-B/D/E e IDs históricos; ¿ROOT_READY/commissioning/acta condicionan el cierre M0?
13. `package-lock.json` sin rastrear en Codespace: ¿qué se hace con él? (No tocar mientras tanto.)

### 3.3 Una sola próxima acción recomendada

**Que Kevin autorice el fetch solo-lectura y read-back de `6dd7638ed410c06435bc3721f5d51cafa24edb4d` (candidata de corrección regex P01-G) y `6ba490e726b971e3ed157c12eae87ef3701426de` (entrega Closure Intelligence movida), sin ejecutar código ni tests.** Es la única acción que evita que el paso 4 del plan duplique una corrección que quizá ya existe (protocolo de no repetición), resuelve U-25/U-05 por completo y no prejuzga ninguna decisión del docket; todo lo demás (docket ítems 1–3 incluido) puede esperar a ese read-back sin perder nada, porque ninguna decisión sin código depende de su resultado salvo la autorización de la corrección P01-G.

---

## 4. Límites de este fragmento

- Borrador para consolidación: los hallazgos de fragmentos hermanos (B2/B3 técnico, P01-G loaders, procedencia) pueden mover filas concretas; este inventario no los sustituye.
- Sin ejecución: ningún estado dinámico (CI actual, R1, syscalls, power-loss) se afirma; lo dinámico citado es registro documental en S.
- Sin fetch: contenido de `6ba490e7…`, `6dd7638e…` y merge refs PR = UNKNOWN.
- Ningún PASS/CLOSED nuevo; M0 INCOMPLETE; `authorization: NOT_EVALUATED`; UNKNOWN-STOP preservado.

# D — Procedencia, integridad y discrepancias entre informes Snow (auditoría adversarial, 2026-12-18)

**Alcance:** solo lectura. No se ejecutó código/tests del proyecto, no se modificó el repo. Hashes locales verificados con `sha256sum` y cálculo de blob SHA-1 (`blob <len>\0`+bytes, equivalente a `git hash-object` sin escribir objetos) sobre archivos locales de informes y del worktree. Plumbing git de solo lectura funcionó al inicio (refs, ancestría, `ls-tree`, `show --stat`) y después una comprobación automática de riesgo de ejecución del sistema prohibió seguir corriendo git sobre el contenido del clon; desde ese punto se leyó texto plano local y todo lo que exigía más plumbing quedó **UNKNOWN** en esta auditoría, no inferido. M0 sigue **INCOMPLETE**; `authorization: NOT_EVALUATED`; UNKNOWN-STOP preservado; ningún PASS nuevo.

**Regla de lectura:** repetición entre informes Snow ≠ corroboración independiente. Memoria, reconciliación, misión nocturna, checkpoint y GM02 forman una cadena de un mismo autor; solo cuentan como corroboración los anclajes comprobados aquí contra objetos (ancestría, trees/blobs, hashes locales) o declarados por Kevin en el encargo.

---

## Ciclo 0 — Evidencia congelada

### Refs y commits (plumbing inicial, antes del bloqueo)

| Ref / ancla | SHA | Fecha / asunto | Relación comprobada |
|---|---|---|---|
| Worktree HEAD (rama `ncs-m0-p01g-template-interpolation-fix-2026-12-05`, limpio, *behind 10*) | `14419197c3529cef744705eac3c3dc2615bb3578` | 2026-12-07 07:07 -0600, handoff RAW-2 blocker | ancestro de `e91212f` y de FETCH_HEAD |
| Canónico fuente (`origin/ncs-m0-p01g-…-2026-12-05`) | `e91212f4705ceac9842ed0580af80da4542146c6` | 2026-12-14 21:21 -0600, ratifica directiva offline/ciberseguridad (+43, 1 archivo) | descendiente de `14419197` (10 commits `docs(ncs):` según log) |
| FETCH_HEAD = `origin/ncs-m0-overnight-closure-audit-2026-12-18` | `9e18ec358baa08dfaeb809ebe8061ac871496c3e` | 2026-12-18 00:17 -0600, preserva adjudicación GM02 | `e91212f` + 2 commits docs (`4160ef49` README misión, `9e18ec35` adjudicación); **rama de auditoría, no fuente canónica** |
| Entrega `c15c6efe` (rama `ncs-m0-closure-intelligence-mission-2026-12-17`) | `c15c6efe91986e4629f3d5bf8fc87965ebc01ba4`, parent `bb60c1b6c5868123f4d8b371bbf238f9fb07304c` | 2026-12-17 21:08 -0600, «Add files via upload», 9 archivos / 264 inserciones | **no** ancestro ni descendiente de FETCH_HEAD; merge-base `d2d2a3ab551f`, 829/4774 |
| GM02 informe remoto | `5c3741725c0578c06b8b5ca31921416099d21f6e`, parent `361a2c6b8131f44668a387bc9a6ea33a29d54194` | 2026-12-17 23:08 -0600, 1 archivo / 69 líneas | tip de la rama de entrega; ancestro: `c15c6efe` ≤ `9bd421f4` ≤ `361a2c6b` ≤ `5c374172`; divergente de la fuente |
| Checkpoint adjudicación | `361a2c6b`, blob `14889b6ee3f4d66d0f9b4d7b49e7abece890c3` | +188 líneas | en tree de `5c374172` |
| Misión nocturna subida | `9bd421f4`, blob `b88d6f69af2b713102893e3dac77af54ce77ba88` | +67 líneas | en tree de `5c374172` |
| Active-closure U2 | `ae6f52ad1bd4ff5b275b9fb379177d9049810ab3` | 2026-12-05 15:19 -0600 | divergente: 34 solo-en-ella / 256 solo-en-`14419197` / 268 solo-en-FETCH_HEAD; merge-base `d69f1e3b9f97` |
| `origin/main` | `49495f8105e80ad5a98c63fe5cc0ed64ecfd7cb6` | 2026-11-21 | no es fuente M0 vigente |

Cadena de la rama de entrega comprobada por `show --stat`: `e83a4de5` (crea carpeta + README, 7 líneas) → `bb60c1b6` (9 Closure Intelligence renombrados, 1577 inserciones) → `c15c6efe` (9 de reconciliación, 264) → `9bd421f4` (misión nocturna, 67) → `361a2c6b` (checkpoint, 188) → `5c374172` (informe GM02, 69). Carpeta Closure en `c15c6efe`: 19 archivos; en `5c374172`: 21 (+ nocturna + checkpoint), coherente con GM02 §2.

### Fuentes obligatorias: blob según snapshot (no intercambiables)

Worktree = snapshot `14419197`. Los 4 archivos del delta `14419197..e91212f` según reconciliación doc 08 (+209/−0: STATUS +76, BUILD handoff +56, handoff corregido +34, directiva +43) **no** son los del worktree; citar líneas de un snapshot sobre el otro es error de procedencia (ver D-09).

| Fuente | Blob en worktree `14419197` (calculado aquí) | Blob en `e91212f` (según informes previos; no reverificado tras bloqueo) |
|---|---|---|
| `NEXO_NCS/STATUS.md` (5312 líneas, 710560 B) | `fc713a1add9c9a98861029485274fdff55a324d0` | `b1134e18…` (reconciliación 08 / nocturna §3) |
| `NEXO_NCS/BUILD/NCS_M0_CONTINUITY_HANDOFF_2026-12-04.md` | `6c8bf69effe5cd41328963a03ed014f84633af61` | cambiado (+56), blob UNKNOWN aquí |
| `NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-11-07_M0_CONTINUITY_CORRECTED.md` | `e9694e101855d9d69b667410afa3b2a37a5d05c8` (closure 01) | cambiado (+34), blob UNKNOWN aquí |
| `NEXO_NCS/MASTER/NEXO_STRATEGIC_VISION_AND_AUTONOMY_DIRECTIVE.md` | `86957c4692c081b2cd002c7e3792424cf21c6882` (132 líneas, **sin** ratificación 2026-12-14) | cambiado (+43), blob UNKNOWN aquí |
| `NEXO_NCS/README.md` | `f44cdfa7b7cd35664e5226cbd438237f9b7d1d39` | sin cambio declarado |
| `NEXO_NCS/MASTER/README.md` | `a369465f43e7a6f12cefe277b17b3b995d0d6f4f` | sin cambio declarado |
| `NEXO_NCS/BUILD/README.md` | `6805dc3ddf18181cf63593bd5d7a2e3cc245b786` | sin cambio declarado |
| `README.md` raíz | `76b51482daa0bbbccab2df82e6f074649fe3959e` (10 B) | sin cambio declarado |
| `NEXO_NCS/OPERATIONS/NON_REPETITION_PROTOCOL.md` | `0b96b8402b9db092b31841d6000723dac047e450` (98 líneas) | sin cambio declarado; presente ≠ integrada (D-12) |
| README carpeta Closure (rama entrega) | — sin fuente local — | blob `e8b26db2d266341858465da890f95d0ef7d69cea` en trees `c15c6efe`/`5c374172`; creado en `e83a4de5` (7 líneas); **contenido UNKNOWN** en esta auditoría |
| README misión overnight (FETCH_HEAD) | — no está en worktree — | blob `d29f1c61198fcd08837e7b33f8c731c64c242e60`; contenido UNKNOWN aquí |
| Adjudicación GM02 (FETCH_HEAD) | — no está en worktree — | blob `d8d94eafcefa56598b391b9445a14a9a04343fa2`; contenido UNKNOWN aquí |

### Integridad local ↔ remoto comprobada aquí (blob calculado = blob en tree)

- **Closure Intelligence 9/9:** locales `00–08` calculan `ca5e735b, bad96c9f, b04b4988, 4b4331c7, 8c0203af, 4705b443, ca9bb635, 2bbc9e82, 3e14386d`, idénticos a los preexistentes de `bb60c1b6` presentes en `c15c6efe`/`5c374172` (renombrados al español). SHA-256 locales coinciden con el índice de closure 00 (p. ej. 00: `0895d94f…`, 03: `2fda9014…`).
- **Reconciliación 9/9:** locales `00–08` calculan `d1820edc, b3ce43ef, 45b827e1, 4fabb917, d3948437, 65258953, 9892b6a1, 035eba85, 951fd2fb`, idénticos a los 9 añadidos por `c15c6efe`. El doc 09 consolidado local (blob calculado `17520f6e8cee`, 2715 B) **no** está en el tree de `c15c6efe` ni de `5c374172`.
- **Misión nocturna:** informe local blob `b88d6f69af2b` = blob en `5c374172` (subido en `9bd421f4`). Sus 5 fragmentos locales (blobs calculados `3ccb028c, 6878a010, b8b6d4ba, 2fad0af1, eda5f72a`) no aparecen en el tree inspeccionado.
- **GM02:** informe local blob `107cb14a72c5` (13435 B, SHA-256 `0865aec4…`) = blob remoto en `5c374172` en `NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/SNOW/Informe GRAND MISSION 02 B2_B3.md`. Fragmentos locales 01–04: SHA-256 `1e241a68…/b5c5d32b…/0200f162…/2eec9cf7…` (coinciden con el encargo), blobs calculados `bf21ee94bb69 / 287ce8034d72 / 5ba7c52fa83b / f9ee8e703a5a`; **sin read-back remoto** en la evidencia congelada: no aparecen en el `ls-tree` de `5c374172` bajo `SNOW/` inspeccionado antes del bloqueo, y el encargo declara la subida de fragmentos no verificada. Estado: UNKNOWN, no «ausentes en todo el repo».
- **Fragmentos Closure Intelligence** (7, blobs calculados `d0b20a86, 40431985, ec9f1bbf, bb98d1d6, bd8dc375, a9aaab3f, dd017b28`) tampoco aparecen en el tree de la carpeta de entrega: el detalle de área nunca se subió, solo los 9 consolidados.

---

## Hallazgos

### D-01 — «Entrega closure c15c6efe» nombra mal el contenido: c15 añadió reconciliación, no Closure Intelligence
- **Afirmación previa:** el encargo y la memoria hablan de «entrega closure c15c6efe»; reconciliación 09 titula «ancla de entrega c15c6efe» sobre la carpeta Closure.
- **Evidencia:** `show --stat c15c6efe` = 9 archivos de reconciliación (264 líneas); los 9 Closure Intelligence entraron en su parent `bb60c1b6` (1577 líneas). Blob a blob comprobado arriba.
- **Veredicto:** **FALSA** como descripción de c15; **RESUELTA** la procedencia real (bb60 = Closure, c15 = reconciliación).
- **Impacto:** citar c15 como prueba de subida de Closure Intelligence es un error de un commit; la prueba correcta es bb60⊂c15. Quien lea solo el diff de c15 no ve los nueve documentos grandes.
- **Reapertura:** ninguna; es historia de commits.

### D-02 — GM02 «subida pendiente / sin verificación remota» está refutado para el informe, no para los fragmentos
- **Afirmación previa:** GM02 §17 «Subida… pendiente de Kevin… No se declara verificación remota»; memoria: «subida a GitHub PENDIENTE de Kevin, sin verificar remotamente».
- **Evidencia:** `5c374172` (2026-12-17 23:08 -0600) añade el informe con blob `107cb14a…` = blob calculado del local (13435 B). Pero en ruta distinta a la prevista («carpeta nueva»): quedó suelto en `SNOW/`, y los fragmentos 01–04 (155391 B en total) no tienen read-back remoto.
- **Veredicto:** **FALSA** (pendiente) para el informe principal; **NO RESUELTA** para fragmentos.
- **Impacto:** el informe remoto cita «detalle línea a línea en fragments/01–04 que acompañan este informe» (§encabezado, §5–§10) que un lector remoto no puede abrir: las afirmaciones finas de GM02 son, remotamente, referencias colgantes. Localmente los fragmentos existen con los SHA-256 del encargo.
- **Reapertura:** read-back remoto de los 4 blobs calculados (`bf21ee94/287ce803/5ba7c52f/f9ee8e70`) en la ruta que Kevin decida; hasta entonces UNKNOWN.

### D-03 — Misión nocturna «archivo independiente sin subir» también quedó refutada; sus fragmentos no
- **Afirmación previa:** nocturna encabezado «se entrega como archivo independiente»; memoria «archivo independiente sin subir».
- **Evidencia:** `9bd421f4` subió el informe (blob `b88d6f69…` = local) dentro de la carpeta Closure; checkpoint `361a2c6b` (blob `14889b6e…`) lo preserva. Fragmentos A–EF locales sin presencia en el tree inspeccionado.
- **Veredicto:** **FALSA** (sin subir) para el informe; **NO RESUELTA** para fragmentos.
- **Impacto:** igual que D-02: el detalle por área citado (§5–§10) no es recuperable desde el remoto con la evidencia congelada.

### D-04 — Memoria de Snow desactualizada en cadena (repetición que envejece)
- **Afirmación previa:** `~/memory/topics/nexo-ncs.md`: «HEAD remoto verificado 14419197», GM02 subida pendiente, nocturna sin subir, entrega @bb60/c15 como último estado.
- **Evidencia:** fuente canónica avanzó a `e91212f` (2026-12-14, antes incluso de Closure Intelligence); rama de entrega avanzó a `5c374172`; existe rama overnight @`9e18ec35`. La memoria no registra `9bd421f4/361a2c6b/5c374172/9e18ec35`.
- **Veredicto:** **PARCIALMENTE RESUELTA** (cada bullet fue cierto en su fecha; como estado vigente es **FALSA** en esos puntos).
- **Impacto:** cualquier misión que parta de memoria sin congelar refs hereda snapshot equivocado. Es el mismo fallo que closure 01 diagnosticó en NCS-SNOW-001 («citar entradas históricas sin su corrección produce estado falso»), ahora aplicado a la propia memoria post-closure.
- **Reapertura:** actualizar memoria solo tras esta auditoría y con anclas; no repetir bullets sin fecha de foto.

### D-05 — «Integridad documental cerrada salvo README» (nocturna §1/§10/§17) excede su alcance
- **Afirmación previa:** «integridad de los 9 documentos… byte-idénticos 9/9 (solo README UNKNOWN)»; «integridad documental (ya cerrada salvo README)».
- **Evidencia a favor:** 9/9 Closure y 9/9 reconciliación comprobados aquí blob a blob; sin sobrescritura (sufijos «(1)»).
- **Refutación parcial:** (a) README `e8b26db2` sigue sin fuente local ni contenido leído; (b) doc 09 consolidado, fragmentos Closure (7), nocturna (5) y GM02 (4) no están en el remoto inspeccionado; (c) homónimos con blobs distintos conviven: dos «Índice y handoff» (`ca5e735b` vs `d1820edc`), dos «Autoauditoría» (`3e14386d` vs `9892b6a1`), y «Decisiones del propietario (1)» ya nació con sufijo en bb60 sin existir el sin-sufijo — la convención «(1) = nuevo» es falsa en ese caso; (d) la carpeta vive en rama divergente (merge-base `d2d2a3ab`), no en la fuente canónica.
- **Veredicto:** **PARCIALMENTE RESUELTA**: identidad byte a byte de los 18 subidos, sí; «cerrada» como expediente recuperable y sin ambigüedad, no.
- **Reapertura:** contenido README, destino de fragmentos y doc 09, y decisión sobre rama de entrega vs canónica.

### D-06 — README carpeta `e8b26db2`: origen conocido, contenido UNKNOWN; «UNKNOWN» previo era impreciso
- **Afirmación previa:** nocturna §10 «README e8b26db2 sin fuente local: UNKNOWN»; reconciliación 09 lo lista como preexistente sin verificar contenido.
- **Evidencia:** blob presente en trees `c15c6efe`/`5c374172`; commit creador `e83a4de5` «Create dedicated folder…» (+7 líneas) es ancestro de bb60. Contenido no leído en esta auditoría por el bloqueo de git; no hay copia local con ese blob entre los informes locales hasheados.
- **Veredicto:** **PARCIALMENTE RESUELTA** (procedencia del objeto resuelta; equivalencia/contenido **NO RESUELTA**).
- **Impacto:** no puede afirmarse que el README describa bien la carpeta ni que sea inocuo; tampoco que su origen sea desconocido.
- **Reapertura:** lectura autorizada del blob `e8b26db2` (7 líneas) y cotejo con lo que la carpeta contiene hoy (21 archivos, no 10).

### D-07 — RAW-2 «CI-VERIFIED» y «npm test 14/14»: etiqueta que excede la evidencia documental
- **Afirmación previa:** reconciliación 08: «RAW-2 IMPLEMENTED / CI-VERIFIED… npm test 14/14 + 3/3, guard P01-G PASS en ese alcance»; nocturna §4/§9 repite «CI-VERIFIED alcance #4642» pero corrige: «14/14 es suite assistant-cli-decoupling, no total npm test».
- **Refutación:** (a) «npm test 14/14» de doc 08 es **FALSA** según la corrección posterior de la propia Snow; (b) la evidencia es registro en STATUS `b1134e18` L5315–5324, no reverificación contra Actions (403 histórico, sin API en estas misiones): «CI-VERIFIED» sin el calificativo «registro documental» en la misma frase promete una verificación que Snow no hizo; (c) el run #4642 es sobre head_sha `14419197`, no sobre `e91212f` — transferirlo al canónico actual exige el argumento de blobs idénticos (delta documental), que es de Snow y aquí solo se corroboró en asuntos de commit, no en diff completo tras el bloqueo; (d) «guard PASS» en #4642 convive con el falso negativo HIGH del mismo guard `aca865e7`: PASS de suite ≠ no-bypass, como doc 08 sí advierte pero la etiqueta suelta no.
- **Veredicto:** **PARCIALMENTE RESUELTA** (alcance acotado correcto en nocturna §9; etiqueta y conteo de doc 08, refutados).
- **Reapertura:** consulta autorizada a Actions por run `48922910614`/head_sha, o rebajar la etiqueta a «CI registrada documentalmente» en todo uso futuro.

### D-08 — PASS históricos reutilizados entre SHA/alcances (P01-G E1–E8, CI #4636/#4641)
- **Afirmación previa:** closure 01 §5: APPROVE E1–E8 de Claude sobre `40abc93`, CI #4636 sobre `58c8683`, CI #4641 sobre `ac01c1f`, reutilizables porque el guard/código tiene blob idéntico hasta HEAD.
- **Refutación parcial:** blob idéntico del guard (`aca865e7`) sostiene reutilizar el análisis **de ese archivo**, no el PASS del árbol: E1–E8 cubren interpolación de templates, y el falso negativo regex/división (2026-12-12) demuestra que ese alcance no cubría soundness del tokenizer completo. Además el SHA autorizado P01-G `bfb08abd` espera guard `9deb79f4` ≠ `aca865e7`: ninguna evidencia E1–E8/CI sobre `aca865e7` es transferible a ese árbol, como closure 01 §4 sí dice pero la memoria resume como «APPROVE E1–E8 vigentes en su alcance» sin el guard esperado al lado.
- **Veredicto:** **PARCIALMENTE RESUELTA**; cualquier lectura «P01-G aprobado» sin alcance+guard es **FALSA**.
- **Reapertura:** corrección del guard + regresiones R1–R8/N1–N12 + CI exact-SHA + revisión Claude (nocturna §6), y recepción íntegra del archive `bfb08abd` si ese sigue siendo el objetivo.

### D-09 — Citas de línea mezclando snapshots `14419197` (fc713a1a) y `e91212f` (b1134e18)
- **Afirmación previa:** closure 01/02 citan STATUS L640–660 (E2/E3), L415, L526–552 sobre `fc713a1a`; nocturna cita a la vez STATUS L5315–5324 y L535–536 de `b1134e18` y «criterio STATUS L640–660» sin re-anclar; GM02 hereda líneas de código (blobs idénticos, válido) y de specs vía checkpoint.
- **Evidencia:** delta +76 líneas en STATUS entre snapshots; nocturna §8 ya detectó «desfase una línea matriz 02 L657–658 vs clon L656–657», prueba de que las líneas se mueven. En esta auditoría el worktree STATUS tiene 5312 líneas: L5315–5324 **no existe** en el snapshot local.
- **Veredicto:** **NO RESUELTA** para citas STATUS/handoff/directiva sin blob acompañante; **RESUELTA** para código con blob idéntico declarado.
- **Impacto:** un lector con el clon en `14419197` no puede verificar las citas de `e91212f`, y viceversa. Toda cita futura debe llevar `archivo@blob:líneas`.
- **Reapertura:** tabla de re-anclaje STATUS `fc713a1a→b1134e18` para L415/L526–660/gates, con plumbing autorizado.

### D-10 — Trabajo declarado pendiente ya hecho, y viceversa
- **Pendiente ya hecho:** reconciliación 05 pide diff `14419197..e91212f`, STATUS en e912 y «validación dinámica RAW-2(a) / autorizar dispatch» — doc 08 (mismo paquete subido en c15) declara todo eso hecho/registrado; closure 00/07 listan «dispatch RAW-2a» y «RAW-2 sin validación» como decisión pendiente. El paquete remoto contiene a la vez la petición y su resolución, con solo la nota «doc 08 prevalece» dentro de doc 08; el doc 09 que lo consolidaba no se subió (D-05).
- **Hecho declarado que no consta:** GM02 §2 «inventario carpeta: 21 archivos» era cierto en `361a2c6b`, pero GM02 se subió fuera de esa carpeta; «fragmentos que acompañan» no acompañan en remoto (D-02). Nocturna «integridad cerrada» (D-05).
- **Veredicto:** **PARCIALMENTE RESUELTA** documentalmente; **NO RESUELTA** para un lector que entre por doc 00/05 o por el informe GM02 remoto.
- **Reapertura:** índice remoto único que marque superseded por documento, o decisión de Kevin de no tocar el archivo histórico y citar siempre doc 08/09+checkpoint.

### D-11 — U2 active-closure: conteo corroborado, «34 documentales» y «qué rama manda» no
- **Afirmación previa:** closure 01 §2/§6-U2 y memoria: 34 commits documentales B2/B3/O7/O8/E2-E3 no en HEAD, UNKNOWN-STOP.
- **Evidencia aquí:** ancestría confirma 34 solo-en-`ae6f52ad` frente a `14419197` y frente a FETCH_HEAD (merge-base `d69f1e3b9f97`). No se reverificó que los 34 sean solo documentales ni su contenido (bloqueo de git); esa parte sigue siendo afirmación de Snow repetida por nocturna/GM02 sin corroboración nueva.
- **Veredicto:** **PARCIALMENTE RESUELTA** (divergencia y conteo); **NO RESUELTA** (naturaleza/contenido y decisión de rama gobernante).
- **Impacto:** conclusiones B2/B3/E2-E3 de esa rama no pueden citarse como estado canónico ni descartarse; GM02/nocturna las ignoran por diseño, lo que debe leerse como alcance, no como refutación.
- **Reapertura:** decisión del propietario + reconciliación commit a commit autorizada.

### D-12 — NON_REPETITION: presente en la línea, no integrada; usarla como autoridad canónica sería falso
- **Afirmación previa:** closure 01 §2 resuelve la aparente contradicción memoria vs HEAD; informes posteriores aplican «no repetir» como disciplina.
- **Evidencia aquí:** blob `0b96b840…` presente en worktree `14419197`; ausente en main según closure 01 (no reverificado tras bloqueo). Su propio texto (citado en closure 01 L3/L72) declara no integración canónica y PR#111 OPEN-DRAFT-NOT-MERGED, estado remoto UNKNOWN.
- **Veredicto:** **RESUELTA** como no-contradicción; **NO RESUELTA** la integración (decisión + estado PR#111).
- **Impacto:** el ledger de abajo es disciplina operativa de Snow, no norma ratificada del repo canónico; no puede bloquear trabajo que Kevin autorice expresamente.

### D-13 — Cadena de corroboración circular Snow→Snow
- **Patrón:** closure 01–08 → reconciliación 08/09 la declara «VIGENTE» → nocturna parte de «fuentes ya demostradas (9+9 documentos, reconciliación 08 prevalente)» → checkpoint `361a2c6b` preserva nocturna → GM02 parte de checkpoint+nocturna y su §17 pide no repetir → memoria resume todo. En cada paso la confianza sube («demostrado», «cerrada», «prevalente») sin fuente independiente nueva, salvo: anclas de Kevin, blobs/trees comprobados aquí, y literatura primaria externa (mecanismos, no estado M0).
- **Veredicto:** **NO RESUELTA** como corroboración independiente; **RESUELTA** la trazabilidad interna (cada informe cita al anterior con SHA/blob, lo que permitió esta refutación).
- **Impacto:** errores de la base (p. ej. «npm test 14/14», líneas STATUS) se propagan con apariencia de consenso. Esta auditoría solo rompe el círculo en procedencia/integridad, no en B2/B3/P01-G sustantivos.
- **Reapertura:** revisión independiente real (Claude/otro) sobre blobs congelados, o evidencia dinámica autorizada.

### D-14 — Fechas nominales vs objetos
- GM02 se titula 2026-12-18 pero se subió 2026-12-17 23:08 -0600; Closure Intelligence «2026-12-17» se subió 20:41–21:08 ese día; FETCH_HEAD overnight es 2026-12-18 00:17. Orden real: closure → reconciliación → nocturna → checkpoint → GM02 → misión overnight.
- **Veredicto:** **RESUELTA** (sin impacto si se cita por SHA; engañoso si se ordena por fecha del título).

### D-15 — «Canónico e91212f» vs FETCH_HEAD 9e18ec35: no confundir rama de auditoría con fuente
- FETCH_HEAD desciende de `e91212f` con solo README de misión + adjudicación GM02 (blobs `d29f1c61`/`d8d94eaf`, contenido UNKNOWN aquí). Que sea el objeto más nuevo no lo convierte en estado M0 canónico; la fuente sigue siendo la rama `ncs-m0-p01g-…` @`e91212f` según handoff, y la rama de entrega sigue divergente.
- **Veredicto:** **RESUELTA** como distinción; contenido de adjudicación/README overnight **NO RESUELTO** en esta área.

---

## No-repeat ledger (qué reutilizar, blob que lo permite, condición de reapertura)

Disciplina operativa (D-12), no norma canónica integrada. Reutilizar solo con el blob citado; si el blob cambia, se re-verifica el delta, no todo.

| Trabajo | Reutilizar mientras… | Blob / ancla | Reapertura |
|---|---|---|---|
| Delta `3475013e→14419197` solo documental | se hable de ese snapshot | closure 01 §3; blobs RAW-2/guard/workflow idénticos declarados | nuevo SHA en esa línea |
| Delta `14419197→e91212f` documental +209/−0 | asuntos de commit corroborados aquí; diff completo es afirmación Snow | reconciliación 08; STATUS `fc713a1a→b1134e18` | plumbing autorizado que lo reverifique o lo refute |
| Definición E2/E3 localizada | no buscarla de nuevo; falta ventana R1 | STATUS `fc713a1a` L640–660 (re-anclar a `b1134e18`, D-09) | cambio de STATUS o evidencia R1/U2 |
| Contraejemplos B2/B3, P05, P08, RAW-2(b) estáticos | código con blob idéntico | `continuity-store-internal 129ece5a`, `chronicle-store 59d2fdeb`, append `898c5af1` (declarados) | cambio de blob, superficie nueva, claim de actores firmado |
| Retry race GM02 (diseño) | mismo blob y catch L74 | `129ece5a` + fragmentos locales SHA-256 `1e241a68…` | ejecución autorizada que lo manifieste/refute en target; cambio de código |
| Falso negativo P01-G + R1–R8/N1–N12 | guard sin corregir | guard `aca865e7fdc13f2375fb46cc1c9db775e7e22dca` | corrección + regresión + CI exact-SHA + Claude |
| CI #4636/#4641/#4642 en su alcance | no repetir runs sobre mismos SHA | runs documentales `47587724371/47736651085/48922910614` | consulta Actions; nuevo SHA; no transferir entre SHA |
| Integridad 9+9 subidos | no re-hashear sin motivo | blobs listados en Ciclo 0 | nueva subida, renombre o borrado en la rama |
| Literatura mecanismos (openat2, renameat2, WAL…) | análisis externo, no estado R1 | closure 06 / GM02 frag. 04 SHA-256 `2eec9cf7…` | sonda target autorizada |
| Inventarios P08/P09, grafo, ruta, decisiones | estructura; actualizar filas tocadas por delta | closure 02/04/05/07 blobs `b04b4988/8c0203af/4705b443/2bbc9e82` | decisión del propietario o cambio de gate en STATUS canónico |

**No reutilizar sin reverificar:** líneas STATUS/handoff/directiva entre snapshots (D-09); etiquetas PASS/CI-VERIFIED sin alcance+SHA+guard (D-07/D-08); «pendiente/subido» de memoria o §17 GM02 (D-02–D-04); contenido README `e8b26db2`, adjudicación `d8d94eaf`, README overnight `d29f1c61` (UNKNOWN); fragmentos como si estuvieran en remoto (D-02/D-03/D-05).

## UNKNOWN que quedan (exactos)
1. Contenido README carpeta Closure `e8b26db2` (7 líneas, commit `e83a4de5`) y su exactitud sobre la carpeta actual de 21 archivos.
2. Read-back remoto de fragmentos GM02 01–04 (blobs calculados arriba), nocturna A–EF, Closure 01–07 y doc 09 reconciliación (`17520f6e`).
3. Contenido README misión overnight `d29f1c61` y adjudicación GM02 `d8d94eaf` en FETCH_HEAD `9e18ec35`.
4. Diff completo `14419197..e91212f` y blobs e912 de handoff/directiva/BUILD (solo asuntos + afirmación Snow tras el bloqueo de git); re-anclaje de líneas STATUS.
5. Estado remoto actual de PR #110/#111, runs CI contra Actions, y si la rama de entrega/overnight avanzó tras `5c374172`/`9e18ec35`.
6. Naturaleza y contenido de los 34 commits U2 y qué rama manda (decisión del propietario).
7. Tree de `c15c6efe` declarado `a8a782ed…` en reconciliación 09: no reverificado aquí.
8. SHA autorizado P01-G `bfb08abd`/tree `8478f644`/guard `9deb79f4`: sigue sin objeto ni archive en la evidencia congelada.

**Veredicto del área:** la procedencia por objetos es sólida donde hay blob (9+9+nocturna+GM02 principal, ancestrías, divergencias); los informes Snow se refutan a sí mismos en etiquetas y estados temporales («pendiente», «sin subir», «cerrada», «npm test 14/14», «CI-VERIFIED» sin calificativo) y se corroboran circularmente en lo sustantivo. Nada de esto cierra un gate: M0 INCOMPLETE, P07-C UNKNOWN/BLOCKING, UNKNOWN-STOP preservado.

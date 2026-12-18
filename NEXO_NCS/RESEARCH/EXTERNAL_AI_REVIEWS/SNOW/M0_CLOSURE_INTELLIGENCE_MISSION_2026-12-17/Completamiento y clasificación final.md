# Completamiento de la reconciliación — plumbing git solo-lectura (agente principal, 2026-12-17)

El coordinador quedó bloqueado por una comprobación automática al intentar plumbing sobre objetos traídos; el agente principal ejecutó ese plumbing solo-lectura (`log/diff/show/ls-tree/merge-base/ls-remote`, sin checkout, sin mover ramas, sin ejecutar código) dentro de la autorización de lectura remota de Kevin. Este documento completa los puntos 2, 3 y 6 y actualiza la clasificación. Prevalece sobre las filas NO VERIFICADA del doc 03 que dependían del diff.

## EVIDENCIA — relación entre snapshots
- `14419197c3529cef744705eac3c3dc2615bb3578` existe (commit, padre 1b60c96b, tree e851c319) y ES ancestro directo de `e91212f4705ceac9842ed0580af80da4542146c6`: merge-base(14419197, e91212f) = 14419197. La rama fuente avanzó, no divergió ni reescribió.
- Delta 14419197..e91212f: 10 commits, todos `docs(ncs):`, 4 archivos, +209/−0, cero código/tests/workflows:
  NEXO_NCS/STATUS.md (+76, blob fc713a1a→b1134e18), BUILD/NCS_M0_CONTINUITY_HANDOFF_2026-12-04.md (+56), HANDOFF/NCS_NEXT_CHAT_2026-11-07_M0_CONTINUITY_CORRECTED.md (+34), MASTER/NEXO_STRATEGIC_VISION_AND_AUTONOMY_DIRECTIVE.md (+43, ratificación offline autonomy/ciberseguridad, e91212f 2026-12-14).
- Por tanto, todo blob de código/test/workflow examinado en los nueve documentos es idéntico en e91212f: las conclusiones sobre código (P07-C/B2/B3, O7/P09 superficies, P05, P08 divergencia de implementación, O8/O9) conservan continuidad demostrada → VIGENTE como descripción del código vigente.
- Rama de entrega bb60c1b6c5868123f4d8b371bbf238f9fb07304c: los nueve documentos presentes (subidos 2026-12-17 20:41, renombrados en español, 1577 líneas totales = suma exacta de los locales). Su historia diverge de la fuente: merge-base(bb60c1b6, e91212f)=d2d2a3ab; 828 commits del lado entrega, 4772 del lado fuente. STATUS blob entrega 7b0eacd6 ≠ fuente b1134e18 ≠ snapshot fc713a1a. La afirmación de Kevin (STATUS entrega ≠ vigente, historias divergentes) queda CONFIRMADA con evidencia. La rama de entrega es archivo de investigación, no fuente canónica de estado.

## Cambios sustantivos en el delta y su impacto (control 3)
1. RAW-2 CI #4642 (run 48922910614, workflow_dispatch, success, head_sha exacto 14419197, npm test 14/14 + 3/3, guard P01-G PASS en ese alcance). Impacto: RAW-2(a)/O7/P09. Nuestra conclusión «RAW-2 sin validación dinámica / dispatch pendiente» queda DESACTUALIZADA: estado reconciliado canónico = RAW-2 IMPLEMENTED / CI-VERIFIED para el alcance del run #4642 en 14419197; no demuestra alias/symlink/hardlink/TOCTOU ni cierra O7/P07-C/P05/P09/M0. La decisión «autorizar dispatch RAW-2(a)» ya no aplica. Evidencia CI sigue siendo documental (registro en STATUS), no reverificada por Snow contra GitHub Actions.
2. Ratificación del propietario del diseño P01-G no-bypass (2026-12-11) + no-repetición: implementación ya en la rama, guard blob aca865e7, CI #4636/#4642; P01-G sigue OPEN conservadoramente. Impacto: P01-G/P09. Nuestra fila «P01-G OPEN, APPROVE E1–E8 acotado» VIGENTE y reforzada; no repetir CI/scanner mientras blobs no cambien.
3. Hallazgo adversarial P01-G HIGH (2026-12-12): falso negativo regex/división en canStartRegex() del guard aca865e7; un import dinámico al módulo privado puede quedar oculto tras comentario mal clasificado. Bloquea claim incondicional no-bypass hasta corrección + regresión + CI exact-SHA + revisión Claude. Impacto: P01-G/P09 — bloqueador NUEVO no presente en los nueve documentos (no existía en 14419197). No invalida CI #4642 en su alcance; invalida cualquier lectura de #4642 como prueba de no-bypass.
4. Ratificación offline autonomy/ciberseguridad (directiva MASTER +43). Impacto: estratégico, sin efecto sobre bloqueos B2/B3/P07-C/P09 conocidos; no invalida auditorías.
5. Gates al final de STATUS en e91212f, sin cambio: P01-G OPEN; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; authorization: NOT_EVALUATED; UNKNOWN-STOP; M0 INCOMPLETE.

## Clasificación final actualizada
- VIGENTE: todo lo relativo a código/blobs (P07-C/B2/B3 cuello de botella, O7 conjunción, P09, P05 sin checklist, P08 divergencia, O8/O9, E2/E3 con criterio sin ventana R1, literatura, U2 active-closure ae6f52ad sin cambio, delta documental 3475013e→14419197).
- DESACTUALIZADA: (a) «14419197 es HEAD vigente» → e91212f; (b) «RAW-2 sin validación dinámica / autorizar dispatch» → CI-VERIFIED alcance #4642; (c) cualquier implicación de que P01-G carece de bloqueador conocido → falso negativo regex HIGH vigente.
- NO VERIFICADA: evidencia CI contra GitHub Actions directamente (solo registro documental); estado PR #110/#111; bfb08abd en e91212f.
- BLOQUEADA: las 12 decisiones menos dispatch RAW-2(a) (ya ejecutado/registrado), más corrección del guard P01-G que requiere autorización de implementación + revisión Claude.

## No repetir / evidencia que realmente falta
No repetir: CI #4636/#4642, correcciones scanner R-TEST/F1-F3/tokenizer, auditorías sobre blobs idénticos, delta documental. Falta de verdad: corrección+regresión+CI+revisión del falso negativo P01-G; mecanismo B2/B3 tras decisión de alcance y sonda; checklist único P05; paquete P08; adjudicación RAW-2(b) fail-open; ventana R1 E2/E3/O8; decisión U2; L415/PR#111.

M0 INCOMPLETE. Ningún PASS nuevo declarado por Snow. authorization: NOT_EVALUATED. UNKNOWN-STOP preservado.

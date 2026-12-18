# F1 — Integridad documental y procedencia (GRAND MISSION 03, FASE I, READ-ONLY)

Fecha de reverificación: 2026-12-18. Alcance: los 14 documentos de la Overnight Closure Audit en
`NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/SNOW/M0_OVERNIGHT_CLOSURE_AUDIT_2026-12-18/`,
rama reportada por el agente principal `ncs-m0-overnight-closure-audit-2026-12-18 @ 32fc79ac07fbfd4d8e890a28bcada38946091276`.
Locales reverificados: `~/workspace/nexo-ncs-overnight-audit-2026-12-18/` (+ `fragments/`) y copias en
`~/workspace/your_files/overnight-complementacion/`. Sin modificación de repo/código; sin tests.

## Método y límite de lectura remota (UNKNOWN independiente)

- SHA-256 calculado sobre bytes exactos locales; Git blob SHA calculado como SHA-1 de `blob <bytes>\0<contenido>`
  (SHA-256 ≠ Git blob SHA). Codificación comprobada byte a byte.
- **Presencia remota: UNKNOWN en esta fase.** El plumbing sobre el clon `~/workspace/nexo-ncs/aldea-ia`
  quedó bloqueado por un control de riesgo de ejecución al listar el clon; no se ejecutó `git ls-tree/show`
  ni ningún comando git dentro del clon. Por tanto no hay read-back remoto independiente en F1.
- Lo que sí se contrastó: los prefijos de blob remoto reportados por el agente principal
  (blobs remotos = locales en `32fc79ac…`) coinciden, en los 14 casos, con el prefijo del blob completo
  calculado localmente. Eso es consistencia con el reporte principal, no verificación remota propia.
- `README` (blob reportado `d29f1c61`) y `GRAND_MISSION_02_ADJUDICATION` (blob reportado `d8d94eaf`)
  coexisten en la carpeta según el principal y **no** forman parte de los 14; sin fuente local en el
  directorio de auditoría, su contenido queda UNKNOWN en F1.

## Tabla completa de los 14

Ruta repo común: `NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/SNOW/M0_OVERNIGHT_CLOSURE_AUDIT_2026-12-18/<Nombre en repo>`.
«Estado lectura remota» = UNKNOWN (independiente) en los 14 por el bloqueo descrito; «reportado» = blob remoto = local según agente principal en `32fc79ac…`, prefijo coincidente con el blob calculado.
Codificación en los 14: UTF-8 válido, sin BOM, LF únicamente (CRLF=0, CR=0), terminan en LF.

| # | Nombre en repo | Local | Tamaño (bytes) | SHA-256 | Git blob completo | Estado lectura remota | Fecha |
|---|---|---|---:|---|---|---|---|
| 1 | Executive adjudication.md | 01_EXECUTIVE_ADJUDICATION.md | 4534 | c644830dea6eaf343cc3c6a64ccbbc2fc577f07a8cb7b7caedb74678ed9ea9e3 | 70bf33eb51ca7a392848d18c976843b1779688b1 | UNKNOWN independiente; reportado = local | 2026-12-18 |
| 2 | Gate matrix.md | 02_GATE_MATRIX.md | 2598 | d6b3bb6d499b22ede1fc29acc112b19c3cc7dffd39196cf5d543afffe9896456 | a0aee18a1761b6b285d646e53f65b54bfe564327 | UNKNOWN independiente; reportado = local | 2026-12-18 |
| 3 | 03_EVIDENCE_LEDGER.md | 03_EVIDENCE_LEDGER.md | 1382 | fe627ce45e52bad1a219cfd255e78df42a1f7fc0b8959133b8dd862867860547 | 474ec01ec8b55e536f80f7ed8803aadb8de12bcb | UNKNOWN independiente; reportado = local | 2026-12-18 |
| 4 | Discrepancy register.md | 04_DISCREPANCY_REGISTER.md | 1578 | 7d8893509a45995b8cc42980b682811a1d88800ecc0712510751f411ae940e71 | b9a6c5f475ba1b7b05e15aa43b30930a6d99d0ac | UNKNOWN independiente; reportado = local | 2026-12-18 |
| 5 | 05_NO_REPEAT_LEDGER.md | 05_NO_REPEAT_LEDGER.md | 851 | cc3108f4630c8d69d2e0e6157a8dd7cac60ec1405369bb7f00c48700823cb23a | 0bdbcd7eb96a2fd12013261c45804b2f288129c8 | UNKNOWN independiente; reportado = local | 2026-12-18 |
| 6 | 06_B2_B3_ORACLE_SPECIFICATION.md | 06_B2_B3_ORACLE_SPECIFICATION.md | 1638 | c7817c4f817e070f5e15e057eae86a6ed7bd2b81de3ba83d9e2dccdc7f6368ca | bd99e2aa82333d1b4110bff65693b85cf9108806 | UNKNOWN independiente; reportado = local | 2026-12-18 |
| 7 | Owner decision docket.md | 07_OWNER_DECISION_DOCKET.md | 1236 | 67f54065c5ce95ec8e7dfdb8b6eaad3694a376061262e0ca081ad787000fa7b0 | dca5dd35dabf4ccc5395136d0a8bb3a21474cf6d | UNKNOWN independiente; reportado = local | 2026-12-18 |
| 8 | 08_CLOSURE_DEPENDENCY_GRAPH.md | 08_CLOSURE_DEPENDENCY_GRAPH.md | 887 | b46a6d1ba4be6c1e01ff4fadb7d4fdc9733e166575fc65a9c8fd616eef4eac40 | ab0b67d7b5a46345bf68c5b89367d3d367ca9aab | UNKNOWN independiente; reportado = local | 2026-12-18 |
| 9 | 09_NEXT_ACTION_PLAN.md | 09_NEXT_ACTION_PLAN.md | 835 | 7ac340e6204b5dbd4b45438d88ade6dc9fc422822c6d527e559ada9e1723dad9 | b335443ac40de8293b7e56781d700e48f74c6951 | UNKNOWN independiente; reportado = local | 2026-12-18 |
| 10 | Integrity manifest.md | 10_INTEGRITY_MANIFEST.md | 1658 | 7c9603117de422ef10c7a060dbada38da5cf1597ef6db0c24558e560237e2057 | 8dac46d557e9d2f35f7628a2cdbfab451bb48bde | UNKNOWN independiente; reportado = local | 2026-12-18 |
| 11 | A_B2_B3_REFUTACION.md | fragments/A_B2_B3_REFUTACION.md | 37143 | 6dcafeb9462d7441e4b4ce1592586947b390dc648818dddd8ab63b72554cf2ff | 9439c07472d29d6b176a766399f05a98d5a87b05 | UNKNOWN independiente; reportado = local | 2026-12-18 |
| 12 | B_P01G_P05_P09_O7.md | fragments/B_P01G_P05_P09_O7.md | 30887 | 04d9f8b27e50347736d40e47a2b0320af9cf98d133fe861e668af31b0dfb75a7 | 5deaad45a2b71268a0644c19cc009c311a07213d | UNKNOWN independiente; reportado = local | 2026-12-18 |
| 13 | C_GATES_STATUS_INVENTARIO.md | fragments/C_GATES_STATUS_INVENTARIO.md | 53265 | f83f3ed052647c56cdba1c648df5bb377a0738e307839c1b4560d7802004ffaa | fd59acf2ac2b7ca03f23074216a473687d997985 | UNKNOWN independiente; reportado = local | 2026-12-18 |
| 14 | D_PROCEDENCIA_DISCREPANCIAS.md | fragments/D_PROCEDENCIA_DISCREPANCIAS.md | 26755 | 40fdac930e9761e6046833e1cf95b31b1af59b3ede2c4ec88e2fc01409e76c69 | 039e29df0fc388aab57249a679c685ba1898e899 | UNKNOWN independiente; reportado = local | 2026-12-18 |

Total: 14 documentos, 165247 bytes, 14 SHA-256 únicos (sin duplicados de contenido entre los 14).

## Diferencias vs manifiestos anteriores

### `10_INTEGRITY_MANIFEST.md` local (= `Integrity manifest.md` en repo, 1658 bytes)

- Lista **13** entradas, no 14: se omite a sí mismo (su propio SHA-256 `7c960311…` no aparece; esperable
  por autorreferencia, pero el manifiesto solo no basta para verificar los 14).
- Los 13 SHA-256 listados coinciden exactamente con los recalculados en F1. Sin discrepancia de hash.
- Usa nombres/rutas **locales**: prefijos numéricos `01_…10_` y subcarpeta `fragments/`. En repo,
  5 fueron renombrados sin prefijo y con espacios (`Executive adjudication.md`, `Gate matrix.md`,
  `Discrepancy register.md`, `Owner decision docket.md`, `Integrity manifest.md`) y los 4 fragmentos
  quedaron aplanados en la carpeta (sin `fragments/`). Los otros 5 (`03,05,06,08,09`) conservan nombre.
  Consecuencia: las rutas del manifiesto histórico **no resuelven** como rutas repo-relativas para
  9 de los 14 (5 renombrados + 4 fragmentos); solo resuelven para `03,05,06,08,09` (y ni siquiera
  lista el 10). Es discrepancia de nomenclatura/ruta, no de contenido.
- Declara «subida pendiente de Kevin, sin read-back remoto declarado». Esa declaración quedó
  **superada** por los hechos reportados después (5 verificados en `74c79103…`, luego 14 en
  `32fc79ac…` según principal); no era falsa al emitirse, pero ya no describe el estado. Quien lea
  solo el manifiesto en repo concluirá erróneamente que nada se subió.
- No menciona `README` ni `GRAND_MISSION_02_ADJUDICATION` que comparten carpeta: la carpeta tiene
  (según principal) 16 archivos, no 14; el manifiesto no lo advierte.

### `Integrity manifest actualizado.md` (local, `your_files/overnight-complementacion/`, 3114 bytes,
SHA-256 `c8d0343d04acb5b6bd998e9a8047ee9e40074d3aaade350a81405f76dbc45cef`, blob calculado
`8c7f2cd9087610e8959dad7ea54d7113612bce12`; no forma parte de los 14)

- Cubre los 14 con tamaño, SHA-256 y blob: **todos coinciden** con lo recalculado en F1, incluidos
  los nombres repo de los 5 renombrados. Sin discrepancia numérica.
- Su estado al emitir era PARCIAL: 5/14 verificados por read-back en
  `74c791030f4af479d2bf84d9079c02bed563d507`, 9/14 «pendientes de subida y read-back», con la
  advertencia correcta de no declarar completa la recepción hasta verificar los 14 blobs.
  Ese estado también quedó superado por el reporte principal de 14/14 en `32fc79ac…`; el manifiesto
  actualizado no está en repo (no es de los 14), así que en repo no hay documento que registre el
  cierre 14/14: el único manifiesto presente sigue diciendo «subida pendiente». **Hueco de
  procedencia documental**, no de bytes.

## Duplicados, omitidos y referencias

- **Duplicados entre los 14:** ninguno (14 SHA-256 y 14 blobs únicos).
- **Copias locales duplicadas (intencionadas, fuera del set repo):** en
  `~/workspace/your_files/overnight-complementacion/` hay copias byte-idénticas de los 9 que estaban
  pendientes (`03,05,06,08,09,A,B,C,D`; verificadas `same=True` contra el directorio de auditoría)
  más el manifiesto actualizado. No son duplicados dentro de los 14; son el paquete de subida.
- **Omitidos locales:** ninguno. El directorio de auditoría contiene exactamente los 14
  (10 numerados + 4 en `fragments/`), sin archivos extra.
- **Referencias internas:** no hay enlaces Markdown a archivos internos del set (único pseudoenlace
  `](\"…\")` en `B_P01G_P05_P09_O7.md`, que no es una ruta). Las referencias textuales a rutas
  `fragments/…` y a nombres numerados en `Integrity manifest.md` quedan colgantes como rutas de
  repo por el renombrado/aplanado descrito arriba.
- **Referencias a rutas externas del repo** en fragmentos A/C/D (p. ej. `NEXO_NCS/STATUS.md`,
  `NEXO_NCS/BUILD/…`, `NEXO_NCS/HANDOFF/…`, `NEXO_NCS/OPERATIONS/NON_REPETITION_PROTOCOL.md`,
  `NEXO_NCS/DECISIONS/…`): **no reverificadas en F1** por el bloqueo de plumbing; estado UNKNOWN,
  no declaradas rotas. `B` y `D` citan además `/memory/topics/nexo-ncs.md`, ruta de memoria local,
  no resoluble para un lector del repo (referencia colgante en contexto repo, conocida).
- Declaraciones históricas de «fragmentos sin read-back» en `03_EVIDENCE_LEDGER.md` y
  `04_DISCREPANCY_REGISTER.md` se refieren a GM02/nocturna, no a este set; no se elevan ni se
  reinterpretan aquí.

## Veredicto F1

Integridad de bytes locales: **íntegra y consistente** con ambos manifiestos (13/13 y 14/14 en
hash/tamaño/blob; UTF-8 sin BOM, LF). Procedencia: renombrado de 5 + aplanado de 4 sin reflejo en el
manifiesto que quedó en repo, que además sigue declarando «subida pendiente» y omite su propio hash y
los 2 archivos acompañantes; el manifiesto que documenta el avance (5/14 → pendiente 9) no está en
repo. Presencia remota 14/14 en `32fc79ac…`: **reportada por el agente principal, UNKNOWN como
verificación independiente de F1** por bloqueo de plumbing sobre el clon. Ningún PASS nuevo;
M0 INCOMPLETE; authorization NOT_EVALUATED.

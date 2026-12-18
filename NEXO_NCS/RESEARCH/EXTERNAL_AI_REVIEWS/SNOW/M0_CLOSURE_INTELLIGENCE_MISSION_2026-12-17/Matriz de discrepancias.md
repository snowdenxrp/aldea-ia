# 04 — Matriz de discrepancias

`authorization: NOT_EVALUATED`. Severidad: ALTA = puede invalidar conclusiones; MEDIA = afecta referencias; BAJA = cosmética/temporal.

| # | Discrepancia | Evidencia exacta | Severidad | Estado |
|---|---|---|---|---|
| D-1 | Snapshot evaluado 14419197 ≠ HEAD actual de la rama fuente e91212f4705ceac9842ed0580af80da4542146c6 | ls-remote 2026-12-17; fetch reportó avance `14419197..e91212f4` | ALTA | Explicada en origen (rama avanzó tras la foto 2026-12-11); contenido del avance UNKNOWN por bloqueo de método |
| D-2 | STATUS.md rama de entrega (bb60c1b6) ≠ estado M0 vigente rama fuente (e91212f), según Kevin | Afirmación de Kevin 2026-12-17 20:50; Snow verificó solo existencia/HEAD de ambas ramas | ALTA | NO VERIFICADA por Snow; merge-base y diff de STATUS pendientes de autorización |
| D-3 | Historias entrega vs fuente divergentes, según Kevin | Ídem | ALTA | NO VERIFICADA; hipótesis compatible: entrega creada desde ≤14419197 y fuente avanzó después |
| D-4 | Nueve documentos: presencia en rama de entrega y coincidencia con locales (índice SHA-256 0895d94f…) | Kevin afirma presencia; blobs remotos sin inspeccionar | MEDIA | UNKNOWN para Snow |
| D-5 | Memoria decía «E2/E3 sin definición» y «delta HEAD sin reconciliar» | Corregido en memoria 2026-12-17 tras la misión; STATUS L640–660 en 14419197 | MEDIA | Resuelta sobre el snapshot; líneas en e91212f UNKNOWN |
| D-6 | NON_REPETITION: memoria decía «propuesta PR #111 no integrada»; misión halló blob 0b96b840 en HEAD 14419197 | Doc 01 §2/§6 | MEDIA | Reconciliada: presente por descendencia ≠ integrada canónicamente; estado en e91212f UNKNOWN |
| D-7 | U2 active-closure ae6f52ad vs HEAD evaluado | ls-remote confirma ae6f52ad sin cambio | ALTA | UNKNOWN-STOP vigente; relación con e91212f UNKNOWN; decisión del propietario |
| D-8 | P01-G: SHA autorizado bfb08abd ausente del clon; guard esperado 9deb79f4 ≠ aca865e7 en 14419197 | Doc 01 §4; memoria | ALTA | UNKNOWN si e91212f/fetch lo trajo; BLOQUEADA por archive/decisión |
| D-9 | main hoy 49495f81; conclusiones de divergencia con main (p. ej. memoria Lúmina sin guard, doc 03 área B §2.5) citan refs locales viejas | ls-remote | MEDIA | NO VERIFICADA vs main actual |
| D-10 | Referencias de línea (STATUS L415, L526–537, L640–660) ancladas a 14419197 | Docs 01/02 | MEDIA | Pueden haberse desplazado en e91212f: UNKNOWN |

Ninguna discrepancia se resolvió por inferencia. Las ALTA D-1/D-2/D-3/D-7/D-8 requieren, respectivamente: autorización de plumbing git solo-lectura (D-1/D-2/D-3/D-8) y decisión del propietario (D-7).

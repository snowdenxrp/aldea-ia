# 05 — No repetir, evidencia faltante y bloqueos reales restantes

## Trabajo ya realizado que NO debe repetirse (con evidencia en los nueve documentos)
- Delta 3475013e→14419197 reconciliado (doc 01 §3): no re-auditar mientras se hable de ese snapshot.
- Definición/criterio E2/E3 localizados (STATUS L640–660 en 14419197): no volver a buscarlos; falta evidencia de ventana R1, no criterio.
- Contraejemplos B2/B3, RAW-2(a)/(b), P05, P08 sobre el código de 14419197 (doc 03): reutilizables si los blobs relevantes en e91212f resultan idénticos; si cambiaron, solo se re-verifica el delta.
- Literatura de mecanismos (openat2, flock/OFD, SQLite WAL, suelo portable): análisis externo vigente, no repetir.
- Matriz/grafo/ruta/decisiones (docs 02/04/05/07): estructura válida; solo actualizar filas que el diff 14419197..e91212f toque.

## Evidencia que realmente falta (orden mínimo)
1. Diff/log/merge-base 14419197..e91212f y bb60c1b6 vs e91212f (STATUS y nueve documentos): requiere autorización de plumbing git solo-lectura. Es el paso que convierte NO VERIFICADA en VIGENTE/DESACTUALIZADA fila por fila.
2. STATUS/PROTOCOL/MASTER/CORE/BUILD/handoffs en e91212f con blobs y líneas.
3. Validación dinámica RAW-2(a) sobre el HEAD vigente (autorización de dispatch) y adjudicación RAW-2(b).
4. Archive+manifiesto P01-G y aprobación del siguiente paso; integridad antes de ejecutar.
5. Decisión U2 (qué rama manda) y demás decisiones del doc 07 que e91212f no haya resuelto.
6. Ventana R1 para E2/E3/O8; sonda de primitivas en target si se elige ese camino.
7. Revisión independiente + CI exact-SHA para cualquier cierre.

## Bloqueos reales restantes para M0 (tras esta reconciliación parcial)
- P07-C UNKNOWN/BLOCKING (mecanismo B2/B3 + decisión de alcance): cuello de botella, sin cambio verificado.
- P05 OPEN (checklist único por fijar), O7/P09 abiertos, P08 implementación divergente, E2/E3/O8 sin ventana R1: todos NO VERIFICADOS contra e91212f, ninguno declarado resuelto.
- UNKNOWN-STOP: U2, integración PR #111, RAW-2 dinámico, revisión suficiente (L415), bfb08abd, estado PR/CI, package-lock.
- M0 sigue INCOMPLETE; `authorization: NOT_EVALUATED`; ningún gate PASS.

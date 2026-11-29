# NCS M0 — Registro de aislamiento del worktree local
Fecha: 2026-11-28

## Contexto
Se inspeccionó el diff preparado del worktree local del repositorio `snowdenxrp/aldea-ia`.

Estado local reportado:
- Rama: `main`
- HEAD: `1834182a2eaf4b1bfe59f9802ce3e49fc89b2ca7`
- El cambio preparado corresponde únicamente a `tests/settlement-state-audit.test.mjs`.
- No se ejecutaron pruebas ni se modificó el worktree durante esta inspección.

## Hallazgo del diff preparado
El test:
- importa `getRegionKey` desde `src/spatial.js`;
- calcula la región con `getRegionKey(origin, world)`, en vez de fijar manualmente `4:4`;
- afirma que el origen pertenece a `5:5`;
- comprueba que el estado regional existe antes de validar población, estructuras, nivel de asentamiento y actividad.

Evaluación: el cambio es coherente con la intención de evitar una clave regional codificada y verificar la región real. El resultado `PASS` del archivo no está demostrado: no se ejecutó el test.

## Decisión de aislamiento
Este cambio pertenece al trabajo local de simulación/Lúmina y no forma parte de P01-G ni de NCS M0.
Debe permanecer preparado exactamente como está. No incluirlo en la rama P01-G, descartarlo, moverlo ni confirmarlo como parte del trabajo NCS.
El worktree local debe permanecer intacto mientras se inspeccionan por separado sus cambios restantes.

## Límites
Este registro documenta inspección y decisión; no acredita ejecución, PASS, CI ni cierre de ningún criterio NCS M0.

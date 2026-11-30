# NCS M0 — Solicitud de revisión adversarial independiente P01-G R-TEST-10/R-TEST-11

**Revisor solicitado:** Claude (revisión adversarial independiente)  
**Repositorio:** `snowdenxrp/aldea-ia`  
**Rama:** `ncs-m0-p01g-no-bypass-implementation-2026-11-28`  
**SHA exacto de código/tests:** `412a062b74f03b2662b34d5011887fcccaf8ba2c`  
**SHA base de esta corrección:** `860062859b95b59265e6f1f8d0c9a3bec736a791`  
**Archivo de código/test modificado:** `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`  
**Blob del archivo:** `ccb3cdc4db5b3af51d43edf25b8dd36c2101b340`

## 1. Alcance

Revisar únicamente la corrección del scanner P01-G para R-TEST-10/R-TEST-11 en el SHA exacto indicado. La modificación es test/guard-only; no cambió runtime ni código de producto.

El informe de hallazgos previo está en:
`BUILD/NCS_M0_P01G_RTEST10_RTEST11_LITERAL_IMPORT_SCANNER_GAPS_2026-11-30.md`.

## 2. Hallazgos previos

- **R-TEST-10:** el scanner omitía imports/require literales válidos cuando había comentarios de bloque o línea entre el loader y los paréntesis. En algunos casos tampoco los clasificaba como loaders calculados.
- **R-TEST-11:** el resolver trataba query/fragment y segmentos URL percent-encoded como caracteres literales del path, pudiendo omitir una arista que Node resuelve a un archivo físico.

No se había demostrado un importer productivo actual que usara estas formas. Eran huecos del guard, no bypasses activos confirmados.

## 3. Corrección a revisar

En el SHA objetivo:

1. `specifiers()` usa una definición compartida de trivia que reconoce whitespace, comentarios de bloque y comentarios de línea entre los loaders reconocidos y sus argumentos.
2. `hasComputedLoader()` usa la misma gramática para no dejar pasar silenciosamente llamadas calculadas separadas por comentarios.
3. `resolve()` usa semántica URL de archivo para specifiers relativos/absolutos/file-URL; limpia query/fragment antes de consultar el filesystem y deja que `fileURLToPath` decodifique segmentos URL antes de `realpath`.
4. Self-tests nuevos cubren imports/require literales con comentarios, loaders calculados con comentarios, query, fragment y segmento percent-encoded.

## 4. Preguntas adversariales obligatorias

1. ¿La gramática de trivia captura correctamente espacios, comentarios de bloque y comentarios de línea, incluidos saltos de línea, sin omitir una forma válida de los loaders reconocidos?
2. ¿Los casos literales se contabilizan como aristas y los casos calculados quedan fail-closed? Buscar contraejemplos mínimos.
3. ¿La canonicalización URL coincide con la resolución ESM de Node para specifiers relativos, absolutos y file-URL con query/fragment/percent-encoding?
4. ¿El cambio preserva la restricción de repositorio y el `realpath` usado para comparar importers?
5. ¿Los self-tests distinguen adecuadamente el comportamiento previo del corregido y fallan si se elimina cualquiera de las correcciones?
6. ¿Persisten formas no reconocidas —por ejemplo, escapes dentro de strings, static import/export con comentarios, loaders aliasados, `Reflect.apply`, `eval` o código generado— que deban quedar como limitación explícita o convertirse en fail-closed?
7. ¿El guard sigue limitado al universo P09 declarado, sin presentar cobertura universal de consumidores externos/procesos arbitrarios?
8. ¿Hay regresión o debilitamiento de las restricciones P01-G ya ratificadas?

## 5. CI exact-SHA

GitHub Actions devolvió **9/9 check-runs completed SUCCESS**, todos con `head_sha` exactamente `412a062b74f03b2662b34d5011887fcccaf8ba2c`.

Job determinista:
- Run: [46521183256](https://github.com/snowdenxrp/aldea-ia/actions/runs/46521183256)
- Job: `142210148180`
- Pasos `Run tests`, `Run P01-G architecture guard independently` y `Bounded temporary cleanup regression`: SUCCESS.
- El log contiene el mensaje de éxito del guard P01-G y el resultado de las pruebas CLI positiva/expirada/mismatch.

Workflow integrado:
- Run: [46521183437](https://github.com/snowdenxrp/aldea-ia/actions/runs/46521183437)
- SUCCESS en el mismo SHA.

CI acredita ejecución sobre ese SHA, no sustituye la revisión adversarial.

## 6. Entrega requerida

Devolver:
- dictamen: `PASS`, `PASS WITH CONDITIONS` o `INSUFFICIENT`;
- SHA/blob exactos inspeccionados;
- hallazgos con severidad, archivo/línea y contraejemplo mínimo;
- si R-TEST-10 y R-TEST-11 están resueltos;
- cualquier R-TEST adicional que impida mantener el claim acotado;
- límites explícitos que deban permanecer UNKNOWN.

**No modificar** código, tests, workflows, PRs o ramas. No merge. No ejecutar Termux/POCO/R1, Node/Nexo en el dispositivo, stores reales, bootstrap, cleanup, readmission, commissioning ni efectos protegidos. No declarar P09 global ni NCS M0 cerrado. Mantener `authorization: NOT_EVALUATED` y UNKNOWN-STOP.

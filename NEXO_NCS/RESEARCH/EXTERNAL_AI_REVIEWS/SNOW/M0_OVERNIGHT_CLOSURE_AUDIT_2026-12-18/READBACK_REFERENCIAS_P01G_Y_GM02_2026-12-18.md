# NCS M0 — Read-back complementario de referencias GM02 y candidata P01-G
**Fecha:** 2026-12-18  
**Tipo:** auditoría documental y lectura estática remota; solo lectura sobre código/producto.  
**Rama de registro:** `ncs-m0-overnight-closure-audit-2026-12-18`  
**No modifica:** STATUS, MASTER, CORE, BUILD, handoffs canónicos, código, tests, workflows, ramas de producto ni R1.

## 1. Alcance y resultado

Se completó el read-back de las dos referencias autorizadas, resolviendo una precisión importante: la primera referencia (`6dd7638…`) es el HEAD documental actual de una rama candidata P01-G, no el commit de cambio de código original. La segunda (`6ba490e…`) es un commit de reorganización de cuatro fragmentos de GRAND MISSION 02, no una nueva misión ni evidencia de implementación.

No se ejecutó Node, tests, npm, CI, workflows, comandos locales ni R1. No se modificó ninguna rama de código.

## 2. Referencia P01-G

### 2.1 Rama y commits

- Rama: `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`
- HEAD de la rama verificado: `6dd7638ed410c06435bc3721f5d51cafa24edb4d`
- El commit HEAD `6dd7638…` modifica únicamente `NEXO_NCS/STATUS.md` (blob `a501f98d18303c8821eb394bc4162e3bf14bcd98`), aclarando el identificador de una ejecución Actions de Chronicle. No es el commit que introduce el arreglo P01-G.
- SHA de código/tests candidato, ancestro de ese HEAD: `50005dff076a56edb4a92fdf3233b2ba8341d954`
- Blob de `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs` recuperado tanto en el SHA candidato como en HEAD de la rama: `9deb79f49ba9cb6950c7a544406342b530cb9fd3` (31.720 caracteres). El blob coincide exactamente.
- Compare base→candidato: base `75803abc002ec38ace73f584fad0d6b75e2257ab`; cuatro commits adelante, cero detrás; único archivo cambiado en el compare: el guard/test anterior.

### 2.2 Qué cambia y qué cubre

El diff de los cuatro commits introduce:
- Reconocimiento de regex literal tras cierre de cabecera de control (`if`, `while`, `for`, `with`) mediante marca `controlHeader` en token `)`.
- Conservación del contexto de paréntesis para no confundir métodos llamados `if/for` o propiedades con cabeceras de control.
- Manejo fail-closed de slash ambiguo tras `}`.
- Fixtures para regex después de `if` y `while`, regex dentro de interpolación multilinea, división tras llamada/agrupación, propiedades/métodos llamados `return/for`, cabeceras anidadas y loader computado.

El fixture central recuperado es:
`if (condition) /\\/\\//.test(value); import("../core/continuity-store-internal.mjs");`
El guard candidato ahora espera que el import literal permanezca visible; el caso de import computado debe fallar cerrado.

**Adjudicación estática:** la candidata aborda directamente el falso negativo regex/división de la cabecera de control reportado HIGH el 12 de diciembre. El blob actual de la candidata contiene la lógica y las regresiones descritas. Esto demuestra contenido y cobertura declarada en el archivo, no que las pruebas pasen, que el scanner sea completo ni que el producto no tenga bypasses restantes.

### 2.3 Estado que no cambia

El STATUS de la rama mantiene explícitamente:
- P01-G OPEN; candidata UNVERIFIED.
- Pendientes: Node check, ejecución enfocada del guard, `npm test`, demostrar regresión falla en guard base y pasa en candidato, revisión independiente de Claude sobre el diff exacto y CI exact-SHA.
- Los tres Actions runs citados en SHA `50005dff…` (`48932003545`, `48932003306`, `48932003212`) fueron SUCCESS, pero no ejecutaron este guard ni `npm test`; no son evidencia de validación P01-G.
- CI #4642 (`48922910614`) sí ejecutó npm test/guard/cleanup en SHA anterior `14419197…`, con guard blob `aca865e7…`; no se transfiere a candidato `9deb79f…`.

**No repetir:** no volver a diseñar ni volver a descubrir el fixture de regex tras control-header; está presente en la candidata. La próxima validación, si se autoriza, debe ejecutarse exactamente contra el código SHA `50005dff…` (o un SHA posterior que cambie código/tests) y cumplir la secuencia pendiente del STATUS. No repetir CI de otros SHAs ni afirmar que esta candidata ya pasó.

## 3. Referencia de reorganización GM02

Commit verificado:
- `6ba490e726b971e3ed157c12eae87ef3701426de`
- Mensaje: `Reorganize GRAND MISSION 02 fragments`
- Padre: `38cee67c52359dcb61ec6e2ad0d44d2f5074d34b`
- Cambios reportados: cuatro renames, 0 adiciones / 0 eliminaciones; contenido preservado.
- Ruta nueva: `NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/SNOW/M0_B2_B3_DEEP_TECHNICAL_INVESTIGATION_2026-12-18/fragments/`
- Rutas anteriores: `NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/SNOW/M0_CLOSURE_INTELLIGENCE_MISSION_2026-12-17/Fragmento 01.md` … `Fragmento 04.md`.

### 3.1 Cuatro archivos leídos desde el commit

| Archivo | Blob exacto | Caracteres |
|---|---|---:|
| `01_RETRY_RACE_Y_MODELO_B2.md` | `bf21ee94bb69bb86aaccd2fd7b4f10508d168b33` | 41.662 |
| `02_B3_ESTADO_DURABLE.md` | `287ce8034d72f08d63caff79aa16cf97870e890e` | 34.944 |
| `03_SPECS_ORACULOS_PRUEBAS.md` | `5ba7c52fa83b2aaa81c3862e1114b474f1cfecec` | 30.274 |
| `04_ALTERNATIVAS_TECNICAS.md` | `f9ee8e703a5a99170672d9fb1f7549ceabc09bf1` | 45.535 |

Los blobs coinciden con los cuatro archivos listados por el commit de reorganización. El commit preserva el contenido; se verificó read-back de cada archivo.

### 3.2 Adjudicación de los fragmentos

**Fragmento 01 — retry race y modelo B2**
- Retry de Continuity: el segundo `rm` recursivo es por nombre y no revalida token/identidad tras cualquier rechazo del primer `rm`.
- Precisión importante: `force:true` hace que la mera ausencia no dispare el retry con fs real; un `EACCES` sin efecto, con B cooperativo como único actor, tampoco basta por sí solo para destruir un sucesor.
- La destrucción de sucesor es ruta de código alcanzable bajo condiciones explícitas (primer rm libera y rechaza; tercero libera nombre; desplanificación; sustitución previa), pero manifestación runtime UNKNOWN/no ejecutada.
- B2 sigue NO DEMOSTRADO: identidad de objeto validado/afectado, continuidad del nombre, APP-OWNER, límite del subárbol, centinelas/nlink y seam/oráculo real ausentes.
- No extrapolar el retry de Continuity a Chronicle: Chronicle no tiene el mismo retry, aunque comparte riesgos de destrucción por nombre/identidad.

**Fragmento 02 — B3 estado durable**
- Set process-local, PID+mtime como predicado stale, ausencia/readmission, bootstrap a revisión 0 y ausencia de fsync están analizados con rutas concretas.
- La muerte del dueño deja residuos parciales o ausencia; no existe un estado durable de admisión BLOCKED con fase y descubrimiento independiente.
- La distinción entre muerte de proceso, reinicio/crash de SO y power loss está correctamente preservada. Sin fingerprint R1 y sin claim de durabilidad definido, no se puede inferir comportamiento físico.
- B3 sigue NO DEMOSTRADO; UNKNOWN incluye mecanismo durable, O6 enforcement, perímetro de actores O7/P09, bootstrap en claim y fingerprint R1.

**Fragmento 03 — specs, oráculos y pruebas**
- Resume contratos ratificados (V2.2/V2.3, P07-A, O6, APP-OWNER, C3 y criterios O1–O9) y distingue propuestas de decisiones ratificadas.
- Oráculos R-OBJ, R-NAME, APP-OWNER, O5, O6, C3 y crash consistency están especificados; no se ejecutaron.
- Los tests existentes cubren fail-closed cooperativo parcial, no sustitución real de objeto, nlink, APP-OWNER, crash del propietario + reaping + lector independiente, ni protección de sucesor.
- El test de retry con fs inyectado no simula intercambio de objeto real y no demuestra la carrera.

**Fragmento 04 — alternativas técnicas**
- Compara primitivas de filesystem, dirfd/*at, fstat, flock/OFD, lease+fencing, estado permanente, cuarentena, generaciones/tombstones, journal/WAL, SQLite y fsync.
- El documento explícitamente no elige mecanismo ni establece ranking.
- Capacidades de Node/Android/Termux y semántica R1 permanecen UNKNOWN sin sonda autorizada.
- Toda alternativa requiere claim de actores, oráculos con centinelas y evidencia por nivel de durabilidad. No inferir que una alternativa fue seleccionada.

### 3.3 Reconciliación

Estos cuatro fragmentos GM02 profundizan la adjudicación anterior; no cambian los gates ni autorizan implementación:
- M0 INCOMPLETE.
- P07-C UNKNOWN/BLOCKING.
- B2 NO DEMOSTRADO.
- B3 NO DEMOSTRADO / BLOCKED durable no demostrado.
- P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN.
- `authorization: NOT_EVALUATED`; commissioning/efectos protegidos STOP; UNKNOWN-STOP.
- Ningún mecanismo seleccionado.

## 4. Registro de no repetición actualizado

1. GM01 permanece fuera del alcance; no rehacer.
2. GM02 informe principal y estos cuatro fragmentos quedan recuperados y revisados. No repetir desde cero el análisis del retry, modelo B2, escenarios B3, matriz de oráculos ni comparación de mecanismos.
3. La reorganización de GM02 es un commit de rename; no es evidencia técnica nueva ni una nueva investigación.
4. P01-G: el counterexample regex/control-header ya tiene una candidata concreta con blob `9deb79f…`; no volver a escribir los mismos fixtures. Falta validar la candidata con pruebas, Claude y CI exact-SHA.
5. F1–F4 de GM03 y sus adjudicaciones permanecen en los documentos GM03 ya guardados en la carpeta `M0_OVERNIGHT_CLOSURE_AUDIT_2026-12-18`; no confundirlos con los cuatro fragmentos GM02 aquí recuperados.
6. Próximo trabajo solo por nueva evidencia: validación autorizada de candidata P01-G; decisiones del propietario sobre claim/actores/durabilidad; o diseño/ejecución de oráculos con autorización expresa. No seleccionar mecanismo ni tocar R1 por inferencia.

**Veredicto:** ambas referencias fueron leídas. La candidata P01-G contiene una corrección estática dirigida al falso negativo HIGH, pero permanece UNVERIFIED. Los cuatro fragmentos GM02 fueron recuperados en su ruta reorganizada y sus conclusiones preservan B2/B3 como no demostrados. M0 continúa INCOMPLETE.

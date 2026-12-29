# NCS — checkpoint de continuidad para el siguiente chat

**Fecha:** 2026-12-19  
**Repositorio:** `snowdenxrp/aldea-ia`  
**Rama de trabajo:** `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`  
**Estado global:** **NCS M0 INCOMPLETE**  
**Propósito:** reanudar desde evidencia ya preservada; evitar repetición de investigaciones, ejecuciones y verificaciones ya completadas.

## 1. Orden obligatorio de lectura

Antes de proponer o ejecutar cualquier trabajo:
1. `NEXO_NCS/STATUS.md` (precedencia: delta más reciente).
2. `NEXO_NCS/MASTER/README.md` y directiva correspondiente.
3. `NEXO_NCS/CORE/README.md`.
4. `NEXO_NCS/OPERATIONS/NON_REPETITION_PROTOCOL.md`.
5. Este handoff y los informes enlazados.
6. Solo después, BUILD/tarea autorizada.

Verificar rama, HEAD, commits y blobs remotos antes de actuar. No inferir el estado desde resúmenes conversacionales aislados. GitHub es la fuente documental de continuidad.

## 2. Último checkpoint preservado

### Dictamen Qwen — Chronicle oracle
- Informe: `NEXO_NCS/RESEARCH/CHRONICLE_D2/2026-12-19/QWEN_CHRONICLE_ORACLE_ADJUDICATION_2026-12-19.md`
- Commit: `14e56b93ebb97b005f72f802d08e4ff713a3e2d9`
- Blob del informe: `39cce9b12d54c12bbfa5c04879220aba689025af`
- Test examinado: `tests/nexo/chronicle-store.test.mjs`
- Blob del test: `cef642f262b4456f2a3c39626781ba359c611650`
- Snapshot de ejecución: `53a145c8fac2771deb0358f71be83570c902940e`
- Commit de implementación del test: `f7f7fbb8deab5a38dfcdbc83cc2ca56482f7be61`
- Clasificación de Qwen: **SIN HALLAZGO**, estrictamente sobre la lógica del oráculo del test y F.1–F.5.

### Corrección obligatoria de procedencia
Qwen realizó revisión estática efectiva de fragmentos literales aportados, pero **no verificó independientemente el blob en GitHub**. El vínculo entre extractos y blob fue atestado por el propietario. No afirmar que Qwen leyó/verificó directamente el hash.

El análisis del lado del test se transfiere por identidad del blob `cef642f…`. Las premisas del lado de implementación no se transfieren al commit `f7f7fbb…`, porque no se aportaron blobs de fuente correspondientes. Los límites `chronicleEntryBytes = 262144` y `chronicleDocumentBytes = 33554432` procedían de un blob anterior de `resource-limits.mjs` no reatestiguado bajo ese commit. P3 queda bajo atestación de que `readDocument` relee desde disco.

P1/P2/P4/P5 se consideran demostradas por Qwen; P3 condicionada como arriba. No se demuestran defectos del bloque. Persisten límites: vínculo de implementación, emisión runtime del código timeout, replay/deduplicación, solapamiento real del lock, integridad de las entradas base, cola catch/finally fuera del extracto y otros riesgos R1–R8.

### Snow — ejecución directa Chronicle
Snow reportó una única ejecución del test en SHA `53a145c8fac2771deb0358f71be83570c902940e`, blob `cef642f…`, comando `node tests/nexo/chronicle-store.test.mjs`, Node v24.22.1, exit code 0. Clasificación limitada: **EXECUTION VERIFIED / PASS reportado** para ese test, SHA y entorno. No es CI exact-SHA ni `npm test`. No volver a ejecutarlo sin delta material.

### DeepSeek — P07-C B2/B3
Informe: `NEXO_NCS/RESEARCH/CHRONICLE_D2/2026-12-19/DEEPSEEK_P07C_NO_DELTA_ADJUDICATION_2026-12-19.md`
- Commit: `97b1c53600e0cbf09c8d63622b602b49214ab570`
- Blob: `73ea3d10494f25588c59c3698b4649df7cee7807`
- Resultado: **NO DELTA — NO REOPEN**, acotado al material suministrado. B2/B3 siguen no demostrados.

### Read-back de documentos de continuidad
- STATUS commit `7633216099454989b71743f7167e6ae93d25788f`, blob `78808be89f85c2f3d70d488bb3b8282022e158eb`.
- Handoff anterior commit `7b9c2eeb14f59bd0d24ce2c253d16309f3249c80`, blob `7929d2fc5b167b8a88a1e7015d18d1d361e44ce0`.
- En ambos casos se hizo fetch/read-back remoto, se confirmó el contenido nuevo y cada commit modificó únicamente el archivo esperado.

## 3. Estado de gates — no promover

- P01-G: **OPEN / CANDIDATE UNVERIFIED**.
- P07-C: **UNKNOWN / BLOCKING**.
- P05: **OPEN** (P05-C policy ratified; no closure).
- P09: **OPEN / UNKNOWN**.
- O7: **UNKNOWN / OPEN**.
- O8: **UNKNOWN**.
- O9: **PARTIAL**.
- E2/E3: **PARTIAL**.
- P08: **DECIDED/RATIFIED — IMPLEMENTATION PENDING**.
- `authorization: NOT_EVALUATED`.
- Protected effects: **STOP**.
- **UNKNOWN-STOP** se conserva.
- **NCS M0 INCOMPLETE**.

## 4. Lista explícita de NO REPETIR

No repetir, mientras no cambien blobs/condiciones ni aparezca evidencia nueva:
1. D1/D2 de Chronicle ni su análisis de lock/oráculo ya documentado.
2. La ejecución directa del test Chronicle: ya hubo una ejecución reportada con exit 0 en SHA/blob exactos arriba.
3. La revisión estática del oráculo del blob `cef642f…` contra F.1–F.5; Qwen ya emitió SIN HALLAZGO con procedencia limitada y anclas reconciliadas.
4. La adjudicación DeepSeek B2/B3: resultado NO DELTA — NO REOPEN sobre el material entregado.
5. La matriz O1–O9 y las familias de mecanismos ya investigadas.
6. Las pruebas ya existentes de owner malformed/oversized, stale lock fail-closed, contender interproceso y cleanup retry, mientras sus blobs permanezcan idénticos.
7. CI #4641 / SHA `ac01c1f31ac663a8f35b4cffbd6bf0f4afeba056` como si demostrara B2/B3; su alcance ya está documentado y no debe repetirse.
8. Relectura de los tres documentos Qwen/STATUS/handoff recién preservados sin una razón concreta de discrepancia.

Reabrir solo si se identifica un SHA/blob relevante cambiado, evidencia nueva y concreta o una pregunta distinta autorizada. Antes de reabrir, escribir qué cambió, por qué afecta una conclusión y qué mínima verificación nueva lo resolvería. No rehacer el trabajo completo.

## 5. Brechas reales que permanecen

- **B2/O4:** falta demostrar APP-OWNER, identidad exacta del objeto, rol/lifecycle y observabilidad/oráculo en el seam destructivo real en el instante de `rm`; la lectura de token previa no prueba identidad del objeto que luego se elimina.
- **B3/O1/O2/O5:** falta estado durable non-AVAILABLE comprometido antes de store I/O, supervivencia a crash/terminación, descubrimiento por invocación independiente, STOP/UNKNOWN ante ausencia/corrupción/sustitución/lectura incierta y ausencia de recreación silenciosa de AVAILABLE. No inventar ruta de readmisión automática.
- **P01-G:** el resultado del test Chronicle no cierra P01-G. Mantener CANDIDATE UNVERIFIED.
- **Deriva de anclas Chronicle:** no transferir premisas de implementación al commit `f7f7fbb…` sin blobs de fuente verificados para ese commit.

## 6. Límites operativos

- No seleccionar mecanismo (SQLite, flock, fcntl, OFD, dirfd/openat2, markers, tombstones, epochs, daemons, journals u otro) sin evidencia y autorización.
- No implementar B2/B3, no ampliar M0, no pasar a M1 ni STEP 7.
- No tocar `main`, PR #110, PR #111, R1/Termux, dispositivo, stores reales, workflows ni efectos protegidos sin autorización expresa y específica.
- No cambiar `authorization: NOT_EVALUATED`; ante incertidumbre, STOP.
- Las IAs externas son evaluadores, no autoridad de proyecto. Sus informes no amplían permisos.
- No afirmar PASS/CLOSED/CI-VERIFIED sin evidencia exacta de SHA y workflow correspondiente.

## 7. Siguiente paso recomendado

No iniciar otra auditoría Chronicle. Primero leer las fuentes canónicas y verificar HEAD/estado remoto. Después elegir únicamente la siguiente brecha M0 independiente que esté autorizada y que pueda resolverse con evidencia nueva, sin duplicar el trabajo anterior. Si no existe una tarea segura y bien delimitada, detenerse y pedir decisión al propietario.

**Regla de continuidad:** conservar la cadena de evidencia, no convertir dictámenes acotados en cierres globales y no repetir trabajo ya verificado.


## DELTA POST-CHECKPOINT — P01-G FAIL-CLOSED INDIRECT LOADER CANDIDATE (2026-12-19)

Owner authorization: explicitly granted to incorporate a fail-closed policy for indirect/dynamic loaders into P01-G and prepare bounded fixtures/correction. Owner also authorized use of external AIs, including Claude, as reviewers; their outputs remain advisory and cannot expand scope or authority.

### Implementation anchor
- Isolated branch: ncs-m0-p01g-regex-context-fix-candidate-2026-12-12
- Current branch HEAD after documentation updates: 4d68f5d340ea24c6cf468a3da1ea6ebbc521619b
- Code implementation commit: 1115722a64763d839bab1e8477fae4a639d715ef
- Guard: tests/nexo/p01g-continuity-no-bypass-guard.test.mjs
- Current guard blob: 34b4705e52f020ab88898d1d3d91e29cc98ab07d
- The guard now fails closed for aliasable bare references to require/createRequire/eval/Function; computed/optional-chain access through module and globalThis; process aliases and computed process.mainModule access. Direct literal import()/require() calls remain represented by specifiers().
- Fixtures cover module["require"], concatenated keys, require/module.require aliases, eval, Function, globalThis/process/module computed access and aliases, optional-chain access, and literal module.require graph inclusion. An ordinary object.eval control remains allowed.
- Implementation was made in two sequential code commits; the later code commit is 1115722a64763d839bab1e8477fae4a639d715ef. Current guard blob is the final source anchor.

### Verification state — strict
- GitHub read-back confirmed guard blob 34b4705e52f020ab88898d1d3d91e29cc98ab07d, research report blob 237cadf346797bdb2a8b774f8e78548a3f126e48, and STATUS blob e5d735ba12f7c02c1b3f98a080e35c4ce5aeccde.
- No Node syntax check, focused guard execution, npm test, base-vs-candidate regression execution, or exact-SHA CI has been run against the updated candidate.
- Therefore this is CODE-PUBLISHED / NOT TEST-VERIFIED. P01-G remains OPEN. Do not report PASS/CI-VERIFIED.
- Lexical scanner residuals remain: arbitrary reflective indirection, nonstandard globals/wrappers, VM APIs, or alias patterns not explicitly modeled cannot be proven absent by these token rules. Unknown dynamic-code paths must remain blocked/UNKNOWN. If full alias resolution is required, assess AST/binding-aware parsing separately rather than growing an unbounded lexical heuristic.

### Independent AI review
- Plugin discovery in ChatGPT did not expose a Claude/Anthropic connector. No Claude review has been performed or received.
- Review packet is embedded in NEXO_NCS/RESEARCH/P01G_DYNAMIC_LOADER_COVERAGE_REVIEW_2026-12-19.md. Give Claude the exact diff base 50005dff076a56edb4a92fdf3233b2ba8341d954 → code commit 1115722a64763d839bab1e8477fae4a639d715ef and final guard blob 34b4705e52f020ab88898d1d3d91e29cc98ab07d. Request review only; no edits/pushes.

### Next action
Obtain Claude's independent adversarial review of that exact diff. Then, in an isolated runtime with the exact branch tree, run node --check, focused guard, npm test, and a base-vs-candidate fixture regression. Obtain exact-SHA CI only through an already authorized route. Do not change workflow triggers, main, PRs, R1/Termux, device, stores, or protected effects.

All other M0 gates remain unchanged: P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.


---

## DELTA POST-CHECKPOINT — P01-G CLAUDE FINAL REVIEW / V3 CANDIDATE (2026-12-19)

Informe canónico:
`NEXO_NCS/RESEARCH/P01G_CLAUDE_FINAL_REVIEW_ADJUDICATION_2026-12-19.md`.

Claude cerró su respuesta de revisión focalizada con **APPROVE WITH CONDITIONS**, solo como candidato a revisión humana. No se autorizó aplicar v3.

### Resultado que debe heredarse
- Base verificada según Claude: commit `1115722a64763d839bab1e8477fae4a639d715ef`, guard blob `34b4705e52f020ab88898d1d3d91e29cc98ab07d`; base original `50005dff076a56edb4a92fdf3233b2ba8341d954`, blob `9deb79f49ba9cb6950c7a544406342b530cb9fd3`. La diferencia es entre snapshots, no una discrepancia pendiente.
- Falso positivo `...process.env`: RESOLVED en variante/v3 con ajuste de `isProperty()`; `f(...process)` sigue rechazado.
- Evasión real demostrada: `global["process"]["mainModule"]["require"]("./private.cjs")` cargó módulo en Node, mientras el escáner original no la veía. v3 incluye `global` como raíz y trata claves computadas sensibles; Claude reporta la evasión detectada/rechazada.
- Backslash de `src/main.js` línea 371: código ejecutable inválido preexistente; rechazo del lexer legítimo. No modificar ese archivo dentro de P01-G.
- `process.mainModule.require("./x")`: arista literal `["./x"]`; formas no literales focalizadas se rechazan.
- `obj.require("./missing")`: falso positivo fail-closed de `specifiers()`, UNRESOLVED.
- R1–R4: UNRESOLVED. `window/self/this`, constructor/reflexión/VM y `child_process`: BLOCKED / fuera de alcance.

### Evidencia reportada y límites
- Test individual guard v3 en scratchpad: PASS reportado (`TEST_EXIT=0`).
- 34 sondeos: 33 coinciden; `global.eval` se rechaza intencionalmente.
- Barrido de 50 archivos: 0 marcados.
- SHA-256 temporal v3: `af1bca7341e3d0fafdd6bf156627cb6b245562e931ffe11d436116e60d1b2bcf`; blob Git temporal reportado: `86c7ad3078da32b11191db804997a51760c8e6ab`. No está demostrado que el artefacto exista en GitHub.
- `npm test`: NO EJECUTADO. CI exact-SHA: NO VERIFICADA.
- No hubo cambios de código, tests, workflows, ramas ni commits de implementación durante la revisión reportada.

### Estado y siguiente paso
P01-G OPEN; M0 INCOMPLETE; commit `1115722` REJECT; v3 candidata, no aplicada; autorización de código NO CONCEDIDA. Solo se autorizó la preservación documental.

Antes de cualquier aplicación: decidir/documentar R1–R4 y el falso positivo de `specifiers()`; ejecutar `npm test` completo en limpio; CI exact-SHA mediante ruta ya autorizada; decisión separada para `src/main.js`. No crear rama de corrección ni commit de código todavía.

**No repetir:** reconciliación de blobs `34b4705` / `9deb79f`, los sondeos ya reportados, la demostración Node de la evasión `global[...]`, la localización del backslash ni la prueba literal de `process.mainModule.require("./x")`, salvo que aparezca un delta verificable o se autorice una validación nueva.


---

## CHECKPOINT AUTORITATIVO PARA EL SIGUIENTE CHAT — CIERRE DE SESIÓN 2026-12-19

Este bloque prevalece sobre instrucciones anteriores del mismo handoff que todavía pidan solicitar la revisión independiente de Claude: **esa revisión ya fue recibida y adjudicada**. No repetirla.

### 1. Qué se hizo en esta sesión y qué quedó guardado

El usuario pidió preservar la respuesta final de Claude y toda la continuidad técnica para iniciar un chat nuevo sin repetir trabajo. Se preservó en GitHub, en la rama:

`ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`

Repositorio: `snowdenxrp/aldea-ia`.

Documentos canónicos que deben leerse primero:

1. `NEXO_NCS/STATUS.md` — autoridad de estado.
2. Este handoff — continuidad operativa y qué no repetir.
3. `NEXO_NCS/RESEARCH/P01G_CLAUDE_FINAL_REVIEW_ADJUDICATION_2026-12-19.md` — informe completo de Claude, tabla de clasificación, resultados, riesgos y diff v3 reportado.

El informe de adjudicación contiene un **Apéndice A con el diff v3 completo presentado en el chat**. No se debe confundir ese diff documental con un archivo fuente instalado en el repositorio.

### 2. V3: identidad y condición exacta

Claude reportó el artefacto final temporal v3 con:

- SHA-256: `af1bca7341e3d0fafdd6bf156627cb6b245562e931ffe11d436116e60d1b2bcf`
- Blob Git calculado en scratchpad: `86c7ad3078da32b11191db804997a51760c8e6ab`
- Ruta temporal informada por Claude: `/tmp/claude-0/-home-claude/d85d79ca-1223-5d86-aae8-2e1a5c49f732/scratchpad/final/v3final/tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`
- Diff temporal: `.../scratchpad/final/v3final/p01g-v3.patch`
- Base declarada y verificada por Claude: commit `1115722a64763d839bab1e8477fae4a639d715ef`, blob del guard `34b4705e52f020ab88898d1d3d91e29cc98ab07d`.

**Importante:** la ruta `/tmp/claude-0/...` pertenece al entorno temporal de Claude; no asumir que está accesible desde otro chat, Codespaces o este runtime. El SHA-256/blob son identificadores reportados por Claude, no prueba de que el archivo fuente v3 esté publicado en GitHub. El diff completo quedó conservado textualmente en el informe. Si se requiere reproducir el archivo byte por byte, primero obtener el artefacto original de Claude o reconstruirlo desde el diff preservado y verificar SHA-256 y blob; no copiar a ciegas ni declarar identidad antes de comprobarla.

### 3. Resumen técnico final ya adjudicado — no volver a investigar sin delta

**Base**
- Commit `1115722a64763d839bab1e8477fae4a639d715ef`: blob guard `34b4705e52f020ab88898d1d3d91e29cc98ab07d`.
- Base original `50005dff076a56edb4a92fdf3233b2ba8341d954`: blob guard `9deb79f49ba9cb6950c7a544406342b530cb9fd3`.
- No hay discrepancia real: son blobs de dos snapshots/commits diferentes. Claude reportó que `git archive 1115722` produjo el blob `34b4705...`.

**Propagación / isProperty**
- El tokenizer representa `...` como tres tokens `.`; la lógica anterior confundía spread con acceso a propiedad.
- El ajuste de `isProperty()` evita el falso positivo de `{...process.env}` y `[...process.env]`.
- `f(...process)` permanece rechazado (en Node, process no es iterable).
- La variante corregida también rechaza `f(...module)`, `f(...globalThis)` y `f(...eval)`.

**Evasión real y v3**
- La entrega anterior tenía evasión ejecutable: `global["process"]["mainModule"]["require"]("./private.cjs")`.
- Node cargó el módulo privado mientras el scanner anterior devolvía `hasComputedLoader=false` y `specifiers=[]`.
- Causa: `global` no se modelaba como raíz y las claves de cadena sensibles no se trataban como acceso a raíz.
- v3 añade `global` a `ROOTS`, contempla claves computadas de raíces/claves sensibles y alinea `global.eval`/`global.Function`/`global.createRequire` con `globalThis`.
- La corrección está acotada a las raíces y patrones nombrados en el informe; **no equivale a resolver alias/bindings de JavaScript en general**.

**Backslash en src/main.js**
- Línea 371, columna 624 (posición informada 15973): backslash literal seguido de `n` en posición de código ejecutable.
- `node --check` falló por sintaxis inválida; el mismo defecto ya estaba en la base original.
- La regla del lexer se mantiene. `src/main.js` está fuera de `productRoots` y fuera del parche P01-G. Repararlo requiere decisión separada del dueño; no tocarlo como parte de esta tarea.

**Grafo**
- `process.mainModule.require("./x")` se representa como arista literal `["./x"]`.
- Formas no literales focalizadas (optional call, `.call`, computed require) se rechazan.
- `obj.require("./missing")` puede producir arista espuria; fail-closed, pero falso positivo UNRESOLVED.

### 4. Estado de pruebas — no exagerar

Claude reportó:
- Test individual del guard en scratchpad v3: `TEST_EXIT=0`, PASS.
- 34 sondeos: 33 iguales; el cambio restante (`global.eval`) es intencional.
- Barrido de 50 archivos de producto: 0 marcados.
- Evasión `global[...]` demostrada en Node y rechazada por v3.
- Pruebas focalizadas de propagación y arista literal ejecutadas.

No ejecutado:
- `npm test` completo.
- CI exact-SHA.
- Verificación independiente de que el archivo temporal v3 todavía existe y coincide byte a byte con los hashes reportados.

Por tanto: **no declarar suite completa, CI-VERIFIED, P01-G cerrado ni M0 cerrado**.

### 5. Bloqueos y residuales que siguen abiertos

- `obj.require("./missing")`: UNRESOLVED; falso positivo fail-closed de `specifiers()`.
- R1: `(await import('node:process')).default[k]`: UNRESOLVED.
- R2: alias `this`: UNRESOLVED.
- R3: acceso computado sobre objeto no marcado: UNRESOLVED; limitación de análisis léxico/nombre, no de binding.
- R4: `createRequire` desde namespace `node:module`: UNRESOLVED.
- `window`, `self`, `this` como raíces de evaluadores: BLOCKED / requiere decisión de contrato.
- `.constructor`, `module.constructor._load`, `process.binding`, `process.dlopen`, `process.getBuiltinModule`, `vm`: BLOCKED / fuera de alcance.
- `child_process`: BLOCKED para endurecimiento genérico porque existe uso legítimo en `scripts/nexo.mjs`; requiere política allowlist separada.
- `src/main.js`: defecto preexistente fuera de P01-G, decisión independiente.

No ampliar M0 ni incorporar estos mecanismos por iniciativa propia. Mantener UNKNOWN-STOP/fail-closed donde corresponda.

### 6. Decisión y límites de autorización

- Commit `1115722`: REJECT como implementación candidata original.
- Parche consolidado v3: CANDIDATE / APPROVE WITH CONDITIONS, solo para revisión humana posterior.
- P01-G: OPEN.
- NCS M0: INCOMPLETE.
- `authorization: NOT_EVALUATED`; efectos protegidos STOP.
- **Autorización para escribir código: NO CONCEDIDA.**
- No crear rama de corrección, no copiar v3 al árbol de trabajo, no modificar tests/runtime, no commit de código, no push de código, no PR, no tocar workflows ni `main`.
- La escritura documental de este checkpoint sí está dentro de la autorización expresa del usuario para preservar continuidad.

### 7. Instrucciones al siguiente chat — secuencia obligatoria

1. Leer `NEXO_NCS/STATUS.md`, este handoff y el informe completo `P01G_CLAUDE_FINAL_REVIEW_ADJUDICATION_2026-12-19.md`.
2. Confirmar los blobs/HEAD remotos antes de afirmar el estado actual del repositorio.
3. **No repetir** la revisión de Claude, reconciliación `34b4705/9deb79f`, sondeos ya ejecutados, demostración Node de `global[...]`, localización del backslash ni prueba de `process.mainModule.require("./x")`, salvo que exista un delta verificable.
4. No suponer que el scratchpad de Claude sobrevive. Recuperar artefacto o reconstruir desde el diff preservado solo si el usuario autoriza esa tarea; verificar hash antes de usarlo.
5. Antes de cualquier aplicación futura, obtener decisión explícita sobre R1–R4 y `specifiers()`; luego, solo con autorización, hacer validación limpia e informar por separado test individual, `npm test` y CI exact-SHA.
6. Mantener como única frontera activa el trabajo M0 autorizado. No pasar a M1 ni a expansión de superficie.

**Regla de continuidad:** conservar la cadena de evidencia y no rehacer trabajo ya verificado. La prioridad es reproducibilidad exacta y seguridad; nunca convertir un PASS focalizado en aprobación global.


## 8. Delta posterior — NCS-B2-RELEASE-RETRY-SUCCESSOR-RACE-01 (2026-12-22)

### Evidencia nueva preservada
- Rama de evidencia: `ncs-m0-b2-lock-release-race-reproduction-2026-12-22`, creada desde el snapshot exacto `00525243e01bf0c82bc8b42b6441caee6faba8ef`.
- BUILD: `NEXO_NCS/BUILD/NCS_M0_B2_B3_CANDIDATE_SUFFICIENCY_REVIEW_2026-11-28.md`, sección 19.
- Código examinado: `continuity-store-internal.mjs` blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7`; release lines 67–92.
- Test existente: `continuity-store.test.mjs` blob `5c622a3c3bd95ba996b57e7ee7037f43e33f06da`; cleanup retry lines 406–501.

### Resultado preciso
Un harness local source-equivalent (Node v22.16.0, filesystem temporal real, `fsModule` inyectado) reprodujo el interleaving: A elimina su lock en el primer rm y devuelve EACCES; B adquiere el mismo nombre con otro token; el segundo rm de A elimina el lock de B. Resultado observado: `released_after_retry`, y lock sucesor ausente.

**Límite:** no se importó ni ejecutó el módulo real `createNexoContinuityStoreInternal()`. La integración real sigue PENDIENTE. No se cambió código de producción ni tests existentes de `tests/nexo/**`; se añadió el probe aislado `scratch/ncs/b2-lock-release-successor-race.test.mjs` (blob `28db08b32fd8529bb48c492e0140895fb608199d`) que importa el módulo interno real. El probe está PREPARADO, pero NO EJECUTADO. No se ejecutó `npm test` ni CI. Tampoco se lanzó un workflow existente porque ejecutaría una batería mayor que el único test autorizado.

### Siguiente acción única
Ejecutar el test de integración focalizado descrito en BUILD §19 contra el módulo real. Debe usar dos instancias de store: A con wrapper que elimina el lock de A y luego lanza EACCES; B con wrapper que pausa su release después de adquirir el lock sucesor; el oráculo comprueba que el lock de B sigue presente antes de reanudar B.

No repetir el harness source-equivalent: ya está ejecutado y registrado. No corregir `src/`, no modificar workflows/package scripts, no tocar Core, stores reales ni dispositivo. No usar el workflow existente si implica ejecutar pruebas adicionales fuera del alcance autorizado.

### Estado
- Carrera de control de flujo: **REPRODUCIDA en harness source-equivalent**.
- Integración del store real: **NO EJECUTADA**.
- B2/O4: **UNKNOWN / BLOCKING**.
- B3/O1/O2/O5: **GAP / UNKNOWN**.
- B2+B3: **UNKNOWN / BLOCKING**.
- M0: **INCOMPLETE**.
- `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP.



### 8.1 Probe de integración real disponible
- Archivo: `scratch/ncs/b2-lock-release-successor-race.test.mjs`.
- Blob: `28db08b32fd8529bb48c492e0140895fb608199d`.
- Commit: `d0ab61a5a5f3d4b0613c2709117f3b49e256d9f6`.
- Comando exacto: `node scratch/ncs/b2-lock-release-successor-race.test.mjs`.
- El probe usa el módulo real `createNexoContinuityStoreInternal()`, no una copia de release. A y B son dos stores reales con wrappers de filesystem inyectado para pausar B en su release y provocar el reintento de A.
- Debe ejecutarse de forma aislada desde el checkout de la rama de evidencia. Resultado esperado contra el blob actual: FAIL en la aserción que exige que el lock sucesor de B permanezca presente. No convertir el resultado esperado en resultado observado.
- Se colocó bajo `scratch/ncs/` para no activar workflows que ejecutarían baterías más amplias. No mover a `tests/nexo/` ni cambiar workflows/package scripts sin autorización separada.


## 9. Checkpoint de continuidad — segunda carrera B2 reproducida en módulo real (2026-12-25)

### Estado autoritativo al entregar

- Rama de trabajo/evidencia: ncs-m0-b2-lock-release-race-reproduction-2026-12-22.
- HEAD de referencia del probe ejecutado: 05b0d4ec7c0d0244fc4ebd125fa8f74622d65e3d.
- BUILD canónico actualizado: NEXO_NCS/BUILD/NCS_M0_B2_B3_CANDIDATE_SUFFICIENCY_REVIEW_2026-11-28.md, §19.2.
- Commit de actualización del BUILD: aa696ac715deaa43d208cc21b3417df688eb36b9.
- Probe de segunda carrera: scratch/ncs/b2-lock-release-predelete-swap.test.mjs.
- Commit de creación del probe: ec618b6a24ccc14e381e3422e8b6b9defa652b0c.
- Commit de ajuste de aserciones: 05b0d4ec7c0d0244fc4ebd125fa8f74622d65e3d.
- Código examinado: src/nexo/core/continuity-store-internal.mjs, blob 129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7.
- Suite focal existente: tests/nexo/continuity-store.test.mjs, blob 5c622a3c3bd95ba996b57e7ee7037f43e33f06da.

### Resultados observados (no mezclar snapshots)

**Checkout aa7c81a1... antes del pull:**
- node scratch/ncs/b2-lock-release-successor-race.test.mjs → PASS.
- node tests/nexo/continuity-store.test.mjs → OK.
- git status --short → ?? package-lock.json (untracked; no tocar).
- Estos resultados pertenecen al checkout previo, no deben presentarse como ejecuciones exact-SHA sobre 05b0d4ec.

**Fast-forward del usuario:**
- git pull --ff-only origin ncs-m0-b2-lock-release-race-reproduction-2026-12-22
- Actualización aa7c81a1..05b0d4ec; se añadió solo el probe scratch de pre-delete swap.

**Checkout 05b0d4ec... después del pull:**
- node scratch/ncs/b2-lock-release-predelete-swap.test.mjs → AssertionError esperado del probe: actual undefined, expected B-successor-token, línea 62.
- Entorno: Codespaces, Node v24.22.2.
- Interpretación: el owner de B desapareció después de que A leyó/validó el token y antes de que A ejecute su primer rm por lockPath. La prueba usa createNexoContinuityStoreInternal() real y filesystem temporal/inyección de fsModule.
- El FAIL es el resultado diagnóstico esperado que demuestra la brecha; no es una regresión accidental de la suite principal ni evidencia de que el arreglo ya exista.

### Dos carreras B2 distintas — no confundir

1. §19/§19.1: A realiza un primer rm que elimina su lock y después devuelve error ambiguo; B crea el lock sucesor; el retry/segundo rm de A borra B. El probe scratch correspondiente y la suite principal pasaron en aa7c81a1 antes del pull, pero eso solo cubre esa intercalación.
2. §19.2: A lee y valida owner A; el directorio se sustituye por owner B antes del primer rm; A borra B por nombre de ruta. Esta segunda carrera se reprodujo en el módulo real y el probe falló en la aserción que exige que B sobreviva.

La corrección anterior (eliminar el segundo borrado destructivo tras error ambiguo) no resuelve la segunda carrera. No concluir que B2 está arreglado porque el probe anterior y la suite principal pasan.

### Diagnóstico reutilizable

La validación de token y el borrado por ruta no son atómicos ni están vinculados a una identidad estable del objeto. No es aceptable añadir otra lectura de token seguida de rm: conserva la ventana TOCTOU. No inferir que rename/rmdir/stat/fstat/inode checks o fencing token de aplicación resuelven compare-and-delete por sí solos.

La matriz de mecanismos y límites ya existe en BUILD §4–6 y no debe rehacerse:
- dirfd/openat2: candidato de resolución, sujeto a disponibilidad/binding real.
- flock/fcntl/OFD: candidatos de admisión viva, no cuarentena ni fencing universal.
- almacén transaccional independiente: candidato para estado durable BLOCKED.
- Ningún mecanismo está seleccionado.

En la conversación del 25-12 se mencionó flock sobre archivo persistente como hipótesis de investigación, no decisión. Node core no ofrece API flock portable directa; hay que evaluar helper/proceso nativo, semántica del filesystem R1 y resistencia al reemplazo del archivo. El usuario todavía no ejecuta en Termux command -v flock ni flock --version. No instalar paquetes ni tocar el dispositivo.

### Instrucciones obligatorias para el siguiente chat

1. Leer NEXO_NCS/STATUS.md, seguir la navegación canónica indicada allí, leer este handoff y luego BUILD §4–6 y §19–19.2. Respetar OPERATIONS/NON_REPETITION_PROTOCOL.md.
2. Revalidar HEAD remoto y blobs relevantes antes de cualquier conclusión. No asumir que 05b0d4ec sigue siendo HEAD si la rama avanzó.
3. No repetir el harness source-equivalent §19.
4. No repetir b2-lock-release-successor-race.test.mjs ni tests/nexo/continuity-store.test.mjs mientras no cambien los blobs/implementación que motivaron sus resultados.
5. No repetir b2-lock-release-predelete-swap.test.mjs mientras implementación y blob sigan iguales; ya reprodujo el defecto en el módulo real.
6. No corregir src/, mover probes a tests/nexo/, tocar workflows/package scripts/Core/stores reales/R1/Termux ni promover B2/B3. El alcance inmediato es investigación read-only y diseño verificable de primitiva; cualquier implementación requiere autorización específica y revisión independiente.
7. Si el propietario decide comprobar el entorno R1, solicitar como única acción de terminal: command -v flock; flock --version. No instalar util-linux ni ningún paquete sin decisión explícita. La presencia del binario no prueba la seguridad del protocolo.
8. Antes de proponer un candidato, demostrar formalmente qué objeto/descriptor queda bloqueado, quién puede reemplazar nombres, cuándo se libera el lock, qué pasa con crash/SIGKILL, procesos vivos suspendidos, Android/Termux y filesystem objetivo; separar admisión viva de estado durable BLOCKED/fencing.
9. No ejecutar npm test ni workflows amplios como sustituto de la prueba focalizada; no hay CI exact-SHA acreditada para el probe 05b0d4ec.
10. Conservar el archivo local no rastreado package-lock.json: último estado conocido antes del pull fue ?? package-lock.json. El usuario no mostró un status posterior. No agregar, borrar ni modificarlo.

### Estado que no debe promoverse

- B2/O4: UNKNOWN / BLOCKING.
- B3/O1/O2/O5: GAP / UNKNOWN.
- B2+B3 y P07-C: UNKNOWN / BLOCKING.
- P05: OPEN; P09/O7: OPEN/UNKNOWN; M0: INCOMPLETE.
- authorization: NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP.
- No hay mecanismo seleccionado; no hay permiso inferido para implementar uno.

---

## 10. Checkpoint de continuidad — adaptador Chronicle, matriz A–E y evidencia CI (2026-12-28)

Leer primero el STATUS de la rama `ncs-m0-claude-adversarial-audit-2026-12-28` y el expediente `NEXO_NCS/BUILD/NCS_M0_CLAUDE_ADVERSARIAL_CLOSURE_AUDIT_2026-12-28.md` §11, sobre base inspeccionada `1f7bc8e41e96632f8639208e189f35bfb933c020`. Dueño autorizó incorporación documental exclusivamente. No repetir adaptador/chain A–E, búsquedas de CI histórico, prueba B2 ni comparaciones de blobs mientras no cambien; los resultados y SHA están en §11. W-N6 es una brecha de integridad de evidencia condicionada al escritor hostil, no una ejecución de efecto protegido. Siguiente frontera: definir compatibilidad entre actor mismo UID y R1 histórico, reconciliando D-RB, P05/P07-C, P08/P09 y ancla externa sin seleccionar mecanismo. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; gates sin cambio. No ejecución ni implementación.

---

## 11. Checkpoint — alcance de amenaza T-TERMUX vs T-MED (2026-12-28)

Leer `NEXO_NCS/BUILD/NCS_M0_CLAUDE_ADVERSARIAL_CLOSURE_AUDIT_2026-12-28.md` §12 y delta correspondiente de STATUS. Se verificaron ratificaciones A-01/A-08/A-06/A-04, D-RB, P08/P09 y evidencia R1 histórica desde ramas con HEAD fijado. No reabrir ni repetir auditoría §10–11, ACA-1, T02, captura R1 o B2. R1 histórico excluye malicioso de mismo UID y conserva A-08 A; la investigación de la amenaza no altera esa decisión. TH-01 pendiente: A conservar R1, B exigir T-TERMUX y evaluar frontera local/offline (recomendación consultiva), C exigir T-MED más fuerte. F-TH-01…08 son obligaciones propuestas y no gates oficiales. Siguiente acción: registrar disposición explícita del propietario y sólo entonces evaluar viabilidad de frontera bajo alcance elegido, sin seleccionar mecanismo por inferencia. Autorización exclusivamente documental en rama auditoría; M0 INCOMPLETE y protected effects STOP.

---

## 12. Decisión TH-01 B ratificada — continuidad (2026-12-28)

El propietario ratificó B («De acuerdo avanzamos con B»); leer primero expediente NCS_M0_CLAUDE_ADVERSARIAL_CLOSURE_AUDIT_2026-12-28.md §13, §12.6 y STATUS. Objetivo de cierre M0 incluye T-TERMUX y evaluación de frontera independiente local/offline. No ratificar T-MED, OS/root, A-08 B completa ni mecanismo; no código, ejecución, dispositivo, gates, main, REC, ancla, rollback ni efectos protegidos. Conservar R1 histórico y ratificaciones previas en sus límites; no repetir auditorías o captura. Siguiente: investigación documental de viabilidad de frontera y oráculos F-TH-01…08, M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP.

---

## 13. Checkpoint — delta de viabilidad TH-01 B (2026-12-28)

Base exacta `e637796afc4d58bad3d30eba72f4dc03cfc1c25d`. Leer STATUS delta más reciente y expediente NCS_M0_CLAUDE_ADVERSARIAL_CLOSURE_AUDIT_2026-12-28.md §14 (tabla exacta de 24 blobs, fuentes primarias, corte de autoridad y etapas H0–H4). Host Android Node ya investigado en octubre: no reabrir comparación de motores sin delta; Javet Node permanece candidato no elegido, sin descarga o prueba. M1 no autoritativo no debe mezclarse con dominio titular. Cinco raíces actuales alcanzan 24 módulos y seis Node builtins en inventario textual acotado; no atribuir cobertura P09 ni compatibilidad R1. Termux cliente no confiable, dominio distinto candidato debe excluir escrituras y sustitución de código, validar entradas y controlar causalidad/estado/admisión/publicación. No confundir separar UID con satisfacer B2/B3 o anti-rollback. Propuesta siguiente: solicitar autorización expresa para diseño documental H0 y oráculos H1–H3 de prueba no operativa con fixtures, conciliación A-01; NO implementar/ejecutar/instalar ni migrar/commissioning. No repetir §§10–13, captura R1, ACA-1, T02, P07 V2.3; recalcular grafo sólo ante cambio de blobs. Estado: M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP; todos los gates conservan estado.

---

## 14. Checkpoint — protocolo documental LAB-TH-P0/P1 (2026-12-28)

Base remota `b9e6e20f534030c8bb815bf2739d1a9f9058442f`; autorización sólo de diseño documental recibida. Leer expediente NCS_M0_CLAUDE_ADVERSARIAL_CLOSURE_AUDIT_2026-12-28.md §15 y STATUS delta vigente. P0 plataforma separado de P1 Core/host. P0 es fixture experimental A0 distinto de Termux T0, sin MED/SUP real, sin IPC general ni Core/M1/stores; diez casos P0-00…09 NOT-RUN, criterio LAB-PASS limitado, evidencia del intento directa independiente de T0 aún UNKNOWN. No equivaler readback intacto a prevención ni instancia sin IPC a nueva A-01. H0/H1/H2/H3 requisitos documentales, no cumplidos materialmente. P1 ocho suites candidatas por blob sin ejecución/autorización; no repetir inventario estático de §14 salvo cambios. Recomendación siguiente: decisión expresa de preparación de implementación mínima P0 en rama laboratorio identificada, archivos aislados/revisión, sin builds/CI/tests/instalación/dispositivo/keys/NCS datos/CORE/M1/main/gates. No repetir §§10–15, octubre, ACA-1/T02/P07 V2.3/D-RB, captura R1 ni rescatar estado histórico por bootstrap. Mantener TH-01 B objetivo ratificado; M0 INCOMPLETE, authorization NOT_EVALUATED, protected effects STOP, UNKNOWN-STOP. No experimentar sin nuevos permisos por fase.

---

## 15. Checkpoint laboratorio — P0 fuente preparada (2026-12-28)

Rama `ncs-m0-th01-b-p0-lab-source-2026-12-28`, base exacta `47c0bee21ab140dc08de4d0588e2c1d59b4d5497`; ver STATUS delta y expediente auditoría §16. Cinco archivos bajo `NEXO_NCS/LAB/TH01_B_P0_ANDROID/`, hashes en §16; leer README. Fuente únicamente: package candidato A0 Java, launcher sin autoridad por intent, confirmación local, dos registros sintéticos de creación exclusiva sin reset, relectura y latch por proceso. No Core/M1/Gradle, probe T0, harness ni O0 independiente. Manifest fuente sin permiso y reglas backup; no prueba APK/UID/OS. Ninguna ejecución, compilación, CI, dispositivo, instalación, llaves, datos NCS, promoción gates. P0-00…09 NOT-RUN; P1 pendiente. Revisión independiente de código y método de observación antes de solicitar autorización de receta build aislada. No repetir construcción de fuente si blobs coinciden. Ramas de auditoría y main no deben cambiar; TH-01 B RATIFICADA, viabilidad UNKNOWN, M0 INCOMPLETE, authorization NOT_EVALUATED, protected effects STOP, UNKNOWN-STOP.

---

## 16. Checkpoint laboratorio — revisión adversarial P0 (2026-12-28)

Base fuentes `070e1cee2f71f313b76322bd35ac2bb347916896`; leer STATUS delta y expediente §17, README aviso. P0-R1 incompatibilidad documentada AOSP Android16 QPR2 0771 vs guard no grupo/otros; no medición HyperOS. P0-R2 condicional tras pérdida parcial evento + nuevo proceso permite otra acción local; no explotación T-TERMUX demostrada. P0-R3 oráculo intento independiente UNKNOWN, ComponentCaller sólo caso limitado lanzamiento; no pedir privilegios ni usar salida T0 como prueba. Recomendación exclusiva siguiente: autorizar parche fuente R1/R2 (recinto P0 0700 creado sólo explícito; capacidad de avance volátil vinculada a seed propio, consumida antes de intento y no rearmada), con documentación y review; no build/CI/test/harness/observador/dispositivo/M1/Core/main/gate. CHANGES REQUESTED, P0 no apto para build aún. Código/manifest/reglas sin cambio. No repetir §§10–16, inventario grafo, octubre ni captura R1. Revisión del mismo asistente no independiente. M0 INCOMPLETE, authorization NOT_EVALUATED, protected effects STOP, UNKNOWN-STOP. P0/P1 NOT-RUN.

---

## 17. Checkpoint LAB — parche fuente R1/R2 (2026-12-28)

Base `9d8db008550f5ac2f07c91d442bc71eceeec3447`; ver STATUS delta y expediente §18 (dos pares de blobs), README. Autorización explícita R1/R2 exclusivamente; recinto P0 fijo 0700 creado sólo seed bajo padre Android identificado, no modificar padre ni adoptar root vacío/legacy; identidad padre excluye nlink esperado al crear hijo. Capacidad efímera una vez, vinculada a seed propio de proceso, consumida antes de I/O, no reconstruida en observación/reinicio; seed recargado sólo lectura. P0-R1/R2 corregidos **en fuente candidata y revisados textualmente**, no ejecutados; no prueba compatibilidad ni bypass T0. P0-R3 observador UNKNOWN/BLOCKING, no se tocó; no manifest/permiso/IPC/observer, build, CI, test, dispositivo, NCS/M1/Core/gates/main. P0/P1 NOT-RUN. Siguiente: propuesta/evidencia O0 y revisión independiente de fuente antes de autorización build, no repetir §18 salvo delta. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP.


---

## 18. Checkpoint LAB — preflight O0/R3 y P1 (2026-12-28)

Base `b7f91d120107e038e736aa76fa5bb38bd3c7ddb2`; expediente §19 y STATUS delta. R3 no cerrado: readback intacto no prueba intento; Perfetto syscall Android userdebug, inotify sin identidad, fanotify no privilegiado limitado. Tupla O0 propuesta I/A/P/O/C/W, requiere testigo independiente del actor, correlación objeto y recibo real, controles, ventana; no usar stdout T0 ni bajar §15.5. Control en userdebug sería calibración separada, no evidencia POCO. Scratch del asistente sin KVM/emulator/aapt2 (no inferir sobre Codespace/POCO). P1 ocho blobs exactos iguales §15.6: cinco necesitan subproceso, P1a prioriza continuity-store-public-facade-runtime y continuity-service-options-input-guard (este último lock IO real); P1b continuity-contract fixture/bootstrap test pendiente de revisión; P1c CLI/workers requiere ejecutable real compatible, sin shims. Ambos P1a exigen tmp privado verificado, fs y builtins de test; no ejecutados. No repetir §§10–19 sin delta. Siguiente: confirmar capacidad de testigo y recursos de lab, revisión independiente de parche R1/R2, disposición explícita para receta aislada/criterios de build, no build/instalación/ejecución/CI ni privilegios de oficio. Sólo documentación, sin gate/estado operacional cambiado. TH-01 B RATIFICADA/viabilidad UNKNOWN, R3 BLOCKING/UNKNOWN, R1/R2 source candidate; P0/P1 NOT-RUN; M0 INCOMPLETE, authorization NOT_EVALUATED, protected effects STOP, UNKNOWN-STOP.


---

## 19. Checkpoint LAB — receta candidata & revisión externa (2026-12-28)

Base `7b7dbec716caec9bd56a41e99aa7ab323c7e7989`. Ver §20 y STATUS. Cinco blobs de lab cotejados con árbol, cuatro entradas build. SDK CLI directo (AAPT2 resource-only, javac bytecode candidato 8, d8 min-api33, ZIP APK sin firma, zipalign antes de firma, inspección) reduce necesidad Gradle/Maven/terceros; no build ejecutado. Compile platform 36/Build-Tools 36.0.0 y familia JDK17 sólo candidatos, pins completos/hashes/host/API y versión de APK aún UNKNOWN. Fuente package org.nexo.lab.th01p0 min33 target36, sin versionCode/versionName explícitos; no alterar metadata por inferencia ni actualizar paquete existente. Scratch x86_64 sin JDK compilador/SDK visible/KVM, no concluir sobre Codespace ni POCO. §20.4 lista inspección manifest final/ZIP/DEX, cadena firma e identidad real; §20.5 O0-C1…6 calibración independiente, no ejecución; §20.6 encargo externo exacto para 2 Java + manifest/XML/README, no enviado/auditado. No repetir §§10–20 ni pedir bytes ya recuperados al asistente. Próximo: confirmar recurso para O0 y revisión externa; después disposición explícita para preparar pins y receta ejecutable, no compilar/instalar/firmar/privilegios/CI automáticamente. P0-R1/R2 source candidate, R3 BLOCKING/UNKNOWN, P0/P1 NOT-RUN. TH-01 B RATIFICADA/viabilidad UNKNOWN; M0 INCOMPLETE, authorization NOT_EVALUATED, protected effects STOP, UNKNOWN-STOP. Tres documentos únicamente.


---

## 20. Checkpoint LAB — paquete externo autocontenido (2026-12-28)

Base `7fb1df5a48da2de0f578833e448407cab99ff2ca`. Consultar §21 y `NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/NCS_M0_TH01B_P0_R1_R2_REVIEW_PACKET_2026-12-28.md`. Cinco blobs fuente/README completos, SHA-1 Git de contenido recalculado y cotejado (5/5), SHA-256 y conteo bytes/líneas. Encargo estático R1/R2, R3/O0 e inspección de APK, contrato §§15.2–15.5; contexto previo separado. Entregar único paquete al auditor externo elegido por propietario; si hay faltante solicitar exclusivamente anexo identificado B1–B5. **No enviado ni recibido informe**, no atribuir auditoría externa al mismo asistente que preparó paquete. Siguiente: adjudicar respuesta por blob/línea y modelo, no repetir módulos/Chronicle/estudios previos ni editar fuente, compilar o intervenir dispositivo por inferencia. R3 BLOCKING/UNKNOWN, R1/R2 source candidate, P0/P1 NOT-RUN, M0 INCOMPLETE, authorization NOT_EVALUATED, protected effects STOP, UNKNOWN-STOP. 


---

## 21. Checkpoint — P1a preflight de seguridad sin ejecución (2026-12-28)

Base `cfc851a17cb7d2d153e35d6026ee6d4b9be765a2`, §22, STATUS. Dos tests exactos por SHA, grafo léxico union 16 archivos (14 prod + 2 tests), P1a-1 9 prod, P1a-2 14 prod, ambos 8 Node builtins. contracts.mjs TextEncoder top-level; reexport bootstrap-contract del service se evalúa sin llamada (no bootstrap-internal). P1a-1 no invoca load/commit; P1a-2 última opción válida nominalmente crea owner lock/abre ruta ausente/relee y libera. E2 condicional: ENOENT/ENOTDIR en adquisición mapea al mismo INITIAL_STATE_UNKNOWN antes del read; access ausente y force rm no prueban camino. E1 limpieza sin inventario, E3 carga no cobertura, E4 tmp/configuración/verificación de recinto. Exigir host y bundle exactos, tmp privado/parent identidad, evidencia fuera de cleanup y settlement real, controles de I/O independientes, sin shims/test edit, no PASS por stdout. No confundir humo de host con aislamiento POCO. No repetir §14/19/22 sin delta. P0-R3 BLOCKING/UNKNOWN, revisión externa R1/R2 aún sin dictamen (paquete §21), P0/P1 NOT-RUN, M0 INCOMPLETE, authorization NOT_EVALUATED, protected effects STOP, UNKNOWN-STOP. Siguiente: adjudicar informe externo o preflight de host acotado con permiso; no ejecutar, compilar, firmar, cambiar permisos ni código.


---

## 22. Checkpoint — contraste Javet candidato, sólo fuente y docs (2026-12-28)

Base `8ba377de4145b33687e45f5fbfc05393c0e9a8ea`, expediente §23. Tag 6.0.5 exacto commit `3e341887da8272f465efd58288f41c5fd8a927e9`, tree `9692c403ca4b2514435cdc80efdd4591bffa68c3`, release API publicada 13-dic y GitHub verified, 15 Java públicos cotejados. AAR/POM/ABI/huellas no verificados, no descargar/build. HJ1 fuente upstream tests builtins toleran excepción ModuleWrap; default resolver no relativos sin custom; true requiere loader Node real, no mezclar Javet compile/Node, require ESM no TLA. HJ2 setResourceName catch Throwable sólo log después de cambios parciales cwd/require; HJ3 flags global sellado tras primer runtime, no pool snapshots; HJ4 await boolean tareas no fulfillment, preservar promesa/finally; HJ5 FAQ cierre callbacks/crash, no purge/abort como PASS. Controles J1…J5 diseño documental. No reabrir comparación motores, no seleccionar Javet ni integrar en A0. P1a §22 16 blobs, HJ1…5 gaps deben acreditarse antes de P1a. R3 BLOCKING/UNKNOWN; paquete auditor externo §21 pendiente respuesta, sin nuevo dictamen. M0 INCOMPLETE, authorization NOT_EVALUATED, protected effects STOP, UNKNOWN-STOP; P0/P1 NOT-RUN. Sólo documentos.

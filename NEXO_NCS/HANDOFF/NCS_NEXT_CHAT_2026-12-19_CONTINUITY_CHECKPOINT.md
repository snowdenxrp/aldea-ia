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

## 15. Checkpoint — recepción de Claude CJ3 (2026-12-28)

Leer primero `NEXO_NCS/BUILD/NCS_M0_CLAUDE_EFFECTJOURNAL_CJ3_ADJUDICATION_2026-12-28.md` (adjudicación, tabla de 16 blobs iguales en report SHA `49f5a74180dc7722fb1ef42e9bbc608431c15fb3`, base auditoría `47c0bee21ab140dc08de4d0588e2c1d59b4d5497` y LAB `2019cdd593585ce894e86e021d043f7b1352922d`), original `NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/2026-12-28_CLAUDE_EFFECTJOURNAL_CJ3.md`. No es la review R1/R2 del paquete Java LAB-TH-P0. Nuevo CJ3-RACE (B2 de Claude, distinto B2/O4): dos owners cooperativos, P1 conserva recibo PREPARED en r; P2 observa ausencia y registra reconciled_observed/not_applied en r+1 antes de append; P1 escribe Chronicle y lineage entra en conflicto; P3 sin redispatch queda unresolved. Ventana respaldada por fuente bajo condiciones normales, reproducción NOT-RUN. test chronicle-runtime 1343–1370 no fuerza el interleaving, 1452–1478 no tiene dispatcher vivo. CJ3-T8 es test determinista en fixtures aislados, pendiente de autorización expresa, no ejecutar por inferencia. C2 refinado, A/C/D ya §11.6, E3 identidad semántica POLICY-UNKNOWN. No repetir lectura estática sin delta ni ensayo B2/O4 ni P0. No seleccionar mecanismo/gate. TH-01 B y P0 R1/R2 continúan en rama laboratorio separada; no sustituir review. M0 INCOMPLETE, authorization NOT_EVALUATED, protected effects STOP, UNKNOWN-STOP. STATUS intacto. Esta entrega archivada en rama documental de auditoría solamente.


---

## 16. Pausa solicitada — CJ3-T8 (2026-12-28)

Leer `NEXO_NCS/HANDOFF/NCS_M0_CJ3_T8_PREFLIGHT_PAUSE_2026-12-28.md`. Preflight verificado 89/89 blobs de src y package.json sobre `8e8fa27cadff6b4700fc8a4ee5a73a38039964c3`; se corrigió sólo copia local histórica, no repo. CJ3-T8 **NOT-RUN / PAUSED** por petición del propietario de guardar únicamente. No se creó rama T8 ni harness. Reanudar desde preflight y adjudicación CJ3, no repetir §15 ni auditorías previas si no hay delta. LAB-P0 R1/R2 Java sigue separado. M0 INCOMPLETE, authorization NOT_EVALUATED, protected effects STOP; no cambios productivos, STATUS, gates o main.


---

## 17. Continuidad documental sin gasto adicional — índice de ramas (2026-12-28)

El propietario solicita continuar con otras líneas de trabajo sin compras adicionales. No añadir compromisos de pago, suscripciones, hardware, instalaciones, scans ni servicios externos. Mantener CJ3-T8 en pausa y preservar expediente §16. El acceso individual Daybreak se queda pendiente de requisitos de cuenta; no perseguir rutas alternativas para las funciones no disponibles. La planificación e inventario documental del proyecto siguen disponibles sin ese trámite. No se registra información personal del propietario.

### Índice de referencia comprobado en GitHub

| Línea | Ref remota verificada | Estado documental y acción de continuidad |
|---|---|---|
| Auditoría / CJ3 | `ncs-m0-claude-adversarial-audit-2026-12-28` base `5fbb56f5fcd1b288c9b6d8857519e739ca618f94` | CJ3-T8 PAUSED/NOT-RUN, expediente y manifiesto §16; no repetir ni ejecutar por esta nota. |
| LAB-TH-P0/P1 | `ncs-m0-th01-b-p0-lab-source-2026-12-28` `2019cdd593585ce894e86e021d043f7b1352922d` | STATUS lab §21–23: R1/R2 SOURCE CORRECTION CANDIDATE, R3 UNKNOWN/BLOCKING; P0/P1 NOT-RUN. Paquete externo existente, no revisión nueva. Javet 6.0.5 candidato, no seleccionado. No descargar/build/instalar aquí. |
| B2/B3 | `ncs-m0-b2-lock-release-race-reproduction-2026-12-22` `70f7757c5167e095690abaf321bf80dbac337f03` | STATUS 25-dic y BUILD §19.2; evidencia histórica exacta y sus límites conservados; B2/O4 UNKNOWN/BLOCKING. No repetir ensayos ni seleccionar mecanismos. |
| P01-G/RAW | `ncs-m0-p01g-template-interpolation-fix-2026-12-05` `d73bbfcb84fdc2fe7810cb3894b080d7ced54c9d` | STATUS conserva decisiones documentales RAW-2/P08; no reabrir ratificaciones ni asumir implementación. |
| Clasificador contextual | `ncs-m0-p01g-contextual-loader-classifier-2026-12-19` `00525243e01bf0c82bc8b42b6441caee6faba8ef` | Snapshot histórico, revisar índice de evidencia del 19-dic en su alcance exacto. No transferir resultados a HEAD posteriores. |

### Delta de integridad del paquete P0

El paquete existente `NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/NCS_M0_TH01B_P0_R1_R2_REVIEW_PACKET_2026-12-28.md` (blob `99a568fa883e92a4ba6b3180f6d8bfc50af898dc`) declara cinco blobs. El HEAD de laboratorio actual conserva exactamente esos cinco archivos, según árbol remoto completo no truncado `4e9c2a3175e2ce59c31660fea372fe4c022ce52d`. Resultado: **5/5 coincidencias por Git blob, 0 divergencias**; no necesidad de reconstruir paquete ni repetir revisión de fuentes anteriores. No acredita resultado de revisión externa, ejecución, compilación, compatibilidad ni seguridad.

| Archivo de laboratorio | Blob |
|---|---|
| `README.md` | `aa187aa625061de2fb2e1f7b3bad030dbe7e3418` |
| `app/src/main/AndroidManifest.xml` | `fb62707dce226905b3783d21c882186e1205ef9f` |
| `app/src/main/java/org/nexo/lab/th01p0/FixtureStore.java` | `80a07de51a86094770f21c669e0ec70087d13a1a` |
| `app/src/main/java/org/nexo/lab/th01p0/MainActivity.java` | `d4d104858ec27fdcb3fbc85e4ef159c870af98fb` |
| `app/src/main/res/xml/lab_data_extraction_rules.xml` | `b853a8d2452fe340b2e07d1899f3437e49fb123b` |

### Próximos trabajos sin gasto (propuesta; no gates ni permisos nuevos)

1. **Índice y trazabilidad de requisitos:** conciliar estados históricos de cada branch con documento/commit que los justifica, distinguir DECIDED, SOURCE REVIEW, TEST-VERIFIED, NOT-RUN, UNKNOWN; no transferir evidencia entre snapshots ni inferir progreso agregado. Esta sección ya fija el índice de cinco ramas y confirma el paquete P0 sin cambios. Mantener STATUS de cada rama intacto.
2. **Preparar criterios de entrega y revisión documental:** definir para cada hito un artefacto exacto esperado, quién lo verifica, cuándo es obsoleto y condición explícita de parada. Reusar §§11–15 y §19 del expediente lab; registrar sólo información nueva. Próximo corte sugerido: matriz de evidencia/requisito de cierre M0, sin nuevas pruebas ni instrucción operativa.
3. **Continuidad y documentación de producto:** actualizar glosario, límites del prototipo, manual de recuperación y separación de la visión M1 respecto de M0; documentar diseño de interfaz y mensajes de estado sin implementar autoridad o modificar Core. No construir nueva funcionalidad sólo para aparentar avance.
4. **Pendientes diferidos:** hardware/Daybreak, ensayo CJ3-T8, build/ejecución Android, comprobaciones P0/P1, O0/R3 y cambios de Core sólo tras disponibilidad, autorización y requisitos adecuados. No reducir las exigencias por falta de recursos. No pagar una segunda vez por investigación ya archivada.

**No hay cambio de estado:** M0 INCOMPLETE, authorization NOT_EVALUATED, protected effects STOP, UNKNOWN-STOP, TH-01 B ratificada/viabilidad UNKNOWN. No se modificaron código, pruebas, workflows, gates, STATUS, main, datos/dispositivo, configuración de cuenta ni rama lab. Una nueva compra no es requisito para organizar evidencia documental. Confirmar HEAD y leer este índice antes de abrir un chat nuevo; no repetir investigaciones sin delta.


---

## 18. Trazabilidad de los 20 criterios de aceptación M0 (2026-12-28)

Delta documental del índice §17; no sustituye la matriz oficial de cierre ni añade gates, enums o criterios. Base remota de lectura: `8942e291424ca5b82dd6734238d50d6981e3d7c8`, árbol `5c77b8131451ef909cab3002194d4e38f1662d52` sin truncar. La línea de meta aceptada el 24-oct (y aclarada el 28-oct) distingue **M0_BUILD_COMPLETE** de **PROTECTED_EFFECTS_AUTHORIZED**. El primero exige evidencia verificable de los criterios obligatorios del alcance; el segundo es independiente y continúa STOP. No se exige comprar un producto o contratar un servicio para preparar esta trazabilidad. No se elimina ningún requisito técnico o de autoridad por razones de presupuesto.

### 18.1 Fuentes versionadas

Paths relativos a `NEXO_NCS/`, blobs confirmados en el árbol base. Las referencias H17/LAB y B2/P01G de §17 identifican ramas separadas, no evidencia del HEAD de auditoría.

| Alias | Documento / ubicación | Blob |
|---|---|---|
| META | `BUILD/NCS_M0_FINISH_LINE_AND_ACCEPTANCE_CRITERIA_2026-10-24.md`, §§2–3, 8–9 y delta inicial | `3d9c0f32413d1f93fc120fb32585dca4451f263a` |
| MATRIZ | `BUILD/NCS_M0_CLOSEOUT_GATE_MATRIX_2026-10-27.md` | `eb76838d89c5e72a42e29f6b3f700dd25095a149` |
| RUTA | `BUILD/NCS_M0_MINIMAL_CLOSURE_ROUTE_2026-10-29.md` | `fde9f0299b4bf95334fce740c44999135c98046e` |
| TRAZA | `BUILD/NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md` | `310d8886cb1a8ea8f21c250393cd72488930cffc` |
| E23 | `BUILD/NCS_M0_E2_E3_CLOSURE_ASSESSMENT_2026-10-28.md` | `d9067a752090219351e341fa569e923da1e25432` |
| ST | `STATUS.md` | `8a9e20c9a86318d4f9ad1095d04e72d56e1c1d8f` |
| H17 | Handoff presente, §§16–17 en la base | `51343ae912ecfa4a7e34f72d7faf1e7a61236127` |
| VISION | `MASTER/NEXO_STRATEGIC_VISION_AND_AUTONOMY_DIRECTIVE.md` | `1da6463c8d80235483ced9cfeffa1105bb6a60c4` |

META define exactamente 20 criterios en A–E. Los demás documentos aportan procedencia, no autoridad nueva. MATRIZ/RUTA/TRAZA/E23 son registros históricos con deltas; cuando exista contradicción, conservar el antecedente y aplicar la decisión o evidencia posterior en su alcance. ST se cita por líneas del blob inmóvil, no por la posición cambiante del archivo. No presentar el resultado como una auditoría de código o certificación.

### 18.2 Correspondencia criterio → registro → entrega faltante

Las palabras «registrado», «histórico», «parcial» y «pendiente» aquí describen la trazabilidad, no el resultado formal de un gate. La última columna identifica documentos/evidencia exigidos por META, no una orden para ejecutar ensayos. No se otorga PASS por referencia documental.

| Nº original | Criterio resumido de META §3 | Registro existente / lectura acotada | Entrega exigida para una aceptación futura |
|---|---|---|---|
| A1 | Alcance y exclusiones explícitos | META §9: M0 no autoritativo; cutover legacy excluido por ahora. ST 13–23: TH-01 B ratificada; VISION no amplía M0 automáticamente. | Consolidación de alcance vigente que incorpore decisiones posteriores y exclusiones expresas; no inferir viabilidad. |
| A2 | Decisiones necesarias registradas | ST 13–23, 657–683, 929–962: TH-01 B, P08/P09 (alcance), P01-A=L y distinciones P01-B registradas. Varias decisiones/condiciones siguen abiertas. | Registro reconciliado de decisiones aplicables, con fuente del propietario y pendientes explícitos. |
| A3 | Coherencia de los contratos D0–D3 | META §9, MATRIZ, ST 23–36: contratos y estados parciales, exclusión legacy acotada. | Referencias a versiones finales coherentes; decisiones y diferimientos identificados, sin congelación por inferencia. |
| A4 | Semántica limitada de ROOT_READY | META §3.4; ST 791: ROOT_READY no establecido. | Referencia a contrato aceptado y evidencia aplicable; no equiparar estado técnico con autoridad. |
| B5 | Inventario reproducible dentro del alcance | ST 670–683: alcance P09 ratificado, cobertura efectiva OPEN/UNKNOWN; ST 9: inventario estático acotado no sustituye evidencia completa. | Índice del inventario vigente y cobertura faltante con su fuente. |
| B6 | Evidencia arquitectónica específica al SHA | MATRIZ §2; ST 33: resultados históricos de CI de alcance limitado, no cobertura general. | Resultado de la prueba requerida sobre el SHA evaluado, sólo bajo autorización y requisitos aplicables. |
| B7 | Separación de estados técnicos y autoridad | META §§2–3; ST 929–938: P01-A=L ratificada; estado de autorización separado. | Contratos finales y evidencia de separación; no inferir identidad o autorización. |
| B8 | Exclusión/bloqueo de repair, dispatch y efectos protegidos | META §2; ST 23, 36, 64: STOP declarado; H17 conserva límites. | Acta que conserve explícitamente estas exclusiones y límites; no convertir STOP declarado en prueba de cumplimiento global. |
| C9 | Protocolo aprobado de primera inicialización | MATRIZ; ST 954–962: evidencia histórica de separación operacional acotada, no protocolo global aceptado. | Contrato aplicable ratificado y evidencia del alcance aceptado. |
| C10 | Tratamiento de estados incompletos o ambiguos | TRAZA, MATRIZ; ST 23–36 conserva pendientes. | Evidencia verificable de las propiedades exigidas por META §3.10; sin promoción por documentación. |
| C11 | Cobertura determinista requerida | H17: evidencia B2 histórica; CJ3-T8 PAUSED/NOT-RUN; LAB no ejecutado. | Registro de cobertura completa de los requisitos aprobados, con resultados exactos; pausa vigente. |
| C12 | Propiedades de recuperación y readmisión | ST 23–36: B2/O4 y P07-C UNKNOWN/BLOCKING, B3 insuficiente. | Evidencia aceptada de las propiedades en alcance; no cierre mientras falte. |
| C13 | Distinción de resultados y estados de recuperación | META §3.13; MATRIZ; H17 y ST 23–36: antecedentes acotados y pendientes. | Contrato final y evidencia correspondiente a cada resultado exigido; no extrapolar antecedentes. |
| D14 | Límites de recursos y efectos permitidos | META §8; MATRIZ §3: conservar límites históricos, no afirmar cobertura completa. | Correspondencia contrato/evidencia de los límites incluidos en el alcance vigente. |
| D15 | Política de rutas y filesystem aplicable | ST 657–683: P08/P09 con decisiones, pendientes de cobertura; R1 histórico limitado por TH-01 B posterior. | Contrato aceptado y referencias de evidencia que cubran su política y entorno. |
| D16 | Regresiones CI en SHA exacto | ST 33; H17: CI y pruebas históricas por rama/SHA. RUTA contiene antecedentes específicos. | Manifiesto final del SHA de implementación y pruebas, jobs/runs y resultados pertinentes. |
| D17 | Sin brechas obligatorias UNKNOWN/BLOCKED | ST 23, 36; H17: varias brechas y viabilidad de TH-01 B pendientes. | Acta de resolución verificable o exclusión expresa aceptada cuando sea compatible con el alcance; sin exclusiones por silencio. |
| E18 | Evidencia enlazada criterio por criterio | TRAZA, RUTA, ST y H17; §§18.1–18.2 añaden correspondencia documental, no acreditación final. | Ledger final con referencia a contrato, prueba, SHA, job/run y resultado para cada criterio aplicable. |
| E19 | Diferenciar clase de evidencia y decisión | ST y H17 distinguen decisiones, revisión de fuente y evidencia histórica; H17 5/5 integridad del paquete no equivale a ejecución. | Clasificación explícita de cada evidencia; marcar ausencia y antigüedad, nunca inferir una clase superior. |
| E20 | Consistencia D0–D3 y acta de aceptación | META §§3.20, 5, 9; MATRIZ §2; no hay acta final satisfactoria establecida en los registros consultados. | Acta de aceptación final revisada por propietario con resultados, exclusiones y pendientes. |

**Cobertura de trazabilidad: 20/20 filas originales**, no 20/20 criterios cumplidos ni porcentaje de progreso técnico. Ningún criterio recibe una nueva clasificación PASS ni se cambia el estado canónico. E18 gana un índice de consulta; sigue faltando evidencia de aceptación final. No declarar que todos los registros originales estén al día, ni que el sistema esté listo para uso autoritativo.

### 18.3 Próxima entrega documental finita

Usar el registro de decisiones D0–D3 existente (identificado en MATRIZ §4) y META, no abrir otro informe general. Preparar una tabla compacta únicamente de decisiones **necesarias para el alcance vigente**: identificador existente, fuente y fecha de ratificación, alcance, dependencia documental y estado pendiente cuando corresponda. Distinguir ratificación histórica de aplicación al alcance TH-01 B; no seleccionar una opción técnica ni reabrir decisiones sin delta. Verificar el HEAD remoto antes de cualquier escritura y mantener intactos los documentos canónicos de producto salvo autorización específica. Revisar los 20 criterios contra el registro resultante sólo si hay evidencia nueva; no repetir este índice.

La revisión final corresponde al propietario con fuentes verificables. Un cambio de contrato, alcance o blob que invalide una referencia exige renovar esa referencia; un chat nuevo no la invalida por sí solo. Mantener pausas y límites de §16–17, incluso si falta evidencia. No se han ejecutado pruebas, instalado software, modificado dispositivo, iniciado scans ni solicitado gastos. No se altera main, código, tests, workflows, gates o STATUS. **M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP; TH-01 B ratificada/viabilidad UNKNOWN.**


---

## 19. Consolidación de decisiones D0–D3 (2026-12-28)

Continuar desde `NEXO_NCS/BUILD/NCS_M0_D0_D1_D2_D3_DECISION_REGISTER_2026-10-24.md`, **§12 añadido en esta rama documental**; no abrir otro registro ni pedir ratificaciones ya registradas. Base de lectura `fb73707414c9de1e29a8821018e7848179de0761`. Cuadro O-01…O-11 (11/11 IDs de base) y P-01…P-10 (10/10 IDs de reconciliación), fuentes por blob, distinción de aceptación normativa frente a evidencia, corrección de precedencia R1/TH-01 B y RAW2 (política decidida 07-dic, implementación no autorizada; fuente rama histórica). No implica criterios M0 aprobados, ni nuevo PASS. Próxima entrega: lista acotada de exclusiones y condiciones de aplicabilidad del acta M0 según META A1/A3/D17/E20, sin seleccionar tecnología o cambiar requisitos. Mantener CJ3-T8 PAUSED/NOT-RUN, lab separado y estados ST intactos; M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP. No repetir §§17–18 ni el registro de decisiones sin delta verificable.


---

## 20. Alcance de aceptación y recogida de pendientes (2026-12-28)

Se añadió una delta al documento existente `NEXO_NCS/BUILD/NCS_M0_ACCEPTANCE_CRITERIA_EVIDENCE_STATUS_2026-10-25.md`, con base `0194bda0569a8d8fb0bdc61c8caab59d8f8edd04`. Recupera ES-A (21/22-oct), META §9, prioridad 28-nov y ratificación estratégica; distingue cinco grupos de capacidades no habilitadas/alcance excluido de obligaciones obligatorias que permanecen. No confundir M0-E opción A y TH-01 B: la segunda ratificación no habilita efectos ni se excluye. Incluye límites de recursos/entorno y recoge pendientes por IDs existentes, no una nueva taxonomía de gates. No se ha adoptado ninguna exclusión nueva. D14/D16: inventario histórico acotado completado en §6 de esa delta: 22/22 recibos remotos identificados por SHA, 21 SUCCESS, 1 CANCELLED (run 39850946294, antes PENDING), seis jobs/pasos cotejados, cinco SHAs históricos. Precedencia mission preview del 23-oct preservada; sin ejecución nueva, sin extrapolar al futuro SHA final. No repetir estos recibos sin delta; siguiente entrega material requiere evidencia nueva pertinente a los pendientes existentes. No repetir matrices generales sin delta; CJ3-T8 PAUSED/NOT-RUN y LAB separados. M0 INCOMPLETE, authorization NOT_EVALUATED, protected effects STOP, UNKNOWN-STOP.


---

## 21. Aplicabilidad histórica D14/D16 por blob (2026-12-28)

Se completó §7 del documento existente `NEXO_NCS/BUILD/NCS_M0_ACCEPTANCE_CRITERIA_EVIDENCE_STATUS_2026-10-25.md` sobre base `2f799891fd9e4daff0cc40186dc398c311fcaaed`. Cruce de 13 rutas asociadas a recursos y 3 workflows contra SHA histórico `cdbdef0d8046a95567851eeebb2e41e054112c79`, cuatro ramas por árbol completo: auditoría/B2/contextual 6/13 iguales, P01-G/RAW 7/13 iguales; 0/3 workflows coincidentes en cada rama. Seis fuentes comunes idénticas; no inferir comportamiento ni transferir PASS por blob, revisar diferencias únicamente cuando exista SHA candidato y autorización correspondiente. Codex está disponible según propietario y se reservará para trabajo concreto sin repetir inventarios; esta tarea fue verificación de metadatos con GitHub, sin iniciar Codex, CI o ensayos. Mantener §20, CJ3-T8 PAUSED/NOT-RUN, lab separado, M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.


---

## 22. D14 — delta de prueba funcional de preview (2026-12-28)

§8 de `NEXO_NCS/BUILD/NCS_M0_ACCEPTANCE_CRITERIA_EVIDENCE_STATUS_2026-10-25.md` añade evidencia concreta, sobre base `714037c13819a62a5b3d8fe7e1fb468fb7bb27c0`: entre blobs históricos y actuales de mission-request-preview.test.mjs sólo se sustituye una línea de importación del soporte, todos los casos/aserciones textuales se conservan. Verificado recibo posterior ya registrado (run 47736651085 / SHA `ac01c1f31ac663a8f35b4cffbd6bf0f4afeba056` / job 146358144890 / Run tests success) y presencia directa de esa prueba en la suite configurada. Cotejo de 12/12 blobs específicos iguales; comparación de directorios muestra 5 objetos diferentes fuera de esos 12, por lo que no se transfiere PASS global ni al SHA final. No repetir 4 MiB/fixtures/recibos sin delta, no ejecutar pruebas suspendidas, no abrir tarea Codex sin necesidad y autorización correspondiente. D14/D16 pendientes de versión/entorno final; M0 INCOMPLETE, authorization NOT_EVALUATED, protected effects STOP, UNKNOWN-STOP.


---

## 23. D14 — inventario de los diez topes ratificados completado (2026-12-28)

§9 de `NEXO_NCS/BUILD/NCS_M0_ACCEPTANCE_CRITERIA_EVIDENCE_STATUS_2026-10-25.md`, base `8a2a3f30476e28bed3ef818207ec79a905023e78`. 10/10 valores numéricos coinciden con el perfil ratificado y 10/10 topes tienen casos funcionales identificados (cinco colecciones comparten un bucle); 10/11 regiones textuales comparadas con SHA CI histórico de 06-dic son idénticas y la restante tiene ejecución posterior reportada por Snow en el expediente del 18-dic (3/3 blobs seleccionados coincidentes con su SHA, no CI). Sin nueva ejecución, sin PASS de D14/D16 ni del SHA final. Para tamaño serializado exacto (16/32 MiB) sólo se identificaron casos cercanos y de exceso en las regiones revisadas: no se declara inexistencia global de caso exacto. No repetir §§6–9. Siguiente avance material: versión candidata y autorización específica para validación funcional acotada de recursos con datos sintéticos cuando corresponda; mantener pausas, ramas separadas y estados canónicos. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP.


---

## 24. Laboratorio aislado D14 — límites de serialización exactos (2026-12-28)

Esta sección vive **sólo en la rama `ncs-m0-d14-serialized-resource-limit-lab-2026-12-28`**. Base `593af0a3bd38be943107dd2886583520516dc110`. Resultado de ejecución funcional puntual autorizado: **6/6 PASS, exit 0**. Referencia reproducible: `NEXO_NCS/LAB/D14_SERIALIZATION_2026-12-28/README.md`, test `serialization-boundaries.test.mjs` y salida exacta `execution.txt`. Test blob `dab527bcaf8a18ff74334ace4f7b7a46daf4e56b`, fuente blob `98355d5dc8298695233495d4bab2264b3eeba7b3`, commit del test `399da4c76582bec93fea40cc62d12161dbaf2445`. Fuente intacta, Node v24.24.0 Linux x86_64, datos sintéticos exclusivamente en memoria: 16/32 MiB exactos aceptados, inmediato inferior aceptado e inmediato superior rechazado. No es prueba de runtime/store semántico ni CI exacto; no promueve D14 global ni M0. Conservar la evidencia, no repetir §§6–9 ni esta prueba sin delta. Próxima validación material precisa versión candidata de producto y autorización de alcance; no reactivar ensayos suspendidos. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP. Rama de auditoría original y main sin cambios.


---

## 25. Laboratorio aislado D14 — lectura UTF-8 exacta (2026-12-28)

Sólo rama `ncs-m0-d14-serialized-resource-limit-lab-2026-12-28`. Base `7746b1ad6cff3963a064f6327cfd7460a71355a2`. Segundo ensayo: **6/6 PASS, exit 0** (12 casos acumulados en dos ejecuciones separadas). Referencia `NEXO_NCS/LAB/D14_SERIALIZATION_2026-12-28/README.md`, nuevos archivos `read-boundaries.test.mjs` (blob `95b131d214388301a76fb1909b4492c97d2961bd`) y `read-execution.txt` (blob `9411f53334344cfa49331fefd000800602df3fd3`). Módulo fuente intacto (blob `98355d5dc8298695233495d4bab2264b3eeba7b3`); Node v24.24.0 Linux x86_64. Archivos temporales UTF-8 sintéticos: límite menos un byte y límite exacto aceptados con hash de texto coincidente; límite más un byte rechazado por el helper. Sin stores reales, sin checkout íntegro, sin CI ni intervención en Core o gates. No repetir el inventario ni ambos ensayos sin delta pertinente. D14 parcial, D16 pendiente; el candidato final requiere validación y trazabilidad específicas. No reactivar tareas pausadas. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.


---

## 26. Laboratorio D14 — referencia técnica para validar (2026-12-28)

Sólo rama de laboratorio. `NEXO_NCS/LAB/D14_SERIALIZATION_2026-12-28/VALIDATION_BASE.md` documenta cotejo Git exacto desde `b5102014adcc748cceb9d77ff84a237bbd34232a`: auditoría y B2 16/16 rutas D14 idénticas; también identidad de todas las entradas externas a NEXO_NCS (ruta, tipo, modo y SHA). P01G 13/16; main 0/16 (14 ausentes, 2 diferentes). Base propuesta para **preparar** validación: auditoría `593af0a3bd38be943107dd2886583520516dc110`; no SHA candidato final, sin merge ni cambio de decisiones. 12 pruebas previas conservadas, ninguna nueva realizada. No repetir pruebas/cotejo sin delta. Sólo cuando exista candidato ratificado, alcance/entorno y autorización correspondiente se podrá validar D14/D16 integralmente. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP. Mantener pausas y ramas aisladas.


## 27. RC1 preparada · 2026-12-28

Rama `ncs-m0-rc1-2026-12-28` fijada en `593af0a3bd38be943107dd2886583520516dc110` de auditoría. Consultar `NEXO_NCS/LAB/D14_SERIALIZATION_2026-12-28/RC1_VALIDATION.md` en el laboratorio para los criterios y recibos. D14 parcial, D16 pendiente. Sin nueva ejecución de pruebas solicitada en esta preparación. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP. Mantener pausas.


## 28. RC1 · Validación funcional D14 (2026-12-28)

Ver `NEXO_NCS/LAB/D14_SERIALIZATION_2026-12-28/RC1_FUNCTIONAL.md` y sus tres artefactos en la rama de laboratorio. RC1 `593af0a3bd38be943107dd2886583520516dc110` intacta. Copia parcial de 59 archivos verificados, Linux x86_64 Node v24.24.0. Cinco scripts exit 0 y 10/10 casos externos aprobados. Los diez límites tienen evidencia funcional local. D14 parcial por materialización completa antes de medir el candidato (resource-limits.mjs L57–86), alcance y entorno. Priorizar medición incremental compatible y prueba de parada temprana antes de repetir los casos. D16 pendiente, cero runs observados por SHA. Mantener M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP y pausas existentes.


## 29. D14 incremental · RC2 pendiente (2026-12-28)

Consultar `NEXO_NCS/LAB/D14_SERIALIZATION_2026-12-28/INCREMENTAL_D14.md`. Rama `ncs-m0-d14-incremental-size-2026-12-28`, commit `6f6a1f6bc1a95895e8baf9b21377b9f0db0517e8`. Medición incremental y prueba nueva. Resultado local 5/5 de la prueba nueva, 6/6 serialización y 10/10 almacenes. npm test se detuvo en P01-G L747. Al ejecutar los comandos restantes también falló continuity-contract.test.mjs L1423. Ambos síntomas reproducidos sobre RC1 sin parche. Actions del cambio con dos éxitos y una falla de continuidad en Node 22. Mantener RC1 intacta, sin RC2 ni promoción de D14/D16. Adjudicar por separado los dos fallos antes de cambiar código o expectativas fuera de D14. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.


## 30. RC2 preparada · cierre de las dos regresiones de prueba

Rama `ncs-m0-rc2-2026-12-28` verificada en `220fa237b189db7b82cfaefe1a5237621f6aabe7`. Consultar `NEXO_NCS/LAB/D14_SERIALIZATION_2026-12-28/RC2_READINESS.md`, resultados locales y recibos GitHub del SHA. Lanzador con stdin/stdout explícitos y prueba exclusiva alineada con un solo intento de liberación B2. Guard, implementación del lock, workflows, RC1 y main sin cambios. npm test local exit 0, 90 comandos, pruebas independientes 5/5 y 10/10. Tres workflows automáticos correctos en preparación. D16 integral y entorno R1 pendientes. Sin promoción global de D14, P01-G, B2/B3 ni M0. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.


## 31. D16 · CI de RC2 verificada (2026-12-29)

Ver `NEXO_NCS/LAB/D14_SERIALIZATION_2026-12-28/D16_RC2.md` y sus recibos. [Run 52462004043](https://github.com/snowdenxrp/aldea-ia/actions/runs/52462004043), job 162292906398, intento 1, ncs-m0-rc2-2026-12-28, SHA `220fa237b189db7b82cfaefe1a5237621f6aabe7`, Node v22.24.0, npm 10.9.9, 10 pasos correctos, 90 comandos de npm test y ambos controles independientes correctos. No repetir este despacho sin delta. D16 global pendiente de cobertura de contratos, en particular la prueba incremental que queda fuera de npm test. Si se autoriza el cambio de suite, preservar RC2 y exigir nueva CI en el SHA resultante. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.


## 32. RC3 · regresión incremental incluida y ejecutada (2026-12-29)

Rama `ncs-m0-rc3-2026-12-29`, SHA `e9c68b92e8b2ccee6d52cea7b7759058e827638a`, padre RC2 `220fa237b189db7b82cfaefe1a5237621f6aabe7`. Solo cambió package.json. Se conservaron 90 comandos y se agregó el comando 91. [CI de RC3 #4644](https://github.com/snowdenxrp/aldea-ia/actions/runs/52464974847), job 162302658101, intento 1, 10 pasos correctos, 5/5 casos incrementales y dos controles independientes correctos. Revisar `NEXO_NCS/LAB/D14_SERIALIZATION_2026-12-28/RC3_VALIDATION.md` y `NEXO_NCS/LAB/D14_SERIALIZATION_2026-12-28/RC3_RECEIPT.json`. No repetir el run sin cambios. Próximo paso de D16, cotejar las diez pruebas fuera de la cadena con los contratos exigidos y buscar evidencia en este SHA antes de solicitar más ejecuciones. D14 y D16 globales pendientes, al igual que R1 y B2/B3. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.


## 33. RC3 · D16, diez pruebas adicionales y un fallo reproducido (2026-12-29)

Consultar [informe](../LAB/D14_SERIALIZATION_2026-12-28/D16_RC3_EXTRA.md), [recibos](../LAB/D14_SERIALIZATION_2026-12-28/D16_RC3_EXTRA_RECEIPT.json) y [propuesta local](../LAB/D14_SERIALIZATION_2026-12-28/D16_RC3_CLI_PROPOSAL.md). SHA de producto e9c68b92e8b2ccee6d52cea7b7759058e827638a. Siete ejecuciones adicionales, seis correctas. Nueve de diez pruebas adicionales pasaron. Total de archivos tests/nexo/*.test.mjs en CI de RC3, 51 aprobados de 52. D16 BLOQUEADO por assistants-runtime-cli.test.mjs L56, [job 162306653822](https://github.com/snowdenxrp/aldea-ia/actions/runs/52466182352/job/162306653822) paso 10. El paso 11 fue omitido en ese job. La muestra viola LP-1 y usa una ruta de estado que el lanzador ignora. El parche documental pasó en copia local y sigue sin aplicar al producto. Con autorización para modificar la prueba, rama separada desde RC3, diff de un archivo y CI del nuevo SHA. No repetir RC3 sin delta. Mantener D14, B2/B3 y R1 pendientes. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.


## 34. RC4 · prueba del lanzador corregida y CI verificada (2026-12-29)

[Informe](../LAB/D14_SERIALIZATION_2026-12-28/RC4_VALIDATION.md) y [recibo](../LAB/D14_SERIALIZATION_2026-12-28/RC4_RECEIPT.json). `ncs-m0-rc4-2026-12-29` en `bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5`, padre RC3 `e9c68b92e8b2ccee6d52cea7b7759058e827638a`. Solo cambió `tests/nexo/assistants-runtime-cli.test.mjs`. El [flujo de reparación #386](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533385599) pasó los pasos 10 y 11 con los seis escenarios del lanzador. [Persistencia #4645](https://github.com/snowdenxrp/aldea-ia/actions/runs/52533437404) pasó los 91 comandos. Diez flujos correctos, 97 pasos, cobertura de ejecución de 52/52 archivos de prueba de Nexo. No repetir esos flujos para el mismo SHA sin un motivo nuevo.

Pendiente independiente en Linux local con Node 24.24.0. Primer npm test con ENOTEMPTY en la limpieza de Chronicle y chronicle.json.tmp de 177 bytes. Tres pruebas aisladas y el segundo npm test pasaron. Causa UNKNOWN. Separar la excepción original de la limpieza en un diagnóstico aislado. No tocar RC4 ni relajar el oráculo. Mantener D14/D16 globales, B2/B3 y R1 pendientes. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.


## 35. RC4 · diagnóstico de Chronicle y limpieza (2026-12-29)

[Informe](../LAB/CHRONICLE_RC4_2026-12-29/README.md), [trazas](../LAB/CHRONICLE_RC4_2026-12-29/RECEIPT.json), [reproducción](../LAB/CHRONICLE_RC4_2026-12-29/REPRODUCTION.md) y [propuesta de ensayo local](../LAB/CHRONICLE_RC4_2026-12-29/TEST_PROPOSAL.md). RC4 sin cambios en bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5. Se reprodujo la secuencia UNKNOWN al leer el propietario, rechazo temprano de Promise.all y limpieza concurrente con el escritor. Siete capturas de ENOTEMPTY coincidieron con nombre, tamaño y SHA-256 del temporal histórico. Causa probable del incidente original, sin excepción primaria histórica capturada.

En la serie principal con espera de ambas promesas se conservaron ocho rechazos iniciales de 700 rondas y no hubo errores de limpieza. El cambio propuesto es diagnóstico y conserva las aserciones. No autoriza tratar UNKNOWN como éxito. Próximo paso, revisar por separado el ajuste del ensayo y la publicación del propietario antes de modificar código. No repetir la investigación ni CI sin un cambio o hipótesis adicional. D14/D16 globales, B2/B3 y R1 pendientes. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.


## 36. Chronicle · publicación del propietario en rama aislada (2026-12-29)

[Corrección](https://github.com/snowdenxrp/aldea-ia/commit/128828afad2d93bd973413d0a54975f46ebe19f3) en `ncs-m0-chronicle-owner-publication-2026-12-29`, padre RC4 bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5. [Informe](../LAB/CHRONICLE_PUBLICATION_2026-12-29/README.md) y [recibo](../LAB/CHRONICLE_PUBLICATION_2026-12-29/RECEIPT.json). El mismo ensayo de publicación falla con el almacén anterior y pasa con el nuevo. En 3 × 700 rondas pasaron de 24 a cero los rechazos y de siete a cero los fallos de limpieza. Pasaron 52 archivos locales de tests/nexo y cuatro flujos de Actions en 128828afad2d93bd973413d0a54975f46ebe19f3. El flujo independiente de Chronicle no se inició. Sus tres pruebas se ejecutaron dentro de npm test.

Próximo paso, comprobar los enlaces físicos y el ensayo sintético en el HOME real de Termux R1 antes de proponer la adopción. No repetir la investigación de §35 sin evidencia nueva. RC4 y main sin cambios. D14/D16 globales, B2/B3 y R1 pendientes. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.


## 37. Chronicle · prueba preparada para Termux y cobertura de CI (2026-12-29)

[Instrucciones y revisión](../LAB/CHRONICLE_R1_2026-12-29/README.md) · [Matriz CI](../LAB/CHRONICLE_R1_2026-12-29/CI.json) · [Paquete fijado](https://github.com/snowdenxrp/aldea-ia/commit/6d76a41fbf6cb5ad50370242ffefc7bf68110d48). Para el SHA de producto 128828afad2d93bd973413d0a54975f46ebe19f3 se completaron los seis flujos pendientes. Total de diez flujos, 97 pasos correctos y 52 archivos distintos de tests/nexo. Los dos ensayos positivos de Linux y los doce controles negativos del paquete están separados de la prueba del dispositivo.

Pendiente recibir y cotejar la línea JSON de Termux. No repetir CI ni las 2,100 rondas por defecto. Ante STOP revisar primero la fase indicada. Si la evidencia permite adoptar el cambio, conservar el SHA de producto y excluir los artefactos de laboratorio. Ninguna promoción realizada. RC4 y main intactas. R1, B2/B3 y D14/D16 globales siguen abiertos. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.


## 38. Chronicle · resultado físico de Termux (2026-12-29)

[Recibo](../LAB/CHRONICLE_R1_2026-12-29/TERMUX_RECEIPT_2026-12-29.json) y [adjudicación](../LAB/CHRONICLE_R1_2026-12-29/TERMUX_RESULT_2026-12-29.md). El propietario comunicó Node v26.4.0, android arm64, rodin, f2fs, seis fuentes, SHA del producto y del paquete coincidentes, STOP en fase link con EACCES y cleanup OK. La fase agrupa varias llamadas. La operación exacta y la causa quedan sin confirmar. No llegó a la colisión ni al contrato del almacén. La prueba mínima prepara el diagnóstico por llamada en el mismo HOME. No repetir CI o las rondas anteriores. No promover candidata. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.


## 39. Chronicle · llamada de enlace identificada en Termux (2026-12-29)

[Recibo del diagnóstico](../LAB/CHRONICLE_R1_2026-12-29/TERMUX_LINK_RECEIPT_2026-12-29.json) y [adjudicación actualizada](../LAB/CHRONICLE_R1_2026-12-29/TERMUX_RESULT_2026-12-29.md). Resultado comunicado por Kevin: Node v26.4.0, STOP, cleanup OK, phase link, EACCES, syscall link. El mecanismo de enlace físico requerido por 128828afad2d93bd973413d0a54975f46ebe19f3 no está validado para R1. Causa subyacente no determinada. No ejecutar otra vez ambos ensayos sin hipótesis nueva. Evaluar publicación compatible mediante operaciones permitidas por el entorno y pruebas sintéticas sin cambiar contratos ni permisos del sistema. No promover candidata. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.


## 40. Chronicle · laboratorio de publicación por directorios (2026-12-29)

[Propuesta, evidencia e instrucciones para el POCO](../LAB/CHRONICLE_R1_DIRECTORY_2026-12-29/README.md) · [Paquete fijado](https://github.com/snowdenxrp/aldea-ia/commit/75283e210bf6b10c0b497a0edc7b9d8d70431f19) · [Comparación](../LAB/CHRONICLE_R1_DIRECTORY_2026-12-29/replay.json) · [Siete cortes de proceso](../LAB/CHRONICLE_R1_DIRECTORY_2026-12-29/restart.json).

Con link denegado sintéticamente, la base 128828afad2d93bd973413d0a54975f46ebe19f3 quedó bloqueada y la variante inicializó sin usar enlaces físicos. En dos sistemas Linux se verificaron 256 pares de escrituras. Tras siete salidas abruptas de un hijo en ext4, el reintento conservó los bytes y las rutas en todos los casos. Los seis bloqueos residuales impidieron continuar. El lector heredado comprobó datos en secuencia, sin versiones activas simultáneas. El cambio de tipo de owner.json queda en evaluación. La propuesta se limita al laboratorio.

Próximo dato, una línea JSON real CHRONICLE-DIR/1 del kit con SHA-256 ffd1af6675d1cf62e59df8302880f352ba056d0845e2c6243d7af4076f097814. Cotejar con review.py y manifest.json de la carpeta nueva. No confundir LAB_OK con evidencia del POCO ni repetir las pruebas de enlace anteriores. Incluso un resultado consistente requiere revisión antes de decidir cambios de producto. Sin promoción, sin cambios en RC4 ni main. R1, B2/B3 y D14/D16 globales pendientes. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.


## 41. Chronicle · evidencia de Termux e interoperabilidad (2026-12-29)

[Recibo del POCO](../LAB/CHRONICLE_R1_DIRECTORY_2026-12-29/TERMUX_RECEIPT_2026-12-29.json) · [Revisión](../LAB/CHRONICLE_R1_DIRECTORY_2026-12-29/TERMUX_RESULT_2026-12-29.md) · [Primer checkpoint](https://github.com/snowdenxrp/aldea-ia/commit/4779df0eb0d85b8e9e51d47f35107cea1f601a18) · [Interoperabilidad y condiciones de cambio](../LAB/CHRONICLE_R1_DIRECTORY_2026-12-29/INTEROP.md)

El propietario reportó CHRONICLE-DIR/1 en rodin, Android arm64, f2fs y Node v26.4.0. El paquete de 75283e210bf6b10c0b497a0edc7b9d8d70431f19 y las seis fuentes coinciden. Se verificaron los 24 campos. Resultado OBSERVED_REVIEW_REQUIRED, store OK, salida 0, EEXIST_INTACT, release OK, cero residuos, cleanup OK y 5854 ms. Revisión manual del recibo completada para ese ensayo sintético. Conservar el STOP del diseño anterior con enlace físico. No volver a pedir el mismo ensayo sin una hipótesis nueva.

En Linux, ocho escenarios en ext4 y los mismos ocho en tmpfs confirmaron que los intentos con el bloqueo activo se detuvieron por plazo o estado desconocido. Con el bloqueo retirado, las versiones intercambiaron documentos sin duplicar entradas. El formato de owner.json cambia de archivo a directorio. Excluir la actualización simultánea de escritores y preservar cualquier resto incierto. El parche de laboratorio se verificó y revirtió solo en copias temporales de las dos fuentes.

Pendiente decidir la preparación de una candidata aislada desde 128828afad2d93bd973413d0a54975f46ebe19f3 y validar el SHA de producto. Sin cambios en el producto, RC4 o main. El ensayo físico de la propuesta queda registrado. R1 global, B2/B3 y D14/D16 siguen pendientes. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.


## 42. RC5 · Chronicle por directorios y validación de candidata (2026-12-29)

[RC5](https://github.com/snowdenxrp/aldea-ia/commit/80534d5dfbfe862b78db4727c225aa7bc789365d) · [Informe](../LAB/D14_SERIALIZATION_2026-12-28/RC5_VALIDATION.md) · [CI y cobertura](../LAB/D14_SERIALIZATION_2026-12-28/RC5_RECEIPT.json) · [Registro local](../LAB/D14_SERIALIZATION_2026-12-28/RC5_LOCAL.json) · [Mediciones D14](../LAB/D14_SERIALIZATION_2026-12-28/RC5_IO.json).

Rama `ncs-m0-rc5-2026-12-29`, commit `80534d5dfbfe862b78db4727c225aa7bc789365d`, árbol `82ec5dc03611911120c8302571442c05a570460d`, padre único `128828afad2d93bd973413d0a54975f46ebe19f3`. Solo cambian chronicle-store.mjs y su prueba respecto al padre y a RC4. Las seis fuentes del kit reportado en el POCO coinciden. No se probó toda RC5 en Android. No mezclar escritores antiguos y nuevos durante una transición. Mantener cualquier bloqueo residual para revisión.

GitHub Actions, diez flujos correctos al primer intento, 97 pasos y 52 archivos de prueba de Nexo comprobados en el SHA exacto. La validación local cubrió los diez topes numéricos, 22 casos externos y siete escenarios adicionales de lectura, concurrencia y rechazo previo. La caché de compilación de Node se aisló del directorio temporal y se conservaron los dos resultados de npm test.

Conservar RC5 aislada. No repetir CI ni el ensayo del POCO sin una hipótesis nueva. Revisar la suficiencia contractual y los últimos expedientes B2/B3 antes de proponer cambios. RC4, la rama de origen y main permanecen intactas. Pendientes globales B2/B3, D14, D16 y R1. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.

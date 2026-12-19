# P01-G — Revisión estática de cobertura de cargadores dinámicos

**Fecha:** 2026-12-19  
**Rama inspeccionada:** ncs-m0-p01g-regex-context-fix-candidate-2026-12-12  
**HEAD remoto inspeccionado:** 4b77e5e9ad20c2006d0c1adb992c2ab8e15a5517  
**Archivo inspeccionado:** tests/nexo/p01g-continuity-no-bypass-guard.test.mjs  
**Blob inspeccionado:** 9deb79f49ba9cb6950c7a544406342b530cb9fd3  
**SHA de código/tests al que pertenece el blob:** 50005dff076a56edb4a92fdf3233b2ba8341d954

## Disposición

**Finding estático confirmado: cobertura incompleta de cargadores indirectos/dinámicos.** La corrección regex/control-header existente no resuelve esta familia. P01-G permanece OPEN; el candidato continúa UNVERIFIED. Este informe no declara que exista actualmente una ruta explotable en el árbol de producto.

## Evidencia directa en el guard

La función hasComputedLoader(source) tokeniza el texto y solo marca:
- cualquier identificador createRequire seguido de paréntesis de apertura;
- identificadores import o require seguidos de paréntesis de apertura, salvo llamada con argumento literal simple y cierre inmediato.

La función specifiers(source) crea aristas para:
- import("literal") y require("literal");
- declaraciones estáticas import/export ... from "literal".

No existe en el código inspeccionado una regla equivalente para:
- referencias/alias de require sin llamada directa inmediata;
- acceso computado a module.require;
- ejecución de código mediante eval o el constructor Function.

## Contraejemplos estáticos mínimos

Los siguientes casos no coinciden con las condiciones actuales de hasComputedLoader ni producen una arista literal en specifiers según el flujo de tokens implementado:

```js
module["require"]("./private.mjs");
module["req" + "uire"]("./private.mjs");
const loader = require;
loader("./private.mjs");
eval("import('./private.mjs')");
new Function("return import('./private.mjs')")();
```

Razón:
- En los dos primeros, el token require es una cadena o forma parte de una expresión computada; no es un identificador seguido de paréntesis de apertura.
- En el tercero, require no está seguido de paréntesis de apertura; la llamada posterior usa el alias loader.
- En los dos últimos, el texto del cargador está dentro de un token de cadena y no se vuelve a analizar como JavaScript por el scanner.

Esto es una conclusión del flujo estático del propio guard. No se ejecutaron estos fragmentos ni se verificó su comportamiento en Node en esta sesión.

## Severidad y alcance

**Severidad propuesta: HIGH / aceptación bloqueada**, condicionada a que el contrato P01-G pretenda excluir cualquier vía de carga dinámica no representada en el grafo estático. Estas formas podrían ocultar dependencias privadas de las raíces declaradas y, por ello, impedir una afirmación de no-bypass basada solo en specifiers + hasComputedLoader.

La existencia de esta brecha no demuestra:
- que alguno de estos patrones exista actualmente en src/nexo o en las raíces de producto;
- que cada forma sea ejecutable desde cada tipo de módulo o runtime;
- que se haya producido un acceso real al módulo privado;
- un bypass de producción.

La cobertura de loaders dinámicos ya figura como UNKNOWN en el estado P09; este finding no debe duplicarse como si demostrara un nuevo incidente P09. Sí requiere decidir explícitamente si P01-G los prohíbe o si su exclusión pertenece a otro gate.

## Corrección acotada propuesta — no implementada

Antes de modificar el scanner, fijar el contrato:
1. Los cargadores estáticos/literales admitidos deben generar una arista verificable.
2. Los cargadores computados, aliasados o construidos dinámicamente deben producir UNKNOWN/fail-closed, nunca silencio.
3. eval y Function (incluidas formas indirectas que el scanner pueda reconocer de manera fiable) deben prohibirse o tratarse como superficie dinámica no analizable.
4. Los accesos computados a cargadores conocidos (module["require"], module["req"+"uire"], etc.) deben bloquearse.
5. No afirmar cobertura total de alias arbitrarios con un scanner léxico sin un análisis de bindings/AST. Si el contrato requiere detectar alias arbitrarios, seleccionar un parser/análisis estático acotado y revisar su dependencia/licencia/superficie antes de adoptarlo.

## Fixtures regresivos mínimos requeridos

Agregar pruebas de hasComputedLoader que esperen fail-closed para cada contraejemplo anterior, incluyendo:
- module["require"]("./private.mjs");
- module["req" + "uire"]("./private.mjs");
- const loader = require; loader("./private.mjs");
- eval("import('./private.mjs')");
- new Function("return import('./private.mjs')")().

Agregar además controles positivos para las formas literales admitidas, y fixtures de comentarios/espacios para evitar falsos negativos por trivia. Los tests deben ejecutarse tanto contra el guard base como contra el candidato corregido para demostrar que discriminan el cambio.

## Límites de esta revisión

- Solo lectura del archivo remoto y razonamiento estático.
- No se ejecutó Node, el guard, npm test, ni CI.
- No se modificó código, tests, workflows, runtime, ramas protegidas, PR, R1/Termux, dispositivo ni stores.
- No se solicitó ni se recibió revisión independiente de Claude sobre este finding.
- No se repitieron investigaciones Chronicle, D1/D2, Qwen, DeepSeek ni matriz O1–O9.

## Siguiente paso

Adjudicar el contrato de cobertura (si P01-G debe fallar cerrado ante estas formas) y luego implementar únicamente la detección acordada en la rama candidata. Tras el cambio: read-back del blob, revisión independiente del diff exacto, node --check, guard, npm test, comparación contra guard base y CI exact-SHA por una ruta autorizada. Hasta entonces: **P01-G OPEN / CANDIDATE UNVERIFIED**.


## ADDENDUM — BOUNDED FAIL-CLOSED IMPLEMENTATION (2026-12-19)

Owner authorization: explicit approval to incorporate a fail-closed policy for indirect/dynamic loaders into P01-G and prepare bounded fixtures/correction.

### Implementation candidate
- File changed: tests/nexo/p01g-continuity-no-bypass-guard.test.mjs.
- Implementation commit: 1115722a64763d839bab1e8477fae4a639d715ef.
- Current guard blob: 34b4705e52f020ab88898d1d3d91e29cc98ab07d.
- The candidate now rejects bare/aliasable references to require, createRequire, eval and Function; computed access through module/globalThis; computed or aliased process roots; and computed process.mainModule access. Direct literal import()/require() calls remain represented by specifiers().
- Added fixtures for module["require"], concatenated keys, bare require alias, module.require alias, eval string execution, Function constructor, globalThis computed access, process.mainModule computed access, optional-chain computed access, module/globalThis/process aliases, and preserved literal module.require edges. A control fixture ensures an ordinary object.eval method is not mistaken for the global evaluator.

### Verification boundary
- GitHub read-back confirmed the new blob and commit; this proves publication only.
- No Node syntax check, guard execution, npm test, base-vs-candidate regression execution, or CI has run against this candidate.
- This implementation is therefore CODE-PUBLISHED / NOT TEST-VERIFIED. Do not call it PASS or CI-VERIFIED.
- The policy remains deliberately conservative. A lexical scanner cannot prove the absence of every arbitrary alias, reflective access, VM execution path, or code-generation wrapper. Such unresolved forms remain UNKNOWN and must not be silently treated as safe. If the P01-G contract demands complete alias resolution, an AST/binding-aware analysis is required and must be separately assessed before adding dependencies.

### Required independent review packet for Claude
Review only the exact guard diff from base SHA 50005dff076a56edb4a92fdf3233b2ba8341d954 to implementation commit 1115722a64763d839bab1e8477fae4a639d715ef, with guard blob 34b4705e52f020ab88898d1d3d91e29cc98ab07d. Do not modify files or push commits. Inspect false negatives, false positives, lexical/property context, optional chaining, aliases, eval/Function, module.require/process.mainModule/globalThis paths, and whether each new fixture actually exercises the intended branch. Identify any valid product source construct likely to be rejected. State precisely what cannot be proven by this scanner. Return findings with file/line, minimal counterexample, severity, and proposed bounded remediation. Do not claim execution or CI unless independently performed at this exact SHA.

### Disposition
P01-G remains OPEN / candidate NOT TEST-VERIFIED. Next: independent review of exact diff, then execute node --check, focused guard, full npm test, and base-vs-candidate regression in an isolated runtime. Obtain exact-SHA CI through an already authorized route; do not change workflow triggers or protected branches.

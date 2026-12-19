# P01-G — Adjudicación de revisión final independiente de Claude

**Fecha:** 2026-12-19  
**Repositorio:** `snowdenxrp/aldea-ia`  
**Rama documental:** `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`  
**Base de la propuesta:** `1115722a64763d839bab1e8477fae4a639d715ef`  
**Estado de la propuesta:** v3 candidata; NO incorporada  
**Estado P01-G:** OPEN  
**Estado NCS M0:** INCOMPLETE

## 1. Dictamen y límites de autoridad

Claude concluye: **APPROVE WITH CONDITIONS para el parche v3, exclusivamente como candidato a revisión humana**. La tercera entrega original contenía una evasión real. La v3 propone corregirla con tres ediciones adicionales, además de la corrección de `isProperty()`.

Este dictamen:
- no autoriza aplicar el parche;
- no autoriza crear una rama de corrección;
- no autoriza modificar código, tests, workflows ni runtime;
- no autoriza commits de implementación, push, PR o merge;
- no cierra P01-G ni M0;
- no equivale a cobertura completa de cargadores dinámicos.

La autorización recibida en esta operación es **documental solamente**: preservar el informe y actualizar los documentos de continuidad.

## 2. Identidad exacta de la base — RESOLVED

Claude reporta haber verificado directamente con Git, `git hash-object` y `sha256sum`:

| Objeto | Identidad reportada |
|---|---|
| Commit de implementación | `1115722a64763d839bab1e8477fae4a639d715ef` |
| Blob del guard en 1115722 | `34b4705e52f020ab88898d1d3d91e29cc98ab07d` |
| Commit base original | `50005dff076a56edb4a92fdf3233b2ba8341d954` |
| Blob del guard en 50005dff | `9deb79f49ba9cb6950c7a544406342b530cb9fd3` |
| Blob en exportación `git archive 1115722` | `34b4705e52f020ab88898d1d3d91e29cc98ab07d` |
| SHA-256 de la exportación | `a05854d4ee5406f9b7c98b45f38d92d19e0c12b6f8cccc5d40dc3edfe6d9cf7b` |

La discrepancia queda explicada por tratarse de dos snapshots distintos del mismo archivo: `9deb79f...` corresponde al commit base `50005dff`; `34b4705...` corresponde al commit de implementación `1115722`. El índice del diff `9deb79f..34b4705` coincide con esa comparación. La exportación utilizada para el parche corresponde a `1115722`.

Observaciones de procedencia:
- La carpeta scratchpad llamada `base` contenía realmente el commit `1115722`, no la base original; es un problema de nomenclatura.
- El HEAD del clon reportado fue `49495f8105e80ad5a98c63fe5cc0ed64ecfd7cb6`; la rama candidata solo estaba en `FETCH_HEAD`.

**Clasificación:** RESOLVED, según evidencia de Claude. No se infiere que el parche v3 haya sido incorporado al repositorio.

## 3. Operador de propagación e isProperty()

### Causa del falso positivo

El tokenizer representa el operador spread `...` como tres tokens `.`. La implementación anterior interpretaba el punto inmediatamente anterior a una raíz como acceso a propiedad. Esto confundía spread con member access.

La corrección propuesta para `isProperty()`:

```js
const isProperty = index => (v(index - 1) === "." && v(index - 2) !== ".") || (v(index - 1) === "?" && v(index - 2) === ".");
```

Así se distingue `...` de `.` y se conserva el reconocimiento de acceso opcional.

### Resultados reportados

| Entrada | Escáner final anterior | Variante isProperty | Lectura |
|---|---:|---:|---|
| `f(...process)` | rechaza | rechaza | Conservador; raíz desnuda no permitida como valor general |
| `process.mainModule` | rechaza | rechaza | Correcto |
| `process?.mainModule` | rechaza | rechaza | Correcto |
| `object.process` | rechaza | rechaza | Propiedad denominada process; rechazo deliberado |
| `process.env` | acepta | acepta | Correcto |
| `const p = process; p.mainModule` | rechaza | rechaza | Correcto según regla por nombre |
| `f(...module)` | acepta | rechaza | Clasificación errónea corregida |
| `f(...globalThis)` | acepta | rechaza | Clasificación errónea corregida |
| `f(...eval)` | acepta | rechaza | Clasificación errónea corregida |
| `{...process.env}` | rechaza (FP) | acepta | Falso positivo corregido |
| `[...process.env]` | rechaza (FP) | acepta | Falso positivo corregido |
| `f(...process.mainModule.require('./x'))` | rechaza | acepta | Arista literal visible en specifiers |

También se probaron `process.mainModule`, `process?.mainModule`, `object.process`, `process.env`, alias `const p = process; p.mainModule`, y spreads de `module`, `globalThis` y `eval`.

Node reportó que `[...process]` lanza `TypeError: process is not iterable`; esto no justifica permitir una raíz desnuda al scanner. La variante mantiene fail-closed para `f(...process)`.

**Clasificación:** falso positivo de propagación RESOLVED en la variante focalizada; la corrección aislada de `isProperty()` no corrige la evasión independiente basada en `global`.

## 4. Evasión real mediante global — RESOLVED en v3, con alcance acotado

Claude demostró en Node que `global === globalThis` es `true`, y ejecutó:

```js
const mod = global["process"]["mainModule"];
const priv = mod["require"]("./private.cjs");
console.log("RUNTIME LOADED:", priv.secret);
```

Resultado runtime reportado: `RUNTIME LOADED: PRIVATE_LOADED`, exit 0. El módulo privado se cargó.

El escáner final y la variante que solo cambiaba `isProperty()` devolvían:
- `hasComputedLoader = false`;
- `specifiers = []`.

Causa: `global` no estaba en `ROOTS`, y las claves de cadena `["process"]` / `["mainModule"]` no se interpretaban como acceso a una raíz sensible. El intento anterior de atribuir la evasión a spread de `globalThis` fue descartado: Node no enumera `process` en `globalThis`.

### Tres cambios adicionales de v3

1. Añadir `global` a `ROOTS`.
2. En claves computadas de cadena sobre raíces, rechazar nombres de raíces y claves sensibles; por ejemplo, `root["process"]`.
3. Tratar `global` y sus referencias desnudas, `global.eval`, `global.Function` y `global.createRequire` de forma consistente con `globalThis`.

No se incorporan `window`, `self` ni `this`; se conservan como residuales fuera del contrato adjudicado.

v3 reporta `global["process"]["mainModule"]["require"]` como detectado/rechazado (`true`). No se detectaron nuevas aceptaciones respecto de los casos endurecidos. El único cambio marcado como inesperado, `global.eval`, fue intencional para alinear el tratamiento con `globalThis.eval`.

**Clasificación:** evasión demostrada y corregida en v3, con cobertura acotada a las raíces y claves enumeradas. No demuestra resolución universal de alias o reflexión.

## 5. Backslash en src/main.js — RESOLVED como clasificación; archivo BLOCKED

Claude reporta:
- Línea 371, columna 624; posición de carácter 15973 en el archivo del commit `1115722`.
- Fragmento aproximado: `…})) };\\n  panel.textContent = [`, donde existe una barra invertida literal seguida de `n`.
- Contexto: código ejecutable, no string, regex ni template.
- El lexer está en estado de código y rechaza `\\`.
- `node --check` sobre una copia del archivo falla con `SyntaxError: Invalid or unexpected token` en la misma posición.
- Se reportó una sola ocurrencia `\\n` en el archivo.
- La misma secuencia ya existía en la base `50005dff`; el blob de `src/main.js` es idéntico en ambas revisiones: `5167171f54730fe34881d9a3674353e0ebe13c76`.

**Conclusión:** la regla del lexer se mantiene; el archivo contiene JavaScript inválido y es legítimamente rechazable. El diagnóstico anterior de sensibilidad del lexer fue corregido.

**Bloqueo separado:** `src/main.js` no pertenece a `productRoots` del guard (que cubre `src/nexo` y `scripts/nexo*.mjs`). Corregirlo queda fuera de P01-G y requiere una decisión independiente del dueño del archivo.

## 6. Integridad del grafo — RESOLVED para el literal solicitado

Claude reporta que:

```js
process.mainModule.require("./x")
```

produce `specifiers = ["./x"]`: la forma literal queda representada como arista estática.

Formas no literales reportadas como fail-closed:

| Entrada | specifiers | hasComputedLoader |
|---|---|---:|
| `process.mainModule.require?.("./x")` | `[]` | true |
| `process.mainModule.require.call(null, "./x")` | `[]` | true |
| `process.mainModule["require"]("./x")` | `[]` | true |
| `const p = process; p.mainModule.require("./x")` | `["./x"]` | true |

Se documenta un falso positivo residual: `obj.require("./missing")` puede añadir `./missing` como arista porque `specifiers()` no valida que `require` sea realmente un cargador. Si el archivo relativo no existe, el guard falla cerrado. No se reportó ese patrón en los archivos de producto examinados.

**Clasificación:** integridad del literal `process.mainModule.require("./x")` RESOLVED. Falso positivo genérico de `specifiers()` UNRESOLVED.

## 7. Clasificación completa de bloqueos y residuales

| Hallazgo | Clasificación | Motivo / límite |
|---|---|---|
| Falso positivo `...process.env` | RESOLVED | `isProperty()` distingue spread; fixtures, sondeos y barrido reportados |
| `...module`, `...globalThis`, `...eval` aceptados | RESOLVED | v3 los rechaza; endurecimiento focalizado |
| Evasión `global["process"]["mainModule"]["require"]` | RESOLVED en v3 | Demostrada en Node y corregida con `global` + claves sensibles; cobertura acotada |
| Backslash en `src/main.js` | RESOLVED como clasificación | Código inválido en posición ejecutable; regla se mantiene |
| Defecto de `src/main.js` línea 371 | BLOCKED | Fuera de P01-G y `productRoots`; decisión del dueño del archivo |
| Literal `process.mainModule.require("./x")` en grafo | RESOLVED | Arista literal `["./x"]` |
| `obj.require("./missing")` arista espuria | UNRESOLVED | Falso positivo fail-closed; restringir `specifiers()` a contexto de cargador |
| Residual R1: `(await import('node:process')).default[k]` | UNRESOLVED | Falta tratar imports de builtins como fuente de taint |
| Residual R2: alias `this` | UNRESOLVED | Ampliación futura; no resuelto |
| Residual R3: acceso computado en objeto no marcado | UNRESOLVED | Límite de análisis por nombre sin resolución de bindings |
| Residual R4: `createRequire` desde namespace `node:module` | UNRESOLVED | Sin uso observado en producto; decisión de contrato pendiente |
| `window`, `self`, `this` como raíces de eval/Function | BLOCKED | Fuera de alcance; requiere decisión de contrato |
| `.constructor`, `module.constructor._load`, `process.binding`, `process.dlopen`, `process.getBuiltinModule`, `vm` | BLOCKED | Fuera de alcance; requieren adjudicación separada |
| `child_process` | BLOCKED | Uso legítimo reportado en `scripts/nexo.mjs` (líneas 3 y 189); requiere política allowlist aparte |

Riesgo general: los residuales R1–R4 siguen abiertos. Cualquier acceso computado sobre un objeto no marcado puede escapar al análisis por nombre. No se amplía el contrato a mecanismos no examinados.

## 8. Pruebas y evidencia reportadas

| Prueba | Resultado reportado |
|---|---|
| Test individual del guard en copia limpia v3 | `TEST_EXIT=0`, mensaje de éxito |
| 34 sondeos de segunda adjudicación | 33 coinciden; 1 cambio intencional: `global.eval` se rechaza |
| Residuales R1–R4 | Los cuatro siguen en `false` |
| Barrido de 50 archivos de producto | 0 marcados por v3 |
| Spread de process en Node | `TypeError: process is not iterable` |
| Evasión `global[...]` en Node | Carga el módulo privado; demostrado |
| Evasión `global[...]` en v3 | Detectada/rechazada (`true`) |
| Fixtures del archivo final | 39 positivas, 13 negativas, más prueba de escape Unicode |
| `npm test` completo | NO EJECUTADO |
| CI exact-SHA | NO EJECUTADA / NO VERIFICADA |

Los resultados anteriores son reportes de Claude sobre su scratchpad; este documento los preserva, no los reejecuta ni los convierte en CI.

## 9. Artefactos v3 reportados

Ruta temporal reportada:
`/tmp/claude-0/-home-claude/d85d79ca-1223-5d86-aae8-2e1a5c49f732/scratchpad/final/v3final/tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`

Parche temporal:
`/tmp/claude-0/-home-claude/d85d79ca-1223-5d86-aae8-2e1a5c49f732/scratchpad/final/v3final/p01g-v3.patch`

- SHA-256 del archivo final v3: `af1bca7341e3d0fafdd6bf156627cb6b245562e931ffe11d436116e60d1b2bcf`
- Blob Git del archivo final v3: `86c7ad3078da32b11191db804997a51760c8e6ab`
- Tamaño del diff reportado: 162 líneas.
- Aserciones originales eliminadas: 0.
- El artefacto continúa siendo temporal; estos hashes no prueban que v3 exista en GitHub.

### Resumen del diff adicional reportado (no aplicado)

- Añade rechazo de backslash fuera de literales: `if (c === "\\\\") throw new Error("unsupported backslash outside literals in product source");`
- Corrige `isProperty()` para no confundir `...` con member access.
- Introduce `ROOTS = new Set(["process", "module", "globalThis", "global"])` y `SENSITIVE_KEYS = new Set(["mainModule", "require", "eval", "Function", "createRequire"])`.
- Añade taint nominal para alias directos asignados desde raíces.
- Añade rechazo fail-closed de claves computadas no literales sobre raíces/alias marcados y de claves literales sensibles.
- Trata `global` como alias de `globalThis` para raíces desnudas y evaluadores globales.
- Exige que `process.mainModule` use la forma literal de `require("./...")` representable por `specifiers()`.
- Añade fixtures para la evasión `global["process"]["mainModule"]["require"]("./x")`, spreads, alias y accesos computados.
- Elimina el fixture negativo `window.eval('x')`, porque habría fijado un bypass conocido como comportamiento aceptable.
- Mantiene el control `object.eval(...)` como método de objeto ordinario permitido.

El diff completo y el archivo v3 no fueron incorporados al repositorio en esta operación. Para recuperar exactamente el artefacto temporal se requiere el entorno scratchpad de Claude o una nueva entrega de ese archivo; no inferir que la ruta `/tmp` sigue disponible.

## 10. Estado del repositorio reportado por Claude

- HEAD del clon temporal: `49495f8105e80ad5a98c63fe5cc0ed64ecfd7cb6`.
- Archivos modificados: 0.
- Archivos sin rastrear: 0.
- Entradas del índice marcadas como eliminadas: 2455 (`D `), atribuidas al clon `--no-checkout`; no son cambios de contenido según el informe.
- No se crearon ramas, commits, push, PR ni cambios de workflow.
- No se aplicó el parche v3.

Estas son observaciones del clon de Claude, no una verificación del estado de la rama remota.

## 11. Instrucciones de aplicación propuestas por Claude — NO EJECUTADAS

1. Verificar que el archivo final coincida con SHA-256 `af1bca7341e3d0fafdd6bf156627cb6b245562e931ffe11d436116e60d1b2bcf`.
2. Crear una rama desde `1115722a64763d839bab1e8477fae4a639d715ef`.
3. Copiar el archivo final a `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs` y comparar con el parche.
4. Ejecutar el test individual, después `npm test` completo y reportar resultados reales.
5. Antes de commit, decidir R1–R4 y el falso positivo de `specifiers()`; documentarlos en el contrato.
6. Si en el futuro se autoriza un commit de implementación, Claude propuso el mensaje:
   `P01-G: harden process/global loader detection and align spread classification`
   y trailers:
   `Co-Authored-By: Claude Haiku 5.5 <noreply@anthropic.com>`
   `Claude-Session: https://claude.ai/code/session_01SW5sATC38Rn49kDSkXyUdE`
7. Push y PR únicamente con autorización explícita; descripción de PR propuesta terminando en `🤖 Generated with [Claude Code](https://claude.com/claude-code)`.

Ninguna de estas instrucciones constituye autorización actual.

## 12. Decisión y siguiente paso

**Dictamen conservado:** APPROVE WITH CONDITIONS para que v3 pase a una fase posterior de revisión humana y autorización; NO APLICAR.

Condiciones previas a cualquier autorización de incorporación:
- ejecutar `npm test` completo en un entorno limpio y registrar resultado real;
- decidir y documentar expresamente R1–R4;
- decidir y documentar el falso positivo de `specifiers()`;
- resolver por separado el defecto preexistente de `src/main.js`, sin incorporarlo automáticamente a P01-G;
- preservar los límites de alcance: `window/self/this`, constructores/reflexión, VM y `child_process` siguen fuera de la propuesta actual;
- obtener CI exact-SHA solo mediante una ruta autorizada y sin alterar workflows.

**Estado final conservador:**
- Commit `1115722`: REJECT como candidato de implementación original.
- Parche consolidado v3: candidato en revisión; no incorporado.
- Test individual scratchpad: PASS reportado.
- `npm test`: no ejecutado.
- CI exact-SHA: no verificada.
- P01-G: OPEN.
- M0: INCOMPLETE.
- Autorización de escritura de código: NO CONCEDIDA.
- Autorización documental: concedida para preservar este informe y actualizar STATUS/handoff.

**Regla de continuidad:** no crear todavía rama de corrección ni commit de código. La prioridad es resolver los residuales y validar el candidato de forma reproducible, no conseguir únicamente que pase el test.


## APÉNDICE A — DIFF V3 COMPLETO REPORTADO POR CLAUDE (NO APLICADO)

El siguiente diff se conserva como evidencia documental exactamente en la forma entregada en la revisión. No es un cambio aplicado al repositorio.

```diff
--- a/tests/nexo/p01g-continuity-no-bypass-guard.test.mjs
+++ b/tests/nexo/p01g-continuity-no-bypass-guard.test.mjs
@@ -211,6 +211,7 @@
         push("id", source.slice(start, i), start, i);
         continue;
       }
+      if (c === "\\") throw new Error("unsupported backslash outside literals in product source");
       push("punct", c, i, i + 1);
       i++;
     }
@@ -280,53 +281,105 @@
 
 function hasComputedLoader(source) {
   const tokens = tokenize(source);
-  const isProperty = index =>
-    tokens[index - 1]?.value === "." ||
-    (tokens[index - 1]?.value === "?" && tokens[index - 2]?.value === ".");
-  const isLiteralCall = index =>
-    tokens[index + 1]?.value === "(" &&
-    tokens[index + 2]?.type === "string" &&
-    tokens[index + 3]?.value === ")";
+  const v = i => tokens[i]?.value;
+  // A spread "..." is three "." tokens: it is not a member access.
+  const isProperty = index => (v(index - 1) === "." && v(index - 2) !== ".") || (v(index - 1) === "?" && v(index - 2) === ".");
+  const isLiteralCall = index => v(index + 1) === "(" && tokens[index + 2]?.type === "string" && v(index + 3) === ")";
+  const CONTROL = new Set(["if", "while", "for", "with", "switch", "catch"]);
+  // "global" is a Node alias of globalThis and must be a root.
+  const ROOTS = new Set(["process", "module", "globalThis", "global"]);
+  const SENSITIVE_KEYS = new Set(["mainModule", "require", "eval", "Function", "createRequire"]);
+
+  // Name-based taint: roots plus identifiers assigned from a root. Conservative
+  // over-approximation; it is not binding resolution.
+  const tainted = new Set(ROOTS);
+  for (let i = 0; i < tokens.length; i++) {
+    if (tokens[i].type === "id" && v(i + 1) === "=" && tokens[i + 2]?.type === "id" && ROOTS.has(v(i + 2))) {
+      tainted.add(tokens[i].value);
+    }
+  }
+
+  // Bare `process` is accepted only as a default parameter value:
+  // `function f(argv, io = process) {}` or `(io = process) => {}`.
+  const isDefaultParamValue = i => {
+    if (v(i - 1) !== "=" || tokens[i - 2]?.type !== "id") return false;
+    if (v(i + 1) !== ")" && v(i + 1) !== ",") return false;
+    let depth = 0, open = -1;
+    for (let j = i - 1; j >= 0; j--) {
+      if (v(j) === ")") depth++;
+      else if (v(j) === "(") { if (depth === 0) { open = j; break; } depth--; }
+    }
+    if (open < 0) return false;
+    let close = -1; depth = 0;
+    for (let j = open; j < tokens.length; j++) {
+      if (v(j) === "(") depth++;
+      else if (v(j) === ")") { depth--; if (depth === 0) { close = j; break; } }
+    }
+    if (close < 0) return false;
+    const arrow = v(close + 1) === "=" && v(close + 2) === ">";
+    if (v(close + 1) !== "{" && !arrow) return false;
+    return !(tokens[open - 1]?.type === "id" && CONTROL.has(v(open - 1)));
+  };
 
   for (let i = 0; i < tokens.length; i++) {
     const t = tokens[i];
+
+    // Computed member access on a loader-bearing root or alias: root[ ... ].
+    if (t.type === "punct" && t.value === "[" && tokens[i - 1]?.type === "id" &&
+        tainted.has(v(i - 1)) && !isProperty(i - 1)) {
+      const key = tokens[i + 1];
+      if (key?.type === "string" && v(i + 2) === "]") {
+        // A string key naming a root or sensitive member yields a loader-bearing value.
+        if (SENSITIVE_KEYS.has(key.value) || ROOTS.has(key.value)) return true;
+        continue;
+      }
+      return true; // non-literal computed key on a root or alias: STOP
+    }
+
+    // A literal loader call's result is an opaque object: a computed access on it
+    // (require("node:process")[k]) must fail closed like any other computed root.
+    if (t.type === "punct" && t.value === "[" && (v(i - 1) === ")" || v(i - 1) === "?") &&
+        (v(i - 1) === ")" ? i - 1 : i - 2) >= 0) {
+      const close = v(i - 1) === ")" ? i - 1 : i - 2;
+      if (v(close) === ")" && v(close - 2) === "(" && ["require", "import"].includes(v(close - 3)) &&
+          !isProperty(close - 3)) return true;
+    }
+
     if (t.type !== "id") continue;
+    const isProp = isProperty(i);
 
-    // A loader factory, dynamic-code evaluator, or Function constructor is
-    // outside the statically enumerable module graph. Reject even a reference
-    // that could be aliased and invoked later.
     if (t.value === "createRequire" || t.value === "eval" || t.value === "Function") {
-      if (!isProperty(i) || tokens[i - 2]?.value === "globalThis") return true;
+      if (!isProp || v(i - 2) === "globalThis" || v(i - 2) === "global") return true;
     }
 
     if (t.value === "import") {
-      if (tokens[i + 1]?.value === "(" && !isLiteralCall(i)) return true;
+      if (v(i + 1) === "(" && !isLiteralCall(i)) return true;
       continue;
     }
 
     if (t.value === "require") {
-      // Literal direct calls are represented by specifiers(). A bare reference
-      // may be aliased (const load = require; load(...)) and must fail closed.
-      if (tokens[i + 1]?.value === "(") {
-        if (!isLiteralCall(i)) return true;
-      } else if (!isProperty(i)) {
-        return true;
-      } else if (tokens[i + 1]?.value !== "(") {
-        // module.require passed around as a function is also an opaque loader.
-        return true;
-      }
+      if (v(i + 1) !== "(" || !isLiteralCall(i)) return true;
     }
 
-    // Aliasing loader-bearing globals makes subsequent uses opaque. Keep
-    // ordinary module.foo / globalThis.foo / process.foo member access, but
-    // reject bare aliases, optional-chain roots, and computed member access.
-    if (t.value === "module" && tokens[i + 1]?.value !== ".") return true;
-    if (t.value === "globalThis" && tokens[i + 1]?.value !== ".") return true;
-    if (t.value === "process" && (
-      tokens[i + 1]?.value !== "." ||
-      (tokens[i + 2]?.value === "mainModule" &&
-        (tokens[i + 3]?.value === "[" || tokens[i + 3]?.value === "?"))
-    )) return true;
+    if (t.value === "mainModule") {
+      // Only the literal form process.mainModule.require("...") is representable.
+      const literal = isProp && v(i - 2) === "process" && !isProperty(i - 2) &&
+        v(i + 1) === "." && v(i + 2) === "require" && isLiteralCall(i + 2);
+      if (!literal) return true;
+      continue;
+    }
+
+    if (t.value === "process") {
+      if (isProp) return true;
+      if (v(i + 1) === "." ) continue;
+      if (!isDefaultParamValue(i)) return true;
+      continue;
+    }
+
+    if (t.value === "module" || t.value === "globalThis" || t.value === "global") {
+      if (isProp) continue;
+      if (v(i + 1) !== ".") return true;
+    }
   }
   return false;
 }
@@ -527,6 +580,13 @@
   "literal module.require calls remain statically enumerable");
 assert.deepEqual(specifiers('module.require("./literal-private.mjs")'), ["./literal-private.mjs"],
   "literal module.require calls must remain represented in the import graph");
+// P01-G consolidated correction v3: spread is not a member access; "global" is a globalThis alias;
+// computed keys on roots and tainted aliases; computed access on literal loader results.
+const processCorrectionPositive = ["const p = process; p.mainModule.require(t)","const p = process; p.mainModule.require('./x')","f(process)","process['mainModule'].require(t)","const p = process; p['mainModule']","const p = process; p['main' + 'Module']","process?.mainModule.require(t)","process.mainModule?.require('./x')","process.mainModule[k].require(t)","process.mainModule.require(t)","function g(io = process) { io.mainModule.require(t) }","function g(io = process) { io[k] }","function g(io = process) { io['mainModule'] }","f(...process)","const a = [process];","if (process) x();","process /*x*/ .mainModule.require(t)","require('node:process')[k]","module.require(target)","module['require']('./x')","const mod = module; mod.require('./x')","const root = globalThis; root.require(t)","module?.['require']('./x')","eval('x')","new Function('return 1')","globalThis.eval('x')","require(target)","import(target)","const r = require; r('./x')","global['process']['mainModule']['require']('./x')","global['process']","const g = global; g['process']","x = {...global}","global","global.eval('x')","f(...module)","f(...globalThis)","f(...eval)","f(...process.mainModule.require(t))"];
+const processCorrectionNegative = ["async function f(argv, io = process) {}","const f = (io = process) => io.argv;","process.exitCode = await run(process.argv.slice(2));","const e = process.env.HOME;","const v = process.env[k];","process.mainModule.require('./x')","module.require('./literal-private.mjs')","object.eval('not a global evaluator')","import('./x.mjs')","require('./x.cjs')","const e = {...process.env}","const e = [...process.env]","f(...process.mainModule.require('./x'))"];
+for (const source of processCorrectionPositive) assert.equal(hasComputedLoader(source), true, "P01-G fixture must fail closed: " + source);
+for (const source of processCorrectionNegative) assert.equal(hasComputedLoader(source), false, "P01-G fixture must stay statically enumerable: " + source);
+assert.throws(() => hasComputedLoader(String.raw`\u0065val("import('./x.mjs')")`), /unsupported backslash outside literals/, "unicode-escaped identifiers must be rejected at the lexer");
 const commentedLiteralLoaders = [
   'import /* gap */ ("./a.mjs")',
   'import // gap\\n ("./b.mjs")',
```

**Nota de fidelidad:** el bloque conserva el contenido del diff presentado en la conversación. El SHA-256/blob del archivo temporal se registran en el cuerpo principal. El artefacto no se instala ni se trata como fuente de código vigente.

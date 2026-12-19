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

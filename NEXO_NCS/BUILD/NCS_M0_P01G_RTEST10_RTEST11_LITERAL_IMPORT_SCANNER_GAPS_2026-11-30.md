# NCS M0 — Revisión suplementaria P01-G: límites del scanner de imports literales

**Fecha:** 2026-11-30  
**Rama:** `ncs-m0-p01g-no-bypass-implementation-2026-11-28`  
**Target de código/tests:** `860062859b95b59265e6f1f8d0c9a3bec736a791`  
**Blob del guard:** `6cfd21fc9d1f1b8bbd5c30aa85d60b8eaff48bd8`  
**Tipo:** revisión estática independiente; sin cambios de código/tests ni ejecución.

## 1. Dictamen

Se identificaron dos huecos adicionales en la extracción/resolución de imports del guard P01-G:

- **R-TEST-10 — trivia/comentarios entre el loader y sus paréntesis:** imports literales válidos con comentarios pueden no generar arista y tampoco activar el detector de loader calculado.
- **R-TEST-11 — query/fragment en URL de módulo:** imports ESM literales con query o fragmento pueden resolverse a un archivo real en Node, pero el resolver del guard trata esos caracteres como parte del nombre de archivo y devuelve `null`.

No se encontró evidencia de que el código de producto actual use esas formas para importar los módulos privados. Son huecos de cobertura del guard, no bypasses productivos demostrados. Sin embargo, impiden usar el guard como prueba exhaustiva incluso para todas las formas de imports literales dentro de las raíces declaradas.

**Disposición inicial:** R-TEST-10 y R-TEST-11 fueron identificados como huecos y posteriormente corregidos, según la sección 6. La revisión permanece condicionada a los límites del universo P09 y a la sintaxis que el guard reconoce.

## 2. Evidencia fuente exacta

Archivo inspeccionado en el SHA indicado:

- `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`
- Blob: `6cfd21fc9d1f1b8bbd5c30aa85d60b8eaff48bd8`

### R-TEST-10 — Comentarios válidos no se contabilizan

La función `specifiers()` reconoce:

- `import("literal")` mediante una expresión que requiere `import(` contiguo;
- `require("literal")` mediante una expresión que requiere `require(` contiguo;
- `module.require("literal")` y `process.mainModule.require("literal")` sin trivia entre el nombre del método y el paréntesis.

Pero JavaScript permite comentarios como trivia entre el callee y el paréntesis. Ejemplos sintácticamente válidos:

```js
import /* comment */ ("./continuity-store-internal.mjs");
require /* comment */ ("./continuity-store-internal.mjs");
module.require /* comment */ ("./continuity-store-internal.mjs");
process.mainModule.require /* comment */ ("./continuity-store-internal.mjs");
```

Las expresiones de extracción actuales no registran estas aristas. En los casos de `import` y `require`, `hasComputedLoader()` permite un comentario de bloque, pero su negative lookahead excluye el argumento literal; por tanto, tampoco los clasifica como loaders calculados. Las variantes de `module.require` y `process.mainModule.require` tampoco aceptan ese comentario en el detector.

**Resultado:** una importación literal hacia un módulo privado puede quedar fuera de `imports` sin que `computed` haga fallar el guard.

### R-TEST-11 — Query/fragment se tratan como caracteres del path

La función `resolve()` transforma specifiers relativos con `path.resolve(path.dirname(from), spec)` y luego intenta `stat` sobre ese path. Para una importación ESM como:

```js
import("./continuity-store-internal.mjs?variant=1");
import("./continuity-store-internal.mjs#fragment");
```

Node resuelve el specifier como URL de módulo: query y fragmento son componentes de la URL, no parte del nombre del archivo en disco. El resolver del guard, en cambio, busca nombres que contienen literalmente `?variant=1` o `#fragment`; al no encontrarlos devuelve `null` (líneas 41–46), y el bucle de construcción del grafo omite la arista (líneas 65–67).

El mismo riesgo de canonicalización aplica a segmentos URL percent-encoded que requieren decodificación antes de consultar el filesystem.

**Resultado:** un import literal ESM hacia el objeto privado puede resolverse en Node pero desaparecer del grafo estático del guard.

## 3. Alcance y límites

- Los ejemplos anteriores demuestran límites del algoritmo leyendo las expresiones regulares y la resolución implementadas; no se ejecutó el guard localmente.
- No se encontró ni se afirma un importer productivo actual que use estas formas.
- No se modificó runtime, código de producto, tests, workflow o configuración.
- No se ejecutaron tests locales, Node, CI, Termux/POCO, R1, bootstrap, stores, cleanup, readmission, commissioning ni efectos protegidos.
- La revisión no amplía el universo P09 ni demuestra consumidores externos, loaders reflectivos, aliasing arbitrario, eval o procesos externos.

## 4. Corrección acotada recomendada

1. Hacer la extracción de loaders tolerante a trivia JavaScript —incluidos comentarios de bloque y de línea— para imports dinámicos, `require`, `module.require` y `process.mainModule.require`; añadir self-tests para cada forma.
2. Resolver specifiers ESM mediante semántica URL de archivo, eliminando query/fragment para localizar el recurso físico y decodificando correctamente el pathname antes de `realpath`.
3. No descartar silenciosamente specifiers relativos/absolutos/file-URL que no puedan resolverse: fallar cerrado o producir una clasificación explícita UNKNOWN que impida el PASS del guard.
4. Re-ejecutar tests y workflows sobre el nuevo SHA exacto; no transferir los 9/9 del SHA anterior.

Esta corrección debe permanecer en el guard/test scope ratificado. No requiere ni autoriza cambiar el mecanismo de producto P01-G, P05, P07-C o P09.

## 5. Estado M0

- P01-G: CI metadata 9/9 PASS en `860062859b95b59265e6f1f8d0c9a3bec736a791`; R-TEST-10/11 mantienen incompleta la cobertura del guard.
- P09: OPEN/UNKNOWN; no afirmar universo global ni ausencia universal de bypass.
- P05/B3: OPEN / GAP / UNKNOWN.
- P07-C/B2: UNKNOWN / BLOCKING.
- E2/E3: PARTIAL / NOT CLOSED.
- `authorization: NOT_EVALUATED`; commissioning y protected effects STOP.
- **NCS M0: INCOMPLETE.**


## 6. Corrección aplicada y CI exact-SHA — 2026-11-30

R-TEST-10 y R-TEST-11 quedaron corregidos en el guard, sin cambios de runtime/producto:

- `specifiers()` y `hasComputedLoader()` ahora comparten una gramática de trivia que reconoce espacios, comentarios de bloque y comentarios de línea entre loaders y paréntesis. Los loaders literales se conservan como aristas; los loaders calculados se rechazan.
- `resolve()` canonicaliza imports relativos/absolutos/file-URL usando semántica URL de archivo, limpia query/fragment antes de consultar el filesystem y decodifica segmentos URL percent-encoded antes de `realpath`.
- Se añadieron self-tests para imports/require literales separados por comentarios, loaders calculados con comentarios, query, fragment y segmento codificado.

**Código/tests SHA:** `412a062b74f03b2662b34d5011887fcccaf8ba2c`  
**Blob del guard:** `ccb3cdc4db5b3af51d43edf25b8dd36c2101b340`  
**Commit de corrección:** https://github.com/snowdenxrp/aldea-ia/commit/412a062b74f03b2662b34d5011887fcccaf8ba2c

GitHub Actions: **9/9 check-runs completed SUCCESS**, todos con `head_sha` exactamente igual a `412a062b74f03b2662b34d5011887fcccaf8ba2c`. El job determinista `tests` (`46521183256`, job `142210148180`) confirma los pasos:
- `Run tests`: SUCCESS.
- `Run P01-G architecture guard independently`: SUCCESS.
- `Bounded temporary cleanup regression`: SUCCESS.

El log determinista contiene el mensaje de éxito del guard P01-G y el cierre de las pruebas CLI positiva/expirada/mismatch. El workflow integrado `46521183437` y los otros checks también terminaron SUCCESS sobre el mismo SHA.

**Disposición:** R-TEST-10 RESOLVED y R-TEST-11 RESOLVED en el SHA indicado. P01-G conserva CI-VERIFIED para las raíces declaradas y las formas estáticas/literales que ahora reconoce el guard. No se amplía el claim a loaders reflectivos/aliasados arbitrarios, eval/código generado, procesos externos ni consumidores fuera del universo P09. P09 permanece OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

No se ejecutó Node localmente, Termux/POCO, R1, stores, bootstrap, cleanup, readmission, tracing, commissioning ni efectos protegidos.


## 7. Hallazgo suplementario de revisión estática — template literal interpolation (2026-12-05)

**Clasificación:** posible brecha de cobertura del guard; revisión preliminar de fuente, NO revisión adversarial independiente designada. No es un bypass productivo demostrado.

**Snapshot exacto:** rama `ncs-m0-p01g-f1-f3-correction-2026-11-30`; commit de código/tests `890195980ceac813b4ae7cccd07136589f842250`; guard blob `a5e5d2e6ec1ed17d6b561471ca68a3075c9f0265`. La rama actual `53c41988...` conserva ese árbol de código/tests: los commits posteriores comparados solo modifican STATUS y handoff. CI run `47481071757` es SUCCESS sobre `d59e2b14...`, cuyo árbol de código/tests coincide; no atribuir ese run al SHA `89019598...`.

### 7.1 Evidencia de fuente

En `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`, `tokenize()` líneas 163–173 consume el contenido completo entre backticks y emite un solo token `template`. No separa ni tokeniza las expresiones `${...}`. Las funciones `specifiers()` y `hasComputedLoader()` recorren tokens; por tanto, no ven identificadores `import`/`require` que queden dentro de una sustitución.

Contraejemplos mínimos para adjudicación:

```js
const value = `${import("./module.mjs")}`;
const computed = `${import(target)}`;
```

En ambos ejemplos, el loader queda dentro del token opaco: el primer caso no añade la arista al grafo y el segundo no entra en la lista `computed` que debe hacer fallar cerrado al guard. No se ha demostrado que un archivo productivo declarado use esta forma; no afirmar un bypass activo.

### 7.2 Impacto y límite

La brecha afecta la exhaustividad del guard para expresiones JavaScript válidas dentro de template literals. Si la sintaxis no está soportada, el guard actualmente no la rechaza de forma explícita: la omite. Esto debe ser adjudicado antes de ampliar el claim P01-G. El límite general sobre loaders reflectivos/aliasados/eval no sustituye documentar esta forma sintáctica concreta.

### 7.3 Criterio de aceptación pendiente

La revisión independiente debe decidir entre:
1. tokenizar las expresiones de template de forma segura, respetando anidamiento y sintaxis; o
2. rechazar/fallar cerrado de forma conservadora ante sustituciones `${...}` en las raíces productivas declaradas hasta que estén soportadas.

Como mínimo, exigir fixtures separados para import literal y loader calculado dentro de sustituciones, y verificar que el primero no desaparece del grafo y el segundo no se acepta silenciosamente. No editar el guard ni ampliar F1–F3 en esta rama: el checkpoint de corrección vigente limitó expresamente el alcance a F1–F3. Cualquier extensión requiere delimitación explícita del propietario y revisión del diseño.

### 7.4 Estado de no repetición

- F1–F3, regex-tokenizer y fixture ya corregidos: NO REPETIR.
- R-TEST-10/11: corregidos en el código actual; no volver al SHA antiguo `412a062...`.
- CI exact-SHA del árbol actual: ya registrado; no repetir los tres stages sin cambio de código/test o evidencia contradictoria.
- Revisión adversarial independiente del SHA corregido: PENDIENTE; la solicitud antigua dirigida a `412a062...` no satisface la revisión del SHA actual.
- Template interpolation: NUEVO HALLAZGO DE FUENTE; requiere adjudicación. No se observó caller productivo.

No se modificó código/test ni se ejecutaron tests, CI, runtime, Termux/POCO, stores, bootstrap, cleanup, readmission o efectos protegidos.


## DELTA — ADJUDICACIÓN DE REVISIÓN ADVERSARIAL P01-G: TEMPLATE INTERPOLATION (2026-12-05)

La revisión externa read-only de Claude fue recibida y contrastada contra el archivo exacto de código/tests:
- Target: `890195980ceac813b4ae7cccd07136589f842250`.
- Archivo: `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`.
- Blob: `a5e5d2e6ec1ed17d6b561471ca68a3075c9f0265`.
- HEAD remoto al iniciar la adjudicación, leído directamente en GitHub: `7a9c26f9e0e4796e2c937e554bb95c4900335d64`; su padre es `53c41988e256edcf4ed7fb921629ed0675f21c17`. Tras preservar esta adjudicación en tres documentos, el HEAD remoto final quedó verificado en `05cc17e77f518338c74b54725fb48b1eeaef5e3d`. Ambos son checkpoints documentales; ninguno debe confundirse con el SHA de código `89019598`.
- CI run `47481071757` corresponde a `d59e2b14f5870470da7dc72d9b5a42a75ad7f263`; no es CI ejecutado sobre el SHA `89019598`. No se repitió CI.

**Adjudicación:** CONFIRMADO. En el SHA exacto, `tokenize()` consume cada template literal completo como token opaco (`template`), sin tokenizar las sustituciones `${...}`; `specifiers()` y `hasComputedLoader()` recorren ese flujo y no ven los loaders interiores. Los ejemplos ``${import("./module.mjs")}``, ``${import(target)}`` y ``${require(target)}`` muestran omisión de aristas/detección. El archivo fue leído directamente desde GitHub en el SHA solicitado y confirma la rama opaca en líneas 163–173 y el consumo de tokens en 207–254.

**Alcance probatorio:** defecto del scanner confirmado; falsos negativos de imports/loaders en interpolaciones reproducidos por Claude mediante funciones aisladas; bypass arquitectónico potencial; ningún caller productivo afectado fue encontrado en la búsqueda reportada. No se demuestra bypass productivo activo. El caso con backtick dentro de interpolación que lanza excepción debe tratarse como fallo conservador/falso positivo del prototipo aislado, no como bypass silencioso. La suite completa no fue ejecutada por Claude.

**Disposición:** P01-G permanece OPEN. No repetir F1–F3, regex-tokenizer, R-TEST-10/11, fixture repair, análisis de interpolaciones, ni el grep de callers productivos salvo nuevo SHA o evidencia contradictoria. No tocar código ni ejecutar CI en esta adjudicación.

**Criterios mínimos para una corrección delimitada futura (no implementada aquí):**
1. Tokenizar expresiones `${...}` como código JavaScript, con profundidad de llaves y soporte de templates anidados, strings, comentarios, regex y escapes; no analizar el texto literal fuera de sustituciones.
2. Extraer loaders literales dentro de interpolaciones y activar fail-closed para loaders calculados (`import(x)`, `require(x)`, y otras formas que el guard ya declare).
3. Conservar comportamiento de texto literal de template: `import("./text-only.mjs")` dentro del texto no genera arista ni detección.
4. Casos de llaves `}` dentro de strings/comentarios/objetos y backticks anidados no deben truncar la sustitución ni lanzar error para JavaScript válido.
5. Añadir fixtures de regresión para A–K y los casos de aceptación enumerados en la revisión; probar falsos positivos/negativos y mantener F1–F3/regex.
6. Ejecutar únicamente el test enfocado y pruebas circundantes pertinentes; después obtener CI exact-SHA para el nuevo commit de código/tests. No transferir el run `47481071757` a un SHA futuro.

**Restricciones conservadas:** no M1, STEP 7, YubiKey, commissioning, protected effects ni operaciones de dispositivo. `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP. P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; E2/E3 PARTIAL; NCS M0 INCOMPLETE.


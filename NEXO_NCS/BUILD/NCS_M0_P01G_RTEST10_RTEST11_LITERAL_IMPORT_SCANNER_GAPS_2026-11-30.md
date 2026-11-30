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

**Disposición:** R-TEST-10 OPEN; R-TEST-11 OPEN. La metadata CI 9/9 del SHA indicado sigue siendo válida para ese SHA, pero no compensa estos huecos de análisis. P01-G queda CI-VERIFIED únicamente para las formas realmente reconocidas; la revisión del claim no puede recibir PASS incondicional hasta corregir o excluir expresamente estas formas con una regla fail-closed.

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

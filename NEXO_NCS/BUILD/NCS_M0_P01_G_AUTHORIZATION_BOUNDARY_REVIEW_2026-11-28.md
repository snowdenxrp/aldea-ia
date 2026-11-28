# NCS M0 — P01-G: revisión de reconocimiento de autorización en la frontera de bootstrap

**Fecha:** 2026-11-28  
**Tipo:** revisión estática de frontera y reconciliación normativa.  
**Rama:** `ncs-m0-active-closure-2026-11-28`  
**No es:** ratificación nueva, implementación, prueba dinámica, autorización de bootstrap ni cierre de P01/P05/P07.

## 1. Pregunta precisa

P01-G ya tiene una regla normativa ratificada: una decisión expresa del propietario puede autorizar una única inicialización local de Continuity clasificada L, no autoritativa, separada de la autoridad constitucional. La pregunta que queda no es si esa regla existe, sino si **toda ruta de producto que pueda realizar la primera creación reconoce esa autorización humana y evita que un caller la eluda**.

La autorización debe vincularse a la operación exacta (root, relativePath, destino efectivo, snapshot inicial, SHA/contrato y ventana), sin guardar una credencial en el objeto creado, sin derivar permiso de ENOENT y sin introducir una autoridad paralela.

## 2. Evidencia normativa y de producto reutilizada

### 2.1 Decisión humana ya ratificada

El expediente P01-G registra la ratificación del propietario del 2026-11-02: autorización operacional humana, explícita, única y acotada; invocación manual/foreground/terminal; presentación del destino efectivo antes de escribir; operación terminal; cualquier discrepancia/UNKNOWN => STOP. La regla no establece ROOT_READY, autoridad constitucional ni permiso para efectos protegidos.

Fuente: `BUILD/NCS_M0_P01_G_FINITE_REMAINING_RULE_AND_OWNER_DECISION_2026-11-02.md`, blob `b946689d8918eabc59541eef9de20806b53df0b8`.

### 2.2 Camino de launcher — controles presentes

En el snapshot de producto de esta rama:

- `package.json` declara `nexo:continuity:bootstrap` como `node scripts/nexo-continuity-bootstrap.mjs`, blob `a42af401a51fde4d38488d136420506b3ed80b38`.
- `scripts/nexo-continuity-bootstrap.mjs`, blob `d6547b62efcda0665e66dc111972544ea9ebe15e`, requiere TTY en stdin/stdout; hace preflight; presenta root canónica, ruta relativa, destino efectivo, snapshot vacío y ventana; calcula un digest de la operación; requiere la entrada literal `PUBLICAR <digest>`; comprueba expiración; vuelve a pasar `expectedDestination` al servicio; tras la operación termina con `authorization: NOT_EVALUATED` y `continuation: STOPPED`.
- El expediente de 2026-11-02 documenta una publicación restringida real y verificación independiente posterior del objeto; no debe repetirse. También documenta un preflight cancelado anterior. RE-01/RE-02 tienen evidencia de implementación/ejercicio en los alcances expresos; E2/E3 siguen PARTIAL.

**Conclusión limitada:** el camino CLI previsto contiene un paso de confirmación humana ligado al digest de una operación concreta. La identidad del humano no se verifica criptográficamente; la garantía de quién controla la sesión se apoya en R1, aceptado por el propietario. No se afirma aislamiento frente a actores excluidos por R1.

### 2.3 Rutas de API que no exigen esa confirmación

La misma revisión estática encuentra una brecha distinta:

1. `src/nexo/core/continuity-service.mjs`, blob `53fd7043266635b30a1e01b69bb00d28feda300c`, exporta `bootstrapNexoContinuityStore(options)`. Su frontera valida opciones/root/path/destino y llama `store.initializeExclusive(emptySnapshot())`, pero no exige TTY, interacción humana ni confirmación del digest. `expectedDestination` solo compara una ruta; no prueba autorización.
2. `scripts/nexo-continuity.mjs`, blob `7a2003f78a83ce5d65b53f02470156c3dd4cfefd`, reexporta `bootstrapNexoContinuityStore` junto con `openNexoContinuityOwner` y `preflightNexoContinuityBootstrap`. Por tanto, el launcher interactivo no es la única superficie de acceso a la función de bootstrap.
3. `src/nexo/core/continuity-store.mjs`, blob `c1eb81bf74d2df576079b3269ac4db22d87fe7b6`, exporta `createNexoContinuityStore`; el objeto devuelto expone `initializeExclusive` (y `initialize`) además de `loadCurrent` y `commitIfCurrent`. La ruta de inicialización exclusiva de bajo nivel tampoco está protegida por la confirmación humana del CLI.
4. `runNexoContinuityBootstrapCli` también es una exportación programática con `io` inyectable para pruebas; por sí sola no constituye una frontera de identidad del operador. La garantía operacional en producción procede de la sesión R1, no de la mera existencia de TTY como identidad.

No se afirma que estas rutas directas hayan sido usadas para escribir el objeto real. La conclusión es de **capacidad estática de bypass**, no de uso runtime.

## 3. Resultado adversarial

| Propiedad | Resultado |
|---|---|
| Regla P01-G externa | RATIFICADA POR EL PROPIETARIO |
| Launcher CLI manual/TTY + digest | IMPLEMENTADO / EXERCITADO en el alcance documentado |
| Vinculación del digest a root/path/destino/snapshot/ventana | PRESENTE en el camino CLI observado |
| Identidad del operador fuera de R1 | NO DEMOSTRADA; no es un claim del diseño |
| API de servicio exige confirmación humana | NO |
| API de compatibilidad expone bootstrap directo | SÍ |
| Store factory expone inicialización exclusiva directa | SÍ |
| Ausencia de bypass en universo de callers | NO DEMOSTRADA; P09 sigue OPEN/UNKNOWN |
| Uso runtime de las rutas directas para el objeto real | NO OBSERVADO |
| P01-G enforcement completo | GAP / UNKNOWN |
| Primera publicación histórica | COMPLETADA; no repetir |

**Hallazgo crítico:** el camino CLI implementa la ceremonia humana prevista, pero el contrato de autorización no está impuesto en todas las superficies exportadas que pueden alcanzar la inicialización. No se puede afirmar que el límite de bootstrap sea exclusivamente el launcher interactivo mientras existan exports directos sin confirmación y la cobertura de callers siga incompleta.

## 4. Qué no debe inferirse

- No inferir que la autorización queda protegida porque `expectedDestination` coincide.
- No inferir que el digest es una credencial o una identidad humana.
- No inferir que `initializeExclusive` significa autorización; describe exclusividad de publicación/archivo, no autoridad normativa.
- No inferir uso runtime de los exports directos ni declarar explotación.
- No usar el Constitution Authority Context de STEP 7 como raíz para esta operación L no autoritativa. La auditoría existente declara que no hay un contexto constitucional implementado; no se debe implementar STEP 7 para resolver P01-G.
- No elevar RE-01/RE-02 a cierre de E2/E3, P01-G, P05, P07-C ni M0.

## 5. Requisitos de diseño antes de cualquier cambio

Cualquier propuesta deberá demostrar:

1. Existe una sola frontera autorizada de primera creación para el alcance M0, o todas las superficies equivalentes exigen la misma ceremonia humana.
2. La confirmación humana se vincula a root, relativePath, destino resuelto, snapshot exacto, contrato/SHA y ventana; cambios o expiración => STOP.
3. Ningún caller puede sustituir la aprobación por un boolean, token, hash, PID, variable de entorno, nombre de proceso o campo autocertificado.
4. Las APIs de bajo nivel `createNexoContinuityStore` / `initializeExclusive` y reexports de compatibilidad se clasifican y quedan fuera del camino de primera creación, o su acceso queda gobernado por una frontera verificable.
5. La prueba de no-bypass cubre el universo declarado de package scripts, entrypoints, imports y procesos hijos; dinámicos/consumidores externos no resueltos permanecen UNKNOWN-STOP conforme a P09.
6. La operación sigue terminal: sin owner, Chronicle, dispatch, efectos protegidos ni continuación operacional.
7. La evidencia se liga a SHA exacto; tests modificados requieren revisión independiente. No convertir un guard estático en prueba universal de ausencia de imports externos.

No se selecciona aquí un mecanismo de encapsulación ni se modifica código. La arquitectura de bajo nivel está compartida con el baseline de PR #110, que permanece inmutable; cualquier implementación futura deberá ir en una rama independiente y respetar sus exclusiones.

## 6. Estado y siguiente acción

- P01-G: **RULE RATIFIED; HUMAN CLI PATH EXERCISED; API-BOUNDARY ENFORCEMENT GAP / UNKNOWN**.
- RE-01/RE-02: **IMPLEMENTED / EXERCISED** en los alcances documentados; no implican no-bypass.
- E2/E3: **PARTIAL / NOT CLOSED**.
- P09: **OPEN / UNKNOWN**.
- P05: **OPEN**; P07-C: **UNKNOWN / BLOCKING**.
- `authorization: NOT_EVALUATED`; ROOT_READY no establecido; commissioning/protected effects STOP; NCS M0 INCOMPLETO.

**Siguiente trabajo permitido:** preparar una comparación acotada de diseños de no-bypass para la frontera de bootstrap y reconciliarla con el universo P09 declarado. No repetir la auditoría de root/path ni el ejercicio histórico; no re-publicar ni tocar el objeto real. No iniciar STEP 7, no modificar Lúmina, no tocar PR #110/#111 ni Termux/POCO. No ejecutar tests/CI ni cambios de runtime como parte de esta revisión documental.


## 7. Ampliación de la superficie de bypass y comparación de cierres posibles

### 7.1 Superficie adicional confirmada

La lectura de continuity-service.mjs también muestra que openNexoContinuityOwner(options) acepta allowEmptyInitialization. Si el caller lo establece en true y el store no existe, el servicio crea un snapshot vacío mediante store.initialize(snapshot). Si el caller suministra legacyMemory, también puede proyectar e inicializar desde ese valor. Esto añade rutas de escritura distintas del launcher dedicado.

Clasificación:
- allowEmptyInitialization: true: capacidad estática de primera creación por la API normal de apertura; no se afirma uso runtime.
- legacyMemory: capacidad de inicialización/migración; su uso para M0 debe reconciliarse con D0-C4 y el alcance excluido de migración, sin asumir que está activo.
- createNexoContinuityStore().initialize() y .initializeExclusive(): superficies de escritura de bajo nivel expuestas por la fábrica.
- bootstrapNexoContinuityStore(): superficie de bootstrap directa sin ceremonia humana.
- Caller graph completo y uso de cada superficie: no demostrado por este análisis; P09 sigue OPEN/UNKNOWN.

### 7.2 Comparación de enfoques — ninguno seleccionado

| Enfoque candidato | Posible ventaja | Riesgo / condición que debe resolver |
|---|---|---|
| A. Confirmación humana en cada API de primera creación | Cada ruta write-capable exige TTY y aprobación de la operación exacta; no depende de que el caller recuerde llamar al launcher correcto | Acopla interacción humana a la capa de servicio; requiere que no quede otra primitive write-capable sin gate y que tests no creen un bypass de producción |
| B. Encapsular inicialización y exponer solo un entrypoint controlado | Reduce las superficies públicas; el flujo de bootstrap y la aprobación quedan en una frontera única | ESM no crea por sí solo una barrera de seguridad frente a imports internos; se requiere cerrar exports, callers, opciones de auto-init y probar el grafo declarado |
| C. Mantener las APIs y añadir authorized, token, digest o capability como argumento | Cambio local aparentemente pequeño | No aceptable por sí solo: el caller podría autocertificar o reproducir el valor; un digest de destino no es autoridad ni identidad humana |
| D. Confiar únicamente en que el propietario use el CLI | No cambia código | No satisface el requisito de no-bypass si hay rutas directas alcanzables por callers legítimos; solo podría ser un supuesto operacional con alcance expresamente limitado y evidencia P09/E2/E3 suficiente |

### 7.3 Requisitos de no-bypass adicionales

Cualquier diseño debe abarcar conjuntamente:
1. bootstrapNexoContinuityStore;
2. createNexoContinuityStore().initializeExclusive();
3. createNexoContinuityStore().initialize();
4. openNexoContinuityOwner({ allowEmptyInitialization: true });
5. inicialización desde legacyMemory, sin convertir migración excluida en una ruta M0;
6. reexports y callers directos/indirectos, incluyendo imports dinámicos y consumidores externos que sigan UNKNOWN.

La decisión D0-C4 excluye migración automática/dual-write/merge heurístico del alcance operativo M0; la presencia de una ruta legacy no la convierte en autorizada. No cambiar el alcance por inferencia.

**Resultado actualizado:** el bypass no depende de una sola función. El launcher interactivo es un camino válido, pero el conjunto de superficies de inicialización permanece mayor que ese launcher. No existe evidencia de uso de las rutas alternas en la publicación histórica, ni prueba de que estén inalcanzables en el universo P09.

## 8. Estado actualizado

- P01-G: RULE RATIFIED; CLI PATH EXERCISED; no-bypass enforcement GAP / UNKNOWN.
- RE-01/RE-02: IMPLEMENTED / EXERCISED en el alcance histórico; no prueban unicidad de la frontera.
- E2/E3: PARTIAL / NOT CLOSED.
- P09: OPEN / UNKNOWN.
- P05: OPEN; P07-C: UNKNOWN / BLOCKING.
- No se selecciona A/B/C/D. No se modifica runtime, tests, workflows, launcher, package scripts, Lúmina, Termux/POCO, stores ni PR #110/#111.


## 9. Contraste con los tests existentes — sin ejecutarlos

La inspección estática de tests existentes aporta una confirmación adicional de la superficie API:

- `tests/nexo/continuity-bootstrap-launcher.test.mjs`, blob `ad470a44fbd98ee465baedd55ef3ffe4ccf2d590`, primero comprueba que ejecutar el launcher sin TTY devuelve `INTERACTIVE_TERMINAL_REQUIRED` y no crea el archivo. Después importa directamente `bootstrapNexoContinuityStore` desde el servicio y lo usa para crear con éxito un fixture temporal sin pasar por el launcher/TTY. Esto es evidencia de que el contrato de la API directa es deliberadamente no interactivo; no es una ejecución nueva ni uso del objeto real.
- `tests/nexo/continuity-contract.test.mjs`, blob `05f406fae4ed177a78fe976c5b140dda79e4f405`, importa el store factory y el servicio directamente y ejercita initializeExclusive/bootstrap sobre fixtures temporales. Confirma que esas APIs son parte de la superficie de test del producto.
- `tests/nexo/continuity-service-options-input-guard.test.mjs`, blob `277cb0d2974609a85693bef27446a2f9f9b3d1da`, cubre getters/prototipos y una ruta legacyMemory. No cubre una prueba positiva de allowEmptyInitialization propio; el soporte se confirma en la implementación de continuity-service, no en un test ejecutado aquí.

**Lectura correcta:** los tests prueban que la CLI requiere terminal, pero no establecen que la inicialización de producto solo pueda ocurrir a través de esa CLI. Al contrario, ejercitan la API directa en scratch fixtures. No se debe cambiar estos tests ni su intención por inferencia; una futura modificación requeriría mapear el requisito exacto, preservar la prueba de lógica de store y añadir una prueba separada de no-bypass del entrypoint de producción, con revisión independiente.

No se ejecutó ningún test. Los blobs de tests son referencias estáticas del snapshot y sus resultados no se promocionan a PASS en este bloque.


## 10. Reconciliación de callers conocidos (2026-11-28)

La lectura de Chronicle append confirma que su caller productivo conocido bloquea explícitamente cuando initializeContinuity=true, antes de store I/O, con NEXO_M0_CONTINUITY_BOOTSTRAP_OPERATION_SEPARATION_REQUIRED. El paso posterior a openNexoContinuityOwner pasa ese valor, pero solo después de la condición que bloquea true. No atribuir a Chronicle append un uso real de allowEmptyInitialization.

En el conjunto de archivos de producto revisado, el caller productivo visible de bootstrap directo es el CLI dedicado; las llamadas directas adicionales observadas están en tests sobre fixtures. Esto reduce el claim de bypass: no hay evidencia de un caller productivo alterno ya observado. Sin embargo, los exports directos/reexports siguen siendo importables y consumidores externos/dinámicos permanecen UNKNOWN bajo P09. La brecha es de capacidad exportada + cobertura incompleta, no evidencia de uso runtime no autorizado.

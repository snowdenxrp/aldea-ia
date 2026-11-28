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

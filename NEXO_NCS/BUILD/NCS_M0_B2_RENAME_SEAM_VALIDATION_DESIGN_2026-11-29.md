# NCS M0 — Diseño de validación del seam B2 en fsModule.rename

**Fecha:** 2026-11-29  
**Rama:** `ncs-m0-b2-claude-delta-reconciliation-2026-11-29`  
**Base:** `ad8997a7354f55a4b7eb82353573ab524e0f679d`  
**Estado:** DISEÑO DOCUMENTAL; NO EJECUTADO; NO IMPLEMENTA TESTS NI RUNTIME.

## 1. Pregunta que debe resolver

¿La llamada `fsModule.rename(tempPath, filePath)` dentro de `writeEnvelope()` puede usarse como seam determinista P07 V2.3 para intercalar un actor B después de la última verificación relevante y antes de la operación real, manteniendo la llamada real a `fs.rename`?

La interfaz `fsModule` es una dependencia inyectada por `createNexoContinuityStore`; la implementación de producción usa `node:fs/promises`. Las pruebas actuales inyectan wrappers, pero no realizan la sustitución adversarial pre-rename. El diseño debe ser adversarialmente validado antes de escribir o ejecutar el test.

## 2. Hipótesis de seam (no aceptada todavía)

Un wrapper de test sobre `fsModule.rename` podría:
1. recibir exactamente los argumentos `from` y `to` emitidos por `writeEnvelope`;
2. coordinar el actor B mediante IPC/barrera determinista;
3. capturar el estado T3 del destino;
4. invocar exactamente una vez el `fs.rename(from,to)` real;
5. capturar T4/T5 y devolver el resultado real sin simularlo.

El wrapper no debe sustituir la operación por una función fake, cambiar argumentos, alterar el resultado ni ejecutar cleanup alternativo. La intercalación debe suceder antes de reenviar a la API filesystem real. Se debe justificar por qué este límite de dependencia cuenta como seam interno del producto bajo P07 V2.3 y no como hook externo decorativo.

## 3. Fixture y límites

- Usar exclusivamente un directorio temporal aislado creado por el test; nunca la ruta real de Continuity ni stores de usuario.
- Usar filesystem real de la máquina de test para `open`, `fstat`, `stat`, `rename`, `readlink/readdir` cuando aplique.
- Mantener abierto un descriptor del B-sentinel durante toda la intercalación.
- Identificar el objeto A-temporary, el destino preexistente y B-sentinel como roles distintos.
- Registrar runtime, Node, libuv, filesystem/mount y SHA exacto de código/tests.
- La prueba en Node 22 solo sería caracterización del entorno CI. No se extrapola a POCO/Android/Termux Node 26.4.

## 4. Subcasos separados obligatorios

### A. Actor B = RAW (caracterización del límite)

1. A inicializa un store de fixture y comienza `commitIfCurrent`; la operación adquiere el lock y valida la revisión actual.
2. A escribe el temporal y alcanza el wrapper inmediatamente antes de la llamada real a rename.
3. B, sin participar en la admisión, sustituye el nombre destino por un B-sentinel independiente, conservando un fd abierto al sentinel.
4. El wrapper verifica que `stat(filePath)` refiere al mismo objeto que `fstat(B-sentinel-fd)`, registra nlink/namespace y reenvía a `fs.rename(tempPath,filePath)`.
5. Tras la syscall real, registrar el fd del sentinel, su nlink, la resolución de `filePath`, el objeto publicado y el inventario de nombres.

Interpretación: caracteriza si la operación name-bound desplaza el sentinel. No convierte RAW en COVERED ni autoriza un claim universal. Si R1 incluye ese actor/capacidad y el claim exige protegerlo, el resultado adverso debe conservarse; no recategorizarlo después de observarlo.

### B. Actor B = COVERED (serialización)

1. A mantiene la admisión/lock real del store y alcanza el mismo wrapper.
2. B es un proceso independiente que intenta una operación pública del mismo store y del mismo objeto de coordinación; no modifica el filesystem directamente.
3. El harness confirma por IPC que B intentó adquirir y quedó contenido por el lock, sin usar sleeps como sincronización.
4. A ejecuta la llamada real a rename y libera el lock.
5. B continúa, lee la revisión posterior y su operación con expectedRevision obsoleto debe terminar en conflicto, no mutar el estado anterior.

Interpretación: posible evidencia `SERIALIZATION` para los dos participantes demostrados. No es `PASS_GATE` sin cobertura P09 completa, APP-OWNER, R-OBJ/R-NAME, fingerprint, dependencias y claim de actores cerrado.

## 5. Observables obligatorios

- **T0:** operación A, proceso, entrypoint, actor_B_class fijada antes de ejecutar.
- **T1:** APP-OWNER de A y B por separado (objeto, operación, rol, lifecycle); FS-OWNER por objeto/proceso separado.
- **T2:** nombre destino, directorio padre/namespace, objeto original, fd, nlink y centinelas baseline.
- **T3:** dentro del wrapper inmediatamente antes de reenviar a la syscall real; `fstat(B-sentinel-fd)`, `stat(filePath)`, identidad del padre/dirfd disponible, mount context, argumentos exactos.
- **T4:** resultado/error de la llamada real `fs.rename`; mantener descriptor del sentinel y enlazar su identidad con el destino observado en T3.
- **T5:** `fstat` del sentinel, `stat(filePath)`, nlink, contenido/hash por fd, inventario namespace y destino publicado.
- **T6:** resultado de negocio, release y readmission separados; no inferir éxito global desde commit local.
- **T7:** SHA de source/test, blobs, Node/libuv, filesystem/mount, evidencia cruda y actor class.

Si el entorno no puede demostrar identidad del objeto realmente afectado o continuidad temporal del nombre, resultado UNKNOWN. Una lectura final sin evidencia T3 no satisface R-OBJ/R-NAME.

## 6. Controles e invalidación

- Control sin intercalación: demostrar que el wrapper alcanza el rename real y el commit normal se comporta como se espera.
- Control de sustitución: demostrar que B realmente reemplazó el nombre antes de la llamada real.
- Confirmar que el sentinel tenía fd abierto y que el fd sigue refiriendo al mismo objeto después de la operación.
- No usar sleeps; usar IPC, promesas/barreras y confirmación explícita de eventos.
- Si el wrapper no llama al rename real, modifica el orden del producto o no demuestra T3, INVALID.
- Si no se puede enlazar el objeto del fd con el nombre en T3, UNKNOWN.
- Un resultado RAW es caracterización de límite, no prueba de serialización.
- Un resultado COVERED solo puede producir SERIALIZATION dentro del alcance de ese participante; nunca generalizar automáticamente.
- Ningún resultado de este fixture demuestra Android/Termux, durabilidad de power-loss ni ausencia de actores externos/dinámicos.

## 7. Riesgos que la revisión debe refutar o aceptar explícitamente

1. ¿La inyección `fsModule` está suficientemente dentro de la ruta del producto para ser seam interno?
2. ¿El wrapper que sustituye B y luego reenvía a `fs.rename` conserva la semántica y orden de la operación real?
3. ¿La observación `fstat(fd)` + `stat(path)` en T3 y el cambio nlink/post permiten atribuir el objeto afectado por rename, o hace falta otra evidencia?
4. ¿La clase COVERED se demuestra mediante una segunda invocación independiente al mismo lock, sin que el test cree artificialmente la cobertura?
5. ¿La clase RAW corresponde al modelo R1 vigente y al activo exacto, o el test solo demuestra un límite fuera del claim?
6. ¿El resultado negativo demuestra P07-18b/P07-C FAIL para el alcance declarado, o solo PASS_CARAC/DETECTION_ONLY según la tabla V2.3?
7. ¿Qué controles faltan para evitar un falso PASS por observar solo el estado final?

## 8. Estado y prohibiciones

Este documento no autoriza ejecutar el test, modificar runtime/tests/workflows, abrir una ventana R1, operar Continuity real, cleanup/readmission, bootstrap, commissioning ni efectos protegidos. La autorización M0 existente no elimina la necesidad de validar el diseño del oráculo.

B2/P07-C sigue UNKNOWN/BLOCKING. B3/P05 sigue GAP/UNKNOWN/OPEN. Mecanismo seleccionado: NONE.

---

## 9. Revisión adversarial del diseño — disposición documental (2026-11-29)

**Base revisada:** rama `ncs-m0-b2-claude-delta-reconciliation-2026-11-29`; diseño blob previo `5745fb810472cccf47489d6d539ede6a8593da92`; Continuity internal source blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7`; Continuity test blob `5c622a3c3bd95ba996b57e7ee7037f43e33f06da`; P07 V2.3 normative blob `7a6fcd2e3d1c93fc725b43dd903f1d117efb9ee3`; V2.3 oracle blob `b6c4cdcfce1b21d8a6bba23d8df056b763cf002b`; B2 oracle blob `77de4871c87dd3faca295a570b281994a3ea8517`; ratified owner-policy application blob `4531aa5712622ccacbb1f71a8c08217ff8994843`.

### Dictamen

**VALID WITH CONDITIONS — únicamente como seam de caracterización de la operación de publicación `rename(tempPath,filePath)` para P07-18a/18b. NO ES un seam suficiente para validar cleanup/release de locks R1–R5 ni para cerrar B2/P07-C.**

La inyección `fsModule.rename` no es un hook enteramente externo: `continuity-store-internal.mjs` recibe `fsModule` y `writeEnvelope()` invoca `fsModule.rename(tempPath,filePath)` en la ruta de persistencia del producto. Un wrapper que reciba esos argumentos y reenvíe exactamente una vez a `node:fs/promises.rename(from,to)` puede observar/intercalar en el límite de API real invocado por esa ruta. El test existente ya usa esta dependencia para simular fallo previo y respuesta perdida posterior a `fs.rename`; no contiene la sustitución adversarial propuesta.

La validez es estrecha: demuestra el comportamiento de esa llamada de publicación, no la identidad/seguridad de los removedores de lock. Los cinco removedores R1–R5 son llamadas `fsModule.rm(...)` en otras rutas. Ningún wrapper de `rename` las intercepta. Tampoco convierte un `stat(path)` previo en prueba de identidad atómica en el instante de la syscall.

### Hallazgos y corrección mínima

| Severidad | Hallazgo | Disposición / corrección mínima |
|---|---|---|
| CRÍTICA | El diseño puede confundirse con evidencia B2 cleanup/release. `rename` no es ninguno de los removedores R1–R5. | Etiquetar todos los resultados como P07-18a/18b / publicación. No usarlos como prueba de R1–R5, P07-19 cleanup, R-OBJ/R-NAME de `rm` ni PASS agregado B2. |
| ALTA | T3 propuesto (`fstat(B-fd)` + `stat(filePath)`) acredita igualdad observada en ese instante, no continuidad del nombre hasta la operación interna de Node/libuv. | Mantener fd/dirfd del padre y del sentinel; registrar mount/namespace y resolución; incorporar observación de eventos de namespace o syscall tracing validado en el entorno. Si no puede demostrarse la continuidad requerida, R-NAME = UNKNOWN. No afirmar que `stat` y `rename` forman una operación atómica. |
| ALTA | APP-OWNER del destino protegido no nace de que B haya creado un sentinel ni de que el hash/token/path coincidan. | Registrar operación, rol y lifecycle de A-temp y B-sentinel por separado; demostrar la autoridad de A sobre el destino conforme al contrato. El sentinel adversarial no es atribuible a A. FS-OWNER permanece separado. |
| ALTA | El subcaso COVERED no demuestra que B entra por P-03/P-04 antes de cualquier store read. El lock interno del store no equivale por sí solo a admisión de aplicación. | No etiquetar B como COVERED hasta probar la ruta pública efectiva, admisión antes del primer read y retención hasta el último uso. Con evidencia actual P09, clase conservadora = UNCLASSIFIABLE; no reclamar SERIALIZATION. |
| MEDIA | La sustitución del destino debe respetar condiciones reales de `rename`. | Declarar source/destination en el mismo filesystem, tipos compatibles, destino preexistente, mount context y separar rename normal de NOREPLACE. `EXDEV`/tipos incompatibles = BLOCKED o INVALID, no evidencia de atomicidad. |
| MEDIA | El diseño no define suficientemente el vínculo entre el resultado de negocio, release y readmission. | Registrar T6 como tres resultados independientes; ningún commit local implica release confirmado ni readmission segura. |
| MEDIA | El diseño no vincula todavía evidencia a runtime/libuv y al target reclamado. | T7 debe fijar SHA de source/test, Node, libuv, filesystem/mount, entorno, actor class y evidencia cruda. Node 22 CI no caracteriza Node 26.4/Termux. |

### Evaluación por actor

**RAW:** el proceso B del fixture puede declararse RAW por construcción solo para el subcaso aislado si efectivamente ignora el protocolo. El resultado posible es caracterización del límite de `rename`; si el rename real desplaza el sentinel, es un contraejemplo para cualquier claim que pretenda proteger ese destino frente a ese actor. No demuestra que RAW-1/RAW-2 actuales alcancen el mismo objeto protegido ni permite generalizar a todo R1. No convertirlo en COVERED ni en PASS_GATE.

**COVERED:** el diseño actual no demuestra esta clase. Un segundo proceso que simplemente llama al store o espera en un lock no es automáticamente participante cubierto. Debe acreditarse la ruta pública ratificada y la admisión P-03/P-04 antes de cualquier lectura persistente. Hasta entonces: `actor_B_class=UNCLASSIFIABLE`, `harness_verdict=UNKNOWN`, `result_class=NONE`, `product_state=UNKNOWN`; no se permite resultado SERIALIZATION.

### Resultado V2.3 que el diseño podría producir

| Subcaso / observación | harness_verdict | result_class | product_state | Límite |
|---|---|---|---|---|
| Wrapper ejecuta rename real y caracteriza reemplazo normal del destino, sin claim de protección | PASS | PASS_CARAC | UNKNOWN | Solo semántica de publicación en fixture |
| RAW reemplaza el nombre destino y rename real desplaza el sentinel | FAIL si el claim exige proteger ese destino; PASS si solo caracteriza la primitiva | NONE en el contraejemplo; PASS_CARAC en caracterización | STOP para claim de protección; UNKNOWN para caracterización | No prueba prevalencia de RAW en target ni cierra B2 |
| B supuestamente COVERED, pero no se demuestra admisión pública P-03/P-04 | UNKNOWN | NONE | UNKNOWN | No SERIALIZATION |
| Wrapper no reenvía exactamente una vez, altera argumentos/orden o no alcanza rename real | INVALID | NONE | UNKNOWN | Seam inválido |
| T3/T4 no enlazan el objeto afectado o falta continuidad de namespace | UNKNOWN | NONE | UNKNOWN | R-OBJ/R-NAME no demostrados |
| Todos los criterios P07-18b completos para el actor y alcance concreto | PASS solo si controles/oráculo/fingerprint son válidos | PASS_GATE solo con gate_basis y dependencias completas | ESTABLISHED solo para ese gate | El diseño actual no satisface estas precondiciones |

No se asigna ahora ningún resultado de ejecución: no se escribió ni ejecutó el test.

### Observables T0–T7 que siguen faltando para un claim B2 admisible

- **T0:** operación admitida, entrypoint real y clase de B demostrada antes del subcaso.
- **T1:** APP-OWNER de cada objeto/operación/rol/lifecycle; FS-OWNER por separado.
- **T2:** parent dirfd/namespace, mount context, nombre protegido, identidad de source/destination, fd y nlink baseline.
- **T3:** argumentos exactos de la llamada real y observación fd-based del objeto; evidencia de continuidad R-NAME entre observación y operación efectiva.
- **T4:** resultado de la operación efectiva y evidencia del objeto realmente afectado; no solo retorno del wrapper.
- **T5:** fd, nombres, namespace, nlink y eventos transitorios; no solo estado final.
- **T6:** resultado de negocio, release y readmission independientes.
- **T7:** source/test SHA, blobs, Node/libuv exactos, filesystem/mount, actor class, comando/entorno y evidencia cruda.

Para B2 cleanup/release, además falta un seam equivalente en cada operación destructiva real `rm` R1–R5, o una justificación verificable de por qué una única abstracción de cleanup las cubre. Este diseño de rename no aporta esa evidencia.

### Disposición final y límites

1. Conservar el diseño como candidato condicionado para caracterizar P07-18a/18b en filesystem de fixture real.
2. No implementar ni ejecutar hasta cerrar revisión del oráculo y precondiciones; esta revisión documental no amplía autorización.
3. No repetir inventario de removedores, caller census ni crash cuts.
4. La ratificación posterior del propietario sobre lectura de owner se aplica a Continuity y Chronicle: ENOENT confirmado → `not_owned`; otros errores de lectura/I/O/parseo → `UNKNOWN`; bajo UNKNOWN no borrar ni readmitir. Esta decisión resuelve el punto semántico, pero el código actual aún contiene helpers que colapsan errores a null; no hay evidencia de enforcement.
5. B2/P07-C permanece UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mecanismo NONE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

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
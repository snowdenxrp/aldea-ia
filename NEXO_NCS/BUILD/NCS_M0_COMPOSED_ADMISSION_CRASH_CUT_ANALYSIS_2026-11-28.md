# NCS M0 — Descomposición de protocolo compuesto y cortes de crash B2/B3 (2026-11-28)

**Clasificación:** modelo de prueba y análisis adversarial; no es arquitectura seleccionada, no autoriza implementación y no demuestra gates.  
**Base:** matriz O1–O9 reconciliada (blob `44559bd80a6872cdc0a6a4621953de0d7facba6b`), P07 V2.3 ratificado (deltas normativo/oráculos/trazabilidad), decisiones propietarias vigentes y comparación de mecanismos ya preservada.  
**Pregunta:** ¿puede una composición de (a) admisión viva, (b) estado persistente y (c) resolución de rutas/objetos satisfacer B2/B3 sin confundir las propiedades?

## 1. Separación obligatoria de propiedades

La composición solo tiene sentido si cada subsistema tiene una responsabilidad no intercambiable:

| Subsistema | Propiedad que podría aportar | Lo que no demuestra |
|---|---|---|
| Admisión viva (p. ej. lock de kernel por descriptor) | Serialización entre participantes COVERED que bloquean sobre el mismo objeto | Cuarentena tras crash; identidad de ruta; protección de RAW |
| Registro de admisión persistente/transaccional | Estado no disponible que puede sobrevivir al proceso y ser leído por una invocación independiente | Identidad del namespace externo; cleanup replacement-safe; durabilidad física sin contrato/target |
| Resolución anclada (p. ej. dirfd/openat2) | Limitar cómo se resuelven componentes de ruta al abrir | Operación compare-and-unlink; bloqueo durable; APP-OWNER |
| APP-OWNER del producto | Atribuir objeto/operación/rol/lifecycle | No se deriva de PID, token, nombre, hash, inode aislado ni FS-OWNER |
| Oráculo/seam real del producto | Mostrar qué objeto fue afectado por la syscall destructiva | No puede sustituirse por hook externo, barrera del harness ni inspección posterior |

**Conclusión intermedia:** ninguna de estas propiedades implica otra. Un diseño compuesto debe demostrar cada una en su punto real de linealización.

## 2. Máquina de estados mínima para someter a prueba (no decisión de formato)

Se modela solo la semántica requerida, sin escoger SQLite, journal, marker, tabla ni representación:

- `AVAILABLE`: admisión nueva permitida únicamente después de validar íntegramente la raíz y el registro.
- `OWNED(op, APP-OWNER)`: admisión durable concedida a una operación; mientras exista, cualquier nueva invocación distinta falla cerrada.
- `BLOCKED/UNKNOWN`: resultado de operación, release, identidad o persistencia no resuelto; no hay readmisión.
- `AVAILABLE` tras una operación solo es alcanzable por el dueño actual cuando commit de negocio, resultado de release, identidad/atribución y persistencia necesaria están confirmados y el contrato permite finalizar normalmente.
- Salir de `BLOCKED/UNKNOWN` exige el procedimiento manual por incidente ratificado (O6/G5); no se deduce de PID muerto, lock libre, TTL, edad, ENOENT, token, ausencia ni restart.

Nota de semántica O1: una implementación debe demostrar que cualquier estado durable distinto de AVAILABLE se interpreta como bloqueo por una nueva invocación. Si el criterio exige que el valor persistido sea literalmente BLOCKED y no OWNED/IN_PROGRESS interpretado como bloqueo, esa equivalencia no se presume: deberá resolverse en el artefacto de contrato/oráculo antes de implementar.

## 3. Orden de eventos que una composición tendría que demostrar

La siguiente secuencia es una hipótesis de orden, no una arquitectura seleccionada:

1. Validar raíz/namespace y abrir el objeto de coordinación sin recrear silenciosamente un objeto ausente o sustituido.
2. Obtener admisión viva sobre el objeto estable compartido por todos los COVERED.
3. Leer el estado persistente; si no es exactamente AVAILABLE o la lectura no es inequívoca, STOP sin store I/O.
4. Registrar durablemente OWNED, ligado a operación y APP-OWNER. No iniciar store I/O ni dispatch antes de confirmar este paso.
5. Ejecutar la operación admitida.
6. Registrar por separado resultado de negocio y estado de release (O9a/O9b).
7. Solo con resultado de negocio confirmado, cleanup/identidad atribuibles y release normal confirmado, completar la transición normal que permite AVAILABLE.
8. Ante cualquier incertidumbre, conservar estado no disponible y todo residuo; nunca ejecutar cleanup alternativo por nombre.
9. Liberar el lock vivo después de que la transición persistente normal esté confirmada. Si el proceso muere antes, el lock puede desaparecer, pero el registro no disponible debe seguir bloqueando.

Esta secuencia evita que la liberación del lock efímero sea confundida con recuperación. Sin embargo, los pasos 1, 4, 7 y 8 aún carecen de primitiva/target probados.

## 4. Cortes de crash y predicado requerido

| Corte | Estado persistente esperado | Comportamiento de nueva invocación | Qué debe probarse |
|---|---|---|---|
| Antes de admisión viva | AVAILABLE | Puede intentar admisión | Ningún store I/O iniciado |
| Lock vivo adquirido, antes de OWNED durable | AVAILABLE; no se permite aún store I/O | Puede entrar solo tras adquirir el mismo lock | Que el dueño no despacha antes de commit durable |
| OWNED durable, antes de store I/O | No disponible | STOP/BLOCKED | O1/O2; falso positivo aceptable, sin auto-liberación |
| Durante store I/O | No disponible | STOP/BLOCKED | Crash real, reaping y lectura independiente |
| Después de commit de negocio, antes de registrar resultado | No disponible | STOP/BLOCKED; no repetir negocio | O9a y resultado desconocido |
| Resultado de negocio confirmado, release incierto | No disponible | STOP/BLOCKED; no retry/readmisión | O9b, E1/E2/E9 |
| Durante transición persistente de finalización | O bien OWNED/no disponible o AVAILABLE solo si la transacción completa y sus precondiciones fueron durables | Si no se puede determinar, STOP; jamás inicializar como AVAILABLE | Atomicidad, durability y crash cuts del store |
| AVAILABLE durable, lock vivo aún retenido | AVAILABLE | Segunda invocación espera el lock vivo; luego valida estado | Orden de publicación y liberación |
| Después de muerte del dueño | Último estado durable no disponible, salvo finalización normal confirmada antes del crash | STOP/BLOCKED si quedó operación inconclusa | O1: proceso separado; no inferir por PID/edad |
| Registro ausente, corrupto, ilegible, sustituido o path ENOENT | No asumir AVAILABLE | STOP/UNKNOWN; conservar todo residuo | O2/O5 y anti-reinitialization |

**Riesgo crítico:** si el registro persistente puede desaparecer o ser sustituido y el bootstrap crea uno nuevo en AVAILABLE, la composición tiene un fail-open directo. El comportamiento requerido es STOP/UNKNOWN; no recrear ni limpiar el registro anterior automáticamente.

## 5. Contraejemplos que impiden declarar suficiente la composición

### C1 — Lock vivo sin registro durable

Proceso A adquiere flock/OFD, inicia operación, sufre SIGKILL; el kernel libera el lock. B adquiere el lock y entra porque no existe estado persistente. **O1 falla.**

### C2 — Registro durable sin exclusión compartida

A y B leen AVAILABLE simultáneamente desde un diseño sin CAS/transacción linealizable; ambos escriben OWNED y ejecutan store I/O. **Admisión exclusiva falla.** Un archivo de estado con read-modify-write path-based no demuestra CAS.

### C3 — Estado persistente reemplazable

A valida el registro/DB en ruta R; actor B sustituye R por otro objeto/DB vacío antes del siguiente open. La nueva invocación observa AVAILABLE del objeto sustituto. Un dirfd solo ayuda si todas las operaciones posteriores realmente permanecen ancladas a ese descriptor; SQLite/Node path APIs ordinarias no heredan esa garantía automáticamente. **O3/O5 fallan si no hay anclaje y detección del namespace.**

### C4 — DB transaccional y sidecars

Una DB puede serializar transacciones dentro de su propio dominio, pero el VFS, journal/WAL, shared-memory, locking, sidecars, directorio padre y recuperación dependen del filesystem y del modo de apertura. No se puede asumir que un dirfd externo ancla todos esos objetos ni que el contrato fsync cubra archivo y directorio. **O1/O3/O8 siguen UNKNOWN sin VFS/target y evidencia concretos.**

### C5 — Cleanup con dirfd + unlinkat

A hace fstat/stat y confirma inode I1. B reemplaza el nombre por I2. A ejecuta unlinkat(dirfd, name): la operación elimina el objeto que resuelve el nombre en ese instante, potencialmente I2. Dirfd evita ciertos escapes de ruta, no convierte unlinkat en compare-and-unlink. **B2 falla frente a RAW; frente a COVERED solo puede afirmarse seguridad si la admisión realmente impide esa intercalación y la cobertura está demostrada.**

### C6 — Lock file sustituido

A mantiene flock sobre inode I1; B reemplaza el nombre del lock por I2; C abre el nombre y bloquea I2. A y C creen tener exclusión sobre el mismo recurso pero están coordinando inodes diferentes. Un lock advisory no fija el nombre ni protege a escritores que no participan. **O3/O7 fallan sin identidad estable y cobertura.**

### C7 — ENOENT y reinicialización

A termina abruptamente dejando estado ambiguo. B encuentra ENOENT y crea nuevo registro AVAILABLE. **O5 falla** aunque el nuevo registro sea atómico y la DB sea transaccional.

### C8 — RAW-1

Un escritor que ignora la admisión modifica el archivo protegido mediante una ruta configurable de escritura directa. La composición de lock + registro solo protege a quienes la usan. La auditoría O7 documenta la capacidad RAW-1 en `scripts/assistants.mjs`; la observación Termux previa de variables UNSET no elimina esa capacidad ni prueba exclusión universal. **O7/P09 no pueden declararse cerrados** hasta delimitar el claim y demostrar cobertura/exclusión aplicable.

### C9 — APP-OWNER inferido

El registro guarda PID/token/hash/inode, pero no prueba que el objeto afectado sea el que la operación admitida creó/adquirió, con su rol y lifecycle. **B2/O4 falla** aunque el lock y la transacción funcionen correctamente.

## 6. Requisitos de prueba para la composición (si supera diseño)

No ejecutar todavía. Antes de autorizar una implementación, el diseño deberá especificar y después probar:

1. Punto de linealización de admisión: CAS/transacción/operación concreta, exclusividad entre procesos y mismo objeto de coordinación.
2. Punto de durabilidad de OWNED/no-disponible: API exacta, configuración sync, archivo + directorio/sidecars, filesystem objetivo y claim de crash que se pretende sostener.
3. Comportamiento fail-closed ante ausencia, corrupción, permisos, path replacement, alias, mount/namespace y fallo de lectura; sin bootstrap AVAILABLE.
4. Identidad APP-OWNER vinculada al objeto/operación/rol/lifecycle; FS-OWNER separado.
5. Seam interno de P07-19 situado tras el fallo real y antes de la syscall destructiva; syscall exacta y oráculo R-OBJ/R-NAME/fd/nlink/centinelas.
6. Pruebas de COVERED que demuestren serialización real y de RAW separadas como caracterización; UNCLASSIFIABLE = UNKNOWN-STOP.
7. Crash real del dueño y nueva invocación en proceso independiente; separar SIGKILL, restart, filesystem recovery y power-loss.
8. O9a/O9b/O9c como campos y decisiones independientes.
9. Retención indefinida de residuos; ningún TTL, cuota, auto-purge ni readmisión por PID/edad/ENOENT.
10. Revisión independiente de cualquier cambio de tests, asociación de resultados al SHA exacto y CI-VERIFIED solo en el SHA exacto.

## 7. Resultado de diseño

- La composición es **una hipótesis de trabajo útil**, no una solución demostrada.
- No se ha encontrado una primitiva que proporcione compare-and-unlink portable en la API Node/Android documentada.
- dirfd/openat2 no soluciona por sí solo la operación destructiva final.
- flock/fcntl/OFD no proporciona cuarentena durable ni fencing contra sustitución de nombre/RAW.
- Un registro transaccional podría modelar estado no disponible, pero requiere resolver anclaje del namespace, VFS/sidecars, atomicidad, durabilidad y anti-reinitialization en el target.
- RAW-1 mantiene O7/P09 como gate independiente; no se puede ocultar bajo la categoría COVERED.
- No hay base para seleccionar arquitectura ni comenzar implementación de B2/B3 todavía.

**Mecanismo seleccionado:** NINGUNO.  
**B2/O4:** UNKNOWN/BLOCKING.  
**B3/O1/O2/O5:** GAP/UNKNOWN.  
**O7/P09:** UNKNOWN/OPEN; claim amplio afectado por RAW-1.  
**O8/E2-E3:** UNKNOWN/PARTIAL.  
**O9:** PARTIAL.  
**P05/P07:** OPEN; P07-C UNKNOWN/BLOCKING.  
**M0:** INCOMPLETO.

## 8. No ejecución y límites

No se modificó runtime, tests, workflows, configuración, PR #110/#111, Termux/POCO ni stores. No se ejecutaron tests, CI, syscalls, crash injection, filesystem experiments, bootstrap, cleanup, readmission ni efectos protegidos. Este documento no selecciona formato de estado, DB, VFS, syscall, lock ni arquitectura.

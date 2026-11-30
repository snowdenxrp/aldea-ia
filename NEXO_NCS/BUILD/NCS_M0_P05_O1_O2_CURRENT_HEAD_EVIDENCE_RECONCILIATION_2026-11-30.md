# NCS M0 — P05/B3: reconciliación O1/O2 contra HEAD y pruebas existentes

Fecha: 2026-11-30  
Rama: `ncs-m0-b2-chronicle-lock-release-race-2026-11-29`  
HEAD remoto base: `6bca15ace754fb8cac8623b44be20195f4b79d1b`  
Tipo: revisión documental delta-only de código y pruebas existentes; no selecciona mecanismo, no implementa ni ejecuta.

## 1. Pregunta y alcance

Determinar si el código y las pruebas existentes demuestran:

- **O1:** que el estado `BLOCKED` sobrevive a la terminación abrupta del proceso propietario y es observado por una invocación independiente.
- **O2:** que esa invocación descubre el estado previo desde evidencia persistida, sin inferirlo por PID, edad/TTL o ausencia.

Se reutilizan los análisis B2/B3, la matriz O1–O9 y la precisión de alcance de durabilidad del 2026-11-30. No se repiten inventario de callers, crash-cut general, preflight R1, dpkg/APT ni capturas del dispositivo.

## 2. Evidencia exacta inspeccionada

HEAD de rama consultado mediante GitHub:
- `6bca15ace754fb8cac8623b44be20195f4b79d1b`.

Blobs de código en ese árbol:
- `src/nexo/core/continuity-store-internal.mjs`: `c13cfc2b14d46880307b73179bac9f9134dae894`.
- `src/nexo/core/chronicle-store.mjs`: `a239e50a1d9420337864d84f22c31391858cb820`.
- `src/nexo/core/continuity-store.mjs`: `b573d1dc73292dcc07e4742c8ad1a95a64e80d41`.
- `tests/nexo/continuity-store.test.mjs`: `b434443a3ff970e100273ddfa6f5fabc0c1fbe4f`.
- `tests/nexo/chronicle-store.test.mjs`: `de93c0e84cba9da1eb7ba6cfa8a5342ce1460c84`.

Fuentes normativas/analíticas reutilizadas:
- Matriz O1–O9 reconciliada: `NCS_M0_D2_P05_P07_O1_O9_VERIFICATION_MATRIX_2026-11-25_RECONCILED_2026-11-26.md`, blob `44559bd80a6872cdc0a6a4621953de0d7facba6b`.
- Crash persistence/admission obligations: blob `7af04a84748bb1174ca5c361d8d0ed24b8d97a43`.
- B2/B3 ratified decisions crosswalk: blob `4eff5909770e88fd3457ad9b2003f32c1bbbd442`.
- B2/B3 composition sufficiency: blob `903a3c6c00c72d5b0a06be466861de74491dc569`.
- P05/B3 durability scope precision: blob `bd73f073e62f68b1d518f895c98241d8f8e99e50`.

La inspección corresponde a los blobs exactos listados arriba, no a una inferencia desde un snapshot histórico distinto.

## 3. O1 — supervivencia de BLOCKED tras terminar el dueño

### 3.1 Continuity

En el código actual:
- `lockReleaseFailures` es un `Set` de módulo/proceso, no un registro durable.
- El fallo persistente de release añade el path a ese Set.
- Una adquisición posterior en el mismo proceso consulta el path; si obtiene ENOENT, elimina la marca y continúa.
- El registro `owner.json` está dentro del directorio `.lock`; no es un registro de incidente BLOCKED separado ni prueba por sí mismo que la misma identidad de objeto/namespace siga presente.
- El release valida token y después elimina recursivamente por pathname. La revisión B2 existente ya documenta que esa secuencia no vincula atómicamente el objeto leído con el objeto eliminado.

Por tanto, la marca de fallo de release no sobrevive a la terminación del proceso. La permanencia incidental del directorio/owner file puede dejar una señal visible, pero no acredita una cuarentena durable completa frente a ausencia, sustitución o pérdida del path.

### 3.2 Chronicle

Chronicle usa directorio `.lock` y `owner.json`, pero no tiene el Set local de Continuity. Ante un owner record legible, clasifica lock obsoleto usando antigüedad y PID y exige recuperación explícita; ante owner record ausente durante la carrera de creación/release, reintenta/espera según el estado observado.

Eso aporta retención/fallo cerrado en ciertas intercalaciones del path presente. No demuestra que un incidente BLOCKED sobreviva y sea inequívocamente recuperable como estado persistido tras crash, ni que la identidad del objeto de coordinación no haya cambiado.

### 3.3 Dictamen O1

**GAP / UNKNOWN — NO DEMOSTRADO.**

La evidencia no contiene una prueba donde el proceso propietario alcance un estado de release incierto, sea terminado abruptamente, y una invocación independiente observe un BLOCKED durable sin depender de memoria del proceso anterior. Un lock-directory que por casualidad permanece presente no equivale a demostrar el contrato completo de cuarentena durable.

## 4. O2 — descubrimiento independiente sin PID, edad ni ausencia

### 4.1 Predicados del código

Continuity y Chronicle conservan un predicado de obsolescencia basado en:
- edad del directorio superior a `LOCK_STALE_MS = 60_000`;
- PID del owner que ya no aparece vivo.

El resultado de ese predicado es fail-closed (`*_LOCK_STALE_RECOVERY_REQUIRED`), no recuperación automática. Esta distinción importa: el código no usa edad/PID para conceder AVAILABLE en esa rama, pero sí los usa para clasificar el estado y producir el resultado.

Además, ENOENT/ausencia del path o del owner record tiene rutas de reintento específicas. La mera ausencia no constituye un registro persistido que permita a la nueva invocación distinguir una instancia nunca inicializada de una instancia cuyo estado desapareció.

### 4.2 Consecuencia para el oráculo

O2 no exige solamente que un caso obsoleto termine en STOP. Exige que el estado previo sea descubierto desde el estado persistido, sin que PID, edad/TTL o ausencia funcionen como sustitutos de ese estado.

Por ello, un resultado fail-closed basado en `age > 60s && PID dead` es una defensa parcial, pero no satisface el oráculo O2. La lógica de ENOENT/retry tampoco demuestra continuidad de identidad ni historia de la instancia.

### 4.3 Dictamen O2

**POLÍTICA RATIFICADA / ENFORCEMENT NO DEMOSTRADO; CONTRADICTED-CODE PARA EL PREDICADO PID+EDAD Y GAP DE ESCENARIO.**

No se reclasifica como PASS porque la rama de stale lock falle cerrada. La fuente del descubrimiento sigue dependiendo de metadatos PID/edad y del estado actual del pathname; falta una prueba independiente de un estado de coordinación durable con identidad suficiente.

## 5. Qué cubren realmente las pruebas actuales

La revisión del test Continuity identifica tres clases relevantes:

1. **Lock stale sintético:** crea un directorio lock, escribe un owner con PID deliberadamente muerto, retrocede su mtime 120 segundos y comprueba `NEXO_CONTINUITY_STORE_LOCK_STALE_RECOVERY_REQUIRED`. Después elimina manualmente el directorio y verifica que la operación vuelve a funcionar. Esto prueba la respuesta a un fixture PID+edad; no prueba la supervivencia de BLOCKED tras crash real.
2. **Contendiente en proceso separado:** inicia un proceso hijo mientras existe un lock, comprueba que espera, elimina explícitamente el lock desde el proceso padre y verifica que el hijo continúa. Esto caracteriza exclusión/espera interproceso con un lock presente; no termina abruptamente al dueño de un release incierto ni comprueba que un estado BLOCKED sobreviva.
3. **Fallo persistente de release:** inyecta fallos en `rm`, comprueba resultado de negocio separado del resultado de release y comprueba que el mismo proceso falla cerrado al volver a adquirir. Es útil para el contrato local, pero no sustituye a un proceso nuevo después de SIGKILL.

No se encontró en el test inspeccionado un escenario que reúna: dueño en release incierto → SIGKILL del dueño → proceso nuevo independiente → lectura de BLOCKED durable → rechazo sin PID/edad/ENOENT como criterio de estado.

La mera presencia de `spawn` en el test no debe describirse como prueba de crash durability: el hijo caracterizado es un contendiente mientras el lock existente se elimina explícitamente por el padre.

En Chronicle, el test también usa procesos hijos para dos append concurrentes y comprueba que ambos commits terminan correctamente. Ese escenario prueba serialización/coordinación de participantes cooperativos durante operación normal; no mata al dueño en release incierto ni exige que un sucesor descubra BLOCKED tras su terminación. Su fixture stale también fabrica PID muerto + mtime antiguo y comprueba STOP, no una transición real de crash.

## 6. Precisión del alcance de durabilidad

La ratificación P05-C exige el nivel mínimo de **muerte/crash del proceso propietario y nueva invocación independiente en el mismo sistema operativo**. La precisión documental del 2026-11-30 separa ese nivel de:
- reinicio del sistema/kernel;
- pérdida abrupta de energía y recuperación del filesystem.

Los niveles de reinicio y power-loss no se elevan a claims ratificados independientes por inferencia. Tampoco se declara que el nivel mínimo esté demostrado: sigue faltando la prueba de O1.

## 7. Resultado consolidado y no-regresión

| Obligación | Resultado de esta reconciliación |
|---|---|
| O1 — BLOCKED sobrevive al proceso dueño | GAP / UNKNOWN; no hay crash-owner + successor proof |
| O2 — descubrimiento independiente | Política ratificada; enforcement abierto; PID/edad/ausencia no satisfacen el oráculo |
| P05/B3 | OPEN / GAP / UNKNOWN |
| P07-C/B2 | UNKNOWN / BLOCKING; fuera del alcance de cierre de esta nota |
| P09 | OPEN / NOT ENFORCED |
| O6 | Política de no recuperación automática ya ratificada; no se reabre |
| O7 / O8 / O9 | UNKNOWN / UNKNOWN / PARTIAL |
| `authorization` | NOT_EVALUATED |
| Commissioning / protected effects | STOP |
| NCS M0 | INCOMPLETE |

No se reabren decisiones ratificadas, no se selecciona DB/marker/tombstone/epoch/journal/daemon/lock ni composición, y no se define un procedimiento de recovery.

## 8. Límites de esta unidad

Solo lectura documental de GitHub: código, tests, contratos y análisis ya existentes. No se modificó runtime, tests, workflows o configuración; no se ejecutó CI, tests, Termux/POCO, R1, tracing, stores, bootstrap, cleanup, readmission, commissioning ni efectos protegidos.

## 9. Próximo paso documental

O1/O2 no requieren repetir el inventario ni volver a comparar familias de mecanismos. La brecha está acotada: no existe prueba de crash del dueño con sucesor independiente y el predicado actual sigue usando PID/edad. La siguiente revisión debe mantenerse dentro de esa frontera y comprobar si algún artefacto ya existente demuestra esa secuencia sin volver a ejecutar el dispositivo ni seleccionar una arquitectura. Si no existe, conservar GAP/UNKNOWN/STOP y dejar explícito que cerrar O1/O2 exige resolver primero la decisión de mecanismo y su autorización correspondiente.

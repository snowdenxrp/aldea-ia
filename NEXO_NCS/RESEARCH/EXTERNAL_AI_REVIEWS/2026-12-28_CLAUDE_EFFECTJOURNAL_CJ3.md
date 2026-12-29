# NCS M0 — Recuperación y pérdida de obligaciones en effectJournal

Tercera intervención · 2026-12-28 · rama `ncs-m0-claude-adversarial-audit-2026-12-28`, commit `49f5a74`

Método: lectura estática en modo solo lectura. Los archivos no venían adjuntos; los leí de la rama, junto con el owner, el almacén Chronicle, su adaptador y el caso de uso `chronicle-append`. No ejecuté pruebas ni modifiqué el repositorio. **CONFIRMED** significa que el código hace eso dado el estado indicado, no que lo haya observado en ejecución. Rutas relativas a `src/nexo/`.

## Dictamen

**Sí.** NCS puede perder una obligación PREPARED y volver a admitir y despachar la operación, porque antes de despachar no consulta ninguna otra evidencia.

- **Misma misión:** si la entrada desaparece, se vuelve a invocar el handler. Con Chronicle intacto, su deduplicación evita una entrada doble. No encontré ningún camino de NCS que borre la entrada solo por una caída del proceso.
- **Misión con ID nuevo:** no hace falta perder nada. `recordMission` no mira las obligaciones abiertas, así que el mismo contenido se puede anexar otra vez mientras la anterior sigue sin resolver. Si eso es una brecha depende de cómo se defina "la misma obligación".
- **Sin adversario:** dos invocaciones concurrentes pueden dejar registrado de forma permanente `not_applied` para un efecto que sí se aplicó. Es el hallazgo principal.

## 1. Cadena PREPARED → efecto → reconciliación → terminal

```text
runNexoChronicleAppend                         application/chronicle-append.mjs
  si falta la misión: recordMission            status=planned, sin entrada
  |  K0: caída -> el reintento despacha (correcto: nada se despachó)
executeNexoStepWithContinuityOwner             core/owner-backed-runtime.mjs
  ¿hay entrada con la clave missionId:stepId?  L185
    sí, settled   -> solo registra outcome
    sí, prepared  -> reconcilePrepared (solo observa)
    sí, otro      -> UNRESOLVED, sin redespacho
    NO            -> controles sobre misión/attempts, y sigue
  recordPrepared -> CAS temp + rename          L288   (sin fsync)
  |  K1: prepared durable ante caída de proceso, efecto no iniciado
  adapter.executePrepared                      L348
    store.append(operationKey) -> Chronicle    efecto
  |  K2: efecto aplicado; diario = prepared; executions vacío
  recordExecutionLineage                       L371   escribe executions
  |  K3: diario = prepared; executions con resultado
  reconcilePrepared -> el verifier lee Chronicle
    applied     -> settled_observed
    not_applied -> reconciled_observed         (sin salida posterior)
    unknown     -> sigue prepared
  |  K4: settled_observed, sin attempt
  recordOutcome                                terminal
```

En K1–K3 el reinicio encuentra `prepared` y solo observa. En K4 registra el outcome sin redespachar. `UNKNOWN` es un valor de retorno, no un estado que el diario canónico persista: lo durable es `prepared`.

## 2. Tabla A–E

| Caso | Afirmación | Clasificación |
| --- | --- | --- |
| A1 | Una caída de proceso tras PREPARED confirmado provoca redespacho en la ruta owner | REFUTED |
| A2 | Ausencia de la entrada + misión `planned` basta para despachar | CONFIRMED |
| A3 | Una pérdida de energía puede perder PREPARED y conservar el efecto | UNKNOWN |
| A4 | La ruta legacy `executeNexoStep` garantiza PREPARED durable | REFUTED (depende del adaptador) |
| B1 | El efecto puede haber ocurrido con el diario en `prepared` | CONFIRMED |
| B2 | El efecto puede haber ocurrido con el diario en `reconciled_observed/not_applied` | CONFIRMED (ventana de código) |
| B3 | El efecto puede quedar sin ninguna entrada solo por fallo de proceso | REFUTED |
| C1 | Borrar solo PREPARED se detecta antes de despachar | REFUTED |
| C2 | `executions` detecta la pérdida después de despachar, pero no persiste el veto | CONFIRMED |
| D1 | Un snapshot vacío es estructuralmente válido | CONFIRMED |
| D2 | El almacén canónico expulsa obligaciones por límites | REFUTED |
| D3 | Existe tombstone o archivo de obligaciones expulsadas | REFUTED |
| E1 | Sin entrada, `replanPersistedNexoMission` deja de vetar por diario | CONFIRMED |
| E2 | Ese sucesor se puede despachar por la ruta owner-backed | REFUTED |
| E3 | Un ID nuevo se admite con una obligación equivalente abierta | CONFIRMED |

## 3. Evidencia

### A — PREPARED, caída, reinicio

**A2.** `core/owner-backed-runtime.mjs`, L183–293. Secuencia: `runNexoChronicleAppend` → `executeNexoStepWithContinuityOwner` → `recordPrepared` → `executePrepared`.

```js
if (existing.length > 0) { /* recuperación */ }
// si no: supports, mission.status, reconstrucción, dependencias
prepared = await owner.recordPrepared({ expectedRevision: current.storeRevision, operation });
```

- Precondiciones: misión y paso `planned`, sin attempts, sin entrada para la clave.
- `recordPrepared` (`core/continuity-owner.mjs` L396–515) tampoco lee `executions` ni Chronicle.
- Resultado observable: `dispatchAttempted: true`. El handler recibe `already_present` si la entrada de Chronicle existe (`core/chronicle-store.mjs` L324–327), así que no se duplica.

**A3.** Ni continuidad (`writeEnvelope`, L195–211) ni Chronicle hacen fsync, y Chronicle lo declara (L202). El orden de durabilidad entre los dos archivos depende del sistema de archivos. No demostrado.

**A4.** `runtime.js` L130–133 llama a `adapter.execute` sin escribir intención por sí mismo. `shared/effect-adapter.mjs` la anota en `executionJournal` si se configuró, y solo la hace durable si existe `persistPreparedIntent`. El resultado se vuelca a `memory` después del efecto (`commitRuntimeOutcome`, L74–105). No encontré llamadores de producción.

### B — Efecto ejecutado, estado terminal no persistido

**B1.** Puntos K2 y K3. El reinicio observa Chronicle y asienta. Es el comportamiento correcto.

**B2.** No hay exclusión entre invocaciones durante el despacho: los locks cubren cada operación de almacén, no la secuencia.

1. P1 persiste PREPARED y todavía no ha hecho `append`.
2. P2, con los mismos argumentos, ve `prepared` y llama a `reconcilePrepared`.
3. El verifier no encuentra la entrada: `not_applied` (`adapters/chronicle-observation.mjs` L83–97).
4. P2 persiste `reconciled_observed` (`core/continuity-owner.mjs` L847).
5. P1 ejecuta `append` sin revalidar. Su `recordExecutionLineage` devuelve conflicto de revisión.
6. Toda invocación posterior responde `NEXO_CHRONICLE_EXISTING_OBLIGATION_UNRESOLVED`.

Resultado: efecto aplicado, evidencia durable que dice `not_applied` y ningún camino de código para corregirla. No hay doble ejecución. Una ausencia momentánea queda convertida en observación persistida.

La misma transición ocurre tras una caída en K1: la obligación queda bloqueada para siempre. Es seguro, pero sin recuperación.

### C — Eliminación selectiva de PREPARED

| Estructura | ¿Detecta antes del despacho? | Motivo |
| --- | --- | --- |
| `missions` | No | `recordPrepared` no cambia el estado de la misión; sigue `planned` |
| `attempts` | Solo si ya hay outcome | En K1–K3 no existe |
| `executions` | No | Solo se lee en `recordExecutionLineage`, posterior al despacho |
| Chronicle | No | Sin entrada no se llama al verifier; solo deduplica en `append` |
| Identidad `missionId:stepId` | No | No hay registro de claves usadas aparte del diario |
| Contrato | No | `continuity-contract.mjs` L108–201 valida prepared → misión, no execution → entrada |

**C2.** Si la pérdida ocurre tras K3: se vuelve a despachar, el nuevo resultado dice `already_present` en vez de `committed` y `recordExecutionLineage` devuelve `NEXO_EXECUTION_RESULT_MISMATCH` (L601). Queda una PREPARED recién creada. En la siguiente invocación se observa `applied`, se asienta y se completa. `executions` conserva el resultado antiguo y la discrepancia no queda como veto.

### D — Snapshot vacío o diario truncado

- **Estructural:** `continuity-snapshot.mjs` L26–50 exige los arreglos, no contenido. `effectJournal: []` junto a misiones y `executions` es válido.
- **Operativo, archivo ausente:** `chronicle-append` se niega (`NEXO_CONTINUITY_INITIAL_STATE_UNKNOWN`) y rechaza inicializar en la misma llamada (L296). Es una buena barrera.
- **Operativo, archivo presente pero vacío:** la misión ausente se registra de nuevo (L357–388) y se despacha. Chronicle responde `already_present` y NCS la completa como historia nueva.
- **Límites:** el núcleo no importa `mission-memory.mjs`; al exceder un límite rechaza, no recorta. En la proyección legacy, `retainEffectJournal` solo expulsa estados terminales y conserva `prepared` y desconocidos, sin dejar tombstone.
- **Monotonía:** `commitIfCurrent` (L479) acepta un candidato válido que omite una entrada `prepared`. Ningún invariante exige que las obligaciones solo crezcan.
- **Pruebas:** `tests/nexo/restart-reconstruction.test.mjs` acepta `effectJournal: []` con historial, en la proyección legacy. No revisé todas las pruebas del almacén canónico.

### E — Replanificación y misión sucesora

**E1.** `runtime.js` L54–70 y `orchestrator.js` L23–39. Condiciones para crear sucesor:

- La misión anterior se reconstruye como `needs_replan` o `blocked`.
- No hay entrada `prepared`, `settled_observed` ni `reconciled_observed` de esa misión.
- No consta `EFFECT_OUTCOME_UNKNOWN` en la evidencia del paso.
- Hay una razón textual.

Sin la entrada desaparece el veto del diario. Quedan el código UNKNOWN en `attempts` (si llegó a persistirse) y `doNotRepeat`. El sucesor recibe otro `missionId` y por tanto otra clave. La función trabaja en memoria y no tiene llamadores de producción.

**E2.** `owner-backed-runtime.mjs` L160–180 solo habilita `chronicle_append`, y rechaza las acciones de reparación. Lo impide la lista de acciones, no el conocimiento de la obligación anterior.

**E3.** `recordMission` (`core/continuity-owner.mjs` L193–239) y `recordNexoMissionInSnapshot` solo comprueban que el ID no esté ligado a otro contenido.

```text
A:step-1 prepared (efecto aplicado, sin asentar)
chronicle-append --mission B, mismo contenido
  -> admite B, clave B:step-1, anexa otra vez
```

Es una brecha solo si la política considera que mismo contenido es la misma obligación. El código define la identidad como `missionId:stepId` y deja esa decisión al llamador.

## 4. Invariantes garantizadas (por lectura)

- No se despacha sin confirmación de PREPARED comprometido en la revisión siguiente.
- Una entrada existente para la clave nunca provoca redespacho.
- Chronicle no anexa dos veces la misma `operationKey`; con otro contenido devuelve conflicto.
- Un archivo de continuidad ausente o ilegible no se regenera desde `chronicle-append`.
- El almacén canónico no recorta el diario en silencio.

## 5. Invariantes no garantizadas

- Toda obligación despachada sigue visible en el diario.
- Todo registro en `executions` tiene su entrada en `effectJournal`.
- Una clave ya despachada queda recordada fuera del diario.
- `not_applied` solo se registra cuando ya no puede haber un despacho en vuelo.
- Una obligación abierta impide admitir otra misión equivalente.
- Durabilidad y orden entre continuidad y Chronicle ante pérdida de energía.
- Independencia de Chronicle como autoridad: es otro archivo, con el mismo usuario y sin ancla externa. No está demostrada.

## 6. Pruebas preparadas, no ejecutadas

Todas usan un directorio creado con `mkdtemp`, almacenes propios y `continuity.json` y `chronicle.json` nuevos. Los handlers se envuelven con un contador.

| ID | Fixture y estado inicial | Operación adversarial | Esperado | Demuestra brecha |
| --- | --- | --- | --- | --- |
| T1 | Misión A planned, Chronicle vacío | Terminar el proceso hijo al entrar al handler; reiniciar | Sin redespacho | Contador > 0 tras el reinicio |
| T2 | Igual | Inyectar fallo en el `commitIfCurrent` del asentamiento, tras `append` | Diario `prepared`; el reinicio asienta | Redespacho o completado sin asentamiento |
| T3 | Estado K3 | Quitar solo la entrada prepared | Veto antes de despachar | `dispatchAttempted: true` |
| T4 | Memoria legacy con 1 prepared y 250 terminales; aparte, almacén en su límite | Añadir registros | Prepared conservada o rechazo | Prepared ausente |
| T5 | Snapshot con misiones y executions, diario `[]` | Cargar e invocar | Rechazo por incoherencia | Carga aceptada |
| T6 | Misión blocked con razón, sin código UNKNOWN, entrada quitada | `replanPersistedNexoMission` | `not_replanned` | `status: "planned"` |
| T7 | Misión ausente o planned, Chronicle con A:step-1, diario `[]` | `runNexoChronicleAppend` | Bloqueo | Handler invocado y completado |
| T8 | Dos owners sobre los mismos archivos | Pausar P1 antes de `append`; ejecutar P2; reanudar P1 | Sin `not_applied` persistido | `reconciled_observed` con entrada en Chronicle |
| T9 | A:step-1 prepared y aplicada | Invocar con misión B y mismo contenido | Depende de la política | Dos entradas iguales |

## 7. Evidencia que falta

- Las pruebas de `tests/nexo/` sobre owner-backed y el almacén canónico, para saber si T1, T3 u T8 ya están cubiertas.
- El punto de entrada del bootstrap separado y quién puede invocarlo.
- La norma que define la identidad de una obligación (misión y paso, o contenido), necesaria para clasificar E3.
- La norma sobre si una reconciliación puede correr mientras el despacho original sigue vivo.
- El sistema de archivos objetivo, para A3.

Estado sin cambios: authorization `NOT_EVALUATED`, M0 incompleto.

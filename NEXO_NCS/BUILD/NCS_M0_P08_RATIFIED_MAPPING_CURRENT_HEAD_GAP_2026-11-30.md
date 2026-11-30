# NCS M0 — P08: mapping ratificado frente a implementación current HEAD

**Fecha:** 2026-11-30  
**Rama:** `ncs-m0-b2-chronicle-lock-release-race-2026-11-29`  
**HEAD remoto evaluado:** `96f686fab7bba7d6f73b5748243e7e541d18e257`  
**Tipo:** reconciliación delta-only de decisión ratificada, fuente y pruebas.

## 1. Dictamen

La decisión P08 ya está **RATIFICADA**: una única root canónica deriva `<root>/.nexo-continuity.json` y `<root>/.nexo-chronicle.json`; la operación normal no acepta rutas independientes ni fallback ambiental; la inicialización de Chronicle es una operación separada con admisión/autorización propia; append no inicializa Chronicle y no comparte invocación con su inicialización.

La implementación actual no satisface todavía esa decisión:

- los CLIs y APIs siguen aceptando rutas independientes de Continuity y Chronicle;
- no hay un resolver común root→stores demostrado en los entrypoints revisados;
- el CLI de Chronicle conserva `--initialize-chronicle`;
- `runNexoChronicleAppend()` puede inicializar Chronicle dentro de la misma invocación de append;
- los tests positivos actuales codifican esa conducta, por lo que deberán migrarse a pruebas negativas y a una prueba de inicialización separada.

**P08: MAPPING RATIFICADO / ENFORCEMENT E IMPLEMENTACIÓN OPEN.** No se reabre la decisión del propietario ni se selecciona un mapping alternativo.

## 2. Autoridad y regla aplicable

La delta propietaria P08/P09 del 2026-11-09, registrada en `STATUS.md`, ratifica:

1. root única canónica;
2. destinos normales derivados: `.nexo-continuity.json` y `.nexo-chronicle.json`;
3. prohibición de rutas independientes y fallback ambiental en operación normal;
4. inicialización Chronicle separada, con admisión y autorización del destino;
5. append no inicializa Chronicle;
6. init y append no comparten invocación.

La reconciliación histórica P08 del 2026-11-07 contenía un mapping todavía no ratificado. Su descripción de brechas y sidecars conserva valor técnico, pero su etiqueta histórica `LAYOUT UNSELECTED` queda supersedida por la ratificación del 09-11.

## 3. Fuentes current HEAD

| Archivo | Blob |
|---|---|
| `scripts/nexo.mjs` | `e471eb478a09aa8a9a8323795583e198cdf0a127` |
| `scripts/nexo-chronicle-session.mjs` | `30a53de2f108aa255a1dfd61ce78c19788de160b` |
| `src/nexo/application/chronicle-append.mjs` | `898c5af1e93734666e2924a675503739ed17e9bf` |
| `src/nexo/application/continuity-queries.mjs` | `e1915e94e53e71d37a37952fead37ba62bdae79a` |
| `src/nexo/application/index.mjs` | `fd2f219f5f3731cb0badfe0b4ab2f26afdea14c3` |
| `src/nexo/core/continuity-service.mjs` | `8dbb81a21139bff03b8887ae9686d19b690deb04` |
| `src/nexo/core/continuity-store.mjs` | `b573d1dc73292dcc07e4742c8ad1a95a64e80d41` |
| `src/nexo/core/chronicle-store.mjs` | `a239e50a1d9420337864d84f22c31391858cb820` |
| `tests/nexo/chronicle-runtime.test.mjs` | `96704027abe6dbde308ce9b86a4597985afe3069` |

## 4. Brechas observadas

### P08-A — root única no aplicada en los CLIs

- `scripts/nexo.mjs` acepta `--continuity` para status, mission-status, mission-plan, mission-draft-preview y mission-request-preview; no recibe una root única ni deriva el destino.
- `scripts/nexo-chronicle-session.mjs` acepta `--continuity` y `--chronicle` como valores separados.
- `src/nexo/application/continuity-queries.mjs` recibe `continuityPath` y entrega ese path directamente a la facade del store.
- `src/nexo/application/chronicle-append.mjs` acepta `continuityPath` y `chroniclePath` por separado y crea cada store con su propio `filePath`.

**Resultado:** el resolver compartido root→stores no está aplicado en las superficies revisadas. Los paths independientes permanecen como contrato efectivo.

### P08-B — Chronicle init sigue dentro de append

El parser de `scripts/nexo-chronicle-session.mjs` reconoce `--initialize-chronicle` y lo convierte en `initializeChronicle: true`.

En `runNexoChronicleAppend()`:

1. valida los dos paths independientes y el flag `initializeChronicle`;
2. construye ambas stores por separado;
3. hace preflight/lectura de ambos stores;
4. si Chronicle falta y el flag está activo, abre Continuity owner;
5. después ejecuta `chronicleStore.initialize()`;
6. continúa con la operación append.

El flag `initializeContinuity` sí se rechaza por separación de operación, pero `initializeChronicle` permanece habilitado. Esto contradice directamente la regla P08 de que Chronicle initialization sea un caso de uso separado y que append nunca inicialice.

### P08-C — tests codifican la conducta antigua

`tests/nexo/chronicle-runtime.test.mjs` contiene:
- una invocación CLI exitosa con `--continuity`, `--chronicle` y `--initialize-chronicle`, que crea Chronicle y registra el append;
- pruebas de API directa con `initializeChronicle: true`;
- pruebas de estado corrupto/ausente y de preflight de ambos stores;
- una prueba de separación que bloquea la inicialización combinada de Continuity, pero permite inicialización de Chronicle dentro de append.

Estas pruebas no deben simplemente eliminarse ni debilitarse. Al implementar P08, el contrato debe migrarlas a: append con Chronicle ausente => BLOCKED sin crear archivo/sidecar; opción `--initialize-chronicle` en append => rechazo antes de I/O persistente; initializer separado => destino derivado de la misma root, con su propia admisión/autorización y sin append.

### P08-D — admisión D1–D6 sigue siendo dependencia separada

El preflight de Chronicle append lee ambos stores antes de abrir el Continuity owner. El checkpoint P09 ya documenta esta violación de pre-read admission; no se repitió el caller census ni se reabrió P09.

La existencia futura de un resolver común no sustituye la admisión D1–D6 ni resuelve P05/B3 o P07-C/B2.

## 5. Secuencia permitida

No se modifica runtime ahora: P05/B3 durable BLOCKED y P07-C/B2 replacement-safe siguen siendo dependencias abiertas; P09 pre-read permanece OPEN/NOT ENFORCED. La secuencia segura es:

1. conservar P08 mapping como RATIFICADO, sin volver a pedir decisión sobre nombres;
2. resolver P05/P07 y sus oráculos de admisión/cleanup;
3. cuando las dependencias permitan implementación, introducir un resolver puro/común que derive ambos paths desde la única root, sin rutas alternativas ni fallback ambiental;
4. separar Chronicle initializer como operación independiente y prohibir `initializeChronicle` en append antes de cualquier lectura/escritura persistente;
5. migrar los tests existentes preservando sus oráculos y añadir pruebas negativas de no-creación/no-append;
6. implementar admisión D1–D6 en las APIs públicas como unidad coherente y revisar callers dentro del universo P09;
7. ejecutar CI ligado al SHA exacto resultante y conservar UNKNOWN para externos/dinámicos.

No se elige una primitiva de lock/cleanup, no se habilita bootstrap real, y no se autoriza readmission, commissioning ni efectos protegidos.

## 6. Actividad y estado

Revisión estática de fuentes y pruebas remotas. No se modificó código/tests/workflows; no se ejecutaron tests locales, CI, Node, Termux/POCO, stores, bootstrap, cleanup, readmission ni efectos protegidos.

- P08 mapping: **RATIFIED**.
- P08 resolver/root→stores: **NOT IMPLEMENTED**.
- P08 Chronicle init/append separation: **NOT ENFORCED**.
- P05/B3: OPEN / GAP / UNKNOWN.
- P07-C/B2: UNKNOWN / BLOCKING.
- P09: OPEN / NOT ENFORCED; externos/dinámicos UNKNOWN.
- `authorization: NOT_EVALUATED`; commissioning/protected effects STOP.
- **NCS M0: INCOMPLETE.**

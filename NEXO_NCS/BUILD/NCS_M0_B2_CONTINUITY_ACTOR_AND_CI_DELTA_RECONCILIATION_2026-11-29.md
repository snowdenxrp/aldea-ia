# NCS M0 — B2 Claude delta: Continuity owner paths, actor classes and CI Node baseline — 2026-11-29

## Scope

Read-only reconciliation of the Claude report supplied on 2026-11-29 against the exact branch source and ratified P07 V2.2+V2.3 blobs. This complements, and does not repeat, the complete removed-operation inventory preserved in `NCS_M0_B2_REMOVED_OPERATION_INVENTORY_AND_CLAUDE_DELTA_2026-11-29.md`.

No code, tests, workflows or configuration were changed. No test/runtime/CI/R1/Termux/POCO, filesystem mutation, lock cleanup, readmission, bootstrap or commissioning was performed.

## Exact source identities

Branch: `ncs-m0-b2-claude-delta-reconciliation-2026-11-29`

- Continuity `src/nexo/core/continuity-store-internal.mjs`: blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7`.
- Chronicle `src/nexo/core/chronicle-store.mjs`: blob `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`.
- B2/B3 ratified decisions crosswalk: blob `4eff5909770e88fd3457ad9b2003f32c1bbbd442`.
- P07 V2.2 normative blob: `7ce10f7e02516da4438358c3d637a275001c6019`.
- P07 V2.3 normative delta blob: `7a6fcd2e3d1c93fc725b43dd903f1d117efb9ee3`.
- P07 V2.3 matrix/oracles blob: `39c59981a6036bb4f902560ffc9d756499174abe`.
- Owner ratification P07 V2.2+V2.3: blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`.

## 1. Continuity readLockOwner/acquireLock/release — full source result

### readLockOwner

Lines 30–39:
- Reads bounded `owner.json`, parses JSON, and catches every thrown error as `null`.
- The bounded reader is passed `NEXO_CONTINUITY_STORE_LOCK_STATE_UNKNOWN`, but the helper discards the error code in its catch.
- In release (lines 67–70), `null` or token mismatch returns `{status:"not_owned"}`. Thus release does not distinguish absent, corrupt, oversized or unreadable owner state from a genuine token mismatch.

### acquireLock

Lines 41–145:
- Creates the lock directory with `mkdir(lockPath)`, then writes `owner.json` (lines 58–60). The empty/incomplete directory interval exists.
- If owner write fails, acquire cleanup calls recursive path-based `rm(lockPath)` (lines 61–65): this is R5 from the complete inventory.
- When `mkdir` receives EEXIST, it first calls `readLockOwner`. If that returns null, it performs a second bounded read:
  - ENOENT means the creator may still be writing owner.json, so it retries (line 114).
  - Other read failures or invalid JSON become `NEXO_CONTINUITY_STORE_LOCK_STATE_UNKNOWN` (lines 115–118).
- It validates owner shape, then checks directory mtime and PID liveness.
- A stale lock raises `NEXO_CONTINUITY_STORE_LOCK_STALE_RECOVERY_REQUIRED` (lines 133–139). There is no automatic stale-lock reclaim/removal path in this acquire loop.
- The 10 ms wait loop is only retry/wait for a live/non-stale lock; it is not stale recovery.

### release

Lines 67–92:
- Reads owner through the swallowing helper; only a token match proceeds.
- Performs path-based recursive `rm(lockPath)` (R1).
- If first rm throws, performs a second path-based recursive `rm(lockPath)` without re-reading owner/token (R2).
- If second rm fails, records a process-local `lockReleaseFailures` marker and returns failed. Acquire blocks while the path exists; explicit external removal is required to clear the marker.
- This static flow confirms the check-then-path-remove window and missing revalidation on retry. It does not demonstrate that a specific replacement interleaving is reachable on target filesystem/runtime.

## 2. Chronicle readLockOwner/acquireLock/release — qualification

- `readLockOwner` (lines 48–57) catches all read/parse failures and returns null.
- `release` (lines 74–85) maps null/token mismatch to `not_owned`; errors are not propagated as UNKNOWN from this helper.
- `acquireLock` (lines 59–115 and following) similarly performs a second bounded read after helper-null:
  - ENOENT retries because a lock creator may still be writing owner.json.
  - Other read failures and invalid JSON propagate `NEXO_CHRONICLE_LOCK_STATE_UNKNOWN`.
- Therefore Claude's observation is correct for the release path, but must not be generalized to all Chronicle acquire paths: acquire has an explicit UNKNOWN branch.
- Acquire owner-write failure cleanup is recursive path-based `rm(lock)` (R4); release removal is R3. Both were already counted in the complete inventory.
- The stale-lock path is fail-closed with `NEXO_CHRONICLE_LOCK_STALE_RECOVERY_REQUIRED`; no automatic reclaim was found in the inspected acquire path.

Whether release must propagate UNKNOWN instead of `not_owned` is a contract/owner decision. No behavior change is made or recommended as already authorized.

## 3. Ratified definitions: R1, COVERED, RAW

### R1

The ratified P07 V2.3 normative delta (lines 230–239) records R1 as accepted by the owner on 2026-11-02:
- Trust boundary: Android sandbox + private Termux HOME.
- Excludes root/compromised OS and malicious processes sharing the same UID, as stated by the registered R1 profile.
- Acceptance of this boundary does not prove actual permissions, ownership, sustained control of launchers/writers, or enforcement. P07-E remains open; E2/E3 partial; P09 open/unknown.

### Actor classes

P07 V2.3 normative §4:
- `COVERED`: participant included in the ratified admission protocol.
- `RAW`: actor that ignores that protocol; outside cooperative enforcement, subject to the R1 boundary.
- `PRIVILEGED`: root/OS/privileged actor outside the declared model unless expressly ratified otherwise.
- `UNCLASSIFIABLE`: evidence insufficient to classify; result UNKNOWN-STOP.
- Classification must be assigned before the subcase; do not reclassify after seeing the result.
- COVERED only applies where the participant's route is demonstrably subject to P-03/P-04 admission. Same UID, local installation, process name or repository membership does not make it COVERED.

This resolves the definition request in Claude's report. It does not classify RAW-1/RAW-2 or any particular runtime participant without route-specific evidence. A participant outside R1 is not automatically a valid RAW case; PRIVILEGED remains distinct.

## 4. Node version in CI

The five inspected NCS workflows declare `actions/setup-node@v4` with `node-version: 22`:

- `.github/workflows/nexo-m0-acceptance.yml` blob `288859bd7e125598b310172f15338d884f64d619`, line 63.
- `.github/workflows/nexo-m0-repair-crash-cuts.yml` blob `004d848ad4b814c88d64f42ca1a56aeeb02a9400`, line 45.
- `.github/workflows/nexo-step-4-semantic-validation.yml` blob `855084918e2ed7f71ca1ff46b8dd107cf5fb65f3`, line 19.
- `.github/workflows/nexo-step-5-outcome-classification.yml` blob `8b1e486017163a2dcd00cb4fb6a18efcbdb7ed8b`, line 19.
- `.github/workflows/nexo-step-6-reconciliation.yml` blob `892e567101d9ee93407b6828e08f315c7db72f9b`, line 19.

CI config pins major line 22, not an exact patch release. This is configuration evidence only; no workflow was run and it does not verify the Node version actually used by a historical run. It also does not confirm the semantics of Node 26.4 on the POCO/Termux target. No claim is made about fs.rm partial-failure behavior.

## 5. Reconciliation of Claude's requested items

1. Complete lock remover inventory: DONE in the companion inventory document; five lock-removal call sites R1–R5 across the two complete source blobs.
2. Continuity full readLockOwner/acquireLock: DONE here. Acquire retries ENOENT during owner creation and fails closed on other invalid/unknown states; no automatic stale reclaim was found.
3. Ratified R1/COVERED/RAW definitions: DONE here from ratified P07 V2.3 normative/matrix delta. Classification remains participant-specific and cannot be inferred from UID.
4. CI Node version: DONE as workflow configuration evidence — Node 22 major. Exact patch version and historical actual runner version remain unverified.

## 6. Remaining limits and disposition

- B2 remains UNKNOWN/BLOCKING. The five path-based removal sites lack an object/name binding proven at the destructive seam.
- Reachability of N1/C1 interleavings remains UNKNOWN; static code inspection is not R1 evidence.
- Node 22 CI configuration is not evidence for Node 26.4/Termux fs.rm behavior.
- No exact R1 runtime, adversarial seam, R-OBJ/R-NAME, APP-OWNER, or actor coverage evidence has been produced.
- Claude's request for source facts is substantially answered; this does not amount to a final B2 verdict and does not validate the separate `fsModule.rename` seam design.
- The candidate `flock` without unlink remains an unratified research idea only; no mechanism is selected.

State unchanged: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mechanism NONE; `authorization: NOT_EVALUATED`; protected effects/commissioning STOP; NCS M0 INCOMPLETE.


## 7. Implementación acotada del contrato ratificado de lectura de lock-owner — 2026-11-29

**Autoridad aplicable:** ratificación del propietario del contrato de lectura `owner.json` para Continuity y Chronicle. ENOENT confirmado en `open()` => `not_owned`; cualquier otro error de I/O/lectura/cierre o parseo => `UNKNOWN`; ante UNKNOWN no borrar lock ni permitir readmission. Decisión preservada en `NEXO_NCS/DECISIONS/NCS_M0_B2_OWNER_RATIFICATION_LOCK_OWNER_READ_ERROR_CONTRACT_2026-11-29.md`, commit de ratificación `9b89b9efd0dd11264bf85ba5e1f76bdf7321c49b`.

**Base de código:** rama `ncs-m0-b2-claude-delta-reconciliation-2026-11-29`, base documental `3c87315a1eaf706250645000a92bbff19b248e27`. El snapshot de código/tests quedó en `dcf842d96279e1d3c23e07be516ffb68152255c9` (comparación contra la base: `ahead_by=9`, `behind_by=0`). Después se añadieron cuatro commits documentales; HEAD remoto de la rama en este checkpoint: `2101a922f23357925ba2fde1bb62a590e087562f` (`ahead_by=13`, `behind_by=0`).

| Archivo | Commit | Blob remoto verificado | Cambio |
|---|---|---|---|
| `src/nexo/core/resource-limits.mjs` | `960376f48d4285827abeea45e20045c9287d1c64` | `a15fa2f7466fcf4dfeb901d6a919878455c5e16a` | Nuevo lector acotado que distingue ENOENT de apertura de errores de lectura/cierre/tamaño |
| `src/nexo/core/continuity-store-internal.mjs` | `23d0c814c4b7de15f2c8b0f2228154f19c127a83` | `c13cfc2b14d46880307b73179bac9f9134dae894` | Resultado tipado `not_owned/read/unknown`; release no elimina bajo UNKNOWN; acquire falla cerrado |
| `src/nexo/core/chronicle-store.mjs` | `5dc7896777a3f8ee79bb34abf1cc0ba46a6bb5ff` | `3b29a92075b7baaff86db09707e393cf7cff9a30` | Mismo contrato que Continuity; UNKNOWN bloquea handoff y readmission |
| `tests/nexo/continuity-store.test.mjs` | blob final en snapshot de código/tests `dcf842d96279e1d3c23e07be516ffb68152255c9` | `ce48688de513f93af3087d20644e50501ce960b6` | Casos ENOENT/EACCES de apertura, EIO de lectura/cierre y JSON malformado |
| `tests/nexo/chronicle-store.test.mjs` | `dcf842d96279e1d3c23e07be516ffb68152255c9` | `c5190109f7da3b809b60cc04e68a43f92ca30bd5` | Casos ENOENT/EACCES de apertura, EIO de lectura/cierre y JSON malformado |

**Disposición del cambio:** implementación y pruebas propuestas preservadas remotamente; blobs verificados. La comparación GitHub de `3c87315...` a `dcf842d...` reporta exactamente siete archivos y nueve commits.

**Revisión obligatoria pendiente:** conforme a V2.1 §4, las modificaciones de tests requieren revisión y aprobación del propietario o de una autoridad independiente expresamente designada. No se afirma esa aprobación en este registro. No se ejecutaron tests locales, CI, R1, Termux, POCO ni experimentos de filesystem en este bloque. No se declara TESTED ni CI-VERIFIED.

**Límites:** este cambio solo aplica la semántica ratificada de lectura del owner record. No corrige ni demuestra R1–R5, R-OBJ/R-NAME, reachability, actor classification, P09, durabilidad B3/P05, ni el comportamiento de Node/libuv/filesystem objetivo. No modifica el seam `rename`, no selecciona mecanismo P07 y no autoriza cleanup destructivo, readmission, commissioning o efectos protegidos.

**Estado sin promoción:** B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mecanismo NONE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; **NCS M0 INCOMPLETE**.


## 8. Aprobación del propietario y ampliación adversarial de pruebas — 2026-11-29

El propietario aprobó explícitamente los cambios de pruebas en la conversación activa. La aprobación quedó registrada en `NEXO_NCS/DECISIONS/NCS_M0_B2_OWNER_APPROVAL_LOCK_OWNER_TEST_CHANGES_2026-11-29.md`, commit `73037cb87a85d720ec49c6df91e719fbf701e130`, blob `b8b61e21d7bb61687a93a15fffbe05566eaffb5e`.

Se ampliaron los casos de ambos stores para comprobar además que ENOENT originado durante `read()` no se confunda con ausencia confirmada en `open()`, y que un owner record superior al límite se clasifique UNKNOWN. El conjunto cubre ENOENT/EACCES en apertura, EIO/ENOENT en lectura, EIO en cierre, JSON malformado y registro oversized.

| Archivo de prueba | Commit de extensión | Blob remoto verificado |
|---|---|---|
| `tests/nexo/continuity-store.test.mjs` | `950de01ce8daebdb1786759b8ec239e5b614c1e9` | `b434443a3ff970e100273ddfa6f5fabc0c1fbe4f` |
| `tests/nexo/chronicle-store.test.mjs` | `cfcdcf8e0a09654a651416b1ce148979c019f68e` | `e70f989aef612d9e2790b36dd94d6a4868ab3d5c` |

**Ejecución:** no se ejecutaron las pruebas. El entorno de trabajo disponible no tiene resolución de red para clonar el repositorio; los checks consultados para ambos commits no devuelven estados, y no hay una acción de dispatch de workflow disponible en la integración actual. No se declara PASS, TESTED ni CI-VERIFIED. No se traslada esta ejecución a R1/Termux/POCO, porque esa validación es una frontera separada.

**Próxima validación:** ejecutar exactamente `node tests/nexo/continuity-store.test.mjs` y `node tests/nexo/chronicle-store.test.mjs` en un entorno local/CI autorizado, registrando Node y SHA exactos. Después, revisar fallos sin debilitar oráculos. La aprobación del propietario autoriza la revisión/ejecución; no anticipa el resultado.

El estado de B2/P07-C permanece UNKNOWN/BLOCKING; NCS M0 permanece INCOMPLETE.


## 9. Ruta CI disponible para ejecutar la aprobación — 2026-11-29

El workflow existente `Nexo M0 — integrated acceptance regression` (`.github/workflows/nexo-m0-acceptance.yml`) existe en `main`, acepta `workflow_dispatch`, configura Node 22 e incluye tanto `node tests/nexo/continuity-store.test.mjs` como `node tests/nexo/chronicle-store.test.mjs`, además de regresiones M0 relacionadas. Puede seleccionarse la rama `ncs-m0-b2-claude-delta-reconciliation-2026-11-29` al iniciar manualmente la ejecución desde GitHub Actions.

Enlace: https://github.com/snowdenxrp/aldea-ia/actions/workflows/nexo-m0-acceptance.yml

Snapshot de código/tests aprobado: `a562df1825b780960aa81932ab8a1a63e1faf6e2`. El HEAD remoto actual, que solo añade este registro documental, es `20f2431f48b645c13650dac7b8a44a759c938424`; comparación con base documental `3c87315a1eaf706250645000a92bbff19b248e27`: `ahead_by=21`, `behind_by=0`. La ejecución puede usar el HEAD actual porque el delta entre ambos es documental y no altera código ni pruebas. El workflow debe informar el SHA de checkout y todos los jobs deben finalizar satisfactoriamente para registrar el resultado CI en ese SHA. La ejecución no ha sido disparada desde esta integración y por tanto sigue pendiente.

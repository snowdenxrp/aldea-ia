# NCS M0 — P01-G/P09: readiness audit of the no-bypass boundary

**Date:** 2026-11-28  
**Branch:** `ncs-m0-active-closure-2026-11-28`  
**Type:** focused source-to-evidence reconciliation; documentation only.  
**Scope:** M0 P01-G / P09 bootstrap first-creation boundary.  
**Authority:** the owner-ratified P01-G rule and M0 V2.1 authorization govern the work. The candidate mechanism below remains a proposal, not a separately ratified implementation decision.

## 1. Why this unit was performed

The existing design candidate and P09 caller reconciliation were already preserved. Repeating their broad audit would add no value. This unit instead checked that the exact source blobs named by those records are still the blobs present on the active closure branch, and extracted the remaining implementation seams that must be addressed before any code change.

No source file, test, workflow, PR, Termux/POCO environment, Continuity object, or store was changed. No test, CI job, bootstrap, syscall, or protected effect was run.

## 2. Exact branch/source identity confirmed

The following paths were fetched from this branch and their current blob IDs match the source/test blobs cited by the existing P01-G/P09 evidence:

| Path | Current blob |
|---|---|
| `src/nexo/core/continuity-service.mjs` | `53fd7043266635b30a1e01b69bb00d28feda300c` |
| `src/nexo/core/continuity-store.mjs` | `c1eb81bf74d2df576079b3269ac4db22d87fe7b6` |
| `scripts/nexo-continuity.mjs` | `7a2003f78a83ce5d65b53f02470156c3dd4cfefd` |
| `scripts/nexo-continuity-bootstrap.mjs` | `d6547b62efcda0665e66dc111972544ea9ebe15e` |
| `package.json` | `a42af401a51fde4d38488d136420506b3ed80b38` |
| `tests/nexo/continuity-bootstrap-launcher.test.mjs` | `ad470a44fbd98ee465baedd55ef3ffe4ccf2d590` |
| `tests/nexo/continuity-contract.test.mjs` | `05f406fae4ed177a78fe976c5b140dda79e4f405` |
| `tests/nexo/continuity-service-options-input-guard.test.mjs` | `277cb0d2974609a85693bef27446a2f9f9b3d1da` |

This is a branch/blob identity check, not a runtime or CI result.

## 3. Concrete write-capable seams confirmed in current source

### 3.1 Service layer

In `continuity-service.mjs`:

- `bootstrapNexoContinuityStore(options)` is an exported async function. It validates root/path/destination and calls `store.initializeExclusive(emptySnapshot())`; it does not itself require TTY or human confirmation.
- `openNexoContinuityOwner(options)` accepts `legacyMemory` and `allowEmptyInitialization`. When the target is missing, either option can select a snapshot and call `store.initialize(snapshot)`.
- `preflightNexoContinuityBootstrap` is read-only and does not itself create or reserve filesystem objects.

### 3.2 Store factory

In `continuity-store.mjs`, `createNexoContinuityStore()` returns a frozen object containing all four methods:

`loadCurrent`, `initialize`, `initializeExclusive`, `commitIfCurrent`.

The first-creation primitives therefore remain exposed by the general store factory, not just by the dedicated bootstrap path. The file's own contract comment also explicitly disclaims fsync/power-loss durability and treats filePath as trusted configuration rather than a sandbox boundary. Those are separate B1/B2/B3 issues; this audit does not attempt to resolve them.

### 3.3 Compatibility re-export

`scripts/nexo-continuity.mjs` re-exports `openNexoContinuityOwner`, `bootstrapNexoContinuityStore`, and the read-only preflight function. The bootstrap re-export is an additional public import route to the non-interactive service bootstrap.

### 3.4 CLI module export — additional seam to include

`scripts/nexo-continuity-bootstrap.mjs` exports `runNexoContinuityBootstrapCli(argv, io = process)`. The function accepts caller-supplied I/O and checks the supplied `io.stdin.isTTY` and `io.stdout.isTTY` flags before prompting. Consequently, the exported function is a programmatic callable surface, not by itself proof that a real interactive terminal/operator controls the invocation. The actual command-line entrypoint uses `process` under the `import.meta.url` main guard.

The existing P01-G review already cautions that the exported CLI runner is not a cryptographic identity boundary. This unit adds it explicitly to the implementation inventory so it is not missed when reducing the public surface.

### 3.5 Existing tests

The current tests deliberately call service/store APIs directly against temporary fixtures:

- The launcher test checks the real child-process CLI without TTY and then directly invokes `bootstrapNexoContinuityStore` on a scratch fixture.
- The continuity contract test directly imports store/service APIs and exercises initialization on fixtures.
- The service-options guard test uses `legacyMemory` to initialize a temporary fixture.

These tests are valuable store/service contract tests. They must not be deleted or weakened merely to make a production no-bypass test pass. If initialization is moved behind an internal module, test-only support must preserve the actual filesystem/locking oracles while remaining unreachable from the production import graph.

## 4. Updated no-bypass surface inventory

| Surface | Required M0 disposition |
|---|---|
| `bootstrapNexoContinuityStore` service export | Remove from general service API; reachable only from the controlled bootstrap implementation |
| Compatibility re-export of bootstrap | Remove |
| Store factory `.initialize()` / `.initializeExclusive()` | Do not expose from the general production factory; keep the write primitive in a constrained internal implementation seam |
| `openNexoContinuityOwner({allowEmptyInitialization:true})` | Remove auto-initialization from general open path; missing store remains STOP/UNKNOWN |
| `openNexoContinuityOwner({legacyMemory})` | Do not use for M0 bootstrap/migration; preserve D0-C4 exclusion |
| Exported `runNexoContinuityBootstrapCli(argv, io)` | Do not treat injected I/O as operator identity; make production runner non-public or constrain it to the command entrypoint and isolated test support |
| Test fixture initialization | Preserve through test support, excluded from production graph |
| Dynamic imports, computed specifiers, external consumers | Unresolved callers remain UNKNOWN-STOP; static graph analysis cannot claim universal absence |

This table is an acceptance inventory, not an implementation authorization or a claim that the proposed refactor is already selected.

## 5. Candidate architecture assessment

The existing preferred candidate remains the most coherent documented direction: encapsulate first-creation primitives, leave one production entrypoint behind the existing owner-confirmed CLI ceremony, make general owner opening load-only, remove the M0 legacy auto-migration route, and add a dedicated architectural no-bypass guard.

This assessment does **not** ratify the candidate as the final implementation mechanism. Before code changes, the owner-facing decision must explicitly select the mechanism and preserve the constraints below:

1. No caller-supplied boolean, token, digest, PID, environment variable, or self-asserted capability may stand in for human approval.
2. The production graph must have one declared first-creation route; every direct/re-exported path must be classified.
3. The guard must inspect static imports, re-exports, package scripts/entrypoints, and supported dynamic-import forms. It must not claim to prove absence of computed imports or external consumers.
4. Test support may reach internal primitives only from test roots; production roots must not reach test support.
5. Missing, corrupt, ambiguous, changed, expired, or unclassifiable state remains STOP/UNKNOWN. No auto-init or retry is introduced.
6. Bootstrap remains terminal: no owner creation, Chronicle opening, mission admission, dispatch, or protected effect.
7. Preserve existing store behavior tests and add a separate no-bypass architecture test. Any test edit must map to the ratified requirement and receive independent review.
8. Any implementation must be on a new child branch, with PR #110/#111 and their heads untouched; bind all test/CI evidence to the exact implementation SHA.

## 6. Decision and remaining gates

- P01-G rule: RATIFIED.
- Existing CLI path: EXERCISED only within its documented scope.
- No-bypass enforcement: GAP / UNKNOWN.
- P09 general caller universe: OPEN / UNKNOWN.
- P09 bootstrap subproperty: GAP / UNKNOWN.
- E2/E3: PARTIAL / NOT CLOSED.
- B1/O8: UNKNOWN; this unit does not supply target filesystem/mount evidence.
- B2/O4 and B3/O1/O2/O5: unchanged, still open/gapped.
- P05: OPEN.
- P07-C: UNKNOWN / BLOCKING.
- `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

## 7. Next permitted unit

The next productive unit is a narrow owner decision on the no-bypass implementation mechanism using this exact source inventory, followed—only after that decision—by a child-branch implementation and independently reviewed tests. The static caller inventory must first be reconciled against the P09 roots already declared; no broad re-audit is warranted.

Do not repeat the historical R1 publication, inspect or modify the protected object, initiate a new R1 window, alter Lúmina, implement STEP 7, change PR #110/#111, or claim any gate closed from this document.

**Result:** new source-to-evidence reconciliation preserved; no implementation, tests, CI, runtime effects, or gate promotion.

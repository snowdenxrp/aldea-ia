# NCS M0 — B2 serialization basis vs syscall-observability dependency delta

Date: 2026-11-30  
Branch: `ncs-m0-b2-chronicle-lock-release-race-2026-11-29`  
Type: bounded normative cross-check; documentation only.  
Scope: clarify whether a lower-level syscall observer is universally required for P07-C, or whether the ratified contract permits a covered-participant serialization basis. No mechanism is selected.

## 1. Why this delta exists

The existing B2 reports correctly conclude that the injected product `fsModule.rm` wrapper cannot observe Node's internal recursive `lstat/readdir/unlink/rmdir` sequence and is not an R-OBJ/R-NAME destructive-syscall oracle. However, the ratified P07 V2.3 scenario rules also define a distinct `SERIALIZATION` basis for covered participants. This distinction must remain explicit so the project does not repeat syscall-observability work or incorrectly treat tracing as the only possible gate basis.

This delta reuses the existing source inventory, crash-cut analysis, Node packaging review, dpkg receipt, APT policy and R1 preflight. None is repeated.

## 2. Normative cross-check

Sources read from the current B2 branch:

- `NCS_M0_D2_P07_V2_3_NORMATIVE_DELTA_2026-11-03.md`, blob `7a6fcd2e3d1c93fc725b43dd903f1d117efb9ee3`.
- `NCS_M0_D2_P07_V2_3_SCENARIO_ORACLE_DELTA_2026-11-03.md`, blob `39c59981a6036bb4f902560ffc9d756499174abe`.
- `NCS_M0_B2_B3_COMPOSITION_SUFFICIENCY_DELTA_2026-11-29.md`, blob `903a3c6c00c72d5b0a06be466861de74491dc569`.
- `NCS_M0_P09_PRE_READ_ADMISSION_DEPENDENCY_CHECKPOINT_2026-11-29.md`, blob `d4cf2c8568465b656ff6b592e4ffedcb28b4647f`.
- `NCS_M0_B2_CLAUDE_FRAGMENT_REVIEW_AND_NEXT_INSTRUCTIONS_2026-11-29.md`, now reconciled for dpkg/APT evidence.

The normative delta says detection plus STOP, or retention alone, is not P07-C `PASS_GATE`; only demonstrated prevention or applicable serialization can contribute. It keeps R-OBJ (approved directory object, fd/dirfd and mount context) distinct from R-NAME (approved path/ancestor resolution in the relevant namespace).

The scenario oracle expressly allows:

- P07-05: for a `COVERED` participant, `SERIALIZATION` may be the basis; `PASS_GATE` requires a complete gate and `gate_basis=SERIALIZATION`. A `RAW` subcase is `PASS_CARAC`, not a gate-closing result.
- P07-06: `SERIALIZATION` or `RETENTION_VERIFIED` may be evaluated, but `PASS_GATE` still requires complete attribution and contract criteria.
- P07-16: if actor B is demonstrably covered and serialized before it can change the namespace, the result may be `PASS/SERIALIZATION`; `PASS_GATE` additionally requires P09 coverage, the ratified model and all gate criteria. Detection/STOP without touching RT-B remains `DETECTION_ONLY`, not `PASS_GATE`.

Therefore a lower-level syscall trace is **not established by the normative text as the only possible basis for every P07-C closure**. A fully demonstrated covered-participant serialization route is a separate conditional basis. This does not make the current wrapper sufficient, nor does it waive R-OBJ/R-NAME, APP-OWNER/FS-OWNER, P05 or P09.

## 3. What remains insufficient

1. The current `fsModule.rm` wrapper observes only the outer Node API call. Upstream Node v26.4.0 delegates recursive removal to module-scoped internal filesystem operations; the wrapper cannot capture each internal destructive operation. It remains API-level characterization only.
2. A product-owned sequence of individual `unlink/rmdir` calls would create explicit API seams, but a wrapper and a pre-call `stat/fstat` snapshot do not themselves make the name resolution atomic. It is only a design candidate, not a selected or proven mechanism.
3. A serialization claim is valid only for participants whose actual route is demonstrably inside the ratified admission protocol before the first protected read. Same UID, process name, repository membership or local installation is not enough to label a participant `COVERED`.
4. P09 pre-read admission remains OPEN/NOT ENFORCED for query/preview/Chronicle paths; external, dynamic and indirect consumers remain UNKNOWN. The P09 checkpoint says implementation is blocked by P05 durable/interprocess enforcement, P07-C replacement-safe cleanup and P08 resolver/CLI compatibility dependencies.
5. P05/B3 still lacks durable process-independent BLOCKED state, anti-reinitialization and the required crash/target evidence. A live kernel lock or process-local flag cannot substitute.
6. RAW and UNCLASSIFIABLE cases cannot be silently converted into COVERED. RAW characterization does not prove gate enforcement; unclassifiable actor routes remain UNKNOWN-STOP.

## 4. Consequence for the next work

Do not repeat R1 syscall preflight, generic package receipt queries, `dpkg -V`, or `apt-cache policy`. Their existing evidence has already been reconciled. Do not install tracing tools, change policy, run Node, or access protected stores.

The next useful design task is to evaluate the **conditional serialization route** against the already-ratified D1–D6/P03–P04 contract and the existing P09 caller evidence, without repeating the caller census:

- identify whether each already-known protected-use route can acquire one common admission before its first persistent read and hold it through its last use;
- establish whether the same admission serializes every participant capable of changing the relevant root/lock namespace;
- determine whether the admitted namespace/object can be anchored so R-OBJ and R-NAME remain separate and satisfied;
- state which residual routes are RAW, outside the accepted R1 boundary, or UNCLASSIFIABLE;
- show how P05 durable BLOCKED and release uncertainty interact with admission acquisition/release.

If this cannot be demonstrated from existing code/contracts, record the exact missing dependency and keep UNKNOWN/BLOCKING. Do not implement admission or select a filesystem primitive while P05/P07/P08 prerequisites remain unresolved.

## 5. Disposition

- The earlier statement that an actual syscall observer may be indispensable is narrowed: it may be indispensable for a claim requiring direct observation of the recursive internal operation, but the ratified P07 V2.3 contract also permits a fully proven `SERIALIZATION` basis for covered participants.
- The current product wrapper is still not an R-OBJ/R-NAME syscall oracle.
- The serialization route is conditional and presently unavailable as a gate-closing claim because P09 pre-read admission is not enforced, P05 remains open, and B2/P07-C remains unresolved.
- No mechanism selected; no source/tests/workflows modified; no tests/CI/runtime/Termux/POCO/trace/store/cleanup/readmission/commissioning/protected effects performed.

Gate state unchanged: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED with external/dynamic routes UNKNOWN; P08 mapping RATIFIED but resolver/CLI compatibility pending; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.


## 6. Existing-route feasibility result — no current COVERED pre-read path

This is a synthesis of the already-committed P09 dependency checkpoint, not a new caller census. The relevant evidence is:

- P09 checkpoint blob `d4cf2c8568465b656ff6b592e4ffedcb28b4647f`, §§2–4 and §7.
- P09 caller reconciliation blob `70a32572a55900a049aa626fce394c8050fd533e`, especially its explicit finding that the path-based query APIs and Chronicle append remain outside a common admitted-instance context.
- P01-G/P09 dependency expansion blob `fe0eb9cd10d161bf6d08d625b670d7568b4425f7`, which distinguishes first-publication no-bypass from pre-read admission.

| Existing route class | Already-recorded source fact | D1–D6 status |
|---|---|---|
| Public Continuity query/preview APIs | Path-based functions accept `continuityPath`, construct the public facade and call `loadCurrent()` directly. | No common admission before first persistent read. |
| Public Chronicle append API | Constructs path-based stores and performs persistent preflight/read as part of the public operation. | No admission context demonstrated before the first protected read. |
| CLI callers | CLI commands call those public path-based APIs. | CLI wrapping alone cannot cover direct API imports. |
| Direct Chronicle child entrypoint | Independently executable; delegates to public append. | Must be covered by admission owned by the public API, not by the parent waiting on the child. |
| Public application exports | `application/index.mjs` re-exports query/preview/append APIs. | Exports remain directly callable without an admitted-instance context. |
| P01-G bootstrap path | First-publication facade/CLI boundary is CI-verified within declared roots and supported syntax. | This is not the D1–D6 pre-read admission mechanism and does not close the routes above. |

D1–D6 require one admission per public use case before the first persistent store read, held through the last snapshot use/write. The P09 checkpoint explicitly records that the admission primitive is not implemented and that its implementation is blocked by P05 durable/interprocess enforcement, P07-C replacement-safe identity/release, and the remaining P08 resolver/CLI compatibility work. P08's mapping decision is ratified; the common resolver and effective CLI/compatibility cutover are not yet implemented or evidenced.

**Feasibility verdict:** the conditional `SERIALIZATION` route is a valid normative route in principle, but **no current protected-use route is demonstrated as COVERED under D1–D6 before its first persistent read**. Consequently, current code cannot claim P07 `PASS_GATE` on `gate_basis=SERIALIZATION`. This does not automatically classify a route as RAW; absent route-specific proof, the classification remains UNKNOWN/UNCLASSIFIABLE and the result remains STOP.

The next dependency order is therefore not another R1 trace or a new caller inventory: resolve the P05/B3 and P07/B2 mechanism/evidence prerequisites; complete the already-ratified P08 resolver/CLI boundary; then implement D1–D6 as one atomic public-API admission unit and prove each known route before widening P09. External/dynamic consumers remain UNKNOWN until separately bounded.

## 7. Final disposition of this delta

- A syscall observer is not the only normative gate basis in the abstract.
- The alternative serialization basis is **not currently available**, because the public pre-read routes are not admission-bound.
- The `fsModule.rm` wrapper remains API-level characterization only.
- Do not repeat the R1 preflight, Node package receipt, dpkg verification, APT policy, P09 caller census, or B2 crash-cut analysis.
- No mechanism selected; no source/tests/workflows changed; no tests/CI/runtime/device/Termux/POCO/tracing/store/cleanup/readmission/commissioning/protected effects performed.

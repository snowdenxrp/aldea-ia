# Owner approval — lock-owner contract test changes

**Date:** 2026-11-29  
**Scope:** NCS M0 / B2 only  
**Owner approval source:** explicit owner statement in the active ChatGPT conversation: “Claro que apruebo, continuemos con el cierre de M0”.

## Approved change set

The owner approves the specific test changes implementing the already-ratified lock-owner read-error contract for Continuity and Chronicle, including these adversarial cases:
- open() returns ENOENT => not_owned;
- open() returns EACCES => UNKNOWN;
- read() returns EIO or ENOENT => UNKNOWN;
- close() returns EIO => UNKNOWN;
- malformed JSON => UNKNOWN;
- oversized owner record => UNKNOWN.

The tests assert that an absent/UNKNOWN owner disposition does not cause lock deletion and that the store does not hand off a successful result while release remains unresolved.

## Exact approved source snapshot

- Branch: ncs-m0-b2-claude-delta-reconciliation-2026-11-29
- Code snapshot previously reviewed: dcf842d96279e1d3c23e07be516ffb68152255c9
- Continuity test extension: 950de01ce8daebdb1786759b8ec239e5b614c1e9
- Chronicle test extension: cfcdcf8e0a09654a651416b1ce148979c019f68e

Approval is limited to review and execution of these test changes and the associated M0 lock-owner contract. It does not approve test outcomes in advance, does not establish TESTED/CI-VERIFIED, and does not authorize M1, R1/Termux/POCO, filesystem experiments beyond the approved unit-test fixtures, automatic stale-lock reclamation, commissioning, or protected effects.

## Required validation discipline

Record exact source SHA, test SHA, Node version, command, raw result, and CI run identifier where available. A local test PASS is not CI-VERIFIED. CI-VERIFIED requires a successful workflow run on the exact source SHA. Any failure must remain visible and be corrected without weakening existing assertions.

## NCS status

This approval does not change the closure state: B2/P07-C remains UNKNOWN/BLOCKING until all relevant proof obligations are independently satisfied; NCS M0 remains INCOMPLETE.

# NCS M0 B2 — Owner ratification: lock-owner read-error contract

**Date:** 2026-11-29  
**Scope:** B2 / P07-C lock-owner read semantics  
**Applies to:** Continuity and Chronicle

## Explicit owner decision

The owner ratifies the following contract for **both** modules:

1. A confirmed `ENOENT` while reading the lock-owner record maps to `not_owned`.
2. Any other read, I/O, or parse error maps to `UNKNOWN`. Such errors must not be collapsed into `not_owned`.
3. Under `UNKNOWN`, do not delete the lock and do not permit readmission. Preserve fail-closed behavior.
4. Continuity and Chronicle must follow the same semantic contract.

## Interpretation and boundaries

This is an owner-level semantic ratification. It is not, by itself, authorization to implement code, alter tests, run local or CI tests, perform filesystem experiments, execute R1/Termux/device work, commission the system, or perform protected effects. Existing M0 authorization and safety boundaries remain in force.

This decision does not establish runtime reachability, prove destructive-syscall object/name ownership, establish target Node/libuv/filesystem behavior, satisfy adversarial evidence, or provide exact-SHA CI evidence.

## Status

B2 / P07-C remains **UNKNOWN/BLOCKING**. This ratification is not a B2 PASS and does not close NCS M0.

## Durable references

- Status entry: `NEXO_NCS/STATUS.md`, section “B2 owner ratification — lock-owner read error contract (2026-11-29)”.
- Ratification commit: `9b89b9efd0dd11264bf85ba5e1f76bdf7321c49b`.

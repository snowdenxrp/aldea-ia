# P08 — Dot evidence custody delta — 2026-12-31

Source: owner-transmitted P08-REGRESSION-08 report and recovered conversation summary of P08-REGRESSION-EVIDENCE-09 (22:02:34 UTC). Reported results, not independently reproduced or verified against original bytes.

RC5: 80534d5dfbfe862b78db4727c225aa7bc789365d. Experimental dossier: d0f6ef3ccd9bc41f2f4d706027812e5ca72010be. Reconciliation: eeff034e8861c924dd11d110d6ed559dc9d1076b. Reported environment Linux 6.18.64 x86_64, Node 24.24.0, Git 2.56.1.

| Reference | Reported result | Evidence custody |
|---|---|---|
| L1642 | PASS ACOTADO, Linux unit only | UNKNOWN |
| L1665 | PARTIAL; original oracle interrupted | UNKNOWN |
| L187, L1600, L1621, L1691, L1738, L1806 | UNKNOWN / NOT-RUN | No new execution evidence |

Original temporary directory, harnesses and logs were not recovered according to Dot's follow-up. No authentic ZIP or separate manifest delivered. This is non-recovery, not proof of permanent deletion. Historical reported digests are identifiers only, not independent verification:

- L1642 harness: 9bfd62ce00b6cd811fac548cf5b30f2053d865412ee2fd964d076f04513c0427
- L1642 stdout: 4400871e1f908b6b0fe16128d6ba0c77e8d236ebf69ba4426ab6e1eb900c8e0a
- L1665 harness: c1395b2c9f9f63f6b01bf1107c4e2acf83cb04a5439492214aa67a15e4eb04a2
- Fixture: 6db6e7045c85695fc1a0ff9829841246f0639bd510554987afc391947ff580f7
- L1665 stdout: 541d6b8de2e6853ad1229b7dfc00e0b73c058ad2a85bfa56d3cdbccdba3a4323
- L1665 stderr: da565a5694f0c9fdf6e54566fde776505f0ece03ade840cb03e341c8733d078b

Do not reconstruct missing originals, repeat historical tests, widen permissions, or promote reported results to independently verified acceptance. No Linux-to-Android extrapolation. No product changes or integration authorized by this record. M0 INCOMPLETE; P08 integration pending; authorization NOT_EVALUATED; protected effects STOP.

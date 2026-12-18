# 08 — Closure dependency graph
```mermaid
graph TD
  DEC[Decisiones propietario sin código] --> CLAIM[Claim actores + alcance R-OBJ/APP-OWNER]
  CLAIM --> ORACLE[Oráculo B2/B3 06]
  ORACLE --> SONDA[Sonda target autorizada]
  SONDA --> MEC[Mecanismo B2/B3 autorizado]
  MEC --> P07C[P07-C]
  P07C --> P05[P05 enforcement]
  P08[P08 resolver] --> P09[P09 pre-read]
  P05 --> P09
  P09 --> O7[O7 conjunción]
  P07C --> O7
  GUARD[Corrección P01-G + Claude + CI] --> P01G[P01-G]
  R1[Ventana R1] --> E23[E2/E3] --> O8[O8]
  O7 --> ADJ[Adjudicación gate por gate]
  P01G --> ADJ
  E23 --> ADJ
  U2[Decisión U2/integración] --> ADJ
```
Bloqueos: técnicos (B2/B3, guard), documentales (checklist, alcance, capas B/G/A), autoridad (docket 07), entorno (R1, power-loss, syscalls UNKNOWN). Corrección P01-G y decisiones sin código paralelizables; nada acorta si P07-C sin mecanismo.

# 04 — Grafo de dependencias de M0 y camino crítico

**Misión:** SNOW — NCS M0 Independent Closure Intelligence (Kevin, 2026-12-17 20:10 CST). **Método:** solo lectura sobre clon local `~/workspace/nexo-ncs/aldea-ia`, rama `ncs-m0-p01g-template-interpolation-fix-2026-12-05`, HEAD `14419197c3529cef744705eac3c3dc2615bb3578`; refs locales sin fetch; sin ejecutar código del repo ni `npm test`; sin R1/stores/main/PR#110. **Etiquetas:** EVIDENCIA (fuente primaria citada) / PROPUESTA / HIPÓTESIS / UNKNOWN. Ningún PASS/CLOSED/CI-VERIFIED nuevo se declara en esta misión; los PASS citados son registros documentales previos en su alcance y SHA exactos. `authorization: NOT_EVALUATED`; efectos protegidos STOP; UNKNOWN-STOP se conserva. **M0 sigue INCOMPLETE.**


## Grafo (Mermaid)

```mermaid
flowchart TD
  U2[U2 rama active-closure UNKNOWN-STOP] --> B2[P07-C B2/O4]
  U2 --> O8[O8 fingerprint R1]
  U2 --> E23[E2/E3 ventana]
  CLAIM[Decisión alcance claim B2/B3] --> B2
  CLAIM --> B3[P07-C B3/O1-O2-O5]
  O8 --> B2
  O8 --> B3
  E23 --> B3
  B2 --> P05[P05 enforcement]
  B3 --> P05
  B3 --> O9[O9b/c outcome durable]
  P09[P09 pre-read + cobertura] --> O7[O7 perímetro]
  RAW1[RAW-1 mitigado rama] --> O7
  RAW2a[RAW-2a validación dinámica] --> O7
  RAW2b[RAW-2b adjudicación fail-open] --> O7
  ALIAS[Alias físico] --> O7
  MAIN[Reconciliación main/Actions] --> O7
  P08[P08 resolver + init separado] --> O7
  P08 --> P05
  P01G[P01-G criterios residuales] --> P09
  CHECK[Checklist único P05] --> P05
  P05 --> M0[M0 cierre]
  O7 --> M0
  P08 --> M0
  B2 --> M0
  B3 --> M0
  E23 --> M0
  O8 --> M0
  O9 --> M0
  P01G --> M0
```

## Aristas (dependencia → dependiente, motivo)

- U2 → B2/O8/E2-E3: 34 commits documentales divergentes pueden contener conclusiones que alteren estado; sin reconciliar, citarlos o ignorarlos es inseguro.
- Decisión alcance claim → B2/B3: sin fijar actores/adversario (cooperativo vs mismo-UID activo vs power-loss) no hay mecanismo seleccionable ni oráculo suficiente (literatura: Node puro no equivale a RESOLVE_BENEATH ante escritor activo mismo UID).
- O8/E2/E3 → B3 (y B2 target): durabilidad/descubrimiento en target exigen fingerprint y ventana invocation-bound.
- B2+B3 → P05: enforcement P05-C necesita identidad replacement-safe y BLOCKED durable; P05 no cierra antes que P07-C en lo sustantivo.
- B3 → O9b/c: outcome/release durable es la misma familia de evidencia.
- P09+RAW-1+RAW-2a+RAW-2b+alias+main+P08 → O7: O7 es conjunción (área B §8, 6 condiciones); ningún PASS parcial lo cierra.
- P01-G → P09: guard limita claim a raíces declaradas/sintaxis literal; frontera API alimenta cobertura P09.
- P08 → P05/O7: admisión/root común es precondición de enforcement y perímetro.
- Todos los gates → M0: cierre M0 exige conjunción; `authorization: NOT_EVALUATED` y efectos protegidos STOP permanecen fuera de este grafo técnico.

## Camino crítico (PROPUESTA de lectura, EVIDENCIA de dependencias)

**Decisiones de alcance/checklist (sin código) → diseño oráculo B2/B3 + sonda target autorizada → mecanismo B2/B3 → P05 enforcement → O7 conjunción (con P08 resolver y P09 pre-read en paralelo) → ventana R1 E2/E3/O8 → revisión independiente + CI exact-SHA → registro STATUS → adjudicación cierre M0.**

Ramas paralelizables sin esperar al camino crítico: validación dinámica RAW-2(a) (solo autorización dispatch), adjudicación RAW-2(b), paquete P08, inventario delta P09, búsqueda DISC-08A/B, entrega/verificación P01-G. Ninguna, por sí sola, acorta el camino crítico si B2/B3 sigue sin mecanismo: **P07-C es el cuello de botella de M0**, seguido de la conjunción O7.

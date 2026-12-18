# 07 — Decisiones que requieren al propietario (sin decidir por él)

**Misión:** SNOW — NCS M0 Independent Closure Intelligence (Kevin, 2026-12-17 20:10 CST). **Método:** solo lectura sobre clon local `~/workspace/nexo-ncs/aldea-ia`, rama `ncs-m0-p01g-template-interpolation-fix-2026-12-05`, HEAD `14419197c3529cef744705eac3c3dc2615bb3578`; refs locales sin fetch; sin ejecutar código del repo ni `npm test`; sin R1/stores/main/PR#110. **Etiquetas:** EVIDENCIA (fuente primaria citada) / PROPUESTA / HIPÓTESIS / UNKNOWN. Ningún PASS/CLOSED/CI-VERIFIED nuevo se declara en esta misión; los PASS citados son registros documentales previos en su alcance y SHA exactos. `authorization: NOT_EVALUATED`; efectos protegidos STOP; UNKNOWN-STOP se conserva. **M0 sigue INCOMPLETE.**


Cada decisión: opciones y consecuencias. Snow no decide ninguna; D-01–D-12 no se tocan (correspondencia P08↔D-01–D-12 no localizada en HEAD = UNKNOWN).

1. **U2 rama active-closure (`ae6f52ad…`, 34 commits no en HEAD).** A) HEAD manda, reconciliar selectivamente con registro. B) Active-closure manda para B2/B3/O8/E2-E3 y se reconcilia HEAD hacia ella. C) Ambas históricas, nueva línea. Consecuencia: hasta decidir, conclusiones de esa rama no citables como estado vigente.
2. **Alcance claim B2/B3.** A) Completo con oráculos+fingerprint R1 (más lento, cierre fuerte). B) Reducido cooperativo (cierre acotado, adversario mismo-UID/power-loss fuera declarados). C) Híbrido por store/nivel. Consecuencia: determina mecanismo, sonda y si M0 cierra «de verdad» o acotado.
3. **Checklist único P05** (capas E/O/B, B6/O7 dentro o fuera, durable=crash o power-loss, paridad stores). Consecuencia: sin checklist, P05 no es cerrable aunque haya mecanismo.
4. **P08 paquete:** excepciones operación normal; condiciones finas 07-11 adoptadas o no; cierre con path físico por entorno vs solo mapping+resolver con gate separado; secuencia vs P05/P07. Consecuencia: define seam de implementación.
5. **RAW-2(b) fail-open revisión 0:** defecto a corregir vs contrato aceptado con límites. Consecuencia: si defecto, nuevo seam+tests; si contrato, riesgo declarado permanente.
6. **Alcance O7:** incluir main/Actions (exige reconciliación despliegue) vs solo rama aislada+R1 (cierre acotado, main sigue expuesto). **Claim P09:** externos inventariados vs claim acotado al universo declarado aceptado.
7. **Autorizar dispatch RAW-2(a)** sobre HEAD con equivalencia registrada. Consecuencia: cierra validación dinámica acotada; no O7.
8. **P01-G:** entregar archive+manifiesto bfb08abd y, tras integridad, aprobar siguiente paso (sin npm test hasta aprobación). Consecuencia: sin entrega, UNKNOWN-STOP total en esa validación.
9. **Ventana R1** para sonda target + E2/E3/O8 invocation-bound. Consecuencia: sin ventana, claim target y E2/E3/O8 quedan UNKNOWN/PARTIAL.
10. **U1 PR#111** integrar/rechazar/mantener draft; **L415** revisión ChatGPT suficiente vs exigir Claude. Consecuencia: disciplina y suficiencia de revisión dejan de ser ambiguas.
11. **Mecanismo B2/B3** tras oráculo+sonda: suelo portable vs addon nativo vs no-cleanup-destructivo permanente (preservar residuo, fail-closed). Consecuencia: coste, portabilidad y fuerza del cierre.
12. **package-lock Codespaces:** mantener intacto / registrar origen / autorizar limpieza. Consecuencia menor, pero no tocar sin su sí.

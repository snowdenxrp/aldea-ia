# Solicitud de revisión adversarial — seam B2 fsModule.rename (Claude)

**Repositorio:** `snowdenxrp/aldea-ia`  
**Rama:** `ncs-m0-b2-claude-delta-reconciliation-2026-11-29`  
**Base de revisión:** `ad8997a7354f55a4b7eb82353573ab524e0f679d`  
**Documento principal:** `NEXO_NCS/BUILD/NCS_M0_B2_RENAME_SEAM_VALIDATION_DESIGN_2026-11-29.md`  
**Alcance:** solo lectura. No implementar, no modificar archivos, no ejecutar tests/CI, no R1/Termux/POCO, no store real, no cleanup/readmission, no commissioning ni efectos protegidos.

## Objetivo

Emitir un dictamen adversarial sobre si el punto de inyección `fsModule.rename` en `src/nexo/core/continuity-store-internal.mjs` puede sostener un seam P07 V2.3 real cuando el wrapper intercalador reenvía exactamente una vez a `fs.rename(from,to)` del filesystem real.

Lee, como mínimo:
- P07 V2.2 normativa/matriz y P07 V2.3 normativa/oráculos/trazabilidad ratificados.
- Addendum Claude O-01…O-15.
- Diseño `NCS_M0_B2_RENAME_SEAM_VALIDATION_DESIGN_2026-11-29.md`.
- `src/nexo/core/continuity-store-internal.mjs`, `continuity-store.mjs`, `tests/nexo/continuity-store.test.mjs`.
- `src/nexo/core/chronicle-store.mjs` y su test, solo para comparación del seam.
- Estado P09/O7 y decisiones ratificadas APP-OWNER, O6/G5, retención y P07-A.

## Preguntas obligatorias

1. ¿El seam propuesto está dentro de la ruta real del producto o es un hook externo inválido? Argumenta desde el call stack y el reenvío a la API real.
2. ¿T3 observa R-OBJ y R-NAME de manera suficiente? Si no, especifica qué observable falta y por qué.
3. ¿El subcaso RAW puede producir una conclusión normativa y cuál exactamente? No elevar caracterización RAW a cobertura.
4. ¿El subcaso COVERED realmente demuestra serialización de dos procesos participantes o solo un test artificial del lock?
5. ¿La operación `rename(tempPath,filePath)` reemplaza el B-sentinel en el fixture propuesto y cómo se demuestra el objeto/nombre afectado sin inferir desde hash/PID/token?
6. ¿Qué resultado V2.3 corresponde a cada subcaso: PASS_CARAC, DETECTION_ONLY, SERIALIZATION, FAIL/NONE, UNKNOWN/NONE o INVALID/NONE? Separar harness_verdict/result_class/product_state/gate_basis.
7. ¿Qué precondiciones/controles invalidan la prueba?
8. ¿La propuesta permite cerrar P07-18b o solo producir evidencia parcial? Explica dependencias P05/P09/O7/O8/E2/E3 y target R1.
9. ¿Qué cambio mínimo al diseño lo vuelve válido, o qué razón concreta obliga a descartarlo?

## Formato de salida

- Dictamen: `VALID SEAM`, `VALID WITH CONDITIONS` o `INVALID SEAM`.
- Tabla de hallazgos con severidad, evidencia de fuente y corrección mínima.
- Evaluación separada de subcaso RAW y COVERED.
- Resultado V2.3 esperado por subcaso con los tres campos independientes.
- Lista de observables T0–T7 que faltan.
- Conclusión estricta sobre si permite algún claim B2 (sin cerrar el gate por documentación).
- No repetir caller census, lock-remover inventory ni crash-cut analysis ya preservados.

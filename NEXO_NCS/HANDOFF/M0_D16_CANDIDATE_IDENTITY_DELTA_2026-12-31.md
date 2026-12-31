# M0 — D16 · delta de identidad y convergencia de candidatas (31-12-2026)

Revisión documental; base de continuidad 1f5e8f7f68ca101f7868299020ae9cc825c1d10a verificada. RC5 80534d5dfbfe862b78db4727c225aa7bc789365d. No reevaluación de código ni ejecución. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP.

## Fuentes y nueva conciliación
- Comparaciones GitHub RC5→ddc55dfcb0159abf40bd3f9fc134b44d5c4bbf1d (C13 acumulativa, 2 commits/5 rutas), RC5→fe515d7a4fddf26ed5465218a50c42958e81cab8 (D14 secuencial, 1 commit/2 rutas), RC5→eeff034e8861c924dd11d110d6ed559dc9d1076b (P08 expediente: 8 commits, 14 archivos añadidos únicamente LAB/HANDOFF, 0 rutas de producto modificadas). Esta última referencia **no es** un SHA de producto con P08 aplicado.
- P08 README blob 0b24c6d9533586ad207bf6505be77bb79dc60f89; receipt.json b2109da44c4875042c446803d285a0dd44394941, ambos en eeff034e. Dos rutas modificadas en copia local de 93 archivos, focal 6/6 con límites. Conciliación de regresiones 62749d9b625157a87ae5c0d9748f5aaa01d47acf: preservar oráculos; preparación positiva separada pendiente.
- C13_D14_OWNER_RECEIPT_2026-12-30/README.md blob fe91fb8497d01fd85f507d2f800fd2d7a7dbad1d en base documental: cinco rutas combinadas en copia parcial de 35 archivos; después corrección adicional de una ruta del owner en esa copia; regresión cruzada y suite focal verificadas históricamente. No commit combinado.
- Precedente de integración C13/D14 blob 60454827d5d666171561d37e33cc7abba8d1af5a: conserva valor para referencias y cobertura original, no para afirmar que nunca se realizó una composición de laboratorio posterior. Su análisis estático de disparadores se limitó a la unión de cinco rutas.

## Unión por identidad de ruta, no prueba de compatibilidad
| Ruta | C13 | D14 secuencial | Owner lab | P08 lab |
|---|---|---|---|---|
| src/nexo/application/chronicle-append.mjs | sí | sí | — | sí |
| src/nexo/core/owner-backed-runtime.mjs | sí | — | — | — |
| tests/nexo/chronicle-runtime.test.mjs | sí | sí | — | — |
| tests/nexo/chronicle-lock-release-public-result.test.mjs | sí | — | — | — |
| tests/nexo/chronicle-recovery-receipt.test.mjs | sí | — | — | — |
| src/nexo/core/continuity-owner.mjs | — | — | sí | — |
| scripts/nexo-chronicle-session.mjs | — | — | — | sí |

7 rutas distintas conocidas, no censo del futuro candidato. La intersección de tres líneas de trabajo sobre chronicle-append.mjs exige conservar objetivos y verificar composición, no implica conflicto textual demostrado. No extrapolar el cotejo previo de dos candidatas a P08. Las pruebas P08 históricas no acreditan append positivo combinado; los tests históricos C13/D14 no acreditan P08. No convertir rechazo genérico en evidencia de otro criterio. Los auxiliares de laboratorio no son rutas integradas de producto ni sustituyen una regresión registrada. D14 residual de reservas, C13-R3, B2/B3, autoridad y O0/R3 siguen pendientes.

## Disposición
D16-IDENTITY-DELTA DOCUMENTED para las referencias indicadas. Candidata integral UNKNOWN; D16 final NOT-RUN. Cuando exista autorización de integración, fijar identidades y conservar los oráculos ya registrados, resolver la preparación separada P08 y revisar compatibilidad de la composición total; sólo después considerar validación focal y D16 sobre un SHA exacto. Recalcular disparadores para el delta real, no transferir el mapa previo de cinco rutas. No ejecutar ni integrar ahora.

## DISC-08 pendiente
Se reutiliza M0_DISC08_RECOVERY_DELTA_2026-12-30.md (c1c39e59630617944d900634d4f05cac1a3a6908). Un intento directo de abrir el mensaje original requirió iniciar sesión; no se obtuvo cotejo de fuente primaria propio. No repetir la búsqueda de Dot ni volver a pedir las decisiones. T-01/B-DOC-1 conserva su alcance parcial hasta incorporar la evidencia original comprobable. 

Sin modificación de producto, contratos, gates, STATUS, main, RC4, RC5 o workflows. Sin pruebas, efectos protegidos, ni gastos adicionales solicitados.

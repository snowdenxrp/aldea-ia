# NCS M0 — continuidad INT-M0-02…06 y C13-R3

Fecha local: 2026-12-31. Base documental verificada: `8a1a456b5d87e678f6797dd45bb54094b7482839`. RC5: `80534d5dfbfe862b78db4727c225aa7bc789365d`. Rama documental ncs-m0-external-review-continuity-2026-12-30.

## Custodia

Se cotejaron los seis ZIP originales disponibles en la Library del propietario, sin modificar sus bytes: SHA-256 6/6, integridad ZIP 6/6, manifiestos de miembros 95/95, 101 miembros totales incluyendo los seis manifiestos. No se ejecutó ningún instrumento ni prueba de Nexo. Los ZIP originales permanecen en Library; el presente registro publica su identidad, evidencia resumida y condición de continuidad, no los binarios, archivos de producto ni instrumentos.

| Archivo original | Bytes | Miembros | SHA-256 ZIP | SHA-256 manifiesto |
|---|---:|---:|---|---|
| INT-M0-02-PREFLIGHT(1).zip | 193863 | 52 | `0a983867660c8ad826879e191efae1a137840f404f01a1156671f04b174ea7a5` | `6696558f08821b08e3be401a71f20ecb59ace71365cdf6f0a35b3e995740be65` |
| INT-M0-03-RESULTADO.zip | 2516 | 2 | `af051eb91366d3186101d9124f321880fd0d35b97c127b7a28358c85c462ed9b` | `4db5149f25820a041c899a65a3b3d6a3a8591acb1747e0ad0964f916a596af4f` |
| INT-M0-04(1).zip | 46014 | 15 | `ec4aa0c17fc4deafe087cfb9e780dcae6793ce07ed345a281e2880c8254d63a0` | `af05ba443c7b493512c1a242e9657488fe6db14249e623ed1fd0969e4d4d0093` |
| INT-M0-05-RESULTADO.zip | 5276 | 9 | `066ca30b2300ededc7a3d30ac8558756a4dc327a1c8787c5f7636179b1b72d98` | `b1de44c2c51b28b8d2f0bfc9939578994c34176c1ad857314cdf469a8c9412c9` |
| INT-M0-06-PREINTEGRACION.zip | 7810 | 8 | `a5eb8186052b09fc95dc1d503e566ca95b5cf18d980c7e3a7a4706eb5901e80d` | `e092c6c7f96f28c1bc109181f88b726d138e46816f8124d2fd84b56e93a74c04` |
| C13-R3-TRANSPORT-LAB.zip | 8104 | 15 | `cdecbd87b86ade4d7756639b0e1f01af999afca19fa666cf99684ae46e4eaf3a` | `1d411d4677576fa81618cee540b140c7ac26ad65aab17088e358308cf5c858f6` |

## Resultado y alcance acreditado

- INT-M0-02: expediente de procedencia de 49 originales, no integración. Incompatibilidad de precondiciones P08/D14; preservar oráculos originales y no transferir recibos entre SHA.
- INT-M0-03: revisión estática. El oráculo histórico compuesto requiere conservar conjuntamente las propiedades de rechazo específico y ausencia de creación; separarlas no demuestra equivalencia. Candidata integrada no creada.
- INT-M0-04: diez expectativas sintéticas diferenciadas (cinco pares), todas NOT-RUN. B-envelope BLOCKING/UNKNOWN. No contar un rechazo genérico como comprobación específica ni modificar expectativas para obtener PASS. El comparador entregado no se ha ejecutado.
- C13-R3-TRANSPORT-LAB: 30/30 pruebas sintéticas favorables, 0 fallos, exit 0, Node v24.24.0, sólo proyección de cinco campos públicos. Los doce campos anteriores se mantienen. Se verificó la aplicación y sintaxis en copia temporal de la corrección aislada, no la ejecución de CLI ni Nexo. SHA-256 de la fuente aislada propuesta: `b17007b5b06b865075955202e76079e3e60f9c95ec161b36f9f37f8e1df7ac31`. No SHA de candidata integral.
- INT-M0-05: 12/12 pruebas matemáticas aisladas favorables, exit 0. El máximo de 16 MiB se interpreta en bytes serializados; tamaño anterior no demuestra tamaño posterior. No corrección de producto ni cierre de B-envelope.
- INT-M0-06: 4/4 contextos CLI coinciden con el original RC5, sin superposición de los contextos P08 y C13-R3. TEXT_CONTEXT_DISJOINT_ONLY, exit 0. No aplicar ni interpretar como merge, ni como prueba funcional conjunta. Se conservan las diez expectativas originales y la identidad de los cinco expedientes de entrada. No candidata integrada.

No sumar resultados de pruebas de proyección, matemáticas o históricas como cobertura de producto. Los recibos auténticos, manifiestos e instrumentos quedan en los ZIP originales identificados arriba; no se reconstruyen originales perdidos.

## Relevo / no repetir

- No repetir investigaciones de Dot, pruebas aisladas C13-R3, modelos aritméticos INT-M0-05, cotejo de contextos CLI ni preparación básica de Chronicle ya acreditada.
- B-envelope permanece BLOCKING/UNKNOWN; equivalencia del oráculo compuesto UNKNOWN. P08/C13/D14 integrado UNKNOWN, D14-OP y reserva integral pendientes, D16 final NOT-RUN. Conservar también los bloqueos de autoridad, P05/P07 y R3/O0.
- Se requiere evidencia nueva sobre una candidata legítima, exacta y revisada antes de otro dictamen de integración; no fabricar un SHA combinado ni relajar garantías. No usar este checkpoint como autorización.
- Nexo Distill permanece fuera del camino crítico M0; no reabrir ratificaciones existentes.

Publicación exclusivamente documental en rama aislada. Sin código de producto, cambios de contratos, gates, main o workflows, Codex, pruebas nuevas ni efectos protegidos. No se han solicitado gastos adicionales.

**M0 INCOMPLETE · Authorization NOT_EVALUATED · Protected effects STOP.**

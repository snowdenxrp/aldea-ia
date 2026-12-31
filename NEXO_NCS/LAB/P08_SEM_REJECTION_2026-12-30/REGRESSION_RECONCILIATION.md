# P08-SEM-02 — Conciliación de regresiones sin degradar oráculos

Fecha: 2026-12-30. Revisión estática focal, no ejecución. Base RC5 `80534d5dfbfe862b78db4727c225aa7bc789365d`; candidato de laboratorio `d0f6ef3ccd9bc41f2f4d706027812e5ca72010be`. HEAD de la rama previa recuperado y coincidente. Test histórico `tests/nexo/chronicle-runtime.test.mjs`, blob `96704027abe6dbde308ce9b86a4597985afe3069`: hash de la copia local igual al metadato remoto de RC5. No se hizo un nuevo censo global. Se reutiliza el recibo focal 6/6, no se ejecuta nuevamente.

## Resultado
Hay 17 referencias textuales a la opción histórica en este archivo concreto. Ocho requieren tratar expresamente el cambio semántico; las otras nueve conservan sus objetivos anteriores, aunque dos de ellas son únicamente evidencia de rechazo temprano y no de validación posterior del estado. Clasificación documental; no es un conteo de pruebas ni un PASS.

| Referencia (línea RC5) | Objetivo original | Disposición propuesta |
|---|---|---|
| 147, 158 | Entrada inválida, autorización no evaluada | Conservar oráculos y precedencia; no ejecutado |
| 187 | Resultado de espera de recurso | Adaptar fixture para que el caso alcance su condición válida; no alterar su oráculo |
| 1354 | Operación previamente admitida sin alta | Conservar prueba y sus garantías; no ejecutado |
| 1382 | Separación de alta de Continuity y append | Conservar resultado específico y ausencia de despacho |
| 1558 | Parsing inválido | Conservar rechazo; no equivale al ensayo de CLI ejecutable |
| 1600 | CLI válido, entrada por stdin, no eco | Adaptar preparación independiente; mantener resultado y privacidad |
| 1621 | Límite inclusivo de stdin | Adaptar preparación independiente; no cambiar límite ni aceptación exacta |
| 1642 | Exceso de stdin | Separar la entrada válida del motivo de exceso; no aceptar el rechazo genérico como evidencia de tamaño |
| 1665 | Exceso de contenido individual | Mantener oráculo específico de recurso, sin combinarlo con alta |
| 1691 | Identidad válida/inválida, ejecución y resultado público | Adaptar preparación; mantener íntegros los oráculos posteriores, sin conceder autorización |
| 1730 | Ausencia sin petición de alta | Conservar; no ejecutado |
| 1738 | Preservación de documento corrupto | Conservar rechazo de alta como caso separado; el rechazo temprano no acredita manejo del documento corrupto |
| 1757, 1768 | Alta combinada rechazada sin modificación | Conservar como rechazo temprano, no como prueba de preflight posterior |
| 1789 | Rechazo de alta combinada | Conservar rechazo y ausencia de creación |
| 1806 | Admisión separada y resultado normal | Adaptar preparación independiente; no atribuir al append la creación del compañero |

## Hallazgo nuevo
En la versión experimental, el rechazo semántico de alta precede a la validación de tamaño e identidad de la operación (fuente experimental, L276–315). En la CLI, la validación de argumentos precede al procesamiento de stdin (L44–64). Por tanto, una prueba que conserva una opción de alta ya no alcanza necesariamente el comportamiento que pretende medir. Un rechazo temprano no acredita privacidad, integridad, límites, resultado de negocio ni otras garantías posteriores. No reducir ninguna aserción histórica a “blocked” para hacerla pasar. Las entradas válidas y los límites originales deben seguir siendo comprobables por separado.

La parte de preparación positiva depende de una vía de alta de Chronicle expresamente separada, válida y bajo las decisiones vigentes. El laboratorio anterior no la implementó ni la acreditó, y el recibo no cubre una escritura exitosa. No sustituirla por una nueva operación productiva, ni deducir autoridad de una preparación sintética. No es necesario volver a investigar P08 ni ejecutar las pruebas históricas para identificar esta brecha de composición.

## Disposición
- P08-SEM-02 / conciliación de este archivo: DOCUMENTED, alcance estático focal. Adaptación ejecutable integral y prueba de regresión: UNKNOWN / NOT-RUN. No se examinó exhaustivamente el resto de la suite.
- Conservar el test y recibos históricos sin modificaciones. Antes de una validación positiva, exigir una preparación sintética legítima y separada, conservar los oráculos específicos y definir el alcance aislado de la prueba. No usar evidencia de otro SHA como resultado del candidato.
- Próximo frente: conciliar el requisito de alta separada con las decisiones ya vigentes y las garantías pendientes; si no hay evidencia suficiente, conservar UNKNOWN y avanzar en otro frente documental.
- No se ejecutó Nexo, pruebas, dispositivos o CI; no se modificaron código, contratos, gates o workflows. Sólo este delta documental.

M0 INCOMPLETE · P08 integración pendiente · B2/B3 OPEN · D14-OP UNKNOWN · R3/O0 BLOCKING/UNKNOWN · Authorization NOT_EVALUATED · Protected effects STOP.

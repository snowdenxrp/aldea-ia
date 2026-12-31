# D14-OP — Envolvente nativa: condición matemática de suficiencia y cobertura por etapa
31-12-2026. Base documental 4feb39c0bd24bc7feeb91cc673c4e2e7ef7200c7; RC5 80534d5dfbfe862b78db4727c225aa7bc789365d. Análisis consultivo de propiedades, sin proponer formato, tecnología, nuevo límite ni mecanismo. No se acredita ejecución, disponibilidad ni autoridad.

## 1. Precedencia y no repetición
Fuentes cotejadas en esta sesión:
- RESIDUAL_DESIGN.md @ fbd15cd38db1943f307de1d67df23030b29e1430, blob a41f30fc7e18f33b3ca7f0255e2876c5f93422b8, sección Representación finita de resultados.
- LAB/D14_MED_04_2026-12-30/MATRIZ.md blob bb23138376716561d8af3240466f91a2cff3e50e.
- LAB/D14_MED_H1_2026-12-30/README.md blob 323b884340850315198d114e95666ab6c47e3d5f.
- HANDOFF/M0_C13_R3_TRANSPORT_ADJUDICATION_2026-12-30.md blob e173cc0cfe0ae94fd29b518c627960df27e9d151 §§2–5.
- LAB/C13_D14_OWNER_RECEIPT_2026-12-30/README.md blob fe91fb8497d01fd85f507d2f800fd2d7a7dbad1d.
- HANDOFF/M0_ASTRA_04_DICTAMEN_RELEVO_B2_B3_2026-12-30.md blob 5e787ffe9f93b89f869446d74718cf6f8a944dd1 §§4–6.
Últimos cinco en la base indicada. No se repiten mediciones, dimensionamiento, auditoría de productores, casos de C13, ni prueba de relevo. El formato de 32 bytes/64 hex y las cotas de representación son propuestas/maquetas, no norma general. La brecha de transporte de C13 ya está delimitada.

## 2. Resultado matemático adicional: finitud semántica, distinta de finitud física
Fijar una envolvente de aplicación y un contexto de operación acreditado, no simplemente asumido. H es el conjunto de historias nativas permitidas, incluida pérdida de respuesta. F(h) es el vector de respuestas que los contratos requieren poder distinguir en el punto de decisión, con UNKNOWN cuando el hecho no está acreditado; no es el vector de hechos físicos omniscientes. La identidad y las referencias necesarias forman parte de F salvo si ya están acreditadas de manera independiente en el contexto común. Definir h~k si F(h)=F(k).
Un recibo r es suficiente en ese contexto si existe una interpretación D tal que D(r(h))=F(h) para toda h permitida. Equivale a exigir que r(h)=r(k) implique F(h)=F(k). La necesidad se obtiene aplicando D a dos recibos iguales; la suficiencia consiste en asignar a cada clase de recibo su único F. No es necesario distinguir historias que tienen el mismo conjunto de hechos acreditados.
Si el canal ofrece N representaciones distinguibles, es necesario que el número de clases de H/~ no exceda N. Para un conjunto finito de clases, asignar una representación distinta a cada una es suficiente sólo en sentido abstracto y suponiendo que F esté disponible y sea calculable por el productor. Con b bytes fijos, N no puede superar 256^b; restricciones de valores, catálogo, versiones y combinaciones reducen el espacio disponible. Esta cota no acredita que un formato concreto tenga semántica suficiente, que el clasificador sea correcto ni que el coste de obtener F sea finito.
Ejemplo conceptual: dos historias difieren físicamente, pero ninguna ofrece evidencia de liquidación en el punto considerado. F puede legítimamente incluir UNKNOWN en ambas. Por el contrario, un hecho confirmado y uno desconocido que el contrato obliga a distinguir no pueden colapsarse al mismo recibo en el mismo contexto. Esto reutiliza la separación de C13 sin reejecutar sus cuatro casos.
Si se exige transportar literal íntegro de una familia sin límite de longitud y con infinitos contenidos que deban distinguirse, ningún canal fijo finito basta. Si el contrato no exige ese literal, su omisión no implica automáticamente suficiencia: es necesario acreditar la clasificación de hechos obligatorios y cubrir por separado la evidencia que no pertenece al recibo. No se cambia ningún contrato ni se aprueba omisión.
DICTAMEN: criterio abstracto demostrado; número y cobertura de clases nativas reales UNKNOWN. No afirmar que 32 bytes bastan ni que son insuficientes por sí solos.

## 3. Composición de la cota por etapa
Sea B_s(d) una cota del recurso d en cada etapa s, incluyendo los objetos simultáneamente vivos y costes del control atribuibles a ella. Para un recurso de pico, una cota por etapa que incluya TODOS los objetos vivos permite tomar el máximo sobre etapas; si hay concurrencia entre etapas u obligaciones, incluir su coexistencia compatible antes de tomar el máximo. Para un recurso acumulativo, acotar por separado el número de ocurrencias y sumar los cargos no duplicados; un máximo individual no demuestra la suma. Estas son condiciones matemáticas, no valores ratificados. Una cota del tamaño del recibo final nada dice sobre un objeto intermedio sin cota. No se extrapola tamaño lógico de C/J a RAM, disco físico ni durabilidad.
| Etapa | Evidencia de aceptación requerida | Límite actual |
|---|---|---|
| Disponibilidad previa a la materialización | Cota aplicable antes del primer consumo de recurso relevante, incluidos caminos sin resultado válido | UNKNOWN; H1 no acredita costes del productor nativo |
| Clasificación de hechos en origen | Correspondencia de F por familia nativa, con semántica explícita de no aplicable, desconocido y hecho acreditado | Familias documentadas en RESIDUAL_DESIGN; cobertura completa UNKNOWN |
| Representación del resultado | Cota de todos los valores y composiciones de la envolvente aplicable; completitud semántica de §2 | Cota propuesta/maqueta acotada; sin aceptación integrada |
| Traslado entre capas | Conservar los hechos acreditados que exige la fase y no elevar desconocidos, aun si cambia la representación | C13-R3 omisiones documentadas, validación del candidato pendiente |
| Persistencia y control | Cargos conjuntos de todas las copias/obligaciones y estados transitorios incluidos en la reserva, sin contar dos veces; no gastar crédito no autorizado | H1 y maqueta D14 condicionales, D01 integrado UNKNOWN |
| Entrega y cierre | Entrega incierta no equivale a resultado ausente ni descarga de obligaciones; conservar costes pendientes hasta descargo | C13 laboratorio acotado y ASTRA-04 condicional; F03/G01 UNKNOWN integrado |

Para vincular a matriz de 28: A04/B02 (costes), D02/D03 (semántica/recibo), D04 (incertidumbre), G01 (atribución). B01 conserva precedencia de H1; B03 requiere cotas de repeticiones separadas. C01/C02/C04, B3, G03 conservan dependencias propias. No se afirma que la validación de una etapa sustituya la de otra.

## 4. Único siguiente discriminador documental
A partir del catálogo de familias ya documentado, identificar si existe una especificación vigente que fije el conjunto de hechos obligatorios, identidad contextual y límites por etapa para cada familia, sin reauditar productores o repetir dimensionamiento. Si la especificación no existe o no se puede verificar, mantener UNKNOWN, sin inventar campos ni valores. El trabajo de prueba integrada exige candidato exacto, autorización y evidencia apropiada; no se propone ejecución aquí.
Mantener como fuentes de evidencia ya disponibles C13, H1 y D14; evitar duplicar los dictámenes históricos de Qwen O0, DeepSeek, Dot o Claude. La clasificación matemática no prueba que las premisas estén instanciadas.

M0 INCOMPLETE; D14-OP UNKNOWN; C13/O9 PARTIAL; B2/B3 OPEN; R3/O0 BLOCKING/UNKNOWN; authorization NOT_EVALUATED; protected effects STOP. Sin cambios de producto, contratos, gates, STATUS, main, RC4/RC5 ni workflows. No se ejecutaron pruebas; sin gastos solicitados. O7 en revisión de Qwen, fuera de esta misión.

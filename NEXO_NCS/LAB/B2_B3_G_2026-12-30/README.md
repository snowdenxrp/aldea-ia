# B2/B3 · Capacidad del registro de coordinación G

Nexo NCS M0 · 30 de diciembre de 2026 · Estudio de diseño para H1 · [Base a477b618](https://github.com/snowdenxrp/aldea-ia/commit/a477b618d115b32d3d18f91473121a79d30a4ab9)

**Decisión documental.** Se puede reservar conjuntamente el lugar de apertura y el de cierre de cada turno sin reutilizar registros anteriores. La geometría finita queda justificada bajo premisas explícitas. La preasignación de bytes de un archivo, por sí sola, es insuficiente para acreditar que MED pueda confirmar durablemente el cierre o que una invocación posterior pueda admitir sin riesgo. La vía queda descartada como prueba autónoma de H1, B2 o B3. La viabilidad en el POCO sigue UNKNOWN.

[Derivación y criterio de entrada](CAPACIDAD.md) · [Cortes de decisión](CORTES.md) · [Fuentes y límites](FUENTES.md) · [Integridad](SHA256SUMS)

## Qué resuelve frente al expediente anterior

El [dictamen H1](../D14_MED_H1_2026-12-30/README.md) dejó abierta la protección de una dimensión compartida. Aquí se estudia únicamente el almacenamiento persistente de coordinación para una instancia ya provisionada. G guarda la admisión, X custodia los documentos, obligaciones y recibos de negocio. MED sería la autoridad común propuesta. No se elige tecnología para el producto.

| Pregunta | Resultado | Evidencia que falta |
|---|---|---|
| ¿Cabe el cierre lógico si la apertura consume el último turno? | Sí, si se aparta el par completo antes de abrir y se cumplen las cotas de cada registro. | Tamaños máximos, identidad y aritmética de una representación concreta. |
| ¿Quién protege esos bytes? | El contrato de asignación por descriptor alcanza un rango del archivo. MED tendría que custodiarlo en exclusiva y excluir cualquier uso distinto. | Garantía aplicable al archivo real durante todo el ciclo, incluida la separación respecto de Termux y demás escritores. |
| ¿Queda cubierta la sincronización bajo presión de X y terceros? | UNKNOWN. El rango reservado no cuantifica el trabajo adicional del sistema de archivos ni de la autoridad. | Una garantía de plataforma que cubra el conjunto o una cota con capacidad protegida para el resto. |
| ¿Puede un proceso nuevo decidir por la última pareja legible? | Regla insuficiente. Dos historias con conclusiones diferentes pueden ofrecer los mismos bytes. | Confirmación vigente distinguible de una publicación incierta, sin consultar X. |
| ¿Puede el titular publicar por poseer la pareja? | Una plaza sólo acredita cabida. | B2 exige validación y consumo de la autoridad vigente en el destino de cada publicación. |

Se conserva la [matriz anterior](../D14_MED_04_2026-12-30/MATRIZ.md). Este análisis concreta H1.01–03 y H1.05 para G. H1.04 exige todavía la atribución y conciliación real de cargos. No se repitieron laboratorios, conteos ni dimensionamiento de negocio. No se emitieron órdenes Android ni se operó sobre el producto.

## Continuidad

El primer discriminador pendiente es **qué hecho puede comprobar un MED nuevo, con X cerrado, para distinguir un cierre durable de otro meramente visible**. Exigir evidencia de la misma instancia, turno y cierre, su custodia, su coste y el comportamiento tras pérdida de respuesta. Si la fuente propuesta sólo vuelve a leer los mismos bytes o depende de abrir X, detener esa vía en papel. Si el hecho existe, aún hay que acreditar su capacidad bajo presión y su uso por todos los escritores. No abrir una campaña de pruebas para suplir una especificación ausente.

M0 INCOMPLETE · B2/B3 abiertos · MED y H1 integrados UNKNOWN · D14-OP UNKNOWN · R3/O0 BLOCKING/UNKNOWN · P0/P1 NOT-RUN · D16 pendiente · authorization NOT_EVALUATED · protected effects STOP · UNKNOWN-STOP.

# REP-B-02 — comparación arquitectónica documental

Base 4ddf3e7bf509adc96cd403ce4bd785ec5a199af6. Autorización de evaluación B exclusivamente, sin selección ni cambio contractual. Fuentes recuperadas: LAB/AUTHORITY_01_2026-12-30/README.md blob ab38d657dc65588d5f800642acdc97859b075dfe; LAB/P08_O7_2026-12-30/EVIDENCIA.md blob a2c3f193edba3198df49f6b2fdf71d5f6e272528; LAB/D14_DURABLE_CREDIT_2026-12-30/README.md blob b07b2f83d151c7e704b97bf88dd7b892a05a4fd1. Reutilización de resultados, no nueva ejecución ni verificación experimental.

| Dimensión | A conservadora | B dominio común |
|---|---|---|
| Integridad | Seis aristas de un documento por transición, condicionadas a exclusión y publicación completa | Maqueta transaccional cooperativa Linux; no evidencia integrada |
| Interrupción | Persistencia y cierre pendientes | 16 cortes históricos de proceso, no interior de commit ni pérdida de energía |
| Recursos | Metadata ilustrativa, coste físico UNKNOWN | 13 dimensiones lógicas; 43 estados contrastados y ocho alteraciones detectadas; excluye costes del motor |
| Offline | Requisito, no viabilidad demostrada | Requisito, no viabilidad demostrada |
| Complejidad | Coordinación y conservación de metadata/versiones | Motor, recuperación, representación y consumidores; coste comparativo UNKNOWN |
| P08/O7 | Compatible en intención | Fuente de verdad distinta, requiere decisión expresa |

Discriminador: B sólo reduce la carga de demostrar publicación conjunta dentro del dominio de negocio; no elimina la obligación de admisión previa independiente de su recuperación, ni vigencia W4, autoridad originaria, aislamiento TH-01 B, frescura P05, observación R3/O0 o presupuesto físico D14. La maqueta alojaba control y documentos en una misma base y no demuestra abstención de apertura/recuperación antes de admisión. A tampoco acredita esos requisitos. No hay comparación cuantitativa de complejidad ni prueba de superioridad global. No seleccionar SQLite ni atributos ni otro motor.

Disposición: conservar A como referencia vigente y B como candidata no seleccionada. No prolongar comparación abstracta sin evidencia material de las obligaciones comunes o decisión expresa sobre representación. No reabrir campañas D14/R3, repetir experimentos ni modificar contratos, gates, STATUS, código, workflows, main o datos. Sin Codex, pruebas ni gastos. Custodia documental: no instrumentos ni recibos nuevos.

M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP.

# D14-MED-04 · Brechas restantes y continuidad

El análisis de escritorio permite reducir el próximo problema, sin introducir un mecanismo de producto ni conceder autorización.

| Grupo | Resultado de la conciliación | Qué falta decidir/acreditar |
|---|---|---|
| H1 / P4 | A requiere capacidad y turno antes de HOLD. M parte después de HOLD; C preasigna ocho posiciones de 32 bytes, excluye índices, histórico y costes de motor. E 512 bytes es hipótesis. | Separar recursos de control y de negocio; acreditar ciclo de control desde preadmisión hasta cierre, incluyendo observación y diagnóstico. El control puede detenerse aunque no pueda registrar; la evidencia de indisponibilidad previa debe persistir. |
| H2 / P2 P3 P8 | Mapeo completado. Grok fundamenta aritmética y unidades. | Vincular límites y recibos históricos al candidato que se acepte, contabilizar deuda, obligar cobertura por dimensión; no usar umbrales de fixture como perfil. |
| H3 / P5 P6 P7 P10 | M trata END/ACK/RETIRE por separado, C conserva crédito tras J y respuesta incierta. | Probar que los hechos de conclusión y autoridad corresponden a la misma operación y que el consumo de trabajo emitido queda acotado tras suspensión. |
| Resultado nativo | C13 y maqueta de marcador fijo prueban distinciones acotadas. | Cota en productor, clasificación completa, coste de persistir/observar y enlace con publicación, sin convertir mensaje perdido en ausencia ni fabricación de linaje. |
| Autoridad y R1 | G/E/F proponen requisitos y restricciones. | Efectividad de MED independiente, todos los escritores, vigencia B3, extinción, evidencia independiente O0/R3. No declarar que exista implementación. |
| D16 | H, RC, CAN y C13 conservan recibos y brecha de integración. | Candidato congelado con autorización específica, integración y comprobaciones pendientes. |

## Una siguiente cuestión material recomendada

Completar la revisión de H1 a partir de las transiciones de control ya documentadas, sin ampliar el modelo de amenazas o seleccionar tecnología. Punto de partida G L38–46, A L27–33 y C L16–20. Distinguir preadmisión de control y admisión de negocio. El estado base de H1 se sitúa antes de HOLD. El alcance es una pareja provisionada y fresca bajo raíz aprobada. El objetivo es especificar qué presupuesto de control requiere evidencia hasta cierre y qué condiciones deben conservarse si esa evidencia no existe. Reusar el catálogo de fases existente y la distinción CE/CA/CC/CD; no añadir una operación de recuperación automática.

Criterio de resolución documental: mapa finito de clases de coste y evidencia necesaria con diferenciación entre límites aprobados, cotas de fixture y costes sin cota; requerimientos de autorización separados por ámbito. El simple registro de un saldo, la existencia de un directorio o una operación de bloqueo confirmada no acredita el ciclo de control. Si no puede demostrarse suficiencia de apertura/cierre, mantener UNKNOWN y no admitir nuevos consumos afectados. No abrir X para determinar si se dispone de autoridad antes de HOLD. No prometer terminación ni disponibilidad indefinida.

No ejecutar producto, dispositivos, pruebas, CI, simulaciones de fallos ni efectos protegidos en esta misión. No se repiten los laboratorios históricos. Para una implementación o validación posterior, usar autorización específica y la evidencia del candidato exacto. La presente consolidación no cambia contratos, gates o estados oficiales.

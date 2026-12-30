# M0 — Compatibilidad de integración C13 / D14-OP y cobertura D16

2026-12-30 · Kevin Omar Temix Morales · revisión documental de integración, no promoción de candidata. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP.

## 1. Identidades y precedencias verificadas

- Base de producto RC5: `80534d5dfbfe862b78db4727c225aa7bc789365d`.
- D14-OP candidato secuencial: `fe515d7a4fddf26ed5465218a50c42958e81cab8` (un commit sobre RC5).
- C13-R1: `4e108860d07b139a5a9bf2a68f14f260952ed456`; C13-R2 acumulativo: `ddc55dfcb0159abf40bd3f9fc134b44d5c4bbf1d` (dos commits sobre RC5; R1 ya incluido).
- Diseño residual D14-OP: `fbd15cd38db1943f307de1d67df23030b29e1430`, sin implementar reservas completas.
- Fuente de continuidad de resultados externos: `77f777aeb930fb770cb587135671dfe67462191c`. Qwen O0-C3 y DeepSeek D14-OP pendientes de adjudicación.

Se cotejó la comparación GitHub de RC5 con cada rama de producto y sus tres versiones de los archivos compartidos. No se localizó una candidata conjunta en los nombres de ramas focalizados consultados; eso no prueba que no exista en otra referencia. No se repiten ensayos previos.

## 2. Delta de integración

| Archivo | C13 acumulativo | D14 secuencial |
|---|---|---|
| src/nexo/application/chronicle-append.mjs | +13/-3 | +54/-12 |
| src/nexo/core/owner-backed-runtime.mjs | +3/-1 | sin cambio |
| tests/nexo/chronicle-runtime.test.mjs | +2/-0 | +128/-0 |
| tests/nexo/chronicle-lock-release-public-result.test.mjs | añadido | ausente |
| tests/nexo/chronicle-recovery-receipt.test.mjs | añadido | ausente |

Cinco rutas en unión; dos compartidas; tres exclusivas C13. D14 y C13 no sustituyen uno al otro. Una elección de punta de rama pierde evidencia y correcciones de la otra.

### Cotejo de rangos sobre RC5

Se calculó una alineación de líneas LCS de cada archivo contra su versión base, sin ejecutar fuentes ni formar una candidata. Las inserciones se expresan como frontera antes de la línea base correspondiente.

| Archivo | C13 (base) | D14 (base) |
|---|---|---|
| chronicle-append.mjs | 77–79 | 3, 8, antes de 315, 319, antes de 343, 354–356, 358–363 |
| chronicle-runtime.test.mjs | antes de 2 | antes de 1402 y 1679 |

Blobs de referencia:
- Aplicación RC5 `898c5af1e93734666e2924a675503739ed17e9bf`; C13 `edd13f5e52f504324e29d20c0624a4a4dba2c2a0`; D14 `f399fcf8cf572f051db33130d732d30f37253ca3`.
- Prueba RC5 `96704027abe6dbde308ce9b86a4597985afe3069`; C13 `8447fb73f3d962b7e49439ceca06a48784241c67`; D14 `64f7532c15a2113254458f1de0720b3e9bfc2a2b`.

Resultado: **NO OVERLAP OBSERVED** en los rangos editados de ambas rutas en esta alineación. Compatibilidad textual preliminar favorable, no resultado de merge ni prueba de compatibilidad de comportamiento. La integración sigue NOT-RUN; no se generó código combinado. Cualquier cambio futuro invalida esta comprobación hasta nuevo cotejo.

## 3. Cobertura de regresiones: brecha D16 concreta

En el candidato C13-R2 el archivo chronicle-runtime.test.mjs importa las dos pruebas nuevas (líneas 2–3). El package.json sin cambios (blob `3c9a831a6a8a30ec437215adea307880c2464549`) lo ejecuta en el comando 56/91 de npm test; el workflow nexo-mission-admission-continuity.yml (blob `e37cb1502440ec7c53232a0ab2c09a2e9003b346`) lo ejecuta directamente en línea 57. Por tanto, preservar esos imports mantiene registradas las regresiones C13 sin cambiar workflows ni package.json. El candidato D14 incorpora sus regresiones directamente al mismo archivo. Registro estático no equivale a ejecución del conjunto combinado.

Se revisaron los disparadores de los diez workflows del [recibo histórico RC5](https://github.com/snowdenxrp/aldea-ia/blob/72833dadce8776ba00e4d98458a5c1168c26fc44/NEXO_NCS/LAB/D14_SERIALIZATION_2026-12-28/RC5_RECEIPT.json), todos en RC5. Para un futuro push en rama aislada nueva, con sólo las cinco rutas de esta unión y sin etiquetas de omisión de CI, quedan tres coincidencias por rutas y siete que no se activarían por ese delta:

| Workflow (prefijo nexo-) | Push de esta unión |
|---|---|
| step-4-semantic-validation | coincide por core/tests |
| step-5-outcome-classification | coincide por core/tests |
| mission-admission-continuity | coincide por core/application/tests |
| deterministic-tests | no: lista de ramas no incluye rama aislada nueva |
| m0-repair-crash-cuts | no: lista de ramas no incluye rama aislada nueva |
| step-7-observation-contract | no: filtro de ramas y rutas |
| step-7-negative-resource-equivalence | sólo workflow_dispatch |
| step-7-negative-resource-handoff | sólo workflow_dispatch |
| step-7-semantic-provenance | sólo workflow_dispatch |
| step-7-policy-context-resolver | no: delta no incluye los tres paths del filtro |

Los diez declaran workflow_dispatch. Esta es evaluación estática de configuración, sujeta a disponibilidad efectiva, coste y autorizaciones; no se solicitó ninguna ejecución. No contar tres runs automáticos como D16 completo.

Recibos reutilizables sin transferir resultados a otro SHA:
- RC5: diez jobs, 97 pasos, 52 archivos Nexo históricamente ejecutados.
- D14: [CANDIDATE/README](https://github.com/snowdenxrp/aldea-ia/blob/fbd15cd38db1943f307de1d67df23030b29e1430/NEXO_NCS/LAB/B2_B3_ADMISSION_2026-12-29/D14_OP_2026-12-29/CANDIDATE/README.md), 91 comandos npm y diez archivos adicionales locales; tres runs / 32 pasos de CI favorables sólo en fe515d7a.
- C13 acumulativo: [C13-R2 README](https://github.com/snowdenxrp/aldea-ia/blob/77f777aeb930fb770cb587135671dfe67462191c/NEXO_NCS/LAB/C13_R2_FIX_2026-12-30/README.md), local focal: R1 2/2, R2 3/3 + 8/8 controles, runtime exit 0; sin CI integral. C13-R3 y envolvente nativa no resueltos.

## 4. Condición de avance, sin autorización implícita

1. Adjudicar primero las respuestas pendientes de DeepSeek (D14-OP, con precedencias B2/B3) y Qwen (O0/R3); distinguir diseño, implementación, verificación y alcance. No integrar una solución que cambie los contratos sin aprobación.
2. Para una futura candidata de integración, preservar el delta C13 acumulativo una sola vez, conservar las regresiones de capacidad y conciliar el diseño D14 residual antes de congelar el SHA. Verificar las cinco rutas y revisar la totalidad de cambios nuevos por separado. No inferir cierre de D14, C13 ni R3.
3. Con autorización específica, validar focalmente el SHA combinado en laboratorio sintético; conservar los oráculos de cada recibo y comprobar que se mantienen los imports y las pruebas preexistentes. No reproducir investigaciones históricas, ni ejecutar efectos protegidos.
4. Sólo después de congelar el candidato final y de autorización de recursos, obtener recibos D16 para los diez workflows sobre ese SHA y revisar los criterios A01–E20. Si el delta cambia, recalcular disparadores; no reusar éxitos por semejanza de rama o blobs.
5. Cierre M0 requiere adjudicar los bloqueantes restantes y aprobación explícita del propietario. No confundir cierre documental con commissioning.

No se creó candidata, ejecutó producto o tests, disparó CI, ni modificaron fuentes, gates, contratos, workflows, main, RC4 o RC5. Aporte: detectar la brecha de convergencia y registro de pruebas antes de consumir cuota de integración. D16 y cierre global permanecen pendientes.

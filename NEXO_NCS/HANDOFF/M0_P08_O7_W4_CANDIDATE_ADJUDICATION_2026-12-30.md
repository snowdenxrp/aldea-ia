# P08/O7/W4 — Adjudicación de la candidata conservadora ya existente
30 de diciembre de 2026 · Base 3f930ee3fbd73c1a3c9279de96aae8926da6fab1 · Análisis documental, sin nueva ratificación.

## 1. Disposición de la misión
Se recuperó la propuesta existente LAB/P08_O7_2026-12-30, posterior a AUTHORITY-01. Es la candidata de **diseño** que conserva los dos JSON canónicos y asocia metadata protegida de publicación al documento que cambia. Su alcance demostrado en papel se restringe a las seis transiciones de negocio de un append fresco de un paso sobre pareja provisionada. No se relanza su comparación de nueve estados ni se recalculan sus reservas.

Se recomienda conservar esa candidata como referencia de evaluación, no seleccionar un motor ni aprobar su implementación. P08 y O7 mantienen toda su fuerza. La propuesta conjunta con JSON como proyecciones queda en reserva: no puede acreditarse compatible automáticamente con P08. La decisión del propietario sobre otra representación no es necesaria para seguir evaluando la variante conservadora; tampoco se interpreta el permiso de trabajo técnico como aprobación del formato físico.

**Nuevo cotejo:** aplicar W4, posterior a la propuesta P08/O7, como condición adicional de suficiencia en cada decisión efectiva. El criterio original de cierre y exclusividad elimina ciertas historias de relevo bajo premisas, pero no acredita por sí mismo que la autoridad permanezca vigente en cada efecto. No hay contradicción entre los documentos. Hay una brecha de instanciación.

## 2. Matriz de correspondencia (no cambia criterios ni gates)
| Propiedad | Evidencia y alcance | Adjudicación |
|---|---|---|
| P08: raíz y dos destinos canónicos, alta separada | STATUS histórico L5–12; P08/O7 README §§2–4 | Compatible en intención de diseño; separación efectiva alta/append y resolver pendientes. Conservar la semántica, no sólo nombres. |
| O7: identidad y separación | Ratificación O7/P07 L9–24; P08/O7 EVIDENCIA §§1,3,6 | Metadata y auxiliares que controlan el estado deben incluirse en el perímetro; independencia y cobertura reales UNKNOWN. No se modifican exclusiones ni se amplían stores. |
| D14: conservación del cargo por fase | P08/O7 README §§1–3 y EVIDENCIA §4 | Resultado abstracto condicionado para las seis aristas; formato, retención de recibos, recursos de control y coste real no acreditados. No se convierte el presupuesto ilustrativo en cota ratificada. |
| B2 y W4: exclusividad y vigencia | P08/O7 EVIDENCIA §6; W4 §§1–3 y 5 | La exclusividad entre titulares no basta para demostrar vigencia. El expediente no identifica una instancia que acredite la cobertura W4 en la decisión efectiva. UNKNOWN-PARCIAL. |
| B3 y cierre | ASTRA-04 §§1–2; MED_VENTANA; W4 §3 | Relevo intra-ventana condicionado; distinta de la acreditación tras interrupción y de la apertura de otra ventana. UNKNOWN integrado. |
| Origen de autoridad | MED_AUTORIZACION README y MED_VENTANA | Autorización original e independencia no acreditadas. La propiedad de ventana única no acredita legitimidad. |
| A-01, O0 y R1 | AUTHORITY-01 §§2,5–6; P08/O7 EVIDENCIA §§1,5–6 | La forma de comunicación aún debe conciliarse con A-01. La viabilidad en dispositivo y la observación independiente siguen UNKNOWN. |

## 3. Resultado de aplicar W4 a la candidata documental
Se distinguen tres proposiciones que no pueden sustituirse entre sí:
- La representación propuesta conserva los dos documentos de negocio: compatible en intención con el mapping existente.
- La operación modelada admite una secuencia de publicaciones de un documento por vez: resultado limitado al fixture y a las premisas de P08/O7.
- La autoridad sigue vigente en el punto efectivo de cada publicación: exige una instancia verificable de W4, que no se obtiene de las dos proposiciones anteriores.

Por ello se conserva el resultado favorable condicionado de P08/O7 sin promover B2, B3 ni D14. No se declara viable una implementación por el mero hecho de conservar el texto JSON, ni se extrapola la representación a otras ramas de error o a todos los consumidores. No corresponde otra demostración matemática de W4 ni buscar una nueva tecnología de almacenamiento mientras falte esta instancia. La prueba de preservación de formato tampoco acredita el mecanismo de admisión.

## 4. Siguiente frente independiente
**A-01-MED-DELTA**: reconciliar la decisión A-01 original de frontera/canal de comunicación con el alcance TH-01 B y la candidata conservadora. Determinar qué parte está ratificada, qué parte es referencia de diseño, y si el alcance vigente admite evaluación sin una nueva decisión. Reutilizar AUTHORITY-01 y los antecedentes MED; no seleccionar canal, instalar software ni probar dispositivos. Si falta una fuente primaria o si una alternativa requiere modificar una decisión expresa, documentar la pregunta exacta y conservar UNKNOWN. Esta misión no exige resolver W4 nuevamente. Una revisión documental del alcance A-01 no sustituye la evidencia de independencia real ni de autorización originaria.

## 5. Índice de fuentes
Se recuperaron a partir del HEAD base, salvo STATUS histórico. Las cifras y resultados experimentales son históricos, no nuevos.
| Ruta relativa a NEXO_NCS | Ref | Blob |
|---|---|---|
| STATUS.md (L1–28) | 53c1524b858e069c9af181d8e0b8715ddd94dd9b | 5ec8f7a656978b034561a4fc8faa570441073fff |
| DECISIONS/NCS_M0_O7_P07_PROTECTED_ASSET_PERIMETER_OWNER_RATIFICATION_2026-11-27.md | base | ddb026275b64027f9fc95aab3861ed0614143c34 |
| LAB/P08_O7_2026-12-30/README.md | base | 3f2140db2d0a020e9810d676c2adae9f258f077e |
| LAB/P08_O7_2026-12-30/EVIDENCIA.md | base | a2c3f193edba3198df49f6b2fdf71d5f6e272528 |
| LAB/AUTHORITY_01_2026-12-30/README.md | base anterior 4291a0db84ffbb594d807591aeabccf00274cf55 | ab38d657dc65588d5f800642acdc97859b075dfe |
| LAB/AUTHORITY_01_2026-12-30/RUTAS.md | base | 90acb27ce1c6cf6e600bb125a4c91f21d7653b19 |
| HANDOFF/M0_ASTRA_04_DICTAMEN_RELEVO_B2_B3_2026-12-30.md | base | 5e787ffe9f93b89f869446d74718cf6f8a944dd1 |
| HANDOFF/M0_ASTRA_W4_VIGENCIA_EN_CURSO_2026-12-30.md | base | 3082f7d7bfff7ca714a59e80788b8ccf86dcc652 |
| LAB/MED_AUTORIZACION_2026-12-30/README.md | base | c69f1c3ef28c722ff5b4ef46af0fe1ef68e89800 |
| LAB/MED_VENTANA_2026-12-30/README.md | base | 8d7b8f463b745b1ab87fa9b8a2a9b0ae8891f621 |
| HANDOFF/M0_W4_RC5_EVIDENCE_APPLICABILITY_2026-12-30.md | base | cc3c2c33681c559d3d38ba49b3bb5ebf87aa0b39 |

Cotejo focal de diseño y precedencias, no censo exhaustivo, ni revisión nueva de código o plataforma. No se ratifica una nueva arquitectura ni se declara PASS. No ejecutar producto, pruebas, CI, efectos protegidos ni generar gastos. No modificar contratos, gates, STATUS, workflows, main, RC4 o RC5.

M0 INCOMPLETE · P08 ratificada/implementación pendiente · O7/P09 OPEN/UNKNOWN · W4 integrado UNKNOWN · B2/B3 OPEN · MED-AUTH UNKNOWN · D14-OP UNKNOWN · R3/O0 BLOCKING/UNKNOWN · Authorization NOT_EVALUATED · Protected effects STOP.

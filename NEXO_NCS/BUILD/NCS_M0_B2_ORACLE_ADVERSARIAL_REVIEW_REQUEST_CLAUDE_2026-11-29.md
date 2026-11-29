# Claude — revisión adversarial focalizada del oráculo B2 (2026-11-29)

## Contexto mínimo y punto de partida

Repositorio: snowdenxrp/aldea-ia  
Rama de trabajo: ncs-m0-b2-claude-delta-reconciliation-2026-11-29

Lee estos artefactos exactos, no el expediente completo:
1. NEXO_NCS/BUILD/NCS_M0_B2_ORACLE_SPEC_AND_ACTOR_BOUNDARY_2026-11-29.md (HEAD de la rama; incluye correcciones normativas y mapeo P07).
2. NEXO_NCS/BUILD/NCS_M0_B2_B3_COMPOSITION_SUFFICIENCY_MATRIX_2026-11-29.md.
3. NEXO_NCS/BUILD/NCS_M0_B2_CLAUDE_DELTA_RECONCILIATION_2026-11-29.md.
4. NEXO_NCS/BUILD/NCS_M0_B2_B3_RATIFIED_DECISIONS_TO_EVIDENCE_CROSSWALK_2026-11-29.md (en rama ncs-m0-p09-pre-read-admission-implementation-2026-11-29).

Fuentes normativas primarias ya ratificadas:
- NEXO_NCS/BUILD/NCS_M0_D2_P07_V2_2_NORMATIVE_CORRECTION_2026-11-03.md
- NEXO_NCS/BUILD/NCS_M0_D2_P07_V2_2_SCENARIO_MATRIX_AND_TEST_ORACLES_2026-11-03.md
- NEXO_NCS/BUILD/NCS_M0_D2_P07_V2_2_TRACEABILITY_PLATFORM_AND_EVIDENCE_PROTOCOL_2026-11-03.md
- NEXO_NCS/BUILD/NCS_M0_D2_P07_V2_3_NORMATIVE_DELTA_2026-11-03.md
- NEXO_NCS/BUILD/NCS_M0_D2_P07_V2_3_SCENARIO_ORACLE_DELTA_2026-11-03.md
- NEXO_NCS/BUILD/NCS_M0_D2_P07_V2_3_TRACEABILITY_DELTA_2026-11-03.md
- NEXO_NCS/DECISIONS/NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md
- NEXO_NCS/DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md
- NEXO_NCS/BUILD/NCS_M0_O7_P07C_P05_TRACEABILITY_EVALUATION_2026-11-27.md

La ratificación propietaria del 2026-11-27 hace aplicable V2.2 como base y V2.3 como delta en los puntos que corrige. No reutilices los encabezados históricos de V2.3 que dicen NO RATIFICADO.

## Encargo

Haz una revisión adversarial del documento de oráculo B2. No repitas la auditoría estática de locks, el caller census ni el análisis C1–C9 de crash cuts.

Comprueba específicamente:

1. Si T0–T7 capturan todos los hechos necesarios para R-OBJ, R-NAME, APP-OWNER y FS-OWNER.
2. Si el predicado de centinela representa correctamente descriptor, identidad contextual, nombre, namespace, hash, nlink y eventos transitorios según rol.
3. Si la matriz de actores usa exactamente COVERED / RAW / PRIVILEGED / UNCLASSIFIABLE y NOT_PRESENT cuando no existe B; no infieras COVERED por UID, nombre, instalación o pertenencia al repo.
4. Si los campos harness_verdict, result_class, product_state, gate_basis y root_claim respetan V2.3.
5. Si el mapeo P07-04/05/06/07/08/11/12/15/16/18b/19/21 es correcto y si falta algún escenario necesario para el claim B2 delimitado.
6. Si A-temp, Library-temp, B-sentinel y cleanup owner están diferenciados correctamente.
7. Si la regla de agregación impide declarar PASS_GATE cuando falte cualquier escenario, actor o dependencia requerida.
8. Si las afirmaciones sobre RAW-1/RAW-2 están acotadas al snapshot exacto d8b5ca8720908d926acc18130614cce132a43b5d y no se proyectan al HEAD actual.
9. Si la especificación exige observabilidad que no existe o presume un seam/syscall/binding del target no demostrado.
10. Si hay contradicciones internas, lenguaje que convierta DETECTION_ONLY/RETENTION_VERIFIED/SERIALIZATION en PASS_GATE, o inferencias de imposibilidad que no estén demostradas.

## Formato de respuesta obligatorio

Por cada hallazgo:
- ID
- sección y frase exacta del oráculo
- requisito normativo y fuente/sección exacta
- clasificación: DEFECT / GAP / CORRECT / UNKNOWN
- por qué importa
- corrección mínima propuesta, sin reescribir el documento entero

Al final:
- lista de cambios mínimos requeridos;
- escenarios P07 que deben añadirse/quitarse, si procede;
- condiciones que solo pueden resolverse con fingerprint/ventana R1;
- dictamen: ORACLE SUFFICIENT FOR DESIGN REVIEW / ORACLE INCOMPLETE / UNKNOWN, con justificación.

## Restricciones

- Solo lectura.
- No modificar archivos ni proponer implementación concreta.
- No seleccionar flock, dirfd/openat2, SQLite ni otra primitiva.
- No ejecutar tests, CI, Termux, POCO, syscalls, stores, cleanup, readmission ni efectos protegidos.
- No declarar B2 cerrado.
- No abrir B3 todavía.
- No repetir trabajo ya preservado salvo discrepancia concreta con referencia exacta.
- Si no puedes acceder a un documento, identifícalo y no supongas su contenido.

La misión es cerrar NCS M0 con evidencia verificable. B2 permanece UNKNOWN/BLOCKING hasta que sus requisitos estén demostrados.

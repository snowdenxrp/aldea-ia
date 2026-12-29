# HANDOFF — ChatGPT / Codex — NCS M0 B2/B3, 2026-12-29

## 1. Punto exacto de continuidad

Repo `snowdenxrp/aldea-ia`, rama **ncs-m0-dot-b2-b3-research-2026-12-29**, creada sólo para documentación, padre/base `008cba3552835a7be19ef85562884de6c7152c4d`. RC4 `bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5` y Chronicle experimental `128828afad2d93bd973413d0a54975f46ebe19f3` permanecen referencias independientes; no merges. No usar esta rama para product changes. HEAD final se obtiene de GitHub y se verifica en entrega externa, no se presupone por este archivo. Los hashes de commits ya publicados antes de este HANDOFF son:

| Archivo | Commit | blob |
|---|---|---|
| README.md | ba3446c20450de5247a3fdca1faf8d0cf191fa0d | 28a2ace95279a45ae43a5b7a59387a09ad61b513 |
| B2_FINDINGS.md | c1424b1584b2a9e25e13648843bf6c39bde7b5a7 | 87882119b315c7d7911a9b3341966d9f3fd9ee62 |
| B3_FINDINGS.md | 63204841169f2ff4c9069d64d6c9fb8817b3799a | 077620f6554f6770b82969e250e0ce4fa21f5941 |
| PROPOSED_SOLUTIONS.md | 33c2f2fc9b17c18cc7ed0e631be67d41fc0b8731 | 6e29974808dde629e1cb04b42e609b52c9bc9457 |
| TEST_PLAN.md | 6c67dc98b5e20d9f0e3905407b52bef984405492 | 1ab325e74865b79375523afe07fc7b2dc8f82a4f |
| EVIDENCE.md | 64ee77f14be6236eb9a50904eac56b41d8d65f6c | 50fa82eb253f43dadb6aaa5f9adcc45b12402466 |
| STATUS.md | fd0d2f113b110d9fae7df07c9d9fd4d84130e3e2 | 8d60b1c7bf1832d8c543760c535b44360d61d106 |

El resultado de este handoff es continuidad documental, no evidencia de ejecución ni cierre. Releer el README, STATUS del directorio, B2_FINDINGS, B3_FINDINGS, PROPOSED_SOLUTIONS, TEST_PLAN y EVIDENCE en ese orden; luego consultar STATUS/MASTER/CORE/DECISIONS/BUILD/HANDOFF canónicos si cambia alguna premisa. El STATUS canónico no se alteró.

## 2. Qué queda establecido y qué NO estudiar otra vez

1. Fuente exacta Continuity store interno `440870f546b2ce8e4c497b348945ca3b71253872` coincide entre RC4, checkpoint, experimental Chronicle, auditoría y rama B2; bootstrap interno `e23a6d001d79faef4d32ceff90e520788ed9d8af`; contrato `84f357f8b91642b3ac09b8cc5c0137e0a915c2d7`. No repetir inventarios/lectura si los blobs siguen iguales.
2. B2 release retry R1 PASS reportado en `aa7c81a1e660bcb773e7331a04f8f3a39e8d2ef4`; suite focalizada allí OK reportado. R2 pre-delete FAIL reportado en `05b0d4ec7c0d0244fc4ebd125fa8f74622d65e3d`. EVIDENCE §2 verificó árboles exactos y corrige discrepancia antigua de dos blobs en BUILD §19.2. **No reejecutar las reproducciones ni suite para volver a demostrar esos resultados.** Conservar corrección no retry.
3. B2-N1 CONDITIONAL con ausencia de fence confirmada en fuente. Nuevo valor de este expediente: distingue tres órdenes temporales y la intercalación pura sin colisión de .tmp; no basta retorno failed de A. Oráculo: O observa r+1 B y posteriormente r+1 A, o ausencia de cambio con control positivo, y el objeto del sucesor. No afirmar alcanzabilidad R1 ni explotación.
4. B3-N1: la ceremonia actual no autentica historial de primera creación, pero NO establece AVAILABLE B3/ROOT_READY; retorna NOT_EVALUATED/STOPPED. Creación vacía condicionada, readmisión/efecto posterior no demostrado. Probar historia anterior perdida vs auténticamente nueva con testigo independiente; no invocar bootstrap real para comprobarlo.
5. B3-N2: rollback de vista completa es indistinguible sin referencia independiente no revertida; separación frente a T-TERMUX no prueba T-MED u OS/global. D-RB-04 A sigue no satisfecha, D-RB-01 moratoria; no volver a investigar ramas ancla históricas ni activarla sin decisión. No usar G-08, firma, TTL o contador local como frescura demostrada.
6. TH-01 B ratificada y P0/P1 ya investigados por el equipo principal: rama laboratorio `ncs-m0-th01-b-p0-lab-source-2026-12-28`, HEAD observado `2019cdd593585ce894e86e021d043f7b1352922d`, README blob `aa187aa625061de2fb2e1f7b3bad030dbe7e3418`. P0 fuente solamente; O0 independiente R3 UNKNOWN/BLOCKING, no build/test en el informe. Consultar los resultados posteriores del equipo principal, no repetir laboratorio ni investigación Javet. A-01 requiere reconciliación antes de elegir host/IPC/autoridad.

## 3. Próxima misión mínima (pendiente de autorización del propietario)

**ChatGPT:** leer TEST_PLAN §1 DOT-T01 y B2_FINDINGS §2, revisar si otro agente ya ejecutó una prueba equivalente y verificar HEAD/artefactos. En caso negativo, solicitar autorización concreta para preparar/elaborar probe test-only (y ejecución si el propietario la concede expresamente) en rama de laboratorio **distinta**. No pedir autorización genérica para «cerrar B2» ni cambiar Core. No tocar otras ramas, PR, workflows, RC4, main, gates, datos reales, R1/Termux ni protected effects. Verificar exactitud de la fuente de base; si no coincide, explicar delta antes de proseguir.

**Codex (sólo después de autorización específica):**
- trabajar sobre snapshot nuevo aislado a partir de checkpoint confirmado; guardar exact base SHA, blob fuente, fixture, identidad de actores/lector, manifest, versión Node/OS, precondiciones.
- diseñar prueba de dos actores contra módulo interno real y oráculo independiente conforme al plan (barreras/ack, no sleeps, no falsos PASS por retorno erróneo). El control de B debe demostrar publicación B antes de permitir continuar a A; no atribuir capacidad productiva a una inyección. A staging no iniciado, sin uso de datos reales.
- conservar registros de control y testigos, incluyendo bytes/revisión y lock sucesor; si falta evidencia, UNKNOWN/INVALID. Permitir que una revisión adversarial independiente objete el oráculo antes de interpretar resultado. No editar producción ni pruebas históricas.
- Si el ensayo nuevo está autorizado y realizado, preservar exit status, pipeline de eventos, SHA y blobs exactos en la rama de laboratorio; adjudicar resultado sólo para ese entorno. Si falla un supuesto del harness, no intentar ajustes sucesivos sin justificar/corregir el fixture. Si A publica después de B, FAIL del invariante de ese escenario, no declarar exploit de R1 ni cerrar B2. Si no se demuestra publicación/no publicación, UNKNOWN.
- En paralelo al trabajo autorizado por el equipo principal, reutilizar exclusivamente evidencia P0/O0/P1 existente para TH-01 B. No lanzar otra copia. Tras establecer requisitos de diseño y frontera viable, considerar DOT-T03…T12 por fases y autorización. No seleccionar DB, runtime, IPC, ancla o migración por inferencia.

## 4. Decisión de diseño todavía abierta

Recomiendo priorizar la frontera F (mediador independiente local offline) con fence **en sink** y memoria durable de indisponibilidad; C/E/D son componentes candidatos bajo pruebas y autoridad, no una selección de tecnología. Alternativa inferior para laboratorio: exclusión cooperativa sobre inode permanente y registro durable dentro de Termux, incapaz por sí sola de satisfacer TH-01 B. No debilitar garantías para convertirla en solución aparente. En readmisión, exige O6 ante incidente/incertidumbre y no autorices automáticamente el retorno a AVAILABLE si su semántica normal no está expresamente establecida. La decisión de materializar cualquier mecanismo está reservada al propietario.

## 5. Estado de parada

M0 INCOMPLETE; Authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. B2/O4 UNKNOWN/BLOCKING; B3/O1/O2/O5 GAP/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; P09/O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 RATIFIED/IMPLEMENTATION PENDING. Ningún cambio a gate o contrato. Todo DOT-T01…T12 NOT-RUN. Misión documental completada únicamente si los ocho ficheros pueden releerse de GitHub y el compare acumulado confirma sólo esos paths; si hay drift/denegación, informa al propietario y detente.

**SEGURO PRIMERO, PODEROSO DESPUÉS.**
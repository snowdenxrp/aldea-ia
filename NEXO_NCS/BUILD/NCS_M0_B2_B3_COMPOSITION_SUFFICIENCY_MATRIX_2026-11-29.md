# NCS M0 — Evaluación de suficiencia de la composición candidata B2/B3 (2026-11-29)

**Base documental:** crosswalk B2/B3 (blob 4eff5909770e88fd3457ad9b2003f32c1bbbd442), evaluación de candidatos (blob e5e828c92132eac56f21cd5d2d73277a36175a3b), crash cuts (blob 1c700c023061239819e52c8a6a48a5d11a37747c), cross-review B2 (blob 0456599ae97d07e824e07b5868835536c707f926) y reconciliación Claude delta (commit 172c968503ad076bc3cbc57f192a93e5fcbc9224).
**Tipo:** suficiencia/no-suficiencia de diseño, documental y no ejecutable.
**Rama:** ncs-m0-b2-claude-delta-reconciliation-2026-11-29.
**Restricción:** no implementación, no modificación de tests/workflows, no CI, no R1/Termux/POCO, no operación de stores, no cleanup/reclaim/readmission/commissioning.

## 1. Dictamen ejecutivo

**La composición candidata no es suficiente para declarar B2 ni B3 satisfechos.** Es una descomposición útil de responsabilidades, pero no una arquitectura demostrada. No se ha identificado una primitiva o secuencia verificable que cierre los seams pendientes bajo el modelo de actores ratificado y el target R1.

Esto no demuestra que sea imposible cerrar B2/B3 en R1. Demuestra que la evidencia disponible no permite afirmarlo. La salida correcta sigue siendo UNKNOWN/BLOCKING; no se reduce el contrato para obtener un PASS.

- B2/P07-C: **UNKNOWN / BLOCKING**.
- B3/P05-C: **GAP / UNKNOWN**; P05 sigue OPEN.
- O7/P09: **UNKNOWN / OPEN**.
- O8/E2-E3: **UNKNOWN / PARTIAL**.
- O9: **PARTIAL**.
- Mecanismo seleccionado: **NONE**.
- authorization: NOT_EVALUATED; protected effects y commissioning: **STOP**.
- NCS M0: **INCOMPLETE**.

## 2. Separación de responsabilidades — suficiencia

| Responsabilidad | Contribución posible | Lo que no demuestra | Dictamen actual |
|---|---|---|---|
| Admisión viva (lock interproceso) | Serializar participantes COVERED que adquieren el mismo objeto de coordinación | Persistencia tras crash, estabilidad del nombre, cobertura RAW, APP-OWNER | Insuficiente por sí sola |
| Registro persistente de estado | Hacer observable OWNED/no-disponible a una invocación independiente | Namespace externo estable, cleanup replacement-safe, durabilidad real del target | Candidato conceptual; sin prueba |
| Resolución anclada (dirfd/openat2 u otra) | Restringir resolución de componentes al abrir | Compare-and-unlink, atribución APP-OWNER, cuarentena durable | Insuficiente por sí sola |
| APP-OWNER | Atribuir objeto exacto a operación admitida, rol y lifecycle | FS-OWNER o identidad del objeto afectado por la syscall sin oráculo | Política ratificada; enforcement no demostrado |
| Seam/oráculo destructivo real | Mostrar objeto comprobado y objeto realmente afectado, incluyendo R-OBJ/R-NAME | No puede sustituirse por hook externo o inspección posterior | Ausente en evidencia target |
| Cobertura de actores | Delimitar qué rutas obedecen la admisión y cuáles son RAW/privileged/unclassifiable | No convierte automáticamente a RAW en participante cooperativo | UNKNOWN para claim completo |

No se permite sumar capacidades parciales como si su composición implicara automáticamente la propiedad final. Cada responsabilidad necesita su propia evidencia y su punto de linealización.

## 3. Matriz de suficiencia por propiedad

| Propiedad/gate | Evidencia existente | Contraejemplo residual | Evidencia que falta | ¿Resoluble sin R1? | Estado |
|---|---|---|---|---|---|
| B2 — APP-OWNER | Política ratificada: objeto + operación + rol + lifecycle; token/PID/path no bastan | Registro conserva token/PID pero el nombre pasa a designar otro objeto | Seam de producto que atribuya el objeto exacto a la operación admitida | Contrato/oráculo: parcialmente. Enforcement: no | UNKNOWN |
| B2 — R-OBJ | Fuente actual path-based; no hay vínculo atómico demostrado entre objeto validado y afectado | A valida I1; antes del unlink el nombre apunta a I2; syscall afecta I2 | Oráculo inmediatamente antes/después de la syscall efectiva que pruebe identidad del objeto afectado | No para syscall/FS real | UNKNOWN |
| B2 — R-NAME | P07 exige continuidad de nombre/namespace y considera afectación el desplazamiento temporal | Nombre protegido se sustituye y restaura; inspección final oculta el desplazamiento | Evidencia temporal en el seam real y clasificación de namespace/aliases/mounts | Criterios sí; target no | UNKNOWN |
| B2 — cleanup fail-closed | Política de retención indefinida y sin purga automática ratificada | Error ambiguo activa retry por path o cleanup sobre sustituto | Demostración de que ante incertidumbre no se ejecuta cleanup alternativo ni se afecta sustituto | Revisión de código puede aportar; prueba de seam requiere target | UNKNOWN |
| B2 — actores COVERED/RAW | Actas prohíben declarar COVERED sin evidencia P-03/P-04; RAW-1 no se presume cubierto | Writer RAW ignora lock y modifica el objeto por ruta directa | Inventario de actores/rutas con evidencia de admisión/exclusión y claim limitado | Delimitación documental sí; enforcement/capacidad real no | UNKNOWN |
| B2 — target runtime | CI Node 22; R1 documentado Node 26.4; syscall/libuv/FS del POCO no fingerprintados | Semántica de CI se extrapola indebidamente a Android/Termux | Fingerprint target y seam efectivo en la ventana R1 autorizada | No | UNKNOWN |
| B3 — exclusión interproceso | Candidatos de lock vivo conocidos; no hay objeto/namespace estable probado | A y B coordinan inodes distintos después de sustitución del lock path | Punto de linealización sobre objeto compartido y cobertura efectiva de participantes | Modelo sí; target no | UNKNOWN |
| B3 — BLOCKED durable | P05-C/O6-G5 ratificados; crash-cut model documentado | A muere; lock se libera; B encuentra ausencia y recrea AVAILABLE | Estado persistente no recreable como AVAILABLE y visible por proceso independiente | Especificación sí; enforcement/target no | UNKNOWN |
| B3 — anti-reinitialization | Contrato exige STOP ante ausencia, corrupción, ENOENT, sustitución o lectura fallida | Bootstrap crea registro nuevo AVAILABLE tras perderse el anterior | Prueba fail-closed del registro y su namespace, sin inicialización permisiva | Criterio sí; evidencia real no | UNKNOWN |
| B3 — durabilidad | Se conocen distinciones de archivo/directorio/sidecars, SIGKILL/restart/power-loss | Commit lógico sin persistencia física reclamada | Contrato de durabilidad exacto y pruebas separadas en filesystem target | No | UNKNOWN |
| B3 — O6/manual resolution | Autoridad del propietario por incidente ratificada | Mecanismo infiere resolución por PID muerto, timeout o lock libre | Expediente real y evidencia de que ninguna ruta técnica readmite autónomamente | Procedimiento documental sí; caso operativo no | POLICY RATIFIED / EVIDENCE PENDING |
| O9 — negocio/release/readmission | Separación de resultados ya establecida | Resultado de negocio confirmado pero release incierto; retry duplica operación o readmite | Evidencia de propagación y persistencia de los tres resultados por separado | Contrato sí; runtime no | PARTIAL |

## 4. Contraejemplos residuales decisivos

No se repite el desarrollo de C1–C9 del análisis de crash cuts. Se registra su efecto sobre suficiencia:

1. **B2 / sustitución del objeto:** un descriptor de directorio puede restringir resolución, pero una operación destructiva por nombre todavía puede afectar al objeto que ocupe ese nombre en el instante de la syscall. Sin seam/oráculo R-OBJ/R-NAME, no se demuestra replacement-safe cleanup.
2. **B2 / participante RAW:** un escritor que no usa la admisión puede modificar el objeto protegido. La exclusión entre participantes COVERED no justifica un claim universal ni convierte RAW en COVERED.
3. **B2 / APP-OWNER:** token, PID, hash, inode aislado o FS-OWNER no prueban por separado que el objeto afectado pertenezca a la operación admitida y a su lifecycle.
4. **B3 / muerte del dueño:** el lock vivo puede desaparecer al terminar el proceso. Sin estado persistente no disponible, una invocación nueva puede readmitir indebidamente.
5. **B3 / pérdida o sustitución del registro:** ausencia/ENOENT/corrupción no puede inicializarse como AVAILABLE. La composición no demuestra anti-reinitialization.
6. **B3 / persistencia:** una transacción lógica no demuestra por sí misma fsync de archivo/directorio, sidecars, VFS, recuperación ni power-loss en el filesystem del target.

Estos contraejemplos bastan para rechazar la afirmación de suficiencia actual. No demuestran imposibilidad de cualquier implementación futura.

## 5. Decisiones y límites que no deben alterarse

- P07 V2.2+V2.3 y las decisiones P07-A/O6/APP-OWNER/residuos están ratificadas en el alcance documental exacto.
- D4: residuos ambiguos retenidos indefinidamente durante M0; sin TTL, cuota, purge ni cleanup inferido.
- O6/G5: solo el propietario puede reclasificar por incidente, después del expediente y antes de cleanup/readmission.
- COVERED requiere evidencia efectiva de control de la ruta; RAW/UNCLASSIFIABLE no se incorporan por suposición.
- Ninguna conclusión de Node 22 CI prueba Node 26.4/libuv/syscall/filesystem del POCO.
- No seleccionar dirfd/openat2, flock/fcntl/OFD, SQLite, marker, tombstone, epoch, journal, daemon ni composición.
- No debilitar B2/B3 para adaptarlos a una primitiva disponible.

## 6. Trabajo documental que sí puede avanzar

Antes de cualquier ventana R1, pueden prepararse sin efecto protegido:

1. Un oráculo B2 con eventos observables, identidad esperada, identidad realmente afectada, continuidad temporal de nombre, nlink, centinelas y separación APP-OWNER/FS-OWNER.
2. Una matriz de actores con una fila por caller/writer: entrada pública, ruta de datos, admisión efectiva, capacidad de mutación, clasificación y evidencia de exclusión. Las filas sin evidencia quedan UNKNOWN.
3. Un contrato B3 de estado: transiciones permitidas, representación de no-disponible, condiciones de fallo, prohibición de bootstrap AVAILABLE y observación desde proceso independiente.
4. Un plan de evidencia R1 que identifique qué fingerprint y qué seam deben observarse, sin ejecutar todavía operaciones.

Estas especificaciones no cierran gates ni autorizan implementación. Su función es convertir los UNKNOWN en criterios comprobables y evitar pruebas que no respondan al contrato.

## 7. Secuencia de cierre

1. **B2 primero:** completar oráculo y clasificación de actores con fuentes existentes; no repetir inventario ni crash cuts. Después determinar qué evidencia R1 concreta falta y si el claim puede limitarse honestamente a actores COVERED.
2. **B3 después:** especificar estado persistente, linealización, anti-reinitialization y plan de crash evidence; no seleccionar almacenamiento ni ejecutar pruebas todavía.
3. **P09/O7 y P08:** mantenerlos como dependencias separadas; no afirmar que B2/B3 los cierran. Resolver solo contra decisiones y evidencia propias.
4. **Integración M0:** actualizar STATUS/expediente maestro solo cuando cada gate tenga evidencia admisible asociada al SHA exacto. Ningún documento de diseño, harness PASS o CI ajeno al SHA puede cerrar un gate.

## 8. Resultado

La composición candidata **NO ES SUFICIENTE CON LA EVIDENCIA ACTUAL**. No se selecciona ni se implementa. No se declara que el objetivo sea imposible.

B2 permanece UNKNOWN/BLOCKING; B3 permanece GAP/UNKNOWN. M0 sigue INCOMPLETE. El siguiente avance permitido es convertir las filas B2 en oráculos y criterios de actor verificables, empezando por B2, sin reabrir el inventario estático ni los crash cuts ya preservados.

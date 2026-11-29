# NCS M0 — Reconciliación adversarial Claude y addendum correctivo del oráculo B2

**Fecha:** 2026-11-29  
**Rama:** `ncs-m0-b2-claude-delta-reconciliation-2026-11-29`  
**Base:** oráculo B2 blob `77de4871c87dd3faca295a570b281994a3ea8517`; revisión Claude recibida por el propietario el 2026-11-29.  
**Tipo:** reconciliación documental contra P07 V2.2 + V2.3 ratificado y evidencia O7/P09 disponible.  
**Ejecución:** solo lectura y documentación. No runtime, tests, CI, R1, Termux/POCO, store, cleanup, readmission, commissioning ni efectos protegidos.

## 1. Dictamen

**ORACLE INCOMPLETE — NO ADMISIBLE PARA CIERRE B2.** La revisión Claude identifica defectos contractuales que deben corregirse antes de que el oráculo pueda guiar una futura prueba. Este addendum prevalece sobre las secciones incompatibles del oráculo original; no borra su historial.

B2/P07-C permanece **UNKNOWN / BLOCKING**. B3 permanece **GAP / UNKNOWN y diferido**. No se selecciona mecanismo. Ningún hallazgo demuestra imposibilidad ni autoriza ejecución.

## 2. Autoridad normativa verificada

La ratificación primaria recuperada por blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94` ratifica los tres documentos P07 V2.2 como base y los tres P07 V2.3 como delta, solo en los puntos que corrigen. La decisión declara expresamente que no selecciona mecanismo, no declara actores COVERED, no cierra P05/P07/P09/O7/E2/E3, no cambia `authorization: NOT_EVALUATED` y no levanta STOP.

La decisión complementaria recuperada por blob `6cc5b21448abc3d31e284aebda0d1b7be3e32514` ratifica P07-A, O6/G5, APP-OWNER estricto y retención indefinida de residuos ambiguos durante M0. Tampoco demuestra enforcement ni cierre.

Fuentes normativas leídas en esta reconciliación:
- P07 V2.2 normativa, blob `7ce10f7e02516da4438358c3d637a275001c6019`.
- P07 V2.2 matriz, blob `26404e70d39b3fd29ecfe56e0965917d973bac68`.
- P07 V2.3 delta normativa, blob `7a6fcd2e3d1c93fc725b43dd903f1d117efb9ee3`.
- P07 V2.3 delta de oráculos, blob `39c59981a6036bb4f902560ffc9d756499174abe`.
- P07 V2.3 trazabilidad, blob `36c947aace1b68b2159d857cde13491ca811d006`.
- Evaluación O7/P07-C/P05, blob `b9e31dbf128992818ca829214a1404d3879dec30`.
- Propuesta P03/P04 que contiene D1–D6, blob `bbea5dfba737c1bf584bc8d64b3437e491729687`.

El acta de ratificación no está como archivo en esta rama; se verificó el contenido primario por su blob SHA. No se usa el acta de perímetro O7 como fuente de ratificación de V2.3.

## 3. Correcciones normativas obligatorias del oráculo

### C-01 — Separar seguridad observada de cierre de gate (Claude O-01, crítico)

Se elimina como claim de B2 la frase que permite satisfacerlo porque cleanup «falla cerrado y retiene el residuo».

Definir dos claims no intercambiables:

- **C-SAFE:** caracterización de seguridad/contención. Resultado posible `DETECTION_ONLY` o `RETENTION_VERIFIED`, con `product_state=STOP` o `UNKNOWN` según la observación. Es útil, pero **nunca cierra B2/P07-C**.
- **C-GATE:** claim de P07-C. Solo puede ser `PASS_GATE` cuando el requisito completo queda demostrado dentro del alcance de actores/operaciones ratificado, con `gate_basis=SERIALIZATION` o `PREVENTION_VERIFIED`, oráculo completo, seam real, fingerprint, cobertura y dependencias cerradas.

`PREVENTION_VERIFIED` es la base de gate, no un valor de `result_class`. `SERIALIZATION` puede contribuir, pero no basta si el claim incluye actores no cubiertos. Un STOP seguro, detección o retención no equivalen a prevención.

### C-02 — Enumeración cerrada de actor B (O-02, O-05, O-11)

Cada subcaso con actor B debe fijar antes de ejecutarse exactamente una clase: `COVERED`, `RAW`, `PRIVILEGED` o `UNCLASSIFIABLE`. Si no existe B: `NOT_PRESENT`. No se aceptan etiquetas libres como “UNKNOWN actor”, “not demonstrated COVERED” o “outside claim” en el campo de clase. La incertidumbre se expresa en la evidencia/resultado y, cuando la clase no puede determinarse, se usa `UNCLASSIFIABLE` → `UNKNOWN-STOP`.

No inferir COVERED por compartir UID, instalación, nombre de proceso, package, repositorio o directorio. La clasificación depende de control efectivo por la frontera de admisión ratificada. No inferir exclusión por esos mismos atributos.

Matriz corregida provisional basada en evidencia existente:
- APIs públicas/callers Nexo sin admisión efectiva demostrada: `UNCLASSIFIABLE` para el subcaso, no COVERED por ser APIs internas.
- Chronicle directo/delegado sin prueba de admisión común en el seam concreto: `UNCLASSIFIABLE`.
- RAW-1 y RAW-2: `RAW` para sus rutas que ignoran el protocolo, sujeto a confirmar alcance/activación del path; no se declaran activos en producción.
- `scripts/nexo-repair-protocol.mjs`: `UNCLASSIFIABLE` hasta prueba de ruta/admisión.
- Workflow CI: actor externo a R1; para impacto sobre el objeto protegido su clase queda `UNCLASSIFIABLE` hasta demostrar ruta y autoridad. No etiquetar PRIVILEGED sin evidencia de privilegio filesystem real.
- Root/OS comprometido y procesos hostiles del mismo UID excluidos por R1: `PRIVILEGED` solo en subcasos que realmente representen ese actor excluido; citar R1/D6. No convertir la exclusión en prueba de cobertura del resto.
- `scripts/simulate.mjs` debe figurar separadamente como ruta RAW-2; no fusionar con RAW-1.

Esta matriz no reemplaza un caller census ni declara que todos esos subcasos sean ejecutables. Cada clase requiere fuente y alcance explícitos.

### C-03 — Separar RAW-1 y RAW-2 (O-03, O-04)

El oráculo debe describirlos como rutas diferentes y ligadas al snapshot `d8b5ca8720908d926acc18130614cce132a43b5d`:

- **RAW-1 — `scripts/assistants.mjs`:** `NEXO_LUMINA_MEMORY_PATH` puede dirigir `fs.writeFile()` directamente al archivo world-state/memory; no confundir con `NEXO_STATE_PATH` ni con `persistState()`.
- **RAW-2 — `scripts/simulate.mjs` / `persistState()`:** `NEXO_STATE_PATH`/path suministrado alcanza persistencia con lock independiente y publicación por `rename`; documentar por separado que `persistState` acepta path absoluto o file URL según el inventario O7.

Niveles de evidencia obligatorios:
1. Capacidad estática confirmada en snapshot d8b5ca87.
2. Reproducción dinámica en copia/scratchpad reportada por Claude en O7, no ejecutada en el producto target por esta revisión.
3. Activación no observada en la captura R1 citada.
4. Estado/activación en producción y HEAD actual: UNKNOWN, salvo evidencia nueva.

Variables de entorno UNSET en una captura puntual no prueban ausencia global, exclusión, ni inactividad de todas las rutas.

### C-04 — Ampliar T0–T7 para identidad contextual y FS-OWNER (O-06)

En T0–T2 y T5, según claim/operación, registrar:
- fd y dirfd relevantes y su relación con la operación;
- `fstat(fd)` para identidad del objeto abierto;
- componentes de ruta, resolución de cada ancestro relevante y nombre final;
- mount ID/contexto de montaje y namespace disponible;
- identidad del directorio padre/dirfd;
- FS-OWNER por objeto y por proceso efectivo (UID/GID/mode/ACL/permissions), separado de APP-OWNER;
- fuente, alcance y limitación de cada observación.

No exigir campos imposibles en todos los entornos: si un campo requerido por R-OBJ/R-NAME no puede observarse, resultado UNKNOWN, no inferir equivalencia.

### C-05 — T3 debe probar identidad por descriptor (O-09)

En el seam inmediatamente anterior a la operación destructiva:
- R-OBJ debe observarse mediante fd/fstat del objeto realmente retenido/atribuido y debe poder enlazarse con el objeto afectado por la syscall/API.
- `stat(path)` solo informa la resolución actual del nombre; no prueba identidad del objeto que será afectado ni sustituye `fstat(fd)`.
- Si la operación es name-bound y no existe observación fiable del objeto realmente afectado, R-OBJ queda UNKNOWN. Una observación name-based en T3 no satisface R-OBJ.

### C-06 — Predicado completo de centinela y namespace (O-07, O-14)

Conservar el predicado por rol de V2.2 §3.2 e incluir expresamente las cinco clases de cambio:
1. desaparición del nombre;
2. desplazamiento del nombre a otro objeto;
3. destrucción del objeto;
4. recreación del nombre con objeto distinto, aunque el contenido sea idéntico;
5. alteración de contenido o metadata protegida.

Reglas negativas obligatorias:
- hash igual no demuestra identidad;
- inode igual observado una sola vez no demuestra permanencia del nombre;
- `(st_dev, st_ino)` puede reutilizarse;
- fd retenido no demuestra que el nombre siga vinculado al objeto esperado.

Declarar el rol de cada centinela, sus cambios permitidos, fd, nombre, namespace, hash si aplica y nlink esperado por rol. Si el claim exige excluir desplazamiento transitorio y el target no permite observarlo, UNKNOWN, nunca PASS. El timeline T0–T7 es condicional a demostrar un seam real y una instrumentación válida; sin seam observable, no se ejecuta un timeline ficticio y el resultado es UNKNOWN/INVALID conforme a V2.3 §5.4.

### C-07 — Tabla de resultado debe copiar la taxonomía V2.3 §5.4 (O-08)

La sección de clasificación debe usar la combinación normativa exacta, sin expresiones genéricas “B2 failure”, “UNKNOWN/BLOCKED” o “invalid/incomplete evidence” que pierdan la distinción:

| Condición | harness_verdict | result_class | product_state |
|---|---|---|---|
| Contraejemplo que demuestra afectación prohibida | FAIL | NONE | STOP |
| Seam destructivo no observable/no demostrado | UNKNOWN | NONE | UNKNOWN |
| Harness no demuestra intercalación/secuencia requerida | INVALID | NONE | UNKNOWN |
| Detección/STOP sin prevención | PASS (solo caracterización) | DETECTION_ONLY | STOP o UNKNOWN según evidencia |
| Retención segura demostrada | PASS (solo caracterización) | RETENTION_VERIFIED | STOP o UNKNOWN según evidencia |
| Gate completo demostrado | PASS | PASS_GATE | ESTABLISHED, solo si todas las condiciones normativas se satisfacen |

Para `PASS_GATE`, `gate_basis` solo puede ser `SERIALIZATION` o `PREVENTION_VERIFIED` según el contrato. Registrar `NONE` para resultados no positivos/no gate; no omitir el campo por conveniencia. Mantener las enumeraciones exactas y separadas de harness_verdict, result_class y product_state.

### C-08 — Clasificación completa P07-01…P07-22 (O-10)

La tabla B2 actual no puede limitarse a una selección silenciosa. Cada escenario debe recibir `APPLICABLE`, `NOT_APPLICABLE` o `BLOCKED`, con razón, según la matriz V2.2 y el delta V2.3. El informe Claude propone añadir como aplicables al análisis B2: P07-01, 02, 03, 09, 17, 18a y 22, además de los ya trazados. Deben evaluarse explícitamente:
- P07-01 alias de raíz → R-NAME;
- P07-02 symlink final/intermedio;
- P07-03 tipo inesperado → STOP sin cleanup;
- P07-09 crash/estado parcial y límites de durabilidad;
- P07-17 semántica de locks sobre objetos de coordinación;
- P07-18a reemplazo del store por rename (confirmar contra el inventario/escenario exacto antes de fijar el subcaso);
- P07-22 actores bajo R1.

P07-10, 13, 14 y 20 no pueden quedar omitidos: marcar NOT_APPLICABLE con razón normativa específica o APPLICABLE/BLOCKED si el alcance los incluye. No inventar razones de inaplicabilidad. No eliminar escenarios. La matriz de este addendum es un requisito de completar la clasificación, no una afirmación de que todos hayan sido ejecutados.

### C-09 — Agregación B2 y estados APP-OWNER (O-12)

Además de los requisitos ya enumerados, la agregación debe declarar explícitamente que ninguna de estas condiciones es suficiente por sí sola para PASS_GATE:
- detectar una divergencia;
- detenerse;
- retener el residuo;
- conservar un fd mientras el nombre queda desplazado;
- conservar n2 después de eliminar n1 sin autoridad;
- observar una syscall sin demostrar el claim;
- usar harness que no alcanza la ruta real;
- probar solo actores COVERED cuando el claim incluye RAW;
- dejar un escenario requerido sin ejecutar.

El escenario no ejecutado nunca es PASS. APP-OWNER debe modelar, como mínimo, estados válido, ausente, parcial, ilegible, corrupto, ajeno, duplicado y contradictorio, y la capa aislada de evidencia exigida por V2.3 §7. FS-OWNER permanece independiente. No se permite cleanup por inferencia cuando APP-OWNER no atribuye el objeto exacto a operación/rol/lifecycle.

### C-10 — Condicionalidad y trazabilidad de fuentes (O-13, O-15)

La tabla T0–T7 no es un timeline mínimo universal: solo se aplica después de demostrar un seam destructivo real y observable dentro de la ruta del producto. Sin seam: UNKNOWN/INVALID según V2.3 §5.4.

Citar en el oráculo:
- acta primaria de ratificación P07 V2.2+V2.3, blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`;
- acta complementaria P07-A/O6/APP-OWNER/residuos, blob `6cc5b21448abc3d31e284aebda0d1b7be3e32514`;
- fuente D1–D6: propuesta P03/P04 blob `bbea5dfba737c1bf584bc8d64b3437e491729687`, identificando qué decisión está ratificada y cuál es solo contexto/alcance. No citar “D6” sin fuente.

## 4. Límites de evidencia que permanecen abiertos

Claude reporta, pero esta revisión documental no reproduce, los siguientes elementos:
- ejecución dinámica RAW-1/RAW-2 en scratchpad;
- detalles de la fuente D6 más allá de la propuesta P03/P04 leída;
- clasificación de `nexo-repair-protocol.mjs` a partir del inventario O7;
- atribución de `simulate.mjs` y del workflow CI en el grafo real de producción.

Los siguientes puntos exigen fingerprint/ventana R1 o inspección de seam target, no se resuelven por texto:
- Node/libuv exactos cargados, incluidos `process.versions.uv` y build/hash;
- syscall/API destructiva real y seam interno real;
- mount/namespace y alcance de sustitución de ancestros en Android/Termux;
- semántica del filesystem target (inode reuse, hardlinks, NOREPLACE, mismo filesystem para rename);
- activación real y grafo de callers RAW-1/RAW-2;
- observabilidad de desplazamientos transitorios.

No ejecutar ni pedir estas comprobaciones en este addendum. Requieren una autorización/ventana separada y conservan UNKNOWN mientras falten.

## 5. Qué se considera corregido y qué no

Corregido documentalmente por este addendum: separación C-SAFE/C-GATE; taxonomía de actor; separación RAW-1/RAW-2; extensión contextual T0–T7; identidad fd-based en T3; predicado de centinela; tabla V2.3 §5.4; obligación de clasificar P07-01…22; agregación y trazabilidad.

Pendiente antes de declarar el oráculo documentalmente completo:
1. integrar literalmente este addendum en el cuerpo del oráculo o mantenerlo enlazado como overlay normativo;
2. completar la matriz de 22 escenarios con estado y razón por fila;
3. verificar en fuentes exactas las filas de CI, `nexo-repair-protocol.mjs`, `simulate.mjs` y P07-18a;
4. revisar APP-OWNER/O6 §7 y D6 en su fuente normativa completa;
5. someter la versión integrada a una revisión focalizada final, sin repetir auditorías estáticas previas.

**No se considera cerrado el oráculo solo por crear este addendum.**

## 6. Estado M0

- P07 V2.2 + V2.3: RATIFICADO documentalmente en el alcance indicado.
- P07-C/B2: UNKNOWN / BLOCKING.
- B3/P05: GAP / UNKNOWN / OPEN; diferido.
- P05: OPEN; política de UNKNOWN/BLOCKED ratificada, enforcement/cierre pendiente.
- P09: OPEN / UNKNOWN en dimensiones externas/dinámicas.
- O7: UNKNOWN / OPEN.
- O8: UNKNOWN.
- O9: PARTIAL.
- E2/E3: PARTIAL.
- Mecanismo: NONE.
- `authorization: NOT_EVALUATED`.
- Protected effects / commissioning: STOP.
- **NCS M0: INCOMPLETE.**

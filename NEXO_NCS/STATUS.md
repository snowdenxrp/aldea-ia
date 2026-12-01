## DELTA — ADJUDICACIÓN ADVERSARIAL P01-G (2026-11-30)

La revisión de Claude sobre código/tests SHA `412a062b74f03b2662b34d5011887fcccaf8ba2c` fue contrastada contra GitHub. El archivo exacto `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs` tiene blob `ccb3cdc4db5b3af51d43edf25b8dd36c2101b340`, coincidente con el esperado.

**Dictamen:** INSUFFICIENT; R-TEST-10 OPEN; R-TEST-11 OPEN; P01-G closure NOT ESTABLISHED. F1–F3 confirmados: (F1) loaders calculados quote-prefixed con concatenación evaden la detección; (F2) escapes JavaScript no se decodifican y las aristas relativas no resueltas se descartan silenciosamente; (F3) imports estáticos válidos con comentarios o tras otra sentencia en la misma línea no se extraen. F4–F7 permanecen como límites/riesgos UNKNOWN o acotados; no se demostró un bypass productivo activo ni una regresión contra el parent.

El HEAD documental P01-G `fd179a68f9507f0150f84ce394ae75bf091eb078` fue inspeccionado y conserva el mismo blob del guard: no contiene correcciones F1–F3. Su STATUS anterior que declaraba RESOLVED queda supersedido por esta adjudicación. La CI 9/9 conserva valor solo como evidencia de ejecución para SHA `412a062b...`, no como cierre semántico.

Adjudicación: [NCS_M0_P01G_INDEPENDENT_REVIEW_ADJUDICATION_2026-11-30.md](BUILD/NCS_M0_P01G_INDEPENDENT_REVIEW_ADJUDICATION_2026-11-30.md), commit `ffb7d6ed0e9ea627b47a94ca876933a258ddb7c1`. Handoff actualizado: [NCS_NEXT_CHAT_2026-11-30_M0_CONTINUITY.md](HANDOFF/NCS_NEXT_CHAT_2026-11-30_M0_CONTINUITY.md), commit `d1c8860c841a103f12deb665cbc68a3f8d8afe19`.

No hubo cambios de código/tests/workflows ni transferencia/merge de ramas. Cualquier corrección F1–F3 requiere autorización M0 específica, pruebas de regresión, CI del nuevo SHA y nueva revisión adversarial. `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE.

---

## PUNTO DE RECUPERACIÓN VIGENTE — HANDOFF 2026-11-30

Handoff operativo actual: [NCS_NEXT_CHAT_2026-11-30_M0_CONTINUITY.md](HANDOFF/NCS_NEXT_CHAT_2026-11-30_M0_CONTINUITY.md), actualización commit `d1c8860c841a103f12deb665cbc68a3f8d8afe19`.

El handoff separa las ramas B2/B3 y P01-G, conserva los SHAs exactos y CI, incorpora la adjudicación adversarial P01-G y lista los gates abiertos. La revisión de Claude ya fue recibida y contrastada; R-TEST-10/11 permanecen OPEN. No sustituye decisiones ratificadas ni autoriza cambios fuera de M0.

El índice `NEXO_NCS/README.md` fue actualizado para apuntar a este handoff, commit `96de90e6769ab5a74458eedae5cfc5673dced6f6`. Verificar siempre el HEAD remoto antes de reanudar; los SHAs del handoff son checkpoints y no se deben tratar como HEAD futuro.

---

## DELTA — RECONCILIACIÓN CROSS-BRANCH P01-G COMPLETADA (2026-11-30)

Se completó el siguiente paso independiente que este STATUS había dejado pendiente para P01-G SHA `68bb9469cac6f186c637f84a0d4a5417655d1446`. La revisión encontró R-TEST-10/R-TEST-11; ambos se corrigieron en la rama aislada `ncs-m0-p01g-no-bypass-implementation-2026-11-28` y pasaron CI exact-SHA 9/9 en código/tests SHA `412a062b74f03b2662b34d5011887fcccaf8ba2c` (guard blob `ccb3cdc4db5b3af51d43edf25b8dd36c2101b340`).

Informe cross-branch: [NCS_M0_P01G_CROSS_BRANCH_REVIEW_RECONCILIATION_2026-11-30.md](BUILD/NCS_M0_P01G_CROSS_BRANCH_REVIEW_RECONCILIATION_2026-11-30.md), commit `ba31900d5dd4047a292c75e8a14d98d42f0349e1`.

P01-G queda CI-VERIFIED dentro del universo declarado y formas reconocidas. La revisión adversarial externa de Claude para R-TEST-10/11 está solicitada y PENDIENTE. No se fusionaron ramas ni se transfirió CI al HEAD documental posterior. Esta actividad no cierra P09, P05/B3, P07-C/B2, E2/E3 ni M0. `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

---

## DELTA — P08 MAPPING RATIFICADO VS. CURRENT HEAD (2026-11-30)

Se reconcilió la decisión propietaria P08 del 2026-11-09 contra los entrypoints, APIs y tests actuales, sin repetir el inventario P09. La decisión es RATIFICADA: una root única deriva `.nexo-continuity.json` y `.nexo-chronicle.json`; no se aceptan paths independientes/fallback ambiental; Chronicle init es separado y append nunca inicializa Chronicle.

La implementación sigue abierta:
- `scripts/nexo.mjs` y las APIs de query continúan aceptando `--continuity`/path independiente.
- `scripts/nexo-chronicle-session.mjs` acepta `--continuity`, `--chronicle` y `--initialize-chronicle`.
- `runNexoChronicleAppend()` recibe ambos paths y, cuando Chronicle falta y el flag está activo, ejecuta `chronicleStore.initialize()` dentro del flujo append. La inicialización de Continuity sí está separada, pero no la de Chronicle.
- Los tests actuales incluyen el caso CLI positivo que crea Chronicle dentro de append; deberán migrarse a rechazo/no-creación y a un initializer separado, preservando los oráculos restantes.
- El pre-read antes de Continuity owner permanece como dependencia P09 ya documentada; no se repitió el caller census.

Informe: [NCS_M0_P08_RATIFIED_MAPPING_CURRENT_HEAD_GAP_2026-11-30.md](BUILD/NCS_M0_P08_RATIFIED_MAPPING_CURRENT_HEAD_GAP_2026-11-30.md), commit `5895968999baddb49cced01ade13603ba3449ff8`.

No se modificó runtime/tests/workflows ni se ejecutó tests/CI/Termux/POCO. P08 mapping RATIFIED; resolver NOT IMPLEMENTED; Chronicle init/append separation NOT ENFORCED. P05/B3 OPEN/GAP/UNKNOWN; P07-C/B2 UNKNOWN/BLOCKING; P09 OPEN/NOT ENFORCED; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

---

## DELTA — O4 CURRENT-HEAD: IDENTIDAD DEL OBJETO REMOVIDO (2026-11-30)

Reconciliación delta-only del código/tests en HEAD `a5ca635dfa41efc0b623177707a74a3aaf1d56c5`. Los blobs Continuity/Chronicle y tests coinciden con los ya registrados; no se repitió el inventario R1–R5 ni el crash-cut analysis.

Resultado: **O4 CONTRADICTED-CODE / GAP** en los seams inspeccionados. Continuity y Chronicle leen owner/token por pathname y después ejecutan `fsModule.rm(lockPath)`; Continuity también limpia temporales enumerados por prefijo con `rm(path)`, elimina temporales de error por pathname y usa `unlink(tempPath)` tras cerrar el fd. No se demuestra que el objeto validado sea el objeto realmente eliminado (R-OBJ), ni continuidad del nombre hasta la operación efectiva (R-NAME), ni APP-OWNER/FS-OWNER del objeto afectado.

La revisión adversarial del seam `fsModule.rename` ya lo declaró VALID WITH CONDITIONS solo para publicación P07-18a/18b; explícitamente no intercepta los removedores R1–R5 y no sirve para O4/P07-19. Los tests actuales prueban errores/handoff e interleavings API-level, pero no reemplazo adversarial del directorio entre validación y la eliminación real.

Informe: [NCS_M0_P05_O4_CURRENT_HEAD_OBJECT_IDENTITY_DELTA_2026-11-30.md](BUILD/NCS_M0_P05_O4_CURRENT_HEAD_OBJECT_IDENTITY_DELTA_2026-11-30.md), commit `f4d8492757130322ce17a6b76e8540e21bea442d`.

Sin cambios de código/tests/workflows ni ejecución. O4 CONTRADICTED-CODE/GAP; B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mecanismo NONE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

---

## DELTA — SUFICIENCIA ACTUAL DE LA RUTA SERIALIZATION D1–D6 (2026-11-30)

Se completó el cruce delta-only de la alternativa `gate_basis=SERIALIZATION` contra los callers ya inventariados en P09; no se repitió el censo. La normativa P07 V2.3 permite esa base para participantes COVERED, pero el checkpoint P09 existente demuestra que las rutas públicas actuales no tienen admisión común antes de la primera lectura persistente: queries/preview llaman `loadCurrent()` desde APIs path-based; Chronicle append realiza preflight/read dentro de su API pública; el CLI no cubre importadores directos; el child Chronicle es entrypoint independiente; `application/index.mjs` reexporta esas APIs. P01-G bootstrap no equivale a D1–D6 pre-read admission.

**Resultado:** ningún route class de uso protegido actual está demostrado como COVERED bajo D1–D6 antes de su primera lectura persistente. Por ello la ruta SERIALIZATION es válida en abstracto, pero hoy no puede sustentar P07 `PASS_GATE`. No reclasificar automáticamente rutas como RAW; donde falta evidencia de ruta, mantener UNKNOWN/UNCLASSIFIABLE y STOP.

El checkpoint P09 ya establece las dependencias: P05/B3 durable-interprocess y P07-C/B2 replacement-safe permanecen sin resolver; P08 mapping está ratificado, pero el resolver común y la gramática/compatibilidad CLI siguen pendientes. Secuencia: resolver esas dependencias, luego implementar D1–D6 como unidad atómica en las APIs públicas y verificar los callers conocidos; externos/dinámicos permanecen UNKNOWN hasta acotarlos.

Informe: [NCS_M0_B2_SERIALIZATION_BASIS_AND_OBSERVABILITY_DEPENDENCY_DELTA_2026-11-30.md](BUILD/NCS_M0_B2_SERIALIZATION_BASIS_AND_OBSERVABILITY_DEPENDENCY_DELTA_2026-11-30.md), actualización commit `de89d89c05a862686af71d473e6e1f1933f45922`, blob `d3c3145ff49a0aba6a6cb5c0c9855953f4f02c68`.

No se repiten R1, dpkg/APT, caller census ni crash-cut. Sin implementación, tests/CI/runtime/device/Termux/POCO/tracing/stores/cleanup/readmission/commissioning/efectos protegidos. Gates sin promoción: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; P08 mapping RATIFIED con resolver/CLI pendiente; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

---

## DELTA — P07 SERIALIZATION BASIS VS. OBSERVABILIDAD DE SYSCALLS (2026-11-30)

La revisión cruzada de la normativa P07 V2.3 y su matriz de escenarios precisa la siguiente distinción: un observador de syscall no está definido como la única base posible para todo cierre P07-C. P07-05/06/16 permiten evaluar `SERIALIZATION` para participantes `COVERED`; `PASS_GATE` solo procede si el gate está completo, la cobertura P09 y el modelo están demostrados y todos los criterios —incluidos R-OBJ/R-NAME y APP-OWNER/FS-OWNER— se satisfacen. Un caso `RAW` solo produce caracterización; detección/STOP o retención aislada no cierran el gate.

El wrapper inyectado `fsModule.rm` continúa limitado a caracterización API y no observa las operaciones internas de la eliminación recursiva Node. Un wrapper de operaciones individuales `unlink/rmdir` tampoco elimina por sí solo TOCTOU ni prueba continuidad del nombre.

La ruta de serialización es condicional y hoy no puede cerrar P07-C: P09 pre-read permanece OPEN/NOT ENFORCED, los consumidores externos/dinámicos siguen UNKNOWN y el checkpoint de dependencias mantiene P05 durable/interproceso y P07-C como bloqueos previos. No se selecciona mecanismo ni se autoriza implementación. Se descarta repetir el preflight R1, `dpkg -V`, recibo dpkg o política APT ya capturados.

Registro: [NCS_M0_B2_SERIALIZATION_BASIS_AND_OBSERVABILITY_DEPENDENCY_DELTA_2026-11-30.md](BUILD/NCS_M0_B2_SERIALIZATION_BASIS_AND_OBSERVABILITY_DEPENDENCY_DELTA_2026-11-30.md), commit `7667b46d0a419fcf6d4f173890bf0e4f40f15f6c`, blob `ed22b6782875976d90bc5e4531845ad777cfb750`.

Sin cambios de código/tests/workflows, sin tests/CI/runtime/Termux/POCO/tracing/stores/cleanup/readmission/commissioning/efectos protegidos. Gates sin promoción: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; P08 mapping RATIFIED, resolver/CLI compatibility pendiente; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

---

## DELTA — RECONCILIACIÓN DE PROVENANCE NODE TERMUX CON RECIBO DPKG/APT (2026-11-30)

Se corrigió una afirmación obsoleta en `BUILD/NCS_M0_B2_CLAUDE_FRAGMENT_REVIEW_AND_NEXT_INSTRUCTIONS_2026-11-29.md`: ya no es correcto decir que falta el recibo local de dpkg. La evidencia posterior del propietario sí confirma `nodejs 26.4.0-1 aarch64`, `dpkg -V nodejs` sin discrepancias reportadas y la política APT actual (`26.13.1` candidato desde el mirror Termux configurado). Estos datos ya estaban registrados en la sección DPKG/APT de este STATUS; no se repitieron consultas.

La distinción pendiente es precisa: el recibo identifica el paquete instalado y la política APT identifica el origen del candidato actual, pero no el repositorio histórico del que se obtuvo `26.4.0-1`, ni el .deb exacto, su checksum/build commit o la identidad del ejecutable/JavaScript interno embebido. La receta Termux Node 26.4.0 del commit `200adbe31e986ec1fac2448512a07c308b42f0f3` coincide en versión/arquitectura, pero no liga por sí sola el binario instalado a esa compilación.

Informe reconciliado: [NCS_M0_B2_CLAUDE_FRAGMENT_REVIEW_AND_NEXT_INSTRUCTIONS_2026-11-29.md](BUILD/NCS_M0_B2_CLAUDE_FRAGMENT_REVIEW_AND_NEXT_INSTRUCTIONS_2026-11-29.md), §10.3–10.4; commit `911b74f2f5b09c90c8984cfbbdc65bc0407c3ae7`, blob `2c12309027de050ca813efef0836284e706acba0`.

No se repiten `dpkg-query`, `dpkg -V` ni `apt-cache policy`. No se descarga, instala, actualiza ni hashea nada; no se ejecuta Node ni tracing. Solo tendría valor adicional localizar un .deb exacto ya disponible y su checksum/build provenance confiable; de lo contrario, mantener UNKNOWN.

Gates sin cambio: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mecanismo NONE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

---

## DELTA — VERIFICACIÓN LOCAL DPKG DEL PAQUETE NODEJS (2026-11-30)

El propietario ejecutó `dpkg -V nodejs` en Termux; la orden terminó sin salida. Esto indica que dpkg no detectó discrepancias en los archivos para los que dispone de metadatos locales de verificación. Es consistente con el recibo previamente registrado: paquete `nodejs 26.4.0-1 aarch64`, propietario del ejecutable `/data/data/com.termux/files/usr/bin/node`.

**Límite:** no autentica el origen del paquete, no demuestra identidad byte-a-byte frente a un .deb oficial concreto ni el contenido embebido exacto de `internal/fs/rimraf.js`. Tampoco aporta evidencia R-OBJ/R-NAME ni observabilidad de operaciones destructivas.

La comprobación fue de solo lectura. No se ejecutó Node, no se descargó/instaló/actualizó/modificó ningún paquete, no hubo hashes, tracing, experimentos de filesystem, tests, CI ni efectos protegidos.

Registro: [NCS_M0_B2_TERMUX_DPKG_VERIFY_NODEJS_2026-11-30.md](BUILD/NCS_M0_B2_TERMUX_DPKG_VERIFY_NODEJS_2026-11-30.md), commit `49044970b64e4a369d5935eee592cff82f1b0f2e`.

Gates sin cambio: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mecanismo NONE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

---

## DELTA — REVISIÓN DE EMPAQUETADO DEL JS INTERNO NODE TERMUX (2026-11-30)

Se inspeccionó la receta exacta `termux/termux-packages/packages/nodejs/build.sh` en commit `200adbe31e986ec1fac2448512a07c308b42f0f3`: Node `26.4.0`, fuente upstream v26.4.0 con SHA-256 declarado `9eceb3621024069d91035b5471d2ebe86aa04d22dbeba72a782eaf36ff9183ac`, target Android, mapeo aarch64→arm64 e instalación mediante `python tools/install.py install`.

La documentación oficial de Node v26.4.0 declara que varios módulos built-in se compilan dentro del binario y que los módulos built-in residen en el árbol fuente `lib/`. Por ello, que el listado filtrado dpkg no muestre `rimraf.js` separado es compatible con un build normal; no demuestra ausencia del módulo. No se inspeccionó el binario instalado ni se probó la identidad exacta del .deb frente a la receta.

Registro: [NCS_M0_B2_TERMUX_NODE_INTERNAL_JS_PACKAGING_REVIEW_2026-11-30.md](BUILD/NCS_M0_B2_TERMUX_NODE_INTERNAL_JS_PACKAGING_REVIEW_2026-11-30.md), commit `117c83c728b523177d12ca26ea53d836edaddba5`.

Conclusión: procedencia por paquete/versión/arquitectura y receta coincidente, corroborada; identidad byte-a-byte del .deb/binario y contenido embebido exacto de `rimraf.js`, aún no demostrados. No se ejecutó Node, no se descargó el .deb, no hubo hashes de dispositivo, modificaciones, tracing, tests, CI ni R1 experimental. Gates sin cambio: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mecanismo NONE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

---

## DELTA — LISTADO FILTRADO DE ARCHIVOS DEL PAQUETE NODE TERMUX (2026-11-30)

El propietario ejecutó `dpkg-query -L nodejs` con filtro para el ejecutable, libnode y `rimraf.js`. La salida incluyó:
- `/data/data/com.termux/files/usr/bin/node`
- `/data/data/com.termux/files/usr/include/node`
- `/data/data/com.termux/files/usr/share/doc/node`

No apareció una ruta `rimraf.js` ni un archivo `libnode*` que coincida con el filtro. Esto es únicamente una observación del listado filtrado: **no demuestra que rimraf.js esté ausente del dispositivo**, ni establece cómo se empaquetan/embeben los scripts internos de Node. No ejecutar Node ni modificar el dispositivo.

Registro: [NCS_M0_B2_TERMUX_NODE_PACKAGE_FILE_LIST_2026-11-30.md](BUILD/NCS_M0_B2_TERMUX_NODE_PACKAGE_FILE_LIST_2026-11-30.md), commit `8c0fb6ac694475c3fe18a4ceb9305935c347453a`.

Siguiente paso documental: contrastar el manifiesto exacto del paquete Termux `nodejs 26.4.0-1 aarch64` y la receta/build para establecer si los scripts internos se embeben en el ejecutable. No cambia ningún gate: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mecanismo NONE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

---

## DELTA — RECIBO LOCAL DPKG DEL PAQUETE NODE TERMUX (2026-11-30)

El propietario autorizó una consulta estrictamente de solo lectura. En Termux:
- `dpkg-query -S "$(command -v node)"` → `nodejs: /data/data/com.termux/files/usr/bin/node`.
- `dpkg-query -W -f='${Package} ${Version} ${Architecture}\\n' nodejs` → `nodejs 26.4.0-1 aarch64`.

Se confirma que el ejecutable seleccionado pertenece al paquete dpkg local `nodejs`, versión/revisión `26.4.0-1`, arquitectura `aarch64`. Esto concuerda con Node v26.4.0 y Android/arm64 observados en R1, y cierra la laguna de identificación del recibo dpkg.

Límites: no demuestra identidad byte-a-byte del binario con el artefacto de la receta, checksum del ejecutable ni contenido efectivo instalado de `internal/fs/rimraf.js`. No se ejecutó Node, no se descargó ni modificó ningún paquete, no hubo hashes, tracing, tests, CI, R1 experimental ni efectos protegidos.

Registro: [NCS_M0_B2_TERMUX_DPKG_NODE_PACKAGE_RECEIPT_2026-11-30.md](BUILD/NCS_M0_B2_TERMUX_DPKG_NODE_PACKAGE_RECEIPT_2026-11-30.md), commit `4a99a5d82027e03f8bb7115656fedc3abb3c99cc`.

Siguiente paso acotado: comparar el recibo con el archivo exacto del paquete Termux/build metadata y valorar verificación de artefactos instalados sin ejecutar Node ni alterar el dispositivo. Ningún gate cambia: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mecanismo NONE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

---

## DELTA — PROVENANCE DE NODE TERMUX v26.4.0 (2026-11-30)

Se cotejó la huella R1 existente (Node v26.4.0, libuv 1.52.1, Android/arm64) con el historial público del paquete Termux:

- Existe receta Termux Node 26.4.0 en commit `200adbe31e986ec1fac2448512a07c308b42f0f3` (2026-07-11), con fuente upstream v26.4.0 y configuración/patches específicos para Android.
- La receta Termux ya había avanzado a Node 26.13.1 en commit `46e2b5bc38f828ece8c4564e99ef37696c9e8bea` (2026-11-11), anterior a la captura R1 del 29-11.
- La captura del dispositivo no incluye la versión/revisión/arquitectura del paquete dpkg que instaló el binario Node ni checksum/build manifest.

Conclusión: la versión observada es compatible con una receta Termux 26.4.0 existente, pero no se puede atribuir el binario instalado a esa receta. Provenance del binario y contenido efectivo de `rimraf.js` en el target permanecen UNKNOWN.

Registro: [NCS_M0_B2_CLAUDE_FRAGMENT_REVIEW_AND_NEXT_INSTRUCTIONS_2026-11-29.md](BUILD/NCS_M0_B2_CLAUDE_FRAGMENT_REVIEW_AND_NEXT_INSTRUCTIONS_2026-11-29.md), §10; commit `cc426f893af197b7abbf96d29cdb423e8909c2d0`.

Siguiente acción posible: solicitar autorización separada para una consulta estrictamente de solo lectura al recibo dpkg del paquete propietario del binario Node (nombre, versión/revisión, arquitectura). No ejecutar Node, actualizar/instalar paquetes, descargar, hashear archivos ni hacer tracing.

Gates sin cambio: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mecanismo NONE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

---

## DELTA — MATRIZ DOCUMENTAL DE OBSERVABILIDAD R1 (2026-11-30)

Se completó la matriz documental que separa: (1) wrapper de API `fsModule.rm`, (2) fuente upstream Node v26.4.0, (3) observaciones fd/stat/nlink, (4) tracing ptrace/strace y (5) tracing de kernel. Registro: [NCS_M0_B2_CLAUDE_FRAGMENT_REVIEW_AND_NEXT_INSTRUCTIONS_2026-11-29.md](BUILD/NCS_M0_B2_CLAUDE_FRAGMENT_REVIEW_AND_NEXT_INSTRUCTIONS_2026-11-29.md), §9; commit `fb5c09a92e6b5c3a9b59aed10ec2902fe7084489`.

Conclusión conservadora: el wrapper no observa las operaciones destructivas internas; snapshots fd/stat/nlink no constituyen por sí solos una unión atómica R-OBJ/R-NAME. AOSP confirma sandbox UID/SELinux/seccomp y documentación de strace para apps requiere root/SELinux permissive/seccomp removal, fuera del R1 aceptado. Existe una regla AOSP de ptrace self para el caso gdbserver, por lo que no se declara imposible toda traza de hijo propio; disponibilidad real en Termux/HyperOS permanece UNKNOWN y no se probó.

**Siguiente acción documental:** cotejar provenance/build metadata del Node Termux instalado frente a upstream v26.4.0 sin ejecutar Node ni tracing. Si no existe evidencia disponible, conservar UNKNOWN-STOP. No abrir ventana R1 ni ejecutar comandos.

Gates sin cambio: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mecanismo NONE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

---

## DELTA — FEASIBILITY DEL SEAM fsModule.rm CONTRA NODE v26.4.0 (2026-11-30)

Se completó la revisión documental del siguiente paso B2 sin repetir inventarios. La fuente upstream exacta de Node.js v26.4.0 muestra que `fs.promises.rm()` delega a `internal/fs/rimraf.js`, que importa su propio `fs` y usa `lstat/readdir/unlink/rmdir` internos; el archivo declara que no admite un módulo fs personalizado. Por ello, el wrapper inyectado `fsModule.rm` intercepta la API exterior, pero no los syscalls/operaciones destructivas internas ni cada resolución de nombre durante el recorrido recursivo.

**Dictamen:** `fsModule.rm` es válido solo como seam de caracterización/API-level o para un contraejemplo controlado; **NO es suficiente** como oráculo destructivo V2.3 R-OBJ/R-NAME ni puede producir PASS_GATE. La fuente upstream no demuestra que el binario Termux instalado sea idéntico ni sustituye evidencia target.

Registro: [NCS_M0_B2_CLAUDE_FRAGMENT_REVIEW_AND_NEXT_INSTRUCTIONS_2026-11-29.md](BUILD/NCS_M0_B2_CLAUDE_FRAGMENT_REVIEW_AND_NEXT_INSTRUCTIONS_2026-11-29.md), §8; commit `9edb2938ef491ce913aab7e0b594dd04094b330f`.

La revisión suplementaria P01-G quedó preservada en su rama aislada `ncs-m0-p01g-no-bypass-implementation-2026-11-28`, STATUS commit `bc017da88cbd36c7c82b7b2926b6413691f467c4`. R-TEST-09 PASS WITH CONDITIONS en el SHA de código/tests `860062859b95b59265e6f1f8d0c9a3bec736a791`; no se presenta como informe de Claude y su aceptación como revisor designado queda a decisión del propietario.

**Siguiente trabajo seguro:** matriz documental de observabilidad para R1, separando fuente upstream, observabilidad disponible a Termux sin root y dependencias de tracing/kernel o rediseño. No ejecutar Termux/POCO, tracing, R1, tests, CI, ni mutaciones.

Gates sin cambio: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mecanismo NONE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

---

## DELTA — P01-G REVISIÓN FOCALIZADA Y CI TRAS R-TEST-09 (2026-11-29)

La revisión focalizada de P01-G encontró y corrigió la exposición de `fsModule` en la facade pública. La corrección quedó en la rama aislada `ncs-m0-p01g-no-bypass-implementation-2026-11-28`, código/tests SHA `860062859b95b59265e6f1f8d0c9a3bec736a791`; GitHub Actions **9/9 SUCCESS**, todos con ese `head_sha`. Registro: [NCS_M0_P01G_TEST_REVIEW_CHECKPOINT_2026-11-29.md](https://github.com/snowdenxrp/aldea-ia/blob/ncs-m0-p01g-no-bypass-implementation-2026-11-28/NEXO_NCS/BUILD/NCS_M0_P01G_TEST_REVIEW_CHECKPOINT_2026-11-29.md).

Se preparó revisión adversarial independiente de Claude, todavía pendiente: [NCS_M0_P01G_RTEST09_INDEPENDENT_REVIEW_REQUEST_2026-11-29.md](https://github.com/snowdenxrp/aldea-ia/blob/ncs-m0-p01g-no-bypass-implementation-2026-11-28/NEXO_NCS/BUILD/NCS_M0_P01G_RTEST09_INDEPENDENT_REVIEW_REQUEST_2026-11-29.md). No presentar la revisión del autor ni CI como sustituto de esa revisión.

Reconciliación restante: O9a continúa PARTIAL por dependencia P03/P04; O9b y O9c siguen GAP por release/readmission y O6/P05. P09 pre-read continúa OPEN/NOT ENFORCED; no implementar su cambio runtime hasta resolver dependencias P05/P07/P08. B2/B3 no cambian: B2 UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; NCS M0 INCOMPLETE.

---

## DELTA — VALIDACIÓN CI EXACT-SHA DE LA CORRECCIÓN CHRONICLE (2026-11-29)

GitHub Actions run [46324636724](https://github.com/snowdenxrp/aldea-ia/actions/runs/46324636724), job `141540486384`, terminó `success` sobre el HEAD exacto `74452d987bda950c5e442d8014458571e6bc37c8` de la rama `ncs-m0-b2-chronicle-lock-release-race-2026-11-29`.

Los pasos 5–9 del workflow integrado completaron correctamente. Los logs confirman `chronicle-store.test.mjs`, `chronicle-runtime.test.mjs` y `entrypoint.test.mjs` PASS, además de continuidad, reconstrucción/transiciones protegidas, crash cuts/owner recovery y goal verification/outcome classification. Runner Ubuntu 26.04.1; Node `v22.23.5`.

Esto acredita **CI-VERIFIED PASS para el workflow integrado en ese SHA**, incluida la corrección Chronicle. No demuestra runtime Termux/POCO, ni satisface por sí solo R1–R5, R-OBJ/R-NAME, APP-OWNER/FS-OWNER, clasificación de actores o cierre B2/P07-C. No cambia `authorization: NOT_EVALUATED`, commissioning/protected effects STOP ni el estado **NCS M0 INCOMPLETE**. Registro detallado: [NCS_M0_B2_CHRONICLE_LOCK_RELEASE_RACE_CORRECTION_2026-11-29.md](BUILD/NCS_M0_B2_CHRONICLE_LOCK_RELEASE_RACE_CORRECTION_2026-11-29.md).


## DELTA — EVALUACIÓN DE SUFICIENCIA DE COMPOSICIÓN B2/B3 (2026-11-29)

Se completó el siguiente paso prescrito por el crosswalk ratificado: evaluación propiedad-por-propiedad de la composición candidata, con contraejemplos residuales, sin repetir inventario ni crash-cut analysis.

Registro: [NCS_M0_B2_B3_COMPOSITION_SUFFICIENCY_DELTA_2026-11-29.md](BUILD/NCS_M0_B2_B3_COMPOSITION_SUFFICIENCY_DELTA_2026-11-29.md), commit `bc0ca23690233aa14f669de099cd75a6be46d976`.

Conclusión: **INSUFFICIENT / UNKNOWN-BLOCKING**. Ningún candidato o composición actualmente documentado demuestra conjuntamente B2+B3 y dependencias. Esto no prueba que ningún mecanismo futuro pueda funcionar; no se selecciona arquitectura.

Delta de código vigente: los cinco removedores R1–R5 siguen siendo `fsModule.rm(path, {recursive:true, force:true})` por nombre en Continuity/Chronicle. La corrección Chronicle y CI PASS del SHA `74452d987bda950c5e442d8014458571e6bc37c8` no modifican esa propiedad ni demuestran R-OBJ/R-NAME. Se identificó `fsModule.rm` como seam candidato de API para fixture, todavía no aceptado como seam de syscall V2.3. También se registró para revisión separada que la facade `createNexoContinuityStore` reenvía opciones sin filtrar `fsModule`; no se califica como bypass confirmado.

Estado: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 pre-read OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mecanismo NONE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; **NCS M0 INCOMPLETE**.

**Siguiente trabajo independiente sin R1:** revisión independiente y acotada de los cambios de tests/guard P01-G y de su claim de universo declarado, reutilizando el checkpoint existente en la rama `ncs-m0-p01g-no-bypass-implementation-2026-11-28`, SHA de código/tests `68bb9469cac6f186c637f84a0d4a5417655d1446`. Los cambios de tests ya cuentan con aprobación del propietario y CI 9/9 en ese SHA; la revisión independiente del límite declarado sigue siendo la condición pendiente. P09 pre-read no se implementa mientras P05/P07/P08 sigan bloqueando sus dependencias.

---

## DELTA PRIORITARIA — CORRECCIÓN DE CARRERA EN LIBERACIÓN DEL LOCK CHRONICLE (2026-11-29)

Se preservó la corrección acotada y su prueba determinista en la rama hija `ncs-m0-b2-chronicle-lock-release-race-2026-11-29`, creada desde el SHA exacto `501964b081b5929b3dcb980ceb45e9b995517a9a`.

Registro canónico: [NCS_M0_B2_CHRONICLE_LOCK_RELEASE_RACE_CORRECTION_2026-11-29.md](BUILD/NCS_M0_B2_CHRONICLE_LOCK_RELEASE_RACE_CORRECTION_2026-11-29.md), commit `59ecbde305d2a5efbdf43c5ee5fc2e75d1640f66`.

Cambios:
- Chronicle: ante `owner.json` ausente, comprobar primero si el directorio lock sigue existiendo. Si existe, esperar dentro del deadline; si desapareció (ENOENT), reintentar adquisición; otros errores de inspección => UNKNOWN/STOP.
- Test: crear una ventana determinista entre la desaparición de `owner.json` y la eliminación del directorio, y comprobar que el competidor espera, ambos appends persisten y no queda lock residual.
- Commits: implementación `79c86350f0b4ff72002b26841d89ecefb026b2c0`; prueba `86aff15c9097589488482739ba6c83564b34ef0e`; ajuste de bounded probe `6988fb9e99f8530a08701d0fc0544a7dac6eefd9`.
- Blobs finales: fuente `a239e50a1d9420337864d84f22c31391858cb820`; test `de93c0e84cba9da1eb7ba6cfa8c5342ce1460c84`. Compare frente a base: 3 commits ahead, 0 behind; dos archivos modificados.

**Validación:** la nota histórica «NO EJECUTADA» queda **SUPERADA** por la delta CI exact-SHA que encabeza este STATUS: run [46324636724](https://github.com/snowdenxrp/aldea-ia/actions/runs/46324636724), job `141540486384`, PASS sobre SHA `74452d987bda950c5e442d8014458571e6bc37c8`; store, runtime y entrypoint pasaron. No trasladar ese PASS a otro SHA ni a R1/Termux/POCO.

La corrección no cierra B2/P07-C ni demuestra R1–R5, R-OBJ/R-NAME, APP-OWNER/FS-OWNER, clasificación de actores, P05/B3 o P09. B2 permanece UNKNOWN/BLOCKING; B3/P05 OPEN; P09 OPEN/UNKNOWN; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; **NCS M0 INCOMPLETE**.

---

## DELTA PRIORITARIA — IMPLEMENTACIÓN DEL CONTRATO DE LECTURA LOCK-OWNER (2026-11-29)

El contrato ratificado por el propietario para Continuity y Chronicle ya tiene una implementación acotada preservada en esta rama. La semántica aplicada es: ENOENT confirmado al abrir `owner.json` => `not_owned`; cualquier error de lectura/cierre, límite o parseo => `UNKNOWN`; UNKNOWN conserva el lock y bloquea el handoff/readmission.

Registro técnico canónico: [NCS_M0_B2_CONTINUITY_ACTOR_AND_CI_DELTA_RECONCILIATION_2026-11-29.md](BUILD/NCS_M0_B2_CONTINUITY_ACTOR_AND_CI_DELTA_RECONCILIATION_2026-11-29.md), secciones 7–9, commit `d8bcd2ae1c91ec0ef0eb6e28e088a98f832d909d`, blob `95b168c53c3d2e4a0fbf288d5fd2d51ad7a3a76a`.

Commits de implementación y tests:
- lector bounded con distinción de error de apertura: `960376f48d4285827abeea45e20045c9287d1c64`;
- Continuity: `23d0c814c4b7de15f2c8b0f2228154f19c127a83`;
- Chronicle: `5dc7896777a3f8ee79bb34abf1cc0ba46a6bb5ff`;
- pruebas Continuity: blob final `ce48688de513f93af3087d20644e50501ce960b6` en HEAD `dcf842d96279e1d3c23e07be516ffb68152255c9`;
- pruebas Chronicle: commit de ampliación `cfcdcf8e0a09654a651416b1ce148979c019f68e`, blob `e70f989aef612d9e2790b36dd94d6a4868ab3d5c`.

HEAD remoto de la rama tras el checkpoint documental: `3979e18d9530ba5ed4b565f881274b90607aa965`. Snapshot de código/tests: `dcf842d96279e1d3c23e07be516ffb68152255c9`.

Aprobación de pruebas registrada: [NCS_M0_B2_OWNER_APPROVAL_LOCK_OWNER_TEST_CHANGES_2026-11-29.md](DECISIONS/NCS_M0_B2_OWNER_APPROVAL_LOCK_OWNER_TEST_CHANGES_2026-11-29.md), commit `73037cb87a85d720ec49c6df91e719fbf701e130`, blob `b8b61e21d7bb61687a93a15fffbe05566eaffb5e`.

Snapshot de código/tests aprobado: `a562df1825b780960aa81932ab8a1a63e1faf6e2`. El tip de documentación evoluciona con cada checkpoint; la comparación remota más reciente confirma que la rama está adelantada respecto de la base documental y no tiene commits por detrás. Workflow CI Node 22 con `workflow_dispatch`: [Nexo M0 integrated acceptance](https://github.com/snowdenxrp/aldea-ia/actions/workflows/nexo-m0-acceptance.yml); ejecución manual pendiente sobre la rama actual.

**Estado de validación:** cambios de código y pruebas preservados y verificados en remoto. Las modificaciones de pruebas permanecen pendientes de revisión/aprobación del propietario conforme a V2.1 §4. No se ejecutaron tests locales ni CI; los estados de checks consultados están vacíos y el entorno no pudo clonar por falta de resolución de red. No se ejecutaron R1, Termux, POCO ni experimentos de filesystem. No declarar TESTED ni CI-VERIFIED.

**Límites:** esto solo aplica la semántica de lectura ratificada. No demuestra R1–R5, R-OBJ/R-NAME, reachability, actor classification, P09, ni durabilidad P05/B3. No cambia el mecanismo P07 (NONE), no autoriza cleanup/readmission destructivo, commissioning ni efectos protegidos.

Estado sin promoción: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; **NCS M0 INCOMPLETE**.

---

## DELTA — EXPANSIÓN DE DEPENDENCIAS P01-G/P09 (2026-11-28)

Durante la planificación de implementación se detectaron dependencias de pruebas no incluidas en el inventario inicial de ocho archivos. No se repitió la auditoría previa; se amplió el universo con los archivos nuevos, incluidos `continuity-store.test.mjs`, `continuity-migration.test.mjs`, `continuity-contract.test.mjs`, `continuity-bootstrap-launcher.test.mjs` y el guard de imports existente.

Registro y secuencia corregida: [NCS_M0_P01_G_P09_IMPLEMENTATION_DEPENDENCY_EXPANSION_2026-11-28.md](BUILD/NCS_M0_P01_G_P09_IMPLEMENTATION_DEPENDENCY_EXPANSION_2026-11-28.md), commit `cfa77a7dba59bb8c252daefa65c535fb27dc25e9`.

Hallazgo crítico: pruebas existentes inicializan directamente el store y esperan migración/empty-init desde el API productivo. El refactor debe ser atómico entre facade productiva, bootstrap CLI, compat exports, soporte exclusivo de fixtures y pruebas. No se deben borrar/debilitar oráculos. La prueba de migración debe convertirse en prueba negativa del API productivo más seed explícito solo en test support.

Estado: solo inventario adicional; no hubo cambios de código ni tests/runtime/CI. P01-G RATIFICADO / implementación pendiente; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; B1/O8 UNKNOWN; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; **NCS M0 INCOMPLETO**.

---

## DELTA — INICIO DE RAMA HIJA PARA IMPLEMENTACIÓN P01-G (2026-11-28)

Se creó la rama hija `ncs-m0-p01g-no-bypass-implementation-2026-11-28` desde el SHA exacto posterior a la ratificación `d69f1e3b9f97a39a225a0c35a6145ca125c304b5`. PR #110/#111 no se modifican.

Checkpoint y descomposición de implementación: [NCS_M0_P01_G_IMPLEMENTATION_EXECUTION_CHECKPOINT_2026-11-28.md](BUILD/NCS_M0_P01_G_IMPLEMENTATION_EXECUTION_CHECKPOINT_2026-11-28.md), commit `31be0d695e4e6ed06b6b33ef5a949a4c470e7cfa`.

Los ocho blobs fuente del readiness audit fueron recuperados y coinciden exactamente; no repetir esa auditoría. En este checkpoint aún no hay cambios de código, tests, runtime o CI. P01-G enforcement sigue GAP/UNKNOWN; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; B1/O8 UNKNOWN; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; **NCS M0 INCOMPLETO**.

La siguiente unidad es la refactorización acotada descrita en el checkpoint. No se inicia R1 ni se toca el objeto protegido; no se alteran PR #110/#111.

---

## DELTA PRIORITARIA — RATIFICACIÓN DEL MECANISMO P01-G NO-BYPASS (2026-11-28)

El propietario ratificó expresamente el mecanismo de implementación P01-G/P09 documentado en `BUILD/NCS_M0_P01_G_P09_NO_BYPASS_IMPLEMENTATION_READINESS_2026-11-28.md`.

Registro de decisión: [NCS_M0_P01_G_NO_BYPASS_MECHANISM_OWNER_RATIFICATION_2026-11-28.md](DECISIONS/NCS_M0_P01_G_NO_BYPASS_MECHANISM_OWNER_RATIFICATION_2026-11-28.md), commit `75021bacfb745dc3f71fb9b5288d396128f55951`.

**Mecanismo ratificado:** encapsular las primitivas de primera creación; mantener una sola ruta productiva detrás de la ceremonia CLI confirmada por el propietario; hacer load-only la apertura ordinaria; eliminar rutas públicas de bypass/reexports y runner programático no restringido; añadir guard arquitectónico de imports/exports/entrypoints conforme al universo P09; preservar pruebas reales con fixtures y aislar test support del grafo productivo.

**Autoridad:** implementación acotada P01-G/P09 en una rama hija nueva desde esta rama activa, conforme a la autorización M0 V2.1 ya registrada. No modificar PR #110/#111. No cambiar el diseño ratificado sin nueva decisión del propietario.

**Límites:** no autoriza P07 V2.3, nueva ventana/captura R1, acceso o modificación del objeto protegido, bootstrap real, commissioning ni efectos protegidos. No autoriza Lúmina, M1, STEP 7 ni rediseño amplio. No permite debilitar pruebas ni afirmar cobertura universal fuera del universo P09.

**Estado tras ratificación (sin promoción automática):** P01-G mecanismo RATIFICADO / implementación pendiente; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; B1/O8 UNKNOWN; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; **NCS M0 INCOMPLETO**.

La decisión es autorización de implementación, no evidencia de implementación, PASS, TESTED ni CI-VERIFIED.

---

## DELTA — RECONCILIACIÓN C3 / P07-21 HARDLINK-NLINK (2026-11-25)

- C3 **NO ESTÁ PENDIENTE**: la decisión del propietario del 2026-11-07 ya establece que cualquier modificación de `nlink` del objeto protegido constituye afectación, aunque sea reversible.
- Por tanto, eliminar un hardlink propio que apunta al inode protegido también constituye afectación. La propiedad del nombre no concede excepción.
- La regla se aplica al inode cuando su rol es objeto protegido. P07-21 Caso A solo puede caracterizar cleanup propio si el fixture declara un temporal propio no protegido y el contrato permite ese cambio; rol ambiguo => UNKNOWN/BLOCKED.
- Reconciliación y evidencia: [NCS_M0_D2_P07_C3_HARDLINK_NLINK_RECONCILIATION_2026-11-25.md](BUILD/NCS_M0_D2_P07_C3_HARDLINK_NLINK_RECONCILIATION_2026-11-25.md), commit `87decf9ec993b24f88ab2fb38bdeb117f458df3a`.
- No es nueva ratificación ni evidencia de ejecución. P07-C sigue UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; NCS M0 INCOMPLETO. No PASS, TESTED ni CI-VERIFIED.

---

## DELTA DE SESIÓN — PRIORIDAD EXCLUSIVA DE CIERRE NCS M0 (2026-11-25)

- Instrucción explícita del propietario para esta línea de trabajo: la única misión activa es cerrar NEXO NCS M0 con evidencia verificable. No dedicar trabajo a MIUI Backup.apk/BRService ni a sistemas de terceros mientras no exista una dependencia M0 concreta demostrada.
- La investigación de MIUI Backup.apk queda pausada en E177. No se elimina ni se invalida su evidencia; simplemente queda fuera del alcance operativo de esta conversación M0.
- Estado M0 conservador: OPEN / STOP / UNKNOWN; **INCOMPLETO**. No declarar PASS, terminado ni cerrado sin evidencia admisible vinculada al SHA exacto.
- Bloqueos a conservar: P07-C UNKNOWN/BLOCKING; P05 OPEN (P05-C RATIFICADA); E2/E3 PARTIAL/NOT CLOSED; P09 OPEN/UNKNOWN en cobertura efectiva dentro del universo ratificado; CI sin evidencia verificable asociada al SHA exacto evaluado. P08 está DECIDED/RATIFIED en su mapping, con implementación pendiente; no reabrir su decisión.
- Punto técnico prioritario documentado: P07-C. Reutilizar P07 V2.2 como base y aplicar V2.3 como delta; no reiniciar desde V2.1. Evaluar únicamente los oráculos bloqueantes ya enumerados en el handoff y las obligaciones O1–O9 existentes. No seleccionar primitivas ni inventar mecanismos por inferencia.
- Snapshot técnico referido por el handoff vigente: rama de producto `ncs-lumina-decoupling-2026-10-29`, SHA `d8b5ca8720908d926acc18130614cce132a43b5d`. Es un snapshot documentado, no afirmación de HEAD actual de la rama.
- Rama documental consultada para esta actualización: `ncs-continuity-handoff-correction-2026-11-07`. PR #111 fue encontrado OPEN/DRAFT/NOT MERGED en la consulta realizada; esta actualización documental no implica integración en la rama base ni modifica PR #110.
- Evidencia consultada en esta sesión: STATUS, README, CORE/MASTER y protocolo de no repetición; el handoff confirma el orden obligatorio y los gaps ya mapeados. En la consulta de estados de commit y ejecuciones asociadas al SHA `d8b5ca8` no se devolvieron estados ni runs; por tanto CI-VERIFIED permanece UNKNOWN/NO DEMOSTRADO para ese SHA.
- Restricciones operativas reafirmadas: solo lectura salvo autorización explícita; no runtime, tests, CI, workflows, Termux/POCO, bootstrap, instalación, commissioning, stores ni efectos protegidos sin autorización específica. No crear ramas/PR ni modificar código como consecuencia de este registro.
- Esta delta registra la prioridad y la fotografía de trabajo de esta sesión; no cambia decisiones ratificadas, no cierra gates y no constituye evidencia técnica de PASS.

---

## DELTA PRIORITARIA — RATIFICACIONES P08/P09 DEL PROPIETARIO (2026-11-09; REGISTRADAS 2026-11-12)

**Fuente de procedencia:** handoff maestro NCS fechado 2026-11-10, suministrado por el propietario en esta conversación el 2026-11-12. La fecha de decisión consignada es 2026-11-09. Esta entrada transcribe el contenido declarado; no inventa SHA-256 para el handoff conversacional.

### P08 — mapping root→stores

- **DECIDED — RATIFICADA POR EL PROPIETARIO (2026-11-09).**
- Una única root canónica deriva los destinos normales: `<root>/.nexo-continuity.json` y `<root>/.nexo-chronicle.json`.
- En operación normal no se aceptan rutas independientes para esos stores ni fallback ambiental.
- La inicialización de Chronicle es una operación separada, con su propia admisión y autorización del destino.
- Append no inicializa Chronicle. Inicialización y append no comparten una misma invocación.
- **No implica implementación:** el resolver común, la admisión y la separación efectiva init/append siguen pendientes de implementación y pruebas. La reconciliación técnica P08 del 2026-11-07 continúa siendo evidencia del gap del snapshot, no una decisión vigente sobre el layout.

### P09 — universo declarado de callers

- **DECIDED — ALCANCE RATIFICADO POR EL PROPIETARIO (2026-11-09).**
- Universo declarado y acotado: repositorio/package, entrypoints, procesos hijos, workflows y launchers declarados.
- Loaders dinámicos y consumidores externos no identificados permanecen **UNKNOWN**; no se afirma cobertura universal ni ausencia de consumidores fuera del universo declarado.
- **No implica cierre técnico:** P09 permanece OPEN/UNKNOWN para la cobertura efectiva dentro del universo hasta que las aristas y superficies pendientes se clasifiquen y prueben.

### Referencia cruzada y límites

- P01-B=C ya consta en el registro existente `NEXO_NCS/BUILD/NCS_M0_D0_D1_D2_D3_DECISION_REGISTER_2026-10-24.md`, §10.6; no se duplica ni se selecciona launcher.
- DISC-08A/B: **NO LOCALIZADOS** en la búsqueda documental citada por el contrato de cierre §3.1. Esto no demuestra inexistencia. No se inventa su contenido.
- T-01/B-DOC-1 queda **PARTIAL**: P08/P09 ya tienen contenido registrable y P01-B=C está referenciado; falta resolver la constancia DISC-08A/B con una fuente exacta.
- **Precedencia:** esta delta supersede los estados históricos P08 OPEN/LAYOUT UNSELECTED y P09 OPEN/UNKNOWN que aparecen en las deltas anteriores de este archivo. Esos textos conservan valor histórico sobre la evidencia disponible entonces; no describen la decisión del propietario del 09-11.
- Esta ratificación no cierra G-4/G-5, no declara P08/P09 IMPLEMENTED/TESTED/CI-VERIFIED, no altera P05/P07/E2/E3 y no modifica `authorization: NOT_EVALUATED`, ROOT_READY, commissioning ni efectos protegidos STOP.
- Sin cambios de código, tests, workflows, CI, ramas de producto, Termux/POCO, stores o PR.

---

## PROTOCOLO OBLIGATORIO DE CONTINUIDAD — NO REPETICIÓN

Antes de cualquier investigación, auditoría, edición o propuesta, seguir [OPERATIONS/NON_REPETITION_PROTOCOL.md](OPERATIONS/NON_REPETITION_PROTOCOL.md). La secuencia de recuperación está en [NEXO_NCS/README.md](README.md) y el handoff vigente. Un asunto conocido solo se reabre con evidencia nueva verificable; cambiar de chat o de IA no constituye evidencia. No crear otro informe para una causa ya registrada: actualizar el artefacto canónico y continuar desde el siguiente gap abierto.

---

## DELTA — RATIFICACIÓN DEL PROPIETARIO SOBRE CLEANUP ATRIBUIBLE (2026-11-07)

- El propietario ratifica que el producto solo puede ejecutar cleanup sobre objetos cuya atribución a la operación esté demostrada y cuya identidad y nombre estén protegidos por el protocolo.
- Ante cualquier incertidumbre, el residuo se conserva y el estado permanece `UNKNOWN/BLOCKED`.
- Nombre, token, PID o antigüedad, por sí solos, nunca justifican cleanup.
- Esta política no permite readmisión cuando falta evidencia suficiente para atribuir el objeto.
- Alcance: política normativa de cleanup para P05/P07; no demuestra que el mecanismo actual la cumpla, no satisface O4/O5, no cierra P05 ni P07-C y no selecciona una arquitectura.
- No autoriza implementación, harness, tests, CI, POCO/Termux, cleanup real, readmisión, commissioning ni efectos protegidos.
- Gates sin cambio: P05-C RATIFICADA / P05 OPEN; P07-C UNKNOWN / BLOCKING; `authorization: NOT_EVALUATED`; NCS M0 INCOMPLETO.

---

## DELTA — DECISIÓN DEL PROPIETARIO SOBRE AFECTACIÓN REVERSIBLE P07-C (2026-11-07)

- El propietario autoriza la interpretación conservadora: **cualquier desplazamiento temporal del nombre protegido o modificación de `nlink` cuenta como afectación del objeto protegido, aunque después se restaure el estado original**.
- Alcance: criterio semántico para evaluar “afectar” en P07-C; la reversibilidad posterior no neutraliza la afectación ocurrida durante la ventana.
- Esta decisión resuelve únicamente ese punto reservado al propietario en P07 V2.2 §8. No ratifica P07 V2.3 ni el conjunto de V2.2/V2.3; no selecciona mecanismo, no satisface P07-C y no autoriza implementación, harness, tests, CI, POCO/Termux ni cleanup.
- P07-C permanece **UNKNOWN / BLOCKING**; mecanismo seleccionado **NINGUNO**; autorización de ejecución **NOT_EVALUATED**.

---

## DELTA PRIORITARIA — RUTAS Y HANDOFF CANÓNICO CORREGIDOS (2026-11-07)

**Punto de entrada vigente:** [HANDOFF/NCS_NEXT_CHAT_2026-11-07_M0_CONTINUITY_CORRECTED.md](HANDOFF/NCS_NEXT_CHAT_2026-11-07_M0_CONTINUITY_CORRECTED.md).

Correcciones de navegación verificadas en esta rama:
- La ruta física de Core es `NEXO_NCS/CORE/README.md`; no `NEXO_NCS/CORE.md` ni `NEXO_NCS/MASTER/CORE.md`.
- La ruta canónica de estado es `NEXO_NCS/STATUS.md`; no la abreviatura `NCS/STATUS`.
- El handoff solicitado `NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-10-31_D1_CONTINUITY_OPEN_BOOTSTRAP.md` no fue recuperable en la rama estratégica consultada. El handoff del 07-11 lo sustituye como instrucción vigente, sin borrar historia.
- La navegación obligatoria queda: `STATUS → MASTER/README + directiva → CORE/README → handoff vigente → BUILD/tarea`.

Aplicar obligatoriamente el [protocolo permanente de continuidad y no repetición](OPERATIONS/NON_REPETITION_PROTOCOL.md): comprobar el registro conocido antes de investigar; no repetir P08/P09, D4/D5, el guard de separación Lúmina, el inventario estático previo ni el inventario local Termux. Reabrir un asunto solo ante evidencia nueva verificable conforme al protocolo. Consultar el handoff vigente para los UNKNOWN concretos y el orden de cierre.

**Gates sin cambio:** D1–D6 ratificadas; P05-C ratificada/P05 OPEN; P07-C UNKNOWN/BLOCKING; P08 OPEN/LAYOUT UNSELECTED; P09 OPEN/UNKNOWN; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; commissioning/efectos protegidos STOP; **NCS M0 INCOMPLETO**.

Esta delta corrige navegación y continuidad documental únicamente. No cambia runtime, tests, CI, workflows, dispositivo, stores ni autorizaciones.

---

## DIRECTIVA ESTRATÉGICA PERMANENTE — VISIÓN INTEGRAL DE NEXO (2026-11-05)

- Directiva del propietario preservada en [MASTER/NEXO_STRATEGIC_VISION_AND_AUTONOMY_DIRECTIVE.md](MASTER/NEXO_STRATEGIC_VISION_AND_AUTONOMY_DIRECTIVE.md) y enlazada desde [MASTER/README.md](MASTER/README.md).
- Establece que Nexo debe comenzar pequeño y crecer progresivamente; no requiere un motor cognitivo independiente para existir ni para completar M0. Los modelos externos son opcionales e intercambiables, nunca identidad ni dependencia existencial.
- Conserva como visión futura la autonomía intelectual y tecnológica, razonamiento local, memoria y aprendizaje, ingeniería de software, ciberseguridad autorizada, autodesarrollo controlado, resiliencia e independencia de proveedores/Internet.
- **Nexo Labs es un pilar permanente**: investigación, experimentación, ingeniería y desarrollo en entornos aislados, con auditoría, permisos, pruebas reproducibles y reversión. Nexo Core queda protegido; Lúmina permanece separada.
- La reconstrucción de infraestructura física es una aspiración condicionada por materiales, energía, herramientas y capacidades reales.
- Antes del cierre de M0 solo se comprobarán incompatibilidades arquitectónicas demostrables con esta visión. No se implementan ahora Cognition, Labs ni capacidades futuras; no se amplía M0 ni se reabren auditorías sin evidencia nueva.
- Esta directiva no altera los gates ni estados técnicos de M0/P07. Las capacidades futuras no se consideran implementadas ni PASS por estar documentadas.

---

## DELTA VIGENTE — CONSOLIDACIÓN DOCUMENTAL P07 V2.1 (2026-11-03)

- Se consolidó la corrección normativa P07 V2.1 en [NCS_M0_D2_P07_V2_1_NORMATIVE_CORRECTION_2026-11-03.md](BUILD/NCS_M0_D2_P07_V2_1_NORMATIVE_CORRECTION_2026-11-03.md).
- Matriz de escenarios/oráculos P07-01…22: [NCS_M0_D2_P07_V2_1_SCENARIO_MATRIX_AND_TEST_ORACLES_2026-11-03.md](BUILD/NCS_M0_D2_P07_V2_1_SCENARIO_MATRIX_AND_TEST_ORACLES_2026-11-03.md).
- Trazabilidad, suficiencia de primitivas y protocolo de evidencia POCO/Termux: [NCS_M0_D2_P07_V2_1_TRACEABILITY_PLATFORM_AND_EVIDENCE_PROTOCOL_2026-11-03.md](BUILD/NCS_M0_D2_P07_V2_1_TRACEABILITY_PLATFORM_AND_EVIDENCE_PROTOCOL_2026-11-03.md).
- Correcciones principales: `(st_dev, st_ino)` no es identidad eterna ni autoridad; aliases requieren política; `O_NOFOLLOW` solo protege el componente final; stat/fstat seguido de unlink no es compare-and-unlink; SIGKILL no garantiza release si sobreviven descriptores; SIGSTOP conserva referencias/locks; F_SETLK/flock/OFD no son equivalentes; fsync de archivo/directorio, crash de proceso y pérdida de energía se separan.
- P07-C sigue **UNKNOWN / BLOQUEANTE** hasta demostrar operación/cleanup replacement-safe bajo el modelo R1 y la cobertura P09. Si no puede demostrarse, no ejecutar cleanup destructivo por nombre; preservar residuo y fallar cerrado.
- P07-01…22 son escenarios diseñados, no ejecutados. Harness no implementado. Mecanismo seleccionado: NINGUNO. dirfd/openat2 + lock kernel por descriptor sigue siendo candidato de investigación, no decisión.
- P07 V2.1 queda como propuesta documental pendiente de revisión/ratificación; no modifica decisiones de autoridad. P03/P04 D1–D6 permanecen ratificadas; P05 continúa OPEN/NOT RATIFIED (incluida opción C); P09 OPEN/UNKNOWN.
- Trabajo limitado a documentación en esta rama. No runtime, tests, workflows, CI/Actions, comandos Termux, pruebas en POCO ni operaciones sobre `$HOME/.nexo-continuity.json`.
- Gates sin cambio: `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; ROOT_READY no establecido; commissioning STOP; efectos protegidos STOP; NCS M0 INCOMPLETO; PR #110 OPEN / DRAFT / NOT MERGED.

---

## DELTA VIGENTE — RECONCILIACIÓN DOCUMENTAL D1/D2 (2026-11-03)

- Reconciliación publicada: [NCS_M0_D1_D2_CURRENT_STATE_RECONCILIATION_2026-11-03.md](BUILD/NCS_M0_D1_D2_CURRENT_STATE_RECONCILIATION_2026-11-03.md), commit `602fd1867802af5429775a98fe6de469337e06d5`.
- Fotografía de código reconciliada: rama `ncs-lumina-decoupling-2026-10-29`, HEAD local de referencia `99dabcb33be1efef5c4f5e368dc95140e45ff672`; los blobs exactos inspeccionados están enumerados en el documento.
- D1: corte de imports Nexo/Lúmina implementado en el snapshot y cubierto por guardas; root/admission del CLI normal, Chronicle padre/hijo y queries/previews siguen OPEN. Los callers externos/dinámicos no se declaran cerrados.
- D2: P-03/P-04/P-05 continúan OPEN; sus especificaciones son propuestas no ratificadas. No elegir mecanismo de lock/readmisión por inferencia ni unificar locks existentes.
- Estados superiores sin cambio: E2/E3 PARTIAL / NOT CLOSED; E4 REAL-DESTINATION POST-WRITE OBJECT CHECK VERIFIED en alcance limitado; `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; ROOT_READY no establecido; commissioning STOP; efectos protegidos STOP; NCS M0 INCOMPLETO; PR #110 OPEN / DRAFT / NOT MERGED.
- Esta delta y el documento son exclusivamente documentales. No se ejecutaron tests/CI ni comandos Termux; no se tocó la instancia real de Continuity. No repetir bootstrap ni inventarios genéricos.
- Siguiente unidad: resolver P-03, P-04 y P-05 contra los gaps concretos del documento, antes de nuevos cambios de runtime.

---

## DELTA VIGENTE — CRITERIOS DE ACEPTACIÓN E2/E3 Y GAPS RESIDUALES (2026-11-02)

- Propósito: convertir la evidencia R1 ya recibida en criterios verificables de evaluación. Esta delta es documental; no modifica runtime, tests, workflows, configuración del dispositivo ni la instancia real de Continuity.
- **E2 — control de escritores: PARTIAL / NOT CLOSED.** R1 define al propietario como único lanzador autorizado en una sesión Termux interactiva manual y prohíbe otros escritores autorizados durante la ventana. La evidencia puntual previa no demuestra por sí sola exclusividad sostenida.
  - E2.1 Regla de autorización del escritor: R1 ACCEPTED BY OWNER.
  - E2.2 Control de sesiones/procesos relevantes durante una ventana concreta: PARTIAL; las capturas de procesos son instantáneas y no prueban continuidad temporal.
  - E2.3 Rutas heredadas/callers hacia el destino efectivo: PARTIAL; reutilizar la evidencia de desacoplamiento existente, sin repetir auditorías cerradas, y no equiparar separación de imports con prueba completa de exclusividad operacional.
  - E2.4 Actores locales/servicios/automatizadores relevantes: PARTIAL; reutilizar el inventario puntual existente y resolver solo una contradicción o un actor con capacidad concreta de alcanzar el destino.
  - E2.5 Límite de confianza R1: ACCEPTED BY OWNER; excluye OS comprometido/root y procesos maliciosos bajo el mismo UID/dominio Termux. No se exige demostrar un negativo universal fuera de ese límite.
- **E3 — control de relanzadores: PARTIAL / NOT CLOSED.**
  - E3.1 Boot/arranque local: snapshots previos no detectaron ~/.termux/boot; no prueban ausencia sostenida ante cambios posteriores.
  - E3.2 Scheduler/jobs: termux-job-scheduler --pending informó No jobs found en la observación previa; es evidencia puntual, no garantía permanente.
  - E3.3 Automatizadores/integraciones: no se detectaron las aplicaciones consultadas; la visibilidad del inventario fue limitada.
  - E3.4 Servicios: ssh-agent/sshd tenían marcador down y no se observaron procesos en la captura; el estado efectivo del supervisor no quedó demostrado. No declarar esos servicios universalmente inactivos.
  - E3.5 Disparadores indirectos: perfiles/rutas conocidas revisadas sin referencias Nexo; no inferir cobertura de todo mecanismo Android.
  - E3.6 Workflow GitHub Actions: clasificado como remoto; no se observó puente/montaje al HOME privado Termux. No afirmar que el workflow remoto esté inactivo.
- **Criterio de cierre E2:** identificar y clasificar los escritores legítimos relevantes con capacidad de alcanzar el destino efectivo; demostrar que durante la ventana R1 están bajo control del propietario o dentro de exclusiones expresas aceptadas. Actor relevante no clasificado/no controlado => UNKNOWN-STOP. No se exige prueba de inexistencia universal.
- **Criterio de cierre E3:** clasificar los mecanismos relevantes capaces de relanzar un escritor local y disponer de evidencia suficiente de que están controlados o fuera del límite local durante la ventana. Un mecanismo local relevante no clasificado o cuyo estado/capacidad sea materialmente ambiguo => UNKNOWN-STOP.
- **Protocolo para una ventana futura, no autorización de ejecución:** sesión interactiva manual única; preflight read-only; identificar destino/sesión/ventana; mantener control de actores conocidos; cualquier actor inesperado, cambio relevante, reinicio o pérdida de control => STOP; registrar cierre y evidencia. No iniciar otra ventana ni repetir bootstrap como parte de esta delta.
- La publicación real ya completada y la verificación E4 no cierran E2/E3. No tocar, borrar, cambiar permisos ni reinicializar $HOME/.nexo-continuity.json.
- Gates sin cambio: authorization: NOT_EVALUATED; raíz constitucional PENDING/UNKNOWN; ROOT_READY no establecido; commissioning STOP; efectos protegidos STOP; NCS M0 INCOMPLETO; PR #110 OPEN / DRAFT / NOT MERGED.
- Continuación: resolver únicamente gaps concretos contra estos criterios; no repetir el inventario genérico ni reabrir auditorías cerradas.

---

## DELTA VIGENTE — PRIMERA PUBLICACIÓN REAL Y VERIFICACIÓN POST-ESCRITURA (2026-11-02)

- El propietario autorizó explícitamente una única inicialización restringida de Continuity M0 en el destino ratificado `$HOME/.nexo-continuity.json`; no se amplió la autorización a commissioning, autoridad constitucional ni efectos protegidos.
- Sesión: Termux reabierto manualmente; checkout `ncs-lumina-decoupling-2026-10-29`, HEAD local observado `d6b657c81fae518fef214c727b9130ca0a40cac8`, `git status --short` vacío antes de la operación.
- Launcher `scripts/nexo-continuity-bootstrap.mjs --root "$HOME" --relative-path .nexo-continuity.json` presentó raíz canónica `/data/data/com.termux/files/home`, destino efectivo `/data/data/com.termux/files/home/.nexo-continuity.json`, snapshot inicial vacío, ventana `2026-11-02T23:25:28.960Z`–`2026-11-02T23:30:28.968Z` y SHA-256 de operación `2a9114a056eaa483d72dc08243c29f7e7d85b8b8fe194a60c77fda8e81a6d7e9`.
- El propietario introdujo la confirmación exacta `PUBLICAR 2a9114a056eaa483d72dc08243c29f7e7d85b8b8fe194a60c77fda8e81a6d7e9`. El launcher devolvió `status: committed`, `storeRevision: 0`, snapshot `NEXO_OPERATIONAL_CONTINUITY` v1 con arrays vacíos, destino correcto, `authorization: NOT_EVALUATED` y `continuation: STOPPED`.
- Verificación independiente posterior (nuevo proceso Node, solo lectura): `lstat` y `realpath` confirman archivo regular, no symlink, ruta canónica exacta; UID coincide con Termux; permisos `0600`; tamaño 283 bytes; SHA-256 del archivo `3a1d5f25f00c7ba0e030fe8b99dda074b48f9b7950bd80d8a86f46de36236a81`.
- Contenido persistido confirmado: envelope raíz `NEXO_CONTINUITY_STORE`, versión 1, `storeRevision: 0`; propiedad `snapshot` contiene `NEXO_OPERATIONAL_CONTINUITY`, versión 1, con `missions`, `attempts`, `doNotRepeat`, `executions` y `effectJournal` como arrays vacíos. La comprobación inicial que comparó claves/arrays en la raíz fue incorrecta: el snapshot está anidado en el envelope. La inspección JSON completa reconcilia la estructura con la salida del launcher; no se detectó corrupción.
- Evaluación: RE-01/RE-02 IMPLEMENTED / CI-VERIFIED / EXERCISED IN TERMUX; primera publicación restringida COMPLETED; objeto real y permisos post-escritura VERIFICADOS en el alcance observado. E4: REAL-DESTINATION POST-WRITE OBJECT CHECK VERIFIED (ruta, tipo, propietario, modo, tamaño, hash y estructura); no se afirma durabilidad ante pérdida de energía ni resistencia frente a escritores no cooperativos.
- E2/E3 permanecen PARTIAL / NOT CLOSED: el procedimiento R1 y el inventario puntual no prueban exclusión sostenida ni prevención de relanzamiento fuera de la ventana observada. No elevarlos a PASS por el éxito de la escritura.
- Gates sin cambio: `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; `ROOT_READY` no establecido; commissioning STOP; efectos protegidos STOP; no se ejecutó runtime ni continuación posterior. NCS M0 INCOMPLETO; PR #110 OPEN / DRAFT / NOT MERGED.
- No repetir bootstrap ni el inventario genérico. Próximo trabajo: registrar la evidencia, evaluar únicamente el gap residual E2/E3 y mantener STOP para cualquier operación posterior no autorizada.

---

## DELTA VIGENTE — RECONCILIACIÓN FINAL DE EVIDENCIA TERMUX (2026-11-02)

- R1 ACCEPTED BY OWNER; destino candidato ratificado: `$HOME/.nexo-continuity.json`.
- RE-01: IMPLEMENTED / CI-VERIFIED / EXERCISED IN TERMUX.
- RE-02: IMPLEMENTED / CI-VERIFIED / REAL-DESTINATION PREFLIGHT EXERCISED. Launcher presentó raíz canónica `/data/data/com.termux/files/home`, destino `/data/data/com.termux/files/home/.nexo-continuity.json`, snapshot vacío, ventana `2026-11-02T22:59:14.486Z`–`2026-11-02T23:04:14.494Z`, SHA `b8a44d37b957d6e8b91c38df81dcf288dfaf839bbd582e735ff1110452f0d941`. `CANCELAR` produjo `NEXO_CONTINUITY_BOOTSTRAP_CONFIRMATION_NOT_MATCHED`, `writeAttempted:false`.
- La ejecución no intentó escribir. No se creó ni leyó el archivo productivo. RE-02 no es publicación ni verificación post-publicación.
- E2/E3: PARTIAL / NOT CLOSED. R1 está aceptado, pero la ejecución cancelada no demuestra control de actores durante una ventana de publicación.
- E4: PARTIAL / NOT CLOSED — REAL-DESTINATION PREFLIGHT. Ruta resuelta bajo HOME privado; propiedades post-inicialización/durabilidad no verificadas.
- No repetir inventarios genéricos ni launcher. Siguiente unidad: mantener una sola lista de precondiciones R1 para una futura operación concreta; no hay más trabajo técnico útil que pueda cerrar la ventana sin ejecutar la operación autorizada.
- `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; primera publicación, commissioning y efectos protegidos STOP; NCS M0 INCOMPLETO; PR #110 OPEN / DRAFT / NOT MERGED.

Detalle actualizado:
- `NCS_M0_TERMUX_R1_OWNER_ACCEPTANCE_AND_E2_E3_EVIDENCE_2026-11-02.md`
- `NCS_M0_POCO_TERMUX_RESTRICTED_EXECUTION_PROFILE_CANDIDATE_2026-11-01.md`
- `NCS_M0_P01_G_CORE_CONTRACT_RECONCILIATION_RE01_RE02_2026-11-02.md`
- `NCS_NEXT_CHAT_2026-11-02_R1_INVENTORY_CLOSURE.md`

---

## DELTA — PREFLIGHT NO PUBLICADOR DEL DESTINO RATIFICADO (2026-11-02)

- El propietario ejecutó el launcher dedicado en Termux contra `$HOME/.nexo-continuity.json`; presentó raíz canónica `/data/data/com.termux/files/home`, destino efectivo `/data/data/com.termux/files/home/.nexo-continuity.json`, snapshot vacío y SHA-256 `b8a44d37b957d6e8b91c38df81dcf288dfaf839bbd582e735ff1110452f0d941`.
- Ventana presentada: `2026-11-02T22:59:14.486Z`–`2026-11-02T23:04:14.494Z`.
- El propietario introdujo `CANCELAR`; respuesta exacta: `NEXO_CONTINUITY_BOOTSTRAP_CONFIRMATION_NOT_MATCHED`, `writeAttempted:false`.
- Clasificación RE-02 actualizada: **IMPLEMENTED / EXERCISED — REAL-DESTINATION PREFLIGHT; PUBLICATION NOT ATTEMPTED**. La ruta real fue resuelta y presentada; la cancelación bloqueó antes de intentar escritura. No hubo confirmación `PUBLICAR`, ni inicialización ni lectura independiente post-ejecución del archivo.
- Esto no cierra E2/E3 ni E4: no demuestra control sostenido de actores ni admisibilidad operacional completa. `authorization: NOT_EVALUATED`; primera publicación, commissioning y efectos protegidos continúan STOP; NCS M0 INCOMPLETO.
- Detalle y output: [NCS_NEXT_CHAT_2026-11-02_R1_INVENTORY_CLOSURE.md](HANDOFF/NCS_NEXT_CHAT_2026-11-02_R1_INVENTORY_CLOSURE.md), sección 7.
- No se repitió launcher; solo actualización documental.

---

## DELTA — CIERRE DEL INVENTARIO LOCAL Y PROCEDIMIENTO R1 (2026-11-02)

- Inventario puntual de actores/mecanismos locales conocidos: **CLOSED (snapshot)**. Se recibió la lista completa de paquetes Android; `com.termux` permanece instalado y `com.termux.api` ya no aparece. No se detectaron Tasker, MacroDroid, Automate ni Shizuku. La captura `ps -A` mostró solo el propio comando y la shell Bash; `jobs -l` vacío; directorios Termux Boot/Tasker ausentes; `termux-job-scheduler --pending` informó `No jobs found`; `crond/crontab/at` no están disponibles. Las definiciones `ssh-agent`/`sshd` tienen marcador `down` y no se detectaron procesos, pero el estado efectivo del supervisor no se verificó.
- La lista mostró apps IA con UIDs distintos del UID Termux y paquetes `org.nexo.m1.safetest15..18` con UIDs distintos. No hay evidencia de interferencia; no desinstalar ni actuar sobre ellos sin demostrar un puente/acceso concreto.
- Workflow Lúmina clasificado como remoto en GitHub Actions; no se observó puente/montaje al HOME privado de Termux.
- Este cierre solo cubre el inventario puntual visible en esta sesión; no prueba exclusividad global, ausencia sostenida ni prevención de relanzamiento. No repetir el inventario genérico salvo cambio/contradicción.
- Procedimiento R1 documentado: sesión manual única foreground; preflight read-only; destino/SHA/snapshot/ventana coincidentes; control de actores conocidos; autorización específica posterior a la presentación; bootstrap aislado; verificación y cierre de ventana. Cambio/reinicio/UNKNOWN/actor relevante no controlado => STOP.
- Destino candidato ratificado: `$HOME/.nexo-continuity.json`; no creado y sin autorización de publicación. P01-G = RULE RATIFIED BY OWNER, no aprobación de instancia concreta.
- RE-01 IMPLEMENTED/EXERCISED; RE-02 IMPLEMENTED/EXERCISED IN TEMPORARY SCOPE; RE-03/RE-04 PARTIAL; RE-05 CLASSIFIED/PARTIAL; RE-06 PARTIAL/FAIL-CLOSED; RE-07 SOFTWARE CONTRACT IMPLEMENTED/CI-VERIFIED; RE-08 IMPLEMENTED/CI-VERIFIED; RE-09 PARTIAL/TRACEABLE.
- E2/E3 PARTIAL / NOT CLOSED; E4 NOT READY; `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; primera publicación, commissioning y efectos protegidos STOP; NCS M0 INCOMPLETO; PR #110 OPEN / DRAFT / NOT MERGED.
- Detalle y procedimiento: [NCS_NEXT_CHAT_2026-11-02_R1_INVENTORY_CLOSURE.md](HANDOFF/NCS_NEXT_CHAT_2026-11-02_R1_INVENTORY_CLOSURE.md).
- Solo documentación; sin cambios de runtime/tests/workflows/POCO y sin bootstrap/publicación.

---

## DELTA — BRECHA DE PREFLIGHT PREVIO A CONFIRMACIÓN Y CANDIDATO TÉCNICO RE-01/RE-02 (2026-11-02)

- Inspección estática de `continuity-service.mjs`, `continuity-store.mjs` y entrypoints: la API bootstrap existente valida raíz/ruta, canonicaliza raíz, rechaza symlinks en componentes padre, preserva no-overwrite y no devuelve owner.
- Brecha concreta: `bootstrapNexoContinuityStore()` devuelve el destino efectivo **después** de inicializar; no permite mostrar el destino y recibir aprobación humana antes de escribir. Un launcher que calcule el path por separado duplicaría la resolución y podría aprobar un destino distinto.
- Candidato documental: extraer un resolver compartido, preflight read-only para presentar la tupla y launcher M0 aislado/terminal; después de la confirmación, bootstrap vuelve a resolver y validar antes de escribir. No se debe usar el router normal `scripts/nexo.mjs` para mezclar bootstrap y operación.
- El preflight no reserva el destino ni demuestra que permanezca libre; lock cooperativo y `COPYFILE_EXCL` no eliminan TOCTOU ni exclusión de writers no cooperativos. Cualquier diferencia/UNKNOWN => STOP.
- Detalle actualizado en [NCS_M0_P01_G_CORE_CONTRACT_RECONCILIATION_RE01_RE02_2026-11-02.md](BUILD/NCS_M0_P01_G_CORE_CONTRACT_RECONCILIATION_RE01_RE02_2026-11-02.md), commit `06d60ec36991209aab7ec40b93f5fe6ae35767cf`.
- Sin implementación ni pruebas: requiere autorización técnica separada. RE-01/RE-02 siguen UNKNOWN / NOT CLOSED; E2/E3 PARTIAL; E4 NOT READY; raíz legítima PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; bootstrap/publicación STOP; NCS M0 INCOMPLETO.

---

## DELTA — RECONCILIACIÓN P01-G CON CORE Y REQUISITOS RE-01/RE-02 (2026-11-02)

- Contraste documental completado contra Constitution Authority Context, Genesis Trust Foundation, Bootstrap Composition y MASTER.
- El Constitution Authority Context no es reutilizable como autorización para bootstrap L: su contrato lo reserva para reconocer el régimen constitucional desde una base de confianza ya reconocida; la auditoría cerrada no encontró una ruta Core implementada que lo establezca. No crear un contexto falso ni aceptar metadata del caller como autoridad.
- P01-G ratificado es compatible solo como regla de autorización operacional humana para persistencia L no autoritativa. No establece Genesis Trust Foundation, ROOT_READY, autoridad constitucional ni efectos protegidos.
- La ratificación es regla de clase, no aprobación de una instancia concreta. Para cualquier operación futura se requiere confirmación humana posterior a la presentación del objeto, raíz, ruta relativa, destino efectivo, SHA, snapshot y ventana exactos; sin flag/token/campo de autocertificación del caller. Esta ceremonia depende del modelo ambiental R1 y no es autenticación criptográfica.
- RE-01 definido: launcher M0 único, identificable, manual/foreground, terminal, invoca solo la API dedicada, presenta la operación y termina sin owner ni flujo normal.
- RE-02 definido: raíz explícita + ruta relativa permitida; destino derivado una sola vez mediante la misma resolución de escritura y presentado exactamente; discrepancia/ambigüedad/estado previo/error => STOP/UNKNOWN.
- Evidencia y diseño registrados en [NCS_M0_P01_G_CORE_CONTRACT_RECONCILIATION_RE01_RE02_2026-11-02.md](BUILD/NCS_M0_P01_G_CORE_CONTRACT_RECONCILIATION_RE01_RE02_2026-11-02.md), commit `aa15256ddb65adc64f0b88619abdcc45c64751a6`.
- **Estado no elevado:** RE-01/RE-02 UNKNOWN / NOT CLOSED; E2/E3 PARTIAL / NOT CLOSED; E4 NOT READY; raíz legítima PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; bootstrap/publicación STOP; commissioning/efectos protegidos STOP; NCS M0 INCOMPLETO.
- Siguiente paso: preparar propuesta técnica concreta del launcher terminal y cálculo único de destino efectivo; presentar diff para autorización técnica separada. Sin runtime/tests/CI/dispositivo hasta autorización.

---

## DELTA — P01-G RATIFICADO POR EL PROPIETARIO; AUTORIZACIÓN NORMATIVA ACOTADA (2026-11-02)

- El propietario ratificó la regla P01-G: la primera creación de Continuity M0, clasificada L y no autoritativa, puede fundamentarse en autorización operacional humana explícita, única y acotada, separada de la autoridad constitucional.
- Alcance: una instancia, destino efectivo, SHA, snapshot y ventana concretos; invocación manual foreground/terminal; mostrar el destino efectivo antes de escribir; verificar precondiciones; terminar tras inicialización sin owner operacional ni continuación a Chronicle/admisión/dispatch.
- La autorización no se almacena dentro del objeto creado, no se deriva de su ausencia y no se convierte en credential/raíz. No establece ROOT_READY, autoridad constitucional, commissioning ni permiso para efectos protegidos.
- Condición de validez: Core debe admitir decisión humana externa como base normativa suficiente para persistencia local no autoritativa, y la frontera debe reconocerla sin caller self-assertion ni autoridad paralela. Si no puede demostrarse, STOP/UNKNOWN.
- **P01-G = RULE RATIFIED BY OWNER**. Esto no cierra RE-01/RE-02, E2/E3 ni E4; no autoriza implementación, tests/CI, bootstrap, publicación real ni cambios del dispositivo.
- Estado global sin cambio: `authorization: NOT_EVALUATED`; raíz legítima PENDING/UNKNOWN; E2/E3 PARTIAL / NOT CLOSED; E4 NOT READY; primera creación/commissioning/efectos protegidos STOP; NCS M0 INCOMPLETO.
- Siguiente trabajo documental finito: contrastar la regla ratificada con el contrato canónico de Core y congelar los requisitos RE-01/RE-02 (launcher identificable + raíz/destino efectivos). No inventar un flag ni una autoridad paralela.

---

## DELTA — P01-A=L CONSOLIDADO; P01-G REDUCIDO A UNA DECISIÓN NORMATIVA (2026-11-02)

- **P01-A = L** fue aprobado por el propietario el 2026-11-01: Continuity M0 es persistencia operacional local, con influencia acotada sobre el flujo de Nexo, sin establecer identidad/Constitución/autoridad constitucional ni conceder por sí misma permiso para efectos protegidos. Reemplaza el U histórico; no volver a preguntar ni reabrir la clasificación.
- La regla provisional de primera creación aprobada el 2026-10-28 sigue vigente: ausencia/código/éxito técnico no son permiso; propósito/clasificación, regla legítima y precondiciones verificables deben definirse; bootstrap separado; falta/ambigüedad => STOP/UNKNOWN.
- R1 y el criterio operacional delimitado E2/E3 fueron aceptados el 2026-11-02. La evidencia E2/E3 del POCO/Termux sigue PARTIAL / NOT CLOSED; no hay invocación M0 ni destino efectivo identificados.
- **P01-G sigue PENDING/UNKNOWN**, pero la brecha ya está acotada: decidir si la decisión expresa del propietario puede ser la fuente normativa para una inicialización local no autoritativa (sin autoridad constitucional) y cómo la frontera reconoce esa autorización sin caller self-assertion ni autoridad paralela. El Constitution Authority Context no debe ampliarse por analogía.
- RE-01/RE-02 UNKNOWN: falta launcher M0 dedicado y vínculo entre raíz explícita y destino efectivo. P01-B/B2 sigue C — NO SELECCIONAR TODAVÍA; P01-C/D OPEN/UNKNOWN; E4 NOT READY; raíz legítima PENDING/UNKNOWN.
- Expediente de brecha finita: [NCS_M0_P01_G_FINITE_REMAINING_RULE_AND_OWNER_DECISION_2026-11-02.md](BUILD/NCS_M0_P01_G_FINITE_REMAINING_RULE_AND_OWNER_DECISION_2026-11-02.md).
- Sin bootstrap, publicación real, commissioning ni efectos protegidos. `authorization: NOT_EVALUATED`; M0 INCOMPLETO. Solo documentación; no runtime/tests/CI ni cambios de dispositivo.

---

## DELTA — R1 RATIFICADO POR EL PROPIETARIO Y EVIDENCIA OPERACIONAL E2/E3 (2026-11-02)

- R1 pasa de propuesta a **ACCEPTED BY OWNER**. Se acepta la garantía operacional delimitada: propietario como único lanzador manual en una sesión interactiva Termux; ningún otro escritor autorizado durante la ventana; detección de actor relevante no controlado => STOP; riesgos residuales UNKNOWN explícitos; no se exige exclusión universal ni inventario exhaustivo de Android.
- El modelo excluye OS comprometido/root o privilegios equivalentes y procesos maliciosos con el mismo UID/dominio de confianza Termux. La ausencia de prueba universal negativa fuera del ámbito observable no bloquea por sí sola; detectar un actor relevante no controlado sí.
- Nueva evidencia Termux recibida el 2026-11-02: HOME/PREFIX privados con modo 0700 y rutas canónicas sin cambio; captura de procesos solo muestra shell Bash y no observa Node/Nexo; `jobs -l` vacío; perfiles inspeccionados sin referencias; `~/.termux/boot` ausente; Job Scheduler disponible pero `--pending` devuelve `No jobs found`; `termux-wake-lock` disponible; `sv`/servicios no disponibles en PATH; definiciones `ssh-agent`/ `sshd` presentes con marcador `down`, sin estado efectivo verificable; consulta de paquetes sin coincidencias, con visibilidad limitada.
- Evaluación: **E2 PARTIAL / NOT CLOSED; E3 PARTIAL / NOT CLOSED**. La evidencia es puntual y limitada; no acredita exclusión sostenida ni entorno admisible. No repetir el inventario genérico salvo cambio/contradicción.
- E4 NOT READY; RE-01/RE-02 UNKNOWN (launcher M0 dedicado y raíz/destino efectivo no definidos); P01-G PENDING/UNKNOWN; raíz legítima PENDING/UNKNOWN.
- Sin bootstrap, Continuity real, commissioning ni efectos protegidos. `authorization: NOT_EVALUATED`; primera publicación y efectos protegidos STOP; M0 INCOMPLETO.
- Expediente completo: [NCS_M0_TERMUX_R1_OWNER_ACCEPTANCE_AND_E2_E3_EVIDENCE_2026-11-02.md](BUILD/NCS_M0_TERMUX_R1_OWNER_ACCEPTANCE_AND_E2_E3_EVIDENCE_2026-11-02.md).
- Solo documentación; no runtime, tests, workflows, CI ni cambios del dispositivo.

---

## DELTA — GUARDAS DE PATH Y ARTEFACTOS TEMPORALES EN BOOTSTRAP (2026-11-01)

- Cambio de runtime y pruebas añadidas en `a19da46`, `834f77d` y `773d6fd`: el bootstrap rechaza symlink en la raíz explícita y en componentes de directorio relativos; canonicaliza la raíz efectiva; los nombres reservados `.tmp` / `.tmp-*` se tratan como ambiguos sin importar si son archivo, directorio o symlink.
- Pruebas negativas añadidas a `tests/nexo/continuity-contract.test.mjs`; **NOT YET EXECUTED** en estos commits. No declarar PASS ni proyectar el CI histórico de SHA `7a7f3ffa...`.
- Límite: las comprobaciones no eliminan TOCTOU ni excluyen writers no cooperativos. E2/E3 siguen UNKNOWN; E4 NOT READY; P01-G PENDING/UNKNOWN.
- Sin bootstrap real, sin creación de Continuity real, sin commissioning y sin efectos protegidos. `authorization: NOT_EVALUATED`; STOP; M0 INCOMPLETO.
- Detalle: [NCS_M0_BOOTSTRAP_PATH_AND_TEMP_ARTIFACT_GUARD_DELTA_2026-11-01.md](BUILD/NCS_M0_BOOTSTRAP_PATH_AND_TEMP_ARTIFACT_GUARD_DELTA_2026-11-01.md).

---

## DELTA — DECISIÓN DEL PROPIETARIO P01-A = L Y RECONCILIACIÓN ADVERSARIAL (2026-11-01)

- El propietario aprobó P01-A = **L**: Continuity M0 es persistencia operacional local con influencia acotada sobre el flujo de Nexo, sin establecer identidad, Constitución ni autoridad constitucional, y sin conceder por sí misma permiso para efectos protegidos.
- Esta decisión reemplaza la clasificación provisional U de P01-A. No convierte el store en dato inerte y no autoriza primera creación/publicación, commissioning ni efectos protegidos.
- Reconciliación del informe Qwen: su falta de acceso al HEAD actual no invalida evidencia previamente inspeccionada y ligada a SHA; tampoco permite proyectarla al HEAD actual sin verificar cambios. C1 tiene evidencia de API/fixtures y CI en SHA `7a7f3ffa56af116a4f7222d22ff7638c9b470f92`; C2–C4 conservan conclusiones estáticas acotadas, sin declarar cobertura universal.
- No se adoptan automáticamente cuotas/allowlists, hash chain, firma/attestation ni un workflow redundante como gates nuevos. Deben derivarse de una brecha concreta y falsable.
- P01-G permanece PENDING/UNKNOWN: falta cerrar objeto/ruta efectiva, estado previo/UNKNOWN, condiciones de primera escritura y exclusión verificable de escritores/launchers en la ventana concreta.
- P01-C/D OPEN/UNKNOWN; E2/E3 UNKNOWN; E4 NOT READY; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP; M0 INCOMPLETO.
- Detalle: [NCS_M0_P01_OWNER_DECISION_L_AND_QWEN_RECONCILIATION_2026-11-01.md](BUILD/NCS_M0_P01_OWNER_DECISION_L_AND_QWEN_RECONCILIATION_2026-11-01.md).
- Solo documentación; no runtime, tests, CI, bootstrap, Continuity real ni cambios del dispositivo.

---

## ANTECEDENTE SUPERADO — P01-A/P01-G: SEMÁNTICA OPERACIONAL DEL OBJETO CONTINUITY (2026-11-01)

> Esta nota conserva el análisis previo a la decisión del propietario P01-A = L. Su propuesta U y sus estados anteriores son históricos; prevalece el delta superior que registra L como DECIDED BY OWNER.

- Análisis incorporado en [NCS_M0_P01_CONTINUITY_OBJECT_AUTHORITY_SEMANTICS_DELTA_2026-11-01.md](BUILD/NCS_M0_P01_CONTINUITY_OBJECT_AUTHORITY_SEMANTICS_DELTA_2026-11-01.md), commit `dcaede387097e44d7304f5d149bbba2870a0141b`.
- Evidencia estática: Continuity contiene misiones, intentos, `doNotRepeat`, linaje de ejecuciones y `effectJournal`; afecta admisión, planificación, PREPARED y recuperación. No es dato inerte.
- En el código inspeccionado no establece una raíz/credencial constitucional ni evalúa autoridad de efectos: resultados relevantes mantienen `authorization: NOT_EVALUATED`, `redispatchAuthorized: false`; el owner no liquida efectos por una mera afirmación de resultado.
- Distinción propuesta para decisión del propietario: `L) podría significar persistencia operacional local con influencia acotada, pero sin establecer identidad/Constitución/autoridad ni permiso de efectos. Si `L) significa sin influencia operacional, el objeto no satisface esa definición.
- No se altera la elección previa del propietario `U` ni la decisión de mantener STOP. P01-A sigue U/OPEN/UNKNOWN; P01-G PENDING/UNKNOWN; primera creación STOP. La aprobación de la regla provisional no es autorización de escritura ni establece raíz legítima.

---

## DELTA — P01-B: SEPARACIÓN OPERACIONAL IMPLEMENTADA Y CI-VERIFICADA (2026-11-01)

- Reconciliación incorporada a [NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md](BUILD/NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md), commit `09c87f02edb3cf41baf8006476e26701ba26549c`.
- `bootstrapNexoContinuityStore()` acepta raíz/ruta relativa explícitas, no acepta `legacyMemory`, deriva el destino efectivo y devuelve resultado sin owner operacional. `continuity-contract.test.mjs` cubre esos límites y no-overwrite/preservación de estado ambiguo.
- `runNexoChronicleAppend()` bloquea `initializeContinuity: true` antes de abrir stores/admitir/ejecutar; `chronicle-runtime.test.mjs` y `entrypoint.test.mjs` verifican que no se creen stores ni se despache por la ruta combinada.
- Los cinco workflows CI y la suite local están registrados como PASS en SHA exacto `7a7f3ffa56af116a4f7222d22ff7638c9b470f92` en el handoff del 2026-11-01.
- **Límite:** esto demuestra la frontera de separación a nivel de API/fixtures y CI, no una invocación operacional de bootstrap en POCO ni la admisibilidad del entorno. RE-01/RE-02 siguen pendientes; P01-A/G, P01-C/D, P01-E/F y P01-H global siguen abiertos.
- Desambiguación obligatoria: P01-B de la matriz (separación operacional) tiene evidencia implementada/CI-verificada; B2/P01-B del Registro §10.6 conserva la decisión del propietario `C — NO SELECCIONAR TODAVÍA` sobre alternativa de aislamiento. No confundir ni sobrescribir una con otra.
- P-01 sigue OPEN/UNKNOWN; primera creación STOP; M0 INCOMPLETO; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; efectos protegidos STOP.

---

## DELTA — EVIDENCIA TERMUX EVALUADA CONTRA RE-01…RE-09 (2026-11-01)

- Nueva evidencia consolidada en [NCS_M0_TERMUX_E2_E3_OBSERVATION_DELTA_2026-11-01.md](BUILD/NCS_M0_TERMUX_E2_E3_OBSERVATION_DELTA_2026-11-01.md), commit `7af20f45fe6156784293485146d341295728a50a`.
- El checkout local quedó en `7dda703a`, limpio. `ps -A` mostró solo la shell y `ps` en esa captura; el formato previo `-o USER,...` no es compatible con el `ps` disponible.
- `$PREFIX/var/service` contiene definiciones `ssh-agent` y `sshd`; `sv/runsv/runsvdir` no están instalados, por lo que su estado efectivo no se pudo consultar. No se infiere que estén activos.
- `~/.termux/boot` no existe; `termux-job-scheduler --pending` informó `No jobs found`, aunque el scheduler está disponible; tres perfiles de shell revisados no contienen referencias relevantes. Todo ello es evidencia puntual/parcial, no prevención sostenida de nuevos lanzamientos.
- Evaluación exacta RE-01…RE-09 incorporada al delta. RE-03/RE-05/RE-07/RE-08/RE-09 tienen evidencia parcial; RE-01/RE-02/RE-04/RE-06 no están satisfechos o siguen UNKNOWN para una operación concreta. No declarar el entorno admisible.
- E2/E3 permanecen UNKNOWN; E4 NOT READY. P01-C/P01-D OPEN/UNKNOWN; P01-B no tiene PASS end-to-end; P01-A/P01-G PENDING/UNKNOWN; P01-E/P01-F/P01-H conservan estados previos.
- No repetir el inventario local de Termux ni el censo de callers. Siguiente trabajo: P01-A/G y P01-B sobre contratos existentes, sin bootstrap real ni creación de Continuity.

---

## DELTA — EVIDENCIA TERMUX Y LÍMITE ACTUAL DE WRITER/PATH (2026-11-01)

- Termux ya está **instalado y usado para pruebas locales** en el POCO; se corrige la nota previa que decía no presumir su instalación. El expediente actualizado es `BUILD/NCS_M0_POCO_TERMUX_RESTRICTED_EXECUTION_PROFILE_CANDIDATE_2026-11-01.md`.
- La inspección de código actual quedó registrada en `BUILD/NCS_M0_CONTINUITY_STORE_WRITER_AND_PATH_BOUNDARY_DELTA_2026-11-01.md`. El store concentra las escrituras Nexo examinadas y coordina participantes cooperativos; no excluye procesos que ignoren el lock ni resuelve symlink/path TOCTOU.
- La presencia de Termux, Node y tests PASS no acredita prevención de relanzamiento, inventario exhaustivo de writers ni control sostenido de la ventana. E2/E3 siguen UNKNOWN; E4 NOT READY.
- No repetir el inventario de callers ya registrado en P01/E3. No crear store real, no ejecutar bootstrap, no publicar Continuity ni efectos protegidos.
- P01-C/P01-D OPEN/UNKNOWN; P01-A/P01-G PENDING/UNKNOWN; D0/D1/D2/D3 OPEN; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; M0 INCOMPLETO.

---

## DELTA — HANDOFF DE CONTINUIDAD PUBLICADO (2026-11-01)

- Handoff operativo creado: [NCS_NEXT_CHAT_2026-11-01_CONTINUITY_STORE_CI_PASS.md](HANDOFF/NCS_NEXT_CHAT_2026-11-01_CONTINUITY_STORE_CI_PASS.md), commit `f0b090ac360ebdbd7e4e4b362c075b13b5691059`.
- Registra el cierre de la discrepancia de pruebas lock-aware con evidencia local y los cinco workflows CI PASS sobre SHA `7a7f3ffa56af116a4f7222d22ff7638c9b470f92`, además de los límites que mantienen M0 INCOMPLETO.
- La delta de validación técnica precedente se registró en el commit STATUS `caa0653a649eac676b34f81733e499147e2bfd7a`.
- Este commit es documental; no altera runtime, tests ni workflows. PR #110 sigue OPEN / DRAFT / NOT MERGED.

---

## DELTA — CONTINUITY STORE: LOCK-AWARE READS, TERMUX COPYFILE_EXCL Y CI PASS (2026-11-01)

### SHA y cambios
- Rama: `ncs-lumina-decoupling-2026-10-29`; PR #110 continúa OPEN / DRAFT / NOT MERGED.
- SHA de código validado: `7a7f3ffa56af116a4f7222d22ff7638c9b470f92`.
- El commit `38990a7a` sustituyó la publicación por hardlink en `src/nexo/core/continuity-store.mjs` por `copyFile(..., COPYFILE_EXCL)`, que conserva no-overwrite en Termux, donde `fs.link` devolvió EACCES. `loadCurrent()` adquiere el lock del store para coordinar lectores cooperativos con la publicación.
- El commit `7a7f3ffa` modifica solo `tests/nexo/continuity-store.test.mjs`: alinea las expectativas con la semántica lock-aware. Bajo lock stale/live o release bloqueado, las pruebas ya no esperan una lectura que ignore el lock; verifican el error de lock o leen bytes crudos solo como observación de fixture. No modifica runtime.
- Merge local fast-forward confirmado por el propietario; HEAD y FETCH_HEAD coincidían en `7a7f3ffa`; `git status --short` vacío.

### Evidencia local exacta
- `node tests/nexo/continuity-store.test.mjs`: PASS, ejecutado dos veces en el SHA `7a7f3ffa`.
- `npm test`: PASS completo en el mismo SHA; el proceso llegó al prompt sin errores. Últimas pruebas observadas: Continuity service options input guard y Open Loops bounded read-only projection/privacy/UNKNOWN linkage.

### Evidencia CI exacta — los cinco workflows SUCCESS en el SHA indicado
- [Nexo — bounded mission admission and restart continuity](https://github.com/snowdenxrp/aldea-ia/actions/runs/41362046792) — SUCCESS.
- [Nexo M0 — integrated acceptance regression](https://github.com/snowdenxrp/aldea-ia/actions/runs/41362046788) — SUCCESS.
- [NCS Lúmina Decoupling Validation](https://github.com/snowdenxrp/aldea-ia/actions/runs/41362046842) — SUCCESS.
- [Nexo — STEP 4 semantic validation](https://github.com/snowdenxrp/aldea-ia/actions/runs/41362046791) — SUCCESS.
- [Nexo — STEP 5 outcome classification](https://github.com/snowdenxrp/aldea-ia/actions/runs/41362046808) — SUCCESS.
- Los cinco registros devuelven `head_sha=7a7f3ffa56af116a4f7222d22ff7638c9b470f92`, `status=completed`, `conclusion=success`.

### Límites y estado que NO cambian
- `COPYFILE_EXCL` protege frente a reemplazo de destino existente, pero no ofrece publicación atómica visible a lectores externos que no cooperen con el mismo lock. No se afirma fsync, durabilidad ante pérdida de energía, protección frente a escritores arbitrarios/no cooperativos ni cierre de TOCTOU global.
- El hardlink no está disponible en el entorno Termux probado (EACCES). La prueba de APIs filesystem no autoriza symlink como sustituto; no se selecciona symlink por su riesgo de resolución/escape de ruta.
- Evidencia Termux/Node disponible y pruebas ejecutadas en Termux no demuestran exclusión de todos los writers/launchers ni el control del entorno de primera publicación. E2/E3 permanecen UNKNOWN; E4 NOT READY.
- No se ejecutó bootstrap real, primera creación/publicación de Continuity, ni efectos protegidos. No se creó una Continuity operacional.
- PR #110 sigue OPEN / DRAFT / NOT MERGED; no se fusionó.
- Estado global: **NCS M0 INCOMPLETO**. D0/D1/D2/D3 y los pendientes FB/P-01/P-05 permanecen según sus registros; raíz legítima PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; `ROOT_READY` no habilitado; primera publicación y efectos protegidos STOP.
- Esta delta registra PASS de implementación/pruebas/CI en un SHA; no declara cierre global de M0 ni altera autoridad operacional.

---

## DELTA — CANDIDATO CONCRETO PARA E2/E3 DEL POCO (2026-11-01)

- Se creó el perfil `BUILD/NCS_M0_POCO_TERMUX_RESTRICTED_EXECUTION_PROFILE_CANDIDATE_2026-11-01.md`.
- Recomendación técnica: evaluar Termux + Node.js, invocación manual en primer plano y destino dentro del sandbox privado de Termux. No es una selección ratificada ni prueba del entorno.
- Se reutiliza el objetivo ya identificado: POCO X7 Pro / Android. El último estado registrado indicaba que Nexo M1 estaba instalada; el mecanismo M0 de lanzamiento seguía sin configurar/verificar. No se presume que Termux esté instalado ahora.
- Precondiciones propuestas: sin Termux:Boot/Widget/Float, servicios, jobs, cron, Tasker ni relanzadores; sin procesos/sesiones adicionales; destino privado no compartido con M1; Verified Boot green, bootloader bloqueado y ausencia de root; entrypoint dedicado que termine antes de cualquier admisión o efecto.
- E2 y E3 permanecen UNKNOWN hasta obtener evidencia del dispositivo y del modo de lanzamiento real. E4 NOT READY.
- No se instalaron herramientas, no se ejecutaron comandos del POCO, no se seleccionó ruta real, no se creó Continuity y no se ejecutó bootstrap.
- Próximo paso: confirmar el estado actual de Termux en el POCO y, si no está instalado, preparar su instalación oficial antes de recopilar evidencia E2/E3. La instalación no se declara realizada ni se infiere de la autorización técnica.

Gates: M0 INCOMPLETO; raíz legítima PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; `ROOT_READY` no habilitado; primera publicación y efectos protegidos STOP.

---

## DELTA — FRONTERA NEXO/LÚMINA IMPLEMENTADA Y VALIDADA; SIGUIENTE BLOQUE M0 (2026-11-01)

### Autorización y estado del trabajo

- Se aplica la autorización del propietario del 2026-11-01 para cambios técnicos, pruebas y CI necesarios para terminar M0. `D1-IMPLEMENTATION` queda **AUTORIZADA PARA EL TRABAJO TÉCNICO M0**; esto no cambia `authorization: NOT_EVALUATED` como gate de autoridad operacional.
- Rama: `ncs-lumina-decoupling-2026-10-29`; PR [#110](https://github.com/snowdenxrp/aldea-ia/pull/110) sigue OPEN / DRAFT / NOT MERGED.
- HEAD actual de trabajo: `b83534356bac4f398b6d25ff29f4564da0b7cff9`.

### Implementación observada

1. El protocolo genérico de efectos vive en `src/shared/effect-adapter.mjs`; `src/nexo/effect-adapter.js` conserva la API Nexo como re-export. Nexo y Lúmina no importan entre sí para usar esta implementación neutral.
2. `src/lumina/simulation-adapter.mjs` importa la capa compartida, conserva `luminaSimulationRevision` y mantiene `luminaEffectJournal` dentro del objeto de simulación. Ya no acepta journal externo ni callback de persistencia inyectado.
3. `src/lumina/runtime-bridge.mjs` quedó como módulo retirado sin exports. Se eliminaron sus pruebas de integración con memoria/journal Nexo; las pruebas propias del runtime Nexo permanecen.
4. `scripts/nexo-repair-protocol.mjs`, preparación, settlement y verificación ya no importan directamente `src/lumina` ni `scripts/simulate.mjs`. Sus capacidades de lectura/escritura del estado de simulación y su adaptador se inyectan desde un composition helper exclusivo de tests; las entrypoints públicas siguen bloqueadas por Option A.
5. El guard recorre como raíces independientes todos los módulos `src/nexo`, `scripts/nexo*.mjs` y `src/lumina`. Detecta dependencias estáticas relativas hacia el otro dominio y hacia los launchers Lúmina.
6. `tests/nexo/assistants-runtime-cli.test.mjs` verifica que el launcher Lúmina no invoque Nexo ni cree Continuity, incluso con el antiguo flag de reparación; la memoria Nexo heredada se conserva como dato opaco sin reescritura.

### Evidencia CI ligada a SHA

- HEAD `b83534356bac4f398b6d25ff29f4564da0b7cff9`:
  - [NCS Lúmina Decoupling Validation](https://github.com/snowdenxrp/aldea-ia/actions/runs/41281318585) — SUCCESS; regresión focalizada y suite completa `npm test`.
  - [Nexo M0 — repair settlement crash cuts](https://github.com/snowdenxrp/aldea-ia/actions/runs/41281318605) — SUCCESS.
  - [STEP 4 semantic validation](https://github.com/snowdenxrp/aldea-ia/actions/runs/41281318589) — SUCCESS.
  - [STEP 5 outcome classification](https://github.com/snowdenxrp/aldea-ia/actions/runs/41281318630) — SUCCESS.
- SHA `c5a4b9520014003c6cde20fbad98e0d53c27a039`:
  - [Nexo M0 — integrated acceptance regression](https://github.com/snowdenxrp/aldea-ia/actions/runs/41281084398) — SUCCESS; los seis grupos del job, incluidos Continuity, Chronicle, crash cuts/owner recovery y verificación, finalizaron correctamente.
- SHA `00441baa5ef844ea4c0f0bdcf6ca091544af38ba`:
  - [Nexo M0 — effect and settlement contract regressions](https://github.com/snowdenxrp/aldea-ia/actions/runs/41280959645) — SUCCESS.
- No atribuir el SANY PASS anterior del SHA `36c4d119...` al HEAD actual; no se modificó el modelo TLA en este bloque.

### Alcance exacto del cierre parcial

- **PASS:** desacoplamiento estático Nexo/Lúmina en los grafos fuente inspeccionados por el guard; adaptador de simulación con journal propio y sin callback externo; pruebas de launcher; suite completa y workflows indicados.
- **No equivale a:** aislamiento absoluto frente a imports dinámicos computados/aliases no relativos, garantía de filesystem, autoridad de raíz, exclusión ambiental de todos los writers, bootstrap real ni efectos protegidos.
- No se ejecutaron comandos en el POCO, instalaciones, primera publicación de Continuity ni commissioning.

### Siguiente bloque de cierre M0

- Retomar la ruta ya documentada de FB-01/FB-03/FB-04 y P-01: legitimidad de raíz y aplicabilidad del destino real, más evidencia E2/E3 del mecanismo de lanzamiento y control de writers del POCO X7 Pro.
- Reutilizar `NCS_M0_POCO_E2_E3_EVIDENCE_GAP_2026-10-29.md` y el protocolo D3; no repetir censos ni auditorías cerradas.
- E2/E3 siguen UNKNOWN; E4 NOT READY; P-01 y P01-B siguen OPEN/UNKNOWN; P-05 no ratificada; D0–D3 continúan abiertos según sus registros.
- `authorization: NOT_EVALUATED`; raíz legítima PENDING/UNKNOWN; `ROOT_READY` no habilitado; primera publicación y efectos protegidos STOP. **NCS M0 sigue INCOMPLETO.**

---

## DELTA — AUTORIZACIÓN DEL PROPIETARIO PARA CIERRE TÉCNICO NCS M0 (2026-11-01)

El propietario autorizó expresamente: “Queda autorizado todo lo que sea para terminar M0”.

### Alcance de la autorización

- Quedan autorizados los cambios necesarios de implementación en runtime, contratos, entrypoints, adaptadores, pruebas, guardas, workflows de CI y documentación para cerrar los criterios de salida NCS M0.
- Quedan autorizadas la ejecución de pruebas automatizadas, validaciones locales disponibles y workflows/CI necesarios para obtener evidencia ligada al SHA exacto.
- Queda autorizado continuar y corregir PR #110 y otros cambios acotados de la rama M0, preservando historial, migraciones legacy y trazabilidad.
- No se requiere pedir una autorización repetida para cada decisión técnica ordinaria dentro del alcance M0. Las decisiones de autoridad/propietario siguen reservadas al propietario.

### Límites que esta autorización NO modifica

- No establece por sí misma una raíz criptográfica legítima ni cambia su estado PENDING/UNKNOWN.
- No convierte authorization: NOT_EVALUATED en una autorización operacional ni habilita ROOT_READY.
- No autoriza a inferir una ceremonia de génesis, seleccionar hardware/clave, inventar una identidad raíz, ni declarar válida una raíz no demostrada.
- No se considera evidencia de que el entorno POCO X7 Pro/Android esté configurado, que E2/E3 estén resueltos, ni que los escritores/relanzadores relevantes estén excluidos.
- No equivale a ejecutar la primera publicación real de Continuity ni efectos protegidos. Esas operaciones continúan sujetas a sus precondiciones verificables y al estado de autoridad correspondiente.
- No se harán cambios destructivos ni se eliminará el comportamiento de migración legacy por conveniencia.

### Directiva de ejecución

1. Continuar desde el HEAD actual de PR #110 y la ruta M0 ya documentada; no repetir auditorías cerradas.
2. Resolver la frontera Lúmina/Nexo en el alcance ya identificado y añadir pruebas negativas que impidan su regresión.
3. Reconciliar los cambios con los gates FB-01…FB-07, D0…D3 y P-01/P-05; no declarar cierres por documentación o inferencia.
4. Ejecutar las pruebas pertinentes y CI especializado sobre cada SHA candidato; registrar SHA, workflow, run y resultado exacto.
5. Mantener UNKNOWN-STOP: cualquier condición de raíz, entorno, escritor o resultado no demostrada permanece UNKNOWN/BLOCKED.
6. Actualizar este STATUS y el handoff canónico después de cada bloque verificable.

**Estado al emitir esta delta:** PR #110 OPEN / DRAFT / NOT MERGED; HEAD e5add4d3984e5d4d02b5fc657bf174b197d124e2. La autorización amplía el permiso de trabajo técnico, no la evidencia ni el estado operacional. NCS M0 sigue INCOMPLETO hasta satisfacer y demostrar todos sus criterios de salida.

---
## DELTA — GUARD DE GRAFO: ROOTS NEXO CLASIFICADAS Y REGRESIÓN PASS (2026-10-31)

- Se corrigió el hallazgo de cobertura: `tests/nexo/m0-import-graph-guard.test.mjs` ahora descubre todos los archivos `scripts/nexo*.mjs` presentes y compara el inventario real con cuatro categorías explícitas: roots de producto, wrappers de reparación gated, módulos internos de reparación y gate utility. Un nuevo archivo `scripts/nexo*.mjs` sin clasificar hace fallar la prueba.
- Se añadieron como roots Nexo `scripts/nexo-continuity.mjs` y `scripts/nexo-runtime-session.mjs`, además de `scripts/nexo.mjs` y `scripts/nexo-chronicle-session.mjs`. Los roots Lúmina siguen siendo `scripts/assistants.mjs` y `scripts/simulate.mjs`.
- Los tres wrappers públicos de reparación tienen una política propia: solo pueden importar el gate y el protocolo interno; la prueba conductual separada verifica que el gate se ejecuta antes de leer argumentos/dependencias.
- SHA exacto probado: `4f76e5d4879109bdb75c2f84504e9bff42624b71`. Workflow [NCS Lúmina Decoupling Validation](https://github.com/snowdenxrp/aldea-ia/actions/runs/41270387003) — **SUCCESS**; pasos de regresión focalizada y suite completa `npm test` completados. En el mismo SHA, STEP 4 y STEP 5 también reportaron SUCCESS: [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/41270386955), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/41270386968). Los workflows M0 core contracts y SANY del SHA anterior `36c4d119...` no se atribuyen a este SHA nuevo.
- Límite residual del guard: recorre imports/reexports y `import()` con specifier literal y dependencias relativas resolubles; no prueba imports dinámicos computados ni aliases no relativos. La clasificación completa se refiere a los módulos `scripts/nexo*.mjs` del árbol actual, no a todo módulo futuro fuera de ese patrón.
- PR #110 sigue OPEN / DRAFT / NOT MERGED. El commit documental posterior al CI del SHA `0a48acae...` y esta corrección de código quedan en la misma rama; el HEAD de código validado es el SHA indicado arriba.
- Estado global sin cambio: **NCS M0 INCOMPLETO**; `authorization: NOT_EVALUATED`; raíz PENDING/UNKNOWN; primera publicación y efectos protegidos STOP. Esta mejora del guard no cierra gates de bootstrap, autoridad ni Continuity.

---

## DELTA — REVISIÓN ACOTADA DEL GUARD DE GRAFO: COBERTURA DE ROOTS NO EXHAUSTIVA (2026-10-31)

- Revisión del diff de PR #110 posterior al CI PASS: el test `tests/nexo/m0-import-graph-guard.test.mjs` recorre imports relativos estáticamente resolubles desde cinco roots declaradas. La política funciona para esas roots en el SHA de código `36c4d1191ba9b5d670e18799f8fe7ca475c1855d`.
- Hallazgo: `classifiedRoots.size === productRoots.length` solo detecta duplicados dentro de la lista; **no demuestra que el inventario de roots esté completo** ni detecta automáticamente un nuevo entrypoint Nexo/Lúmina no clasificado. El scanner tampoco resuelve imports computados ni aliases no relativos. Por tanto, el guard no debe describirse como cobertura exhaustiva del grafo de producto.
- Este hallazgo **no invalida** los tres workflows PASS del SHA `36c4d1191ba9b5d670e18799f8fe7ca475c1855d`; limita la conclusión a las cinco roots y dependencias relativas resolubles cubiertas por el test.
- El commit `0a48acae9a640b6218d8f18e8e921fc3ee77cbc9` solo actualizó este STATUS. No hay workflows asociados a ese commit documental; no atribuirle CI nuevo. PR #110 sigue OPEN / DRAFT / NOT MERGED.
- Próxima corrección técnica acotada: hacer que el test descubra o inventarie explícitamente todos los entrypoints ejecutables del producto, clasifique también los wrappers/gates internos que deben permanecer accesibles, y falle ante roots nuevas sin política. Mantener separados los grafos Nexo y Lúmina y declarar los límites de resolución de imports. Después ejecutar CI sobre el nuevo SHA.
- Estado global sin cambio: **NCS M0 INCOMPLETO**; `authorization: NOT_EVALUATED`; raíz PENDING/UNKNOWN; primera publicación y efectos protegidos STOP. No se amplía autoridad ni se fusiona PR.

---

## DELTA — EXCLUSIÓN DE EFECTOS LÚMINA EN NCS M0: IMPLEMENTACIÓN Y CI PASS (2026-10-31)

- Rama de trabajo: `ncs-lumina-decoupling-2026-10-29`; PR [#110](https://github.com/snowdenxrp/aldea-ia/pull/110), base `ncs-clean-architecture`; HEAD exacto validado: `36c4d1191ba9b5d670e18799f8fe7ca475c1855d`.
- PR #110 permanece **OPEN / DRAFT / NOT MERGED**. Esta delta registra cambios dentro de esa rama; no promueve ni fusiona el PR.
- Implementación: se añadió `scripts/nexo-m0-gate.mjs`; las APIs públicas `runNexoRepairSession`, `runNexoRepairOnce` y `dispatchPreparedRepair` devuelven bloqueo `NEXO_M0_OPTION_A_EFFECT_EXCLUDED` antes de acceder a argumentos/dependencias. La ruta `runNexoRuntimeRepairSession` conserva su gate preexistente.
- El protocolo operativo de reparación quedó separado en `scripts/nexo-repair-protocol.mjs` para conservar pruebas del protocolo. Las pruebas internas ahora importan ese módulo directamente; esto no lo convierte en una frontera de seguridad contra cualquier importador con acceso al repositorio.
- Se trasladaron `executeLuminaNexoStep` a `src/lumina/runtime-bridge.mjs` y el adaptador a `src/lumina/simulation-adapter.mjs`; `src/nexo/runtime.js` deja de importar el adaptador y de exportar el puente Lúmina. Se eliminó `src/nexo/simulation-adapter.js`.
- Se añadieron `tests/nexo/m0-effect-exclusion.test.mjs` y `tests/nexo/m0-import-graph-guard.test.mjs`; se migraron las pruebas de protocolo/runtime/adaptador afectadas y se registraron en `npm test`.
- **CI PASS ligado al HEAD exacto anterior**:
  - [Nexo — M0 non-authority core contracts](https://github.com/snowdenxrp/aldea-ia/actions/runs/41270005016) — SUCCESS.
  - [Nexo AB104.598 TLA SANY Gate](https://github.com/snowdenxrp/aldea-ia/actions/runs/41270005019) — SUCCESS.
  - [NCS Lúmina Decoupling Validation](https://github.com/snowdenxrp/aldea-ia/actions/runs/41270005046) — SUCCESS; el job completó regresión focalizada y suite completa del repositorio.
- **Alcance de lo demostrado:** las tres API públicas bloqueadas no leen los argumentos instrumentados ni tocan dependencias en las pruebas; las pruebas de protocolo preservan el flujo interno; el grafo recursivo de los entrypoints de producto clasificados satisface las políticas declaradas. No se afirma aislamiento frente a código arbitrario que importe directamente el módulo de protocolo, ni frente a adaptadores genéricos compuestos externamente.
- **No demostrado / no incluido:** aislamiento absoluto de módulos, eliminación de todo vocabulario/acción Lúmina del dominio Nexo, seguridad frente a cualquier importador, autoridad de raíz, exclusión de escritores Continuity, TOCTOU, entorno operativo POCO, bootstrap real o efectos protegidos.
- **Estado global sin cambio:** NCS M0 **INCOMPLETO**; gates D0/D1/D2/D3 y los pendientes ambientales/de raíz continúan según sus estados canónicos; `authorization: NOT_EVALUATED`; raíz legítima PENDING/UNKNOWN; primera publicación y efectos protegidos STOP. CI PASS de esta rama no cierra esos gates.
- **Siguiente paso:** revisión independiente y acotada del diff de PR #110 contra la base, en especial de los nuevos módulos y el guard de grafo. No repetir el inventario previo. Resolver cualquier hallazgo concreto y volver a ejecutar CI sobre el SHA resultante. No fusionar ni declarar M0 cerrado por esta validación.

---

## DELTA — FB-01 CONTRATO DE BOOTSTRAP VALIDADO; GATE AMBIENTAL AÚN ABIERTO (2026-10-29)

- En el SHA de código `86e73525f8c63e143b5860d77f0d191e54213976`, el workflow integrado M0 pasó los tests de contrato/store de Continuity y el test de migración legacy. Evidencia: [integrated acceptance regression](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618309), [bounded admission/restart](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618189).
- Esto valida el contrato automatizado de la API dedicada presente en `src/nexo/core/continuity-service.mjs`: root absoluto + ruta relativa, destino derivado, rechazo de `legacyMemory`, no devolución de owner y stops de preflight probados. No se ejecutó bootstrap real.
- **FB-01 no se cierra globalmente:** legitimidad de la raíz y aplicabilidad de la raíz/destino reales siguen PENDING/UNKNOWN. La carrera TOCTOU del preflight y la exclusión frente a writers no cooperativos tampoco están resueltas; permanecen FB-03/FB-04 OPEN/UNKNOWN.
- Próxima ruta: no volver a auditar el contrato ni repetir los tests ya pasados; avanzar con la evidencia ambiental E2/E3 y la decisión explícita sobre raíz/entorno restringido. Termux + Node.js sigue siendo candidato, no instalación ni entorno demostrado.
- Sin comandos del POCO, instalaciones, bootstrap real ni efectos protegidos. Global **M0 INCOMPLETO**; E2/E3 UNKNOWN; E4 NOT READY; `authorization: NOT_EVALUATED`; primera publicación STOP.

---

## DELTA — FB-02 CERRADO CON EVIDENCIA CI Y REVISIÓN DEL LÍMITE PÚBLICO (2026-10-29)

- **FB-02: PASS / CERRADO** para el alcance “no combinar inicialización de Continuity y operación Chronicle en una misma invocación”.
- SHA de código probado: `86e73525f8c63e143b5860d77f0d191e54213976`. La revisión confirmó que `runNexoChronicleAppend` valida la forma de entrada y aplica el guard antes de validar/abrir stores o ejecutar el flujo; el wrapper `scripts/nexo-chronicle-session.mjs` solo pasa opciones a esa API; `tests/nexo/entrypoint.test.mjs` comprueba tanto el CLI como la llamada directa a la API y el código de bloqueo.
- Evidencia PASS, todo en el SHA probado: [integrated acceptance regression](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618309), [Chronicle native vertical](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618133), [bounded mission admission/restart](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618189), [deterministic persistence](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618328), [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618177), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618334).
- El código de runtime probado no cambió después del SHA validado; los commits posteriores son actualizaciones documentales. La migración legacy se preserva. No se conectó el bootstrap dedicado a un launcher.
- **No confundir este cierre con FB-01 ni con el cierre de M0:** FB-01 sigue OPEN/UNKNOWN; TOCTOU/exclusión de escritores no quedan demostrados por FB-02; FB-03/FB-04 OPEN/UNKNOWN; FB-06/FB-07 OPEN; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; E4 NOT READY; `authorization: NOT_EVALUATED`; primera publicación operacional y efectos protegidos STOP. Global **M0 INCOMPLETO**.
- No se ejecutaron bootstrap real, comandos del POCO, instalaciones ni efectos protegidos.

---

## DELTA — FB-02 VALIDACIÓN CI PASS CON SHA EXACTO (2026-10-29)

- SHA validado: `86e73525f8c63e143b5860d77f0d191e54213976` (rama `ncs-clean-architecture`).
- Workflow integrado **PASS**: [Nexo M0 — integrated acceptance regression](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618309). Los cinco pasos del job terminaron en success: Continuity, reconstrucción/transición protegida, Chronicle/runtime/entrypoints, crash cuts/owner recovery y verificación/clasificación.
- Workflows especializados también **PASS en el mismo SHA**: [Chronicle native vertical](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618133), [bounded mission admission and restart continuity](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618189), [deterministic persistence](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618328), [STEP 4 semantic validation](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618177), [STEP 5 outcome classification](https://github.com/snowdenxrp/aldea-ia/actions/runs/40940618334).
- La ejecución reveló fixtures antiguos que aún esperaban bootstrap combinado + append en una invocación. Se corrigieron para exigir bloqueo de FB-02 y para inicializar Continuity de forma independiente en los casos normales; se conserva la migración legacy. Los tests de entrada/recursos ahora verifican no-dispatch y ausencia de escritura de misión en entradas bloqueadas.
- Commits de corrección de fixtures/runtime: `0d5b29169d7c4a4bd6055d44eb8e4991b2f07f6c`, `851cc7ec794a5fb2fac2dcae852c182a6fb67051`, `6e32bcfb15c460e3a27088f7dd411ef78ec861f6`, `de22a7c91bbfa2014b7d651432263306e53ded0c`, `86e73525f8c63e143b5860d77f0d191e54213976`.
- **Clasificación:** evidencia de pruebas y CI para FB-02 = PASS en el SHA indicado. No se cierra automáticamente FB-01 ni otros gates. FB-02 permanece abierto solo hasta completar la revisión final de su contrato/callers y registrar el cierre formal; no hay evidencia de resolución de TOCTOU/exclusión de escritores.
- Sin ejecución de bootstrap real, comandos del POCO, instalaciones ni efectos protegidos. Sin publicación operacional. Estado global **M0 INCOMPLETO**; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; E4 NOT READY; `authorization: NOT_EVALUATED`; efectos protegidos STOP.

---

## DELTA — HANDOFF COMPLETO DE CONTINUIDAD M0 (2026-10-29)

- Handoff preparado para relevo de chat: [NCS_NEXT_CHAT_2026-10-29_COMPLETE_M0_CONTINUITY.md](HANDOFF/NCS_NEXT_CHAT_2026-10-29_COMPLETE_M0_CONTINUITY.md), commit `49b33424697f3878fd6ba4b30bb6a508879e0a70`.
- Punto de continuación: revisión acotada del cambio FB-02 y sus fixtures; no repetir el mapa estático del bypass ni auditorías ya documentadas.
- FB-02 runtime commit `96f2095b76499eea5457443887ad4288380a51f3`; test commit `0750fe48d7d3df336c09c6a003b806416887ec95`. Tests/CI no ejecutados; cambios aún no validados.
- Gates preservados: **M0 INCOMPLETO**; FB-01/FB-02 OPEN/UNKNOWN hasta evidencia; FB-03/FB-04 OPEN/UNKNOWN; P-01 OPEN/UNKNOWN; P01-B=C — NO SELECCIONAR TODAVÍA; P-05 NO RATIFICADA; D0–D3 OPEN; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; E4 NOT READY; `authorization: NOT_EVALUATED`; primera publicación real y efectos protegidos STOP.

---

## DELTA — FB-02: BLOQUEO DE BOOTSTRAP + OPERACIÓN EN LA MISMA INVOCACIÓN (2026-10-29)

- Cambio autorizado por el propietario: `src/nexo/application/chronicle-append.mjs` bloquea `initializeContinuity: true` antes de abrir stores, inicializar, admitir misión o ejecutar pasos, con `NEXO_M0_CONTINUITY_BOOTSTRAP_OPERATION_SEPARATION_REQUIRED`.
- La protección está en el caso de uso público, no solo en el wrapper CLI. Se añadieron pruebas al archivo `tests/nexo/entrypoint.test.mjs` para CLI/API directa y ausencia de escrituras; los fixtures normales preparan Continuity y Chronicle por separado.
- Runtime commit: `96f2095b76499eea5457443887ad4288380a51f3`. Pruebas CLI/API directa: `d154cf257a54c288c55ac2cc5ea49266fba986e5`; ajuste de import del fixture: `0750fe48d7d3df336c09c6a003b806416887ec95`. Handoff actualizado: [NCS_NEXT_CHAT_2026-10-29_FB02_SEPARATE_BOOTSTRAP_OPERATION.md](HANDOFF/NCS_NEXT_CHAT_2026-10-29_FB02_SEPARATE_BOOTSTRAP_OPERATION.md), commit `d07b2f001ca3a19c32cf0ee3a9e15a3b0c329e07`.
- No se ejecutaron pruebas ni CI/Actions, no se ejecutó bootstrap real ni comandos del POCO. Revisión estática de diffs realizada; estado de checks consultado para `0750fe48d7d3df336c09c6a003b806416887ec95` sin checks reportados. Esto no es PASS. El código es candidato implementado, no validado.
- Se preservó la ruta de migración legacy y no se conectó el bootstrap dedicado a un launcher. El guard no resuelve la carrera TOCTOU ni prueba exclusión de escritores.
- Gates: **M0 INCOMPLETO**; FB-02 sigue OPEN/UNKNOWN hasta PASS validado; FB-01 pendiente de validación; FB-03/FB-04 OPEN/UNKNOWN; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; E4 NOT READY; `authorization: NOT_EVALUATED`; publicación real y efectos protegidos STOP.

---

## DELTA — RUTA MÍNIMA DE CIERRE M0 SIN REPETIR AUDITORÍAS (2026-10-29)

- Nuevo artefacto: [NCS_M0_MINIMAL_CLOSURE_ROUTE_2026-10-29.md](BUILD/NCS_M0_MINIMAL_CLOSURE_ROUTE_2026-10-29.md), commit `23cab15454c5a73b725303f2d0ad04de8170db24`.
- Reutiliza la trazabilidad NC-01/NC-02, el mapa estático de no-bypass y la brecha E2/E3 ya documentados. No se repitió el censo de código ni la auditoría de legacy/persistencia.
- Ordena la ruta de cierre por FB-01 → FB-02 → FB-03/FB-04 → FB-05 → FB-06/FB-07, separando trabajo técnico, decisión del propietario y evidencia de ejecución. No afirma que ningún gate esté cerrado.
- Sin cambios ejecutables: no runtime/tests/workflows modificados; no tests, CI/Actions, comandos del POCO, bootstrap real ni efectos protegidos.
- Gates preservados: **M0 INCOMPLETO**; FB-01/FB-02 OPEN/UNKNOWN; FB-03/FB-04 OPEN/UNKNOWN; FB-06/FB-07 OPEN; P01-B=C — NO SELECCIONAR TODAVÍA; P-05 NO RATIFICADA; D0–D3 OPEN; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; E4 NOT READY; `authorization: NOT_EVALUATED`; primera creación operativa y efectos protegidos STOP.

---

## DELTA — BRECHA E2/E3 DEL POCO ACOTADA SIN REPETIR EL CENSO (2026-10-29)

- Nuevo artefacto: [NCS_M0_POCO_E2_E3_EVIDENCE_GAP_2026-10-29.md](BUILD/NCS_M0_POCO_E2_E3_EVIDENCE_GAP_2026-10-29.md), commit `b839cb44d6c44d5548305de1c25d0ab25b46b2e1`.
- Reutiliza los datos ya conocidos: POCO X7 Pro/Android es el destino previsto; la app Nexo M1 instalada no demuestra ser lanzador del bootstrap M0; el mecanismo de lanzamiento del bootstrap sigue sin configurar/verificar.
- E2 sigue UNKNOWN porque no hay evidencia de control que detenga todos los writers/launchers e impida relanzamientos durante toda la ventana. E3 sigue UNKNOWN porque no se ha establecido qué entrypoints del repositorio están instalados/invocables en el POCO ni cuál es el modo real de lanzamiento. Observaciones previas de procesos/paquetes fueron parciales y no se elevan a prueba.
- La brecha concreta ya no es otro censo de código: falta identificar el mecanismo de lanzamiento real, su capacidad de relanzamiento, el control para bloquearlo y la evidencia observable de que permanece activo. No ejecutar comandos del dispositivo ni instalar/configurar software para resolverlo sin autorización específica.
- Gates sin cambio: **M0 INCOMPLETO**; E2/E3 UNKNOWN; E4 NOT READY; FB-01/FB-02 OPEN/UNKNOWN; P01-B=C — NO SELECCIONAR TODAVÍA; P-05 NO RATIFICADA; D0–D3 OPEN; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP.

---

## DELTA — CRITERIO NEGATIVO NC-01/NC-02 PARA NO-CONTINUATION (2026-10-29)

- Trazabilidad actualizada: [NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md](BUILD/NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md), criterio NC-01/NC-02.
- La brecha FB-01/FB-02 permanece: el grafo estático previamente registrado demuestra una ruta Chronicle que puede inicializar Continuity y continuar a admisión/ejecución en la misma invocación; el no-bypass end-to-end no está demostrado.
- NC-01/NC-02 es criterio documental, no prueba implementada ni ejecutada. No se modificaron runtime, tests ni workflows; no se ejecutaron tests, CI/Actions, bootstrap real ni efectos protegidos.
- No repetir el mapa estático salvo evidencia nueva contradictoria. Próximo trabajo permitido sin autorización adicional: evidencia documental concreta de E2/E3 del entorno POCO X7 Pro/Android, reutilizando el protocolo D3 existente; no seleccionar aislamiento por inferencia.
- Gates sin cambio: **M0 INCOMPLETO**; FB-01/FB-02 OPEN/UNKNOWN; P01-B=C — NO SELECCIONAR TODAVÍA; P-05 NO RATIFICADA; FB-03/FB-04 OPEN/UNKNOWN; FB-06/FB-07 OPEN; D0–D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA fuera del alcance limitado; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; E4 NOT READY; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP.

---

## DELTA — MAPA ESTÁTICO DE LLAMADAS Y BRECHA NO-BYPASS FB-01/FB-02 (2026-10-29)

Alcance: lectura estática de los archivos actuales en la rama `ncs-clean-architecture`. No se ejecutaron pruebas, CI/Actions, runtime, bootstrap ni efectos protegidos. Esta delta no cambia ningún gate.

### Mapa de llamadas observado

1. **API dedicada propuesta, sin caller operacional conocido**
   - `src/nexo/core/continuity-service.mjs` exporta `bootstrapNexoContinuityStore({ root, relativePath, lockDeadline?, lockWaitMs? })`.
   - Deriva `filePath` desde raíz absoluta + ruta relativa, rechaza opciones extra (incluido `legacyMemory`), inspecciona el padre/temporales conocidos y llama `store.initialize(emptySnapshot())`.
   - Devuelve resultado + destino; no llama a `openNexoContinuityOwner`, no construye owner y termina ahí.
   - `scripts/nexo-continuity.mjs` solo reexporta ambas APIs. La búsqueda estática en los entrypoints examinados no encontró una llamada a `bootstrapNexoContinuityStore`; exportar no equivale a usar ni a imponerla como frontera.

2. **Ruta Chronicle compuesta: bypass confirmado respecto de la frontera dedicada**
   - `scripts/nexo.mjs` acepta `chronicle-append` y deriva el proceso a `scripts/nexo-chronicle-session.mjs`.
   - `scripts/nexo-chronicle-session.mjs` acepta `--initialize-continuity` y pasa la opción a `runNexoChronicleAppend`.
   - `src/nexo/application/chronicle-append.mjs::runNexoChronicleAppend` preflight-ea los stores; si Continuity falta y `initializeContinuity` es true, llama a `openNexoContinuityOwner({ filePath: continuityPath, allowEmptyInitialization: initializeContinuity, ... })`. Después puede inicializar Chronicle, registrar/admitir misión mediante `opened.owner.recordMission`, ejecutar el paso owner-backed y persistir/reconciliar el resultado dentro de la misma invocación.
   - Por tanto, el CLI histórico `nexo chronicle-append --initialize-continuity` no pasa por la API dedicada y no se detiene en una frontera de bootstrap aislada. El test estático `tests/nexo/entrypoint.test.mjs` contiene un caso que combina `--initialize-continuity` y `--initialize-chronicle` con ejecución/dispatch; **el test no se ejecutó en esta tarea**.
   - Esto es una brecha de arquitectura/no-bypass demostrada por el grafo estático, no prueba de que el comando se haya ejecutado en el dispositivo. No conectar la nueva API a esta ruta ni modificar el CLI sin autorización separada.

3. **Callers legacy/simulación que deben conservarse, pero no pueden considerarse frontera M0**
   - `scripts/assistants.mjs` importa `openNexoContinuityOwner`, pasa `persisted.nexoMemory` como `legacyMemory` y obtiene un owner; después persiste memoria/estado y puede entrar a `runNexoRuntimeRepairSession`.
   - `scripts/simulate.mjs` importa la misma API, pasa `state.nexoMemory` como `legacyMemory` y continúa la simulación/guardado de estado.
   - Estos callers confirman que la API general legacy sigue accesible desde rutas que no son bootstrap M0 aislado. Su comportamiento de migración no se cambia en este alcance. No usar Lúmina/simulación/assistants como launcher de Nexo M0.

4. **Entrypoints de lectura**
   - `scripts/nexo.mjs` expone comandos de estado/consulta con ruta `--continuity`; las consultas de `src/nexo/application/continuity-queries.mjs` se describen como read-only. Esto no hace que las rutas de escritura anteriores sean no-bypass.

### Conclusión de frontera

- **Implementado (estático):** API dedicada de bootstrap; rechaza `legacyMemory`, deriva y devuelve la relación root→destino, no devuelve owner y se detiene tras la llamada de inicialización.
- **Inspeccionado estáticamente:** el export no tiene caller en los entrypoints examinados; la ruta Chronicle compuesta puede inicializar por la API general y continuar a owner/admisión/dispatch; assistants/simulate mantienen rutas legacy.
- **Probado:** no se ejecutaron pruebas en esta tarea; no se afirma PASS.
- **Autorizado:** el cambio dedicado FB-01 fue autorizado en el alcance descrito por el handoff; esta revisión no autoriza conectar el bootstrap, cambiar callers legacy, ejecutar pruebas/CI, crear Continuity real ni activar efectos protegidos.

**Resultado:** no-bypass end-to-end **NO DEMOSTRADO; existe una ruta estática de bypass**. FB-01 y FB-02 siguen OPEN/UNKNOWN; FB-03/FB-04 OPEN/UNKNOWN; FB-05/P-05 NO RATIFICADA; FB-06/FB-07 OPEN; P01-B=C; D0–D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA fuera del alcance limitado; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; E4 NOT READY; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP; M0 INCOMPLETO.

Siguiente acción permitida: conservar esta brecha en la trazabilidad y preparar el criterio negativo de aceptación para una futura prueba de no-continuación, sin escribir ni ejecutar esa prueba hasta autorización separada. No alterar migración legacy, no conectar la API dedicada a CLI/launcher, no seleccionar mecanismo de aislamiento ni repetir el censo del POCO.

---

## DELTA — BOOTSTRAP FB-01: TEMPORALES PREEXISTENTES EN STOP/UNKNOWN (2026-10-29)

La API candidata se endureció para no borrar artefactos temporales ya existentes: si el directorio padre no puede inspeccionarse o hay `<destino>.tmp` / `<destino>.tmp-*`, el bootstrap se detiene antes de llamar a la inicialización general. Evidencia: servicio blob `86b33409ca7150e45846c7c97a2d4b28780121e7`; prueba blob `6f5e706ccb6c242cc32ebc77a11dab011f217b22`. La trazabilidad se actualizó en [NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md](BUILD/NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md), commit `5ccc4b84570bd7132504f657f09fdc2eae24a9fc`, blob `85d12c07128d81b7b8def68e0ec3d63459ab6843`.

Esto evita eliminar temporal preexistente observado, pero no cierra la carrera con escritores no cooperativos ni TOCTOU. FB-03/FB-04 siguen abiertos; no usar esta API para una publicación real hasta que entorno, contrato y evidencia de exclusión estén resueltos. Pruebas no ejecutadas; sin CI/Actions ni bootstrap operativo.

Gates sin cambio: FB-01 OPEN/UNKNOWN; FB-02/P01-B=C; FB-03 OPEN/UNKNOWN; FB-04 OPEN/UNKNOWN; FB-05/P-05 NO RATIFICADA; FB-06/FB-07 OPEN; M0 INCOMPLETO; D0–D3 OPEN; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación operativa y efectos protegidos STOP.

---

## DELTA — API DEDICADA FB-01 IMPLEMENTADA, SIN EJECUCIÓN (2026-10-29)

Tras autorización explícita del propietario se añadió una API de bootstrap Continuity de propósito único. La trazabilidad se actualizó en [NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md](BUILD/NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md), commit `acf8b30c9e4cb4b66e3bd9b72e16cac9383cb502`, blob `5644c5f8aa8dd167ac904545991521f7b1398b96`.

Cambios: `src/nexo/core/continuity-service.mjs` añade `bootstrapNexoContinuityStore`; requiere raíz absoluta existente y ruta relativa normalizada, deriva y devuelve el destino efectivo, rechaza `legacyMemory` y otros argumentos no permitidos, publica solo el snapshot vacío v1 y no devuelve `owner`. `scripts/nexo-continuity.mjs` reexporta la API. `tests/nexo/continuity-contract.test.mjs` añade cobertura de contrato para destino, snapshot vacío, no-owner, no-sobrescritura/conflicto y entradas inválidas; la prueba legacy preexistente permanece intacta.

**Límite de evidencia:** archivos guardados y relectura estática únicamente. Las pruebas no se ejecutaron; no se ejecutaron CI/Actions ni bootstrap operativo. La API no acredita autoridad de raíz, aislamiento sostenido de escritores, resistencia a symlinks/path attacks ni no-bypass end-to-end. No se conectó un launcher/CLI ni se creó Continuity real.

Gates sin cambio: FB-01 OPEN/UNKNOWN (implementación candidata, no PASS); FB-02 OPEN/P01-B=C; FB-03 OPEN/UNKNOWN; FB-04 OPEN/UNKNOWN; FB-05/P-05 NO RATIFICADA; FB-06/FB-07 OPEN; M0 INCOMPLETO; D0–D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA fuera de este alcance limitado; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación operativa y efectos protegidos STOP.

---

## DELTA — BRECHA FB-01 ANCLADA A FUENTE/TEST/WORKFLOW (2026-10-29)

Se verificó una lectura estática específica de servicio, test y workflow y se incorporó a [NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md](BUILD/NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md), commit `4981b5fb6744d2bc8060efcc2507b2568fb59677`, blob verificado `9807030cc5176beeb0cfe42c615e5812d796766d`.

La brecha ejecutable queda acotada: `openNexoContinuityOwner` aún permite proyectar `legacyMemory` cuando falta el store, antes de evaluar `allowEmptyInitialization`, y devuelve un owner después de inicializar. El test existente cubre esa migración como comportamiento actual, pero no prueba exclusión de legacy para un bootstrap M0 dedicado ni no-continuación end-to-end. La sesión Chronicle acepta `--initialize-continuity`; su workflow de aceptación está definido en la rama, pero no fue ejecutado en esta revisión.

Esto identifica una discrepancia de alcance concreta, no autoriza resolverla mediante un parche. El próximo cambio ejecutable requeriría autorización separada y debería ser una operación de bootstrap de propósito único, sin ruta legacy, sin owner operacional y con vínculo verificable raíz explícita→destino; luego pruebas negativas y CI sobre el SHA exacto. No se modifica runtime ni tests ahora.

Gates sin cambio: FB-01 OPEN/UNKNOWN; FB-02 OPEN/P01-B=C; FB-03 OPEN/UNKNOWN; FB-04 OPEN/UNKNOWN; P-05 NO RATIFICADA; FB-06/FB-07 OPEN; M0 INCOMPLETO; D0–D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP. Solo lectura estática/documentación; sin tests, CI/Actions, runtime, bootstrap ni dispositivo.

---

## DELTA — CLASIFICACIÓN DE BLOQUEOS POR TIPO DE CIERRE (2026-10-29)

Se actualizó y releyó [NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md](BUILD/NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md), commit `a2f35018c7489f203963329073f7ff68a12fb3e2`, blob verificado `646762d7768109770e94bcc34d3988a77856219d`. La delta separa para FB-01…FB-07 el trabajo documental admisible de lo que exige decisión del propietario, entorno/evidencia concreta o autorización de verificación.

Resultado: no seguir expandiendo el borrador bootstrap ni repetir el censo del POCO sin contradicción nueva. FB-01 conserva U/UNKNOWN; FB-02 conserva C; FB-03 no puede evaluarse sin entorno concreto; FB-04/FB-05 no se resuelven inventando política; FB-06/FB-07 no permiten declarar cierre sin evidencia ligada al SHA objetivo y autorizaciones específicas.

Gates sin cambio: M0 INCOMPLETO; FB-01…FB-07 abiertos según sus estados; P01-B=C; P-05 NO RATIFICADA; D0–D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP. Solo documentación; sin código, tests, CI/Actions, runtime, bootstrap ni dispositivo.

---

## DELTA — CONTRATO DE PRECONDICIONES DEL ENTORNO RESTRINGIDO (2026-10-29)

La matriz P-01 se actualizó y se volvió a leer desde GitHub: [NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md](BUILD/NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md), commit `6ebceecb9389af87b3298ac63731b373209048a7`, blob `4b7c3128b9c858cfbef640a8eefd23acea84a92f`. La delta traduce la decisión del propietario de permitir un entorno restringido —sin elegir mecanismo— en nueve precondiciones verificables RE-01…RE-09: identidad/frontera de invocación, vínculo raíz→destino, actores escritores, exclusión sostenida, disparadores externos, estado previo, publicación/ambigüedad, no continuación operacional y trazabilidad/vigencia de evidencia.

También se actualizó y verificó [NCS_M0_FINITE_BLOCKERS_AFTER_POCO_INSPECTION_2026-10-28.md](BUILD/NCS_M0_FINITE_BLOCKERS_AFTER_POCO_INSPECTION_2026-10-28.md), commit `09587e6a148215dd23f6589c4c66f601810847b0`, blob `d674a0f807fe57865032d93387076f2676779af7`, para enlazar el avance sin declarar cerrado FB-03.

**Qué se consiguió:** las preguntas que definen el entorno admisible ya están enumeradas y cada una tiene una condición explícita de STOP. **Qué no se consiguió:** no hay aún un entorno concreto evaluado ni evidencia que satisfaga esas precondiciones. No se eligió filesystem, lock, launcher, mecanismo de quiescencia ni opción P01-B; no se presumió actividad/inactividad de workflows. El siguiente paso es contrastar RE-01…RE-09 contra un entorno específico solo cuando exista evidencia/autoridad para evaluarlo; si alguna precondición no puede demostrarse, conservar STOP/UNKNOWN.

Gates sin cambio: M0 INCOMPLETO; FB-01/FB-02 OPEN; FB-03 OPEN; P01-B=C — NO SELECCIONAR TODAVÍA; P01-A OPEN/UNKNOWN; P01-G PENDING/UNKNOWN; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; D0–D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; P-05 NO RATIFICADA; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP. Solo documentación; no código, tests, CI/Actions, runtime, bootstrap ni dispositivo.

---

## DELTA — TRAZABILIDAD FB-01/FB-02 CONTRA FRONTERA PROPUESTA DE BOOTSTRAP (2026-10-28)

La matriz [NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md](BUILD/NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md) se actualizó y verificó: commit `9368dc5da53cfdc2913591e081e62e5d2278e1f7`, blob `2c255a7d3174611285c9c69bf302cea116eabd83`. La nueva delta cruza la sección 10 del borrador FB-01 con los requisitos de aceptación: raíz explícita ligada al `filePath`; exclusión de `legacyMemory` del bootstrap M0; fin del bootstrap antes de owner operacional/Chronicle/admisión/dispatch; estado previo/publicación ambigua; aislamiento sostenido; y verificación reproducible contra SHA exacto.

Conclusión: el diseño candidato está acotado y no conviene seguir reescribiendo la misma propuesta. La evidencia estática todavía no demuestra cumplimiento. El siguiente tramo documental se concentra en FB-01 (aplicabilidad de la regla de primera creación al destino efectivo) y FB-02 (límite de aislamiento, manteniendo P01-B=C — NO SELECCIONAR TODAVÍA). No se selecciona un mecanismo por inferencia.

Gates sin cambio: M0 INCOMPLETO; FB-01/FB-02 OPEN; P01-A OPEN/UNKNOWN; P01-B=C; P01-G PENDING/UNKNOWN; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; D0–D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; P-05 NO RATIFICADA; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP. Solo documentación modificada; no código, tests, CI/Actions, runtime, bootstrap ni dispositivo.

---

## DELTA — FRONTERA PROPUESTA DE BOOTSTRAP CONTINUITY M0 (2026-10-28)

Se amplió el borrador FB-01 con la sección 10, ahora verificada en blob `cbceb420aca3cdfa817ac7904252a935f0c16536`: [NCS_M0_FB01_CONTINUITY_OBJECT_SEMANTIC_CONTRACT_DRAFT_2026-10-28.md](BUILD/NCS_M0_FB01_CONTINUITY_OBJECT_SEMANTIC_CONTRACT_DRAFT_2026-10-28.md), commit `457772f1774463037291dc46e548925e487b23da`.

La propuesta fija siete límites para un futuro bootstrap M0: raíz explícita validada ligada al `filePath`; ausencia distinguida de errores/corrupción; snapshot vacío exacto y versionado; exclusión de `legacyMemory`/migración; publicación sin overwrite ni reintento automático ante conflicto/ambigüedad; terminación antes de devolver owner operacional o entrar en Chronicle/admisión/PREPARED/dispatch/mutaciones; y evidencia reproducible contra un SHA exacto. La tabla adjunta distingue cada requisito, evidencia necesaria y estado actual. Es contrato propuesto, no ratificado ni implementado.

Esta actualización es documental únicamente. No se ejecutaron tests, CI/Actions, runtime, bootstrap ni comandos del dispositivo. No se modificó código ejecutable.

Gates sin cambio: FB-01 OPEN/UNKNOWN; P01-A/P01-G OPEN/PENDING/UNKNOWN; P01-B=C; raíz PENDING/UNKNOWN; E2/E3 UNKNOWN; D0–D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; P-05 NO RATIFICADA; M0 INCOMPLETO; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP.

---

## DELTA — ALCANCE M0: MIGRACIÓN LEGACY NO ES BOOTSTRAP APROBADO (2026-10-28)

El contrato FB-01 se precisó en blob verificado `34acc813a1c2339e60179ff011f40065abc19d6c`: el código conoce el snapshot vacío, pero el servicio también proyecta `legacyMemory` si se le suministra y el store falta. Esto entra en tensión con la regla D0/D1 ya registrada: no migración automática, dual-write ni merge heurístico; migración/cutover fuera de M0 hasta identificar y verificar el destino. La rama legacy es evidencia de capacidad existente, no una ruta de bootstrap M0 autorizada.

Recomendación técnica pendiente de implementación: limitar el bootstrap M0 a la inicialización vacía explícita con esquema exacto; dejar la migración legacy para una operación separada, futura y aprobada. No se autoriza código con esta nota. La regla legítima de primera creación, la ruta efectiva vinculada a `--root` y el aislamiento del caller siguen UNKNOWN/STOP. Gates generales sin cambio: M0 INCOMPLETO, D0–D3 OPEN, D1-IMPLEMENTATION NO AUTORIZADA, P01-A/G OPEN/UNKNOWN, P01-B=C, P-05 NO RATIFICADA, E2/E3 UNKNOWN, raíz PENDING/UNKNOWN, authorization NOT_EVALUATED, efectos protegidos STOP. No tests, CI/Actions, runtime ni bootstrap.

---

## DELTA — RECONCILIACIÓN FB-01 CON CONTRATO DE RAÍZ Y CÓDIGO (2026-10-28)

El borrador [NCS_M0_FB01_CONTINUITY_OBJECT_SEMANTIC_CONTRACT_DRAFT_2026-10-28.md](BUILD/NCS_M0_FB01_CONTINUITY_OBJECT_SEMANTIC_CONTRACT_DRAFT_2026-10-28.md) se actualizó con reconciliación estática de raíz y fuentes de código. Commit `0f58c29cb0d871e98fa9a69eab4b4a50aaf052bf`, blob verificado `62cfde7aab5ec7602c2ca9c0060d47814d1233e0`.

Hallazgos concretos: (1) el payload `NEXO_OPERATIONAL_CONTINUITY` v1 y sus cinco colecciones ya están definidos en `continuity-snapshot.mjs` (blob `56cbd1753f1fa3fb67c3592e5a5664b58d96c4c3`); el envelope separado es `NEXO_CONTINUITY_STORE` v1 con revisión local y snapshot (`continuity-store.mjs`, blob `9ffd28930abdbe29f5b041711cc29b74dc99fbae`). (2) El servicio recibe `filePath` directamente y no prueba que provenga de `--root` explícito validado. (3) Si el store falta y `legacyMemory` está presente, `openNexoContinuityOwner` proyecta esa memoria aun cuando `allowEmptyInitialization` sea false; ese flag solo gobierna la alternativa de snapshot vacío. (4) La inicialización devuelve owner y estado cargado; el aislamiento end-to-end respecto a admisión/Chronicle no está demostrado.

Estos hallazgos refinan el diseño, pero no autorizan un cambio de código. El esquema conocido no legitima el objeto ni su caller. FB-01, P01-A/P01-G y la primera creación permanecen OPEN/UNKNOWN/STOP; P01-B=C, P-05 NO RATIFICADA; D0-D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; M0 INCOMPLETO. No se ejecutaron tests, CI/Actions, runtime ni bootstrap.

---

## DELTA — BORRADOR DE CONTRATO SEMÁNTICO CONTINUITY PARA FB-01 (2026-10-28)

Nuevo borrador documental: [NCS_M0_FB01_CONTINUITY_OBJECT_SEMANTIC_CONTRACT_DRAFT_2026-10-28.md](BUILD/NCS_M0_FB01_CONTINUITY_OBJECT_SEMANTIC_CONTRACT_DRAFT_2026-10-28.md), commit `9f7396df4d9b5d442fbbeebfa9956e49ec549fdf`, blob verificado `8a173cc4fcfa3471ec2e1fd7559df4d7c4bd9ac3`.

El borrador convierte la aprobación limitada de la regla provisional y el mapa estático existente en obligaciones semánticas explícitas: el objeto se identifica por el `filePath` efectivo de una invocación concreta; no se presume una ruta universal; el snapshot inicial no puede conferir autoridad; la validez estructural no equivale a legitimidad, admisión ni permiso de dispatch; Continuity no inicializa implícitamente Chronicle; y cualquier incertidumbre de estado o publicación mantiene UNKNOWN/STOP. También separa explícitamente las preguntas de semántica, aislamiento P01-B, escritores/launchers E2/E3, estado previo/publicación incierta y política P-05.

**No está ratificado ni cierra FB-01.** La clasificación U, P01-A OPEN/UNKNOWN, P01-G PENDING/UNKNOWN, P01-B=C, P-05 NO RATIFICADA y primera creación STOP se conservan. El esquema y contenido inicial exactos, el destino efectivo y la regla legítima aplicable aún requieren evidencia; el borrador no crea autoridad paralela ni autoriza implementación, tests, CI/Actions, bootstrap o efectos protegidos.

No se modificaron runtime, tests, workflows, configuración ejecutable, dispositivo ni checkout local. No se ejecutaron tests, CI/Actions ni bootstrap.

---

## DELTA — TRAZABILIDAD DE CRITERIOS DE ACEPTACIÓN M0 (2026-10-28)

Nueva matriz: [NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md](BUILD/NCS_M0_ACCEPTANCE_CRITERIA_TRACEABILITY_2026-10-28.md), commit `3286aecbfdd8025e307ff97316ced5e17dbd763c`.

La matriz enlaza los criterios obligatorios de la línea de meta M0 con evidencia ya documentada y los bloqueadores finitos FB-01…FB-07. No reabre censos cerrados ni declara PASS por la existencia de documentos. Confirma que no hay base para declarar `M0_BUILD_COMPLETE`: los contratos D0–D3 siguen abiertos, la no-bypass final no está verificada contra el SHA de cierre, E2/E3 son UNKNOWN, P-05 no está ratificada y no existe acta final de aceptación.

Decisiones no volver a preguntar: clasificación del objeto U; regla provisional de primera creación aprobada con límites; P01-B=C. La aplicabilidad de la regla al objeto efectivo sigue PENDING/UNKNOWN. No hay autorización de implementación/tests/CI/bootstrap/efectos protegidos.

Gates intactos: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; P01-A OPEN/UNKNOWN; P01-B C — NO SELECCIONAR TODAVÍA; P01-G PENDING/UNKNOWN; P-05 NO RATIFICADA; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; E2/E3 UNKNOWN; E4 NOT READY; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; primera creación y efectos protegidos STOP. No se ejecutaron código, tests, CI/Actions ni operaciones en dispositivo.

---

## DELTA — FB-01 RECONCILIADO CON DECISIONES YA TOMADAS (2026-10-28)

Nueva nota: [NCS_M0_FB01_DECISION_RECONCILIATION_2026-10-28.md](BUILD/NCS_M0_FB01_DECISION_RECONCILIATION_2026-10-28.md), commit `777e20910b2ef0a6381ce48a5c9207a49023f933`.

No volver a preguntar al propietario la clasificación del objeto: la decisión ya registrada es U. Tampoco tratar la aprobación de la regla provisional de primera creación como autorización de ejecución. El mapa de objeto/campos muestra que el snapshot Continuity influye en reconstrucción/admisión, planificación, intentos, `doNotRepeat`, linaje y journal de efectos; eso impide describirlo como inocuo, pero no demuestra por sí solo que sea raíz constitucional. Ambas propiedades requieren límites contractuales explícitos y evidencia.

FB-01 siguiente paso mínimo: reconciliar la regla provisional con un contrato de semántica/consumidores/prohibiciones de autoridad y separación de la inicialización respecto a admisión/PREPARED/dispatch/Chronicle, ligado a una invocación, `filePath` efectivo y SHA concretos. No inventar una ruta universal, owner paralelo ni primitiva de filesystem. Si no se demuestra la separación, U/STOP persiste.

Gates sin cambio: M0 `INCOMPLETO`; P-01 `OPEN / UNKNOWN`; P01-A `OPEN / UNKNOWN`; P01-B `C — NO SELECCIONAR TODAVÍA`; P01-G `PENDING / UNKNOWN`; alcance U; P-05 `NO RATIFICADA`; D0/D1/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; E2/E3 `UNKNOWN`; E4 `NOT READY`; raíz `PENDING / UNKNOWN`; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos `STOP`. No hubo ejecución de código, tests, CI/Actions, bootstrap ni cambios de dispositivo.

---

## DELTA — BLOQUEADORES FINITOS M0 TRAS INSPECCIÓN POCO (2026-10-28)

Creado el registro finito [NCS_M0_FINITE_BLOCKERS_AFTER_POCO_INSPECTION_2026-10-28.md](BUILD/NCS_M0_FINITE_BLOCKERS_AFTER_POCO_INSPECTION_2026-10-28.md), commit documental `a31fd8a89c3e6d2c1b66894d7cb5ca41e157def4`. La evidencia operacional acotada está en [NCS_M0_POCO_TERMUX_READ_ONLY_INSPECTION_2026-10-28.md](BUILD/NCS_M0_POCO_TERMUX_READ_ONLY_INSPECTION_2026-10-28.md), commit `4d0091eddfc9f3b32cda1616fa2d9f918835aec0`.

La lista finita distingue: (FB-01) clasificación/destino y regla legítima del objeto; (FB-02) aislamiento P01-B, que sigue en C — no seleccionar todavía; (FB-03) control sostenido de writers/launchers E2/E3; (FB-04) estado previo/no sobrescritura/UNKNOWN; (FB-05) política P-05 de release/readmisión no ratificada; (FB-06) coherencia contractual D0–D3 y criterios de línea de meta; (FB-07) trazabilidad/verificación ligada al SHA tras autorizaciones separadas.

La inspección local no resuelve FB-03: el checkout está en `main` con cambios locales que deben preservarse; los permisos/rutas observados no prueban exclusión global ni no-reanudación. No repetir inventarios estáticos ya registrados ni hacer más inspecciones genéricas del teléfono. El mecanismo de lanzamiento sigue D: no configurado/no verificado; no hay mecanismo concreto que pueda validarse todavía.

Orden de trabajo: resolver decisiones contractuales/autoridad y aislamiento sin elegir por inferencia; solo después concretar entorno y evidencia operacional; después resolver P-05/estado ambiguo; por último verificar criterios de M0 sobre el SHA exacto, con autorización específica para implementación/tests/CI. Mantener `M0_BUILD_COMPLETE` separado de `PROTECTED_EFFECTS_AUTHORIZED`.

Gates intactos: M0 `INCOMPLETO`; P-01 `OPEN / UNKNOWN`; P01-B `C — NO SELECCIONAR TODAVÍA`; P-05 `NO RATIFICADA`; D0/D1/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; E1 identificado; E2/E3 `UNKNOWN`; E4 `NOT READY`; raíz `PENDING / UNKNOWN`; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos `STOP`. No se ejecutó Nexo, tests, CI/Actions ni bootstrap; no se modificó el dispositivo ni el checkout local.

---

## DELTA — EVIDENCIA DE SOLO LECTURA DEL POCO/TERMUX (2026-10-28)

Nueva evidencia operacional limitada registrada en [NCS_M0_POCO_TERMUX_READ_ONLY_INSPECTION_2026-10-28.md](BUILD/NCS_M0_POCO_TERMUX_READ_ONLY_INSPECTION_2026-10-28.md), commit documental `4d0091eddfc9f3b32cda1616fa2d9f918835aec0`.

- La copia local inspeccionada está en `/data/data/com.termux/files/home/aldea-ia`; `HOME`, repositorio y `.git` muestran permisos `700`. `world-state.json` tiene permisos `600`, tamaño observado 2,776,627 bytes; no se leyó su contenido.
- La copia local está en `main`, HEAD `1834182a2eaf4b1bfe59f9802ce3e49fc89b2ca7`, con cambios de Lúmina y respaldos sin seguimiento. No se modificó ni limpió; no ejecutar checkout/reset/clean/pull/stash ni cambiar de rama en ese árbol.
- No existen algunas rutas consultadas (`~/.termux/boot`, `~/.termux/tasker`, `~/.profile`, `~/.bashrc`, `~/.zshrc`); `$PREFIX/etc/profile` existe con permisos `600`, sin leer su contenido. La ausencia de estas rutas no es un inventario exhaustivo de launchers ni prueba exclusión/no reanudación.
- Una búsqueda local limitada solo encontró referencias a `world-state.json` en scripts/archivos de la copia antigua `main`; no se usa para invalidar la inspección estática canónica de `ncs-clean-architecture`.
- Interpretación: E2 `UNKNOWN`; E3 `UNKNOWN`; E4 `NOT READY`. E1 sigue identificado como POCO X7 Pro/Android. No se ejecutó Nexo, tests, CI/Actions; no se creó/modificó Continuity ni hubo efectos protegidos.
- Próximo paso: reconciliación documental finita de los bloqueadores P-01/P-05 contra la línea de meta M0, sin reauditar callers ni hacer más inspecciones genéricas del teléfono. Mantener `M0_BUILD_COMPLETE` separado de `PROTECTED_EFFECTS_AUTHORIZED`.

Gates sin cambio: M0 `INCOMPLETO`; P-01 `OPEN / UNKNOWN`; P01-B `C — NO SELECCIONAR TODAVÍA`; P-05 `NO RATIFICADA`; D0/D1/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; raíz `PENDING / UNKNOWN`; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos `STOP`.

---

## DELTA — E3: tercera ruta de inicialización clasificada (2026-10-28)

Una nueva lectura estática de la cadena CLI/Chronicle amplía el mapa de entrypoints: `nexo chronicle-append --initialize-continuity` es una tercera ruta conocida que puede habilitar inicialización de Continuity y luego continuar hacia Chronicle/ejecución owner-backed. También se documenta que `assistants` y `simulate` pasan `allowEmptyInitialization: !stateExists`, con `stateExists` derivado de `world-state.json`. El workflow versionado `.github/workflows/lumina-simulation.yml` declara schedule, workflow_dispatch y push a main para flujos `assistants`/`simulate`; esto no demuestra que esté activo en la rama por defecto ni que se use en el POCO.

Referencias: [entrypoints E3 versionados](BUILD/NCS_M0_E3_VERSIONED_CONTINUITY_ENTRYPOINTS_2026-10-28.md) y [matriz P-01](BUILD/NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md). Es una ampliación de cobertura estática, no evidencia operacional ni inventario exhaustivo. E2/E3 operacionales permanecen `UNKNOWN`; E4 `NOT READY`; P-01 `OPEN / UNKNOWN`; P-05 `NO RATIFICADA`; M0 `INCOMPLETO`; primera creación y efectos protegidos `STOP`. No se ejecutó código, tests, CI/Actions ni dispositivo.

---
## DELTA — RECONCILIACIÓN E3: ENTRYPOINTS VERSIONADOS Y ESTADO DE E1 (2026-10-28)

- E1 permanece IDENTIFICADO: POCO X7 Pro / Android para la operación concreta. La pregunta antigua de “confirmar el entorno” queda resuelta y no debe volver a formularse.
- La inspección estática acotada registrada en [NCS_M0_E3_VERSIONED_CONTINUITY_ENTRYPOINTS_2026-10-28.md](BUILD/NCS_M0_E3_VERSIONED_CONTINUITY_ENTRYPOINTS_2026-10-28.md) identificó dos entrypoints versionados que abren Continuity: `npm run assistants` y `npm run simulate`. Ambos mezclan esa apertura con flujos de simulación/estado persistente; por tanto, no se seleccionan como mecanismo de primera creación M0. Esto no demuestra que estén instalados/activos en el POCO ni que el inventario E3 sea exhaustivo.
- `npm run nexo` es un router más estrecho, pero el parser revisado no expone un comando de primera creación de Continuity. No inventar un comando ni forzar ese entrypoint.
- Siguiente bloqueo verificable: E2/E3 operacionales — mecanismo real de lanzamiento aún D: NO CONFIGURADO/NO VERIFICADO; cobertura de escritores/relanzadores y exclusión sostenida UNKNOWN. No reauditar callers ya examinados; no elegir primitiva técnica; no inspeccionar ni cambiar el dispositivo sin autorización específica.
- Estado intacto: M0 `INCOMPLETO`; P-01 `OPEN/UNKNOWN`; P01-B `C — NO SELECCIONAR TODAVÍA`; P-05 `NO RATIFICADA`; D0/D1/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; raíz `PENDING/UNKNOWN`; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos `STOP`. Solo documentación/lectura estática; no runtime, tests, CI/Actions ni dispositivo.

---

## DELTA — RECONCILIACIÓN DE REGLA APROBADA Y BLOQUEOS P-01 RESTANTES (2026-10-28)

- Reconciliada la aprobación de la regla provisional con el [candidato consolidado del entorno restringido](BUILD/NCS_M0_RESTRICTED_BOOTSTRAP_ENVIRONMENT_CONTRACT_CONSOLIDATED_CANDIDATE_2026-10-27.md), sección 9, commit `2a8de545c383d2c0431e38a5d903835234aea936`, y con la [matriz P-01](BUILD/NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md), delta del 2026-10-28, commit `7abcc583e4d348bc961b6bd38ec10adc0f50c2fb`.
- La regla normativa provisional está aprobada; el contrato consolidado sigue siendo candidato, no está ratificado en su totalidad. No se cerró ningún gate P-01.
- E1 ya está confirmado para esta operación: POCO X7 Pro / Android. No volver a preguntar el entorno objetivo. El siguiente bloqueo no es identificar el dispositivo, sino demostrar E2/E3: control sostenido sobre escritores/launchers y modo real de lanzamiento. El análisis estático versionado identificó `npm run assistants` y `npm run simulate` como entrypoints que abren Continuity, pero mezclan la apertura con flujos de simulación/persistencia; no son candidatos aceptados para bootstrap aislado. Véase `BUILD/NCS_M0_E3_VERSIONED_CONTINUITY_ENTRYPOINTS_2026-10-28.md`. E4 solo después de evidencia suficiente de E2/E3.
- No inferir exclusión por identificar el dispositivo. No seleccionar primitiva técnica, no reauditar callers y no ejecutar cambios/tests/CI/Actions.
- Estado canónico: alcance U; M0 `INCOMPLETO`; P-01 `OPEN / UNKNOWN`; P01-B `C — NO SELECCIONAR TODAVÍA`; P-05 `NO RATIFICADA`; D0/D1/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; raíz `PENDING / UNKNOWN`; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos `STOP`.

---

## DELTA — APROBACIÓN DEL PROPIETARIO DE LA REGLA PROVISIONAL DE PRIMERA CREACIÓN (2026-10-28)

- El propietario aprobó explícitamente: «Apruebo la regla provisional de primera creación!».
- La regla queda registrada en el [registro de decisiones D0–D3](BUILD/NCS_M0_D0_D1_D2_D3_DECISION_REGISTER_2026-10-24.md), sección 10.7, y en la [brecha de regla legítima P-01](BUILD/NCS_M0_P01_FIRST_CREATION_AUTHORITY_RULE_GAP_2026-10-27.md), sección 13. Commits documentales: `018be601fde1b4b6a3440b315440ea0017b6c6b2` y `4a9fe008c22d0343de0130e13ea506779c78dfff`.
- Regla: no inferir permiso por ausencia del archivo, código existente o éxito técnico; antes de permitir la creación deben definirse propósito/clasificación del objeto, regla legítima aplicable y precondiciones verificables del entorno restringido. Bootstrap separado de admisión, PREPARED, dispatch, reconciliación y mutaciones de dominio. Evidencia faltante/ambigua → `STOP / UNKNOWN`.
- La aprobación no autoriza la primera creación real, implementación, pruebas, CI/Actions ni efectos protegidos; no establece una raíz legítima ni crea una autoridad paralela.
- Estado canónico intacto: alcance U; P-01 `OPEN / UNKNOWN`; P01-B `C — NO SELECCIONAR TODAVÍA`; P-05 `NO RATIFICADA`; D0/D1/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; raíz `PENDING / UNKNOWN`; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos `STOP`; M0 `INCOMPLETO`.
- Siguiente paso acotado: reconciliar la regla aprobada con el contrato existente del entorno restringido y listar únicamente las precondiciones verificables aún ausentes. No repetir auditorías generales ni cambiar runtime/tests/workflows/configuración ejecutable.

---

## DELTA — TAREA ACTIVA MOVIDA A CIERRE M0 (2026-10-27)

- Actualizado [AI_TEAM_PROTOCOL_AND_ACTIVE_TASK.md](AI_TEAM_PROTOCOL_AND_ACTIVE_TASK.md), commit `9f54a3f49ac2997804c813be7329a71e6972ac7c`, blob verificado `aec9863fe17cacb7e6b8964fbf784fdc7acfca8c`.
- La revisión general Claude/Gemini del contrato restringido deja de ser la tarea activa: se integraron las respuestas disponibles de Claude, DeepSeek y Qwen con los hallazgos previos de Perplexity. No se pide otra ronda general ni se repiten auditorías.
- La tarea activa ahora es reconciliar puntualmente el candidato consolidado, P-01, P-05 y la línea de meta M0; producir una lista finita de bloqueos reales y avanzar al siguiente cierre verificable.
- Estado canónico sin cambio: M0 `INCOMPLETO`; P-01 `OPEN / UNKNOWN`; P01-B `C — NO SELECCIONAR TODAVÍA`; P-05 `NO RATIFICADA`; D0/D1/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; raíz `PENDING/UNKNOWN`; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos `STOP`.
- Sin cambios ejecutables ni pruebas/CI/Actions.

---

## DELTA — MATRIZ P-01 ENLAZADA Y OPCIONES DESAMBIGUADAS (2026-10-27)

- Actualizada [NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md](BUILD/NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md), commit `86cf65a6f36324227e3c72d2cb906f1a8b65547f`, blob verificado `f06a50892270ff1e03d5be1c3b911774fd593569`.
- Enlaza el candidato consolidado y aclara una posible confusión de etiquetas: “Opción A” de alcance de almacenamiento estrictamente no autoritativo (P01-A) no es la alternativa A de aislamiento B2/P01-B. P01-B permanece en C — no seleccionar todavía.
- Verificación posterior confirmó el enlace, la desambiguación y la conservación de P01-B=C y P-05 no ratificada. Sin cambios de estados ni de artefactos ejecutables.
- M0 `INCOMPLETO`; P-01 `OPEN / UNKNOWN`; D1-IMPLEMENTATION `NO AUTORIZADA`; raíz `PENDING/UNKNOWN`; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos `STOP`. Tests/CI/Actions no ejecutados.

---

## DELTA — CANDIDATO CONSOLIDADO DE CONTRATO DE BOOTSTRAP (2026-10-27)

- Creado [NCS_M0_RESTRICTED_BOOTSTRAP_ENVIRONMENT_CONTRACT_CONSOLIDATED_CANDIDATE_2026-10-27.md](BUILD/NCS_M0_RESTRICTED_BOOTSTRAP_ENVIRONMENT_CONTRACT_CONSOLIDATED_CANDIDATE_2026-10-27.md), commit `8bcc4b3758dc3f722b3abb7ea34163e5b8b7bc2d`, blob verificado `3af18f1df75c687771aa7ceef3fe0d9b232ca45f`.
- Es una versión candidata documental nueva basada en el candidato revisado blob `935bfe80f87e33003524afc39e30b7fc98debed6`; conserva intactos el candidato base, la propuesta mínima y la adenda de Claude.
- Integra: criterio positivo de persistencia confirmada mediante inspección observable antes del fin de la ventana de exclusión; separación entre fin de exclusión y release de lock; readmisión `BLOCKED/UNKNOWN` mientras P-05 no esté ratificada y no exista protocolo aplicable; evidencia de frontera de control/modelo de amenaza como brecha abierta; prohibición expresa de inferir autoridad a partir de PASS/persistencia/éxito de filesystem; resumen explícito P01-B=C y P-05 no ratificada.
- Verificación documental por lectura posterior del archivo: las comprobaciones de presencia de esos seis elementos y de referencia al SHA base pasaron. Esto no es revisión independiente completa, test de runtime ni evidencia operacional.
- No se modificaron runtime, tests, workflows, configuración ejecutable ni dispositivo. Tests/CI/Actions no ejecutados.
- Estado canónico sin cambio: M0 `INCOMPLETO`; P-01 `OPEN / UNKNOWN`; P01-B `C — NO SELECCIONAR TODAVÍA`; P-05 `NO RATIFICADA`; D0/D1/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; raíz legítima `PENDING / UNKNOWN`; `authorization: NOT_EVALUATED`; primera creación de Continuity y efectos protegidos `STOP`.

---

## DELTA — DECISIÓN EXPRESA DEL PROPIETARIO P01-B REGISTRADA (2026-10-27)

- Registrada en el registro existente [NCS_M0_D0_D1_D2_D3_DECISION_REGISTER_2026-10-24.md](BUILD/NCS_M0_D0_D1_D2_D3_DECISION_REGISTER_2026-10-24.md), sección 10.6, la elección expresa del propietario: **C — no seleccionar todavía** para P01-B/B2.
- C no ratifica A ni B, no congela el contrato de aislamiento y no autoriza implementación/bootstrap. P01-B permanece sin PASS; M0 `INCOMPLETO`; P-01 `OPEN / UNKNOWN`; D1-IMPLEMENTATION `NO AUTORIZADA`; primera creación y efectos protegidos `STOP`; raíz `PENDING / UNKNOWN`; `authorization: NOT_EVALUATED`.
- Cambio exclusivamente documental. Runtime, tests, workflows, configuración ejecutable y dispositivo sin cambios; pruebas/CI/Actions no ejecutados.

---

## DELTA — ENCARGO FOCALIZADO PARA CLAUDE Y GEMINI (2026-10-27)

- Preparado el paquete [NCS_M0_RESTRICTED_BOOTSTRAP_CONTRACT_INDEPENDENT_REVIEW_2026-10-27.md](BUILD/NCS_M0_RESTRICTED_BOOTSTRAP_CONTRACT_INDEPENDENT_REVIEW_2026-10-27.md), commit `a027be9b1a9eb20cc350c8414ae34ff7433ab990`.
- Actualizado [AI_TEAM_PROTOCOL_AND_ACTIVE_TASK.md](AI_TEAM_PROTOCOL_AND_ACTIVE_TASK.md), commit `d3908a77a856607a5622c3c13a96d383f95f5a61`, para que la tarea activa sea una revisión documental acotada del contrato restringido: Claude revisa consistencia contractual; Gemini busca contraejemplos. El encargo no repite censos ni auditorías cerradas.
- **No enviado automáticamente:** las herramientas de Codex Tasks reportan cero entornos remotos registrados y cero tareas; no se ha afirmado que Claude/Gemini hayan trabajado. El paquete está listo para entregar en sus aplicaciones, y sus respuestas se integrarán cuando se proporcionen.
- Gates intactos: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP; sin cambios ejecutables; tests/CI/Actions no ejecutados.

---

## DELTA — INTAKE DE ENTORNO REUTILIZADO SIN REPETIR DATOS CONOCIDOS (2026-10-27)

- Se contrastó el borrador con el perfil D3 existente y la especificación P-05. El perfil ya registra POCO X7 Pro/Android como primer entorno de prototipo; ese dato no se vuelve a pedir ni se confunde con prueba de que el bootstrap M0 vaya a ejecutarse allí.
- Añadida la sección 8 a [NCS_M0_RESTRICTED_BOOTSTRAP_ENVIRONMENT_CONTRACT_DRAFT_2026-10-27.md](BUILD/NCS_M0_RESTRICTED_BOOTSTRAP_ENVIRONMENT_CONTRACT_DRAFT_2026-10-27.md), commit `f35057abdad04c9dc2c712191fee2b70b1b4bdd7`. Precisa que las lagunas reales son: confirmar el entorno objetivo de esta operación concreta, capacidad verificable de impedir escritores/relanzadores (E2), inventario de lanzamiento (E3) y solo después almacenamiento relevante (E4).
- No se solicita E1–E6 completos de golpe ni se vuelve a preguntar por la plataforma general del prototipo. No se inventa un supervisor, modo de lanzamiento ni autoridad operacional. Si E2/E3 no se pueden demostrar, P01-C/P01-D continúan UNKNOWN y el bootstrap STOP.
- Gates intactos: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP; sin cambios ejecutables ni tests/CI/Actions.

---

## DELTA — RECONCILIACIÓN DE MATRIZ P-01 CON EL BORRADOR DE ENTORNO RESTRINGIDO (2026-10-27)

- Actualizada la matriz [NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md](BUILD/NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md), commit `ce527bd12e8b581edf16851612b930675dbd192e`, para enlazar el borrador del contrato y dejar explícito el estado conservador de P01-A…P01-H.
- El avance es de especificación documental: no se ha identificado ni demostrado un entorno real, no se ha elegido un mecanismo y no se cierra ningún criterio P-01.
- Próximo paso: comprobar consistencia documental contra el protocolo activo y los owners canónicos relevantes; resolver solo contradicciones concretas. No repetir el inventario general ni reabrir auditorías históricas. Cualquier prueba dinámica, implementación o cambio ejecutable requiere autorización separada.
- Gates intactos: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP; runtime/tests/workflows/configuración ejecutable/dispositivo sin cambios; tests/CI/Actions no ejecutados.

---

## DELTA — BORRADOR DE CONTRATO VERIFICABLE DEL ENTORNO RESTRINGIDO DE BOOTSTRAP (2026-10-27)

- Nuevo borrador documental: [NCS_M0_RESTRICTED_BOOTSTRAP_ENVIRONMENT_CONTRACT_DRAFT_2026-10-27.md](BUILD/NCS_M0_RESTRICTED_BOOTSTRAP_ENVIRONMENT_CONTRACT_DRAFT_2026-10-27.md), commit `cdcc405303ecfeb1305336b696bb378bd4607081`.
- Traduce la decisión ya tomada por el propietario en precondiciones explícitas: entorno/objeto efectivo, clases de escritores, exclusión y no reanudación, aislamiento de la invocación, clasificación de estado previo, no sobrescritura, tratamiento de UNKNOWN y evidencia ligada al SHA exacto.
- Reutiliza la matriz P-01, el mapa de objeto/consumidores, la reconciliación de exclusión, la propuesta de bootstrap y la línea de meta. No repite el censo general ni reabre STEP 7 o Chronicle/PB-08.
- Importante: el contrato es un borrador para revisión documental, no un entorno real identificado ni una demostración de precondiciones. Escritores relevantes desconocidos o evidencia ambigua implican STOP/UNKNOWN. No selecciona primitiva de filesystem, lock, supervisor o protocolo de quiescencia.
- Gates intactos: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; P01-A/B/C/D/E/F/G/H siguen abiertos o no verificados; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP. Runtime/tests/workflows/configuración ejecutable/dispositivo sin cambios; tests/CI/Actions no ejecutados.

---

## DELTA — DECISIÓN DEL PROPIETARIO: ENTORNO RESTRINGIDO PARA PRIMERA PUBLICACIÓN DE CONTINUITY (2026-10-27)

- Decisión registrada en [NCS_M0_OWNER_DECISION_RESTRICTED_BOOTSTRAP_ENVIRONMENT_2026-10-27.md](BUILD/NCS_M0_OWNER_DECISION_RESTRICTED_BOOTSTRAP_ENVIRONMENT_2026-10-27.md), commit documental `7aac3b961c99fd01765b4ac51cd32e86da66effc`.
- El propietario permite que la primera publicación opere bajo un entorno operativo restringido, con precondiciones explícitas y verificables. Esta es una decisión normativa de alcance, pendiente de incorporación canónica completa; no afirma que el entorno o las precondiciones ya estén definidos o demostrados.
- Pendiente documental: especificar el límite del entorno, clases de escritores cubiertas/excluidas, precondiciones verificables y evidencia previa a la publicación. Si no se demuestra cumplimiento, mantener `STOP / UNKNOWN`.
- No se elige mecanismo técnico ni se ratifica D3. No se autoriza implementación, tests/CI/Actions, primera creación real ni efectos protegidos.
- Gates intactos: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; P01-C/D/E/F/H no cerrados; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP. Runtime/tests/workflows/configuración ejecutable/dispositivo sin cambios; tests/CI/Actions no ejecutados.

---

## DELTA — RECONCILIACIÓN DE HALLAZGOS DE PERPLEXITY SOBRE BOOTSTRAP (2026-10-27)

- Nuevo artefacto documental: [NCS_M0_PERPLEXITY_FINDINGS_RECONCILIATION_2026-10-27.md](BUILD/NCS_M0_PERPLEXITY_FINDINGS_RECONCILIATION_2026-10-27.md), commit `edfb7b6eca3506de1047aec91cefd28cf689de07`.
- Contraste directo de fuentes: la decisión de estado ausente declara una regla aceptada de no sobrescritura si otro escritor gana la inicialización, pero su incorporación/verificación canónica sigue pendiente y no define el conjunto de escritores cubiertos.
- Corrección de precisión: el protocolo D3 de quiescencia está marcado como propuesta no aprobada/no implementada/no ejecutada; no presentarlo como procedimiento aprobado ni extenderlo por analogía al bootstrap inicial.
- `assistants.mjs`/`simulate.mjs` permanecen sin contrato de exclusión/bloqueo demostrado (P-HIST-08); no asumir que están bloqueados. La contradicción señalada por Perplexity requiere reconciliar la cita exacta del documento “decisiones vs gates” antes de llamarla contradicción definitiva entre decisiones aceptadas.
- Exclusión requerida frente a escritores no cooperativos: sigue UNKNOWN. Carrera `access`→`rename`: riesgo inferido, no reproducido. Sin runtime/tests/workflows/dispositivo modificados; tests/CI/Actions no ejecutados. Gates intactos: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; primera creación y efectos protegidos STOP.

---

## DELTA — PAQUETE DE REVISIÓN INDEPENDIENTE SOBRE EXCLUSIÓN DE CONTINUITY (2026-10-27)

- Preparada la solicitud [NCS_M0_INDEPENDENT_REVIEW_REQUEST_CONTINUITY_EXCLUSION_2026-10-27.md](BUILD/NCS_M0_INDEPENDENT_REVIEW_REQUEST_CONTINUITY_EXCLUSION_2026-10-27.md), commit `745043f65ecb3e4f7ca26bfc6a0e03b793ad5fc8`.
- Encargo acotado para revisión independiente: comprobar si el alcance aceptado ya determina la cobertura de escritores no cooperativos, separar hechos/inferencias/UNKNOWN y devolver criterios mínimos verificables sin elegir una política ni proponer implementación.
- La solicitud es un paquete listo para compartir; no se afirma que Perplexity, Qwen, Claude u otro modelo lo hayan recibido o revisado. El conector Codex Tasks devolvió cero entornos y cero tareas registradas; no se creó ni envió ninguna tarea remota.
- No reabrir inventarios/auditorías cerradas, STEP 7 ni YubiKey. No modificar runtime ni ejecutar tests/CI/Actions.
- Estado canónico intacto: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; primera creación y efectos protegidos STOP.

---

## DELTA — RECUPERACIÓN DEL CHAT Y HANDOFF ACTUALIZADO (2026-10-27)

- Nuevo handoff: [NCS_M0_HANDOFF_NEXT_CHAT_2026-10-27_RECOVERY_AND_BOOTSTRAP_CLOSE.md](BUILD/NCS_M0_HANDOFF_NEXT_CHAT_2026-10-27_RECOVERY_AND_BOOTSTRAP_CLOSE.md), commit `4fb6f2fbbb68204b2d6c5dc5225a6dea544e1dd9`.
- Recupera el contenido de la conversación, registra la revisión documental PB-08/Chronicle sin convertirla en tarea principal y fija el punto canónico de continuación: cerrar documentalmente el modelo de exclusión/bootstrap de Continuity usando finish-line/P-01 y el inventario Perplexity ya existentes.
- No repetir censo de 188 archivos, clasificación de Chronicle, investigación STEP 7 ni análisis de YubiKey. Esta última queda aparcada hasta que el propietario la retome.
- Primera acción del siguiente chat: leer STATUS → AI_TEAM_PROTOCOL_AND_ACTIVE_TASK → el handoff nuevo; revalidar HEAD y continuar desde la sección 6 del handoff.
- Solo documentación; runtime/tests/workflows/configuración ejecutable/dispositivo sin cambios; tests/CI/Actions no ejecutados. Estado canónico intacto.

---

## DELTA — HANDOFF COMPLETO PARA EL SIGUIENTE CHAT (2026-10-27)

- Nuevo handoff: [NCS_M0_HANDOFF_NEXT_CHAT_2026-10-27_CONTINUITY_AND_BOOTSTRAP.md](BUILD/NCS_M0_HANDOFF_NEXT_CHAT_2026-10-27_CONTINUITY_AND_BOOTSTRAP.md), commit `7f15dd8d5bd86936a5a49805fbad55af2f45b623`.
- Consolida estado canónico, límites de autorización, documentos existentes que deben reutilizarse, trabajo PB-08/Chronicle realizado, evidencia no ejecutada, investigaciones cerradas y el punto exacto de continuación.
- Continuidad inmediata: cerrar documentalmente el modelo de exclusión/bootstrap de Continuity con los artefactos existentes de finish-line/P-01 y el delta de inventario. No repetir censo de 188 archivos ni clasificación Chronicle; no perseguir `executeProtectedTransition` como objetivo principal; no volver a STEP 7 ni a la YubiKey.
- Estado sin cambio: M0 INCOMPLETO; D0/D1-DESIGN/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; authorization NOT_EVALUATED; raíz PENDING/UNKNOWN; primera creación y efectos protegidos STOP. Esta sesión fue lectura estática/documentación: no runtime/tests/workflows/configuración/dispositivo, no tests/CI/Actions.

---

## DELTA — INVENTARIO DE COLECCIONES DE CONTINUITY Y CARRERA DE BOOTSTRAP (2026-10-27)

- Actualizado [NCS_M0_PERPLEXITY_DELTA_REVIEW_2026-10-27.md](BUILD/NCS_M0_PERPLEXITY_DELTA_REVIEW_2026-10-27.md), commit `457dcc6930ffa60875f364fa069bf17d072ce542`.
- Trazadas las cinco colecciones del snapshot: `missions`, `attempts`, `doNotRepeat`, `executions`, `effectJournal`. Se registraron sus consumidores estáticos y si influyen en planificación, admisión/PREPARED/dispatch/reconciliación. El dato de Continuity sigue siendo operacional; no acredita autoridad.
- Confirmado estáticamente: `openNexoContinuityOwner` migra `legacyMemory` si el store falta aunque `allowEmptyInitialization` sea falso; la bandera solo permite snapshot vacío cuando no hay memoria heredada. Se identificaron tres callers directos ya conocidos: Chronicle, `scripts/assistants.mjs` y `scripts/simulate.mjs`.
- Lectura estática de tests: migración cubre proyección de las cinco colecciones, no-fallback ante corrupción y bloqueo de estado ausente sin flag; prueba Chronicle cubre dos invocaciones cooperantes y retry explícito. Ningún test se ejecutó. No se afirma cobertura frente a escritor que ignore el lock.
- Riesgo inferido/UNKNOWN: `continuity-store.initialize` hace lock cooperativo → `access(filePath)` → escritura temporal → `rename(tempPath, filePath)`. El código no demuestra publicación final exclusiva frente a un escritor no cooperativo; la tienda limita explícitamente sus garantías a escritores cooperativos y rutas de confianza. No se reprodujo carrera ni se afirma exploit.
- Próximo cierre documental: reutilizar la propuesta de bootstrap explícito y delimitar el modelo de exclusión que requiere el alcance M0. No inventar la política, no implementar ni ejecutar pruebas sin decisión/autorización específica.
- Solo documentación; runtime/tests/workflows/configuración/dispositivo sin cambios; tests/CI/Actions no ejecutados. Gates canónicos intactos: M0 INCOMPLETO; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; efectos protegidos STOP.

---

## DELTA — PB-08: RUTA CHRONICLE Y RECONCILIACIÓN CON CONTRATOS EXISTENTES (2026-10-27)

- Actualizado [NCS_M0_PB08_EFFECT_BOUNDARY_STATIC_REVIEW_2026-10-27.md](BUILD/NCS_M0_PB08_EFFECT_BOUNDARY_STATIC_REVIEW_2026-10-27.md), commit `fee438d00cc92d05be7ee4ddc9c0a3b03829b3d6`.
- Ruta estática de Chronicle identificada: `src/nexo/application/chronicle-append.mjs` crea los contratos de handler/verifier y llama `executeNexoStepWithContinuityOwner`; el runtime owner-backed confirma PREPARED antes de dispatch y sigue con lineage/reconciliation/outcome. Esto es mutación persistente local, no prueba de autorización constitucional.
- Reconciliado con contratos ya existentes: `NCS_M0_E_CHRONICLE_APPEND_SCOPE_AND_MUTATION_BOUNDARY_2026-10-21.md`, `NCS_M0_GENERIC_EFFECT_CONTRACT_GATE_2026-10-18.md` y `NCS_M0_EFFECT_RECONCILIATION_SETTLEMENT_CONTRACT_2026-10-18.md`. No se debe duplicar esa investigación ni introducir `effectBoundary.prepare` por analogía en la transición genérica.
- PB-08 permanece OPEN/UNKNOWN respecto a la obligación de consumir ese puerto; no se demuestra bypass ni incumplimiento. El resultado refina el alcance, no crea nuevo contrato ni cambia gates.
- Solo documentación; runtime/tests/workflows/configuración/dispositivo sin cambios; tests/CI/Actions no ejecutados. M0 INCOMPLETO; D1-IMPLEMENTATION NO AUTORIZADA; authorization NOT_EVALUATED; raíz PENDING/UNKNOWN; efectos protegidos STOP.

---

## DELTA — PB-08: TRAZA ACOTADA DE INTEGRACIÓN (2026-10-27)

- Se amplió [NCS_M0_PB08_EFFECT_BOUNDARY_STATIC_REVIEW_2026-10-27.md](BUILD/NCS_M0_PB08_EFFECT_BOUNDARY_STATIC_REVIEW_2026-10-27.md), commit `c42debfc241c3785e2e68c696165532606d8d2b7`.
- En seis módulos de integración/consumo identificados por ruta y blob no aparece referencia literal a `executeProtectedTransition`, `protected-transition` ni `effectBoundary.prepare`. Es evidencia negativa limitada a esos seis archivos, no una búsqueda exhaustiva ni prueba de ausencia de integración indirecta.
- Resultado: integración de la transición con esos módulos no demostrada; PB-08 OPEN/UNKNOWN. Próximo paso: inspeccionar los restantes módulos NCS pertinentes solo si el grafo/árbol de imports lo justifica; no repetir el censo general.
- Solo documentación; no runtime/tests/workflows/configuración/dispositivo; no tests/CI/Actions. Gates intactos.

---

## DELTA — PB-08: REVISIÓN ESTÁTICA DE EFFECTBOUNDARY (2026-10-27)

- Nuevo artefacto: [NCS_M0_PB08_EFFECT_BOUNDARY_STATIC_REVIEW_2026-10-27.md](BUILD/NCS_M0_PB08_EFFECT_BOUNDARY_STATIC_REVIEW_2026-10-27.md), commit `9f76af9cc02c49aca2fd94e8ff9135aa086874bb`.
- Hallazgo estático acotado: `createCorePorts` expone `effectBoundary.prepare` con fallback `NOT_IMPLEMENTED`, pero `executeProtectedTransition` no lo invoca antes de `conditionalCommit.commit` (blob de transición `39a602b80cda8f3939b2ffed7e726d06c21b077f`, L79-L205; commit en L194). No se concluye que sea un bypass de producción ni un efecto externo alcanzable; faltan caller/alcance y reconciliación contractual.
- PB-08 sigue OPEN/UNKNOWN; no se modifica código ni se propone parche por inferencia. Siguiente paso documental: rastrear solo callers de `executeProtectedTransition` en NCS y contrastar con STEP 3/EffectBoundary.
- Solo documentación; runtime/tests/workflows/configuración ejecutable/dispositivo sin cambios; tests/CI/Actions no ejecutados. Gates canónicos sin cambio: M0 INCOMPLETO; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; authorization NOT_EVALUATED; raíz PENDING/UNKNOWN; efectos protegidos STOP.

---

## DELTA — MATRIZ DOCUMENTAL DE VERIFICACIÓN DE LA FRONTERA PROTEGIDA (2026-10-27)

- Nuevo artefacto: [NCS_M0_PROTECTED_BOUNDARY_VERIFICATION_MATRIX_2026-10-27.md](BUILD/NCS_M0_PROTECTED_BOUNDARY_VERIFICATION_MATRIX_2026-10-27.md), commit `b84f11d6f18a8926991447f1a2c479d1e9a24268`.
- Define PB-01…PB-09 como etiquetas documentales para verificar que la primera creación no continúe hacia operaciones protegidas, que APIs directas no eludan wrappers, que Chronicle hijo no pierda admisión y que los fallos/release incierto permanezcan cerrados.
- La matriz no legitima primera creación, no demuestra una frontera implementada ni cambia estados. Primer paso siguiente: revisión estática focalizada PB-01/PB-02/PB-08 con ruta, SHA/blob, líneas y callers exactos; si falta evidencia, UNKNOWN. Reutilizar el mapa P-01 y ledgers D1; no repetir el censo general.
- Solo documentación: sin cambios runtime/tests/workflows/configuración/dispositivo; tests/CI/Actions no ejecutados.
- Estado canónico sin cambio: M0 INCOMPLETO; D0/D1-DESIGN/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; authorization NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; primera creación y efectos protegidos STOP.

---

## DELTA — CANAL HUMANO HISTÓRICO Y LÍMITE DE APLICABILIDAD P-01 (2026-10-27)

- Reconciliado el registro histórico de STEP 7: el teléfono/canal actual fue seleccionado como candidato para investigar transmisión de aprobación constitucional; C0 continúa UNESTABLISHED y no hay mecanismo/enrollment seleccionado. No debe pedirse al propietario que vuelva a escoger el candidato ya elegido.
- Esa selección no es autorización de raíz, no declara confiable el dispositivo y no define la primera creación de Continuity local no autoritativo. El mapa STEP 7 mantiene sin resolver la ceremonia de reconocimiento inicial y el enforcement protegido.
- Brecha ampliada en `NEXO_NCS/BUILD/NCS_M0_P01_FIRST_CREATION_AUTHORITY_RULE_GAP_2026-10-27.md`; no se infiere consentimiento constitucional, commissioning ni permiso de escritura.
- Gates intactos: M0 INCOMPLETO; P-01/P01-A/P01-G OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; efectos protegidos STOP.
- Solo documentación; sin cambios ejecutables, tests, workflows o configuración; no se ejecutaron tests/CI/Actions.

---

## DELTA — CRUCE DE INVESTIGACIÓN HISTÓRICA DE AUTORIDAD P-01 (2026-10-27)

- Actualizado `NEXO_NCS/BUILD/NCS_M0_P01_FIRST_CREATION_AUTHORITY_RULE_GAP_2026-10-27.md` para contrastar la brecha con la investigación histórica `docs/nexo/NEXO_AUTHORITY_FOUNDATION_BOOTSTRAP_NO_ROOT_DISASTER_RECOVERY_RESEARCH_V1_2026-09-24.md`.
- Resultado acotado: la investigación corrobora que la autoridad constitucional no puede derivarse circularmente del estado recuperado y que la recuperación humana requiere gobernanza explícita; está marcada RESEARCH ONLY y no define la legitimidad de la primera escritura local no autoritativa de Continuity. La brecha específica P01-A/P01-G sigue PENDING/UNKNOWN.
- Búsqueda documental limitada por términos; no se afirma ausencia global ni se reabren auditorías cerradas.
- Gates intactos: M0 INCOMPLETO; P-01/P01-A/P01-G OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; efectos protegidos STOP.
- Solo documentación. Sin cambios ejecutables, tests, workflows o configuración; no se ejecutaron tests/CI/Actions.

---

## DELTA — BRECHA DE REGLA LEGÍTIMA P-01 (2026-10-27)

- Nuevo artefacto: NEXO_NCS/BUILD/NCS_M0_P01_FIRST_CREATION_AUTHORITY_RULE_GAP_2026-10-27.md, commit 940f1f8f1ebd21bb131e44ccdd967f0d723a4a5e.
- Reconciliación limitada: la opción A de alcance y la opción B de separación del bootstrap no legitiman por sí solas la primera creación del archivo Continuity. STEP 7 requiere una Trust Foundation reconocida y conserva STOP BEFORE CODE; no se encontró una regla explícita aceptada en los artefactos revisados, sin afirmar ausencia en fuentes no consultadas.
- No se crea autoridad paralela ni se amplía por analogía el contexto constitucional. La regla legítima sigue PENDING/UNKNOWN; se reutiliza la línea de meta M0 existente.
- Gates intactos: M0 INCOMPLETO; P-01/P01-A/P01-G OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; efectos protegidos STOP.
- Solo documentación; sin cambios ejecutables ni tests/CI/Actions.

---
## DELTA — OBJETO CANDIDATO EXACTO P-01 Y MAPA DE CAMPOS (2026-10-27)

- Nuevo artefacto: `NEXO_NCS/BUILD/NCS_M0_P01_EXACT_CANDIDATE_OBJECT_AND_FIELD_CONSUMER_MAP_2026-10-27.md`, commit `1be36c02ed93b2c833f3be014d3a25ea05ebfab0`.
- El candidato primario queda delimitado por clase/frontera: archivo Continuity ausente identificado por el `filePath` real de `openNexoContinuityOwner`, envelope `NEXO_CONTINUITY_STORE` v1, revisión y snapshot. No se inventa una ruta universal: `continuity.json` es un nombre de layout propuesto, no una ruta forzada por las factories actuales.
- Se separan directorio de instancia, Continuity, Chronicle, locks/owner records, temporales y estado de mundo/Lúmina/legacy memory. El uso conocido de `doNotRepeat`, reconstrucción/linaje y journal puede influir en control de flujo/recuperación; no acredita autoridad, pero impide asumir que el archivo carece de consecuencias operativas.
- P01-A/B/G y la legitimidad de la primera creación siguen OPEN/UNKNOWN; no se escogió protocolo ni se creó estado. Solo documentación; sin cambios ejecutables ni tests/CI/Actions.

---

## DELTA — CLASIFICACIÓN DEL OBJETO Y ALCANCE DE AUTORIDAD P-01 (2026-10-27)

- Nueva nota: `NEXO_NCS/BUILD/NCS_M0_P01_OBJECT_CLASSIFICATION_AND_AUTHORITY_SCOPE_2026-10-27.md`, commit `5f4bc79705dc4a0c653ffadf845494ddb0641415`.
- Inventario actualizado en sección 30, commit `8c1cbf9dc7e419eea6dd5d3150c9677656f81a25`.
- Hallazgo: no debe suponerse que el almacenamiento operativo M0 requiere automáticamente establecer una raíz constitucional; tampoco debe suponerse que la intención no autoritativa legitima su creación o prueba aislamiento. Primero hay que clasificar el objeto real y sus consumidores; luego determinar la regla legítima aplicable.
- Sin cambio de gates: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; P01-A/B/G OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; efectos protegidos STOP.
- Solo documentación; sin cambios ejecutables ni tests/CI/Actions.

---

## DELTA — CRUCE P-01 CON LÍNEA DE META M0 (2026-10-27)

- Nueva reconciliación: `NEXO_NCS/BUILD/NCS_M0_FINISH_LINE_P01_DEPENDENCY_CROSSWALK_2026-10-27.md`, commit `d1c4ba548c30f9cb8a1982428b31e06da78c5e2b`.
- Inventario indexado en sección 29, commit `ef42e2513c8eb079f9feb557b06cf66d439bed64`.
- Conclusión: P01-A/G y el protocolo operacional de bootstrap siguen bloqueando M0_BUILD_COMPLETE porque la línea de meta exige un protocolo aprobado de primera creación y evidencia asociada. El gate de efectos protegidos es independiente y permanece STOP.
- No existe en los artefactos examinados una decisión aceptada que excluya bootstrap del alcance M0; no se introduce esa exclusión por inferencia.
- Estado canónico sin cambios: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; efectos protegidos STOP.
- Solo documentación; no se modificaron runtime/tests/workflows/configuración y no se ejecutaron tests/CI/Actions.

---

## DELTA — FRONTERA DE DECISIÓN DE PRIMERA CREACIÓN (2026-10-27)

- Nueva nota: `NEXO_NCS/BUILD/NCS_M0_P01_FIRST_CREATION_DECISION_BOUNDARY_2026-10-27.md`, commit `9b18cc275e84e834f31a8f1dcaa9bb6d569915fa`.
- Inventario actualizado con sección 28, commit `d5cc0461eab4cd8943f4ec4e2632c2d87a3d2f27`.
- Distinción central: que el objeto sea no autoritativo no demuestra por sí solo la legitimidad de su primera creación; una autorización normativa tampoco demuestra aislamiento, quiescencia, exclusión de escritores ni persistencia correcta. Las dos condiciones descritas son brechas de decisión, no opciones ratificadas.
- P01-A/P01-G siguen OPEN/UNKNOWN; M0 INCOMPLETO; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; efectos protegidos STOP.
- Solo documentación; sin cambios ejecutables ni ejecución de pruebas/CI/Actions.

---

## DELTA — P01-A / P01-G: FRONTERA DE LEGITIMIDAD REVISADA (2026-10-27)

- Nueva revisión: `NEXO_NCS/BUILD/NCS_M0_P01_ROOT_LEGITIMACY_BOUNDARY_REVIEW_2026-10-27.md`, commit `2e3d496a93e16f9e8861ff4ec6af91de4abc6baa`.
- Inventario actualizado con sección 27, commit `cf62a4a47c3f45911fe87ff188372937fda430b3`.
- STEP 7 confirma que Constitution Authority Context debe establecerse desde una Trust Foundation ya reconocida; el gate existente es STOP BEFORE CODE. En los artefactos examinados no hay una frontera implementada que legitime la primera creación del almacenamiento M0.
- Conclusión limitada a la evidencia documental inspeccionada: P01-A/P01-G OPEN/UNKNOWN. No crear autoridad paralela ni seleccionar filesystem/lock para compensar la legitimidad ausente.
- Gates intactos; solo documentación. No se cambiaron runtime/tests/workflows/configuración ni se ejecutaron pruebas/CI/Actions.

---

## DELTA — ESTADO DE DECISIONES P-01 RECONCILIADO (2026-10-27)

- Nueva nota: `NEXO_NCS/BUILD/NCS_M0_P01_DECISION_STATE_RECONCILIATION_2026-10-27.md`, commit `59fa87ba1569915fb88d9cd571e0298e04bb1139`.
- Inventario actualizado con sección 26, commit `870aea69f71beeafb30173f00bcdb2b462198d65`.
- A (alcance acotado no autoritativo) y B (inicialización explícita separada del commit normal) están aceptadas como decisiones de diseño en sus respectivos ámbitos. Eso no cierra P01-C: protocolo operacional, quiescencia, exclusión efectiva, resultado observable y reconciliación permanecen pendientes.
- Gates intactos: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; efectos protegidos STOP.
- Solo documentación; no runtime/tests/workflows/configuración, ni pruebas/CI/Actions ejecutados.

---

## DELTA — ENLACES DOCUMENTALES P-01 VERIFICADOS (2026-10-27)

- Nota de enlace creada: `NEXO_NCS/BUILD/NCS_M0_P01_DOCUMENTATION_LINKAGE_CHECKPOINT_2026-10-27.md`, commit `06fd872814b77f5fdd3c5426fda9d1e2a93c3aa1`.
- Inventario actualizado con sección 25, commit `70f379157da723096da9a4f9201b3febe66586a9`; indexa la nota de enlace y aclara el estado del intento previo.
- La Opción A de alcance y la Opción B de procedimiento son ejes diferentes. P-01 sigue OPEN/UNKNOWN; M0 INCOMPLETO; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; efectos protegidos STOP.
- Solo documentación: no se cambiaron runtime/tests/workflows/configuración ni se ejecutaron pruebas, CI o Actions.

---

## DELTA — P-01: MATRIZ DE DECISIONES INDEPENDIENTES (2026-10-27)

- Nuevo artefacto: `NEXO_NCS/BUILD/NCS_M0_P01_BOOTSTRAP_DECISION_MATRIX_2026-10-27.md`, commit `422342da2ce830fe736c9b675435508f4a24fe5a`. Divide P-01 en ocho dimensiones: objeto/no autoridad; aislamiento operacional; procedimiento/quiescencia; creación exclusiva; clasificación de estado; UNKNOWN/reconciliación; autoridad canónica; y pruebas/SHA.
- Inventario §24 indexa la matriz, commit `256703c664db7721ff5af8cce10f34334799b16b`.
- La matriz separa preguntas que no se sustituyen entre sí: creación exclusiva ≠ quiescencia; store committed ≠ autoridad; UNKNOWN ≠ retry; evidencia estática ≠ prueba end-to-end.
- P-01 continúa OPEN/UNKNOWN; M0 INCOMPLETO; D1/D2/D3 sin cambio; implementación NO AUTORIZADA; raíz PENDING/UNKNOWN; efectos protegidos STOP. No se modificaron runtime/tests/workflows/configuración ni se ejecutaron pruebas/CI/Actions.

---

## DELTA — P-01 CRUZADO CONTRA LA LÍNEA DE META M0 (2026-10-27)

- Inventario §23, commit `3e41901569e0af3ce5dfb25973c0a4934e8bfd8c`: mapea criterios existentes de la línea de meta M0 a evidencia disponible, estado probatorio y faltantes concretos para P-01.
- No crea otra línea de meta. Resultado: alcance Opción A elegido, pero P-01 no pasa; la ruta Chronicle puede continuar desde bootstrap hacia admisión/PREPARED/dispatch y mutación Chronicle; quiescencia general, creación exclusiva ante todos los escritores y protocolo de UNKNOWN no están demostrados.
- Tests/CI: no verificados para el SHA exacto requerido; YAML de workflow no prueba ejecución. Se requiere contrato congelado y autorización separada antes de pruebas.
- P-01 permanece OPEN/UNKNOWN; M0 INCOMPLETO; D1/D2/D3 siguen en estados canónicos; implementación no autorizada. Sin cambios ejecutables, tests, CI o Actions.

---

## DELTA — P-01: MATRIZ DIRIGIDA DE INICIALIZACIÓN Y CONSUMIDORES (2026-10-27)

- Inventario §22, commit `8b289845961653d8f85b32aa92d233e4a532d042`: relaciona el servicio de Continuity, snapshot, store y los tres callers estáticos relevantes con los límites de evidencia de cada uno.
- Resultado: la Opción A de alcance (almacenamiento local M0 estrictamente no autoritativo) está elegida, pero la separación arquitectónica no está demostrada. La ruta Chronicle puede continuar desde inicialización a admisión/ejecución dentro de la misma invocación; `simulate.mjs` enlaza la ausencia de estado de simulación con inicialización; `assistants.mjs` es un flujo compuesto Nexo/Lúmina/world-state.
- P-01 sigue OPEN/UNKNOWN: protocolo concreto, quiescencia, autoridad aplicable y creación exclusiva ante todos los escritores relevantes no están demostrados. Preservar corrupto/inválido; errores o resultados ambiguos → UNKNOWN/STOP; sin retry automático.
- No crear autoridad paralela ni ampliar Constitution Authority Context por analogía. No se cerró P-01 ni se autorizó implementación. Sin cambios ejecutables/tests/CI/Actions.

---

## DELTA — ORDEN PROPUESTO PARA RESOLVER P-01…P-10 SIN REPETIR CENSOS (2026-10-27)

- Inventario §21, commit `8606cb600f4d155fdaa7542bdcb47ef68f74aa27`: establece una secuencia documental propuesta para P-01…P-10 basada en el registro canónico existente.
- Orden: P-01 bootstrap y P-02 fronteras de dominio como entradas de diseño; P-03 admisión; P-04 locks; P-05/P-06 incertidumbre y stale; P-07 rutas reservadas; P-08 compatibilidad API/CLI; P-09 aristas pendientes contra snapshot concreto; P-10 matriz final de evidencia.
- Dependencias descritas como orden de trabajo, no como nuevas decisiones ratificadas. Si falta decisión del propietario o evidencia, conservar PENDING/UNKNOWN y detener la inferencia dependiente.
- No se cerró ni renumeró P-01…P-10. Sin cambios ejecutables, tests, CI o Actions; gates canónicos intactos.

---

## DELTA — CONDICIONES DE SALIDA PROPUESTAS PARA P-02 / P-HIST-08 (2026-10-27)

- Inventario §20, commit `51af570188b453c6547a95626cf9c6721964ba05`: concreta criterios documentales para las excepciones `assistants.mjs` y `simulate.mjs`, reutilizando P-02/P-HIST-08 y el manifiesto D1 existentes.
- `assistants.mjs`: decidir exclusión M0 o integración compuesta con solo la suboperación Nexo bajo admisión de instancia; separar explícitamente estado del mundo/memoria Lúmina y no prometer atomicidad multi-store sin contrato.
- `simulate.mjs`: decidir exclusión o frontera propia; definir inicialización de Continuity ausente y tratamiento de ruta legacy/legacyMemory sin inferir autoridad a partir de estado de simulación.
- Regla de cierre: una exclusión ratificada se registra como `OUT OF SCOPE BY DECISION`, no como bloqueo técnico. Sin decisión del propietario o evidencia de prueba vinculada al SHA, mantener `OPEN / UNKNOWN`. La matriz es propuesta documental, no ratificación ni autorización de implementación.
- Sin cambios ejecutables ni tests/CI/Actions. Gates canónicos intactos.

---

## DELTA — CALLERS RECONCILIADOS CON MANIFIESTO D1; EXCEPCIONES SIGUEN SIENDO SOLO DE DISEÑO (2026-10-27)

- Inventario §19, commit `462f1a63377c058415e5ce32cfa090c18b5d5f0b`: el manifiesto D1 existente ya clasifica `scripts/assistants.mjs` y `scripts/simulate.mjs` como `EXPLICIT_EXCEPTION — DESIGN ONLY`; el registro mantiene P-HIST-08 y P-02 abiertos.
- Esto resuelve la clasificación del hallazgo §18 sin repetir el censo: no son consumidores desconocidos nuevos, pero su exclusión no equivale a bloqueo de runtime, inaccesibilidad ni aislamiento Nexo/Lúmina probado. No se declara vulnerabilidad por esta observación aislada.
- Pendiente: conservar explícita la diferencia entre exclusión del alcance M0, comportamiento ejecutable actual y evidencia requerida para afirmar aislamiento/inaccesibilidad. No cerrar P-02/P-HIST-08 sin decisión del propietario.
- No se ejecutaron pruebas/CI/Actions ni se modificó runtime/workflows. Gates canónicos sin cambios: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autoridad `NOT_EVALUATED`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — DOS CALLERS DIRECTOS FUERA DE LAS RAÍCES EXPLÍCITAS DEL IMPORT-GRAPH TEST (2026-10-27)

- Inventario §18, commit `9fc9d55e4e55f071b2ec19515d34e5a6c9049f38`: cruce estático confirma que `scripts/simulate.mjs` (blob `1b5e39b681486f583c1779770c52dd913227dfa1`) y `scripts/assistants.mjs` (blob `d31c6dba86159ee0403f0cc1c236b89863e4d5cb`) llaman directamente a `openNexoContinuityOwner`, pero no son raíces explícitas de `auditNexoImportGraph` en `entrypoint.test.mjs`.
- `src/nexo/application/chronicle-append.mjs` (blob `5a20044bcddbaee79d0117934eefaea5f3b2c3bc`) sí está afirmado como alcanzado transitivamente por el test desde sus raíces. Este contraste no declara vulnerabilidad ni decide si simulate/assistants están dentro del alcance D1; esa clasificación debe reutilizar el censo y contrato existentes.
- Siguiente paso: contrastar únicamente estos dos callers con el alcance D1 ya documentado, sin rehacer el inventario completo. Sin tests/CI/Actions ni cambios ejecutables. Gates intactos.

---

## DELTA — TRAZABILIDAD B.5–B.7 REFINADA; CONSULTA DIRECTA DE ACTIONS BLOQUEADA POR EL CONECTOR (2026-10-27)

- Inventario §17 actualizado en commit `ba9a20ce519be4f10f92062fa5b6548ff8ff6984`. Corrección importante: `tests/nexo/entrypoint.test.mjs` sí implementa un recorrido recursivo de imports/re-exports estáticos desde dos raíces y guardas explícitas de módulos legacy; no describirlo como prueba superficial.
- Límite demostrado por inspección del código: ese recorrido usa regex para imports/exports estáticos y dos raíces declaradas; no prueba por sí solo `import()` dinámico, resolución por alias/loader, todos los callers del repositorio ni cada ruta indirecta potencial. Los tests de protected transition y Chronicle respaldan propiedades locales, no legitimidad constitucional global.
- Se intentó consultar solo lectura el historial con `mcp__GitHub__fetch` hacia endpoints públicos REST de Actions y la página del workflow; el conector rechazó esas URLs con `INVALID_ARGUMENT` (“not an allowed public GitHub repository or search endpoint”). Por tanto, la documentación oficial de GitHub describe una API existente, pero esa consulta no produjo datos de ejecuciones en esta sesión. No usarla como evidencia de run, y no lanzar/repetir workflows.
- Siguiente tarea: cruzar las dos raíces de `auditNexoImportGraph` con el censo de callers ya existente y enumerar solo las rutas fuera de alcance. No rehacer el censo ni cambiar tests/runtime.
- Sin ejecución de tests/CI/Actions ni cambios ejecutables. Gates intactos: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autoridad `NOT_EVALUATED`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — COBERTURA DE TESTS NO EQUIVA A CRITERIOS DE CIERRE (2026-10-27)

- Inventario §17, commit `e57a316fdfa14abcafdbdc51d8bed3caa1808822`: inspección estática de `entrypoint.test.mjs`, `protected-transition.test.mjs` y `chronicle-runtime.test.mjs` identifica cobertura útil, pero no demuestra exhaustividad del grafo de callers/no-bypass ni autoridad constitucional independiente.
- Esta es una limitación de evidencia, no una afirmación de que las pruebas definitivamente no cubran esos casos. Falta mapear cada criterio B.5–B.7 del documento de línea de meta al test/assertion exacto y a una ejecución ligada al SHA.
- No se ejecutaron tests ni CI. No se alteró runtime/workflows. Gates intactos: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autoridad `NOT_EVALUATED`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — LIMITACIÓN DE CONSULTA DE HISTORIAL DE ACTIONS DOCUMENTADA (2026-10-27)

- Inventario §16, commit `5c67bb47d011b2762411c5e865c1ec03bbee51e8`: los path filters de ambos workflows M0 no incluyen `NEXO_NCS/STATUS.md` ni `NEXO_NCS/BUILD/**`; los checkpoints documentales no son evidencia de disparo de CI.
- La herramienta de runs disponible en esta sesión solo consulta runs asociados a un commit y declara filtro de pull requests/primera página. No hay acción expuesta de solo lectura para listar historial por workflow/archivo. No se inventó run ID ni se usó una acción de re-ejecución.
- Enlaces de inspección manual de historial, solo lectura:
  - https://github.com/snowdenxrp/aldea-ia/actions/workflows/nexo-m0-acceptance.yml
  - https://github.com/snowdenxrp/aldea-ia/actions/workflows/nexo-m0-repair-crash-cuts.yml
- Criterio: registrar `run_id`, `head_sha`, evento, conclusión, pasos ejecutados y blobs de test/runtime. Sin esa relación, `CI NO VERIFICADO`; no inferir éxito ni fallo.
- Sin ejecución de tests/CI/Actions y sin cambios ejecutables. Gates intactos: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autoridad `NOT_EVALUATED`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — WORKFLOWS M0 IDENTIFICADOS; EJECUCIÓN AÚN NO VINCULADA A SHA (2026-10-27)

- Corrección documentada en el inventario §15, commit `4059f658038c09cdf78607af625c8ebd5fde43e9`: sí existen workflows dedicados en esta rama.
- `.github/workflows/nexo-m0-acceptance.yml` (blob `60323063fe6656eb7e7710825f327fa7e39526c3`) selecciona `chronicle-runtime.test.mjs` y `continuity-migration.test.mjs` bajo triggers/path filters específicos.
- `.github/workflows/nexo-m0-repair-crash-cuts.yml` (blob `35e93581fd33912165f7adfb9656952e76c567fa`) también ejecuta `continuity-migration.test.mjs` y regresiones de reparación.
- Por tanto, §14 queda precisado: la ausencia de `continuity-migration.test.mjs` en el script general `package.json` no implica que falte de todos los runners.
- No se encontró en esta revisión un run ID verificable asociado al SHA exacto de los tests/runtime. El status combinado del commit documental no tenía checks; esto no permite inferir resultado de commits de implementación.
- Próximo paso: verificar historial de Actions, `head_sha`, jobs, pasos y conclusión de un run existente; no disparar ni reintentar workflows.
- Sin cambios ejecutables ni ejecución de tests/CI/Actions. Gates intactos: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autoridad `NOT_EVALUATED`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — MATRIZ ESTÁTICA DE TESTS Y SELECCIÓN DEL RUNNER (2026-10-27)

- Inventario ampliado en §13–14: [NCS M0 bootstrap objects and consumers inventory](BUILD/NCS_M0_BOOTSTRAP_OBJECTS_AND_CONSUMERS_INVENTORY_2026-10-27.md), commit `492d15a159fbed0f9e07cb02c8865e9e002ea8d2`.
- Blobs inspeccionados: `chronicle-runtime.test.mjs` `0bf35f0dc1aadb121a8b2145b4963bacd5641c04`; `continuity-migration.test.mjs` `0bef1b93c6268042f14830c97e084d0a543e05f4`; `package.json` `e45dc6d215db53ea2758009cd501f565634e3610`; `runtime.js` `9d3d5109753e8ba96fc287c269da275112645523`; `owner-backed-runtime.mjs` `a7a014489209273ce78d0103afa785728d4c467c`.
- Hallazgo de selección: el script `test` de `package.json` sí enumera `chronicle-runtime.test.mjs`, pero no enumera `continuity-migration.test.mjs` en la cadena inspeccionada. Esto no prueba que ningún otro runner ejecute este último. Los workflows CI reales aún no se han enumerado ni verificado.
- Siguiente paso: identificar workflow real y selección de tests; verificar si existe un run previo con SHA exacto. No ejecutar tests/CI ni cambiar workflows.
- Sin cambios ejecutables. Gates intactos: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autoridad `NOT_EVALUATED`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — CRUCE CHRONICLE CON OWNER-BACKED RUNTIME (2026-10-27)

- Ampliado el inventario existente, §11–12: [Inventario de bootstrap y consumidores](BUILD/NCS_M0_BOOTSTRAP_OBJECTS_AND_CONSUMERS_INVENTORY_2026-10-27.md), commit `bddf1e096bc282f3f426a3d1aa3a8011c5136c36`.
- Fuentes de la cadena: `chronicle-effect.mjs` blob `6daf742eb0048724557151a728bf807613a854e9`; `chronicle-observation.mjs` blob `82c7531fcb143f38a5f121ffcc5b5ab44a9d419f`; `owner-backed-runtime.mjs` blob `a7a014489209273ce78d0103afa785728d4c467c`.
- Hallazgo estático acotado: el runtime exige confirmación de PREPARED y revisión incrementada antes del dispatch; después exige reconciliación y confirmación del resultado terminal. UNKNOWN no se promueve a completado. Esto describe el módulo inspeccionado, no demuestra autorización constitucional, cierre de entrypoints ni efecto externo real.
- Próximo paso acotado: cruzar los tests existentes con PREPARED, recuperación, postcondition y resultado terminal para registrar cobertura documental y brechas; no ejecutar tests ni CI sin autorización separada.
- Sin cambios ejecutables y sin tests/CI/Actions. Gates intactos: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autoridad `NOT_EVALUATED`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — LECTORES CHRONICLE Y LÍMITES DE LA API PÚBLICA (2026-10-27)

- Ampliado el inventario existente, §10: [Inventario de bootstrap y consumidores](BUILD/NCS_M0_BOOTSTRAP_OBJECTS_AND_CONSUMERS_INVENTORY_2026-10-27.md), commit `89689aa1fb29e1d52c6556aaf3e21702571ca875`.
- Fuentes adicionales: `application/index.mjs` blob `fd2f219f5f3731cb0badfe0b4ab2f26afdea14c3`; `adapters/chronicle-effect.mjs` blob `6daf742eb0048724557151a728bf807613a854e9`; `core/chronicle-settlement-contract.mjs` blob `4d04930cbf67b5943916cc497dd44b14c87e27bd`; `scripts/nexo.mjs` blob `e471eb478a09aa8a9a8323795583e198cdf0a127`.
- La API pública consultada expone `runNexoChronicleAppend` como caso de uso mutador Chronicle; adapter/store hacen lectura local para idempotencia/observación y append. El contrato estructural de settlement no es autenticación, atribución causal ni garantía de durabilidad.
- La ausencia de una exportación pública de lectura Chronicle no demuestra ausencia de imports internos/externos. La validación de rutas contra raíz legítima, los consumidores privados y las pruebas de caminos éxito/conflicto/UNKNOWN siguen abiertos. No se cierra D1.
- Sin cambios ejecutables ni tests/CI/Actions. Gates intactos: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autoridad `NOT_EVALUATED`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — MATRIZ DE CONSUMIDORES Y ARISTAS DE BOOTSTRAP (2026-10-27)

- Inventario ampliado con matriz de consumidores concretos de `missions`, `attempts`, `doNotRepeat`, `executions`, `effectJournal`, entradas Chronicle, locks y `owner.json`: [Inventario de bootstrap y consumidores, §9](BUILD/NCS_M0_BOOTSTRAP_OBJECTS_AND_CONSUMERS_INVENTORY_2026-10-27.md), commit `5a1676df7d95270ae52dc587fb2edda8084014fd`.
- Evidencia adicional de fuentes de la rama: `continuity-snapshot.mjs` blob `56cbd1753f1fa3fb67c3592e5a5664b58d96c4c3`; `continuity-operations.mjs` blob `cc295e3bf9fe1c0c4ae7e0de172d0d22e8d9b3c5`; `continuity-queries.mjs` blob `e1915e94e53e71d37a37952fead37ba62bdae79a`; `orchestrator.js` blob `de257324cabfaae69219f71e598bb83c1aafc0a1`.
- Aristas todavía abiertas: admisión → runtime/adapter; legacy memory → snapshot Continuity; journal → dispatch/settlement/reconciliation; queries → snapshot dentro del alcance D2; locks locales → límites de escritores no cooperantes. No se declara cerrado el grafo D1.
- La evidencia apoya que el estado es operacionalmente significativo; no acredita autoridad constitucional ni que cada efecto real quede reflejado por el journal. La proyección legacy conserva las cinco colecciones y requiere contrato de legitimidad/separación Nexo-Lúmina.
- Sin cambios de runtime/tests/workflows/configuración ejecutable; no se ejecutaron tests, CI ni Actions. Gates sin cambios: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; `authorization: NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — INVENTARIO DE OBJETOS DE BOOTSTRAP Y CONSUMIDORES (2026-10-27)

- Nuevo documento: [NCS M0 — Inventario estático de objetos de bootstrap y consumidores](BUILD/NCS_M0_BOOTSTRAP_OBJECTS_AND_CONSUMERS_INVENTORY_2026-10-27.md), commit `6d99174afcc2b38aba6754c1e1c02def83b7bf57`.
- Contraste estático realizado con blobs concretos de `nexo-chronicle-session.mjs`, `chronicle-append.mjs`, `continuity-service.mjs`, `continuity-store.mjs`, `chronicle-store.mjs`, decisión de estado ausente, contrato de raíz y manifiesto D1.
- Se separan: stores operacionales Continuity/Chronicle; locks por-store y sus `owner.json`; temporales; y el lock compartido de instancia que solo aparece como propuesta de diseño. `continuity.json`/`chronicle.json` son nombres del layout propuesto, no rutas forzadas por las factories actuales.
- Conclusión limitada: Continuity participa en admisión/reconstrucción y Chronicle en append; por ello no está probado que sean «sin consecuencias operativas». Tampoco está demostrado que constituyan raíz constitucional. Alcance local sigue `UNKNOWN/PENDING`.
- Se conserva la opción B como separación de operaciones aceptada en diseño; la precondición legítima para crear el primer estado sigue sin definirse/verificarse. Las banderas de inicialización no son autoridad; la ruta Chronicle puede continuar más allá de crear stores en la misma invocación según inspección estática.
- Siguiente paso acotado: mapear los consumidores ya conocidos a objetos/colecciones y añadir solo aristas no resueltas; no repetir el censo D1 completo.
- Sin cambios de runtime, tests, workflows ni configuración ejecutable; no se ejecutaron pruebas, CI ni Actions. Gates intactos: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; `authorization: NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — ALCANCE DE BOOTSTRAP Y AUTORIDAD LOCAL SEPARADOS (2026-10-27)

- Registro de decisiones ampliado con la sección 11: [D0–D3 Decision Register](BUILD/NCS_M0_D0_D1_D2_D3_DECISION_REGISTER_2026-10-24.md), commit `21d476930a99e63d2c9326b673dfca2f34710333`.
- Se separan dos preguntas antes mezclables: (1) si el bootstrap crea únicamente almacenamiento local no autoritativo o toca estado constitucional/genesis; (2) qué regla aprobada legitima la primera creación local.
- Alternativas documentadas: L (almacenamiento interno estrictamente no autoritativo, sujeto a aceptación explícita y contratos); C (estado constitucional/genesis, bloqueado hasta base de confianza y frontera independiente); U (alcance no demostrado, estado conservador actual UNKNOWN/BLOCKED).
- No se inventó `BootstrapAuthority`, no se amplió por analogía Constitution Authority Context y no se convirtió el alcance L en permiso para inicializar. Se exige identificar objetos/archivos y consumidores antes de decidir.
- No se cierran P-01…P-10 ni se cambia la línea de meta M0 existente. No se modificaron runtime/tests/workflows/configuración ejecutable; no se ejecutaron tests, CI ni Actions.
- Gates intactos: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; `authorization: NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## DELTA — ALCANCE B2 SIGUE PENDIENTE (2026-10-27)

- Registro actualizado: [NCS M0 D0–D3 — registro de decisiones](BUILD/NCS_M0_D0_D1_D2_D3_DECISION_REGISTER_2026-10-24.md), sección 10, commit `0275b124d56b20c009c5461a67365210922d4d75`.
- Pregunta pendiente documentada: si B2 exige aislar toda inicialización explícita local no autoritativa de la admisión/PREPARED/dispatch/Chronicle en la misma invocación (A), si aplica solo a rutas con alcance de efecto y exclusiones expresas (B), o si se conserva sin selección hasta cerrar alcance y evidencia (C).
- Estado de decisión actual: C — no seleccionar todavía. Es una recomendación conservadora de trabajo, no ratificación del propietario. B2 sigue PROPUESTA / NO RATIFICADA.
- No se cierran ni renumeran P-01…P-10. No se creó una segunda línea de meta; sigue vigente `NCS_M0_FINISH_LINE_AND_ACCEPTANCE_CRITERIA_2026-10-24.md`.
- Siguiente paso: resolver esta pregunta solo con el alcance M0 aceptado y el manifiesto D1 vigente; después actualizar la trazabilidad existente. No repetir el censo salvo cambio de fuente.
- Sin cambios de runtime, tests, workflows o configuración ejecutable; no se ejecutaron pruebas, CI ni Actions.
- Gates sin cambio: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; `authorization: NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# DELTA — REVISIÓN ADVERSARIAL CONTRA LA LÍNEA DE META M0 EXISTENTE (2026-10-27)

- Nuevo documento: [Revisión adversarial del contrato candidato frente a línea de meta y decisiones canónicas](BUILD/NCS_M0_CANDIDATE_CONTRACT_ADVERSARIAL_RECONCILIATION_2026-10-27.md), commit `555f0c7f50939fa0fb1ddb676d1ab64b28b68b0d`.
- Hallazgo principal: **no crear otra línea de meta M0**. Ya existe `NCS_M0_FINISH_LINE_AND_ACCEPTANCE_CRITERIA_2026-10-24.md`, cuya base de cierre fue aceptada por el propietario; los criterios A1–A7 del contrato candidato deben mapearse como sub-obligaciones a los criterios A–E existentes, no reemplazarlos.
- Revisión cruzada realizada contra el registro D0–D3, el manifiesto D1, el contrato de raíz de instancia, las decisiones de bootstrap A/B y los contratos STEP 7 de Constitution Authority Context / Trust Foundation.
- No se halló contradicción que invalide las decisiones de alcance A u operacional B. Sí permanecen dependencias críticas: protocolo de bootstrap/quiescencia, cierre del grafo D1, definición de B2 como obligación de diseño y evidencia independiente de Trust Foundation. La inicialización de estado local no concede autoridad constitucional.
- B2 sigue candidato pendiente, no regla ratificada. La ruta Chronicle es una brecha estática identificada, no una prueba de ejecución ni una autorización para reparar.
- No se ejecutaron runtime/tests/CI/Actions ni se modificó runtime, tests, workflows o configuración ejecutable.
- Siguiente acción: resolver solo decisiones abiertas del registro D0–D3 y enlazar obligaciones a la línea de meta existente; no repetir el censo D1 sin cambio de fuente y no crear un segundo acta/línea de cierre.
- Gates intactos: M0 `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; exclusión global de repair `UNKNOWN`.

---

# DELTA — RECONCILIACIÓN DEL CANDIDATO CON DECISIONES CANÓNICAS A/B (2026-10-27)

- Revisé el contrato candidato contra `NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md`, `NCS_M0_ABSENT_STATE_INITIALIZATION_DECISION_2026-10-26.md`, `STEP_7_TRUST_FUNCTION_ROOT_ROLE_MAP_2026-10-08.md` y `STEP_7_MINIMUM_GENESIS_TRUST_FOUNDATION_CONTRACT_2026-10-08.md`.
- Se aclaró en la sección 9 del [contrato candidato](BUILD/NCS_M0_BOOTSTRAP_AUTHORITY_PERSISTENCE_BOUNDARY_CONTRACT_CANDIDATE_2026-10-27.md), actualización commit `5f14ed2542afb095fb493056496cc2ab3d4839b1`, que **Opción A y Opción B son ejes compatibles**: A delimita el alcance del estado local (estrictamente no autoritativo); B separa la inicialización explícita del commit condicional normal.
- Cuatro preguntas permanecen separadas: (1) qué estado local puede crear M0; (2) cómo se separa y protege la operación de creación; (3) qué precondición legítima permite solicitarla — aún `UNKNOWN/PENDING`; (4) qué autoriza efectos — permanece bajo los contratos de autoridad/enforcement y STOP.
- El mapa Trust Function/Root Role declara que el reconocimiento inicial independiente y la aplicación protegida real no están demostrados. Genesis Trust Foundation sigue candidato sujeto a ataque; no se creó `BootstrapAuthority` ni se amplió el contrato constitucional por analogía.
- B2 (bootstrap no debe cruzar silenciosamente al despacho) permanece propuesta para ataque, no decisión ratificada ni garantía implementada. La ruta Chronicle continúa siendo brecha estática identificada.
- No se ejecutaron código/tests/CI/Actions ni se modificó runtime, tests, workflows o configuración ejecutable.
- Próximo paso: revisión adversarial acotada de esta reconciliación contra el resto del contrato candidato y definir criterios de salida finitos para M0; no repetir la auditoría Chronicle ni crear otro contrato de autoridad.
- Gates sin cambios: M0 `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; exclusión global de reparaciones `UNKNOWN`.

---

# DELTA DE CONTINUIDAD — CONTRATO CANDIDATO DE FRONTERAS M0 (2026-10-27)

- Se creó [NCS_M0_BOOTSTRAP_AUTHORITY_PERSISTENCE_BOUNDARY_CONTRACT_CANDIDATE_2026-10-27.md](BUILD/NCS_M0_BOOTSTRAP_AUTHORITY_PERSISTENCE_BOUNDARY_CONTRACT_CANDIDATE_2026-10-27.md), commit `a8ff210d4d9758d86db62c8bee69e90fe1c26490`.
- Es un **candidato de diseño, no ratificado, STOP BEFORE CODE**. Traduce los hallazgos del mapa estático en obligaciones falsables para aislamiento de bootstrap, autoridad actual, separación Nexo/Lúmina, persistencia, concurrencia, STOP/reparación y línea de meta de M0. Reutiliza los gates existentes; no inventa un trust root ni un gate universal.
- Importante: el gate STEP 7 existente sigue diciendo que no se implemente `Constitution Authority Context` hasta definir/atacar primero la frontera de Trust Foundation. Este documento no reemplaza ni anula ese gate.
- Próximo trabajo: adversarial review del candidato contra MASTER/CORE y contratos propietarios existentes, resolver contradicciones concretas y definir una línea de meta finita para M0. No volver a auditar Chronicle desde cero y no implementar antes de ratificar requisitos.
- No se ejecutaron código/tests/CI/Actions; no se modificó runtime, tests, workflows ni configuración ejecutable.
- Gates vigentes: M0 `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; exclusión global de reparaciones `UNKNOWN`.

---

# DELTA DE CONTINUACIÓN — MAPA DE CONSUMIDORES Y CARRERA DE BOOTSTRAP (2026-10-27)

- Se amplió el mapa estático existente con una lectura dirigida de las cinco colecciones, los tests relevantes (solo lectura) y la secuencia exacta de `initialize()`: [NCS_M0_STATIC_CONSUMER_MAP_QWEN_CONSOLIDATION_2026-10-27.md](BUILD/NCS_M0_STATIC_CONSUMER_MAP_QWEN_CONSOLIDATION_2026-10-27.md), nuevo commit `4e2f70ea83029ad08a6581e256e53293a4905d7e`.
- Consumidores: `missions` afecta reconstrucción/admisión de pasos; `attempts` afecta reconstrucción de resultados y bloqueos; `doNotRepeat` filtra planificación; `executions` conserva linaje/idempotencia pero no prueba verdad externa; `effectJournal` condiciona PREPARED/reconciliación/recuperación. Esto describe influencia operacional, no autoridad constitucional.
- Tests leídos estáticamente: `continuity-migration.test.mjs`, `assistants-runtime-cli.test.mjs`, y el caso concurrente de `chronicle-runtime.test.mjs`. Ninguno fue ejecutado; las aserciones del archivo no son resultados de CI.
- Precisión de concurrencia: el lock serializa escritores cooperativos; el flujo de inicialización usa `access(filePath)`, luego `.tmp` estable y `rename`. Un escritor no cooperativo puede competir en esa ventana; efecto real depende de filesystem/plataforma y permanece UNKNOWN, no reproducido. El propio store excluye garantías globales/sandbox/durabilidad universal.
- Gates sin cambios: M0 `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reparaciones excluidas de M0. No se ejecutaron código/tests/CI/Actions ni se modificó runtime/tests/workflows/configuración ejecutable.
- Punto siguiente: no rehacer Chronicle ni el informe Perplexity. Revisar únicamente contradicciones documentales concretas y preparar, sin implementar, un contrato canónico que separe aislamiento, autoridad, persistencia y concurrencia. Mantener writers no cooperativos, plataforma objetivo y alcance global como UNKNOWN hasta evidencia adecuada.

---

# CONTINUIDAD PARA SIGUIENTE CHAT — HANDOFF BOOTSTRAP DELTA (2026-10-27)

- **Siguiente chat: empezar por este handoff detallado:** [`BUILD/NCS_M0_HANDOFF_NEXT_CHAT_2026-10-27_BOOTSTRAP_DELTA.md`](BUILD/NCS_M0_HANDOFF_NEXT_CHAT_2026-10-27_BOOTSTRAP_DELTA.md), commit `51a7392efca84b29b0ac5acef4015657cd233277`.
- Leer después [la revisión de delta Perplexity](BUILD/NCS_M0_PERPLEXITY_DELTA_REVIEW_2026-10-27.md), commit `c361694c28c7f108c054e09dad963eba5fc6e235`; no rehacer el análisis Chronicle ya documentado.
- Punto exacto: completar el mapa estático de consumidores de todas las colecciones de continuidad; lectura estática de tests pertinentes (sin ejecutar); acotar el riesgo de inicialización frente a escritores no cooperativos. Detalles, matriz y límites en el handoff.
- Esta actualización es solo documental. No se ejecutaron tests/CI/Actions; no se cambió runtime, tests, workflows ni configuración ejecutable. No se consultaron logs/historial de Actions.
- Gates sin cambios: M0 `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reparaciones excluidas de M0.
  
---

# CONSOLIDACIÓN ESTÁTICA DE CONSUMIDORES + QWEN (2026-10-27)

- Nuevo documento de consolidación: [NCS_M0_STATIC_CONSUMER_MAP_QWEN_CONSOLIDATION_2026-10-27.md](BUILD/NCS_M0_STATIC_CONSUMER_MAP_QWEN_CONSOLIDATION_2026-10-27.md), commit `7c2af84aa9871f5388201cbe6f365576d2e368ac`.
- **Corrección del inventario:** el mapa estático dirigido ha identificado al menos tres llamadores directos de `openNexoContinuityOwner`: `src/nexo/application/chronicle-append.mjs`, `scripts/simulate.mjs` y `scripts/assistants.mjs`. Las referencias anteriores que limitaban las rutas revisadas a dos llamadores quedan superadas. No se declara exhaustividad global.
- Se consolidó el mapa de las cinco colecciones (`missions`, `attempts`, `doNotRepeat`, `executions`, `effectJournal`), sus consumidores conocidos y los límites de lo que cada lectura permite afirmar.
- El test de concurrencia de Chronicle se leyó estáticamente; **no se ejecutó**. La cobertura que declara no demuestra exclusión frente a escritores no cooperativos, atomicidad multi-store ni durabilidad universal.
- La entrada `runNexoRuntimeRepairSession` bloquea localmente con `NEXO_M0_OPTION_A_EFFECT_EXCLUDED`; la exclusión global de módulos de reparación sigue `UNKNOWN`.
- Precisión de concurrencia: `continuity-store.mjs` usa el temporal determinista `${filePath}.tmp`; `initialize()` hace `access(filePath)` y después publica mediante `rename`. Un escritor no cooperativo podría competir entre esas operaciones en plataformas donde `rename` sustituye el destino. Es riesgo inferido, no fallo reproducido; la semántica del dispositivo destino y la lista global de escritores siguen `UNKNOWN`.
- Qwen aportó criterios adversariales y condiciones falsables, pero no inspeccionó el repo; sus conclusiones no cuentan como evidencia técnica independiente.
- No hubo cambios de runtime/tests/workflows/configuración; no se ejecutaron tests ni CI.
- Gates sin cambios: M0 `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reparaciones excluidas de M0.

# MAPA ESTÁTICO AMPLIADO — RUTAS DE BOOTSTRAP Y OPERACIÓN (2026-10-27)

- **Chronicle:** `scripts/nexo-chronicle-session.mjs` expone `--initialize-continuity`; `src/nexo/application/chronicle-append.mjs` puede inicializar continuidad y continuar dentro de la misma invocación hasta `PREPARED` y el handler `chronicle_append`, que muta el almacén Chronicle. Ruta confirmada estáticamente; separación de inicialización/despacho no demostrada; autorización sigue `NOT_EVALUATED`.
- **Simulación:** `scripts/simulate.mjs` habilita inicialización vacía de continuidad cuando falta el archivo de mundo, luego avanza y persiste el mundo. En el `main` inspeccionado no se vio despacho Chronicle, pero sí persistencia de simulación. No confundirla con autoridad constitucional.
- **Reparaciones:** el runtime del producto bloquea `runNexoRuntimeRepairSession` con `NEXO_M0_OPTION_A_EFFECT_EXCLUDED`, coherente con la exclusión de reparaciones de M0. Los módulos dedicados `nexo-repair-entrypoint`/`nexo-repair-dispatch` siguen existiendo y pueden ejecutar reparaciones si se invocan con un owner y una obligación PREPARED; su existencia no demuestra que el runtime del producto los llame. Mantenerlos fuera del alcance M0 o verificar callers separados.
- **Consultas:** `src/nexo/application/continuity-queries.mjs` lee sin inicializar; no es un bootstrap y describe el plan como información que no autoriza despacho.
- Este es un mapa de las rutas inspeccionadas, no un grafo global exhaustivo. No se consultaron tests/CI ni se ejecutó código.
- Próximo punto: resolver la frontera de invocación del bootstrap Chronicle y la regla para inicialización acoplada a ausencia del archivo de mundo; no hacer cambios de runtime hasta que esas garantías se expresen en un contrato canónico verificable.
- Segundo pase estático y criterios BA-01–BA-10 registrados en `BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md` (último commit `d5bd86b8d0f4655d7ce02f3c753a0c6afdadae69`): dos llamadores directos observados de `openNexoContinuityOwner` en las rutas revisadas (Chronicle y simulación); ambas pueden continuar a trabajo/persistencia en la misma invocación. El mapa no es globalmente exhaustivo; búsqueda indexada vacía no cuenta como evidencia negativa. Criterios propuestos: bootstrap aislado, sin admisión/dispatch/reconciliación/mutación de dominio en la misma invocación; la autoridad de creación sigue UNKNOWN/PENDING. BA-01–BA-10 no ejecutados ni verificados. Solo documentación; no runtime/tests/workflows/configuración ni CI.
- Nueva delimitación de diseño registrada en la propuesta (último commit `9855fb3db396251d093e537100f9c33ecc55acae`): D1 = almacenamiento estrictamente no autoritativo; D2 = bootstrap sujeto a autoridad constitucional; D3 = mantener STOP. Recomendación documental: conservar D3 y estudiar D1 sin darla por aceptada; no crear un owner paralelo. La distinción requiere decisión contractual explícita antes de implementación.
- Detalle y matriz: [Propuesta de contrato de bootstrap explícito](BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md).

---
# EVIDENCIA ADICIONAL — EL HANDLER DE CHRONICLE ES UNA MUTACIÓN PERSISTENTE (2026-10-27)

- `src/nexo/adapters/chronicle-effect.mjs`: el handler `chronicle_append` invoca `store.append(...)` y puede devolver `completed` cuando el almacén confirma `committed`/`already_present`.
- `src/nexo/core/owner-backed-runtime.mjs`: el flujo persiste `PREPARED` y luego llama a `adapter.executePrepared`. Unido al hallazgo previo, esto confirma que la invocación que inicializa continuidad puede continuar hasta una mutación persistente de Chronicle; la respuesta pública sigue declarando `authorization: NOT_EVALUATED`, y no se identificó una evaluación de autoridad que detenga esa ruta.
- Es evidencia estática del camino de código, no prueba de ejecución real ni afirmación sobre todos los efectos de Nexo. No se consultaron tests ni CI.
- Implicación: no tratar `--initialize-continuity` como una inicialización inocua/aislada; la separación de Opción A sigue sin demostrarse y la implementación continúa STOP/UNKNOWN.
- Detalle: [Propuesta de contrato de bootstrap explícito](BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md).

---
# BLOQUEO PRIORITARIO — BOOTSTRAP DE CONTINUIDAD CONECTADO A RUTA DE CHRONICLE (2026-10-27)

- Confirmado por lectura estática de `scripts/nexo-chronicle-session.mjs` y `src/nexo/application/chronicle-append.mjs`: existe la bandera `--initialize-continuity`; si falta continuidad y se activa, `runNexoChronicleAppend` puede inicializar el store, admitir una misión y continuar hasta `executeNexoStepWithContinuityOwner` en la misma invocación.
- La respuesta mantiene `authorization: NOT_EVALUATED`, pero eso no detiene automáticamente el flujo. No se concluye que se otorgue autoridad constitucional; sí que la separación operacional exigida por Opción A no está demostrada.
- Opción B previa = mecanismo de persistencia (bootstrap explícito separado del commit condicional). Opción A actual = alcance no autoritativo del estado local. Son ejes distintos; ambos siguen vigentes.
- Antes de cualquier cambio ejecutable, resolver cómo impedir que la operación de inicialización por sí misma continúe hacia admisión/despacho. No bastan el nombre de la bandera ni una etiqueta NOT_EVALUATED. No se implementó solución.
- Detalle: [Propuesta de contrato de bootstrap explícito](BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md), sección “Hallazgo prioritario de consumidores”.
- Solo lectura y documentación. No cambios de runtime/tests/workflows/configuración; no tests/CI. Gates: M0 INCOMPLETO; autoridad raíz PENDING/UNKNOWN; autorización NOT_EVALUATED; efectos protegidos STOP.

---
# ACTUALIZACIÓN PRIORITARIA — MAPA PRELIMINAR DE CONSUMIDORES: SEPARACIÓN AÚN NO DEMOSTRADA (2026-10-27)

- Lectura estática dirigida encontró que `continuity-snapshot.mjs` declara datos operacionales sin autoridad, pero el snapshot incluye `effectJournal`, consumido por el owner/runtime para operaciones y reconciliación. Esto no prueba una concesión de autoridad, pero impide dar por demostrada la inocuidad del bootstrap sin completar el grafo de consumidores.
- `continuity-service.mjs` permite inicialización vacía solo mediante `allowEmptyInitialization: true` (por defecto `false`); `scripts/simulate.mjs` pasa ese valor según la ausencia del archivo de mundo y abre el owner de continuidad. Esta relación debe trazarse antes de aceptar la separación como segura.
- Referencia y detalle: [Propuesta de contrato de bootstrap explícito](BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md), sección “Primer mapa estático dirigido de consumidores”.
- Próximo paso: completar el mapa de llamadas a `openNexoContinuityOwner`/inicializador y sus consumidores de dispatch/reconciliación. Opción A sigue elegida como alcance, pero la separación no está demostrada: implementación STOP/UNKNOWN.
- Solo lectura y documentación; no runtime/tests/workflows/configuración; no tests/CI.

---
# ACTUALIZACIÓN PRIORITARIA — EL PROPIETARIO ELIGE OPCIÓN A PARA EL ALCANCE DE BOOTSTRAP LOCAL (2026-10-27)

- El propietario eligió **Opción A de alcance**: estudiar la inicialización explícita de almacenamiento local M0 exclusivamente no autoritativo y acotado. Esto no debe confundirse con opciones A/B/C/D de otros registros de bootstrap.
- La decisión delimita el objetivo de diseño, pero **no demuestra que la arquitectura actual mantenga la separación** ni ratifica un contrato de implementación.
- Condiciones: no crear/modificar raíz o autoridad constitucional; no autenticar al propietario ni conceder permisos; no cambiar estado protegido ni habilitar efectos; preservar cualquier archivo existente incluso si es corrupto; no convertir errores de lectura/I/O en ausencia; UNKNOWN bloquea y no se reintenta automáticamente; demostrar exclusión frente a escritores concurrentes.
- Próximo paso: mapa estático dirigido de consumidores del estado inicial y comprobación de que ningún consumidor deriva autoridad o habilita efectos. Si no se demuestra, STOP/UNKNOWN.
- Referencia: [Propuesta de contrato para bootstrap explícito](BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md).
- Solo documentación. No cambios de runtime/tests/workflows/configuración; no tests/CI. Gates intactos: M0 INCOMPLETO; raíz PENDING/UNKNOWN; autorización NOT_EVALUATED; efectos protegidos STOP; reconciliación general no integrada.

---

# ACTUALIZACIÓN PRIORITARIA — REVISIÓN INDEPENDIENTE CONFIRMA BRECHA DE AUTORIDAD DE BOOTSTRAP (2026-10-27)

- Claude realizó una revisión documental de solo lectura y reportó **BRECHA CONFIRMADA**: en el alcance revisado no encontró una regla canónica que designe quién autoriza crear el primer estado persistente local. Claude identificó HEAD `058bf0e`; no revisó STATUS completo ni todo BUILD/RESEARCH y no ejecutó runtime/tests/CI. El resultado coincide con la delimitación documentada en la propuesta de bootstrap.
- La fuente normativa constitucional está definida conceptualmente como el propietario humano en la Constitución; eso no demuestra que exista una ruta técnica independiente que reconozca esa autoridad, ni resuelve por sí mismo la autorización de una creación local concreta.
- La opción B elegida por el propietario sigue significando **separar inicialización explícita de commit condicional normal**. No equivale a autorizar un mecanismo de bootstrap ni a establecer una raíz.
- Se actualizó [la propuesta de contrato para bootstrap explícito](BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md), commit `0c9cd2a1f567c43574df067e407ec47afab1d039`, para registrar el informe independiente, sus límites y la decisión aún pendiente.
- **Siguiente decisión exacta:** delimitar si se pretende inicializar exclusivamente almacenamiento interno no autoritativo y acotado —sin establecer/modificar raíz, autoridad constitucional, estado protegido ni efectos— o si el estado inicial participa en la confianza/autoridad constitucional. La primera ruta requiere una delimitación explícita de alcance y evidencia de que no habilita efectos; la segunda sigue STOP/UNKNOWN hasta que exista base independiente y contrato aplicable.
- No ampliar por analogía Constitution Authority Context; no crear `BootstrapAuthority` paralelo; no inferir autoridad por ausencia de archivo. No se eligió una ruta automáticamente.
- Solo documentación. Sin cambios de runtime/tests/workflows/configuración; sin pruebas ni CI. Gates intactos: M0 `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reconciliación general no integrada.

---

# ACTUALIZACIÓN PRIORITARIA — ALCANCE CONSTITUCIONAL NO CUBRE BOOTSTRAP LOCAL (2026-10-26)

- Se leyó directamente el contrato [Minimum Core Constitution Authority Context](BUILD/STEP_7_MINIMUM_CORE_CONSTITUTION_AUTHORITY_CONTEXT_CONTRACT_2026-10-08.md). Su propósito explícito es reconocer el régimen constitucional para una vinculación posterior de Policy; no define autorización para crear el primer archivo de estado persistente.
- Conclusión de alcance: el owner semántico está localizado, pero su contrato **no cubre explícitamente** la inicialización local. No se infiere esa cobertura por analogía ni se amplía silenciosamente el contrato.
- Actualizada la [propuesta de bootstrap explícito](BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md), commit `72c09754ea7da4cfdd10b3d65ea2afc63b494dc9`.
- Siguiente decisión de diseño: establecer si la inicialización local está gobernada por una regla constitucional existente y demostrable o si hace falta una delimitación explícita aprobada por el propietario. No crear una segunda raíz/owner para cerrar la brecha.
- Sin cambios de runtime/tests/workflows/configuración; sin pruebas ni CI. Gates intactos: M0 `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reconciliación general no integrada.

---

# ACTUALIZACIÓN PRIORITARIA — OWNER CONSTITUCIONAL EXISTENTE LOCALIZADO (2026-10-26)

- Se localizó el owner semántico ya documentado: [Minimum Core Constitution Authority Context Contract](BUILD/STEP_7_MINIMUM_CORE_CONSTITUTION_AUTHORITY_CONTEXT_CONTRACT_2026-10-08.md). Core debe reconocer el régimen constitucional desde una base de confianza ya reconocida; los datos del caller no lo establecen ni conceden ejecución.
- La [auditoría de reutilización](BUILD/STEP_7_CONSTITUTION_AUTHORITY_CONTEXT_REUSE_AUDIT_2026-10-08.md) está cerrada y concluye que no se encontró una ruta implementada actual que establezca ese contexto. El mapa de funciones raíz confirma que el reconocimiento independiente inicial y la aplicación protegida real siguen sin demostrarse.
- Actualizada la [propuesta de bootstrap explícito](BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md), commit `dccf1b8ecd15d460de93efb0bc00c5f7614c8abb`.
- Conclusión: owner semántico encontrado, mecanismo independiente no encontrado/demostrado. No crear `BootstrapAuthority` paralelo. No dar por resuelta la autoridad del bootstrap de persistencia; falta comprobar si el alcance del contrato constitucional cubre explícitamente la inicialización local.
- Próximo paso: delimitar esa correspondencia contractual, sin ampliar silenciosamente la autoridad. No implementar ni ejecutar pruebas/CI mientras la base independiente y el alcance sigan sin establecerse.
- Solo documentación; no runtime/tests/workflows/configuración ni tests/CI. Gates: M0 `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reconciliación general no integrada.

---

# ACTUALIZACIÓN PRIORITARIA — REVISIÓN DE AUTORIDAD PARA BOOTSTRAP (2026-10-26)

- Se contrastó la propuesta de bootstrap con la regla activa MASTER + AB + P/P112 y el análisis de contr efectos futuros; no se reabrieron auditorías históricas.
- Actualizada la [propuesta de contrato para bootstrap explícito](BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md), commit `704385ff2e5ac36da317ec4ceae19b0db99d5e84`.
- Resultado: opción B sigue aceptada como separación entre bootstrap explícito y commit normal. La fuente/owner concreto de autoridad para el bootstrap continúa `UNKNOWN/PENDING`. La investigación histórica menciona `BootstrapAuthority`, pero es una propuesta de investigación, no un objeto NCS aprobado; no se adopta ni se inventa una raíz paralela.
- Contr efectos considerados: riesgo de autoridad circular o duplicada, autoautorización, ampliación de alcance y acoplamiento futuro. La ausencia del archivo no puede demostrar autoridad. Si la autoridad raíz, el alcance o las precondiciones no se pueden establecer, bootstrap debe detenerse.
- Próximo paso válido: localizar el owner canónico ya establecido en MASTER/CORE para autoridad raíz/inicialización; si no existe una definición aplicable, mantener la cuestión pendiente para decisión explícita del propietario. No implementar ni ejecutar tests/CI mientras la autoridad contractual siga sin resolver.
- Solo documentación; no cambios de runtime/tests/workflows/configuración y no tests/CI. Gates intactos: M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reconciliación general no integrada.

---

# ACTUALIZACIÓN PRIORITARIA — DECISIÓN DE INICIALIZACIÓN EXPLÍCITA (2026-10-26)

- Decisión del propietario: adoptar la opción B, inicialización explícita separada del commit condicional normal. La ausencia de archivo no autoriza bootstrap automático; un archivo existente corrupto debe preservarse; conflictos concurrentes no deben sobrescribirse; UNKNOWN no admite reintento automático.
- Registro: [Decisión sobre inicialización de estado ausente](BUILD/NCS_M0_ABSENT_STATE_INITIALIZATION_DECISION_2026-10-26.md), commit `64d3b9423a6682d68a68b29f0bab9b904eb959cf`.
- Contrato técnico propuesto, no ratificado ni implementado: [Propuesta de contrato para bootstrap explícito](BUILD/NCS_M0_EXPLICIT_BOOTSTRAP_CONTRACT_PROPOSAL_2026-10-26.md), commit `abbe4804435013ab0f0d8322909d7632b9d51aeb`.
- Hallazgo estático que requiere regresión: `persistState` usa por defecto `loadState` tolerante y el adaptador no pasa `loadCurrentState`; no se ha demostrado que el commit real preserve un archivo corrupto. Véanse los blobs registrados en la propuesta.
- Próximo paso: definir autoridad, esquema inicial, creación exclusiva/concurrencia, semántica de resultados y durabilidad antes de autorizar implementación. G1–G4 siguen pendientes de ejecución.
- Solo documentación añadida; no runtime/tests/workflows/configuración, no tests ni CI ejecutados. Estado canónico sin cierre: M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reconciliación general no integrada.

---

# ACTUALIZACIÓN PRIORITARIA — DISEÑO DE REGRESIÓN G1–G4 (2026-10-26)

- Plan de pruebas concretas creado: [Diseño de regresión para persistencia/UNKNOWN](BUILD/NCS_M0_PERSISTENCE_UNKNOWN_REGRESSION_TEST_DESIGN_2026-10-26.md), commit `c65dc2b6cbe0d189085d05d6ad96144db5cbe5f8`.
- El plan fija preparación, escenarios, aserciones y límites de evidencia para: archivo corrupto con adaptador real (G1), distinción archivo ausente/corrupto (G2), getter hostil `error.code` (G3) y error posterior a reemplazo visible (G4).
- G2 conserva una decisión explícitamente pendiente: cuándo es legítima la inicialización de un archivo ausente. No confundirla con tolerar un archivo existente corrupto.
- La integración de `executeProtectedTransition` queda separada de G1–G4 hasta ratificar el mecanismo canónico de runtime; no se asume que integrar ese motor sea la solución.
- Solo se añadieron documentos. No se modificaron runtime/tests/workflows/configuración; no se ejecutaron pruebas ni CI.
- Estado canónico sin cambios: M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reconciliación general no integrada.

---

# ACTUALIZACIÓN PRIORITARIA — MAPA DE COBERTURA R1–R4 (2026-10-26)

- Mapa de cobertura estática creado: [Cobertura existente frente a R1–R4](BUILD/NCS_M0_PERSISTENCE_UNKNOWN_TEST_COVERAGE_CROSSWALK_2026-10-26.md), commit `1da22af739a10db928944e9eb3a02390d02ed209`.
- Corrección importante de precisión: `simulation-restart-persistence.test.mjs` ya prueba `loadStateStrict` para archivo ausente, JSON inválido, revisión ausente y esquema inválido. Sin embargo, esto no prueba que el adaptador condicional utilice ese loader ni que preserve un archivo corrupto cuando se invoca el commit condicional real.
- La prueba `conditional-commit-persist-state.test.mjs` ya cubre la ruta feliz con archivo real, conflicto de revisión y clasificación UNKNOWN con stubs; `simulation-restart-persistence.test.mjs` cubre fallos inyectados antes del reemplazo. Siguen faltando la integración adaptador+archivo corrupto, getter hostil en `error.code` y error posterior al reemplazo.
- La nueva matriz evita duplicar cobertura existente y separa tests presentes de pruebas faltantes. La revisión fue estática: no se ejecutaron tests ni CI, no hubo cambios de runtime/tests/workflows.
- Estado canónico sin cambios: M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reconciliación general no integrada.

---

# ACTUALIZACIÓN PRIORITARIA — ESPECIFICACIÓN DE ACEPTACIÓN PERSISTENCIA/UNKNOWN (2026-10-26)

- Especificación documental añadida: [NCS M0 — Especificación de aceptación para persistencia y UNKNOWN](BUILD/NCS_M0_PERSISTENCE_UNKNOWN_ACCEPTANCE_SPEC_2026-10-26.md), commit `87c46097b0ff450ed06dd616ec59a8d71d621697`.
- Consolida criterios propuestos R1–R6: estado corrupto/ilegible, clasificación robusta de errores, semántica de `COMMITTED/UNKNOWN/persisted`, integración con consumidor, límites F1/F2/F3 y reconciliación autorizada.
- La propuesta no implementa código, no modifica tests/workflows, no ejecuta CI y no cierra M0. No autoriza integrar `executeProtectedTransition` ni activar efectos.
- Revisiones externas recibidas de Claude, Perplexity y Qwen: se usan como fuentes de hallazgos a validar, no como sustituto de pruebas reproducibles. Coincidencia principal: el motor `executeProtectedTransition` no tiene consumidor estático de producción en el alcance inspeccionado; el runtime real tiene sus propios mecanismos de owner/effect journal. La integración del motor sigue siendo decisión abierta.
- Confirmación de lectura estática: el adaptador `conditional-commit-persist-state.mjs` llama a `persistState` sin `loadCurrentState` explícito; `scripts/simulate.mjs` contiene tanto `loadState()` tolerante como `loadStateStrict()`. Aceptación propuesta: la ruta de commit condicional no debe convertir estado ilegible/corrupto en revisión cero ni sobrescribirlo silenciosamente.
- La ruta de `error?.code` en el adaptador puede arrojar si el valor lanzado tiene un getter hostil; requiere prueba antes de cualquier corrección. Un resultado UNKNOWN tampoco debe interpretarse como prueba de que no hubo persistencia.
- Estado canónico sin cambios: M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; autorización `NOT_EVALUATED`; efectos protegidos `STOP`; reconciliación general no integrada. No se ejecutaron tests ni CI en este avance.

---

# ACTUALIZACIÓN PRIORITARIA — PROPUESTA DE LÍNEA DE META M0 (2026-10-26)

- Paquete de revisión independiente preparado para Claude, Perplexity y Qwen: [órdenes de revisión IA](BUILD/NCS_M0_INDEPENDENT_AI_REVIEW_ORDERS_2026-10-26.md), commit `7dd2912f96fe0888721bc500a6d05c2f2a20106e`. **Preparado, no enviado:** no hay evidencia de que esas IAs hayan recibido o respondido las órdenes. Alcance docs-only; sin cambios de runtime/tests/workflows.

- Propuesta docs-only creada: [Línea de meta y criterios de aceptación M0](BUILD/NCS_M0_EXIT_CRITERIA_PROPOSAL_2026-10-26.md), commit `554134f6aa3b4c634528f0341d2d2b2819846f62`.
- Define cinco grupos de aceptación: alcance/arquitectura; persistencia/admisión; outcomes ambiguos; autoridad/efectos; reproducibilidad/evidencia.
- No ratificada: no declara M0 completo ni cambia los gates canónicos. No modifica runtime/tests/workflows/dispositivo.
- Contrato de producto `COMMIT.UNKNOWN`: alternativa A ratificada por el owner; outcome UNKNOWN se conserva sin resolver hasta intervención explícita. Reconciliación automática futura, F1/F2/F3, evidencia causal y recuperación siguen pendientes. M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`; reconciliación no integrada; causa primaria del run `40270739196` `UNKNOWN`.
- CI para el commit de la propuesta estaba `in_progress` al registrar esta actualización; no se afirma su resultado.

---

# ACTUALIZACIÓN PRIORITARIA — MATRIZ DE ACEPTACIÓN UNKNOWN (2026-10-26)

- Nueva [Matriz de aceptación para outcomes UNKNOWN](BUILD/NCS_M0_UNKNOWN_OUTCOME_ACCEPTANCE_TEST_MATRIX_2026-10-26.md), commit `b10bb770d5351e9a008df3460c20d1ad390855ee`.
- La matriz separa 10 escenarios UO-01–UO-10, cobertura identificada y aceptación pendiente: error de persistencia, outcome UNKNOWN, excepción de commit, evidencia no confiable, contrato del consumidor, no reintento automático, bloqueo de efectos protegidos, preservación diagnóstica y niveles de durabilidad.
- Identifica como pendientes la cobertura end-to-end de producto, la ausencia global de reintentos/efectos laterales, y el contrato de propagación de `errorCode`. No crea autoridad ni evidencia causal artificial.
- Docs-only: runtime/tests/workflows sin cambios; tests/CI no ejecutados. La alternativa A está ratificada como contrato de producto; su aceptación de implementación sigue pendiente de evidencia. Gates intactos: M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`; reconciliación no integrada; causa primaria de run `40270739196` `UNKNOWN`.

---

# ACTUALIZACIÓN PRIORITARIA — MAPEO DE PRUEBAS Y BRECHAS DEL GATE UNKNOWN (2026-10-26)

- Se amplió el [Gate del contrato de producto para outcomes UNKNOWN](BUILD/NCS_M0_UNKNOWN_OUTCOME_PRODUCT_CONTRACT_GATE_2026-10-26.md), commit `b5c98b65d76345afe1d3b196428d09364b69f760`, con cobertura existente y brechas verificadas por lectura estática.
- Tests existentes contienen cobertura fail-closed: el adaptador conserva `EIO`/`PERSISTENCE_UNKNOWN` como `COMMIT.UNKNOWN`; la transición devuelve `RECONCILE_REQUIRED`; el reconciliador no confía en `authoritative: true` aportado por el llamador.
- Brecha observada: el `errorCode` del adaptador se pierde en la razón genérica del outcome `RECONCILE_REQUIRED`. No se cambió runtime porque el contrato de salida/diagnóstico requiere decisión y autorización específica.
- También sigue sin estar demostrado el contrato de producto para presentar `UNRESOLVED`, la ausencia global de reintentos/efectos fuera del flujo inspeccionado, ni durabilidad F2/F3.
- Solo documentación: runtime/tests/workflows sin cambios; tests/CI no ejecutados en este avance. Gates intactos: M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`; reconciliación no integrada; causa primaria del run `40270739196` `UNKNOWN`.

---

# ACTUALIZACIÓN PRIORITARIA — GATE DE CONTRATO DE PRODUCTO PARA UNKNOWN (2026-10-26)

- Recomendación docs-only: [Gate del contrato de producto para outcomes UNKNOWN](BUILD/NCS_M0_UNKNOWN_OUTCOME_PRODUCT_CONTRACT_GATE_2026-10-26.md), commit `9f1ca402e818bd9fc81e22d255f00e0f69e6ae5f`.
- Se separa el requisito mínimo de seguridad de la capacidad opcional de reconciliación automática. Propuesta no ratificada: M0 puede preservar `COMMIT.UNKNOWN → RECONCILE_REQUIRED` y dejar el caso `UNRESOLVED` hasta intervención explícita, salvo que el owner exija resolución automática.
- El contrato de durabilidad debe indicar si cubre fallo de proceso, caída del SO o pérdida de energía. La primitiva actual no demuestra por sí sola garantías F2/F3.
- Solo documentación: runtime/tests/workflows sin cambios; tests/CI no ejecutados. No se conectó el puerto ni se añadió mecanismo de persistencia.
- Gates intactos: M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`; reconciliación no integrada; causa primaria del run `40270739196` `UNKNOWN`.

---

# ACTUALIZACIÓN PRIORITARIA — FACTIBILIDAD DE OPCIÓN C (2026-10-26)

- Análisis docs-only: [Factibilidad de opción C: exclusión de escritores y durabilidad](BUILD/NCS_M0_OPTION_C_WRITER_EXCLUSION_FEASIBILITY_2026-10-26.md), commit `d55f536f01c48ab29058dd8333eb9a02cb0e3da3`.
- Con la evidencia actual, opción C no demuestra exclusión de extremo a extremo de todos los escritores ni durabilidad frente a todos los cortes de fallo. El bloqueo de `persistState()` coordina solo a escritores cooperantes; `rename()` no demuestra por sí solo durabilidad ante pérdida de energía.
- Decisión A ratificada para M0: conservar `COMMIT.UNKNOWN → RECONCILE_REQUIRED` y el reconciliador fail-closed; si no se exige resolución automática, mantener el caso sin resolver hasta intervención explícita.
- Solo documentación: runtime/tests/workflows sin cambios; tests/CI no ejecutados. No se integró el puerto de reconciliación ni se añadió mecanismo de persistencia.
- Gates intactos: M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`; reconciliación no integrada. Causa primaria exacta del run `40270739196`: `UNKNOWN`.

---

# ACTUALIZACIÓN PRIORITARIA — BLOQUEO DE CORRESPONDENCIA CAUSAL (2026-10-26)

- Memo docs-only: [Prueba de correspondencia causal pendiente](BUILD/NCS_M0_CAUSAL_CORRESPONDENCE_GAP_DECISION_2026-10-26.md).
- No se ha demostrado una prueba durable independiente que vincule el snapshot con la transición concreta. Revisión o similitud de contenido no bastan por sí solas.
- Mantener `COMMIT.UNKNOWN → RECONCILE_REQUIRED`; reconciliador fail-closed y puerto sin integrar hasta definir y ratificar evidencia causal.
- Solo documentación; runtime/tests/workflows sin cambios. Tests/CI no ejecutados.
- Gates: M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`; reconciliación no integrada.

---

# ACTUALIZACIÓN PRIORITARIA — MATRIZ DE FACTIBILIDAD DE ESCENARIOS DE RECONCILIACIÓN (2026-10-26)

- Matriz docs-only añadida: [Matriz de factibilidad de escenarios de reconciliación](BUILD/NCS_M0_RECONCILIATION_SCENARIO_FEASIBILITY_MATRIX_2026-10-26.md).
- Se documentan escenarios de snapshot coincidente, revisión antigua/superior, lectura fallida, corrupción, múltiples writers, conflicto condicional y fallos posteriores a escritura/cleanup.
- Reafirma la separación entre resultado de llamada, estado durable observado, correspondencia causal y outcome terminal. La coincidencia de revisión no prueba causalidad.
- Solo documentación: no se modificaron runtime/tests/workflows y no se ejecutaron tests ni CI.
- Gates intactos: M0 `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`; integración de reconciliación no autorizada y no implementada.

---

# ACTUALIZACIÓN PRIORITARIA — NCS M0 — SIGUIENTE DISEÑO DE FRONTERA DE RECONCILIACIÓN (2026-10-26)

- Diseño estático añadido: [Siguiente diseño de frontera de reconciliación](BUILD/NCS_M0_RECONCILIATION_BOUNDARY_NEXT_DESIGN_2026-10-26.md), commit `b9c6552df0309f0bf1cbecacca6a5cb2b46e79b9`.
- Confirma que el adaptador conserva `errorCode` en `COMMIT.UNKNOWN`, pero la transición lo pierde en una razón genérica; el puerto de reconciliación existe pero no está conectado a `executeProtectedTransition()`; el reconciliador actual permanece `UNRESOLVED` porque no hay verificador independiente ni evidencia durable autenticada conectada.
- Define como requisito previo distinguir resultado de llamada, estado durable, correspondencia causal y clasificación terminal. La coincidencia de revisión por sí sola no demuestra que el snapshot pertenezca a la transición candidata.
- Solo documentación: no se modificaron runtime/tests/workflows y no se ejecutaron tests ni CI. La causa primaria exacta del run `40270739196` sigue `UNKNOWN`.
- No cambia la autorización: la reparación de rutas opción B es el único cambio de runtime previamente autorizado; cualquier nueva integración de reconciliación requiere autorización acotada propia. M0 `INCOMPLETO`; raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# ACTUALIZACIÓN PRIORITARIA — REPARACIÓN DE RUTAS DE PERSISTENCIA B (2026-10-26)

- El owner ratificó opción B y autorizó el cambio acotado de runtime/tests.
- Runtime actualizado: `scripts/simulate.mjs`, commit `b96d8f6694aa87601d1da1b85f0c337d62b84f85`.
- Tests actualizados: `tests/nexo/conditional-commit-persist-state.test.mjs`, commit `d65b5d65ff0ea8efc18cc7397737eb6abe3f68ae`.
- Workflow `Nexo — deterministic persistence tests`: run `40366480168`, HEAD `d65b5d65ff0ea8efc18cc7397737eb6abe3f68ae`, job `tests` y paso `Run tests` en `success`. [Ejecución CI](https://github.com/snowdenxrp/aldea-ia/actions/runs/40366480168).
- Evidencia detallada y límites: [Implementación opción B y CI](BUILD/NCS_M0_PERSISTENCE_PATH_OPTION_B_IMPLEMENTATION_AND_CI_2026-10-26.md).
- Alcance limitado a persistencia; M0 sigue `INCOMPLETO`; autoridad raíz `PENDING/UNKNOWN`; efectos protegidos `STOP`; bootstrap sin seleccionar. No se afirma CI global verde ni reconciliación de outcomes ambiguos resuelta.

---

# ACTUALIZACIÓN PRIORITARIA — EVIDENCIA RECUPERADA DEL FALLO CI DE PERSISTENCIA (2026-10-26)

- Evidencia del log del run `40270739196` / job `121402789784` recuperada y registrada: [Evidencia del fallo CI de persistencia](BUILD/NCS_M0_CI_PERSISTENCE_FAILURE_LOG_EVIDENCE_2026-10-26.md), commit `6a7635c0cafe8b6dffb8985a07990ed674df5342`.
- El log confirma la aserción en `tests/nexo/conditional-commit-persist-state.test.mjs:88:10`: actual `RECONCILE_REQUIRED`, esperado `SAFE_COMMIT`. No expone la excepción primaria ni el `errorCode` del adapter.
- Se registra explícitamente que el defecto estático de tipo/ruta es una hipótesis fuerte, no causa raíz probada. No atribuir a `rename()`, `EXDEV` ni al estado final del destino sin prueba.
- Diagnóstico siguiente propuesto: prueba aislada, captura del resultado tipado del adapter, pruebas de ruta nativa/URL `file:` y fallos inyectados de escritura/rename, después de ratificar el contrato de ruta. No “arreglar” relajando la aserción.
- Solo documentación; runtime/tests/workflows sin cambios; no se ejecutó test aislado ni CI. Causa raíz sigue `UNKNOWN`.

Gates sin cambio: M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; authorization `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`; bootstrap A/B/C/D sin seleccionar.

---

# ACTUALIZACIÓN PRIORITARIA — MATRIZ DE RECONCILIACIÓN Y OBSERVABILIDAD (2026-10-26)

- Documento de diseño añadido: [Matriz de reconciliación y observabilidad de commit](BUILD/NCS_M0_COMMIT_RECONCILIATION_OBSERVABILITY_MATRIX_2026-10-26.md), commit `5d5f8655163bc0632c68f2cd4d69a993860bdba9`.
- La matriz separa el error de la operación del estado durable demostrado; define evidencia mínima por escenario, códigos de diagnóstico candidatos, pruebas de aceptación y decisiones pendientes de ratificación.
- Recalca que un `COMMIT.UNKNOWN`, un fallo de cleanup o un log ausente no pueden convertirse por inferencia en `SAFE_COMMIT`. La reconciliación debe probar snapshot íntegro, revisión y correspondencia con la operación; semántica final pendiente.
- Solo documentación. No se ejecutaron tests ni CI; runtime/tests/workflows sin cambios. Causa exacta del run `40270739196` sigue `UNKNOWN`. Contrato de rutas A/B/C y política de cleanup/observabilidad no ratificados.

Gates sin cambio: M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; authorization `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`; bootstrap A/B/C/D sin seleccionar.

---

# ACTUALIZACIÓN PRIORITARIA — RESULTADO DE COMMIT, RECONCILIACIÓN Y OBSERVABILIDAD (2026-10-26)

- Revisión estática read-only documentada: [Resultado de commit, reconciliación y brechas de observabilidad](BUILD/NCS_M0_COMMIT_OUTCOME_RECONCILIATION_OBSERVABILITY_2026-10-26.md), commit `26c8db311f2b22eb738be0b1922e7daffaca6bd9`.
- Hallazgos: el adaptador conserva `errorCode` al devolver `COMMIT.UNKNOWN`, pero `executeProtectedTransition()` lo reduce a una razón genérica; el core no invoca `reconciliation.reconcile` en el tramo inspeccionado; cleanup de temporales y release lock requieren pruebas explícitas para fijar preservación de error primario/secundario.
- El core no promueve un resultado de commit `UNKNOWN` a `SAFE_COMMIT`; lo clasifica como `RECONCILE_REQUIRED`. Esto es una clasificación conservadora, no una reconciliación probada.
- No se ejecutaron tests ni CI; runtime/tests/workflows no cambiaron. Causa exacta del run `40270739196` sigue `UNKNOWN`. Contrato de rutas A/B/C y política de observabilidad/cleanup siguen sin ratificar.

Gates sin cambio: M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; authorization `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`; bootstrap A/B/C/D sin seleccionar.

---

# ACTUALIZACIÓN PRIORITARIA — PROPUESTA DE POLÍTICA DE RUTAS (2026-10-26)

- Documento añadido en commit `6ce96764c620c5645bec31eb618290d902919b6d`: [Propuesta de política para rutas de persistencia](BUILD/NCS_M0_PERSISTENCE_PATH_POLICY_PROPOSAL_2026-10-26.md).
- Convierte en criterios evaluables las decisiones abiertas de rutas relativas, URL `file:`, caracteres codificados, enlaces simbólicos, errores de cleanup y soporte multiplataforma.
- Es una propuesta no ratificada: no selecciona oficialmente A/B/C ni autoriza cambios de runtime.
- Incluye pruebas de aceptación propuestas; no ejecutadas. Runtime/tests/workflows sin cambios; CI no ejecutado.
- Gates sin cambio: M0 INCOMPLETO; D0/D1-DESIGN/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; authorization NOT_EVALUATED; raíz PENDING/UNKNOWN; efectos protegidos STOP; bootstrap A/B/C/D sin seleccionar.

---

# ACTUALIZACIÓN PRIORITARIA — INVENTARIO DE FRONTERAS DE PERSISTENCIA (2026-10-26)

- HEAD consultado antes de esta actualización: `6c4bc757d076857cfe385106d6a734c8c1ee6761`; inventario añadido en commit `4dd4a6e7990eaa0b4ac770f3d97c3969c34384ed`.
- Documento: [Inventario de callers y fronteras de persistencia](BUILD/NCS_M0_PERSISTENCE_CALLER_BOUNDARY_INVENTORY_2026-10-26.md).
- Lectura acotada confirma: `scripts/simulate.mjs` usa URL `file:` en la ruta principal; `persistState()` deriva lock/temporales mediante `.pathname`; el adaptador de commit exige string; pruebas de reinicio usan URL `file:`. El inventario declara explícitamente que no es exhaustivo.
- No se selecciona A/B/C. La causa exacta del run CI `40270739196` sigue UNKNOWN.
- Solo documentación; runtime/tests/workflows sin cambios; no se ejecutaron tests ni CI.
- Gates sin cambio: M0 INCOMPLETO; D0/D1-DESIGN/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; authorization NOT_EVALUATED; raíz PENDING/UNKNOWN; efectos protegidos STOP; bootstrap A/B/C/D sin seleccionar.

---

# ACTUALIZACIÓN PRIORITARIA — MATRIZ DE DECISIÓN DE RUTAS (2026-10-26)

- HEAD previo verificado: `5cd257aa1f1f7c0934c64a9fb0affc69cbf2b6ad`; documento de matriz añadido en commit `695683a71eff6b4006de8f6b5ec22c2ff48769e8`.
- Documento: [Matriz de decisión del contrato de rutas de persistencia](BUILD/NCS_M0_PERSISTENCE_PATH_CONTRACT_DECISION_MATRIX_2026-10-26.md).
- Compara tres contratos; recomienda evaluar provisionalmente la aceptación explícita de string y URL `file:` en `persistState()` con normalización central. No selecciona ni ratifica opción.
- Hecho estático: las fuentes examinadas mezclan string y URL `file:`; la causa exacta del run CI `40270739196` sigue UNKNOWN.
- Solo documentación. Runtime/tests/workflows no modificados; no se ejecutaron pruebas ni CI.
- Gates sin cambio: M0 INCOMPLETO; D0/D1-DESIGN/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; authorization NOT_EVALUATED; raíz PENDING/UNKNOWN; efectos protegidos STOP; bootstrap A/B/C/D sin seleccionar.

---

# ACTUALIZACIÓN PRIORITARIA — CONTRATO DE RUTAS DE PERSISTENCIA Y CI (2026-10-26)

- HEAD consultado inmediatamente antes de este registro: `452a018dc52ea1f1a2089d4465f9fa5ca9b3f784`.
- Informe documental añadido: [NCS M0 — Contrato de rutas de persistencia y fallo CI](BUILD/NCS_M0_PERSISTENCE_PATH_CONTRACT_AND_CI_FAILURE_2026-10-26.md), commit `452a018dc52ea1f1a2089d4465f9fa5ca9b3f784`.
- Run existente revisado: [Nexo — deterministic persistence tests, run 40270739196](https://github.com/snowdenxrp/aldea-ia/actions/runs/40270739196), job `121402789784`, falló en `tests/nexo/conditional-commit-persist-state.test.mjs:88`: actual `RECONCILE_REQUIRED`, esperado `SAFE_COMMIT`.
- Defecto estático confirmado: `scripts/simulate.mjs` deriva lock y temporal mediante `statePath.pathname`, aunque el adaptador exige y la prueba fallida pasa `statePath` como cadena. La causa exacta de la excepción del CI sigue UNKNOWN: los logs disponibles solo muestran la aserción.
- No se cambió runtime, tests ni workflows; no se ejecutaron pruebas ni CI durante esta revisión. Solo se consultó el run existente.
- Próximo paso: decidir documentalmente el contrato de ruta (string/URL `file:`, rutas relativas y normalización canónica) y preparar criterios de regresión. No implementar ni ejecutar validación sin autorización específica.

Gates sin cambio: M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`; bootstrap A/B/C/D sin seleccionar.

---

# ACTUALIZACIÓN PRIORITARIA — INVENTARIO DE RELANZADORES (2026-10-26)

- HEAD observado inmediatamente antes de esta actualización: `17f6244542dde9975e865dc5337b857cb5e9e4cc`.
- Se añadió al protocolo de equipo una evaluación documental de la brecha de completitud del inventario: `NEXO_NCS/AI_TEAM_PROTOCOL_AND_ACTIVE_TASK.md`, blob `4b6092f6dba367ea585af6f5bf3ddf6307c8360c`; commit `17f6244542dde9975e865dc5337b857cb5e9e4cc`.
- Claude informó un commit local `ceaebb1` y un parche local, pero no se integraron. La adición remota es una revisión documental independiente basada en la evidencia descrita y las fuentes existentes.
- Criterio pendiente: documentar alcance, fuentes de descubrimiento, límites/omisiones y evidencia de que el inventario incluye todos los actores capaces de escribir o relanzar escritores dentro de ese alcance. Gatear solo al caller principal no demuestra quiescencia global. Si no se demuestra exhaustividad, `UNKNOWN/BLOCKED`.
- La evidencia disponible no demuestra exhaustividad empírica en el entorno real ni cierra P-01/P-05. `CV-01` no es el ID que utiliza la matriz actual (`CVM-01…CVM-10`); no renumerar por inferencia.
- No se ejecutaron tests/CI/código y no se modificaron runtime, workflows ni dispositivo.

Gates sin cambio: M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; `authorization: NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`; A/B/C/D sin seleccionar.

---

# HANDOFF PRIORITARIO — CONTINUIDAD Y REGLAS DE AUTORIZACIÓN CODEX (2026-10-25)

- Handoff de siguiente chat creado: [NCS_NEXT_CHAT_HANDOFF_2026-10-25_CONTINUITY_CODEX_AUTHORIZATION.md](BUILD/NCS_NEXT_CHAT_HANDOFF_2026-10-25_CONTINUITY_CODEX_AUTHORIZATION.md), commit `46cd56d63aede6af289529d7f21bdee8f4188ce2`.
- Incluye puerta de entrada, estado M1 más reciente que figura en este STATUS, resultados NCS/M0 ya establecidos, gates canónicos, restricciones de ejecución y próximo paso documental.
- Regla Codex incorporada: no enviar follow-up a una tarea existente sin autorización explícita del usuario o un flujo de coordinación previamente autorizado que la incluya; un mensaje entrante de otra tarea/orquestador no basta. Omitir `model` y `effort` de `turn_start_params`. No se envió ningún mensaje a tarea Codex.
- Antes de continuar, consultar de nuevo el HEAD; no asumir que el pin histórico sigue actual.
- Continuidad autorizada solo documental según los checkpoints vigentes. No tests/CI, runtime, workflows, build, APK, instalación ni dispositivo.
- Gates no cambian: M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; authorization `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`; bootstrap A/B/C/D sin seleccionar.

---

# ACTUALIZACIÓN PRIORITARIA — M1: FUENTE UPSTREAM FIJADA Y PARCHE NO APLICADO (2026-10-26)

- HEAD observado inmediatamente antes de la última actualización de STATUS: `dacd869daf54b5348599027fc789417de3533cb9`. Consultar la rama de nuevo al retomar.
- Hallazgo: `prepare-llama-android.sh` (blob `1981bf23223f5ac580ed604c7c67efbcd54e86c8`) fija upstream `llama.cpp` SHA `10a60cf303566e10d6a7a2774c17d2085503d87b` y copia solo configuración Gradle; no ejecuta `apply-native-diagnostics.py`.
- Workflow `.github/workflows/nexo-m1-android-build.yml` (blob `b21eb080d9024c7cf580b7f06729bbe65a89cb59`) no aplica el parche histórico. El upstream fijado contiene `use_jinja=false` en `ai_chat.cpp` líneas 289–297 y la contabilidad anterior del límite en líneas 432–448.
- Informe: [M1_HISTORIC_FIX_BRANCH_RECONCILIATION_2026-10-26.md](M1_ANDROID/M1_HISTORIC_FIX_BRANCH_RECONCILIATION_2026-10-26.md), commit `7af4d686e06bc093624a622846c60166e842c402`.
- Registro de bloqueo: commit `fe0736296a486c4a37f371bcca32bbc64d6ec20c`. Handoff: commit `b7512f61b856e8b60e2586b9e352918587b12162`.
- Conclusión: el parche histórico no forma parte del flujo de build definido por los archivos inspeccionados. No se ejecutó build; APK instalada sigue UNKNOWN; causa completa del síntoma no probada.
- Continuidad autorizada solo documental: no tests/CI, build, APK, runtime, instalación ni dispositivo.

Gates NCS no cambian: M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`; bootstrap A/B/C/D sin seleccionar.

---

# ACTUALIZACIÓN PRIORITARIA — RECONCILIACIÓN M1 (2026-10-26)

- HEAD consultado inmediatamente antes de esta actualización: `59583e40b34068212ef0b9b3f9da04bc89373481`. Volver a consultar la rama antes de continuar.
- La rama `ncs/m1-fix-chat-context-generation-limit` está divergida de `ncs-clean-architecture`; no es un parche limpio.
- `MainActivity.kt` en ambas ramas mantiene el mismo flujo central de envío del prompt y presentación directa del stream.
- El script histórico de corrección nativa `apply-native-diagnostics.py` y los documentos históricos de auditoría/regresión no están en el árbol canónico inspeccionado. No se ejecutó el script; no se ha demostrado que sus cambios estén integrados ni que la APK instalada corresponda a ellos.
- Artefacto de comparación: [M1_HISTORIC_FIX_BRANCH_RECONCILIATION_2026-10-26.md](M1_ANDROID/M1_HISTORIC_FIX_BRANCH_RECONCILIATION_2026-10-26.md), commit `86db80ff52566c48e774888b02a93ac387255ec1`.
- Bloqueo M1 actualizado: commit `2c88171962b59d90dd75fa28eb856f5e2712279a`. Handoff actualizado: commit `6980e8975eaa7a66185ed5cfb213ce18867da627`.
- Resultado: corrección integrada `UNKNOWN / NO EVIDENCIADA`; síntoma de respuestas repetidas permanece abierto. No hacer cherry-pick ni aplicar el script por inferencia.
- Continuidad autorizada solo documental: no tests/CI, build, APK, instalación, cambios runtime ni dispositivo.

Gates NCS no cambian: M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`; bootstrap A/B/C/D sin seleccionar.

---

# PUERTA CANÓNICA DE CONTINUIDAD — «CONTINÚA» (2026-10-25)

## Punteros activos verificados — revisión posterior a H8

- Rama: `ncs-clean-architecture`.
- HEAD consultado en GitHub inmediatamente antes de esta actualización: `836719f0a3a2e7a00242f7e5bb9ada086639299b`. Volver a consultar el HEAD antes de continuar; este valor es un pin de observación, no una garantía de que la rama no avance.
- Este bloque es el índice operativo. Las entradas rotuladas «REGISTRO HISTÓRICO» más abajo preservan contexto y no sustituyen los pins listados aquí.

### Artefactos activos para la continuidad

- **Corte y cierre D1:** [matriz de responsabilidad y cierre](BUILD/NCS_M0_D1_MINIMUM_RESPONSIBILITY_CUT_AND_CLOSURE_MATRIX_2026-10-25.md) — blob `a15c5ec173683fdd68246f076ba59d85feece5fa`.
- **Validación controlada documental:** [matriz claim/evidencia y perfil de validación](BUILD/NCS_M0_CONTROLLED_VALIDATION_DESIGN_AND_CLAIM_EVIDENCE_MATRIX_2026-10-26.md) — commit `dfff88c3dbacf09064fd883decff1dbe4b6849ce`; diseño únicamente, no autoriza ejecución.
- **Bloqueo M1 de respuestas repetidas/contexto:** [registro de regresión y estado](M1_ANDROID/M1_REPEATED_RESPONSE_CONTEXT_GENERATION_BLOCKER_2026-10-26.md) — commit `fe0736296a486c4a37f371bcca32bbc64d6ec20c`; síntoma conocido, no declarado resuelto; solo documentación.
- **Reconciliación de la rama histórica M1:** [comparación exacta de rama/fuentes](M1_ANDROID/M1_HISTORIC_FIX_BRANCH_RECONCILIATION_2026-10-26.md) — commit `71422c8b88f6cd06d0e3d4b5018e9bf2f6cd23e6`; la corrección nativa no está evidenciada como integrada.
- **Callers y hueco de raíz:** [inventario acotado](BUILD/NCS_M0_CALLER_INVENTORY_AND_ROOT_PATH_GAP_2026-10-25.md) — blob `e79f8672c5c8b858fffe2015cc18544007449756`.
- **Contrato de raíz vs. CLI:** [matriz de conformidad](BUILD/NCS_M0_ROOT_CONTRACT_VS_EXISTING_CLI_CONFORMANCE_2026-10-25.md) — blob `3dec849623f168bb76435a2a618210926cee98db`.
- **Bootstrap:** [matriz de aceptación de alternativas](BUILD/NCS_M0_D2_BOOTSTRAP_OPTIONS_ACCEPTANCE_MATRIX_2026-10-25.md) — blob `89558fb688f10c0cfc95c12430114a5837e124cc`; no se ha seleccionado A/B/C/D.
- **Entorno/quiescencia:** [perfil D3 requerido](BUILD/NCS_M0_D3_DEPLOYMENT_ENVIRONMENT_PROFILE_REQUIRED_2026-10-23.md) — blob `7a790ee242d3c32e7bad50f7dfd52ba49f03e989`.
- **Handoff:** [reconciliación D1 para el siguiente chat](BUILD/NCS_NEXT_CHAT_HANDOFF_2026-10-25_CLAUDE_D1_RECONCILIATION.md) — commit `2da0c176d655d6b7b0f97877b900700be05bd989`; incluye CVM-01…CVM-10, el límite M0/M1 y la reconciliación exacta de la rama histórica M1.
- **Coordinación IA:** [protocolo de equipo y tarea activa](AI_TEAM_PROTOCOL_AND_ACTIVE_TASK.md) — blob `d7db844310afbc6235492bcba022d0e288fb3cae`.
- **Visión maestra / Core:** [MASTER README](MASTER/README.md) — blob `97fbfc63004432de3d2e99e66f534d4e0d8ed774`; [CORE README](CORE/README.md) — blob `82db0ac21edcb9a9bdcbb2760da8f48c7ad3ca36`.

### Siguiente bloqueo real

La evidencia del repositorio no identifica un caller de provisioning operativo que conecte la raíz explícita ratificada `--root <directory>` con las stores canónicas y una autoridad operacional demostrada. No inventar el caller, un wrapper ni una política de fallback. La pregunta pendiente es si existe un despliegue real fuera de la evidencia del repo; si no se puede demostrar, conservar `UNKNOWN/BLOCKED` y no certificar la opción A.

### Gates canónicos — no cambian por esta actualización

- M0: `INCOMPLETO`.
- D0/D1-DESIGN/D2/D3: `OPEN`.
- D1-IMPLEMENTATION: `NO AUTORIZADA`.
- Authorization: `NOT_EVALUATED`.
- Raíz legítima: `PENDING/UNKNOWN`.
- Efectos protegidos: `STOP`.
- Bootstrap A/B/C/D: ninguna opción seleccionada.

Esta actualización solo reconcilia el índice de continuidad con los artefactos leídos en la rama. No se ejecutaron código, tests o CI; no se modificaron runtime, tests, workflows, instalación ni dispositivo.

## Continuación documental verificada — cotejo H2/H4/H8 (2026-10-25, hora local)

- Rama consultada: `ncs-clean-architecture`; HEAD observado en API al revisar: `0a9614bfdf83deea87b8809d261aa7acc55aafc1`. Confirmar nuevamente el HEAD antes de cualquier trabajo futuro.
- Fuentes cotejadas desde GitHub: perfil D3 blob `7a790ee242d3c32e7bad50f7dfd52ba49f03e989`; especificación P-05 blob `5c4b74ecb3924682e5cf3c93275ea40d64be4f8c`; matriz bootstrap blob `89558fb688f10c0cfc95c12430114a5837e124cc`; este STATUS blob `2a44972160c6a8ea090be21169ae44ca837084cd`.
- Registro de cotejo y paquete de fuentes para revisión puntual de Gemini: [issue #107, comentario de revisión documental](https://github.com/snowdenxrp/aldea-ia/issues/107#issuecomment-6406372373).
- **H2 — IDs:** no se demuestra colisión semántica dentro de cada documento; sí hay riesgo al citar IDs reutilizados fuera de contexto. Regla mínima propuesta: cualificar referencias cruzadas como `D3-E1`, `P05-E1`, `BOOTSTRAP-A`, `P01-A`, `P05-A` y `D2R-A`, sin renombrar IDs existentes.
- **H4 — intake D3:** el crosswalk 1–5 ya existe en sección 5A. La cobertura es parcial y escalonada; no se demuestra contradicción normativa en las fuentes revisadas. No confundir triage inicial con cobertura completa de E1–E6.
- **H8 — navegación:** los pins superiores se declaran activos y los históricos inferiores se explican en general; persisten encabezados inferiores “ACTUALIZACIÓN MÁS RECIENTE”/“CHECKPOINT CANÓNICO ACTUAL” y referencias antiguas que pueden confundir cuando se leen aisladas. Preservar historia; normalizar etiquetas solo en una pasada documental focalizada.
- Esto es cotejo estático de los blobs citados, no una auditoría independiente de Gemini ni evidencia de runtime. No se ejecutaron código, tests o CI; no se modificaron runtime/tests/workflows ni dispositivo.
- **Resultado posterior de H8:** los tres encabezados inferiores ambiguos se etiquetaron como registros históricos en commit `8932c33241e3c7193257e154b1f19248226f5ec5`; el historial se conserva. Si Gemini aporta evidencia nueva, reconciliar solo discrepancias concretas. Próximo bloqueo material: D1/D2 siguen dependiendo de caller operativo, admisión y política de readmisión. No repetir el censo ni reabrir decisiones ratificadas.

## Continuación documental verificada — D1 caller/migration boundary (2026-10-25, hora local)

- Reconciliado el informe de separación/migración con los criterios de cierre D1 existentes. La matriz ya exigía separar las rutas ordinarias de Lúmina, pero no expresaba con suficiente precisión tres condiciones: fallo del store Nexo independiente de la persistencia Lúmina; evidencia Nexo para distinguir estado ausente de estado desconocido; migración/bootstrap separados del flujo ordinario.
- Se añadieron esos criterios a la matriz D1. Solo documentación; no se modificó runtime/tests/workflows/datos y no se ejecutaron tests/CI.
- `scripts/assistants.mjs` (blob `d31c6dba86159ee0403f0cc1c236b89863e4d5cb`) y `scripts/simulate.mjs` (blob `623d316c7a1efd10cc2f06a3080c0d9f06087596`) confirman estáticamente las aristas conocidas; esto no demuestra su ejecución en el POCO ni cierra callers dinámicos/externos.
- Siguiente paso: mantener D1-DESIGN OPEN y contrastar únicamente cualquier nuevo informe de Gemini para H2/H4/H8; no repetir el censo ni implementar el corte.

## Salvaguardas de evidencia CV-24–CV-26 (2026-10-25)

- **CV-24 — Publicación:** la opción B exige evidencia del contexto real de staging/destino y de la semántica de publicación; no se infiere atomicidad, durabilidad ni seguridad por la mera llamada a `rename` o por una prueba de laboratorio. Véase la matriz de aceptación de bootstrap.
- **CV-25 — Entornos:** la evidencia conserva el alcance del entorno realmente evaluado. Los resultados de laboratorio no se extrapolan al POCO X7 Pro cuando dependen de condiciones específicas del dispositivo que no se han demostrado. Véase el perfil D3.
- **CV-26 — Estado canónico:** ninguna prueba aislada, script, marcador, ausencia momentánea de procesos o resultado de CI eleva por sí solo el estado a `ROOT_READY`. Todos los predicados ratificados deben satisfacerse con evidencia suficiente.
- Estos criterios son salvaguardas documentales; no cambian los gates: M0 `INCOMPLETO`; implementación `NO AUTORIZADA`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`. Bootstrap A/B/C/D sigue sin selección.
- No se ejecutaron tests/CI ni se modificaron runtime, workflows o dispositivo como parte de esta actualización documental.



- **Entrada obligatoria para todas las IA:** este archivo `NEXO_NCS/STATUS.md`. Después seguir `MASTER → CORE → handoff vigente → BUILD/tarea activa`; consultar `NEXO_NCS/AI_TEAM_PROTOCOL_AND_ACTIVE_TASK.md` para coordinación y encargos a ChatGPT/Claude/Gemini.
- **Registro histórico (2026-10-25):** inventario estático de callers y hueco de raíz documentado en [NCS_M0_CALLER_INVENTORY_AND_ROOT_PATH_GAP_2026-10-25.md](BUILD/NCS_M0_CALLER_INVENTORY_AND_ROOT_PATH_GAP_2026-10-25.md), commit `d76950dec94367a8cfba2120bd396f69061eb25b`. Se confirmó el flujo `nexo.mjs → nexo-chronicle-session.mjs → runNexoChronicleAppend → stores` con rutas separadas `--continuity`/`--chronicle` e inicialización separada. La prueba de entrypoint documenta bootstrap parcial; los locks son cooperativos, no una barrera contra escritores externos. No se identificó un caller operativo de provisioning ni una ruta de raíz única en estos entrypoints. La matriz de conformidad y el principio ratificado `--root <directory>` siguen vigentes. M1 Android y el CLI Node no tienen integración demostrada en el POCO.
- **Siguiente paso:** determinar si existe un despliegue/provisioning operativo definido que conecte `--root <directory>` con las stores y su caller autorizado. Si no existe, registrar el vacío de diseño y solicitar evidencia mínima: invocador real, raíz física/rutas derivadas y autoridad para detener escritores. No inventar un entrypoint ni implementar wrapper/flags; no seleccionar A/B/C/D. Mantener `UNKNOWN/BLOCKED` si no se puede demostrar.
- **Registro histórico (2026-10-25):** creada y verificada la [matriz de conformidad del contrato de raíz frente al CLI](BUILD/NCS_M0_ROOT_CONTRACT_VS_EXISTING_CLI_CONFORMANCE_2026-10-25.md), commit `6cebebb3c6d0dfcbfb2d37e0f367755db84a75af`. El principio de raíz explícita única `--root <directory>`, sin fallback, bootstrap no implícito, canonicalización y admisión previa, ya está ratificado como diseño; el CLI inspeccionado aún acepta rutas legacy `--continuity`/`--chronicle`, admite inicialización separada y no demuestra el contrato ni `ROOT_READY`. M1 Android y el CLI Node son componentes separados sin integración demostrada en el POCO.
- **Siguiente paso:** inventariar de forma acotada los callers directos/indirectos de los dos entrypoints y las rutas que leen/mutan las stores canónicas, contrastándolos con `--root` ya ratificado. No repetir auditorías cerradas; no implementar compatibilidad, wrapper ni flags; no seleccionar A/B/C/D. Si el despliegue real no puede establecerse, mantener `UNKNOWN/BLOCKED`.
- **Límites:** «continúa» no autoriza cambios de runtime, tests/CI, modificación del dispositivo, bootloader, borrado/flasheo ni efectos protegidos. No repetir auditorías cerradas; distinguir hechos, inferencias, propuestas e implementación verificada.

---

# ACTUALIZACIÓN DE PRODUCTO — AVATAR ANDROID PROACTIVO (2026-10-25)

- Especificación de producto creada y verificada: [NEXO_ANDROID_PROACTIVE_AVATAR_PRODUCT_SPEC_2026-10-25.md](BUILD/NEXO_ANDROID_PROACTIVE_AVATAR_PRODUCT_SPEC_2026-10-25.md), commit `b9d9a527d890e0e9ee6c3ef023c53d9e306e48ff`, blob `258e62ee37056d645cdf00aa1c162ed74d17c289`.
- Diseño acordado: avatar animado flotante sobre otras apps; panel interactivo; frase de activación “Nexo” a evaluar localmente; iniciativa proactiva con tareas, notificaciones, calendario autorizado, señales operativas de Nexo y contexto adicional solo con permiso explícito.
- El propietario permite considerar, si se demuestra necesario, modificaciones del dispositivo/sistema o desbloqueo de bootloader; esto NO autoriza a ejecutarlos ahora ni a borrar datos/root/flashear. Evaluar alternativas, riesgos y recuperación y obtener confirmación específica antes de cualquier paso irreversible.
- POCO X7 Pro / Android 16 es destino inicial; PC futura es objetivo de portabilidad, todavía sin entorno definido. Capacidades Android deben validarse en dispositivo real.
- Handoff actualizado: [NCS_NEXT_CHAT_HANDOFF_2026-10-25_CLAUDE_D1_RECONCILIATION.md](BUILD/NCS_NEXT_CHAT_HANDOFF_2026-10-25_CLAUDE_D1_RECONCILIATION.md).
- Este cambio es documental. No runtime/tests/workflows modificados; no tests/CI. Diseño no equivale a implementación.
- En siguiente chat: leer STATUS → MASTER → CORE → handoff vigente → especificación de producto; no repetir investigación cerrada ni mezclar la especificación de producto con gates NCS M0.

---

# REGISTRO HISTÓRICO — actualización registrada — PLATAFORMA INICIAL Y PORTABILIDAD (2026-10-25)

- El propietario confirma POCO X7 Pro/Android como primer entorno del prototipo y compatibilidad futura con PC como objetivo de diseño; espera disponer de una PC al ensamblar Nexo.
- La PC futura no está disponible ni tiene un entorno operativo especificado. La portabilidad es intención, no capacidad implementada/verificada.
- El perfil D3 y el handoff registran esta aclaración. El POCO identifica E1, pero no resuelve el modo de lanzamiento, escritores/relanzadores, autoridad para detenerlos ni evidencia de quiescencia.
- P-01/P-05 permanecen UNKNOWN/BLOCKED; no se elige A/B/C/D. M0 INCOMPLETO; D3 OPEN; autorización de implementación NOT_EVALUATED; efectos protegidos STOP.
- Cambio documental solamente; runtime/tests/workflows intactos; no tests/CI.

---

# REGISTRO HISTÓRICO — actualización registrada — P-01 / PERFIL MÍNIMO DEL ENTORNO (2026-10-25)

- El propietario confirma que todavía desconoce el entorno inicial y no puede confirmar quiescencia operacional. P-01 y P-05 permanecen `UNKNOWN/BLOCKED`; no se selecciona A/B/C/D.
- Perfil de intake mínimo actualizado y releído: [NCS_M0_D3_DEPLOYMENT_ENVIRONMENT_PROFILE_REQUIRED_2026-10-23.md](BUILD/NCS_M0_D3_DEPLOYMENT_ENVIRONMENT_PROFILE_REQUIRED_2026-10-23.md), commit `8a3495c8b53311b12e681de779fcb40947608ff4`, blob `ef463da2e60a9e08b13f30e8d9d1e62366c0c94e`. Primeros datos requeridos: destino/SO y alcance (prototipo o instalación real), modo de lanzamiento/relanzadores, capacidad para detener writers e impedir reinicios, y evidencia disponible para demostrarlo. El perfil de almacenamiento se pide después si hace falta.
- Handoff vigente actualizado y releído: [NCS_NEXT_CHAT_HANDOFF_2026-10-25_CLAUDE_D1_RECONCILIATION.md](BUILD/NCS_NEXT_CHAT_HANDOFF_2026-10-25_CLAUDE_D1_RECONCILIATION.md), commit `c56af00dd8dbd05750befadc3314302aa2acc13e`, blob `f9bced739719fc09bb59c2bf10ee80b77ffab4a1`.
- Esta respuesta es documental. No se modificó runtime/tests/workflows, no se ejecutaron tests/CI y no se concedió autorización de implementación.
- Estado canónico sin cambio: M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# REGISTRO HISTÓRICO — checkpoint canónico registrado — HANDOFF CLAUDE/D1 (2026-10-25)

- Contraste del registro para bootstrap: [NCS_M0_D2_BOOTSTRAP_DECISION_REGISTER_CROSSCHECK_2026-10-25.md](BUILD/NCS_M0_D2_BOOTSTRAP_DECISION_REGISTER_CROSSCHECK_2026-10-25.md), commit `280fbfdfedcae89451dcc33ff1c71b2150bbe46a`. El registro ratifica O-08 sobre raíz, pero conserva P-01 bootstrap y P-05 readmisión como pendientes; no hay selección A/B/C/D documentada.
- Matriz de aceptación de opciones bootstrap: [NCS_M0_D2_BOOTSTRAP_OPTIONS_ACCEPTANCE_MATRIX_2026-10-25.md](BUILD/NCS_M0_D2_BOOTSTRAP_OPTIONS_ACCEPTANCE_MATRIX_2026-10-25.md), commit vigente `96d99a7ad11b18bd95d66aea9827e06385fd980a`, blob `89558fb688f10c0cfc95c12430114a5837e124cc`. El commit `04d8a4255c395a5df0ad1f6292678dc3204ebe58` es el commit de creación, no el último cambio. Compara A/B/C/D; no selecciona opción.

- Revisión documental D2 de bootstrap parcial/recuperación: [huecos contractuales](BUILD/NCS_M0_D2_BOOTSTRAP_PARTIAL_AND_RECOVERY_CONTRACT_GAP_REVIEW_2026-10-25.md), commit `9faad5504dda91e734167d7fe3c3b8b9275dad90`. Confirma que `BOOTSTRAP_PARTIAL → ROOT_READY` no tiene aún predicados completos ratificados y aclara que “Opción A” de raíz no ratifica por sí sola la Opción A de bootstrap offline. Sin implementación ni tests/CI.

- Nueva especificación D2 P-05: [release incierto y evidencia para readmisión](BUILD/NCS_M0_D2_P05_RELEASE_UNCERTAINTY_AND_READMISSION_EVIDENCE_SPEC_2026-10-25.md), commit `6bf41465d5caf04ed68fbfbbb7ea8f498c1cd694`. Requisitos propuestos E1–E9; no selecciona recuperación A/B, no ratifica el contrato y no autoriza implementación.

- Handoff vigente: [NCS_NEXT_CHAT_HANDOFF_2026-10-25_CLAUDE_D1_RECONCILIATION.md](BUILD/NCS_NEXT_CHAT_HANDOFF_2026-10-25_CLAUDE_D1_RECONCILIATION.md), último commit verificado `4e786d09b2e2aa49dd8f35ae5a2f2d707896da4f`, blob actual `17ac954d52947086c3df9fdfd5244b18ca81caaa`. El commit `3c97840f7d50dc9559432b8bc5f0a1f2c9d829ac` es un estado histórico anterior.
- Reconciliación Claude: [NCS_M0_CLAUDE_INDEPENDENT_D1_REVIEW_RECONCILIATION_2026-10-25.md](BUILD/NCS_M0_CLAUDE_INDEPENDENT_D1_REVIEW_RECONCILIATION_2026-10-25.md), commit `b6e71ba9ffa14ebd724d204977bb344cd719a242`.
- Registro de decisiones corregido: commit `fc1a174dd607f895bcfbfcce8a0aaec28787bb8d`; IDs históricos `P-HIST-01…P-HIST-09`, decisiones actuales `P-01…P-10`, grupos de evidencia `G1…G5` separados de criterios M0 `A…E`.
- Matriz D1 actualizada: commit `368fd7f3f2ef9af4b75d708f358173e7711b7523`; invariante de admisión previo a lectura como propuesta documental, propiedad provisional de estados Nexo/Lúmina y gramática root/Chronicle v0 no ratificada.
- Manifiesto D1 actualizado: commit `23e21958ae3752821ca570713d71509f28012e0d`; resultado grep comunicado por Claude no se considera reproducible hasta registrar comando literal y SHA/tree exactos.
- Reconciliación D2 (2026-10-25): commit `f019fe5eb8cc77d13d4ff654d06e2ab2f7480b91`; consolida O-08…O-11 y puertas P-01/P-03…P-09, sin seleccionar protocolo de recuperación.
- Especificación D2 P-03/P-04 (alcance de admisión, ownership padre/hijo, caracterización de locks y condiciones de release incierto): `NEXO_NCS/BUILD/NCS_M0_D2_P03_P04_ADMISSION_SCOPE_AND_LOCK_OWNERSHIP_SPEC_2026-10-25.md`, commit `ccba5401e0730ab24460fec4851d1e1d8aec1aaf`. Propuesta documental; P-03/P-04/P-05 no quedan cerrados y no hay autorización de implementación.
- Matriz D1 corregida para reflejar que raíz explícita y admisión previa a lectura sí están ratificadas (O-08/O-10), mientras la gramática CLI, caller coverage y enforcement siguen abiertos; commit `6d581ece054db88a22d6912e9121e11fb502966e`.
- Estado canónico sin cambio: M0 `INCOMPLETO`; D0 `OPEN`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Solo cambios documentales. No runtime/tests/workflows/datos; no tests ni CI ejecutados.
- Próximo paso: seguir el handoff indicado y resolver solo discrepancias concretas; no repetir el barrido de 188 archivos ni pedir otra auditoría general. No implementar sin autorización separada.

---

# CHECKPOINT DE CONTINUIDAD — HANDOFF PARA SIGUIENTE CHAT (2026-10-24)

- Handoff completo: [NCS_NEXT_CHAT_HANDOFF_2026-10-24_ENTRYPOINT_REACHABILITY.md](BUILD/NCS_NEXT_CHAT_HANDOFF_2026-10-24_ENTRYPOINT_REACHABILITY.md), commit `9ce6cfd8ef2f541032adb25364123f0f349cb955`.
- Incluye snapshot fuente fijado, resultados ya establecidos, informes previos, gates canónicos, restricciones de ejecución y siguiente paso estático de alcanzabilidad de entrypoints/wrappers.
- Estado de trabajo de este punto: no se ha ejecutado código, pruebas ni CI; no se ha cambiado runtime, tests, workflows ni estado Lúmina. La solicitud actual fue guardar continuidad, no abrir una nueva investigación.
- Próxima acción al retomar: leer este handoff y los informes de reparación/transition reachability y crash recovery; luego completar solo los enlaces de entrypoint que sigan desconocidos, sin rehacer inventarios.
- Gates sin cambio: M0 `INCOMPLETO`; D0 `OPEN`; D1-DESIGN `OPEN`; implementación D1 no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — ALCANZABILIDAD DE REPARACIÓN Y TRANSICIÓN PROTEGIDA

- Informe: [NCS_M0_REPAIR_AND_PROTECTED_TRANSITION_REACHABILITY_2026-10-24.md](BUILD/NCS_M0_REPAIR_AND_PROTECTED_TRANSITION_REACHABILITY_2026-10-24.md), commit `03b929e76e32018620b0c6a98c7bc467891bad1b`, blob releído `05db78a2df51947a5287c20f31f9e687bdc0e485`.
- Snapshot fuente: `50b40b1ca9029bceb7bf65dbb1b5c3d81d57889a`, tree `1f63ffd83682f490482a09b974f6455605ed0767`.
- La ruta conocida de `assistants --nexo-repair-once` está bloqueada por Option A en `runNexoRuntimeRepairSession()`; las APIs inferiores siguen exportadas y se usan directamente en pruebas. No se afirma inaccesibilidad global.
- `executeProtectedTransition()` usa authorityGate inyectado y luego `conditionalCommit.commit`; `effectBoundary.prepare` existe como puerto, pero no se invoca en el cuerpo inspeccionado antes del commit. No se ha demostrado startup→root legítimo→efecto protegido conectado.
- Siguiente paso: revisar el contrato de acceptance/linea de meta M0 y decidir qué pruebas de composición serían necesarias, sin ejecutar tests/CI ni cambiar runtime.
- Gates: M0 `INCOMPLETO`; D0 `OPEN`; D1-DESIGN `OPEN`; implementación D1 no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — RECONCILIACIÓN Y CRASH RECOVERY

- Informe nuevo: [NCS_M0_RECONCILIATION_CRASH_RECOVERY_MAP_2026-10-24.md](BUILD/NCS_M0_RECONCILIATION_CRASH_RECOVERY_MAP_2026-10-24.md), commit `59453bf5c454eb28e2d09026bf1082f9819ba5b6`, blob releído `45924c184848269272ce04947741512b0aaaa867`.
- Snapshot fuente: `50b40b1ca9029bceb7bf65dbb1b5c3d81d57889a`, tree `1f63ffd83682f490482a09b974f6455605ed0767`.
- Precisión importante: `owner.reconcilePrepared()` sí existe. Para acciones genéricas exige verifier explícito y evidencia validada; para reparaciones rechaza ese camino y requiere settlement específico. La ruta de reparación es PREPARED durable → dispatch ligado a revisión → observación del estado persistido → settlement observado; no reclama causalidad ni atomicidad multi-store.
- Pruebas existentes contienen crash cuts/replay/UNKNOWN/falta de verifier y reconstrucción tras reinicio, pero en esta revisión solo se leyeron; no se ejecutaron.
- Siguiente paso: mapa estático de alcanzabilidad de PREPARED/dispatch/settlement desde entrypoints y wrappers; separar existencia API de accesibilidad, autoridad y ejecución efectiva.
- Gates sin cambio: M0 `INCOMPLETO`; D0 `OPEN`; D1-DESIGN `OPEN`; implementación D1 no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — MIGRACIÓN Y SEPARACIÓN DE STORES NEXO/LÚMINA

- Informe: [NCS_M0_CONTINUITY_MIGRATION_AND_STORE_SEPARATION_2026-10-24.md](BUILD/NCS_M0_CONTINUITY_MIGRATION_AND_STORE_SEPARATION_2026-10-24.md), commit `55138df2a6f115e7409350926d0430e1450043fc`, blob releído `2110fb3b5968f6ebe0e5869505043634f770eda3`.
- Snapshot: commit fuente `50b40b1ca9029bceb7bf65dbb1b5c3d81d57889a`, tree `1f63ffd83682f490482a09b974f6455605ed0767`.
- Refinamiento importante: las pruebas existentes especifican que el estado canónico de Lúmina no debe serializar `nexoMemory`; la continuidad operacional vive en el store Nexo separado. `continuity-service.mjs` solo migra legacy si ese store no existe y falla cerrado ante estado desconocido o store canónico corrupto. Esto fue inspección de código y pruebas, no ejecución.
- La secuencia de escritura en `assistants.mjs` aún contiene stores separados sin transacción multi-store visible. Siguiente paso: determinar el contrato aceptable de consistencia y comprobar estáticamente si existe reconciliación; no inventar wrappers ni transacciones.
- Runtime/tests/workflows/estado Lúmina sin cambios; no tests/CI.
- Gates: M0 `INCOMPLETO`; D0 `OPEN`; D1-DESIGN `OPEN`; implementación D1 no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — WORKFLOWS Y ACOPLAMIENTO DE MEMORIA D1

- Nuevo informe: [NCS_M0_D1_GLOBAL_CALLER_AND_WORKFLOW_SCAN_PARTIAL_2026-10-24.md](BUILD/NCS_M0_D1_GLOBAL_CALLER_AND_WORKFLOW_SCAN_PARTIAL_2026-10-24.md), commit `62aaac222bce20363a676bbef29bd367280551b0`, blob releído `72d1f4b3c09f32a032394e887eb26d059ec09ce6`.
- Snapshot de fuente: commit `50b40b1ca9029bceb7bf65dbb1b5c3d81d57889a`, tree `1f63ffd83682f490482a09b974f6455605ed0767`.
- Evidencia: `package.json` expone scripts assistants/simulate/nexo; `.github/workflows/lumina-simulation.yml` contiene pasos para `npm test`, `npm run assistants`, `npm run simulate`; `src/assistants/memory.js` conserva registros Nexo en rama `nexo` de la memoria de asistentes. Esto es una superficie de acoplamiento de datos, no prueba de efecto protegido ni de bypass.
- La separación de propiedad/persistencia Nexo–Lúmina queda como criterio de diseño que requiere cierre explícito. Ningún cambio de runtime ni estado de Lúmina.
- Siguiente paso: seguir el flujo assistants → memory → persistencia y simulate → world-state para identificar almacenes y responsabilidades; clasificar triggers de workflows por lectura estática. No ejecutar tests/CI.
- Gates canónicos: M0 `INCOMPLETO`; D0 `OPEN`; D1-DESIGN `OPEN`; implementación D1 no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — CONSUMIDORES DE REPARACIÓN Y BARRIDO SRC D1

- Nuevo documento: [NCS_M0_D1_REPAIR_TEST_CONSUMERS_AND_SRC_SCAN_2026-10-24.md](BUILD/NCS_M0_D1_REPAIR_TEST_CONSUMERS_AND_SRC_SCAN_2026-10-24.md), commit `fce3dce5703e609f0b992faa21b0b0816c0ef335`, blob verificado `0b5f791ad1d7cdfcdb814eb1cac3436139002790`.
- Mismo snapshot fuente: `50b40b1ca9029bceb7bf65dbb1b5c3d81d57889a`, tree `1f63ffd83682f490482a09b974f6455605ed0767`.
- Resultado: pruebas de reparación importan y llaman APIs inferiores directamente; en módulos `src/nexo/**` inspeccionados no se halló referencia textual directa a esas APIs de reparación. Esto es evidencia estática acotada, no ejecución ni prueba de inalcanzabilidad global.
- Cobertura restante: completar resto de `src/**`, tests indirectos, reexports/imports dinámicos y entrypoints/workflows. Consumidores externos siguen desconocidos.
- Sin ejecución, tests/CI ni cambios de runtime/workflows/estado Lúmina.
- Estado canónico: M0 `INCOMPLETO`; D0 `OPEN`; D1-DESIGN `OPEN`; implementación D1 no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — GRAFO PARCIAL DE LLAMADORES DE REPARACIÓN D1

- Se creó y releyó [NCS_M0_D1_REPAIR_CALLER_GRAPH_PARTIAL_2026-10-24.md](BUILD/NCS_M0_D1_REPAIR_CALLER_GRAPH_PARTIAL_2026-10-24.md), commit `852153dbee659f81a782af7c97443589dbca3efb`, blob `354b01357f11252da8dc1f38f04de9d0b782c79e`.
- Snapshot de fuente: commit `50b40b1ca9029bceb7bf65dbb1b5c3d81d57889a`, tree `1f63ffd83682f490482a09b974f6455605ed0767`.
- Se inspeccionaron los 13 archivos JavaScript/MJS/CJS de `scripts/` en ese árbol y se trazó la cadena interna de reparación hasta `persistState`. La ruta CLI conocida `--nexo-repair-once` llama al wrapper bloqueado; las APIs inferiores forman una cadena interna, pero los consumidores fuera de `scripts/` no están resueltos.
- Esto es un grafo parcial y una búsqueda textual, no una prueba de inalcanzabilidad global. `src/**`, `tests/**`, importadores/reexports dinámicos y consumidores externos siguen pendientes/UNKNOWN.
- Solo inspección estática y documentación; sin runtime/tests/workflows/estado Lúmina; sin tests/CI.
- Estado canónico: M0 `INCOMPLETO`; D0 `OPEN`; D1-DESIGN `OPEN`; implementación D1 no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — SUPERFICIES EJECUTABLES D1

- Se creó y releyó [NCS_M0_D1_EXECUTABLE_SURFACES_AND_IMPORTABLE_REPAIR_APIS_2026-10-24.md](BUILD/NCS_M0_D1_EXECUTABLE_SURFACES_AND_IMPORTABLE_REPAIR_APIS_2026-10-24.md), commit `83de482d62cf84db255fdf04787886e597ae6329`, blob `24fa2eadbc68052eb9283dd82b851e1bea2363b1`.
- Evidencia anclada al snapshot fuente `50b40b1ca9029bceb7bf65dbb1b5c3d81d57889a`, tree `1f63ffd83682f490482a09b974f6455605ed0767`.
- Distinción documentada entre scripts npm, guardias de ejecución directa y APIs de reparación importables. El wrapper de runtime que bloquea una ruta no demuestra exclusión global de las APIs inferiores; consumidores no identificados permanecen `UNKNOWN/BLOCKED`.
- Solo lectura estática y documentación. Sin runtime/tests/workflows/estado Lúmina; sin tests/CI.
- Estado canónico sin cambios: M0 `INCOMPLETO`; D0 `OPEN`; D1-DESIGN `OPEN`; implementación D1 no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — SNAPSHOT BASE D1 FIJADO

- Se creó y verificó [NCS_M0_D1_PINNED_SOURCE_SNAPSHOT_BASE_2026-10-24.md](BUILD/NCS_M0_D1_PINNED_SOURCE_SNAPSHOT_BASE_2026-10-24.md), commit `54506ca2f70ec74ef1c7103b9e7948c7f1d2f058`, blob `1060c18d16b110c0e0de345f70178c27d049d620`.
- Snapshot fuente observado: commit `50b40b1ca9029bceb7bf65dbb1b5c3d81d57889a`, tree `1f63ffd83682f490482a09b974f6455605ed0767`, árbol recursivo `truncated=false`, 3061 entradas.
- Inventario inicial por ruta/extensión: 137 candidatos (13 scripts JS/MJS/CJS, 28 workflows YAML, 95 tests JS/MJS/CJS y package.json). Este conteo no equivale a cobertura ni a lista completa de entrypoints.
- Se recuperaron 16 fuentes críticas desde el commit fijado y se cotejaron sus blob SHA con el árbol. El documento enumera rutas y hashes.
- El commit fijado es una base reproducible para este pase; no se declara que siga siendo el HEAD de la rama después de añadir documentación. Revalidar HEAD antes de cada pase posterior y no mezclar fuentes de snapshots distintos.
- Solo documentación. Runtime/tests/workflows/estado Lúmina sin cambios; no tests/CI.
- Estado canónico: M0 `INCOMPLETO`; D0 técnico/evidencia `OPEN`; D1-DESIGN `OPEN`; implementación no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — CONTROL DE DERIVA DEL SNAPSHOT D1

- Se registró y verificó la nota [NCS_M0_D1_SOURCE_SNAPSHOT_DRIFT_CONTROL_2026-10-24.md](BUILD/NCS_M0_D1_SOURCE_SNAPSHOT_DRIFT_CONTROL_2026-10-24.md), commit `c9296f7add6ff2a8d737f0280e16cf07102e91b5`, blob `57f3c89495868404f77d7431c0f62f3a0018016d`.
- Motivo: se observó actividad automatizada de estado Lúmina en el commit `4135178045434a17af67e104de2e84b94d719154`, tocando `.lumina-assistant-memory.json` y `world-state.json`. No se alteraron esos archivos. Esto obliga a fijar un commit/tree coherente antes de afirmar que un manifiesto D1 representa un único snapshot de código.
- Regla futura: registrar HEAD + tree no truncado; leer las fuentes desde ese mismo commit; si HEAD cambia, reiniciar la captura o declarar explícitamente la mezcla. Un hash de blob no demuestra cobertura ni ejecución.
- Solo documentación. Runtime/tests/workflows y estado Lúmina sin cambios; no tests/CI.
- Estado canónico: M0 `INCOMPLETO`; D0 técnico/evidencia `OPEN`; D1-DESIGN `OPEN`; implementación no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-24 — PROPUESTA D0/D1/D2 DE ADMISIÓN

- Se creó y leyó de vuelta [NCS_M0_D0_D1_D2_INSTANCE_ADMISSION_CONTRACT_PROPOSAL_2026-10-24.md](BUILD/NCS_M0_D0_D1_D2_INSTANCE_ADMISSION_CONTRACT_PROPOSAL_2026-10-24.md), commit `3591834748463bd5d99fa1d0f585e55ba221b0c9`, blob `b1d85d4deecb5d34dc7a14a383426b7962e59cd9`.
- Consolida como propuesta no aceptada el contrato candidato de raíz explícita, derivación única de rutas, bootstrap separado, admisión antes de snapshots/consultas/previews, coordinación padre/hijo Chronicle, límites Nexo/Lúmina y criterio de cierre documental D1.
- No selecciona decisiones reservadas (symlinks, garantía/duración del snapshot, protocolo de lock/release ni bootstrap parcial). No afirma cobertura completa de guards/cargadores ni consumidores externos.
- Solo documentación. Runtime/tests/workflows sin cambios; no se ejecutaron tests ni CI.
- Estado canónico: M0 `INCOMPLETO`; D0 técnico/evidencia `OPEN`; D1-DESIGN `OPEN`; implementación no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-24 — INVENTARIO D1

- Nota nueva de inventario de entrypoints: [NCS_M0_D1_ENTRYPOINT_INVENTORY_NOTE_2026-10-24.md](BUILD/NCS_M0_D1_ENTRYPOINT_INVENTORY_NOTE_2026-10-24.md), commit `556fb1fff1106cf2beafa3d49b0dd6d169d4e26f`.
- Resume los blobs exactos consultados en `package.json`, los dos workflows Nexo, `tests/nexo/entrypoint.test.mjs` y ambos entrypoints CLI. Distingue la cobertura actual de regex estática de un manifiesto completo; cargas dinámicas/computadas, guards, callers de factories/owners, procesos hijos y consumidores externos siguen sin cierre.
- Revisión de solo lectura. Runtime/tests/workflows sin cambios; no tests ni CI. D1-DESIGN OPEN; implementación no autorizada; M0 INCOMPLETO; D2/D3 OPEN; raíz PENDING/UNKNOWN; operaciones protegidas STOP.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-24 — REVISIÓN DE API DE REPARACIÓN

- Nota nueva de diseño, creada en commit `815601df24702f1f27eaad23120f0f0be4a80901`: [NCS_M0_D1_REPAIR_API_BOUNDARY_REVIEW_2026-10-24.md](BUILD/NCS_M0_D1_REPAIR_API_BOUNDARY_REVIEW_2026-10-24.md).
- Ledger D1 actualizado en commit `934a88eee7c012512372df55208a9d9ff1d520b7`: [NCS_M0_D1_CALLER_LEDGER_AND_ARCHITECTURE_TEST_SPEC_2026-10-23.md](BUILD/NCS_M0_D1_CALLER_LEDGER_AND_ARCHITECTURE_TEST_SPEC_2026-10-23.md). El nuevo addendum incorpora las tres API inferiores, las dependencias de simulación y la condición de que el bloqueo del wrapper no cierra la exclusión global.
- Hallazgo de código: `runNexoRuntimeRepairSession()` devuelve bloqueo Option A, pero existen APIs separadas `runNexoRepairSession()`, `runNexoRepairOnce()` y `dispatchPreparedRepair()`; las últimas rutas importan persistencia/adapter de simulación de Lúmina. El bloqueo de un wrapper no demuestra exclusión global de todas las rutas.
- Interpretación acotada: es una brecha de clasificación y diseño por resolver, no prueba de que se ejecutara una reparación ni de explotación. No se invocó ninguna función y no se modificó estado.
- Acción D1: incluir las tres APIs, reexports, callers y aristas al adapter de simulación en el inventario; clasificar rutas de producto y mantener UNKNOWN/BLOCKED para callers no resueltos. Preservar la persistencia legítima de Lúmina.
- Solo revisión de código/documentación. Runtime/tests/workflows sin cambios; no se ejecutaron tests ni CI.
- Estado canónico: M0 INCOMPLETO; D1-DESIGN OPEN; implementación no autorizada; D2/D3 OPEN; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; operaciones protegidas STOP.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-24 — CONTRATO DE SEPARACIÓN NEXO/LÚMINA

- Contrato de diseño creado y leído de vuelta: [NCS_M0_NEXO_LUMINA_SEPARATION_CONTRACT_2026-10-24.md](BUILD/NCS_M0_NEXO_LUMINA_SEPARATION_CONTRACT_2026-10-24.md), blob `b22c27aa8556034f88d91703d6a57642cae579af`, commit de creación `d9bc549aa16c8f8d621384ce537729d07a9054a2`.
- Handoff D1 actualizado con referencia al contrato: [NCS_NEXT_CHAT_HANDOFF_2026-10-24_D1_ENTRYPOINT_MANIFEST.md](BUILD/NCS_NEXT_CHAT_HANDOFF_2026-10-24_D1_ENTRYPOINT_MANIFEST.md), blob `7680085db6bd0e4336bb388a1bfc1e0b92036cf1`, commit de actualización `534c2d2703ea608d25393347e713b9927da8fb2f`.
- Principio de frontera: Nexo debe operar sin depender de Lúmina; los comandos ordinarios de Lúmina deben seguir siendo Lúmina-only, preservando su propia memoria de aprendizaje y persistencia de world-state. No aislar Nexo desactivando persistencia legítima de Lúmina.
- No importar, borrar, mezclar ni duplicar automáticamente el legacy `persisted.nexoMemory`. Cualquier migración requiere ruta separada, autorización y evidencia.
- El contrato de raíz explícita `--root`, admisión de padre/hijo y admisión previa a lecturas persistentes es TARGET de diseño, no comportamiento demostrado del código actual.
- Este avance es solo documentación. No se modificó runtime/tests/workflows/datos de ejecución; no se ejecutaron tests ni CI.
- Continuidad: usar este `STATUS.md` como puerta de entrada; seguir con el handoff D1 más reciente y el contrato de separación. No repetir el barrido previo de 188 archivos salvo que cambie el snapshot de código.
- Estado canónico sin cambios: M0 `INCOMPLETO`; D1-DESIGN `OPEN`; D1-IMPLEMENTATION no autorizada; D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-24 — D1-S0 ACEPTADA

- El propietario aceptó separar `D1-DESIGN` de `D1-IMPLEMENTATION`; esto resuelve únicamente la secuencia, no cierra el diseño ni autoriza implementación.
- Registro: [análisis D1-S0](BUILD/NCS_M0_D1_S0_SEQUENCE_GATE_ANALYSIS_2026-10-23.md), blob `28ae19953fa5fa8630eabe4f66b8422c16680336`; [índice de decisiones](BUILD/NCS_M0_OWNER_DECISIONS_VS_EVIDENCE_GATES_2026-10-24.md), blob `c2b88297e0ff2eee1bdd7a097193915abde56245`.
- Handoff prioritario actualizado: [NCS_NEXT_CHAT_HANDOFF_2026-10-23_D2_RELEASE_UNCERTAINTY.md](BUILD/NCS_NEXT_CHAT_HANDOFF_2026-10-23_D2_RELEASE_UNCERTAINTY.md), blob `a2d5db0307f9fefe23be77d6d0de1e33689b695e`, commit `7f704e284dbb340ea108cc179a4f9b3d1fa778e0`.
- Siguiente trabajo: revisar los artefactos ya existentes de D1-DESIGN de forma dirigida contra sus criterios; no repetir el censo completo ni declarar PASS sin evidencia. Registrar UNKNOWN/BLOCKED cuando una arista siga sin resolver.
- D1-IMPLEMENTATION permanece sin autorización. No se modificaron runtime/tests/workflows ni se ejecutó CI.
- Estado canónico: M0 `INCOMPLETO`; D0/D1/D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — MAPA DE DEPENDENCIAS D0/D1/D2/D3

- Nuevo mapa: [NCS_M0_D0_D1_D2_D3_DEPENDENCY_CLOSURE_MAP_2026-10-23.md](BUILD/NCS_M0_D0_D1_D2_D3_DEPENDENCY_CLOSURE_MAP_2026-10-23.md), commit ac205fda2d1ed490f54efa0ace1a3c974a1ce8c6.
- Dependencias preservadas: D1-S0 pendiente de decisión; D1-DESIGN no es una prueba ejecutada; D2 requiere cerrar alcance y sección crítica del snapshot y caracterizar locks; D3 requiere identificar runtime real y control de relanzamientos; límites agregados de heap/disco no demostrados.
- No se repitió el censo de callers. Runtime/tests/workflows sin cambios; tests/CI no ejecutados.
- Estado canónico: M0 INCOMPLETO; D0/D1/D2/D3 OPEN; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — SEPARACIÓN DE ENTORNOS D3

- Documento nuevo: [NCS_M0_D3_ENVIRONMENT_SCOPE_SEPARATION_2026-10-23.md](BUILD/NCS_M0_D3_ENVIRONMENT_SCOPE_SEPARATION_2026-10-23.md), commit `726a579ef0014f940fcc21a5f01a0a71e06047b1`.
- Aclaración: entorno de desarrollo (A), CI (B), primera instancia runtime que usa Continuity/Chronicle (C) y host/operador de migración (D) son ámbitos distintos. A/B no prueban control operacional de C/D; C y D pueden coincidir solo si se declara y verifica.
- El POCO X7 Pro del prototipo M1 no queda designado como runtime C por inferencia. La siguiente incógnita factual es si ya existe una primera instancia objetivo que use Continuity/Chronicle; si no existe, registrar esa ausencia y mantener D3 OPEN.
- No se repitió el censo de callers. No se modificó runtime/tests/workflows; no se ejecutaron tests ni CI.
- Estado canónico sin cambios: M0 `INCOMPLETO`; D0/D1/D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — D0 ID CROSSWALK

- Se amplió el ledger D0 con un crosswalk entre IDs `D0-01..11` y la matriz canónica `D0-C1..C4`, evitando que referencias paralelas se interpreten como decisiones distintas. Commit de actualización del ledger: `bfec45d8fd2524a8f3739846729d241e70013b39`.
- El crosswalk mapea configuración/CLI/API/env/legacy, bootstrap, symlinks/layout y migración. No cierra ninguno de esos contratos.
- Análisis D1-S0 está en [NCS_M0_D1_S0_SEQUENCE_GATE_ANALYSIS_2026-10-23.md](BUILD/NCS_M0_D1_S0_SEQUENCE_GATE_ANALYSIS_2026-10-23.md), commit `e375bf9e789ce40676d682a6b3ca9eae62063057`; separar D1-DESIGN de D1-IMPLEMENTATION sigue siendo recomendación no aprobada.
- No se modificó runtime/tests/workflows/CLI/stores; no se ejecutaron tests ni CI.
- Estado canónico: M0 `INCOMPLETO`; D0/D1/D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — D1-S0 SEQUENCE GATE ANALYSIS

- Nuevo análisis de secuencia: [NCS_M0_D1_S0_SEQUENCE_GATE_ANALYSIS_2026-10-23.md](BUILD/NCS_M0_D1_S0_SEQUENCE_GATE_ANALYSIS_2026-10-23.md), commit `e375bf9e789ce40676d682a6b3ca9eae62063057`.
- El documento formaliza el ciclo lógico entre “D1 exige test ejecutado” y “no modificar tests hasta cerrar el diseño”. Recomienda separar D1-DESIGN de D1-IMPLEMENTATION, pero deja explícito que la decisión del propietario no está registrada.
- Opción 1 no autoriza implementación: cualquier cambio en runtime/tests/workflows sigue necesitando gate separado. Opción 2 requiere cambiar explícitamente la secuencia; Opción 3 no se recomienda por mezclar diseño y prueba.
- Para D1-DESIGN siguen pendientes: manifiesto reproducible, clasificación completa de callers, tratamiento del caller UNKNOWN de `scripts/nexo-continuity.mjs`, allowlist, resolver de imports/cargas, fixtures negativos y consistencia con D0/D2/D3.
- No se modificó runtime/tests/workflows/CLI/stores; no se ejecutaron tests ni CI.
- Estado canónico: M0 `INCOMPLETO`; D0/D1/D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — CRUCE DOCUMENTAL D0 ↔ D1

- Nuevo cruce documental: [NCS_M0_D0_D1_DESIGN_CROSSCHECK_2026-10-23.md](BUILD/NCS_M0_D0_D1_DESIGN_CROSSCHECK_2026-10-23.md), commit `203e35d88f419893c4392ee50af01729683e3a3e`.
- Resultado: no se encontró contradicción material entre las propuestas D0 y la evidencia de diseño D1 revisada. Esto no cierra gates ni prueba implementación.
- Caveat exacto: la reconciliación D1 referencia un blob histórico del contrato de raíz (`1d82f04f67b5ed15a6823cc23051ec59c43629a5)); el blob actual consultado es `22622ad2dff1c231cad31d5c4b7d875758b08958`. La clasificación externa de `scripts/nexo-continuity.mjs` sigue UNKNOWN; no volver a inferir ausencia de callers.
- El test de grafo/no-bypass D1 sigue especificado, no implementado ni ejecutado. `assistants`/`simulate` son disposiciones de diseño, no bloqueos de runtime verificados por esta revisión.
- No se modificó runtime/tests/workflows/CLI/stores; no se ejecutaron tests ni CI.
- Estado canónico sin cambio: M0 `INCOMPLETO`; D0/D1/D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — D0 INSTANCE-ROOT DECISION LEDGER

- Nuevo ledger documental: [NCS_M0_D0_INSTANCE_ROOT_DECISION_LEDGER_2026-10-23.md](BUILD/NCS_M0_D0_INSTANCE_ROOT_DECISION_LEDGER_2026-10-23.md), commit `013dfe3f6c72c0012a190b86590688bb3dd05614`.
- El ledger divide D0 en 11 decisiones comprobables: configuración CLI/API, env precedence, bootstrap, canonicalización/aliases, layout/collisions, legacy compatibility, side effects, error contract y migración de datos existentes.
- Cada decisión separa evidencia actual, recomendación aún no aprobada, riesgo, evidencia de aceptación y dependencias. No se atribuye al propietario aprobación de subdecisiones.
- Trabajo documental únicamente: no cambió runtime, tests, workflows, CLI ni almacenes; no se ejecutaron tests/CI.
- Próximo paso: revisar consistencia del ledger con los artefactos D1 existentes y registrar solo contradicciones/huecos reales; no repetir el censo previo sin cambio de snapshot.
- Estado canónico sin cambio: M0 `INCOMPLETO`; D0/D1/D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — RECONCILIACIÓN DE LÍMITES DE DECISIÓN D0/D1/D2/D3

- Nuevo documento: [NCS_M0_D0_D1_D2_D3_DECISION_BOUNDARY_RECONCILIATION_2026-10-23.md](BUILD/NCS_M0_D0_D1_D2_D3_DECISION_BOUNDARY_RECONCILIATION_2026-10-23.md), commit `1c67919dddae59d7772f9beeca9b6d88e89770b6`.
- Aclaración: “Opción A aceptada como dirección” significa dirección arquitectónica de raíz de instancia, no aprobación de cada detalle ni autorización para implementar. D0/D1/D2/D3 siguen OPEN.
- Se separan cuatro niveles: L0 dirección; L1 contrato detallado; L2 diseño verificable; L3 implementación + pruebas/CI. Solo L0 está aceptado como dirección; los demás siguen abiertos/no ejecutados.
- Dependencias recomendadas: D0 configuración/bootstrap/aliases → D1-DESIGN y clasificación → D2 alcance/lock/child/release → D3 migración/rollback → revisión cruzada → autorización explícita de implementación → tests/CI en SHA exacto.
- Runtime/tests/workflows sin cambios en esta revisión; tests/CI no ejecutados.
- Estado canónico: M0 `INCOMPLETO`; D0/D1/D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — BRECHA REAL DEL TEST ARQUITECTÓNICO D1

- Nuevo análisis de diseño: [NCS_M0_D1_STATIC_GRAPH_TEST_GAP_AND_IMPLEMENTATION_PLAN_2026-10-23.md](BUILD/NCS_M0_D1_STATIC_GRAPH_TEST_GAP_AND_IMPLEMENTATION_PLAN_2026-10-23.md), commit `57ae9855c4eba9060a70f7a44dcdb0e2c373f2fe`.
- Hallazgo concreto al releer `tests/nexo/entrypoint.test.mjs` (blob `ff1bd2e9d292e21e00049b354249aee684837bbc`): ya existe un guard útil de imports/reexports estáticos y límites de CLI, pero su extracción por regex no demuestra cobertura de `import()`, `require()`, cargas calculadas, callsites de factories/owners, aristas de proceso ni clasificación completa de entrypoints. No debe presentarse como test D1 de no-bypass.
- La nueva nota define el algoritmo futuro, el manifiesto de entrypoints, el tratamiento UNKNOWN/BLOCKED, 10 fixtures negativos y los requisitos de `npm test`/workflows cuando exista autorización.
- No se implementó ni ejecutó el test D1; no hubo cambios de runtime/tests/workflows ni ejecución de CI en esta revisión.
- Estado canónico sin cambio: M0 `INCOMPLETO`; D0/D1/D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente paso: resolver explícitamente la secuencia D1-DESIGN vs D1-IMPLEMENTATION y cerrar las subdecisiones del contrato de instancia antes de tocar código. No repetir el censo estático ya documentado ni declarar cerrada la barrera por la existencia de esta especificación.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — D1 CALLER LEDGER

- Nuevo ledger D1 y especificación de test arquitectónico: [NCS_M0_D1_CALLER_LEDGER_AND_ARCHITECTURE_TEST_SPEC_2026-10-23.md](BUILD/NCS_M0_D1_CALLER_LEDGER_AND_ARCHITECTURE_TEST_SPEC_2026-10-23.md), commit `a399cb77abfe397454ebd479d8068f1afdbc38df`.
- Snapshot recursivo consultado antes del nuevo commit: tree SHA `74e044d2307f69350f7d5a46b01f43ee1c69061b`, no truncado, 2.982 entradas; 121 archivos identificados en los grupos de código/configuración revisados. Esto no demuestra clasificación completa de cada edge.
- Hallazgo de diseño: las queries de solo lectura también materializan snapshots. Si la garantía D2 incluye perfil de snapshot/heap agregado, deben pasar por admisión; si solo se serializan escrituras, esa garantía más estrecha debe declararse explícitamente. Recomendación registrada: admitir todas las operaciones que cargan snapshots canónicos.
- `assistants` y `simulate` mezclan Continuity con otros dominios de persistencia; un lock de raíz no da atomicidad multi-store. Recomendación: excluirlos de la entrada Nexo ordinaria hasta tener contrato explícito.
- Chronicle child es invocable directamente; no debe depender del lock del padre. Evitar que el padre retenga un lock no reentrante mientras espera un hijo que intenta adquirirlo.
- Test arquitectónico aún no implementado; D1 no está cerrado. Runtime/tests/workflows sin cambios; no se ejecutaron tests/CI.
- Estado canónico: M0 `INCOMPLETO`; D1/D2/D3 `OPEN`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — AGREGADO DE RECURSOS Y GATES D0/D1/D2/D3

- Nuevo análisis de brecha de presupuesto agregado: [NCS_M0_AGGREGATE_RESOURCE_BUDGET_GAP_ANALYSIS_2026-10-23.md](BUILD/NCS_M0_AGGREGATE_RESOURCE_BUDGET_GAP_ANALYSIS_2026-10-23.md), commit `065df83a49ae853f8c93ca21919f545ac7322c25`.
- Fuente actual declara límites por documento: Continuity 16 MiB y Chronicle 32 MiB; suma nominal de documentos serializados = 48 MiB, NO límite de heap. Límites por colección/stdin/temporales tampoco son cuota total de disco.
- Heap agregado: `OPEN / NO DEMOSTRADO`; disco total: `OPEN / NO DEMOSTRADO`; exclusión entre operaciones completas: `OPEN / NO IMPLEMENTADA`.
- Se mantiene la decisión de no inventar un multiplicador fijo de heap ni atribuir al lock una cuota de disco. El lock de instancia solo coordina operaciones cooperantes; no confiere autoridad.
- Runtime/tests/workflows sin cambios; no se ejecutaron tests ni CI en esta revisión.
- Estado canónico sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: terminar reconciliación de callers/grafo estático contra un snapshot exacto y marcar no clasificables como `UNKNOWN/BLOCKED`; luego cerrar las subdecisiones D0/D1-DESIGN/D2/D3 antes de implementación.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — D0 SUBDECISIONES PROPUESTAS

- Dirección A aceptada por el propietario; runtime continúa SIN CAMBIOS.
- Contrato actualizado: [NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md](BUILD/NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md), commit `3221b254b1121930373787d30565d7c5482f2443`, blob `d2f027f51ace2913eac7c0e289a9a016d6bee9d6`.
- Añadidas recomendaciones D0: CLI `--root` explícito, sin env var inicialmente, raíz existente requerida (bootstrap separado), realpath para converger symlinks cooperantes, lock no reentrante, lecturas/previews bajo admisión exclusiva, timeout monotónico, fail-closed en stale/release incierto y migración sin merge/dual-write automático. Son propuestas técnicas, no decisiones atribuidas al propietario.
- Revisado lock protocol actual: Chronicle/Continuity usan locks por store con owner PID/token y deadline, pero difieren en gestión local de fallo de liberación; no asumir que pueden reutilizarse sin contrato común/pruebas.
- D1 sigue abierto: GitHub code search no entregó resultados utilizables; el inventario viene de tree recursivo y lectura de módulos. No se ejecutó rg local porque no hay checkout local confirmado en esta sesión. La matriz no se declara exhaustiva.
- Siguiente paso: cerrar la matriz desde un checkout exacto o fuente que permita búsqueda completa y obtener confirmación del propietario sobre las subdecisiones de D0 antes de implementar. No introducir lock, no cambiar firmas, rutas, stores ni workflows.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — INSTANCE ROOT DESIGN ACCEPTED AS DIRECTION

- El propietario aceptó Opción A como dirección de diseño; esto **no** autoriza runtime.
- Contrato, inventario inicial/ampliado de entrypoints, riesgos y plan verificable: [NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md](BUILD/NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md), último commit documental `d80993dc77075f24dd6ffe23946b034ef4a85589`, blob `2c3b031ac3cd361fffc672342a34b5d4568432f3`.
- Se revisaron todos los módulos `.mjs/.js` actuales bajo `src/nexo/` y scripts `scripts/nexo*.mjs`. Las rutas de store directas conocidas están en application queries/append y continuity-service; se identificaron consumidores indirectos owner/runtime/repair/adapters. La prueba de no-bypass aún requiere callsite matrix completa y test automatizado.
- La propuesta original ya refleja la aceptación de dirección; subdecisiones de contrato y clasificación completa de callers siguen abiertas. No se modificó ningún archivo runtime, test ni workflow.
- Garantía objetivo: exclusión entre operaciones cooperantes bajo una raíz compartida; no promete heap exacto, cuota global de disco, resistencia a procesos locales hostiles, fsync ni autoridad.
- Próximo paso: cerrar D0/D1 (precedencia CLI/API/env, raíz inexistente, symlinks/alias, alcance exacto de admisión, protocolo cross-process, errores/timeout, compatibilidad y migración) y guardar la matriz completa. Runtime sigue SIN CAMBIOS.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — INSTANCE ROOT DESIGN ACCEPTED AS DIRECTION

- El propietario aceptó Opción A como dirección de diseño; esto **no** autoriza runtime.
- Contrato, inventario de entrypoints, riesgos y plan verificable: [NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md](BUILD/NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md), commit `01d9e11544df480a29d1a375052e53e4f7a7b7a9`, blob `12bdfc0ff2c97b79a479d263c4073b32ea8915a5`.
- Se actualizó la propuesta original: Opción A queda aceptada como dirección; el diseño sigue abierto en subdecisiones explícitas. No se modificó ningún archivo runtime, test ni workflow.
- Inventario inicial incluye CLI padre/hijo, Chronicle append, cinco consultas/previews de continuidad, API de aplicación, owner-service, factories per-store, reexports, sesiones de repair/runtime y test workers. La completitud aún exige búsqueda de todos los callsites y clasificación antes de implementación.
- Garantías objetivo limitadas a exclusión entre operaciones cooperantes bajo una raíz compartida; no promete heap exacto, cuota global de disco, resistencia a procesos locales hostiles, fsync ni autoridad.
- Próximo paso: cerrar D0/D1 (precedencia de configuración, raíz inexistente, symlinks/alias, alcance exacto del lock, protocolo cross-process, errores/timeout, compatibilidad y migración) y completar inventario. Runtime sigue SIN CAMBIOS.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — AGGREGATE RESOURCE BUDGET

- Revisión de recursos agregada, análisis de código: [commit e2208578bde2efd1d39aacaf70ba314411885113](https://github.com/snowdenxrp/aldea-ia/commit/e2208578bde2efd1d39aacaf70ba314411885113). El análisis previo sobre temporales únicos fue corregido: los almacenes ya usan `.tmp` estable y limpieza acotada bajo lock propio.
- Entry points trazados: `runNexoChronicleAppend` recibe rutas independientes para Chronicle y Continuity; el CLI crea un proceso hijo; las consultas y API de owner/store entran por rutas distintas. Los locks son por almacén, no por operación completa.
- Propuesta de decisión (NO aceptada todavía): [NCS_M0_INSTANCE_ROOT_AND_CONCURRENCY_DECISION_PROPOSAL_2026-10-23.md](BUILD/NCS_M0_INSTANCE_ROOT_AND_CONCURRENCY_DECISION_PROPOSAL_2026-10-23.md), commit [3987e0656edf71369552e751f20a7bb2cec7e9ed](https://github.com/snowdenxrp/aldea-ia/commit/3987e0656edf71369552e751f20a7bb2cec7e9ed). Compara raíz de instancia canónica con admisión global frente a mantener las rutas independientes y declarar la limitación; rechaza un lock solo en CLI como garantía incompleta.
- Próxima decisión: no tocar runtime hasta resolver explícitamente el contrato de raíz de instancia. Heap agregado y disco total siguen OPEN.
- Handoff actualizado: [commit 4d1bf5b5dcf90726b6820f007114516e9d0b6228](https://github.com/snowdenxrp/aldea-ia/commit/4d1bf5b5dcf90726b6820f007114516e9d0b6228).

- Frontier actual: presupuesto agregado de recursos de M0; no volver a comenzar por Open Loops, cuya CI exacta ya está cerrada.
- Análisis corregido: [`NCS_M0_AGGREGATE_RESOURCE_BOUND_ANALYSIS_2026-10-22.md`](BUILD/NCS_M0_AGGREGATE_RESOURCE_BOUND_ANALYSIS_2026-10-22.md), actualización documental commit [`31bff07ea76ddd86713c642b3f5ae25570e3ae57`](https://github.com/snowdenxrp/aldea-ia/commit/31bff07ea76ddd86713c642b3f5ae25570e3ae57).
- Corrección importante: Chronicle y Continuity ya usan temporal estable `.tmp` y escaneo/limpieza acotados bajo el lock propio de cada almacén. La descripción histórica de nombres temporales únicos quedó obsoleta; no reimplementar ese protocolo.
- Fuentes actuales inspeccionadas: `chronicle-store.mjs` blob `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`; `continuity-store.mjs` blob `9ffd28930abdbe29f5b041711cc29b74dc99fbae`; `resource-limits.mjs` blob `98355d5dc8298695233495d4bab2264b3eeba7b3`; `nexo-chronicle-session.mjs` blob `30a53de2f108aa255a1dfd61ce78c19788de160b`; `package.json` blob `e45dc6d215db53ea2758009cd501f565634e3610`.
- Lo que sí se acota: el writer cooperante crea un temporal estable por almacén, limitado por el tamaño máximo de su documento. Los tests ya verifican que temporal estable + temporal legacy desaparecen tras una escritura exitosa.
- Lo que sigue OPEN: presupuesto total de disco (residuos legacy/otros archivos y límite de escaneo) y heap agregado (locks por almacén, no operación global; pueden solaparse procesos/entrypoints). No inventar un multiplicador de heap ni declarar soporte concurrente seguro.
- Siguiente acción única: trazar los entrypoints reales de Chronicle/Continuity y decidir si M0 requiere serialización global impuesta o si limita explícitamente el modo de uso. No implementar un lock global hasta identificar una raíz de instancia común y todos los callsites; documentación por sí sola no impone exclusión mutua.
- Handoff actualizado: [commit `05ca80f3628c4f70128450316644c5a28a5a07b6`](https://github.com/snowdenxrp/aldea-ia/commit/05ca80f3628c4f70128450316644c5a28a5a07b6).
- Estado canónico sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT DE VERIFICACIÓN — 2026-10-23 — OPEN LOOPS ACCEPTANCE + EXACT-SHA CI

- Código y pruebas combinados: `962d1a327683b412c401f323514d401e7e8ec8f1`.
- Corrección estructural: los registros `prepared` y `reconciled_observed` del diario solo se proyectan si sus campos identifican una misión y paso canónicos de la misma instantánea y la acción coincide con la acción canónica del paso. Campos presentes pero huérfanos o discordantes devuelven `NEXO_OPEN_LOOPS_JOURNAL_LINKAGE_UNKNOWN`.
- Regresiones añadidas: enlace sin campos; IDs con formato pero sin misión/paso canónico; acción discordante; estado de diario desconocido en un snapshot sin misiones; misión planned; paso failed; discrepancia de estado completed; continuidad corrupta; límite de recursos.
- CI sobre el SHA exacto:
  - [Persistencia determinista / `npm test` — run 39980113239 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39980113239), job `120504886619` — `tests` — SUCCESS.
  - [STEP 4 — run 39980113168 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39980113168).
  - [STEP 5 — run 39980113209 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39980113209).
- Interpretación: los tres workflows verifican el commit de implementación+pruebas citado. La consulta permanece de solo lectura, sin despacho ni reconciliación; esto no prueba autoridad legítima ni habilita efectos protegidos.
- Revisión de contrato: el enlace debe ser referencial, no solo sintáctico. La consulta conserva la revisión canónica y bloquea si no puede probar la relación misión→paso→acción. Además, un estado de diario no reconocido bloquea incluso si no hay misiones que reconstruir; no puede convertirse en inventario vacío exitoso.
- Documentación de evidencia actualizada en el contrato Open Loops y en el handoff maestro. Próxima unidad: elegir una capacidad interna con aceptación mínima desde MASTER/CORE y BUILD/DECISIONS. Antes de añadir superficie Chronicle de lectura/escritura, reconciliar el alcance A aceptado (persistencia interna bajo contratos existentes, no autoridad) con la propuesta separada de fail-closed precommissioning, que no es decisión aprobada. No cambiar runtime por inferencia.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# HANDOFF NEXT CHAT — 2026-10-23

- Continuidad maestra: [NCS_MASTER_HANDOFF_NEXT_CHAT_2026-10-23_OPEN_LOOPS.md](BUILD/NCS_MASTER_HANDOFF_NEXT_CHAT_2026-10-23_OPEN_LOOPS.md).
- Handoff actualizado tras verificar Open Loops: [commit `bda1cac258464db61583ea7595844dcce976d6eb`](https://github.com/snowdenxrp/aldea-ia/commit/bda1cac258464db61583ea7595844dcce976d6eb), con el SHA de código+pruebas `962d1a327683b412c401f323514d401e7e8ec8f1` y su CI exacta.
- Próxima acción única: consultar MASTER/CORE y BUILD/DECISIONS y escoger una capacidad interna con un caso de aceptación concreto. La CI exacta de Open Loops ya está verificada; no repetirla sin cambios de implementación/tests.
- No repetir auditorías cerradas, no reabrir el trust-boundary review sin defecto nuevo, y mantener M0 `INCOMPLETO`, autorización `NOT_EVALUATED`, raíz `PENDING/UNKNOWN`, efectos protegidos `STOP`.

---

# CHECKPOINT DE DISEÑO — 2026-10-23 — CORE INPUT TRUST BOUNDARY REVIEW

- Revisado desde el estado actual: `MASTER/README.md`, `CORE/README.md`, `contracts.mjs`, `protected-transition.mjs`, `mission-admission-contract.mjs`, `reconciliation.mjs`, `ownership.mjs`, `runtime.js` y pruebas de contratos/admisión/reconciliación.
- Documento nuevo: [NCS_CORE_INPUT_TRUST_BOUNDARY_DECISION_REVIEW_2026-10-23.md](BUILD/NCS_CORE_INPUT_TRUST_BOUNDARY_DECISION_REVIEW_2026-10-23.md).
- Hallazgo estructural: el riesgo de Proxy traps atraviesa más de una API; no corresponde resolverlo con otro guard local. El Core central y las fronteras de misión/reconciliación hacen reflexión sobre objetos vivos.
- Decisión NO tomada: no seleccionar serialización ni confianza in-process todavía. Falta un inventario completo de callers concretos y la procedencia/formato real de sus entradas. La review compara las opciones y define el caller matrix necesario.
- Acción inmediata: trazar callsites de cada frontera pública y clasificar si reciben datos externos o estructuras internas ya admitidas. Luego elegir una frontera verificable por clase de entrada y diseñar migración/error mapping antes de editar runtime.
- No se modificó código de ejecución en este paso. No se declara resuelto el hallazgo Proxy.
- Estado constitucional permanece: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.

---

# CHECKPOINT DE VERIFICACIÓN — 2026-10-23 — NESTED RUNTIME CONTRACT INPUT GUARD CI

- Código: `16c700563d5f4fc423aeeb4952c7b486f4f01bc0`.
- Pruebas: `5ac87888a25c3387749df7a0c262d1cf51163e2f`.
- STATUS y checkpoint: `337f8df311eb31e9fe3031a6d11ecc2b7b8f35c3`.
- CI determinista / `npm test` sobre el commit de STATUS, que contiene código y pruebas: [run 39884629420 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39884629420).
- CI adicional sobre el SHA de pruebas: [admisión/continuidad 39884623524 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39884623524), [STEP 4 39884623591 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39884623591), [STEP 5 39884623623 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39884623623).
- Interpretación: las regresiones añadidas pasan en CI; no significa que se haya cerrado la decisión arquitectónica del límite de objetos JavaScript arbitrarios. El informe `NCS_CORE_BOUNDARY_PROXY_TRAPS_DESIGN_STOP_2026-10-17.md` sigue vigente: no se afirma aislamiento frente a Proxy traps. No añadir otra capa de guards ni migrar a serialización hasta que la frontera de confianza esté decidida desde MASTER/CORE.
- Estado constitucional permanece: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.

---

# CHECKPOINT NUEVO — 2026-10-23 — NESTED RUNTIME CONTRACT INPUT GUARD

- Hallazgo reproducible: el guard anterior validaba el registro superior de opciones, pero después el runtime leía mission.missionId, mission.steps y adapter.execute de objetos anidados ordinarios; getters en la misión, en un paso o en el adaptador podían ejecutarse antes de rechazo.
- Corrección: executeNexoStep() valida las gráficas completas de misión y adaptador con el contrato común assertContractInput() antes de sus lecturas; executeLuminaNexoStep() valida la misión antes de derivar el postcondition desde los pasos. Se rechazan descriptores accessor, propiedades no enumerables, arrays no canónicos/dispersos, ciclos y demás formas fuera del contrato de datos.
- Regresiones: getter en missionId, getter anidado en steps[0].id y getter en adapter.execute; las tres rutas se rechazan sin invocar getter.
- Límite: el validador no neutraliza Proxy traps, ni convierte el adaptador en autoridad, ni acredita durabilidad. El gate M0 Option A permanece cerrado.
- Estado constitucional sin cambio: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.
- Siguiente: ejecutar CI sobre los SHA exactos de código y pruebas; si pasa, actualizar continuidad sin cambiar el estado de autorización.

---

# CHECKPOINT NUEVO — 2026-10-23 — RUNTIME PUBLIC OPTIONS GUARD

- Hallazgo reproducible: `replanPersistedNexoMission(options)`, `executeNexoStep(options)` y `executeLuminaNexoStep(options)` recibían opciones por destructuring. Un getter propio en `memory`, `adapter` u otro campo consumido podía ejecutarse antes de cualquier validación de memoria/mission.
- Corrección: las tres entradas usan `readRuntimeOptions`, que acepta solo un registro plano/prototipo nulo y extrae los campos consumidos mediante descriptores propios enumerables de datos. Opciones con accessor o prototipo no permitido se rechazan con `NEXO_RUNTIME_OPTIONS_INVALID` sin ejecutar el getter.
- Regresiones en `tests/nexo/runtime.test.mjs`: getter de memoria no ejecutado en replan y en ambas entradas de ejecución; getter de adapter no ejecutado; objeto con opciones heredadas rechazado.
- Commits: runtime [`d2f1e6bd4385e8386ca1cea46dde55ea3abfe4e6`](https://github.com/snowdenxrp/aldea-ia/commit/d2f1e6bd4385e8386ca1cea46dde55ea3abfe4e6), ejecución pública [`0894852a95f1f5695b799b4a62f2c7e3501bdab3`](https://github.com/snowdenxrp/aldea-ia/commit/0894852a95f1f5695b799b4a62f2c7e3501bdab3), regresiones [`43f5d00337b9e074e17ad310012c711c5aa56615`](https://github.com/snowdenxrp/aldea-ia/commit/43f5d00337b9e074e17ad310012c711c5aa56615) y [`bdc31b4b7fdcf684afce1fbf8d6e4f62a5a40f1b`](https://github.com/snowdenxrp/aldea-ia/commit/bdc31b4b7fdcf684afce1fbf8d6e4f62a5a40f1b).
- CI sobre SHA exacto `bdc31b4b7fdcf684afce1fbf8d6e4f62a5a40f1b`: 4/4 SUCCESS — [persistencia determinista / `npm test`](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883839952), [admisión y continuidad](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883840103), [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883840014), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883839962).
- Límite: los guards no neutralizan `Proxy traps` ni certifican la confianza de los valores que las opciones referencian. El runtime no adquiere autoridad ni se activa ningún efecto de producto.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: continuar desde la siguiente frontera pública con un defecto reproducible; no repetir guards ya registrados ni reabrir AB104.214/P112 sin evidencia de que su conclusión haya quedado obsoleta.

---

# CHECKPOINT CORRECTIVO — 2026-10-23 — SIMULATION REVISION MUST BE WRITABLE

- Hallazgo adicional reproducible en la misma frontera: una raíz de simulación congelada o con `nexoEffectRevision` no escribible podía pasar la validación inicial y fallar más tarde cuando el adaptador intentara incrementar la revisión, dejando una ruta de ejecución que no podía cumplir su contrato de versión.
- Corrección: si `nexoEffectRevision` existe, se exige propiedad de datos enumerable y escribible; si no existe, la raíz debe ser extensible para poder crearla. Se rechaza en bootstrap en lugar de fallar tras entrar en la ruta de efecto.
- Regresiones: raíz congelada y revisión propia no escribible rechazadas.
- CI sobre SHA exacto `5c98c71c80a013f377d55cff2ca3ecdb682f1f8f`: 3/3 SUCCESS — [persistencia determinista / `npm test`](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883642669), [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883642629), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883642800).
- Límite: no neutraliza `Proxy traps` ni evita que el llamador altere después la simulación. El gate de producto M0 Option A permanece cerrado.

---

# CHECKPOINT NUEVO — 2026-10-23 — SIMULATION ADAPTER BOOTSTRAP INPUT GUARD

- Hallazgo reproducible: `createLuminaEffectAdapter(simulation, options)` desestructuraba las opciones antes de validar descriptores y accedía a `simulation.agents/world` directamente. Getters ordinarios en las opciones o en la raíz de simulación podían ejecutarse durante la construcción del adaptador.
- Corrección: las opciones ahora se extraen mediante descriptores propios de datos de un registro plano/prototipo nulo; `persistPreparedIntent` debe ser función o null. La raíz de simulación exige campos de datos propios para `agents`, `world` y `nexoEffectRevision` si existe, además de la forma esperada de `agents/world`. Los getters ordinarios consumidos por el constructor se rechazan antes de invocarlos.
- Regresiones en `tests/nexo/simulation-adapter.test.mjs`: getter de `executionJournal` en opciones, getter de `simulation.agents`, y hook de persistencia con tipo inválido; todos rechazados sin invocar getters.
- Commits: implementación [`e4f779673942a12f86cf6e833c5aee6caf9c2432`](https://github.com/snowdenxrp/aldea-ia/commit/e4f779673942a12f86cf6e833c5aee6caf9c2432); regresiones [`3ee115e8cd91dd69f1a61a2f21ab7605866fb11c`](https://github.com/snowdenxrp/aldea-ia/commit/3ee115e8cd91dd69f1a61a2f21ab7605866fb11c).
- CI sobre SHA exacto `3ee115e8cd91dd69f1a61a2f21ab7605866fb11c`: 3/3 workflows SUCCESS — [persistencia determinista / `npm test`](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883507954), [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883508015), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883508054).
- Límite: los guards de construcción no neutralizan `Proxy traps` ni protegen frente a mutaciones posteriores de la raíz de simulación. No cambian el gate M0 Option A; la ruta de reparación de producto sigue devolviendo `NEXO_M0_OPTION_A_EFFECT_EXCLUDED`, `persisted:false`, `dispatchAttempted:false`.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: continuar con una frontera pública no cubierta y un defecto reproducible. La revisión de persistencia autoritativa queda en los audits AB104.147–150 / P112 ya citados arriba; no reabrirla sin un cambio de código que invalide sus conclusiones.

---

# CONTINUITY DECISION — 2026-10-23 — DO NOT REPEAT CLOSED EFFECT-DURABILITY AUDIT

- Cross-check of current sources confirms `scripts/nexo-runtime-session.mjs` is an explicit M0 Option A gate: it returns `NEXO_M0_OPTION_A_EFFECT_EXCLUDED`, `persisted:false`, `dispatchAttempted:false`. The assistant entrypoint only invokes that repair session behind explicit `--nexo-repair-once`; the gate itself still prevents dispatch.
- Existing audits already establish the durability boundary and are not to be rerun as fresh research: `NEXO_CONTINUITY/AB104.147–AB104.150`, `NEXO_CONTINUITY/P112_PREPARED_CHECKPOINT_OWNER_AUDIT_V1_2026-10-07.md`, and `docs/nexo/NEXO_AB104_214_EFFECT_PATH_DURABILITY_UNKNOWN_REEXECUTION_AUDIT_V1_2026-09-26.md`. Their established result: no production caller currently invokes `executeLuminaNexoStep()` with an authoritative `persistPreparedIntent` owner; `persistState` is not automatically a durable external-effect journal; the effect path must not be promoted to end-to-end durable execution.
- Consequence: the shared-journal guard just validated is a defensive module-boundary improvement, not permission to connect effect execution to production. Do not wire a persistence callback from a component that does not own canonical state/revision, and do not repeat the closed AB104.214/P112 research unless code changes invalidate its evidence.
- Current implementation evidence remains module-level only: code SHA `af49db18c8818675bb6ef4c8cf325772c57af8aa` passed 3/3 workflows; STATUS update before this note passed [persistence run 39883319766](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883319766).
- Next work must remain within M0 Option A and use the current `STATUS → MASTER/CORE → BUILD` order. Choose a non-effect public boundary with a concrete reproducible gap; keep the product runtime repair path `STOP` until a legitimate canonical execution/persistence owner is designed and evidenced.
- Constitutional state unchanged: M0 `INCOMPLETO`; authorization `NOT_EVALUATED`; legitimate root `PENDING/UNKNOWN`; protected effects `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-23 — SHARED EFFECT JOURNAL DATA-INTEGRITY GUARD

- Hallazgo reproducible: `executionJournal` se compartía entre adaptadores, pero sus elementos se leían con `.filter/.find`, accesos ordinarios y se mutaban sin verificar que el array fuera denso/canónico ni que los registros tuvieran propiedades de datos. Un accessor o un array sparse/malformado podía ejecutar código durante la admisión o interrumpir una ruta de efecto.
- Corrección runtime: `readSafeJournalSnapshot` inspecciona descriptores de array y entradas sin leer valores a través de getters; exige array denso con prototipo canónico, registros planos y propiedades propias enumerables de datos. Se conserva el mismo array compartido, no se crea un ledger aislado. `execute`, `executePrepared` y `verifyPrepared` rechazan el journal malformado con `EFFECT_JOURNAL_INVALID` en la clasificación adecuada antes de despachar.
- Regresiones añadidas en `tests/nexo/effect-adapter.test.mjs`: getter en entrada al construir el adaptador (cero invocaciones), array sparse rechazado y mutación posterior del journal a índice accessor bloqueada antes de llamar al handler.
- Commits: guard del journal [`c66b294154e18a7603bdb45f5072114ed9229e0d`](https://github.com/snowdenxrp/aldea-ia/commit/c66b294154e18a7603bdb45f5072114ed9229e0d); regresiones [`479f9165178e2df9a71f607bb30f84474c753f74`](https://github.com/snowdenxrp/aldea-ia/commit/479f9165178e2df9a71f607bb30f84474c753f74); guards de entrypoints [`7a40fe4d0270e6fa029da5aafb047eefd130f400`](https://github.com/snowdenxrp/aldea-ia/commit/7a40fe4d0270e6fa029da5aafb047eefd130f400) y [`af49db18c8818675bb6ef4c8cf325772c57af8aa`](https://github.com/snowdenxrp/aldea-ia/commit/af49db18c8818675bb6ef4c8cf325772c57af8aa).
- CI final sobre el SHA exacto `af49db18c8818675bb6ef4c8cf325772c57af8aa`: 3/3 workflows SUCCESS — [efectos y settlement crash cuts](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883225689), [admisión y continuidad](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883225712), [persistencia determinista / `npm test`](https://github.com/snowdenxrp/aldea-ia/actions/runs/39883225695). El commit de pruebas `479f916...` falló al ejecutar la nueva regresión antes de que el guard público estuviera incorporado; esa ejecución no se cuenta como éxito.
- Límites: no neutraliza `Proxy traps`; la comprobación de descriptores es defensiva contra objetos ordinarios malformados. El ledger continúa siendo mutable y compartido por diseño; las mutaciones externas concurrentes o maliciosas entre awaits siguen siendo una frontera de integridad que no debe confundirse con almacenamiento autoritativo duradero.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: auditar los límites de mutabilidad/propiedad del ledger compartido y la durabilidad real de `executionJournal`. No promover el array en memoria a evidencia de persistencia autoritativa, ni declarar neutralizados los `Proxy traps`.

---

# CHECKPOINT NUEVO — 2026-10-22 — EFFECT ADAPTER REQUEST INPUT GUARD

- Hallazgo reproducible: `execute(request)`, `executePrepared(request, options)` y `verifyPrepared(request)` leían campos caller-owned directamente o por destructuring. Un getter podía ejecutarse antes de que el adaptador clasificara la solicitud.
- Corrección runtime: los tres entrypoints extraen solo campos consumidos mediante descriptores propios de datos de objetos planos/prototipo nulo. `execute` rechaza entrada inválida como `INVALID_EFFECT_REQUEST`; `executePrepared` requiere una confirmación de PREPARED con datos válidos; `verifyPrepared` devuelve `UNKNOWN` ante entrada inválida. El campo `reconcile` se conserva como dato para mantener la clasificación fail-closed existente; no se invoca el callback del solicitante.
- Regresiones agregadas a `tests/nexo/effect-adapter.test.mjs`: getters en solicitud de ejecución, solicitud preparada, opción `preparedCommit` y solicitud de verificación no se ejecutan.
- Commits: request guard [`5abf21e0f6b2994bdb03389709d57592ea5e1d86`](https://github.com/snowdenxrp/aldea-ia/commit/5abf21e0f6b2994bdb03389709d57592ea5e1d86); corrección de compatibilidad y CI [`b44f704dd8719aa7756b6de0c74de432931ab858`](https://github.com/snowdenxrp/aldea-ia/commit/b44f704dd8719aa7756b6de0c74de432931ab858). El SHA intermedio `533e63cb14cdf8657898491ff476e79a98db54c1` falló porque el lector omitía `reconcile` y cambiaba el código de clasificación; la corrección preserva ese campo sin ejecutarlo.
- CI sobre el SHA exacto `b44f704dd8719aa7756b6de0c74de432931ab858`: 3/3 workflows SUCCESS — [efectos y crash cuts](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882625559), [admisión/continuidad](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882625581), [persistencia determinista / `npm test`](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882625513).
- Límite explícito: los argumentos de entrada ahora se leen sin ejecutar getters ordinarios en los campos consumidos. Los registros de `executionJournal` siguen siendo una frontera separada con lecturas directas; no se afirma que el adaptador completo esté libre de accessors ni de `Proxy traps`.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: revisar los registros de `executionJournal` para determinar cómo rechazar entradas malformadas sin romper su semántica compartida entre adaptadores; no introducir una copia aislada que rompa el ledger compartido.

---

# CHECKPOINT NUEVO — 2026-10-22 — EFFECT ADAPTER BOOTSTRAP REGISTRY GUARD

- Hallazgo reproducible: `createEffectAdapter({ ... } = {})` desestructuraba configuración sin validar sus descriptores y luego construía los registros con `Object.entries`, lo que ejecutaba getters de `handlers` o `verifiers` durante el arranque del adaptador.
- Corrección runtime: las opciones se extraen de un objeto plano/prototipo nulo mediante descriptores propios de datos. Los registros `handlers` y `verifiers` también se recorren mediante descriptores; getters, claves símbolo y valores no función se rechazan sin ejecutar el accessor. Se valida `getStateVersion` como función.
- Regresiones agregadas a `tests/nexo/effect-adapter.test.mjs`: getters en opción `handlers`, registro de handlers y registro de verifiers no se ejecutan; el registro válido conserva `supports` y `supportsReconciliation`.
- Commits: runtime [`14ee7fe52d824f56640c7698523e8b3f75914a80`](https://github.com/snowdenxrp/aldea-ia/commit/14ee7fe52d824f56640c7698523e8b3f75914a80); prueba/formato corregido [`f327db999d5b2a0e0e16a29ebb274300991a7798`](https://github.com/snowdenxrp/aldea-ia/commit/f327db999d5b2a0e0e16a29ebb274300991a7798). El commit de prueba intermedio `af8c1b436a623ee9d950cb3d19df40d6cd50b5b0` falló por un literal `\\n` al inicio del bloque de test; fue corregido y esa ejecución fallida no se cuenta como PASS.
- CI sobre el SHA exacto `f327db999d5b2a0e0e16a29ebb274300991a7798`: 5/5 workflows SUCCESS — [persistencia determinista / `npm test`](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882338213), [admisión y continuidad](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882338207), [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882338017), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882338122), [efectos y crash cuts](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882338052).
- Límite explícito: esta corrección cubre la configuración de arranque y los registros de handlers/verifiers. No afirma que los objetos de `executionJournal` ni los argumentos de `execute/executePrepared` estén libres de accessors; son fronteras separadas que deben revisarse sin extrapolar esta garantía. Los `Proxy traps` tampoco quedan neutralizados.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: revisar la entrada pública `execute/executePrepared` y el uso de `executionJournal` del adaptador, porque permanecen fuera del alcance de esta guardia; no declarar el adaptador completo hasta cubrir o delimitar esas rutas.
- Read-back documental: el commit de STATUS [`0ee41e877e7dac236275c5499493f77fb1039839`](https://github.com/snowdenxrp/aldea-ia/commit/0ee41e877e7dac236275c5499493f77fb1039839) completó persistencia determinista en [run 39882405762 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882405762).

---

# CHECKPOINT NUEVO — 2026-10-22 — OWNER-BACKED RUNTIME PUBLIC INPUT GUARD

- Hallazgo reproducible: `executeNexoStepWithContinuityOwner(args = {})` copiaba opciones con spread antes de validar y comprobaba métodos de `owner/adapter` mediante acceso ordinario. Getters en campos consumidos o en capacidades podían ejecutarse antes de que el runtime rechazara el contexto.
- Corrección runtime: la envoltura extrae los siete campos consumidos mediante descriptores propios de datos desde un objeto plano/prototipo nulo; no copia claves desconocidas. Las capacidades de propietario/adaptador se proyectan como vistas con métodos extraídos de descriptores de datos y llamadas enlazadas al objeto original. Capacidades accessor o ausentes se rechazan antes de invocar el propietario o iniciar dispatch.
- Regresiones agregadas a `tests/nexo/chronicle-runtime.test.mjs`: getter en `missionId`, getter en `owner.loadCurrent` y getter en `adapter.supports`; se exige cero ejecución de getters, cero llamadas al propietario cuando el adaptador es inválido y `dispatchAttempted: false`.
- Commits: runtime [`0d0675783763d573c4c24583ddd7b1ca68396342`](https://github.com/snowdenxrp/aldea-ia/commit/0d0675783763d573c4c24583ddd7b1ca68396342); regresiones [`3d277c1bfb1bc8b2a0d6ef094bde18daec2db088`](https://github.com/snowdenxrp/aldea-ia/commit/3d277c1bfb1bc8b2a0d6ef094bde18daec2db088).
- CI sobre el SHA exacto `3d277c1bfb1bc8b2a0d6ef094bde18daec2db088`: 6/6 workflows SUCCESS — [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882067636), [admisión y continuidad](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882067599), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882067646), [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882067775), [persistencia determinista / `npm test`](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882067714), [Chronicle native vertical](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882067746).
- Interpretación y límites: no se ejecutan getters ordinarios en las opciones/capacidades consumidas. No neutraliza todos los `Proxy traps`, no autentica capacidades inyectadas y no cambia el estado de autoridad ni habilita efectos protegidos.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: continuar con un defecto reproducible en una frontera aún no cubierta; no ampliar estos guards a una afirmación de confianza de los objetos, sus implementaciones o la autoridad constitucional.
- Read-back documental: el commit de STATUS [`42d0634eabedf970fb29591987507a343e751864`](https://github.com/snowdenxrp/aldea-ia/commit/42d0634eabedf970fb29591987507a343e751864) completó persistencia determinista en [run 39882140733 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39882140733).

---

# CHECKPOINT NUEVO — 2026-10-22 — CONTINUITY SERVICE OPTIONS GUARD

- Hallazgo reproducible: la función pública `openNexoContinuityOwner({ ... } = {})` desestructuraba las opciones en la firma, antes de cualquier validación del store. Un getter ordinario en `filePath`, `legacyMemory` u otra opción podía ejecutarse antes de que las guardias de `createNexoContinuityStore` tuvieran oportunidad de rechazarla.
- Corrección runtime: la firma ahora recibe el contenedor sin destructuring. `readContinuityServiceOptions()` acepta solo objetos planos/prototipo nulo, extrae seis campos mediante descriptores propios de datos enumerables y conserva defaults previos. Un accessor de `filePath` devuelve `NEXO_CONTINUITY_STORE_PATH_REQUIRED`; otras opciones accessor o prototipos heredados devuelven `NEXO_STORE_OPTIONS_INVALID`.
- Regresión nueva: `tests/nexo/continuity-service-options-input-guard.test.mjs` verifica getter de ruta no ejecutado, getter de `legacyMemory` no ejecutado, opciones heredadas rechazadas sin crear archivos y ruta válida con memoria heredada preservada. Integrada en `npm test`.
- Commits: runtime [`647aff8d075928868368cbe9577744a0bcc42e3`](https://github.com/snowdenxrp/aldea-ia/commit/647aff8d075928868368cbe9577744a0bcc42e3); test [`ddf6e019dd99492b9622ffa719aaa91cdea27a4c`](https://github.com/snowdenxrp/aldea-ia/commit/ddf6e019dd99492b9622ffa719aaa91cdea27a4c); integración del test en `npm test` y SHA exacto de validación [`cb55c904e7edb272a12c3da34d9cd38ad11e507c`](https://github.com/snowdenxrp/aldea-ia/commit/cb55c904e7edb272a12c3da34d9cd38ad11e507c).
- CI sobre el SHA exacto `cb55c904e7edb272a12c3da34d9cd38ad11e507c`: 4/4 workflows SUCCESS — [persistencia determinista / `npm test`](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881837784), [Chronicle native vertical](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881838271), [admisión y continuidad tras reinicio](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881837944), [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881837946).
- Interpretación y límites: se elimina la lectura prematura de getters ordinarios de las opciones consumidas por este servicio. No neutraliza todos los `Proxy traps`, no autentica la memoria heredada, no establece autoridad legítima ni habilita efectos protegidos.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: seguir con otra frontera pública no cubierta solo cuando exista un defecto reproducible; no repetir los guards ya registrados de contratos, Chronicle, admisión de misión ni este servicio.
- Read-back documental: el commit de STATUS [`a132598a35ebf2b22289abd05a2d6e567cf71ed9`](https://github.com/snowdenxrp/aldea-ia/commit/a132598a35ebf2b22289abd05a2d6e567cf71ed9) completó persistencia determinista en [run 39881927971 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881927971).

---

# CHECKPOINT NUEVO — 2026-10-22 — MISSION ADMISSION OWNER RESULT GUARD

- Hallazgo reproducible: `recordNexoMissionSafely(options)` leía `owner.recordMission` y la respuesta del propietario mediante acceso ordinario. Un getter en la capacidad o en `persistenceStatus/status/code/storeRevision` podía ejecutarse antes de clasificar el resultado; además, una respuesta externa podía devolverse sin proyección.
- Corrección runtime: la capacidad `recordMission` se extrae como descriptor propio de datos desde un objeto plano/prototipo nulo y se invoca conservando `this`. La respuesta se valida y proyecta desde descriptores propios de datos; respuestas inválidas pasan a `unknown / NEXO_CHRONICLE_MISSION_ADMISSION_RESULT_INVALID`, sin redispatch. Se exponen solo estado, código y revisión permitidos; los errores solo aportan un código propio de datos, nunca texto de excepción.
- Regresiones en `tests/nexo/mission-admission-wrapper-input-guard.test.mjs`: getter del método del propietario no ejecutado; getter de `persistenceStatus` en respuesta aparentemente comprometida no ejecutado y clasificación final `UNKNOWN`; la ruta válida preexistente se conserva.
- Commits: runtime [`9b24b337157c90ad3e7ba293fe267b0861398d6d`](https://github.com/snowdenxrp/aldea-ia/commit/9b24b337157c90ad3e7ba293fe267b0861398d6d); regresiones [`3abe03d7c885dc11c1f9a4ec6c952422d5bd723e`](https://github.com/snowdenxrp/aldea-ia/commit/3abe03d7c885dc11c1f9a4ec6c952422d5bd723e).
- CI runtime SHA `9b24b337157c90ad3e7ba293fe267b0861398d6d`: aceptación integrada [SUCCESS, run 39881485790](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881485790) y persistencia determinista [SUCCESS, run 39881485780](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881485780).
- CI test SHA exacto `3abe03d7c885dc11c1f9a4ec6c952422d5bd723e`: 3/3 workflows SUCCESS — [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881501662), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881501663), [persistencia determinista / `npm test`](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881501668).
- Alcance: se evita la ejecución de getters ordinarios en los campos de respuesta consumidos y se cierra la devolución cruda de resultados del propietario. No neutraliza todos los `Proxy traps`, no demuestra confiabilidad del propietario ni autoridad legítima y no habilita dispatch.
- Read-back documental: el commit de STATUS [`76cff468afca977a2aa8b1a8264fbbc2182192f5`](https://github.com/snowdenxrp/aldea-ia/commit/76cff468afca977a2aa8b1a8264fbbc2182192f5) completó persistencia determinista en [run 39881593289 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881593289).
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: continuar con otra frontera pública solo si el defecto es reproducible; no repetir los guards de opciones, sanitización Chronicle ni admisión del propietario ya cubiertos.
- Read-back documental: el checkpoint de STATUS en [`ada0ea43f63db98f8c316c8d9315d378d3220915`](https://github.com/snowdenxrp/aldea-ia/commit/ada0ea43f63db98f8c316c8d9315d378d3220915) completó persistencia determinista en [run 39881693946 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881693946).

---

# CHECKPOINT NUEVO — 2026-10-22 — PUBLIC CHRONICLE RESULT SANITIZER

- Hallazgo reproducible: la función exportada `publicChronicleResult(result, missionId, stepId)` leía `status`, `code`, `dispatchAttempted`, campos triestado y subresultados de timeout mediante acceso ordinario. Un getter en un resultado suministrado por una frontera de aplicación podía ejecutarse durante la sanitización pública.
- Corrección runtime: `src/nexo/application/chronicle-append.mjs` ahora lee solo descriptores propios de datos enumerables de objetos planos/prototipo nulo. Los valores de timeout se vuelven a proyectar campo por campo; `lockRelease` se reduce a `{status, code}` solo si ambos son datos de cadena. Los campos accessor se omiten sin ejecutarlos.
- Regresiones agregadas a `tests/nexo/chronicle-runtime.test.mjs`: getter de `status`, getter de subresultado `prepared`, getters de `phase/writeStarted/lockRelease` y getter anidado de `lockRelease.code`. La prueba también confirma que la clasificación segura y los códigos de timeout ordinarios se conservan.
- Commits: runtime [`1faccdfe2d6c7e68ec7b71db30be68797bd918cf`](https://github.com/snowdenxrp/aldea-ia/commit/1faccdfe2d6c7e68ec7b71db30be68797bd918cf); regresiones e integración [`59b8a1c8a36becf9b39c6e7db2deff7c1cc103c9`](https://github.com/snowdenxrp/aldea-ia/commit/59b8a1c8a36becf9b39c6e7db2deff7c1cc103c9).
- CI verificado sobre el SHA exacto `59b8a1c8a36becf9b39c6e7db2deff7c1cc103c9`: 6/6 workflows `success`: [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881306953), [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881306915), [persistencia determinista / `npm test`](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881307004), [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881307037), [admisión y continuidad](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881306979), [Chronicle native vertical](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881306970). El job de admisión/continuidad ejecutó `tests/nexo/chronicle-runtime.test.mjs`; el workflow de persistencia ejecutó `npm test`.
- Interpretación: la sanitización ya no ejecuta getters ordinarios en los campos que consume. Esto no neutraliza todos los traps de `Proxy`, no establece confiabilidad de los objetos de origen, no demuestra autoridad legítima y no autoriza dispatch ni efectos protegidos.
- Read-back documental: el commit de STATUS [`1a5233ea3fd4ddbd16132a4071a7d65310362cdc`](https://github.com/snowdenxrp/aldea-ia/commit/1a5233ea3fd4ddbd16132a4071a7d65310362cdc) también completó persistencia determinista en [run 39881370927 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39881370927).
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: continuar solo con otra frontera pública reproducible y concreta; no volver a auditar la misma sanitización ni extender el cambio a campos que el contrato no consume.

---

# CHECKPOINT NUEVO — 2026-10-22 — MISSION DRAFT PREVIEW INPUT GUARD

- Hallazgo concreto: `previewNexoMissionDraft(continuityPath, missionDraft)` leía `missionDraft.missionId` antes de validar el draft completo. Un getter podía ejecutarse incluso antes de cargar el store; la operación canónica validaba más tarde, demasiado tarde para esta lectura.
- Corrección runtime: se ejecuta `assertNexoMissionAdmission(missionDraft)` antes de leer `missionId` y antes de abrir el store. La guardia existente valida descriptores propios de datos, límites estructurales y forma JSON-like.
- Regresión nueva: `tests/nexo/mission-draft-preview-input-guard.test.mjs` instala un getter centinela y verifica bloqueo, `authorization: NOT_EVALUATED`, `dispatchAttempted: false`, `persisted: false` y cero ejecución del getter. Integrada en `npm test`.
- Commits: runtime `e34e3f1f8cda735c7926cf5dcf593991c6940492`; test `e60f06d7217f8c7eb5a90a62e43f07a03b6fa263`; integración `ed9a4885900d0f04487fb3d7554d8c56ed556f91`.
- CI verificado el 2026-10-22: SHA del checkpoint `0902d4748e5378c02367f5cddc40281cc7b1ce08`, persistencia determinista [SUCCESS, run 39864429149](https://github.com/snowdenxrp/aldea-ia/actions/runs/39864429149). SHA integrado previo `ed9a4885900d0f04487fb3d7554d8c56ed556f91`: admisión/continuidad [SUCCESS, run 39864412972](https://github.com/snowdenxrp/aldea-ia/actions/runs/39864412972), Chronicle nativo [SUCCESS, run 39864412981](https://github.com/snowdenxrp/aldea-ia/actions/runs/39864412981), aceptación integrada [SUCCESS, run 39864412923](https://github.com/snowdenxrp/aldea-ia/actions/runs/39864412923). Persistencia en `ed9a4885` fue cancelada por commit posterior y no se cuenta como resultado.
- Límite: los Proxy traps siguen fuera de la garantía de esta guardia; validar la forma del draft no demuestra que intención y draft estén alineados, no persiste la misión y no evalúa autoridad.
- Estado constitucional: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — CHRONICLE PUBLIC SESSION OPTIONS GUARD

- Hallazgo concreto: `runNexoChronicleAppend({ ... } = {})` leía sus ocho opciones por destructuring antes de validar. Un getter en cualquier campo podía ejecutarse antes del primer control de entrada y antes de que la función devolviera un resultado seguro.
- Corrección runtime: el punto de entrada ahora extrae opciones mediante descriptores propios de datos enumerables en objetos planos/prototipo nulo; aplica defaults solo después de la lectura segura y devuelve `blocked / NEXO_CHRONICLE_SESSION_INPUT_INVALID` si la envoltura es inválida.
- Regresión nueva: `tests/nexo/chronicle-session-input-guard.test.mjs` proporciona un getter centinela que lanzaría si se ejecutara; exige bloqueo, `authorization: NOT_EVALUATED`, `dispatchAttempted: false` y cero llamadas al getter. Integrada en `npm test`.
- Commits: runtime `214a96c0e866b7039e89f18ad2741f272b46ed68`; test `65e3f74181df88a158460d05197e5061beefb568`; integración `356990bcea66f5156e5094b203bb5f6a3babd211`.
- CI de la corrección anterior (Chronicle effect) en SHA `f53ac99015d6eef9faf99222de3c4a2655e8d6b8`: [bounded mission admission/restart continuity](https://github.com/snowdenxrp/aldea-ia/actions/runs/39864266094) y [Chronicle native vertical](https://github.com/snowdenxrp/aldea-ia/actions/runs/39864266027) terminaron `success`; la persistencia determinista estaba en curso cuando se consultó. Para esta nueva integración, comprobar los workflows del SHA exacto antes de declarar validación.
- Límites: los guards no neutralizan todos los Proxy traps ni establecen confianza del store. No prueban interpretación de intención, autoridad legítima, ni autorización para ejecutar efectos protegidos.
- Estado constitucional: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — CHRONICLE EFFECT INPUT GUARD

- Hallazgo concreto: `createNexoChronicleEffectContracts({ store })` y el handler de Chronicle leían opciones/operación por destructuring. Un getter en `store`, `missionId` o `target.content` podía ejecutarse antes de validación y, en el handler, antes de decidir si se llamaba a `store.append`.
- Corrección runtime: extracción de campos de datos propios enumerables desde objetos planos/prototipo nulo; el handler rechaza opciones inválidas sin ejecutar getters y extrae `target.content` como descriptor de datos. La fábrica también exige métodos `append` y `loadCurrent` como propiedades propias de datos, evitando evaluar accesores del store.
- Regresión nueva: `tests/nexo/chronicle-effect-input-guard.test.mjs` verifica getter del constructor, getter de `missionId`, getter de `target.content` y que no se llame `append` en los casos inválidos. Integrada en `npm test`.
- Commits: runtime `f53ac99015d6eef9faf99222de3c4a2655e8d6b8`; test `de23714fb27d66ab492f04095ec37298e3f6a3e6`; integración `fa5497c78e8347b5959f5e056282908c2574d4ee`.
- CI: pendiente para el SHA integrado; no declarar PASS hasta leer conclusiones de workflows asociados al SHA exacto.
- Límite: no neutraliza todos los Proxy traps; no demuestra que el store inyectado sea confiable; no autoriza el efecto Chronicle ni cambia la frontera constitucional.
- Estado constitucional: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — CONDITIONAL COMMIT ADAPTER OPTIONS GUARD

- Hallazgo concreto: `createPersistStateConditionalCommit({ ... } = {})` leía `persistState`, `statePath` y `clock` mediante destructuring de opciones antes de validar. Un getter ordinario podía ejecutarse al construir el adaptador.
- Corrección runtime: el constructor ahora extrae los tres campos con descriptores propios de datos enumerables, restringe el contenedor a objeto plano o prototipo nulo, y valida explícitamente `persistState`, ruta y `clock`. Las opciones inválidas se rechazan antes de crear el adaptador.
- Regresión añadida al test existente `tests/nexo/conditional-commit-persist-state.test.mjs`: getter centinela en `persistState` debe ser rechazado sin ejecución. El test ya forma parte de `npm test`.
- Commits: runtime `58ea41eef5f57cfc5626e00adfd2405dc552424f`; regresión `a782be8a449ee567263d701b7d42fb4ef6914708`.
- CI sobre SHA de integración de test `a782be8a449ee567263d701b7d42fb4ef6914708`: STEP 3A/3B/3C [success](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863827928), STEP 4 [success](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863827907), STEP 5 [success](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863827885); la persistencia determinista [sigue en ejecución](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863827923). El workflow de persistencia para el checkpoint documental posterior `b72682ea1e3ee4e13f6fac1248f02186139f6ff2` está en cola: [run](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863842817). No declarar validación completa hasta cerrar estos dos runs.
- Límite: el cambio protege la extracción de opciones del constructor; no demuestra que el `persistState` suministrado sea confiable ni cambia la evaluación de autoridad o el estado de los efectos protegidos.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

## Incidente y corrección — guard de observación de reparación — 2026-10-22

- La primera ejecución del workflow `Nexo M0 — repair settlement crash cuts` sobre el commit runtime `ddecd9b10eac1d01f275f3c271ee90b30735373c` falló antes de ejecutar las pruebas: una edición generó secuencias literales `\\n` en dos declaraciones y Node reportó `SyntaxError`. No fue un fallo semántico de la regresión; tampoco cuenta como PASS.
- Corrección de sintaxis publicada en `e662afe24269e6f832a178aedfb9f413dbb2f042`. En ese SHA exacto concluyeron `success` tanto [repair settlement crash cuts](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863728233) como [deterministic persistence tests](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863728328). La regresión nueva estaba integrada en el `package.json` de ese SHA.
- El fallo inicial se conserva en el historial; el runtime corregido queda validado por esos dos workflows, no por todos los workflows del repositorio. La ejecución de persistencia en el SHA documental posterior se encuentra en cola al momento del último chequeo.

---

# CHECKPOINT NUEVO — 2026-10-22 — PERSISTED REPAIR OBSERVATION INPUT GUARD

- Hallazgo concreto: las funciones exportadas `observePersistedRepairInvariant(options)` y `comparePersistedRepairRevision(options)` recibían opciones por destructuring. Un getter ordinario en `snapshot` o `expectedStateRevision` podía ejecutarse antes de validar el contexto.
- Corrección runtime: `src/nexo/adapters/persisted-repair-observation.mjs` ahora extrae `snapshot/action/target` y `expectedStateRevision/currentSnapshot` mediante descriptores propios de datos enumerables, en objetos planos o de prototipo nulo. Opciones inválidas producen `UNKNOWN` sin evaluar getters.
- Regresión nueva: `tests/nexo/persisted-repair-observation-input-guard.test.mjs` comprueba ambos getters centinela, el comportamiento normal de observación de agente y la comparación de revisiones. Integrada al final de `npm test` en `package.json`.
- Commits: runtime `ddecd9b10eac1d01f275f3c271ee90b30735373c`; test `74b4a3708088d4033fa9289ffc04d5f35a5ea7fd`; integración `2541df081dc34410b3c0c7565c1ae559ad9de4c4`.
- CI: los workflows para el SHA integrado están pendientes de consulta/resultado; no declarar PASS hasta comprobar conclusiones del SHA exacto.
- Límite: esto protege la extracción de opciones ordinarias, no valida exhaustivamente snapshots con getters anidados, no neutraliza todos los Proxy traps, no establece autoridad ni habilita reintentos o efectos protegidos.
- Estado constitucional no cambia: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: comprobar CI de esta integración y continuar solo con defectos reproducibles en las fronteras públicas restantes.

---

# CHECKPOINT NUEVO — 2026-10-22 — CHRONICLE OBSERVATION INPUT GUARD
- Hallazgo: `observeChronicleOperation()` recibía opciones por destructuring, que podía ejecutar getters de `store`, identidad de operación o `target` antes de la validación. También leía `store.loadCurrent` y `target.content` por acceso de propiedad.
- Corrección: `src/nexo/adapters/chronicle-observation.mjs` ahora inspecciona descriptores propios de las opciones y del campo `content`, obtiene `loadCurrent` como método propio de datos y valida la forma básica del resultado leído antes de clasificar la observación. Los casos inválidos retornan `UNKNOWN` y no llaman al store.
- Regresión: `tests/nexo/chronicle-observation-input-guard.test.mjs` comprueba que getters de opciones y de `target.content` no se ejecutan, y que una observación válida de ausencia conserva la semántica `not_applied` / causalidad no establecida. Integrada en `npm test`.
- Commits: runtime `5d9c67e49e08286b5400a9cfe3de82ab812682d2`; test `15946a494167df90ce5785917e25dc8478dd4e3e`; integración `e137229aad19ca01a245d2a5067dabeef41d24d4`.
- CI para el cambio actual: workflows sobre el commit de runtime y sobre la integración de test están en curso/pendientes; no declarar PASS hasta leer conclusiones finales. [Persistencia determinista en el SHA de integración](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863421297).
- CI previo del guard de opciones de admisión: los cuatro workflows para `285464c8c04d027a19268f442f3942bde9d99450` concluyeron `success`; queda documentado en el checkpoint anterior.
- Límite: la validación de descriptores ordinarios no neutraliza todos los traps de `Proxy`, ni prueba que el store sea autoridad confiable. La observación sigue sin demostrar atribución causal ni autorizar reintentos o efectos.
- Estado constitucional no cambia: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: comprobar CI para `e137229aad19ca01a245d2a5067dabeef41d24d4`; después continuar la auditoría de adaptadores por defectos reproducibles, sin ampliar la superficie de cambios por prevención especulativa.

---

## CI FINAL — ADMISIÓN DE OPCIONES — 2026-10-22

Los cuatro workflows asociados al SHA exacto `285464c8c04d027a19268f442f3942bde9d99450` terminaron en `success`:
- [Bounded mission admission and restart continuity](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863052143)
- [Chronicle native vertical](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863052297)
- [Deterministic persistence tests](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863052261)
- [Integrated acceptance regression](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863052375)

Este resultado verifica esos workflows para ese SHA. El checkpoint documental se agregó después, en `6c9603c35ab88372c14fc3c80bc1734e0f2daa06`; no debe confundirse con el SHA de runtime/test validado.

---

# CHECKPOINT NUEVO — 2026-10-22 — OPCIONES DEL CONTRATO DE ADMISIÓN SIN LECTURA PREMATURA

- Hallazgo concreto: la función exportada `assertNexoMissionAdmission(input, { requestIntent = false } = {})` leía `requestIntent` mediante destructuring antes de validar el registro de opciones. Un getter ordinario en ese campo podía ejecutarse al entrar al contrato.
- Corrección runtime: `src/nexo/core/mission-admission-contract.mjs` ahora recibe `options` sin destructuring y extrae `requestIntent` mediante descriptor propio; rechaza accessors, campos no enumerables, valores no booleanos y prototipos no permitidos con `NEXO_MISSION_CONTEXT_INVALID`. Las opciones omitidas y los registros válidos mantienen el comportamiento previsto.
- Regresión nueva: `tests/nexo/mission-admission-options-input-guard.test.mjs`; integrada en `npm test`.
- Commits: runtime `ca209fd3857acdc14c7fbb427240165048760a43`; test `ec0109e6e2abef21b92adac31642729de15e7edf`; integración del test en `package.json` y SHA combinado de CI `285464c8c04d027a19268f442f3942bde9d99450`.
- CI sobre SHA exacto `285464c8c04d027a19268f442f3942bde9d99450`: 4 workflows disparados y observados inicialmente en curso/pendientes — [admisión y continuidad tras reinicio](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863052143), [Chronicle](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863052297), [persistencia determinista](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863052261), [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39863052375). Aún no se declara PASS: falta comprobar las conclusiones finales.
- Alcance: cierra el acceso prematuro a getter ordinario en las opciones de este contrato. No neutraliza Proxy traps hostiles, no autentica evidencia, no resuelve autoridad legítima y no habilita efectos protegidos.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.
- Siguiente: verificar conclusiones de esos cuatro workflows sobre el SHA exacto. Después continuar auditoría de frontera pública solo con defectos reproducibles; no repetir la auditoría ya cerrada de opciones de owner/store/registro.

---

# CHECKPOINT NUEVO — 2026-10-22 — CONSTRUCTORES DE STORES SIN LECTURA PREMATURA DE OPCIONES

- Hallazgo: `createNexoContinuityStore()` y `createNexoChronicleStore()` usaban destructuring de opciones en la firma. Getters en `filePath`, `fsModule`, `lockDeadline` o `lockWaitMs` podían ejecutarse antes de validar la configuración.
- Corrección: ambos constructores inspeccionan prototipo y descriptores propios de los cuatro campos consumidos; rechazan accessors y campos no enumerables, y aplican defaults tras extracción segura. La validación de ruta y presupuesto de lock sigue vigente.
- Regresiones: getter en `filePath` para cada store; se exige que el getter no se ejecute y que se produzca el código de configuración inválida esperado.
- Commits runtime/test: [continuity runtime](https://github.com/snowdenxrp/aldea-ia/commit/27be3d92cee91d7b9135a80ebe1fba6e4b61b765), [Chronicle runtime](https://github.com/snowdenxrp/aldea-ia/commit/b9c247a84178d7b288761c526c0d12d70d266902), [continuity regression](https://github.com/snowdenxrp/aldea-ia/commit/823f1f91c1117cc9a2e15cc6a69a9570c3e0f089), [Chronicle regression / SHA combinado](https://github.com/snowdenxrp/aldea-ia/commit/b5a67903510b4319624d33ebfa723c938a3c59d3).
- CI exacto SHA `b5a67903510b4319624d33ebfa723c938a3c59d3`: 6/6 workflows disparados SUCCESS — [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39862188829), [admisión/restart](https://github.com/snowdenxrp/aldea-ia/actions/runs/39862188828), [Chronicle](https://github.com/snowdenxrp/aldea-ia/actions/runs/39862188968), [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39862189087), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39862188812), [persistencia](https://github.com/snowdenxrp/aldea-ia/actions/runs/39862189002). No se afirma que todos los workflows del repo corrieran.
- Informe: [NCS_M0_STORE_CONSTRUCTOR_OPTIONS_INPUT_GUARD_2026-10-22.md](https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_STORE_CONSTRUCTOR_OPTIONS_INPUT_GUARD_2026-10-22.md).
- Alcance: endurece extracción de configuración. No crea sandbox de filesystem, no neutraliza todos los Proxy traps ni procesos locales hostiles, no cambia la autoridad ni habilita efectos.
- Estado canónico sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — OPCIONES DE LLAMADA DEL OWNER VALIDAS ANTES DE DESTRUCTURING

- Hallazgo reproducible: los métodos públicos `recordMission`, `recordOutcome`, `recordPrepared`, `recordExecutionLineage` y `reconcilePrepared` recibían opciones con destructuring de parámetros. Un getter en las opciones se evaluaba antes de entrar al cuerpo y antes de cualquier guard.
- Corrección: helper compartido `readOwnerInputFields()` inspecciona descriptores propios de los campos consumidos y solo extrae propiedades de datos enumerables de objetos planos o de prototipo nulo. Accessors, campos no enumerables, prototipos no permitidos y fallos de reflexión se rechazan antes de entrar en la lógica de store.
- Regresión: cinco métodos públicos se prueban con getter centinela en `expectedRevision`; ningún getter se ejecuta y cada método devuelve `failed`.
- Commits runtime/test: [1c553ac541d3c98f8c36c17047e9a5e750c0ef31](https://github.com/snowdenxrp/aldea-ia/commit/1c553ac541d3c98f8c36c17047e9a5e750c0ef31), [57a7dc4093b371ef69ff7f0dfb2c8e9929ffc09e](https://github.com/snowdenxrp/aldea-ia/commit/57a7dc4093b371ef69ff7f0dfb2c8e9929ffc09e).
- CI exacto SHA `57a7dc4093b371ef69ff7f0dfb2c8e9929ffc09e`: 5/5 workflows disparados SUCCESS — [admisión/restart](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861949525), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861949462), [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861949470), [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861949564), [persistencia](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861949623). No se afirma que todos los workflows del repo corrieran.
- Informe: [NCS_M0_OWNER_CALL_OPTIONS_INPUT_GUARD_2026-10-22.md](https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_OWNER_CALL_OPTIONS_INPUT_GUARD_2026-10-22.md).
- Alcance: validación de opciones de llamada in-process; no neutraliza todos los Proxy traps, no autentica evidencia/verificadores, no establece autoridad legítima ni habilita efectos.
- Estado canónico sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — OPCIONES DEL CONSTRUCTOR SIN ACCESO A GETTERS

- Revisión del hallazgo de registro: además del getter dentro de `effectVerifiers`, el destructuring de parámetros de `createNexoContinuityOwner()` podía evaluar un getter en el objeto de opciones exterior antes de ejecutar las validaciones.
- Corrección: el constructor recibe ahora `options`, inspecciona prototipo y descriptores propios y solo lee los valores de propiedades de datos válidas. La validación del registro anidado sigue siendo independiente.
- Regresiones: getter en `effectVerifiers` del registro y getter en `effectVerifiers` del objeto de opciones; ambos deben rechazarse sin invocación.
- Commits runtime/test: [eb0249e332d450e7b533ebd7309f721f19f43230](https://github.com/snowdenxrp/aldea-ia/commit/eb0249e332d450e7b533ebd7309f721f19f43230), [c192a9b21cef925ac303644a8f3e6a6d8489dcd7](https://github.com/snowdenxrp/aldea-ia/commit/c192a9b21cef925ac303644a8f3e6a6d8489dcd7).
- CI exacto SHA `c192a9b21cef925ac303644a8f3e6a6d8489dcd7`: 5/5 workflows disparados SUCCESS — [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861291162), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861291263), [admisión/restart](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861291086), [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861291219) y [persistencia](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861291274). Esto cubre los flujos disparados en este SHA, no todos los workflows del repo.
- Informe: [NCS_M0_OWNER_OPTIONS_INPUT_GUARD_2026-10-22.md](https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_OWNER_OPTIONS_INPUT_GUARD_2026-10-22.md).
- Alcance: rechaza getters ordinarios en opciones y registro. No neutraliza todos los Proxy traps, no autentica fuente/verificador/evidencia y no establece raíz legítima ni habilita efectos.
- Estado canónico sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# Current checkpoint — 2026-10-22 — verifier registry input guard

- Registry runtime/test: `d65245bdbcc20cdee7ebf315d6a65f162bcb894d` / `796219c48fda52dd51e9eec4fa696cb48ec88096`. Outer constructor-options guard/test: `eb0249e332d450e7b533ebd7309f721f19f43230` / `c192a9b21cef925ac303644a8f3e6a6d8489dcd7`. Store-adapter method guard/test: `ccc10ead2f881396bf5af70c24c54a523e10201e` / `7f5bd699b50768d5e890a66a2c2cc9785c46ee1f`.
- Finding: owner construction and injected store validation had read-before-validation paths through accessors. The owner now inspects verifier-registry, outer options, and store-method descriptors before reading values; the store's validated methods are captured so later calls do not re-read mutable properties. Accessor regressions prove getters remain unexecuted.
- Regression proves the getter is not invoked and the registry is rejected with `NEXO_EFFECT_VERIFIER_REGISTRY_INVALID`.
- CI: 7/7 listed workflows succeeded on registry runtime SHA `d65245b...`; 5/5 workflows succeeded on registry test SHA `796219c...`; 5/5 workflows succeeded on latest combined constructor regression SHA `c192a9b...`. Exact current evidence is in `NEXO_NCS/BUILD/NCS_M0_VERIFIER_REGISTRY_INPUT_GUARD_2026-10-22.md`.
- Scope: constructor/configuration boundary only; not authorization, legitimate-owner proof, hostile-Proxy isolation, or effect enablement.
- Canonical gate unchanged: M0 incomplete; authorization `NOT_EVALUATED`; root proof `PENDING/UNKNOWN`; protected effects `STOP`.
- Next: inspect only concrete public-boundary read-before-validation/resource issues, with regression and exact-SHA CI evidence. No arbitrary quotas or invented mechanisms.

---

# CHECKPOINT NUEVO — 2026-10-22 — GUARD DE ENTRADA DEL REGISTRO DE VERIFICADORES

- Hallazgo: `createNexoContinuityOwner()` construía el registro con `Object.entries(effectVerifiers)`, que lee valores de propiedades y puede ejecutar un getter configurado por quien llama al constructor.
- Corrección: el constructor ahora inspecciona claves propias y descriptores, rechaza accessors, símbolos, prototipos no permitidos, entradas no enumerables, nombres vacíos y valores que no sean funciones. El registro interno sigue copiado a un objeto de prototipo nulo y congelado.
- Regresión: `tests/nexo/continuity-contract.test.mjs` usa un getter centinela; la construcción debe rechazar el registro sin ejecutar el getter.
- Commits runtime/test: [d65245bdbcc20cdee7ebf315d6a65f162bcb894d](https://github.com/snowdenxrp/aldea-ia/commit/d65245bdbcc20cdee7ebf315d6a65f162bcb894d), [796219c48fda52dd51e9eec4fa696cb48ec88096](https://github.com/snowdenxrp/aldea-ia/commit/796219c48fda52dd51e9eec4fa696cb48ec88096).
- CI en SHA exacto `796219c48fda52dd51e9eec4fa696cb48ec88096`: 5/5 workflows disparados SUCCESS — [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861074402), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861074339), [admisión/restart](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861074353), [persistencia](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861074344), [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39861074399). No se afirma que todos los workflows del repo hayan corrido.
- Informe: [NCS_M0_VERIFIER_REGISTRY_INPUT_GUARD_2026-10-22.md](https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_VERIFIER_REGISTRY_INPUT_GUARD_2026-10-22.md).
- Alcance: evita la evaluación accidental de getters ordinarios en el registro. No neutraliza todos los Proxy traps, no autentica verificadores ni evidencia, no establece autoridad legítima y no habilita efectos protegidos.
- Estado canónico sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — VALIDACIÓN DE OBSERVACIONES DEL VERIFICADOR

- Continuación tras recuperar la conexión: la revisión detectó que `reconcilePrepared()` inspeccionaba directamente el objeto devuelto por el verificador de reconciliación. Un getter en `observation.status` podía ejecutarse antes del rechazo estructural.
- Corrección: reutiliza `validateCallerRecord()` antes de leer cualquier campo de la observación. Entrada inválida devuelve `NEXO_EFFECT_RECONCILIATION_EVIDENCE_INVALID`, mantiene el PREPARED sin liquidar y no avanza la revisión canónica.
- Regresión: observación de verifier con getter en `status`; exige cero ejecución del getter, resultado bloqueado, `journalSettled:false` y revisión intacta.
- Commits: runtime `6937d230b7fff32e04416a47c6a612180ef7c1c7`; primer test `988a3facfab2b6291f9f8d636d32fac7b9c372e0` falló porque el fixture utilizaba la operación equivocada y nunca alcanzaba el verificador; se inspeccionó el log, se corrigió el enlace de operación en `e48e2f9b5f63b63176c7e198bea0a4753e85893d`.
- CI en SHA exacto `e48e2f9b5f63b63176c7e198bea0a4753e85893d`: 5/5 workflows disparados SUCCESS — [persistencia](https://github.com/snowdenxrp/aldea-ia/actions/runs/39860091120), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39860091141), [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39860091130), [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39860091149), [admisión/continuidad](https://github.com/snowdenxrp/aldea-ia/actions/runs/39860091015). No se afirma que todos los workflows del repo corrieran en este SHA.
- Informe: [NCS_M0_VERIFIER_OBSERVATION_INPUT_GUARD_2026-10-22.md](https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_VERIFIER_OBSERVATION_INPUT_GUARD_2026-10-22.md).
- Alcance: guard de datos para salida del verifier in-process. No autentica fuente/evidencia, no neutraliza todo código hostil/Proxy en el mismo proceso, no habilita dispatch ni prueba raíz legítima.
- Estado canónico sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — GUARDAS DE ENTRADA OWNER Y OPERACIONES DE CONTINUIDAD

- El primer cambio del owner detectó una regresión de contrato en CI: los rechazos de misión perdían storeRevision. Se corrigió leyendo la revisión actual solo en la ruta de rechazo y sin tocar el estado canónico.
- La auditoría posterior extendió la misma frontera a las funciones exportadas recordNexoExecutionInSnapshot() y recordNexoOutcomeInSnapshot(): el destructuring de parámetros y structuredClone() podían ejecutar getters caller-supplied antes de rechazar los records. Ahora se hace preflight iterativo del record completo y comprobación de persistibilidad antes de leer campos o clonar.
- Regresiones: getter en missionId de recordMission; getter en result de recordNexoExecutionInSnapshot; getter en evidence de recordNexoOutcomeInSnapshot. Se exige que no se ejecuten y que no cambie la continuidad canónica.
- Commits: owner guard [5c2bcbe781b2dcd6dd8574a6fb4ea6df10c02037](https://github.com/snowdenxrp/aldea-ia/commit/5c2bcbe781b2dcd6dd8574a6fb4ea6df10c02037); preservación de revisión [e11327c73a83ffa1ae5af4dafcc9cf46da648440](https://github.com/snowdenxrp/aldea-ia/commit/e11327c73a83ffa1ae5af4dafcc9cf46da648440); tests de operaciones [89ba6387068b2c303680b2774b752dca213b77e7](https://github.com/snowdenxrp/aldea-ia/commit/89ba6387068b2c303680b2774b752dca213b77e7); fix de operaciones [b13e68d06f84f1c6e7412a4ca28fa28f75b45cb6](https://github.com/snowdenxrp/aldea-ia/commit/b13e68d06f84f1c6e7412a4ca28fa28f75b45cb6).
- CI exacto del HEAD de código b13e68d06f84f1c6e7412a4ca28fa28f75b45cb6: 7 workflows SUCCESS — [persistencia](https://github.com/snowdenxrp/aldea-ia/actions/runs/39858781227), [admisión/restart](https://github.com/snowdenxrp/aldea-ia/actions/runs/39858781258), [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39858781259), [STEP 4](https://github.com/snowdenxrp/aldea-ia/actions/runs/39858781165), [STEP 5](https://github.com/snowdenxrp/aldea-ia/actions/runs/39858781247), [proyección de estado de misión](https://github.com/snowdenxrp/aldea-ia/actions/runs/39858781235), [crash cuts de settlement](https://github.com/snowdenxrp/aldea-ia/actions/runs/39858781246). El commit posterior solo documental no se cuenta como un nuevo SHA de código validado.
- Informe: [NCS_M0_OWNER_INPUT_VALIDATION_BEFORE_FIELD_ACCESS_2026-10-22.md](https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_OWNER_INPUT_VALIDATION_BEFORE_FIELD_ACCESS_2026-10-22.md).
- Alcance: hardening de contratos de entrada in-process. No convierte Proxy traps en inocuos, no crea cuota global de heap, no autentica evidencia ni autoriza efectos protegidos.
- Estado canónico sin cambio: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.

---

# CHECKPOINT NUEVO — 2026-10-22 — VALIDACIÓN DE INPUT DEL OWNER ANTES DE LEER CAMPOS

- Hallazgo reproducible de contrato: `createNexoContinuityOwner().recordMission()` inspeccionaba `mission.missionId/steps` antes de ejecutar la admisión compartida. Un getter caller-supplied podía ejecutarse antes de que el guard de misión lo rechazara. Patrones equivalentes de orden existían en las entradas de `recordOutcome`, `recordPrepared`, `recordExecutionLineage` y `reconcilePrepared`.
- Regresión añadida en `tests/nexo/continuity-contract.test.mjs`: misión con getter en `missionId`; se exige que el getter no se ejecute y que la revisión canónica no cambie.
- Corrección en `src/nexo/core/continuity-owner.mjs`: `recordMission` llama primero a `assertNexoMissionAdmission`; las demás entradas de records usan preflight iterativo de continuidad seguido de `assertContractInput` antes de leer campos.
- Commits: regresión [`d05519c5ddea931d83dc691064efb012c85ff848`](https://github.com/snowdenxrp/aldea-ia/commit/d05519c5ddea931d83dc691064efb012c85ff848); fix [`5c2bcbe781b2dcd6dd8574a6fb4ea6df10c02037`](https://github.com/snowdenxrp/aldea-ia/commit/5c2bcbe781b2dcd6dd8574a6fb4ea6df10c02037); informe [`137f60e93e47d72de53dcd2c898074bb69b0f7f7`](https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_OWNER_INPUT_VALIDATION_BEFORE_FIELD_ACCESS_2026-10-22.md).
- CI: ocho workflows estaban en cola al registrar el fix. No se declara PASS hasta verificar resultados para el SHA exacto de la rama tras el commit documental.
- Alcance: endurecimiento de entrada in-process; no protege contra código hostil ya ejecutándose en el proceso ni contra todos los traps de Proxy. No es autoridad, autenticación de evidencia ni habilitación de efectos.
- Estado canónico sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — LÍMITE DE LECTURA PARA LOCK OWNER

- Hallazgo de inventario: los stores de continuidad y Chronicle limitaban los documentos canónicos a 16 MiB/32 MiB, pero sus archivos auxiliares `*.lock/owner.json` se leían mediante `readFile()` sin límite explícito. Esos metadatos participan en decisiones de propiedad del lock; una entrada local corrupta o excesiva podía consumir memoria fuera del presupuesto de documento.
- Cambio: `NEXO_RESOURCE_LIMITS.lockOwnerBytes = 4096`. Ambos stores leen owner records con `readUtf8FileBounded`; si superan el límite o no pueden validarse, la adquisición queda `LOCK_STATE_UNKNOWN` y no se elimina el lock ni se inicia la escritura. Esto no reclama resistencia frente a procesos hostiles que controlen el directorio; la configuración de ruta local confiable sigue siendo un requisito documentado.
- Regresiones: `tests/nexo/continuity-store.test.mjs` y `tests/nexo/chronicle-store.test.mjs` ahora comprueban que un owner record de 4097 bytes bloquea de forma fail-closed, preserva el lock y no crea el documento canónico. Las simulaciones de pérdida de propiedad del lock se adaptaron para interceptar `open/read`, conservando la cobertura después de pasar a lecturas acotadas.
- Código y pruebas en HEAD [`1d822786d972616ffbb03e25abd43084076f10e4`](https://github.com/snowdenxrp/aldea-ia/commit/1d822786d972616ffbb03e25abd43084076f10e4).
- CI SUCCESS en ese SHA:
  - STEP 4 semantic validation: https://github.com/snowdenxrp/aldea-ia/actions/runs/39853027492
  - STEP 5 outcome classification: https://github.com/snowdenxrp/aldea-ia/actions/runs/39853027483
  - bounded mission admission/restart continuity: https://github.com/snowdenxrp/aldea-ia/actions/runs/39853027449
  - Chronicle native vertical: https://github.com/snowdenxrp/aldea-ia/actions/runs/39853027473
  - integrated acceptance regression: https://github.com/snowdenxrp/aldea-ia/actions/runs/39853027551
  - deterministic persistence suite: https://github.com/snowdenxrp/aldea-ia/actions/runs/39853027546
- Scope: límite auxiliar de lectura y tests. No se añadieron locks nuevos, colas, retries de negocio ni cuotas de memoria global; no se cambió el runtime de efectos.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — PREFLIGHT COMPARTIDO Y OPTION A ALINEADA CON SUS PRUEBAS

- Se extrajo el preflight iterativo común a `src/nexo/core/continuity-data-guard.mjs`. Lo usa `continuity-snapshot.mjs` antes de validación recursiva de snapshots y `continuity-contract.mjs` antes de validar memoria legacy. Así la ruta de proyección legacy ya no depende de entrar por un snapshot para tener límite de profundidad.
- Límite global del grafo de continuidad: profundidad 35. Se eligió 35 para conservar el presupuesto existente de profundidad 32 por misión después de los contenedores de snapshot/memoria (snapshot + colección + misión; legacy root + nexo + colección + misión). Esto limita profundidad antes de recursión; no es una cuota de heap ni una medición de producción.
- Regresiones en `tests/nexo/continuity-contract.test.mjs`: snapshot profundo en `attempts`, memoria legacy profunda y `projectNexoContinuitySnapshot()` deben fallar con códigos de límite explícitos antes de la validación/clonación recursiva.
- Option A reconciliada en la prueba CLI, sin tocar runtime: commit [`3850889d7f127c7415d429bc3512d78171573291`](https://github.com/snowdenxrp/aldea-ia/commit/3850889d7f127c7415d429bc3512d78171573291). `tests/nexo/assistants-runtime-cli.test.mjs` ahora exige que la ruta opt-in permanezca bloqueada con `NEXO_M0_OPTION_A_EFFECT_EXCLUDED`, `persisted:false`, `dispatchAttempted:false`, sin crear obligaciones en `effectJournal` ni reescribir el entorno. La misión puede quedar registrada; el efecto protegido sigue excluido.
- CI para el SHA `3e98103aa6ea65a4de4d74b68300ee89a1321e36`:
  - deterministic persistence tests — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39852246643
  - integrated acceptance regression — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39852246786
  - STEP 4 semantic validation — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39852246618
  - STEP 5 outcome classification — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39852246778
  - bounded mission admission and restart continuity — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39852030397 (SHA anterior `d63cf5b`; no atribuir ese run al SHA `3e98103`)
  - repair settlement crash cuts — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39852246635
- El workflow de crash cuts pasa ahora porque la prueba representa Option A con exactitud; esto NO autoriza ejecución de efectos y NO convierte M0 en completo.
- No se habilitó dispatch ni se modificó `scripts/nexo-runtime-session.mjs`. No se cambió el estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — PREFLIGHT ITERATIVO DE PROFUNDIDAD EN SNAPSHOTS

- Hallazgo: `assertNexoContinuitySnapshot()` invocaba el guard recursivo genérico (`assertContractInput`) antes de que la admisión iterativa por misión pudiera limitar profundidad. En snapshots persistidos, un objeto profundamente anidado en colecciones como `attempts` podía agotar la pila durante validación antes de que se aplicaran los límites del documento.
- Corrección: commit [`2b617e2843a7de0c4b9d900ea4f13dbee0e4f191`](https://github.com/snowdenxrp/aldea-ia/commit/2b617e2843a7de0c4b9d900ea4f13dbee0e4f191), `src/nexo/core/continuity-snapshot.mjs`, añade un preflight iterativo antes del guard recursivo. Profundidad máxima del snapshot: 32; los ciclos, propiedades no-dato, claves símbolo, arrays dispersos/extendidos y prototipos no permitidos se rechazan antes de la validación recursiva.
- Regresión: commit [`4c8763a52cea5c481e1291d6d1aaafd1a5aac79c`](https://github.com/snowdenxrp/aldea-ia/commit/4c8763a52cea5c481e1291d6d1aaafd1a5aac79c), prueba un objeto de profundidad 40 en `attempts` y exige `NEXO_CONTINUITY_SNAPSHOT_RESOURCE_LIMIT_EXCEEDED`.
- CI para el SHA de código/pruebas `4c8763a52cea5c481e1291d6d1aaafd1a5aac79c`:
  - deterministic persistence tests — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39851743391
  - integrated acceptance regression — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39851743415
- En el SHA inmediatamente anterior `2b617e2`, STEP 4, STEP 5 y bounded mission admission/restart continuity también pasaron: https://github.com/snowdenxrp/aldea-ia/actions/runs/39851724112 ; https://github.com/snowdenxrp/aldea-ia/actions/runs/39851724169 ; https://github.com/snowdenxrp/aldea-ia/actions/runs/39851724204.
- Separado y aún abierto: el workflow `Nexo M0 — repair settlement crash cuts` falló en `tests/nexo/assistants-runtime-cli.test.mjs:74`, donde se esperaba `continuity.snapshot.effectJournal[0]` aunque el runtime excluyó el efecto (Option A). Las pruebas previas del mismo workflow pasaron; no se cambia runtime ni se altera la exclusión para forzar verde. Run: https://github.com/snowdenxrp/aldea-ia/actions/runs/39851724226.
- Alcance: se endureció validación estructural de snapshot; no se cambió despacho, persistencia de efectos ni autoridad. El techo de profundidad 32 se aplica a todo el snapshot, no sólo al subárbol de misión, y queda registrado como límite estructural v1.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — CI DE PERSISTENCIA: CONCURRENCIA Y EVIDENCIA

- Cambio de workflow: [`3ff6e3f52f5e0fce0d3f9373d6ce1655fec551b0`](https://github.com/snowdenxrp/aldea-ia/commit/3ff6e3f52f5e0fce0d3f9373d6ce1655fec551b0), `.github/workflows/nexo-deterministic-tests.yml`.
- Causa observada: el workflow usaba un grupo de concurrencia fijo (`nexo-deterministic-tests`) y `cancel-in-progress: true`; sucesivos commits cancelaban pruebas de persistencia de SHAs anteriores. Para el SHA `c105f9098faf5bf45531b5c91731499c319070ac`, la ejecución quedó CANCELLED, no FAILED ni SUCCESS.
- Cambio aplicado: grupo por referencia (`nexo-deterministic-tests-${{ github.ref }}`) y `cancel-in-progress: false`, para aislar ramas y encolar ejecuciones en lugar de cancelar el test completo de persistencia con cada push.
- Estado del CI de persistencia antes del ajuste: ejecución para HEAD documental anterior `0ccffaedb981250119f126ab7c351ba3e9c41d18`, run https://github.com/snowdenxrp/aldea-ia/actions/runs/39851124108, seguía `PENDING` sin job asignado al último chequeo; una ejecución previa seguía `IN_PROGRESS` desde antes y sin conclusión. No presentar como verde.
- Los cuatro workflows del SHA de código/pruebas `c105f9098faf5bf45531b5c91731499c319070ac` permanecen en SUCCESS: integrated acceptance regression https://github.com/snowdenxrp/aldea-ia/actions/runs/39850946153; STEP 4 https://github.com/snowdenxrp/aldea-ia/actions/runs/39850946210; STEP 5 https://github.com/snowdenxrp/aldea-ia/actions/runs/39850946069; bounded mission admission https://github.com/snowdenxrp/aldea-ia/actions/runs/39850946071.
- Próxima verificación: confirmar que el nuevo grupo de concurrencia permita que el workflow de persistencia se ejecute y termine en el HEAD actual. No hacer nuevos commits de código mientras se espera, salvo que aparezca un fallo real que requiera corrección.
- No se cambió runtime de Nexo, los límites de admisión, la política de efectos ni la autorización.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — UNIFICACIÓN DEL LÍMITE DE ADMISIÓN PERSISTIDA

- Cambio de contrato: [`df0ea917f38e02afb4dba97c5cec4e13b57a7e72`](https://github.com/snowdenxrp/aldea-ia/commit/df0ea917f38e02afb4dba97c5cec4e13b57a7e72) añade comprobación de admisión al validar misiones persistidas en `src/nexo/core/continuity-contract.mjs`. Un límite de 256 pasos no debe depender de haber llegado por `recordNexoMissionInSnapshot`: los snapshots entregados directamente al store también deben respetarlo.
- Corrección de contrato: [`16406ed67a05a68924289e0c215bd66be84210bc`](https://github.com/snowdenxrp/aldea-ia/commit/16406ed67a05a68924289e0c215bd66be84210bc) conserva los códigos de error de schema ya establecidos para formas persistidas inválidas; sólo propaga el código específico cuando se excede el límite de recursos de misión.
- Regresión: [`17d03d4bab51498dee4293c0d924ab632cf4cf48`](https://github.com/snowdenxrp/aldea-ia/commit/17d03d4bab51498dee4293c0d924ab632cf4cf48) comprueba que un snapshot con 257 pasos se rechaza en la frontera de validación persistida.
- Ajuste de prueba de store: [`c105f9098faf5bf45531b5c91731499c319070ac`](https://github.com/snowdenxrp/aldea-ia/commit/c105f9098faf5bf45531b5c91731499c319070ac) separa el límite del documento de Continuity (16 MiB) del límite de admisión de cada misión. El fixture ahora combina 65 misiones individualmente acotadas para exceder el presupuesto agregado del documento sin que una sola misión viole su propio contrato.
- CI para SHA de código/pruebas `c105f9098faf5bf45531b5c91731499c319070ac` al momento de este checkpoint:
  - integrated acceptance regression — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39850946153
  - STEP 4 semantic validation — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39850946210
  - STEP 5 outcome classification — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39850946069
  - bounded mission admission and restart continuity — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39850946071
  - deterministic persistence tests — PENDING, sin job asignado aún: https://github.com/snowdenxrp/aldea-ia/actions/runs/39850946294
- Resultado: 4 SUCCESS, 1 PENDING. No declarar CI completo hasta que termine la prueba de persistencia.
- Nota de reparación durante esta ronda: las ejecuciones intermedias `df0ea91`/`16406ed` mostraron regresiones en tests existentes; la causa se acotó a mezclar los errores estructurales previos y el límite de documento con el nuevo límite de admisión. Se corrigió el mapeo y se ajustó el fixture de presupuesto agregado. El SHA `c105f90` ya pasa el workflow de aceptación integrada, que incluye la regresión de continuidad y recuperación.
- No se modificó el runtime de ejecución ni se autorizó ningún efecto. Los límites de admisión existentes no se han elevado.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — MISIÓN RAMIFICADA Y VARIEDAD DE ADMISIÓN

- Código/prueba: [commit `ed48932f2479f398b11a6f10af55c8821150cc00`](https://github.com/snowdenxrp/aldea-ia/commit/ed48932f2479f398b11a6f10af55c8821150cc00), archivo `tests/nexo/continuity-contract.test.mjs`.
- Añade un segundo fixture independiente: grafo fork/join de cuatro pasos, destinos textuales, estados omitidos con valores predeterminados y campos opcionales `reason`, `source`, `reversible`, `requiresEvidence`. Comprueba que se conserva la topología y los campos admitidos.
- CI observado para el SHA exacto:
  - deterministic persistence tests — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39837868669
  - STEP 4 semantic validation — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39837868908
  - STEP 5 outcome classification — IN_PROGRESS al último chequeo: https://github.com/snowdenxrp/aldea-ia/actions/runs/39837868876
  - integrated acceptance regression — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39837869070
  - bounded mission admission and restart continuity — SUCCESS: https://github.com/snowdenxrp/aldea-ia/actions/runs/39837868724
- Estado de CI al guardar este checkpoint: 4 SUCCESS, 1 IN_PROGRESS; no declarar el conjunto completo aprobado hasta que termine el workflow STEP 5.
- Conclusión acotada: ya hay dos formas de misión aceptada en pruebas de integración (cadena con contexto anidado y grafo ramificado con valores por defecto/campos opcionales). Sigue sin ser evidencia de producción, medición de heap ni garantía de que se admitan todas las misiones legítimas.
- No se modificó runtime, no hubo dispatch ni se habilitaron efectos. Siguiente paso: confirmar el workflow pendiente y después abordar una sola brecha de recursos con evidencia; no inventar cuota de memoria global ni concurrencia multiproceso.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

---

# CHECKPOINT NUEVO — 2026-10-22 — GUARD DE OPCIONES EN ADMISIÓN PÚBLICA DE CHRONICLE

- Hallazgo: `recordNexoMissionSafely({ owner, expectedRevision, mission } = {})` desestructuraba opciones antes de validar. Un accesor podía ejecutarse antes de entrar al `try`; no había una prueba específica de esta frontera.
- Primer cambio de runtime: [`2a2408d9`](https://github.com/snowdenxrp/aldea-ia/commit/2a2408d9f78ded91e3566895a74ae85454bb1ced). CI falló en parseo de `chronicle-append.mjs`: se sustituyó la función sin conservar su cuerpo completo de manejo de resultados. Runs fallidos, no ocultados: [aceptación integrada](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865009176) y [persistencia determinista](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865009110). La salida del job identificó `SyntaxError: Unexpected token 'export'`.
- Corrección del runtime: [`8a63cba5`](https://github.com/snowdenxrp/aldea-ia/commit/8a63cba5aee4f434da90aff3c1707708131b7d7d) restaura el manejo de resultados y mantiene el preflight de opciones.
- Regresión nueva: [`eb303003`](https://github.com/snowdenxrp/aldea-ia/commit/eb303003680022cf31688e3304c439aed13f93f7), `tests/nexo/mission-admission-wrapper-input-guard.test.mjs). Comprueba getter no ejecutado, cero llamadas al propietario en entrada inválida y preservación de la ruta válida.
- Integración de la prueba en `npm test`: [`f512e800`](https://github.com/snowdenxrp/aldea-ia/commit/f512e8007a311df141d950f7e89f7e54a6a7211a).
- Estado CI actualizado para el SHA correctivo `8a63cba5aee4f434da90aff3c1707708131b7d7d`: aceptación integrada [SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865107760); persistencia determinista [SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865107828). El CI del SHA intermedio `f512e800` falló por el mismo error de sintaxis; no se considera validación del guard.
- Límite de la corrección: se valida el contenedor de opciones antes de extraer campos y se rechazan prototipos/accessors. Esto no neutraliza todos los traps posibles de Proxy ni prueba autoridad legítima. No se ejecutó dispatch deliberado durante esta corrección.
- Siguiente paso obligatorio: esperar resultados del SHA correctivo, resolver cualquier fallo real y sólo entonces continuar auditando otra frontera.- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


---

# CHECKPOINT NUEVO — 2026-10-22 — GUARD DEL VERIFICADOR PÚBLICO DE CHRONICLE

- Hallazgo: `createNexoChronicleEffectContracts()` exponía un `verifier` que llamaba a `observe(operation)`; éste construía opciones con `{ store, ...operation }`. El spread puede ejecutar getters de `operation` antes de que `observeChronicleOperation` valide sus descriptores. Las guardias previas del handler y la postcondición no cubrían este punto de entrada.
- Corrección runtime: commit `72ebe229677b98c66401f2d74cfe398508cb99d6`. El verificador ahora lee descriptores propios de datos para `idempotencyKey`, `missionId`, `stepId`, `action` y `target`, y construye un objeto nuevo sin spread del objeto no confiable.
- Regresión: commit `8a7b8562a9f6689c86162b82f4cadab5a1302984`. Se añadió una prueba de getter centinela para el verifier y se comprueba que la lectura del almacén no se inicia.
- CI en comprobación: Chronicle native vertical para SHA runtime `72ebe229...` [SUCCESS, run 39865376589](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865376589). En el momento de este checkpoint siguen en curso la persistencia determinista [run 39865376604](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865376604) y admisión/continuidad [run 39865376544](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865376544). En SHA de test `8a7b8562...`, validación semántica [run 39865398271](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865398271) y clasificación de resultado [run 39865398267](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865398267) están en curso; persistencia [run 39865398289](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865398289) está pendiente. No declarar matriz completa hasta revisar conclusiones finales.
- Límite: se previene la ejecución accidental de getters normales en los campos del operation object; no se neutralizan todos los traps de Proxy y esto no acredita procedencia causal ni autoridad legítima. El verificador conserva su semántica observacional; no habilita dispatch.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


## Resultado posterior del checkpoint de verificador Chronicle — 2026-10-22

- Confirmación de CI para runtime SHA `72ebe229677b98c66401f2d74cfe398508cb99d6`: Chronicle native vertical [SUCCESS, run 39865376589](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865376589); persistencia determinista [SUCCESS, run 39865376604](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865376604); admisión/continuidad [SUCCESS, run 39865376544](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865376544).
- Confirmación de CI para test SHA `8a7b8562a9f6689c86162b82f4cadab5a1302984`: validación semántica [SUCCESS, run 39865398271](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865398271); clasificación de resultado [SUCCESS, run 39865398267](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865398267); persistencia determinista [SUCCESS, run 39865398289](https://github.com/snowdenxrp/aldea-ia/actions/runs/39865398289).
- Alcance exacto: estas pruebas validan la regresión del verificador y workflows señalados; no equivalen a una corrida completa de `npm test`, ni a prueba de autoridad raíz o de activación segura de efectos protegidos.


---

# CHECKPOINT NUEVO — 2026-10-22 — ENDURECIMIENTO DE CONTRATOS CORE (CI PENDIENTE)

- `src/nexo/core/contracts.mjs`: validación iterativa del grafo con conjuntos activo/completado; ciclos reales rechazados, referencias compartidas acíclicas admitidas, arrays densos con prototipo canónico y sin propiedades extra, congelación iterativa en postorden.
- Límites de admisión v1 revisados tras CI de compatibilidad: profundidad 40, 100 000 objetos, 16 MiB por cadena y 17 MiB agregados de cadenas/keys. Son límites estructurales, no mediciones de heap ni garantías de producción.
- `detachedMutable()` valida antes y después de clonar. Las listas de claims se validan antes de copiarlas, sin spread previo que normalice la forma de entrada.
- `tests/nexo/core-contracts.test.mjs`: regresiones para ciclos, referencias compartidas, arrays dispersos/extendidos/prototipo no canónico, límites de profundidad/nodos/cadenas y estado mutable cíclico.
- El script `npm test` ahora incluye la prueba directa de contratos como primera etapa para que el workflow de persistencia la ejecute.
- Estado de verificación: prueba directa y CI para el SHA nuevo PENDING hasta observar resultados vinculados al commit; no declarar PASS por la existencia de tests.
- Límite explícito: traps de Proxy no neutralizados. No se cambia autoridad ni se habilita despacho de efectos protegidos.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


---

# CHECKPOINT DE CORRECCIÓN — 2026-10-22 — ALINEACIÓN DE REGRESIONES DE CONTRATOS

- El primer CI del endurecimiento, en commit `76194883df726b413ae604fb3b7ba224456671f9`, falló de forma visible en regresiones existentes: tres pruebas esperaban el mensaje de error específico de un campo cuando la nueva validación del grafo detectaba antes la forma no canónica del array. Se amplió la expectativa para aceptar ambos rechazos válidos, sin relajar la validación.
- La misma ejecución reveló que `final-semantic-validator.test.mjs` construía un candidato cíclico mediante el constructor público. Ese escenario ahora se separa: la prueba del contrato verifica rechazo en admisión; la prueba del validador usa un candidato externo deliberadamente malformado para conservar la comprobación de resultado `UNKNOWN` al comparar targets cíclicos.
- El commit inicial no se considera validado. Se esperan nuevas ejecuciones sobre el SHA correctivo; no atribuir los resultados del SHA anterior al nuevo.


---

# AJUSTE DE COMPATIBILIDAD — LÍMITES DE GRAFO CORE

- El CI del SHA `739405e42a3ef49e09238980bdf5c8b91734030d` detectó una incompatibilidad real: el límite provisional de 256 KiB por cadena rechazaba el fixture de snapshot válido de 16 MiB antes de que `continuity-store` pudiera devolver su resultado contractual `NEXO_CONTINUITY_STORE_RESOURCE_LIMIT_EXCEEDED`.
- Ajuste para respetar contratos existentes: profundidad 40 (por encima del preflight global de continuidad de 35), 100 000 objetos, 16 MiB por cadena y 17 MiB agregados de cadenas/keys. Así el preflight de contratos no debe apropiarse de la clasificación de capacidad que pertenece al store.
- Se elevan las regresiones de nodo/cadena para probar los nuevos límites reales. La ejecución previa de CI del SHA anterior permanece registrada como FAIL y no se atribuye al SHA correctivo.


---

# VERIFICACIÓN FINAL DE CI — CONTRATOS CORE — SHA `babd2bff70364fb41c174632b944e83edafd8932`

La matriz siguiente corresponde al SHA exacto que contiene el código y las regresiones de contratos tras el ajuste de límites. Las ocho ejecuciones terminaron en SUCCESS:

- STEP 4 semantic validation: [run 39880513860 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39880513860).
- STEP 5 outcome classification: [run 39880513939 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39880513939).
- STEP 3A/3B/3C verification: [run 39880513994 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39880513994).
- STEP 7 policyContext contract: [run 39880514039 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39880514039).
- M0 non-authority core contracts: [run 39880513975 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39880513975). Su job ejecutó `node tests/nexo/core-contracts.test.mjs` y las regresiones de observación, clasificación y transición protegida.
- Integrated acceptance regression: [run 39880514383 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39880514383). Todas las etapas de contratos canónicos, transiciones, Chronicle/runtime, recuperación/crash cuts y clasificación de resultados pasaron.
- Deterministic persistence tests: [run 39880513855 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39880513855). `npm test`, que ahora inicia con la prueba directa de contratos, y la regresión de limpieza temporal pasaron.
- Repair settlement crash cuts: [run 39880513945 — SUCCESS](https://github.com/snowdenxrp/aldea-ia/actions/runs/39880513945).

## Interpretación y límites

- Trigger: push del commit `babd2bff70364fb41c174632b944e83edafd8932` a `ncs-clean-architecture`.
- Head/pin: todas las ejecuciones anteriores apuntan a ese SHA.
- Jobs y logs: las ejecuciones enlazadas conservan los pasos ejecutados y sus logs; la prueba directa de contratos aparece con resultado satisfactorio tanto en el workflow específico de contratos como en STEP 7.
- Resultado: las regresiones añadidas y las matrices seleccionadas pasan en el SHA exacto. Los fallos de los SHA previos `76194883df726b413ae604fb3b7ba224456671f9` y `739405e42a3ef49e09238980bdf5c8b91734030d` se conservaron y corrigieron; no se cuentan como PASS.
- Alcance: esto no equivale a una demostración de producción, no neutraliza traps de Proxy, no demuestra autoridad raíz legítima y no habilita efectos protegidos.
- Estado canónico permanece: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


# CHECKPOINT DE CONTINUIDAD — 2026-10-23 — CORE INPUT CALLER MATRIX (PARCIAL)

- Matriz nueva: [NCS_CORE_INPUT_TRUST_BOUNDARY_CALLER_MATRIX_2026-10-23.md](BUILD/NCS_CORE_INPUT_TRUST_BOUNDARY_CALLER_MATRIX_2026-10-23.md).
- Commit de la matriz: `0e864571121222f12d5b00ab9eee8600e84e49c9`.
- Se verificaron directamente desde `ncs-clean-architecture` los blobs actuales de `protected-transition.mjs`, `mission-admission-contract.mjs`, `reconciliation.mjs`, `ownership.mjs`, `runtime.js` y el gate `scripts/nexo-runtime-session.mjs`. El índice de code search devolvió un commit antiguo; sus resultados no se trataron como prueba de callsites actuales.
- Resultado: la matriz confirma límites y consumidores de pruebas conocidos, pero la gráfica completa de callers productivos no está cerrada. En particular queda por trazar `owner-backed-runtime.mjs`, las importaciones actuales de cada API pública y las entradas donde datos CLI/archivo/proveedor pasan a objetos vivos.
- No se selecciona todavía el modelo de confianza A/B/C ni se modifica runtime. No añadir guards ni migrar a serialización hasta completar el trace y definir el contrato/error mapping.
- CI documental para la actualización de STATUS pendiente de observar; no se atribuye un resultado antes de verificarlo.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


# AMPLIACIÓN — 2026-10-23 — OWNER-BACKED RUNTIME TRACE

- La matriz se amplió tras inspeccionar `owner-backed-runtime.mjs`, `runtime.js`, `continuity-service.mjs`, `nexo-continuity.mjs`, `nexo.mjs` y `application/index.mjs`.
- Hallazgo: `executeNexoStepWithContinuityOwner` se exporta públicamente por `runtime.js`, recibe owner/adapter por argumentos y construye vistas de capacidades mediante reflexión. El protocolo fuente sí exige PREPARED confirmado con avance de revisión antes de invocar `adapter.executePrepared`, y luego registra lineage/reconciliación; sin embargo, no se confirmó un caller productivo directo de esa exportación ni se autenticó el origen del owner/adapter.
- La CLI independiente `scripts/nexo.mjs` usa una superficie de aplicación estrecha vía `src/nexo/application/index.mjs`, que declara Chronicle append como único caso mutante expuesto. No debe confundirse esa ruta con la exportación genérica owner-backed.
- Matriz actualizada: [NCS_CORE_INPUT_TRUST_BOUNDARY_CALLER_MATRIX_2026-10-23.md](BUILD/NCS_CORE_INPUT_TRUST_BOUNDARY_CALLER_MATRIX_2026-10-23.md), revisión registrada en commit `0787c6310557b6334e06f8cfc4886463b3068c75`.
- Próximo trace acotado: `src/nexo/application/chronicle-append.mjs`, fábricas owner/adapter y tests de la CLI; además, localizar imports directos de `executeNexoStepWithContinuityOwner` desde fuente actual. No añadir guards locales ni elegir aún A/B/C.
- No se modificó runtime. Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


# CHECKPOINT — CHRONICLE MUTATION / AUTHORITY — 2026-10-23

- Revisión de superficie mutante confirmada: [NCS_CHRONICLE_APPEND_MUTATING_SURFACE_AUTHORITY_REVIEW_2026-10-23.md](BUILD/NCS_CHRONICLE_APPEND_MUTATING_SURFACE_AUTHORITY_REVIEW_2026-10-23.md), commit `4f672b2966ee87aefd1c5550f03d2d790bf8c27b`.
- La CLI independiente sí expone `chronicle-append`, y su prueba de entrypoint espera una escritura local real en un Chronicle temporal. Por tanto, `protected effects: STOP` no debe interpretarse como “toda mutación local está desactivada”. La salida mantiene `authorization: NOT_EVALUATED`; el append es estrecho y local, no prueba autoridad legítima ni autoriza efectos externos protegidos.
- Decisión arquitectónica pendiente: ¿Chronicle append es una capacidad local de persistencia permitida antes de commissioning, o la Constitución exige bloquear cualquier mutación hasta verificar la raíz legítima? No se cambió runtime ni se eligió silenciosamente una política.
- Estado: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


# CORRECCIÓN DE CALLER — 2026-10-23

La matriz de callers fue corregida después de verificar `src/nexo/application/chronicle-append.mjs`: sí existe un caller productivo de `executeNexoStepWithContinuityOwner` para el caso de uso local `chronicle-append`. Esta conclusión reemplaza las notas anteriores de este STATUS que dejaban ese caller sin confirmar. La matriz actual contiene la evidencia exacta: [NCS_CORE_INPUT_TRUST_BOUNDARY_CALLER_MATRIX_2026-10-23.md](BUILD/NCS_CORE_INPUT_TRUST_BOUNDARY_CALLER_MATRIX_2026-10-23.md), commit `fcb2298ebc582b5f1461051c0fee301faeba4249`.

La CLI puede efectuar una escritura local de Chronicle; no debe afirmarse que todas las mutaciones están deshabilitadas. El resultado sigue diciendo `authorization: NOT_EVALUATED`, y esto no demuestra raíz legítima ni autoriza efectos protegidos externos. Ver también [NCS_CHRONICLE_APPEND_MUTATING_SURFACE_AUTHORITY_REVIEW_2026-10-23.md](BUILD/NCS_CHRONICLE_APPEND_MUTATING_SURFACE_AUTHORITY_REVIEW_2026-10-23.md). La decisión de política local pre-commissioning permanece pendiente; no se cambió runtime.


# DECISIÓN PROPUESTA — ESCRITURA CHRONICLE PRE-COMMISSIONING — 2026-10-23

- Contraste con MASTER: `docs/nexo/NEXO_MASTER_ARCHITECTURE_2026-09-23.md` exige separación cognición/autoridad/ejecución/verificación, cadena trust→identity→authority→capability→policy→execution, y fail-closed ante gates críticos UNKNOWN; el addendum define WRITE como capability con propósito, misión, scope y expiry.
- Documento de decisión: [NCS_CHRONICLE_PRECOMMISSIONING_WRITE_POLICY_DECISION_2026-10-23.md](BUILD/NCS_CHRONICLE_PRECOMMISSIONING_WRITE_POLICY_DECISION_2026-10-23.md), commit `1c1316b749a590955a93bdf544b0ee65044238d8`.
- Recomendación arquitectónica: mientras la raíz legítima siga `PENDING/UNKNOWN` y `authorization` sea `NOT_EVALUATED`, no considerar autorizado el append local solo porque sea estrecho o local. Default fail-closed para la mutación de Chronicle, salvo que se defina y verifique explícitamente una capability de bootstrap limitada y constitucionalmente permitida. No se inventa esa capability.
- Importante: esto es una propuesta documentada, NO un bloqueo implementado. El CLI actual todavía puede ejecutar `chronicle-append`; no afirmar lo contrario. No se cambió runtime.
- Antes de implementar: cerrar contrato y error mapping, bloquear en la frontera de aplicación antes de inicializar stores/locks/escritura, probar ausencia de archivos y dispatch en rechazo, conservar consultas de solo lectura y ejecutar CI sobre el SHA exacto.
- Estado: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


# ESPECIFICACIÓN DE GATE CHRONICLE PRE-COMMISSIONING — 2026-10-23

- Trazado de orden confirmado en `runNexoChronicleAppend`: tras validar opciones, construye stores, lee ambos, abre el owner (que puede inicializar Continuity), puede inicializar Chronicle, puede persistir la misión y luego despacha el append. Por ello, un gate solo delante de `store.append()` sería tardío e incompleto.
- Documento técnico: [NCS_CHRONICLE_PRECOMMISSIONING_GATE_IMPLEMENTATION_SPEC_2026-10-23.md](BUILD/NCS_CHRONICLE_PRECOMMISSIONING_GATE_IMPLEMENTATION_SPEC_2026-10-23.md), commit `58451953094befc9807834eddf74fb73a2032642`.
- Contrato propuesto: con raíz y evaluator aún no verificados, el gate deny-only debe ejecutarse al inicio de la use case, antes de cualquier operación de store/lock/owner/admission/initialization. No aceptar un booleano, flag CLI, misión admitida ni objeto caller-supplied como prueba de autoridad.
- Regresiones especificadas: no crear archivos ni locks con ambos flags de inicialización; preservar archivos existentes; no llamar stores/owner/admission/handler; respuesta bloqueada con `authorization: NOT_EVALUATED`, `dispatchAttempted: false`, `redispatchAuthorized: false`; mantener las consultas de solo lectura.
- **Runtime no modificado; gate no implementado.** La recomendación es fail-closed, pero no se presume que el usuario haya ratificado un cambio de comportamiento solo por pedir que continúe el trabajo.
- Estado: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


---

# CHECKPOINT DE DISEÑO — 2026-10-23 — CHRONICLE GATE TEST MIGRATION PREREQUISITE

- Nueva revisión: [NCS_CHRONICLE_PRECOMMISSIONING_GATE_TEST_MIGRATION_REVIEW_2026-10-23.md](BUILD/NCS_CHRONICLE_PRECOMMISSIONING_GATE_TEST_MIGRATION_REVIEW_2026-10-23.md).
- Commit de la revisión: `a6c8ff353c7a18c470b225c4d2dcedcc10804a6c`.
- Lectura de fuentes actuales: la prueba `tests/nexo/chronicle-runtime.test.mjs` mide 100,167 caracteres y contiene 26 referencias textuales a `runNexoChronicleAppend(`; `tests/nexo/entrypoint.test.mjs` espera actualmente una escritura real y resultado `completed` para la ruta CLI.
- Consecuencia: no basta añadir una prueba de denegación. Antes de aplicar el gate hay que clasificar/migrar pruebas de persistencia, recuperación y replay a sus fronteras inferiores adecuadas, sin introducir bypass de desarrollo ni proveedor de autorización ficticio.
- Límite de la afirmación: bloquear el wrapper de aplicación no demostraría por sí solo que todas las APIs inferiores de almacén están bloqueadas. Enumerar las superficies mutantes dentro del alcance antes de afirmar prevención global de escrituras.
- Sin cambios de runtime; gate todavía no implementado; CI de esta revisión documental no confirmado.
- Estado constitucional: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


---

# CHECKPOINT DE FUENTE — 2026-10-23 — CHRONICLE MUTATION SURFACE / TEST OWNERSHIP

- Inventario nuevo: [NCS_CHRONICLE_MUTATION_SURFACE_AND_TEST_OWNERSHIP_2026-10-23.md](BUILD/NCS_CHRONICLE_MUTATION_SURFACE_AND_TEST_OWNERSHIP_2026-10-23.md).
- Commit de creación del inventario: `1031dfc0aee8946ff27d7c3955ccdbd21bf51cec`.
- Confirmación de la API estable: `src/nexo/application/index.mjs` exporta Chronicle append como único caso de uso mutante; las consultas y previews siguen siendo superficies separadas.
- `scripts/nexo-chronicle-session.mjs` lee stdin acotado y llama a la API estable; `scripts/nexo.mjs` expone `chronicle-append` y rechaza comandos genéricos.
- Límite de seguridad: un gate en la API pública puede bloquear esa ruta soportada, pero no prueba que todo import interno de los módulos store sea imposible. El alcance de cualquier afirmación debe nombrarse con precisión.
- Clasificación de pruebas pendiente: no mover pruebas de concurrencia/replay/recuperación por simple renombrado; conservar evidencia de sus invariantes en la frontera adecuada sin crear bypass público ni autoridad ficticia.
- Sin cambio de runtime. Gate no implementado. CI para este commit documental todavía no consultado.
- Estado constitucional: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


---

# CHECKPOINT — CHRONICLE TEST BLOCK OWNERSHIP MAP — 2026-10-23

- Inventario granular nuevo: [NCS_CHRONICLE_TEST_BLOCK_OWNERSHIP_MAP_2026-10-23.md](BUILD/NCS_CHRONICLE_TEST_BLOCK_OWNERSHIP_MAP_2026-10-23.md).
- Commit de creación: `2c3afd16a5a46b5dc362de98319f9013b60e0122`; blob del documento verificado: `9f5ee80a528a890c258c9521314ea9e970747739`, 7,246 caracteres.
- Clasifica los bloques exactos de `tests/nexo/chronicle-runtime.test.mjs` y `tests/nexo/entrypoint.test.mjs`: entrada inválida, límites de recursos, éxito/replay público, concurrencia, bootstrap parcial, recuperación y consultas de solo lectura.
- Conclusión: los escenarios de éxito/replay público entran en conflicto con un eventual deny-first pre-commissioning gate; las invariantes de concurrencia/recovery deben preservarse en la frontera interna correcta, sin renombrado superficial ni bypass de producción.
- El commit documental fue leído de vuelta. Consulta de estado combinado y workflow runs asociados: ambos devolvieron colecciones vacías; **CI no confirmado**, no PASS.
- Sin cambios de runtime ni de pruebas. La política sigue propuesta, no ratificada; no se implementó gate.
- Estado constitucional: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


---

# RECONCILIACIÓN DE POLÍTICA — CHRONICLE BAJO OPCIÓN A — 2026-10-23

- Reconciliación añadida: [NCS_CHRONICLE_OPTION_A_POLICY_RECONCILIATION_2026-10-23.md](BUILD/NCS_CHRONICLE_OPTION_A_POLICY_RECONCILIATION_2026-10-23.md), documento leído de vuelta, blob `13d61a49c8f22bce00fdb3294564687b0ba2936b`, 4,854 caracteres.
- Se contrastó la propuesta reciente de gate deny-first con las decisiones expresas ya registradas: [NCS_M0_E_INITIAL_SCOPE_OWNER_DECISION_2026-10-21.md](DECISIONS/NCS_M0_E_INITIAL_SCOPE_OWNER_DECISION_2026-10-21.md) y [NCS_M0_E_SCOPE_A_ACCEPTED_2026-10-22.md](DECISIONS/NCS_M0_E_SCOPE_A_ACCEPTED_2026-10-22.md).
- Resultado: opción A permite persistencia interna acotada de Chronicle/Continuity para continuidad/evidencia; el documento de decisión menciona expresamente `chronicle_append` como persistencia interna. La propuesta deny-first omitió reconciliar esa decisión anterior y queda superseded en cuanto a bloquear por defecto esta ruta.
- No implementar `NCS_CHRONICLE_PRECOMMISSIONING_GATE_IMPLEMENTATION_SPEC_2026-10-23.md` bajo el alcance vigente; no migrar las pruebas de persistencia/replay a un bypass interno. Mantener las pruebas públicas de Chronicle y la superficie local estrecha.
- Los límites siguen siendo estrictos: rutas controladas por el invocador confiable, sin selección desde contenido no confiable; `authorization: NOT_EVALUATED`; Chronicle no demuestra raíz legítima ni autoriza reparación, Lúmina/simulación, red, comandos o efectos protegidos.
- Este cambio es documental: runtime sin cambios; gate deny-first no implementado; CI de esta actualización documental no comprobado.
- Próximo trabajo: verificar enforcement de las operaciones excluidas y consultas read-only en HEAD actual, luego retomar la brecha M0-E de raíz legítima → Constitución exacta → Policy/contexto → sink protegido, sin inventar autoridad.
- Estado constitucional sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


## CI VERIFICADO — RECONCILIACIÓN OPTION A — 2026-10-23

- Workflow determinista: [run 39897980663](https://github.com/snowdenxrp/aldea-ia/actions/runs/39897980663), SHA evaluado `7a355915d026525d0d94efe03fcde1a5673f12f3`, estado `completed/success`.
- Job: [tests — 120232750270](https://github.com/snowdenxrp/aldea-ia/actions/runs/39897980663/job/120232750270), `completed/success`.
- Log del job descargado y revisado: cadena de tests ejecutada sin fallo; `Nexo independent entrypoint: unsupported commands fail closed; Chronicle delegates without Lúmina or content leakage`; `Nexo Chronicle owner-backed runtime tests passed`; `Nexo bounded temporary cleanup regression passed`.
- Alcance del resultado: confirma la suite en el SHA citado; no demuestra raíz legítima, autorización constitucional, aislamiento frente a procesos locales hostiles ni autorización de efectos protegidos. El run prueba el commit documental de reconciliación, no un cambio de runtime.
- El update de STATUS que registra este resultado es posterior a ese SHA; no se atribuye a este run la validación de ese update posterior.


---

# CHECKPOINT DE CONTINUIDAD — POST-RECONCILIACIÓN OPTION A — 2026-10-23

## CI del HEAD documental previo

- SHA verificado: `1a56ec4373ebd6fddc7d0deeaab987a922a958b6`.
- Workflow: [39898072765](https://github.com/snowdenxrp/aldea-ia/actions/runs/39898072765) — `completed/success`.
- Job `tests`: [120233038863](https://github.com/snowdenxrp/aldea-ia/actions/runs/39898072765/job/120233038863) — `completed/success`; log descargado y revisado.
- El log incluye: runtime owner-backed Chronicle tests passed; entrypoint independiente rechaza comandos no soportados y delega Chronicle sin Lúmina ni exposición del contenido; regresión de limpieza de temporales acotados pasó.
- El test de frontera actual mantiene rechazo de `execute`, `run`, `simulate`, `shell`, `http`, `effect` y `repair`; la ruta Chronicle local y las consultas de solo lectura permanecen separadas en la API pública.
- Alcance: suite verde para el SHA citado; no demuestra raíz legítima, autoridad constitucional, aislamiento frente a procesos locales hostiles ni cierre universal de todos los imports internos.

## Siguiente trabajo — sin repetir investigaciones cerradas

- Política de persistencia interna ya reconciliada con la decisión aceptada de opción A: conservar Chronicle/Continuity local acotado; no implementar el gate general deny-first ni duplicar/migrar las pruebas existentes sin una regresión nueva.
- Reutilizar como fuente los documentos existentes: `NCS_M0_E_CLAIM_RELATIVE_AUTHORITY_BOUNDARY_INVENTORY_2026-10-22.md`, `NCS_M0_E_CONDITIONAL_COMMIT_SINK_ROLE_AND_ROUTE_MAP_2026-10-22.md`, `NCS_M0_E_EXISTING_TESTS_TO_REAL_MUTATION_BOUNDARY_MATRIX_2026-10-22.md`, `NCS_M0_E_MINIMUM_INTEGRATION_CONTRACT_ANALYSIS_2026-10-21.md` y `NCS_M0_E_OPTION_A_FILESYSTEM_TRUST_BOUNDARY_AUDIT_2026-10-21.md`. No rehacer esas auditorías.
- Brecha M0-E que sigue abierta: no existe procedencia de raíz independiente y verificable enlazada a una Constitución exacta vigente, Policy/contexto y enforcement en un sink protegido real. No inventar raíz, no usar fixtures `AUTHORIZED` como autoridad y no conectar `effectBoundary.prepare` a `conditionalCommit` como arreglo cosmético.
- Continuación técnica de menor riesgo: trabajar sobre una brecha concreta de opción A (integridad/rutas/recursos de persistencia interna) solo si se identifica un contraejemplo reproducible o contrato pendiente; de lo contrario, avanzar únicamente sobre la procedencia/objeto constitucional ya documentados, sin repetir su investigación histórica.
- Este checkpoint es documental. No se cambió runtime ni tests en este commit. CI de este nuevo commit no se atribuye al run anterior.

Estado canónico sin cambio: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


---

# RECONCILIACIÓN DE ADMISIÓN — MISSION PREVIEW — 2026-10-23

- Nueva reconciliación: [NCS_M0_E_MISSION_PREVIEW_ADMISSION_RECONCILIATION_2026-10-23.md](BUILD/NCS_M0_E_MISSION_PREVIEW_ADMISSION_RECONCILIATION_2026-10-23.md).
- Commit de creación: `7f4239c30e38fd01d6b9ce56b15466ae4b28eb11`.
- La lectura actual confirma que el hallazgo histórico de lectura JSON sin límite previo ya no describe el código actual: ambos previews CLI usan `readUtf8FileBounded` antes de `JSON.parse`; el contrato compartido `mission-admission-contract.mjs` aplica topes estructurales antes de validación/clonado recursivos.
- Las pruebas existentes cubren 4 MiB exactos y +1 byte en ambos comandos, además de límites estructurales de pasos, dependencias, profundidad, nodos y bytes UTF-8. Se conservan los invariantes `authorization: NOT_EVALUATED`, `dispatchAttempted: false`, `persisted: false`, salida sanitizada y Continuity sin cambios.
- CI determinista que incluye el código/pruebas inspeccionados: [run 39898264772](https://github.com/snowdenxrp/aldea-ia/actions/runs/39898264772), SHA `cdbdef0d8046a95567851eeebb2e41e054112c79`, job `tests` / `120233625839`, `completed/success`; paso `Run tests` exitoso.
- No afirmar que los límites por entrada/estructura sean presupuesto agregado de heap/disco ni protección contra concurrencia multiproceso. La cifra 4 MiB es un límite operativo probado, no demostración de capacidad para toda misión futura.
- Próximo paso: no repetir el trabajo de admisión sin regresión nueva; continuar con el inventario existente de M0-E (autoridad por claim, rutas y sink real), sin reabrir auditorías ya cerradas.
- Esta reconciliación es documental; no cambia runtime ni pruebas y no modifica el estado constitucional.

Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


## Regresión de consultas de plan — 2026-10-23

- Commit de pruebas: `53bd1a84ba2f9db8f82e0eedf69e590c2e852389`; se amplió `tests/nexo/chronicle-runtime.test.mjs` para cubrir `loadNexoMissionPlan()` dentro de la regresión de solo lectura ya existente.
- Se comprueba respuesta `planned` para misión presente y `not_found` para ausente; en ambos casos `authorization: NOT_EVALUATED` y `dispatchAttempted: false`. El bloque circundante ya comprueba bytes sin cambios, mtime estable y ausencia de inicialización de una ruta inexistente.
- Verificación de publicación: el archivo actualizado y las aserciones nuevas se leyeron de vuelta desde la rama. El conector disponible no proporciona resultados de CI para este push; **no declarar tests/CI PASS** hasta obtener una ejecución ligada al SHA exacto.
- No se modificó runtime ni se amplió autoridad. Esta cobertura es regresión local de consultas, no evidencia de raíz legítima ni enforcement de efectos protegidos.
- Continuidad: reutilizar inventarios M0-E existentes; no repetir auditorías de rutas/sinks. Exigir defecto reproducible antes de tocar runtime.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


## CI confirmado — regresión de consulta de plan — 2026-10-23

- Consulta posterior del endpoint Actions por `head_sha` exacto encontró workflow [39899193232](https://github.com/snowdenxrp/aldea-ia/actions/runs/39899193232), SHA `53bd1a84ba2f9db8f82e0eedf69e590c2e852389`, `completed/success`.
- Job `mission-admission-continuity`: [120236555089](https://github.com/snowdenxrp/aldea-ia/actions/runs/39899193232/job/120236555089), `completed/success`; el paso `Run node tests/nexo/chronicle-runtime.test.mjs` terminó en `success`.
- Log del job inspeccionado: la suite terminó sin fallo; incluye `Nexo Chronicle owner-backed runtime tests passed`, los guardas de entrada y `Nexo bounded temporary cleanup regression passed`.
- Corrección de evidencia: la nota anterior decía que CI para el push no estaba confirmado porque el wrapper de runs por commit solo expone runs disparados por PR. La consulta directa de Actions por `head_sha` sí encontró el run de push. El PASS corresponde al SHA de pruebas `53bd1a84...`; no demuestra autoridad raíz ni efectos protegidos.
- El commit posterior de STATUS `bef7bf1018fdff5eaf33f43177ea739279dcfd93` tiene su propio run [39899486462](https://github.com/snowdenxrp/aldea-ia/actions/runs/39899486462), `completed/success`; su job fue revisado y la suite terminó sin fallo.
- Sin cambio de runtime ni de estado constitucional: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


## Cierre de verificación CI del checkpoint documental — 2026-10-23

- El commit de corrección documental `1323f00933daa31a9c456082e08057a4e55a761d` ya terminó su propia ejecución: [workflow 39899715152](https://github.com/snowdenxrp/aldea-ia/actions/runs/39899715152), `completed/success`; job `tests` / `120238263459`, con pasos `Run tests` y `Bounded temporary cleanup regression` en `success`.
- Se inspeccionaron los pasos y el log del job. Esto confirma la suite CI configurada para ese commit exacto; no convierte los resultados de pruebas en prueba de autoridad constitucional o de una frontera universal de efectos.
- Relectura de fuente actual: `src/nexo/core/mission-admission-contract.mjs` blob `d4ddd88c6c59827e944f8811d00e52cea336f0c1`; `src/nexo/application/mission-request-preview.mjs` blob `4e317b646d0c7b7403acfb63732dec8c3fe7778b`; `tests/nexo/mission-request-preview.test.mjs` blob `74475371c4b50291535822b55212f1c5989afdbf`.
- La revisión no encontró contraejemplo demostrado que justifique modificar el runtime de admisión. Se mantienen los límites existentes y las limitaciones explícitas ya registradas en `NCS_M0_E_MISSION_PREVIEW_ADMISSION_RECONCILIATION_2026-10-23.md`; no se reabre la investigación cerrada sobre 4 MiB ni se interpreta el preview como ejecución.
- Próxima frontera de trabajo: usar el inventario M0-E existente para identificar un punto de enforcement concreto con claim, procedencia, vigencia/revocación y sink identificados. No repetir el mapa de rutas ni aplicar un bloqueo global a persistencia Chronicle.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.


## Reconciliación de la frontera M0-E tras cross-check de contratos existentes — 2026-10-23

- Cross-check de los contratos STEP 7 existentes: `STEP_7_MINIMUM_CONSTITUTION_TO_POLICY_AUTHORITY_BINDING_CONTRACT_2026-10-08.md`, `STEP_7_CONSTITUTION_TO_POLICY_AUTHORITY_BINDING_CONTRACT_ATTACK_2026-10-08.md`, `STEP_7_CONSTITUTION_AUTHORITY_CONTEXT_FUTURE_COUNTEREFFECTS_GATE_2026-10-08.md` y `STEP_7_TRUST_FUNCTION_ROOT_ROLE_MAP_2026-10-08.md`. No aparece contradicción nueva que justifique reabrir el ataque: la binding Constitution→Policy sigue siendo diseño, y el gate prohíbe construir contexto de autoridad desde datos del caller mientras no exista una base de confianza reconocida independientemente.
- Reutilizados —sin duplicarlos— `NCS_M0_E_CLAIM_RELATIVE_AUTHORITY_BOUNDARY_INVENTORY_2026-10-22.md`, `NCS_M0_E_OPTION_A_FILESYSTEM_TRUST_BOUNDARY_AUDIT_2026-10-21.md`, `NCS_M0_E_OPTION_A_OPERATION_EFFECT_ENFORCEMENT_MATRIX_2026-10-21.md` y `NCS_CHRONICLE_OPTION_A_POLICY_RECONCILIATION_2026-10-23.md`.
- Confirmación acotada de fuente: `src/nexo/application/index.mjs` exporta Chronicle append como único caso de uso mutante público; `src/nexo/core/owner-backed-runtime.mjs` bloquea acciones no permitidas en esa ruta; `tests/nexo/entrypoint.test.mjs` prueba comandos genéricos rechazados y el append local real. Esto no demuestra que todos los imports internos o todas las rutas legacy sean inalcanzables.
- Hallazgo accionable, sin defecto nuevo probado: la confianza de `--continuity` / `--chronicle` sigue descansando en configuración del invocador local confiable. La auditoría existente ya define este límite; no se debe añadir protección parcial de symlink/permisos sin un modelo de amenaza y criterio de aceptación concretos. Tampoco hay una clase de efecto protegido con la cadena completa de raíz independiente → Constitución exacta → Policy/contexto vigente → enforcement en sink real.
- Decisión técnica de esta revisión: no modificar runtime ni repetir matrices/ataques cerrados. Mantener opción A para persistencia interna explícita y acotada; no elevar Chronicle a autoridad. Mantener reparación, Lúmina/simulación, shell/comandos, red y sinks protegidos en STOP.
- Próximo paso legítimo: continuar construyendo la capacidad interna de Nexo bajo opción A cuando exista una mejora funcional concreta respaldada por contrato y prueba; en paralelo, no implementar el camino de autoridad positiva hasta que la base independiente de reconocimiento/provisión pueda verificarse. Ninguna raíz ni mecanismo físico se presume existente.
- Estado canónico: M0 `INCOMPLETO`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`. Esta nota registra revisión de fuentes; no cambia runtime ni pruebas.

## Caller-trace continuation — Core input trust boundary — 2026-10-23

- Reused and extended `BUILD/NCS_CORE_INPUT_TRUST_BOUNDARY_CALLER_MATRIX_2026-10-23.md`; no duplicate matrix or repeated Proxy audit was created.
- Current-branch trace confirms the production Chronicle path: `scripts/nexo.mjs → src/nexo/application/index.mjs → src/nexo/application/chronicle-append.mjs → executeNexoStepWithContinuityOwner`, with Chronicle-specific owner/store/effect contracts. `tests/nexo/entrypoint.test.mjs` asserts the six-use-case public API and walks the CLI import/re-export graph to keep the compatibility runtime and Lúmina/simulation outside that route.
- The owner-backed runtime blocks canonical repair actions and any action other than `chronicle_append` before dispatch. Chronicle append remains a bounded local mutation under accepted Option A; result authority remains `NOT_EVALUATED`. This does not prove root authority, generic protected execution, or that every direct internal-module caller is unreachable.
- Reflection in the live-object guards still cannot neutralize Proxy traps or authenticate injected owner/adapter/store implementations. No runtime patch is justified without selecting and enforcing the input trust model; preserve existing error contracts and do not add another local guard.
- No runtime code or tests changed. No security exploit or authority proof is claimed.
- Next: continue tracing the generic runtime export's consumers only where current-branch source evidence is available; otherwise move to a distinct internal M0 capability with a concrete contract/test rather than repeating the same trust-boundary review.
- Canonical state unchanged: M0 `INCOMPLETO`; authorization `NOT_EVALUATED`; legitimate root `PENDING/UNKNOWN`; protected effects `STOP`.


## Open Loops — existing capability reconciliation and next gate — 2026-10-23

- Added `BUILD/NCS_M0_OPEN_LOOPS_QUERY_CONTRACT_2026-10-23.md` (contract only; no runtime/test change).
- Cross-check found that the master concept is not wholly absent: the stable application API already has read-only continuity status, mission status and single-mission dependency-plan queries. A new “Open Loops engine” or duplicate task ledger would be architectural duplication.
- The candidate extension is a bounded read-only projection over one validated canonical continuity snapshot, keeping mission loops separate from prepared/observed-unsettled effect-journal obligations. It must never infer commitments/deadlines/provenance, grant authorization, or trigger redispatch.
- Before implementation, verify journal record schema/linkage and locate existing valid-snapshot test fixtures. The query must preserve store revision, privacy projection, discrepancy/UNKNOWN semantics, no-mutation guarantees and explicit output bounds. Missing/corrupt state must not appear as an empty successful inventory.
- This contract is an 🔵 EXTENSION candidate, not an implementation claim. No runtime code/tests changed; no CI PASS is claimed for this documentation commit.
- Canonical status unchanged: M0 `INCOMPLETO`; authorization `NOT_EVALUATED`; legitimate root `PENDING/UNKNOWN`; protected effects `STOP`.


## M0 — initial Open Loops query implementation — 2026-10-23

- Implemented `loadNexoOpenLoops(continuityPath)` in `src/nexo/application/continuity-queries.mjs` and exported it from the narrow application API. This is a read-only projection from one validated continuity revision, not a new task ledger.
- Output keeps non-completed mission/step summaries separate from `prepared` and `reconciled_observed` journal obligations; `settled_observed` is excluded. Target/context payloads are not returned. The query always reports `authorization: NOT_EVALUATED` and `dispatchAttempted: false`.
- Projection is capped at 1,000 total mission/step/obligation items. Exceeding the cap blocks rather than silently truncating. An unresolved journal row without mission/step/action linkage returns `NEXO_OPEN_LOOPS_JOURNAL_LINKAGE_UNKNOWN`; missing store remains blocked and is not initialized.
- Added `tests/nexo/open-loops-query.test.mjs` and included it in `npm test`; updated `tests/nexo/entrypoint.test.mjs` to preserve the exact narrow export contract.
- Regression scope includes: missing-store non-creation, required path, same-revision output, distinct journal status classes, private target omission, unchanged file bytes/mtime, deterministic repeated result and UNKNOWN on malformed unresolved-journal linkage.
- Source changes were made through GitHub connector. No local test execution was available in this workflow. **CI on the final code+test SHA is required before this capability is called verified.** Do not claim PASS until workflow completion is observed for that exact SHA.
- CLI exposure is deferred; no actual caller currently requires it. No scheduler, queue, task registry, new identity or authority mechanism was added.
- Canonical status unchanged: M0 `INCOMPLETO`; authorization `NOT_EVALUATED`; legitimate root `PENDING/UNKNOWN`; protected effects `STOP`.


# CHECKPOINT — RECOMENDACIÓN CONSOLIDADA D0 (2026-10-23)

El propietario pidió recomendación técnica sobre las subdecisiones de raíz de instancia. Se añadió al contrato una combinación recomendada: CLI `--root` y API con instancia validada; sin env var inicialmente; raíz inexistente rechazada salvo bootstrap explícito; admisión cross-process reusable manteniendo locks per-store hasta probar compatibilidad; dry-run y corte verificable sin merge/dual-write/borrado automático; `realpath` con límites de symlink/mount declarados; fail-closed ante timeout/ownership/release inciertos; sin fallback silencioso de paths legacy.

Documento: [NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md](BUILD/NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md).

Esto es una recomendación del consultor, no una afirmación de que el propietario haya aceptado cada subdecisión. D1 continúa abierto: no hay matriz exhaustiva de callers con evidencia guardada. Runtime, tests y workflows siguen SIN CAMBIOS. Estado canónico: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.


# CHECKPOINT — BARRIDO REMOTO DE MÓDULOS PRODUCTIVOS (2026-10-23)

Se inspeccionaron los 44 módulos actuales src/nexo/**/*.mjs|js y scripts/nexo*.mjs|js desde el árbol recursivo de la rama. Confirmaciones: el CLI padre usa --continuity para consultas/previews; el child de Chronicle usa --continuity y --chronicle; application append construye ambos stores por rutas separadas; queries y continuity-service acceden directamente a stores; repair/dispatch/settlement/verification son consumidores indirectos. El barrido no encontró otras coincidencias literales en el resto de esos módulos.

Evidencia, tree SHA, blobs y limitaciones en BUILD/NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md, sección 13.

D1 continúa ABIERTO: no equivale a rg en checkout completo, no incluye todos los archivos fuera de esos árboles, no clasifica exhaustivamente alias/imports dinámicos y aún no hay test automatizado de no-bypass. Solo se muestrearon 10 archivos de tests. Runtime, tests y workflows SIN CAMBIOS. Estado canónico: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.


# CHECKPOINT — CONTRATO PROPUESTO DE ADMISIÓN POR INSTANCIA (2026-10-23)

Revisados los stores actuales: Chronicle y Continuity duplican locks per-store pero difieren en release failure (Continuity reintenta y mantiene cuarentena local por ruta; Chronicle no implementa la misma política). loadCurrent() no toma lock per-store; lock-deadline usa performance.now() con default 2000 ms, y un deadline absoluto no puede transportarse entre procesos.

Recomendación registrada en sección 14 del contrato de raíz: añadir una capa exclusiva de admisión por raíz canónica, mantener locks per-store inicialmente, orden fijo raíz→store, adquisición en una única frontera, sin reentrada, sin recuperación automática de stale locks y sin atribuir autoridad al lock. Códigos propuestos incluyen NEXO_INSTANCE_LOCK_STATE_UNKNOWN, NEXO_INSTANCE_LOCK_STALE_RECOVERY_REQUIRED y NEXO_INSTANCE_LOCK_ACQUISITION_TIMEOUT. No son todavía API pública definitiva.

D2 sigue ABIERTO hasta documentar grafo de llamadas repair/runtime, decidir el único dueño del lock en el flujo Chronicle padre/hijo y definir pruebas de release incierto/no-bypass. Runtime, tests y workflows SIN CAMBIOS. Estado canónico: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.


# CHECKPOINT — ENTRYPOINTS Y DUEÑO DE ADMISIÓN (2026-10-23)

Se documentó el call graph actual y la frontera recomendada por entrypoint en sección 15 del contrato. Decisión de diseño recomendada: en Chronicle CLI, el proceso que ejecuta runNexoChronicleAppend (el child actual) es el único dueño del lock raíz; no adquirirlo también en un padre ni transportar deadlines monotónicos absolutos por IPC. Para consultas/previews, el comando se envuelve en la API de instancia; helpers internos reciben contexto admitido. Las funciones de reparación mantienen acceso a stores, pero la integración runtime está actualmente bloqueada por NEXO_M0_OPTION_A_EFFECT_EXCLUDED; no reactivarla.

D2 sigue ABIERTO hasta completar matriz de callers indirectos y pruebas de lock/release/no-bypass. No se ha implementado runtime. Estado canónico sin cambios: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.



# CHECKPOINT — CONTRATO DE RESULTADOS DE ADMISIÓN (2026-10-23)

Se añadió la sección 16 al contrato de raíz de instancia: precedencia entre resultado de negocio y admisión; semántica de liberación incierta; códigos candidatos internos; reglas de no repetición automática; matriz de pruebas de contención, owner corrupto/stale, release failure, no-bypass y exclusión de repair/runtime. Los códigos y la forma interna siguen siendo propuestas, no API pública definitiva.

D2 sigue ABIERTO: falta cotejar consumidores de resultados, convertir la matriz en pruebas y completar el inventario reproducible de callers indirectos/no-bypass. D1 también ABIERTO: el barrido remoto previo no equivale a búsqueda exhaustiva en checkout local. No se cambiaron runtime, tests ni workflows. Estado canónico: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.

Fuente: [Contrato de raíz de instancia y plan de migración](BUILD/NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md).



# CHECKPOINT — COMPATIBILIDAD DE RESULTADOS Y CALLERS INDIRECTOS (2026-10-23)

Se añadió la sección 17 del contrato tras leer los resultados existentes de continuity queries, Chronicle append, continuity-service, API de aplicación, chronicle-effect, owner-backed-runtime y los módulos repair/runtime. Se documenta que las consultas tienen estados de negocio propios (`loaded/not_found/blocked`), Chronicle preserva `completed/blocked/conflict/unknown/observed/invalid` y el gate de repair runtime devuelve `NEXO_M0_OPTION_A_EFFECT_EXCLUDED`. El wrapper futuro no debe borrar incertidumbre ni convertir admisión en autorización.

La pasada redujo riesgo de incompatibilidad, pero no completa la matriz: falta rastreo reproducible de todos los callers de factories/owners/adapters y test de no-bypass. D1 y D2 continúan ABIERTOS. No se cambiaron runtime, tests ni workflows. Estado canónico: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.



# CHECKPOINT — MATRIZ DE CALLERS Y NUEVA ENTRADA DIRECTA (2026-10-23)

La sección 18 del contrato registra una matriz reproducible a partir del árbol Git recursivo de la rama (`truncated=false`, tree SHA `cbf0a28c4c31ee1c0be55ad40f76e361d6152893`, 3,019 entradas, 188 ficheros JS/MJS/CJS). Hallazgo importante: `scripts/assistants.mjs` abre `openNexoContinuityOwner` directamente, registra misiones y persiste Continuity, learning memory y estado de entorno. Migrar únicamente los CLIs `nexo` no bastaría. El flujo compuesto no es una transacción entre ficheros.

La matriz cubre CLI/status/preview, Chronicle append, application API, mission request preview, assistants, continuidad facade/service, stores, Chronicle adapter, owner-backed runtime, runtime/simulation adapter, repair helpers y el gate de repair. El inventario es más amplio pero todavía no prueba cierre semántico exhaustivo de los 188 ficheros ni todos los imports dinámicos/reexports.

D1 y D2 continúan ABIERTOS. Próximo: rastrear imports de `nexo-continuity.mjs`, owner constructor, APIs con rutas y adaptadores/runtime; resolver explícitamente el destino de `scripts/assistants.mjs`; diseñar test de arquitectura/no-bypass y terminar el protocolo de migración. Runtime, tests y workflows sin cambios. Estado canónico: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.



# CHECKPOINT — FRONTERA ASSISTANTS / LÚMINA Y NO-BYPASS (2026-10-23)

La sección 19 registra que `scripts/assistants.mjs` configura de forma independiente `NEXO_STATE_PATH`, `NEXO_LUMINA_MEMORY_PATH` y `NEXO_CONTINUITY_PATH` (blob `d31c6dba86159ee0403f0cc1c236b89863e4d5cb`, líneas 19–25 y 47–54). La recomendación es tratarlo como integración compuesta Lúmina+Nexo: no mover automáticamente world-state ni memoria Lúmina al root Nexo, no declarar transacción entre archivos y definir qué suboperación Nexo queda bajo admisión. No se implementó.

Las búsquedas de código del conector devolvieron cero resultados para símbolos que sí existen en fuentes revisadas; esto es limitación de búsqueda, no ausencia de callers. D1 sigue OPEN hasta cierre reproducible del call graph y prueba de arquitectura/no-bypass. D2 sigue OPEN hasta contrato, compatibilidad y pruebas de lock. Runtime/tests/workflows sin cambios. Estado canónico: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.


# CHECKPOINT — ALCANCE REAL DEL TEST DE ARQUITECTURA (2026-10-23)

Lectura directa de `tests/nexo/entrypoint.test.mjs` (blob `ff1bd2e9d292e21e00049b354249aee684837bbc`) confirma que ya existe un guard estático de imports/reexports, pero solo parte de `scripts/nexo.mjs` y `scripts/nexo-chronicle-session.mjs`. Comprueba la API estrecha y evita acoplamiento transitivo con el runtime de compatibilidad/Lúmina; no exige raíz canónica ni bloquea APIs de rutas independientes. De hecho, sus assertions actuales fijan `--continuity` y `--chronicle` como entradas aceptadas.

`tests/nexo/assistants-runtime-cli.test.mjs` (blob `2c4ffb83e3bb849ac35ec381b268ef4f74a13225`) confirma la exclusión conductual de repair (`NEXO_M0_OPTION_A_EFFECT_EXCLUDED`), pero también configura explícitamente los tres paths independientes; no demuestra admisión por root. `scripts/nexo.mjs` delega Chronicle al proceso hijo mediante `spawnSync`, por lo que ese hijo debe ser el único dueño de la futura admisión.

Corrección precisa del estado previo: sí hay guard de arquitectura parcial; falta el guard distinto de root/no-bypass, con lista completa de entradas productivas y contrato separado para `scripts/assistants.mjs` (integración compuesta Nexo+Lúmina). No se cambiaron runtime/tests/workflows. D1/D2 OPEN; M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.


# CHECKPOINT — D3: CONTRATO PÚBLICO DE INSTANCIA Y FRONTERA ASSISTANTS (2026-10-23)

Se propuso el contexto único de instancia: raíz explícita y validada; paths Chronicle/Continuity derivados internamente; contexto de admisión no falsificable por un booleano; operaciones completas dentro de una frontera común; helpers sin reentrada. CLI inicial recomendada: `--root`, sin env override, raíz existente obligatoria y sin bootstrap implícito. Chronicle pasa solo la raíz al child, que es dueño del lock.

Se fijó propuesta explícita para `scripts/assistants.mjs`: integración compuesta; world-state y memoria Lúmina quedan fuera de la raíz Nexo en esta fase; solo la suboperación Continuity puede entrar a través de la API de instancia. No se promete atomicidad entre ficheros y `NEXO_CONTINUITY_PATH` no será override productivo del modo root. La exclusión `NEXO_M0_OPTION_A_EFFECT_EXCLUDED` permanece intacta.

Se añadieron gates de inventario, API, lock, no-bypass, concurrencia, migración, seguridad y CI al contrato. Esto avanza el diseño pero no cierra D1/D2/D3: faltan cierre reproducible de callers, semántica probada de lock/canonicalización y decisión de compatibilidad de assistants. Runtime, tests y workflows sin cambios. Estado canónico: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.


# CHECKPOINT — HECHOS DE LOCK DE LOS STORES (2026-10-23)

La lectura directa confirma que loadCurrent() en ambos stores lee/clona sin adquirir lock per-store; openNexoContinuityOwner() puede leer, inicializar solo si está permitido y releer. La admisión raíz debe cubrir desde antes de la primera lectura, incluidas consultas. Chronicle y Continuity tienen locks duplicados con diferencias en release; conservarlos inicialmente. performance.now() es local al proceso: el child Chronicle debe crear su propio deadline a partir de una duración. Las lecturas normales no deben activar inicialización vacía ni proyección legacy. Repair sigue excluido por NEXO_M0_OPTION_A_EFFECT_EXCLUDED. Se documentaron pruebas de admisión antes de loadCurrent, no reentrada, release incierto, propiedad única del child y ausencia de inicialización implícita. D1/D2/D3 OPEN; runtime/tests/workflows sin cambios; estado canónico sin cambios.


# CHECKPOINT — MATRIZ DE FRONTERAS Y CANONICALIZACIÓN (2026-10-23)

Se registró una matriz con SHA de los entrypoints CLI, child Chronicle, append de aplicación, queries, export de Continuity, assistants y factories de stores. Hallazgos: el CLI principal usa API orientada a rutas; el child llama al append; append construye los dos stores y abre owner directamente; las queries construyen stores por ruta; assistants abre owner a través del wrapper de compatibilidad. Son fronteras directas verificadas, no prueba aún de todos los callers indirectos.

Decisión propuesta de canonicalización: raíz existente y directorio obligatorio; realpath antes de derivar filenames fijos; aliases por symlink convergen a la misma ruta canónica; rutas legacy independientes se rechazan en modo root; lectura normal no crea stores ni snapshots; lock reservado con estado desconocido/corrupto falla cerrado y nunca se borra automáticamente. Limitaciones explícitas: no se afirma protección contra procesos locales hostiles, TOCTOU, aliases de montaje, hardlinks o filesystem de red.

El buscador de código devuelve cero incluso para símbolos conocidos existentes, por lo que sus resultados negativos no sirven para probar ausencia. D1 sigue OPEN hasta cerrar callers indirectos, scripts de package y procesos hijo. D2/D3 OPEN. Runtime/tests/workflows sin cambios; estado canónico sin cambios.


# CHECKPOINT — PACKAGE ENTRYPOINTS Y REPAIR (2026-10-23)

El package manifest expone `nexo` (`node scripts/nexo.mjs`) y `assistants` (`node scripts/assistants.mjs`) como comandos de producción. Su script de test ejecuta una suite serial amplia con pruebas de bootstrap, stores, runtime, entrypoints, Continuity, crash cuts de repair y Open Loops. Estos comandos quedan incluidos en el inventario de entrypoints.

`nexo-runtime-session.mjs` mantiene el gate `NEXO_M0_OPTION_A_EFFECT_EXCLUDED`. Los módulos dedicados de repair conservan rutas capaces de persistir estado del entorno; se clasifican como herramientas internas/bloqueadas, no como operaciones de instancia autorizadas automáticamente. Root admission no autoriza repair. D1/D2/D3 siguen abiertos; sin cambios en runtime ni tests.


# CHECKPOINT — EXISTING TEST CONTRACTS AND FALSE FRIEND (2026-10-23)

`src/nexo/application/index.mjs` expone un API estrecho, pero las consultas persistentes aún son orientadas a rutas. `tests/nexo/entrypoint.test.mjs` recorre imports/reexports y protege aislamiento arquitectónico; también verifica append, replay, status y plan. Acepta explícitamente `--continuity`/`--chronicle`, por lo que no prueba admisión por raíz ni ausencia de bypass. La migración debe ampliar este guard y preservar sus invariantes: replay no redispatcha; status/plan no mutan bytes; previews tienen `persisted:false` y `dispatchAttempted:false`; autorización sigue `NOT_EVALUATED`; append conserva su operación Chronicle permitida.

`tests/nexo/root-bootstrap-protocol.test.mjs` verifica un vector de firma P-256 y rechazos de mensaje/firma alterados; no prueba raíces de filesystem ni locks. No contarlo como evidencia de root admission. Los parsers actuales aún no aceptan `--root`; el padre reenvía argumentos al child, que acepta rutas independientes. Debe diseñarse el modo root-only y el rechazo de opciones mezcladas/duplicadas antes de abrir stores. No se ejecutaron tests en este pase; solo lectura de fuentes y documentación.


# CHECKPOINT — TRAZA CLI Y PROCESOS HIJOS (2026-10-23)

`scripts/nexo.mjs` ejecuta consultas/previews dentro del proceso, pero delega Chronicle append mediante `spawnSync` a `scripts/nexo-chronicle-session.mjs`, reenviando argumentos. En append, el child debe ser el único dueño del lock de raíz; consultas/previews también requieren admisión antes de leer snapshots. El parser child aún acepta rutas independientes y no `--root`.

La suite de entrypoint invoca status, plan, misión y preview con `--continuity`, y append/replay con rutas independientes de Continuity y Chronicle. La migración debe probar cada familia de comandos con root, rechazar combinaciones/duplicados antes de abrir stores y conservar envelopes y garantías de no mutación.

`assistants` es un comando compuesto separado: usa `NEXO_STATE_PATH`, `NEXO_LUMINA_MEMORY_PATH`, `NEXO_CONTINUITY_PATH`, abre Continuity vía `nexo-continuity.mjs` y contiene `--nexo-repair-once`. No declararlo root-managed hasta enrutar Continuity por una operación de instancia explícita. Simulación y memoria Lúmina permanecen fuera de la raíz Nexo. Repair sigue excluido por `NEXO_M0_OPTION_A_EFFECT_EXCLUDED`; root admission no concede permiso de repair. Inspección documental solamente; no se ejecutaron tests ni se cambiaron archivos runtime/tests/workflows.

## Actualización NCS — 2026-10-23 — CLI y contratos de resultado

**Estado:** diseño de raíz de instancia sigue OPEN. D1/D2/D3 no están cerrados. No se modificó runtime, tests ni workflows; no se ejecutaron pruebas en esta revisión.

Se inspeccionaron directamente `scripts/nexo.mjs`, `scripts/nexo-chronicle-session.mjs`, `src/nexo/application/index.mjs`, `src/nexo/application/chronicle-append.mjs`, `package.json` y `tests/nexo/entrypoint.test.mjs`.

Hallazgos que deben condicionar la implementación:
- Comandos actuales: `status`, `mission-status`, `mission-plan`, `mission-draft-preview`, `mission-request-preview`, `chronicle-append`. El contrato actual usa rutas heredadas; `--root` aún no existe.
- Consultas/vistas previas operan en el proceso principal. Chronicle append se delega con `spawnSync` a `nexo-chronicle-session.mjs`; el hijo debe poseer el root admission lock para append y el padre no debe mantener el mismo lock.
- La API de aplicación es estrecha (siete casos de uso concretos), no un despachador genérico.
- Las pruebas de entrada protegen exportaciones, imports estáticos y compatibilidad de varios resultados; no demuestran todavía root admission, bloqueo global ni rechazo de rutas mixtas. La prueba de bootstrap con nombre similar cubre vectores P-256, no filesystem locks.
- Preservar `authorization: NOT_EVALUATED`, `dispatchAttempted:false` en bloqueos pre-despacho, salidas JSON sanitizadas y distinción entre resultado de negocio y resultado de admisión.
- Las pruebas negativas propuestas están registradas en `BUILD/NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md`.

**Próximo paso:** cerrar la matriz exacta de resultados/códigos de salida y el inventario de bypasses (incluyendo `assistants.mjs`, reexportaciones, importaciones dinámicas y creación de procesos hijos). Después cerrar D1/D2/D3 en diseño. No comenzar cambios de runtime antes de esas puertas.


### Caller adicional confirmado — `assistants.mjs` (2026-10-23)

La auditoría directa confirma que `scripts/assistants.mjs` abre Continuity por `openNexoContinuityOwner`, registra una misión, escribe memoria Lúmina y persiste el estado del mundo mediante rutas configurables por variables de entorno. Es una vía de persistencia separada de la CLI estrecha `nexo`; no debe declararse root-managed sin una decisión e integración explícitas. El gate de reparación sigue devolviendo `NEXO_M0_OPTION_A_EFFECT_EXCLUDED`, pero eso no elimina los otros efectos del comando.

**Consecuencia:** D1 sigue OPEN hasta inventariar todos los callers/bypasses. No envolver todo `assistants` en un lock por intuición; decidir primero alcance y límites multi-store. Estado de raíz legítima y autorización no cambia.


### Hallazgo de store: lecturas no bloqueadas (2026-10-23)

Los métodos `loadCurrent()` de Continuity y Chronicle leen el documento sin adquirir los locks de mutación. Las consultas de aplicación usan directamente esas lecturas. Por tanto, la admisión de instancia debe rodear cada operación completa en la frontera superior, antes de la primera lectura persistida; no basta con añadir un lock a las escrituras. Evitar adquisición recursiva dentro de helpers y mantener los locks de stores como capa distinta hasta probar compatibilidad. D2 sigue OPEN.


### Segundo caller de Continuity confirmado — `scripts/simulate.mjs` (2026-10-23)

El comando `simulate` también abre `openNexoContinuityOwner` con `.nexo-continuity.json`, `legacyMemory` y posible inicialización, además de persistir por separado el estado del mundo. Su lock local protege el world state y tiene semántica de recuperación distinta; no es un root lock. D1 debe decidir explícitamente si `simulate` se excluye de operaciones Nexo o se integra mediante API de instancia. D1 sigue OPEN.


### Candidato de diseño D1 (pendiente, no implementado)

Recomendación: desacoplar `simulate` de Continuity para que no inicialice Nexo incidentalmente; mantener `assistants` como generador de misión candidata, pero canalizar lectura/escritura de Continuity mediante API de instancia, con revisión condicional y sin mantener root lock durante análisis Lúmina. No mezclar world state ni memoria Lúmina con la raíz. Esto sigue siendo propuesta; D1/D2/D3 continúan OPEN.


### Migración implícita confirmada (2026-10-23)

La prueba `tests/nexo/continuity-migration.test.mjs` confirma que `openNexoContinuityOwner({ legacyMemory })` puede migrar memoria legacy al store canónico. Por eso `simulate` y `assistants` pueden causar bootstrap/migración incidental al abrir Continuity. La migración debe ser explícita y pasar por admisión. `nexo-repair-entrypoint.mjs` es helper importable, no CLI; el gate productivo de reparación sigue bloqueado por `NEXO_M0_OPTION_A_EFFECT_EXCLUDED`.


### Matriz de errores CLI completada como documentación (2026-10-23)

El contrato ahora registra los códigos exactos de parseo por comando y los errores de la sesión hija Chronicle, además de la diferencia entre error de parseo, resultado semántico `not_found`, fallo de admisión y fallo de inicio del proceso hijo. Sigue siendo documentación de compatibilidad; no se ha implementado `--root` ni se han ejecutado pruebas.


### Bypass adicional: sesión Chronicle ejecutable directamente

`scripts/nexo-chronicle-session.mjs` tiene guardia de ejecución directa y acepta rutas `--continuity`/`--chronicle` más flags de inicialización. Por tanto, no basta con proteger el padre `scripts/nexo.mjs`: el hijo debe exigir `--root`, derivar rutas internas y adquirir el root lock antes de cualquier lectura. D1/D3 siguen OPEN.


### Matriz de no-bypass de producción documentada

El contrato identifica ocho superficies: CLI principal, hijo Chronicle ejecutable directamente, `assistants`, `simulate`, API pública de aplicación path-based, reexport de continuidad, fábricas de store y helpers de reparación. Se definió condición verificable para D1: grafo de callers completo, rutas path-based fuera de la API de producción y pruebas arquitectónicas que incluyan el hijo directo y los flujos legacy. D1 permanece OPEN hasta cumplirlo.


### Hueco D3: symlink de store puede escapar de la raíz

Canonicalizar la raíz no evita que un nombre reservado como `continuity.json` sea un symlink hacia fuera. D3 debe decidir y probar que los stores existentes sean archivos regulares y no symlinks, y que el lock de raíz no sea un symlink/objeto inesperado. Esto no afirma resistencia a TOCTOU hostil. D3 sigue OPEN.


### Candidato D2: root lock como directorio reservado

La recomendación concreta es `<root>/.nexo-instance.lock/` creado por `mkdir` atómico, con `owner.json` que contenga solo PID, token y marca temporal. Owner corrupto/desconocido y lock stale fallan cerrados; nunca se borra stale automáticamente; la liberación exige comprobar el token. Sigue pendiente de aprobación/pruebas, D2 OPEN.


### D2 lock candidate refinements

Se documentó como candidato (no aprobado) un presupuesto relativo de 2000 ms, polling de 10 ms, stale tras 60 s + PID no vivo, sin borrado automático, lectura limitada de owner y una sola limpieza adicional en liberación con cuarentena local si persiste incertidumbre. D2 sigue OPEN hasta pruebas reales de concurrencia/fallos.


### Censo estático externo parcial (2026-10-23)

Snapshot de árbol no truncado: `6c5ad80d49bb592f0d6d1f5e6ab161d489731241` (3.019 entradas, 188 JS/MJS/CJS). Se revisaron los 13 scripts y los 45 archivos JS/MJS/CJS de `src/` fuera de `src/nexo/`. Los callers directos externos encontrados se concentran en `nexo.mjs`, el hijo Chronicle, `simulate.mjs`, `assistants.mjs` y el reexport `nexo-continuity.mjs`; `src/assistants/memory.js` contiene datos legacy en memoria, no apertura directa de stores. Esto no cierra D1: falta un allowlist arquitectónico probado y revisar todos los módulos internos path-based.


### D2: decisión de lock primitivo todavía abierta

Se identificó una tensión explícita: conservar los locks actuales porque no son equivalentes versus evitar una tercera implementación duplicada. La recomendación es preparar caracterización/regresión de ambos y comparar una primitiva compartida con adaptadores; no refactorizar ni duplicar sin decisión explícita. D2 sigue OPEN.


### Caracterización comparativa de locks de stores registrada

Se documentó una matriz basada en `continuity-store.test.mjs` y `chronicle-store.test.mjs`: esquema owner distinto, stale/corrupt fail-closed, timeout estructurado, release retry/quarantine diferente y lecturas sin lock. Antes de elegir primitiva compartida, caracterizar resultados exactos y bytes persistidos. D2 sigue OPEN.


### Censo de referencias Nexo en aplicación ampliado — 2026-10-23

Se revisaron los 34 módulos de `src/nexo/`, complementando los 13 scripts y 45 archivos JS/MJS/CJS de `src/` fuera de `src/nexo/`. El inventario clasifica ocho grupos: CLI principal, hijo Chronicle directo, API de aplicación path-based, servicios/stores filesystem, owner/runtime en memoria, adaptadores/efectos, memoria legacy y comandos compuestos, y módulos de pueblo/aldea/mundo/vendor visual.

Hallazgo clave: los módulos de pueblo/aldea y los entrypoints visuales no muestran apertura directa de stores Nexo; `src/assistants/memory.js` mantiene datos `memory.nexo` en memoria, pero los callers externos de persistencia siguen siendo `assistants.mjs`, `simulate.mjs`, el hijo Chronicle y la CLI principal. Dentro de Nexo, `application/**`, `continuity-service.mjs` y las fábricas de store aún aceptan rutas directas. El censo define puntos conocidos, pero no prueba no-bypass hasta añadir un allowlist de imports/callers de producción y tests arquitectónicos.

El blob `src/three.core.js` existe (1.403.455 bytes); el fetch textual vacío no significa archivo ausente. Se excluyen vendor Three.js y coincidencias léxicas como `transmission` de las referencias Nexo. Censo ampliado solo documental; D1/D2/D3 siguen OPEN; sin cambios de runtime/tests/workflows ni ejecución de pruebas.


### Artefacto de censo completo preservado como archivo independiente — 2026-10-23

Para que el inventario no dependa solo de este resumen ni de un chat, se creó `RESEARCH/NCS_M0_NEXO_SOURCE_REFERENCE_CENSUS_2026-10-23.md`. Incluye rutas, blob SHA, tamaños y clasificación de las **13 entradas de `scripts/`, 34 módulos de `src/nexo/` y 45 archivos JS/MJS/CJS de `src/` fuera de `src/nexo/`** (92 rutas). Snapshot del árbol: commit `f105a3a6b88c372d22aed49d29ea56d2d17ade78`; árbol completo, no truncado. El archivo distingue explícitamente el censo de aplicación de los 188 archivos JS totales: no afirma que tests/tooling/fixtures hayan sido auditados como grafo completo.

Enlace: https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/RESEARCH/NCS_M0_NEXO_SOURCE_REFERENCE_CENSUS_2026-10-23.md

**Siguiente trabajo:** convertir el censo en allowlist verificable del grafo de callers/imports productivos. No repetir la revisión de los 92 archivos salvo que cambie el snapshot o aparezca evidencia concreta de omisión. D1/D2/D3 siguen OPEN; sin cambios de runtime/tests/workflows ni pruebas ejecutadas.


### Allowlist de callers productivos — borrador D1 preservado (2026-10-23)

Se creó `RESEARCH/NCS_M0_PRODUCTION_CALLER_ALLOWLIST_DRAFT_2026-10-23.md`, que convierte el censo en una propuesta de frontera: entrypoints de producción, API de instancia deseada, primitivas path-based internas, tests permitidos, grafo conocido y reglas para un test arquitectónico. También se revisaron los imports directos de los 45 tests Nexo y 50 tests fuera de `tests/nexo/`; estos últimos no mostraron imports directos de stores/API de Continuity/Chronicle. `package.json` declara como comandos de producción `nexo`, `assistants` y `simulate`; la sesión hija Chronicle sigue siendo invocable directamente aunque no sea script npm.

**Esto no cierra D1:** falta una prueba arquitectónica ejecutable que recorra imports/reexports transitivos, identifique ejecución directa y cubra `spawn`/imports dinámicos, y que falle con fixtures de bypass. No se modificó runtime/tests/workflows ni se ejecutaron pruebas.

Enlace: https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/RESEARCH/NCS_M0_PRODUCTION_CALLER_ALLOWLIST_DRAFT_2026-10-23.md


### Extensión de importaciones estáticas: 188 archivos JS/MJS/CJS (2026-10-23)

Se amplió el censo para cubrir también los 45 tests `tests/nexo/**`, los 50 tests restantes y `functions/api/capture.js`, además de los 92 archivos de aplicación ya inventariados. Los tests Nexo importan internals deliberadamente y deben estar segregados del allowlist productivo; los 50 tests fuera de `tests/nexo/` no mostraron imports directos a stores/API path-based. `package.json` confirma tres comandos productivos (`nexo`, `assistants`, `simulate`); la sesión Chronicle hija es una superficie adicional por ejecución directa.

Esto completa la revisión de imports estáticos conocidos del conjunto de 188 archivos, pero **no** prueba ausencia de imports dinámicos/computados ni cierra el grafo de seguridad. El siguiente paso sigue siendo el test arquitectónico negativo descrito en el borrador de allowlist. No se ejecutaron pruebas.


### Escaneo de imports dinámicos y procesos hijos en aplicación (2026-10-23)

Se inspeccionaron los 13 scripts, 34 módulos `src/nexo/**` y 45 módulos `src/**` externos a Nexo buscando `import(...)`, `require`, `createRequire`, `eval`, `Function`, procesos hijos y guardas directas. Único proceso hijo productivo observado: `scripts/nexo.mjs` → `spawnSync` de `nexo-chronicle-session.mjs`. Únicos guards directos relevantes: `nexo.mjs`, `nexo-chronicle-session.mjs`, `simulate.mjs`. No se encontraron imports dinámicos/require/eval en scripts ni en `src/nexo/**`; el único import dinámico fuera de Nexo está en `src/three-remote.js` para cargar Three.js.

Esto reduce el alcance de mecanismos dinámicos conocidos en aplicación, pero no reemplaza una prueba arquitectónica que proteja el grafo transitivo contra cambios futuros. El resultado está registrado en el borrador de allowlist. D1 sigue OPEN; sin tests ejecutados.


### Imports dinámicos de tests clasificados como TEST_ONLY (2026-10-23)

Se clasificaron los imports dinámicos y procesos hijos de tests: los workers/CLI están en `tests/nexo/**`; el único import con URL de entorno para cargar un módulo de store está en `tests/nexo/continuity-store.test.mjs` y es un harness de prueba; imports dinámicos de memoria/society/fs pertenecen a tests. No se encontró un import dinámico de store en código de aplicación. `src/three-remote.js` usa `import(url)` exclusivamente para Three.js. La separación de tests y producción queda registrada en el allowlist borrador; D1 sigue OPEN hasta que exista la prueba arquitectónica ejecutable.


### Conflicto de secuencia D1 documentado (2026-10-23)

Se detectó un ciclo en las instrucciones previas: D1 exige un test arquitectónico ya implementado para cerrar, pero a la vez se prohíbe modificar tests hasta cerrar D1/D2/D3. Se documentó en el contrato y el allowlist una recomendación para separar `D1-DESIGN` (inventario, tratamientos, allowlist y test spec completos) de `D1-IMPLEMENTATION` (test implementado/ejecutado después de cerrar todas las puertas de diseño). No se cambia el estado a cerrado ni se implementan tests; falta aceptar/revisar esta separación. D1/D2/D3 siguen OPEN.


### Hallazgo de cobertura: 17 tests Nexo no listados en `npm test` (2026-10-23)

Comparación estática de `package.json` contra el árbol: existen 44 archivos `tests/nexo/*.test.mjs`; el script `test` invoca 27 y omite explícitamente 17, listados en `RESEARCH/NCS_M0_PRODUCTION_CALLER_ALLOWLIST_DRAFT_2026-10-23.md`. No se declara automáticamente que sea un defecto: hay que determinar por prueba omitida si la exclusión es intencional. La futura prueba arquitectónica de D1 deberá estar conectada explícitamente a la verificación requerida; no bastará con que exista como archivo.


### Punto de recuperación tras interrupciones (2026-10-23)

El trabajo se detuvo durante el censo de referencias/callers de Nexo y la sincronización de documentación. Último punto: matriz de fronteras de producción añadida al contrato de raíz de instancia; incluye CLI principal, hijo Chronicle ejecutable directamente, `assistants`, `simulate`, API de aplicación, fábricas path-based y helpers repair. La sesión hija Chronicle es un bypass real de la frontera del padre; `loadCurrent()` no adquiere locks; `simulate`/`assistants` pueden abrir o migrar Continuity incidentalmente. No se modificó runtime/tests/workflows ni se ejecutaron pruebas.

El handoff `NEXO_NCS/BUILD/NCS_MASTER_HANDOFF_NEXT_CHAT_2026-10-23_OPEN_LOOPS.md` contiene el punto de recuperación detallado y las instrucciones de continuidad. D1/D2/D3 siguen OPEN; M0 incompleto; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`. Próximo paso: recuperar/verificar el censo completo, resolver la recomendación pendiente de separar D1-DESIGN de D1-IMPLEMENTATION, y no reiniciar investigaciones antiguas.


### Reconciliación D1 de callers y alcance de admisión (2026-10-23)

Se creó el informe documental [NCS_M0_D1_CALLER_RECONCILIATION_AND_LOCK_SCOPE_2026-10-23.md](BUILD/NCS_M0_D1_CALLER_RECONCILIATION_AND_LOCK_SCOPE_2026-10-23.md), commit `254cd885637576ef997a5a389d65a6b645ab3f62`. Consolida la matriz de CLI padre/hijo, APIs de aplicación, factories/owner, `assistants`, `simulate`, repair y tests; registra blobs de fuentes inspeccionadas, alcance de la sección crítica, especificación mínima de test arquitectónico y orden de trabajo D1/D2/D3.

Hallazgo adicional confirmado en fuente: `assistants.mjs` carga estado del mundo, abre Continuity con `legacyMemory`, registra misión, escribe memoria Lúmina y después persiste estado del mundo; no hay atomicidad conjunta. `simulate.mjs` mantiene un lock separado para world state con recuperación stale distinta y puede abrir/inicializar Continuity. Se recomienda excluir simulación de la persistencia ordinaria de Nexo hasta definir una operación explícita; no reutilizar su lock como admisión de instancia.

Estado sin cambio: D1/D2/D3 OPEN; M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP. Esta revisión fue documental: sin cambios de runtime/tests/workflows y sin ejecución de tests/CI. El censo de callers sigue siendo parcial hasta cerrar el grafo con una prueba arquitectónica.


### Matriz D0/D2/D3 de decisiones preparada — 2026-10-23

Se creó [NCS_M0_D0_D2_D3_DESIGN_DECISION_MATRIX_2026-10-23.md](BUILD/NCS_M0_D0_D2_D3_DESIGN_DECISION_MATRIX_2026-10-23.md), commit documental `f352f7019b045d663bc8748d5173107827923f05`. Reduce las decisiones abiertas a contratos y criterios verificables: interfaz/precedencia de raíz, bootstrap, symlinks/alias, migración legacy, tratamiento de `simulate` y `assistants`, frontera path-based, alcance/orden del lock, errores de lock, proceso hijo Chronicle, cutover/rollback y límites de garantía.

La matriz separa hechos observados de recomendaciones y decisiones que corresponden al propietario. **No se considera aprobación de ninguna subdecisión**; en particular, separar `D1-DESIGN` de `D1-IMPLEMENTATION` sigue pendiente. No se modificó runtime/tests/workflows ni se ejecutaron tests/CI. D0/D1/D2/D3 siguen OPEN; M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.


### Caracterización estática de locks — 2026-10-23

La matriz [NCS_M0_D0_D2_D3_DESIGN_DECISION_MATRIX_2026-10-23.md](BUILD/NCS_M0_D0_D2_D3_DESIGN_DECISION_MATRIX_2026-10-23.md) fue ampliada con la lectura directa de `continuity-store.mjs` y `chronicle-store.mjs`. Confirmado: ambos usan lock por-store, token y fail-closed para estado incierto; no son intercambiables. Continuity registra fallos persistentes de release, reintenta una vez y puede informar `released_after_retry`; Chronicle devuelve fallo tras un intento y no presenta el mismo registro persistente. El test de bootstrap existente es solo vector software, no raíz legítima ni integración hardware.

Esto refuerza la recomendación de no unificar los locks por extracción mecánica y diseñar admisión raíz como contrato separado. Análisis estático únicamente: no se ejecutaron tests/CI ni se modificó runtime/tests/workflows. D0/D1/D2/D3 OPEN; M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.


### Revalidación exacta de callers del wrapper Continuity — 2026-10-23

Se actualizó el ledger D1 tras consultar de nuevo el árbol exacto de ncs-clean-architecture (`fc546b0e998abcecafb44ead2b2ae9dd1222d539`, `truncated=false`, 2.982 entradas). El scan de `scripts/nexo-continuity.mjs` confirma dos callers de producción en el repositorio: `scripts/assistants.mjs` y `scripts/simulate.mjs`. La ruta de Chronicle es independiente: `scripts/nexo.mjs` lanza el hijo ejecutable `scripts/nexo-chronicle-session.mjs`; el hijo llama a la API pública de append; `chronicle-append.mjs` crea ambas factories path-based; `continuity-queries.mjs` accede directamente a Continuity.

Documento actualizado: `NEXO_NCS/BUILD/NCS_M0_D1_CALLER_LEDGER_AND_ARCHITECTURE_TEST_SPEC_2026-10-23.md`, commit `6512851d57f785c3e056e6c7774d4c4e22eb244d`, blob `93020e104345a9794ab5d70ade09323622b85371`. Handoff actualizado: `NEXO_NCS/BUILD/NCS_MASTER_HANDOFF_NEXT_CHAT_2026-10-23_OPEN_LOOPS.md`, commit `edc0021ca754453bb67db9502238ba7053821308`, blob `d788d7d88fbe556313d0f5bd5fe2050e112f3411`.

Este scan cierra únicamente la pregunta estrecha de imports actuales del wrapper dentro de los archivos de producción inspeccionados. No prueba ausencia de consumidores externos, carga dinámica/computada ni otros bypasses path-based. D1-DESIGN sigue OPEN; no se modificó runtime/tests/workflows y no se ejecutaron tests/CI. Estado canónico: M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.

### Paquete de decisión del propietario D0/D1 — 2026-10-23

Nuevo documento: `NEXO_NCS/BUILD/NCS_M0_OWNER_DECISION_PACKET_D0_D1_SEQUENCE_2026-10-23.md`.
Commit de creación: `5f9aa9e75864145b13bafdc271131662fadfa7b6`.
URL: https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_OWNER_DECISION_PACKET_D0_D1_SEQUENCE_2026-10-23.md

Consolida, sin convertirlas en decisiones aprobadas, las cuatro subdecisiones D0 (interfaz/root, bootstrap, alias/symlinks, legacy/migración), la recomendación D1-S0 de separar diseño e implementación, y disposiciones propuestas para CLI, hijo Chronicle, queries, factories, assistants, simulate y repair. Distingue hechos de fuente, recomendación, riesgo y evidencia de cierre.

El paquete es documental. Runtime/tests/workflows sin cambios; tests/CI no ejecutados. M0 INCOMPLETO; D0/D1/D2/D3 OPEN; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP. La instrucción general de continuar no se interpreta como aprobación de las decisiones de diseño.

### Reconciliación contractual D2/D3 — 2026-10-23

Nuevo documento: `NEXO_NCS/BUILD/NCS_M0_D2_D3_CONTRACT_GAP_RECONCILIATION_2026-10-23.md`.
Commit de creación: `9b483a083c2c2b0bfd645caf9e5e77d3572826ef`.
URL: https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_D2_D3_CONTRACT_GAP_RECONCILIATION_2026-10-23.md

El análisis separa cinco temas D2: alcance de snapshots, exclusiones constitucionales, ownership de admisión del hijo Chronicle, lock raíz independiente vs primitiva compartida, y stale/timeout/release incierto. Para D3 concreta inventario por instalación, dry-run, copia/verificación, cutover explícito, rollback cuando el destino ya recibió escrituras y política de symlinks en stores internos.

Se mantiene la distinción: admisión no es autoridad; lock no es cuota de heap/disco; PID no es identidad criptográfica; rollback no puede copiar hacia atrás ni fusionar automáticamente datos posteriores al cutover. D2/D3 OPEN; D0/D1 OPEN; M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos STOP. Documento solo analítico: runtime/tests/workflows sin cambios; tests/CI no ejecutados.

### Cross-check contractual D0/D1/D2/D3 — 2026-10-23

Nuevo documento: `NEXO_NCS/BUILD/NCS_M0_D0_D1_D2_D3_CROSS_CONTRACT_CHECKPOINT_2026-10-23.md`.
Commit de creación: `8eb093131b8e4395cae95303e519691463fef31f`.
URL: https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_D0_D1_D2_D3_CROSS_CONTRACT_CHECKPOINT_2026-10-23.md

El cross-check no encontró contradicciones inevitables entre las propuestas escritas, pero sí añadió un hueco concreto en D3: los writers legacy actuales no adquieren el nuevo lock de instancia. La copia puede quedar obsoleta si siguen escribiendo durante migración. Propuesta (pendiente): quiescencia explícita de writers legacy, huellas de origen antes/después de copiar y abortar cutover si la fuente cambia. Si no se puede garantizar o detectar esa concurrencia, migración UNKNOWN/BLOCKED.

No es aprobación de la propuesta ni implementación. D0/D1/D2/D3 OPEN; M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP. Runtime/tests/workflows sin cambios; tests/CI no ejecutados.

### D3 plan ampliado: quiescencia de writers legacy — 2026-10-23

Se añadió la sección 9 a `NEXO_NCS/BUILD/NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md` para hacer explícito el riesgo de writers legacy concurrentes durante copia/migración.
Commit: `036c877e97475aa1489cc83d70f05c48e7fa8b9f`.
Blob: `bac9493af98c3f86001e323dab153bdee78b5f31`.
URL: https://github.com/snowdenxrp/aldea-ia/blob/ncs-clean-architecture/NEXO_NCS/BUILD/NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md

Propuesta pendiente: quiescencia de writers legacy, huellas/hash antes de copiar, nueva comparación antes de cutover, cancelación si el origen cambia, preservación del origen y rollback sin copiar hacia atrás/merge automático. Si la concurrencia no puede garantizarse o detectarse, migración UNKNOWN/BLOCKED. No se implementó nada.

D0/D1/D2/D3 OPEN; M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP. Runtime/tests/workflows sin cambios; tests/CI no ejecutados.

### Revisión cruzada D3 actualizada — 2026-10-23

Se actualizó `NEXO_NCS/BUILD/NCS_M0_D0_D1_D2_D3_CROSS_CONTRACT_CHECKPOINT_2026-10-23.md` para reflejar el estado real: la sección 9 del contrato de raíz ya documenta quiescencia de writers legacy, hashes/tamaños/revisiones antes y después de la copia, cancelación si cambia el origen, cutover explícito y rollback sin copia inversa ni merge automático.

Checkpoint actualizado en commit `7a704c1832506c2164f6332a63f00382d8a07597`, blob `46baf1e58b4d87554a739eb69f26bd670f8a4028`.

Esto corrige la instrucción anterior que decía que todavía faltaba incorporar esa condición al contrato. El riesgo ya está tratado documentalmente, pero no cerrado como gate: la propuesta sigue sin aprobación, no existe evidencia de procedimiento operacional ejecutado y la quiescencia solo controla procesos cooperantes. Siguiente tarea: precisar qué evidencia operacional permitiría declarar que no quedan writers legacy activos y cómo se cancela de forma fail-closed si no puede demostrarse.

Estado sin cambios: D0/D1/D2/D3 OPEN; M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP. Runtime/tests/workflows sin cambios; tests/CI no ejecutados.

### D3 — protocolo propuesto de evidencia de quiescencia legacy — 2026-10-23

Se creó `NEXO_NCS/BUILD/NCS_M0_D3_LEGACY_WRITER_QUIESCENCE_EVIDENCE_PROTOCOL_2026-10-23.md` (commit `2fdde9d9f7df9a25a9c6bdf01d1e3ad1d1cab1a9`). Define criterios propuestos para inventario de writers/launchers, suspensión de sesiones y relanzamientos, inspección de procesos, huellas de fuente antes/después, cancelación fail-closed y evidencia mínima. Explicita que una captura de procesos y hashes no eliminan por sí solas la carrera de relanzamiento: si no hay control verificable de nuevos lanzamientos, la migración permanece UNKNOWN/BLOCKED.

Se actualizó también el cross-contract checkpoint en commit `77891a5372ee59ddbeb4f58045c6a21e68e170be`, blob `bd055435e14ae16e38c635c39ee4ced792776b50`, para incorporar la propuesta y corregir el siguiente paso. La propuesta no está aprobada ni ejecutada; no se ha elegido mecanismo para una instalación real.

Estado canónico sin cambios: D0/D1/D2/D3 OPEN; M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP. Runtime/tests/workflows sin cambios; tests/CI no ejecutados.

### D3 — perfil del entorno requerido — 2026-10-23

Documento nuevo: `NEXO_NCS/BUILD/NCS_M0_D3_DEPLOYMENT_ENVIRONMENT_PROFILE_REQUIRED_2026-10-23.md` (commit `f4c65b81abc19244eb777d821c7945ced45ee21e`). Enumera los datos mínimos para elegir un mecanismo real: sistema y forma de despliegue, autoridad para detener writers y bloquear relanzamientos, inventario de launchers, alcance físico de rutas, ventana/recuperación y trazabilidad. No presupone sistema operativo ni supervisor.

Cross-contract checkpoint actualizado en commit `c2bdf8c047c8824116d3faafef2f14687308ca21`, blob `65dc79f8fd40d6183d4975578a9508ad51125352`. El entorno objetivo sigue sin determinarse; no hay procedimiento operacional ejecutado ni evidencia de migración.

Estado canónico: D0/D1/D2/D3 OPEN; M0 INCOMPLETO; autorización NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; efectos STOP. Runtime/tests/workflows sin cambios; tests/CI no ejecutados.

## Actualización de continuidad — paquete de decisiones del propietario (2026-10-25)

- Handoff más reciente verificado: [NCS_NEXT_CHAT_HANDOFF_2026-10-25_CLAUDE_D1_RECONCILIATION.md](BUILD/NCS_NEXT_CHAT_HANDOFF_2026-10-25_CLAUDE_D1_RECONCILIATION.md), commit `e474f01e6e245371ddddb6de93b166bde146ff8d`, blob `1a00aa3f12bbbb6fd051179795a4a6e31160e5e6`.
- Paquete compacto de decisiones P-01…P-05: [NCS_M0_OWNER_DECISION_PACKET_P01_P02_P03_P04_P05_2026-10-25.md](BUILD/NCS_M0_OWNER_DECISION_PACKET_P01_P02_P03_P04_P05_2026-10-25.md), commit `8bf65b568b88ca805c1592ae9490bb3adff0f624`, blob verificado `ebbc087da258e3c3cf36192ae876ff3876e873d8`.
- Documentos complementarios recientes que quedan en BUILD y no deben duplicarse: [grafo de dependencias D2](BUILD/NCS_M0_D2_CLOSURE_DEPENDENCY_GRAPH_2026-10-25.md), [matriz de evidencia de aceptación M0](BUILD/NCS_M0_ACCEPTANCE_CRITERIA_EVIDENCE_STATUS_2026-10-25.md), [especificación P-03/P-04](BUILD/NCS_M0_D2_P03_P04_ADMISSION_SCOPE_AND_LOCK_OWNERSHIP_SPEC_2026-10-25.md), [especificación P-05](BUILD/NCS_M0_D2_P05_RELEASE_UNCERTAINTY_AND_READMISSION_EVIDENCE_SPEC_2026-10-25.md) y [matriz de opciones de bootstrap](BUILD/NCS_M0_D2_BOOTSTRAP_OPTIONS_ACCEPTANCE_MATRIX_2026-10-25.md).
- Próximo trabajo: seguir el paquete de decisiones; primero P-01 (capacidad real de exigir bootstrap manual/offline y demostrar quiescencia), sin inferir respuesta. Si el entorno o la quiescencia son desconocidos, mantener `UNKNOWN/BLOCKED`; no elegir B/C/D por descarte. Después resolver P-02→P-03→P-04→P-05 según dependencias.
- No repetir el barrido de 188 archivos ni auditorías generales. No implementar ni ejecutar tests/CI sin autorización explícita separada.
- Estado canónico sin cambio: M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; `authorization: NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`. Solo documentación; no runtime/tests/workflows ni pruebas/CI.


### Propuesta de alcance de pruebas controladas — 2026-10-25 (NO RATIFICADA)

Se añadió `BUILD/NCS_M0_OWNER_DECISION_PROPOSAL_CONTROLLED_TEST_SCOPE_2026-10-25.md`, commit `278db1e6e7bd789d59c7e5facf8ab82929f73977`. Recomendación de ChatGPT: separar la validación de desarrollo de M0 del despliegue inicial en POCO, sin rebajar el contrato de raíz ni interpretar pruebas locales como evidencia del dispositivo. Es propuesta no vinculante, no directiva del propietario y no cambia el estado canónico.

No se eligió A/B/C/D ni se autorizó implementación o ejecución. Gates sin cambio: M0 `INCOMPLETO`; diseño `OPEN`; implementación `NO AUTORIZADA`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`. Sin cambios de runtime/tests/CI/dispositivo; tests/CI no ejecutados.


### Ratificación del propietario — validación controlada, solo diseño documental (2026-10-25)

El propietario ratificó explícitamente: “Ratifico el alcance de validación controlada solo para diseño documental. No autorizo todavía ejecución de tests/CI, cambios de runtime, instalación ni modificaciones del dispositivo.”

Directiva canónica: [NCS_M0_OWNER_RATIFICATION_CONTROLLED_VALIDATION_DOCUMENTARY_ONLY_2026-10-25.md](BUILD/NCS_M0_OWNER_RATIFICATION_CONTROLLED_VALIDATION_DOCUMENTARY_ONLY_2026-10-25.md), commit inicial `880934725edc14dfc15d4e5c84615b2920f7a818`.

**Efecto preciso:** queda autorizada la elaboración/revisión de documentación para perfilar un entorno de validación controlada separado del POCO/producción y una matriz de claims, precondiciones, evidencia y límites. La propuesta previa de ChatGPT ya no está “sin ratificar” en lo relativo a este alcance documental; sigue sin autorizar ejecución o implementación.

**No autorizado:** ejecutar tests o CI; cambiar runtime, tests, workflows o configuración ejecutable; instalar software; modificar POCO/Android/OS/bootloader/dispositivo; usar claves raíz reales, datos o stores productivas; ejecutar efectos protegidos. Cualquier permiso de ese tipo requiere una autorización nueva, específica y explícita.

No se selecciona ninguna opción de bootstrap: A = offline bootstrap + external quiescence; B = staging directory + atomic publication; C = persistent initialization marker; D = external coordination outside root. No inferir selección por descarte.

**Gates permanecen intactos:** M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; `authorization: NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`; `ROOT_READY` no habilitado. Tests/CI no ejecutados; runtime/dispositivo sin cambios.

**Continuidad para Gemini:** leer primero STATUS, después `AI_TEAM_PROTOCOL_AND_ACTIVE_TASK.md`, la directiva ratificada y los artefactos BUILD ya existentes. Producir solo el perfil documental y la matriz claim/evidencia; reutilizar investigaciones previas y no repetir auditorías cerradas. Registrar incógnitas como `UNKNOWN/BLOCKED`, no crear mecanismos ni elegir A/B/C/D por inferencia. Cualquier futura ejecución/implementación requiere autorización separada.


### P-01 — decisión del propietario de mantener STOP (2026-10-27)

El propietario confirmó que se mantiene STOP mientras no exista una base legítima de primera creación definida y técnicamente reconocida. La YubiKey previamente considerada sigue siendo candidata de hardware criptográfico, no evidencia por sí sola de raíz legítima, enrolamiento, reconocimiento por la frontera protegida ni permiso para inicializar Continuity. El canal del teléfono para aprobación constitucional tampoco se eleva a raíz técnica ni legitima la primera creación local.

Registro detallado: [NCS_M0_P01_FIRST_CREATION_AUTHORITY_RULE_GAP_2026-10-27.md](BUILD/NCS_M0_P01_FIRST_CREATION_AUTHORITY_RULE_GAP_2026-10-27.md), sección 11.

Estado sin cambios: M0 INCOMPLETO; P-01/P01-A/P01-G OPEN / UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; authorization NOT_EVALUATED; raíz legítima PENDING/UNKNOWN; primera creación y efectos protegidos STOP. No se autorizaron implementación, tests, CI, instalación ni configuración de la YubiKey; no se ejecutaron tests/CI.


### P-01 — ataque documental de evidencia Genesis Trust Foundation (2026-10-27)

- Nuevo artefacto: [NCS_M0_P01_GENESIS_FOUNDATION_EVIDENCE_ATTACK_2026-10-27.md](BUILD/NCS_M0_P01_GENESIS_FOUNDATION_EVIDENCE_ATTACK_2026-10-27.md), commit `e13d48c8eb6bc7bbedcfa52987acd41f1a474955`.
- Convierte los campos STEP 7 en preguntas de falsación y evidencia exigible; no selecciona hardware, ceremonia, proveedor ni protocolo de bootstrap.
- Conclusión: Genesis Trust Foundation sigue `DESIGN CANDIDATE — ATTACK REQUIRED`; no se ha demostrado una base técnica independiente que pueda producir `ESTABLISHED`.
- La YubiKey y el canal telefónico permanecen candidatos con funciones distintas; ninguno equivale por sí solo a una raíz reconocida.
- Estado sin cambios: M0 `INCOMPLETO`; P-01/P01-A/P01-G `OPEN / UNKNOWN`; raíz `PENDING / UNKNOWN`; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos `STOP`.
- Solo documentación; no runtime/tests/workflows/configuración/dispositivo; no tests/CI/Actions.


---

## DELTA — MODELO DE EXCLUSIÓN/BOOTSTRAP DE CONTINUITY (2026-10-27)

- Nuevo artefacto documental: [NCS_M0_CONTINUITY_BOOTSTRAP_EXCLUSION_MODEL_RECONCILIATION_2026-10-27.md](BUILD/NCS_M0_CONTINUITY_BOOTSTRAP_EXCLUSION_MODEL_RECONCILIATION_2026-10-27.md), commit `19387e23df26eddf626f58695c3118df9defbb24`.
- Reutiliza la propuesta de bootstrap explícito, matriz P01-A…P01-H, mapa de objeto/consumidores, delta de inventario y cruce de línea de meta; no repite el censo general ni la investigación de Chronicle/PB-08.
- Delimitación: el lock actual solo sustenta coordinación entre escritores cooperativos. No demuestra exclusión de escritores no cooperativos ni quiescencia del entorno. La carrera entre `access(filePath)` y `rename(tempPath, filePath)` sigue siendo riesgo inferido/UNKNOWN; no se reprodujo y no se afirma exploit.
- Requisito documental: el protocolo futuro debe declarar y demostrar cobertura de todos los escritores relevantes dentro de un alcance aceptado; no se puede escoger por inferencia si el alcance debe cubrir todo proceso local no cooperativo o un entorno operativo más estrecho con precondiciones verificables.
- Mantener separados: legitimidad de primera creación (P01-A/G), aislamiento de la invocación (P01-B), procedimiento/quiescencia y exclusión (P01-C/D), clasificación de estado y UNKNOWN/reconciliación (P01-E/F), y pruebas ligadas al SHA (P01-H).
- Próximo paso: verificar solo si los artefactos de alcance ya aceptados fijan la cobertura de escritores no cooperativos. Si no, registrar esa dimensión como pendiente; no elegir mecanismo ni implementar.
- Solo documentación; runtime/tests/workflows/configuración/dispositivo sin cambios; tests/CI/Actions no ejecutados.
- Estado canónico intacto: M0 INCOMPLETO; P-01 OPEN/UNKNOWN; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; primera creación y efectos protegidos STOP.


### Continuidad del modelo de exclusión — cruce de alcance M0 (2026-10-27)

- Se amplió [NCS_M0_CONTINUITY_BOOTSTRAP_EXCLUSION_MODEL_RECONCILIATION_2026-10-27.md](BUILD/NCS_M0_CONTINUITY_BOOTSTRAP_EXCLUSION_MODEL_RECONCILIATION_2026-10-27.md), commit `11444b20cfa4ab07edf717bef8238102ae3890d1`.
- Cruce con la decisión de alcance y la línea de meta: el cutover/migración legacy está fuera del alcance operativo inicial de M0 mientras no exista entorno objetivo verificable; eso no prueba que los procesos legacy estén detenidos ni que no puedan reanudar escrituras.
- No se encontró en los registros consultados una decisión aceptada que limite la garantía solo a escritores cooperativos ni una que demuestre exclusión frente a todo proceso local no cooperativo. El protocolo D3 existente debe reutilizarse, no duplicarse.
- Resultado: la cobertura de exclusión para el destino Continuity real sigue PENDING/UNKNOWN; primera creación STOP. No hace falta repetir inventarios ni pedir otra selección de canal humano. La brecha precisa es el alcance aceptado de la garantía de exclusión y la evidencia que lo soporte.
- Solo documentación; sin cambios ejecutables, tests, workflows, configuración ni dispositivo; tests/CI/Actions no ejecutados. Gates intactos: M0 INCOMPLETO; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; efectos protegidos STOP.


### Continuity bootstrap — límite de aplicabilidad de D3 (2026-10-27)

- Se amplió [NCS_M0_CONTINUITY_BOOTSTRAP_EXCLUSION_MODEL_RECONCILIATION_2026-10-27.md](BUILD/NCS_M0_CONTINUITY_BOOTSTRAP_EXCLUSION_MODEL_RECONCILIATION_2026-10-27.md), commit `620941a83fab5a90324e925b6d146c7084436acc`.
- Reutilización del protocolo `NCS_M0_D3_LEGACY_WRITER_QUIESCENCE_EVIDENCE_PROTOCOL_2026-10-23.md`: sirve como criterio para quiescencia en migración/cutover legacy; está pendiente/no ejecutado y no demuestra quiescencia real ni define la publicación exclusiva del bootstrap inicial.
- No duplicar D3 ni ampliar su alcance por analogía. P01-C/D siguen OPEN/UNKNOWN hasta determinar la garantía de exclusión exigida para la primera publicación del archivo Continuity y la evidencia capaz de demostrarla en el entorno objetivo.
- Estado canónico intacto: M0 INCOMPLETO; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; primera creación y efectos protegidos STOP. Solo documentación; no runtime/tests/workflows/configuración/dispositivo; tests/CI/Actions no ejecutados.


### Continuity bootstrap — E1 confirmado para la operación específica (2026-10-28)

- El propietario confirmó que la primera creación de Continuity de NCS M0 se prevé en el **POCO X7 Pro con Android**.
- E1 queda resuelto únicamente como identificación del objetivo previsto. No demuestra configuración del entorno, exclusividad, autoridad raíz ni autorización de ejecución.
- E2 sigue UNKNOWN: falta evidencia de quién/qué puede detener todos los escritores/launchers relevantes e impedir su reinicio durante la ventana.
- E3 sigue UNKNOWN: falta el modo efectivo de lanzamiento y una lista verificable de procesos, wrappers, supervisores y consumidores capaces de escribir o relanzar.
- E4 queda NOT READY hasta establecer E2/E3. Reutilizar el protocolo D3 existente como criterio; no duplicarlo ni reabrir auditorías cerradas.
- Siguiente paso mínimo: trabajar únicamente E2/E3 para el POCO/Android previsto, a partir de evidencia del entorno real. No seleccionar mecanismo de filesystem ni ejecutar cambios/pruebas por inferencia.
- Gates sin cambios: M0 INCOMPLETO; alcance U; P-01 OPEN/UNKNOWN; P01-B C — NO SELECCIONAR TODAVÍA; P-05 NO RATIFICADA; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; primera creación y efectos protegidos STOP.
- Solo documentación; runtime/tests/workflows/configuración ejecutable/dispositivo sin cambios; tests/CI/Actions no ejecutados.


### Continuity bootstrap — modo de lanzamiento aún no configurado (2026-10-28)

- El propietario confirmó **D** para el mecanismo de lanzamiento: todavía no está configurado/verificado. Esto no revoca E1; el objetivo previsto continúa siendo POCO X7 Pro / Android.
- Interpretación acotada: plataforma objetivo identificada; mecanismo concreto de ejecución pendiente. No se elige todavía entre app instalada, terminal local u otro lanzador, ni se instala/configura herramienta alguna.
- E2 permanece UNKNOWN: falta evidencia de control para detener todos los escritores/launchers relevantes e impedir su reinicio durante la ventana.
- E3 permanece UNKNOWN: falta identificar el modo efectivo de lanzamiento y verificar procesos, wrappers, supervisores y consumidores capaces de escribir o relanzar.
- Siguiente paso: recopilar evidencia no ejecutiva sobre el mecanismo previsto y sus controles; si no hay evidencia, conservar UNKNOWN/STOP. No repetir auditorías cerradas ni ejecutar cambios/pruebas por inferencia.
- Estado canónico sin cambio: M0 INCOMPLETO; alcance U; P-01 OPEN/UNKNOWN; P01-B C — NO SELECCIONAR TODAVÍA; P-05 NO RATIFICADA; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; primera creación y efectos protegidos STOP. Solo documentación; no runtime/tests/workflows/configuración/dispositivo; tests/CI/Actions no ejecutados.


### Continuity bootstrap — M1 instalada, relación con M0 no demostrada (2026-10-28)

- El propietario aclaró que en el POCO X7 Pro solo está instalada la aplicación local de **Nexo M1**.
- No inferir que M1 sea el lanzador del bootstrap de Continuity de NCS M0, que contenga esa ruta o que comparta su estado. La separación Modelo/OS/Dispositivo/Lúmina/Nexo se mantiene.
- E1 permanece identificado como POCO X7 Pro / Android. El mecanismo de lanzamiento para primera creación sigue sin configurar/verificar (D). E2/E3 UNKNOWN; E4 NOT READY.
- Próximo paso limitado: contrastar documentalmente el alcance real de M1 con los artefactos de repositorio ya existentes, sin reinstalar, modificar ni ejecutar la app. No repetir auditorías cerradas. Si los artefactos no demuestran relación con el bootstrap, mantenerla UNKNOWN.
- Gates intactos: M0 INCOMPLETO; alcance U; P-01 OPEN/UNKNOWN; P01-B C — NO SELECCIONAR TODAVÍA; P-05 NO RATIFICADA; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; primera creación y efectos protegidos STOP. Solo documentación; no runtime/tests/workflows/configuración/dispositivo; tests/CI/Actions no ejecutados.


### Bootstrap M0 — evidencia estática del entrypoint no equivale a lanzador del POCO (2026-10-28)

- Lectura estática del HEAD canónico: `scripts/nexo-chronicle-session.mjs` (blob `30a53de2f108aa255a1dfd61ce78c19788de160b`) es un entrypoint CLI de Node.js que importa `runNexoChronicleAppend`, acepta `--initialize-continuity` y `--initialize-chronicle`, exige contenido por stdin y llama a la aplicación Chronicle. `scripts/nexo-continuity.mjs` (blob `f08969f2d77a2e90f74d01c96242e29de89e3f22`) es solo un re-export de `openNexoContinuityOwner`.
- Esto identifica superficies de código existentes; **no** demuestra que ese CLI esté instalado, disponible o previsto para lanzarse en el POCO Android, ni que sea el camino real de primera creación. M1 Android documentado es una app separada y no debe asumirse como lanzador de este CLI.
- Resultado de E3: entrada de código conocida; modo de lanzamiento operacional real y conjunto de escritores/relanzadores en el entorno objetivo siguen UNKNOWN. No afirmar que E3 esté resuelto.
- Resultado de E2: UNKNOWN; la inspección estática no prueba control de detención ni prevención de reinicio. El protocolo D3 existente sigue siendo criterio de evidencia, no prueba de quiescencia para este bootstrap.
- Próximo paso limitado: establecer documentalmente si el bootstrap previsto tiene un entorno Node.js/CLI realmente disponible en el POCO y qué mecanismo lo lanzaría; solo después se podrá evaluar E2/E3. No instalar Node/Termux, no configurar ni ejecutar el CLI, y no elegir primitiva de filesystem por inferencia.
- Gates intactos: M0 INCOMPLETO; alcance U; P-01 OPEN/UNKNOWN; P01-B C — NO SELECCIONAR TODAVÍA; P-05 NO RATIFICADA; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING/UNKNOWN; authorization NOT_EVALUATED; primera creación y efectos protegidos STOP. Solo lectura estática y documentación; no tests/CI/Actions ni cambios runtime/dispositivo.

---

## DELTA — SUITE COMPLETA LOCAL PASS Y PRUEBAS DE PATH/TEMP BOOTSTRAP EJECUTADAS (2026-11-02)

- El propietario ejecutó `npm test` completo en Termux / POCO / Node.js v26.4.0 sobre SHA exacto `5988d9b4c6caa22ec093986a25db80ca842902cc`; el proceso llegó al prompt final sin error. `git status --short` no devolvió entradas antes de la ejecución.
- La cadena completa incluye `tests/nexo/continuity-contract.test.mjs`; por tanto, la ejecución cubrió también los casos negativos añadidos en `773d6fd82661df53e235277c296991ab46f15b62`.
- Se reconcilia y supera el aviso anterior NOT YET EXECUTED del delta de path/temp guards: el SHA probado contiene los commits `a19da46da8942091bdfe0496b13f57414e63eaad`, `834f77d01dee9c99977d86015d7f6fdc9237ed2e` y `773d6fd82661df53e235277c296991ab46f15b62`, según comparación con base `534ddb856df93de3065d6db92089904fce1bf9d4`.
- Clasificación: **LOCAL FULL-SUITE TESTED — PASS** en ese SHA y entorno. No es CI-VERIFIED; las consultas de status/workflows disponibles no aportaron runs/status para ese SHA.
- El resultado no demuestra eliminación de TOCTOU, exclusión de writers/readers no cooperativos, resistencia a procesos hostiles con mismo UID, fsync ni durabilidad ante pérdida de energía.
- No se ejecutó bootstrap real, primera creación/publicación de Continuity, commissioning ni efectos protegidos.
- Estado canónico sin cambios: M0 INCOMPLETO; P01-A = L DECIDED BY OWNER; P01-G PENDING/UNKNOWN; P01-C/D OPEN/UNKNOWN; E2/E3 UNKNOWN; E4 NOT READY; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; primera creación y efectos protegidos STOP; PR #110 OPEN / DRAFT / NOT MERGED.
- Handoff actualizado con el resultado y los límites exactos: [NCS_NEXT_CHAT_2026-11-01_CONTINUITY_STORE_CI_PASS.md](HANDOFF/NCS_NEXT_CHAT_2026-11-01_CONTINUITY_STORE_CI_PASS.md), commit `b4841cd2c9e3645e5df725d51a5b6f07b06da2ca`.
- Este delta es documental; no modifica runtime/tests/workflows ni cambia gates de autoridad.

---

## DELTA — BRECHA DE INVOCACIÓN M0 Y APLICABILIDAD DEL CANDIDATO TERMUX (2026-11-02)

- Inspección estática ligada a SHA `5988d9b4c6caa22ec093986a25db80ca842902cc`: `bootstrapNexoContinuityStore(options)` existe como API de servicio; `scripts/nexo-continuity.mjs` solo la re-exporta; `scripts/nexo.mjs` no reconoce un subcomando bootstrap y `package.json` no define un script de bootstrap M0.
- Conclusión: API implementada y probada con fixtures ≠ launcher/invocación operacional. RE-01 (invocación identificable) y RE-02 (raíz/destino efectivos ligados a esa invocación) permanecen UNKNOWN. No improvisar un script de ejecución ni ejecutar bootstrap.
- Se incorporó esta brecha y la recomendación no ratificada Termux + Node, sesión manual foreground y destino bajo almacenamiento privado Termux en [NCS_M0_POCO_TERMUX_RESTRICTED_EXECUTION_PROFILE_CANDIDATE_2026-11-01.md](BUILD/NCS_M0_POCO_TERMUX_RESTRICTED_EXECUTION_PROFILE_CANDIDATE_2026-11-01.md), commit `202046bd97647d9b1b5f82e8753ea8769b05c231`.
- La recomendación no selecciona entorno, ruta ni launcher. Primero deben quedar resueltos P01-G y el contrato de primera creación; la autorización técnica de M0 no autoriza primera publicación.
- E2/E3 UNKNOWN; E4 NOT READY; P01-A = L DECIDED BY OWNER; P01-G PENDING/UNKNOWN; P01-C/D OPEN/UNKNOWN; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; STOP; M0 INCOMPLETO.
- Solo documentación; sin cambios runtime/tests/workflows, sin bootstrap ni Continuity real.

---

## DELTA — PROPUESTA DE LÍMITE DE AMENAZA R1 PARA ENTORNO TERMUX (2026-11-02)

- Se registró en [NCS_M0_POCO_TERMUX_RESTRICTED_EXECUTION_PROFILE_CANDIDATE_2026-11-01.md](BUILD/NCS_M0_POCO_TERMUX_RESTRICTED_EXECUTION_PROFILE_CANDIDATE_2026-11-01.md), commit `f2abfe2b3318285ce06a824f21ec4dc4d9d21eaf`, una propuesta R1 para delimitar el entorno restringido ya permitido por el propietario: Android sandbox + HOME privado Termux, invocación manual foreground única, exclusión verificable de otros launchers/writers y exclusión explícita de root/OS comprometido y procesos maliciosos con el mismo UID/espacio de confianza.
- R1 es RECOMMENDATION / NOT RATIFIED. La decisión previa permite garantía restringida pero no fija estas clases concretas. Se requiere aceptación/rechazo del propietario antes de congelar el modelo de amenaza.
- Investigación documental primaria: AOSP Application Sandbox; Android 15 package stopped state; distinción entre Force stop y Task Manager Stop; Termux:Boot. Las fuentes y límites están enlazados en el perfil. No se infiere que el POCO cumpla el procedimiento.
- Evidencia Termux existente sigue parcial: no hay inventario completo de paquetes/UID add-ons; servicios `ssh-agent`/`sshd` no tienen estado efectivo demostrado; captura de procesos puntual; ruta destino y launcher M0 no definidos.
- No se seleccionó entorno ni ruta, no se implementó launcher, no se ejecutó bootstrap ni se creó Continuity.
- E2/E3 UNKNOWN; E4 NOT READY; P01-G PENDING/UNKNOWN; raíz PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; STOP; M0 INCOMPLETO.


---

## ESTADO VIGENTE — RE-01/RE-02 IMPLEMENTADOS; PUBLICACIÓN SIGUE STOP (2026-11-02)

- Implementación técnica RE-01/RE-02: **IMPLEMENTED** en PR #110, rama ncs-lumina-decoupling-2026-10-29.
- Entry point dedicado: scripts/nexo-continuity-bootstrap.mjs; no se amplió scripts/nexo.mjs.
- Preflight read-only y resolución compartida: preflightNexoContinuityBootstrap() / resolveBootstrapInputs() en src/nexo/core/continuity-service.mjs.
- La confirmación interactiva está ligada a root canónica, ruta relativa, destino efectivo, snapshot inicial, SHA-256 y ventana foreground de cinco minutos. El bootstrap vuelve a resolver y exige coincidencia exacta del destino presentado.
- CI completo: GitHub Actions NCS Lúmina Decoupling Validation, run 41520427582, SHA a8de84deeeb4e28cf22a5b40c182143d49754293 — **SUCCESS**; incluye regresión focalizada y npm test completo.
- El test de contrato solo inicializa una ruta temporal de fixture en CI. No se ejecutó bootstrap real, no se creó Continuity productiva y no se modificó el POCO.
- Límites: CI no prueba Termux/POCO, control operacional real de escritores, eliminación de TOCTOU, exclusión global ni resistencia frente a procesos maliciosos con el mismo UID.
- P01-G: RULE RATIFIED BY OWNER; no equivale a aprobación de una instancia concreta.
- E2/E3: PARTIAL / NOT CLOSED; E4: NOT READY.
- authorization: NOT_EVALUATED; raíz constitucional PENDING/UNKNOWN.
- Primera creación/publicación real: STOP. Commissioning: STOP. Efectos protegidos: STOP.
- NCS M0: **INCOMPLETO**. PR #110: OPEN / DRAFT / NOT MERGED.
- Expediente técnico: NCS_M0_P01_G_CORE_CONTRACT_RECONCILIATION_RE01_RE02_2026-11-02.md, sección 11.


## DELTA — VALIDACIÓN REAL DEL LAUNCHER TERMUX Y SUITE COMPLETA (2026-11-02)

- Checkout local del propietario: rama `ncs-lumina-decoupling-2026-10-29`, HEAD exacto `112c54e34bf7c0b15c3d8565f2bb628cf07498ec`; `git status --short` vacío antes de las pruebas y nuevamente después de `npm test`.
- Este HEAD es documentalmente descendiente del código RE-01/RE-02 validado por CI en SHA `a8de84deeeb4e28cf22a5b40c182143d49754293` (los commits posteriores `244ecc7` y `112c54e` actualizaron documentación).
- Entorno: POCO X7 Pro / Termux, Node.js `v26.4.0`.

### Pruebas focalizadas locales

- `node --check scripts/nexo-continuity-bootstrap.mjs`: PASS.
- `node tests/nexo/continuity-bootstrap-launcher.test.mjs`: PASS.
- `node tests/nexo/continuity-contract.test.mjs`: PASS.
- `node tests/nexo/continuity-store.test.mjs`: PASS.

### Invocación interactiva no publicadora

- Se lanzó manualmente `scripts/nexo-continuity-bootstrap.mjs` desde la sesión interactiva Termux con raíz temporal creada por `mktemp -d` y ruta relativa `continuity.json`.
- El preflight mostró raíz canónica `/data/data/com.termux/files/usr/tmp/tmp.7FT8SPOse7`, ruta relativa y destino efectivo `/data/data/com.termux/files/usr/tmp/tmp.7FT8SPOse7/continuity.json` antes de solicitar confirmación.
- El propietario introdujo `CANCELAR`. Resultado: `status=blocked`, `code=NEXO_CONTINUITY_BOOTSTRAP_CONFIRMATION_NOT_MATCHED`, `writeAttempted=false`.
- Comprobación posterior: `PASS: no se publicó Continuity`; el archivo temporal no existía.
- Esto demuestra invocación manual/TTY del launcher y correspondencia raíz temporal → destino efectivo en esa ejecución. No selecciona ni verifica el destino operativo futuro y no demuestra E2/E3 completos.

### Suite completa

- El propietario ejecutó `npm test` en el mismo HEAD `112c54e34bf7c0b15c3d8565f2bb628cf07498ec` y Node.js v26.4.0.
- La salida compartida recorrió la cadena completa hasta el último test: `Nexo Open Loops: bounded read-only projection, journal separation, privacy and UNKNOWN linkage OK.` No apareció error de test ni error npm y Termux volvió al prompt.
- El código de salida no se capturó por separado porque el comando posterior de consulta se escribió como `cho`; no se repitió la suite. Clasificación: **LOCAL FULL-SUITE PASS — salida completa observada; exit code no registrado independientemente**.

### Interpretación y gates

- RE-01: IMPLEMENTED; invocación manual/foreground/TTY efectivamente ejercida en Termux.
- RE-02: IMPLEMENTED; raíz explícita y destino efectivo vinculados y presentados en una ejecución temporal no publicadora. El destino productivo aún no está seleccionado/verificado.
- E2/E3: PARTIAL / NOT CLOSED. La cancelación no demuestra control sostenido de todos los actores legítimos relevantes durante una ventana de publicación concreta.
- E4: NOT READY. No inferir propiedades del destino operativo futuro a partir del directorio temporal de prueba.
- P01-G: RULE RATIFIED BY OWNER; no es aprobación de una instancia concreta.
- `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN.
- Primera creación/publicación real, commissioning y efectos protegidos: STOP.
- NCS M0: INCOMPLETO. PR #110: OPEN / DRAFT / NOT MERGED.
- No se ejecutó publicación real, no se creó Continuity productiva y no se activó ningún efecto protegido.
- No repetir pruebas focalizadas ni `npm test` sin cambio de código o contradicción concreta. No repetir inventario genérico Termux ya documentado.

---



---

## DELTA VIGENTE — RATIFICACIÓN DEL PROPIETARIO P-05-C (2026-11-07)

- El propietario ratificó expresamente la política P-05-C: conservar `UNKNOWN/BLOCKED` sin recuperación automática. Registro completo: [NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md](BUILD/NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md), sección «DELTA — RATIFICACIÓN EXPRESA DEL PROPIETARIO DE POLÍTICA P-05-C».
- Condiciones ratificadas: si no se demuestra enforcement durable/interproceso de BLOCKED, la instancia permanece STOP y M0 no se declara completo; toda recuperación/desbloqueo futuro exige decisión expresa posterior y procedimiento concreto demostrado; se prohíbe borrar/reemplazar manualmente el lock como recuperación predeterminada; la reclasificación requiere evidencia verificable sin convertir D2 en readmisión.
- Resultado de negocio/persistencia y release permanecen separados. No retry automático de negocio, no readmisión normal ante UNKNOWN, no cleanup destructivo por path sin identidad demostrada.
- La ratificación de C **no** selecciona una primitiva, no crea mecanismo de cuarentena, no demuestra persistencia del bloqueo tras crash y no convierte E1–E9 en PASS.
- P-05: **OPEN — C RATIFICADA; MECANISMO/ENFORCEMENT/RESOLUCIÓN/EVIDENCIA PENDIENTES**.
- P07-C: **UNKNOWN / BLOQUEANTE**; P09: **OPEN / UNKNOWN**; E2/E3: **PARTIAL / NOT CLOSED**.
- P-03/P-04 D1–D6: **RATIFICADAS; IMPLEMENTACIÓN/ENFORCEMENT/COBERTURA PENDIENTES**.
- NCS M0: **INCOMPLETO**. `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; ROOT_READY no establecido; commissioning y efectos protegidos STOP.
- Alcance de esta actualización: documentación solamente. No runtime, tests, workflows, CI/Actions, Termux/POCO, bootstrap, publicación ni efectos protegidos.



---

## DELTA — RECONCILIACIÓN DE DOCUMENTOS DEPENDIENTES P-05/P-07 (2026-11-07)

Tras la ratificación de P-05-C se añadieron deltas de precedencia documental —sin borrar el historial del 2026-11-03— a los siguientes registros:

- Política P-05-C y decisión del propietario: blob `97e24c03d2c63dbab025a8a9912d788a63d9c125`.
- Matriz de aceptación E1–E9: blob `a678e721f1198f8d5ec9098c313b11f90f79d8e5`.
- Contrato de aceptación P-07 filesystem: blob `b64e7ee6fb1746bff4574c06527dc40f11403835`.
- Diseño técnico P-03/P-04: blob `6c61e6ac212e92c7b02e0238f445998be888f63e`.
- Propuesta de cierre técnico P-05: blob `589280b67d974874841002cee76f7ed5da1ad555`.

Las frases históricas «C no ratificada» en las versiones originales se conservan como historial y quedan superadas por sus deltas del 2026-11-07. No deben leerse como estado vigente.

**Ruta mínima hacia M0 — estado actualizado:**
1. P-05-C está ratificada; P-05 sigue OPEN hasta que exista enforcement durable/interproceso, resolución aprobada y evidencia.
2. P-07-C sigue UNKNOWN/BLOQUEANTE: falta identidad/cleanup replacement-safe demostrable.
3. P-09 sigue OPEN/UNKNOWN: falta cobertura demostrable de callers/escritores directos, dinámicos y externos.
4. P-03/P-04 D1–D6 están ratificadas; falta implementación y evidencia de admisión en todas las fronteras públicas cubiertas.
5. E2/E3 permanecen PARTIAL / NOT CLOSED; la evidencia del POCO no acredita exclusión sostenida ni prevención de relanzamiento.
6. Después de cerrar contratos y dependencias: implementar únicamente cambios/tests autorizados, validar en un SHA congelado y completar el acta de aceptación M0 criterio por criterio.

No se seleccionó mecanismo filesystem ni se ejecutaron tests/CI/Actions. No runtime, workflows, Termux/POCO, bootstrap, publicación o efectos protegidos. `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; commissioning y efectos protegidos STOP; **NCS M0 INCOMPLETO**.



---

## DELTA — P-03/P-04 ENFORCEMENT REVALIDADO CONTRA CÓDIGO (2026-11-07)

- Reconciliación vigente: [NCS_M0_D1_D2_CURRENT_STATE_RECONCILIATION_2026-11-03.md](BUILD/NCS_M0_D1_D2_CURRENT_STATE_RECONCILIATION_2026-11-03.md), delta del 2026-11-07, blob `b5ada4f70206bce6803046c4134ac6be4685e901`.
- Snapshot de código comprobado: rama `ncs-lumina-decoupling-2026-10-29`, HEAD `d8b5ca8720908d926acc18130614cce132a43b5d`; los blobs de Chronicle append, Continuity queries, application index, request preview y Continuity service coinciden con los identificados en la reconciliación.
- Hallazgo concreto: Chronicle hace lecturas persistentes de ambos stores antes de abrir el owner; las cinco APIs públicas de query/preview consultan directamente Continuity sin una admisión de instancia común visible en esos módulos. Esto no satisface todavía la frontera D1 ratificada. Los locks per-store no sustituyen esa admisión.
- P-03/P-04: D1–D6 RATIFICADAS; enforcement en las rutas citadas **NO DEMOSTRADO**.
- P-09 permanece OPEN/UNKNOWN para callers externos/dinámicos y superficies de escritura no cubiertas. No se repite el inventario histórico; solo se reabre la brecha concreta de enforcement respaldada por blobs.
- Siguiente unidad M0: cerrar el diseño de integración de admisión sobre las APIs públicas ratificadas, coordinado con P-07-C/P-05-C; no modificar runtime ni ejecutar tests hasta autorización específica.
- Sin cambios de código ni ejecución. P-05-C RATIFICADA pero P-05 OPEN; P07-C UNKNOWN/BLOQUEANTE; P09 OPEN/UNKNOWN; E2/E3 PARTIAL; NCS M0 INCOMPLETO. `authorization: NOT_EVALUATED`; efectos protegidos STOP.



---

## DELTA — P-09 CALLER COVERAGE RECONCILIATION (2026-11-07)

Nuevo análisis estático ligado al snapshot de código `d8b5ca8720908d926acc18130614cce132a43b5d`:
[NCS_M0_P09_CALLER_COVERAGE_RECONCILIATION_2026-11-07.md](BUILD/NCS_M0_P09_CALLER_COVERAGE_RECONCILIATION_2026-11-07.md), commit documental `7716dbfe4f7a21cb6ae6b92d1d9db20d80203088`.

Hallazgos que cambian la precisión del tablero:
- `assistants.mjs` y `simulate.mjs` son raíces Lúmina en el snapshot actual; sus antiguos registros como callers Nexo describen snapshots anteriores y no deben repetirse como estado actual.
- Existe guard estático de clasificación y separación Nexo/Lúmina; recorre imports/reexports literales, pero no cierra loaders computados, imports no literales, consumidores externos ni todas las órdenes de ejecución del despliegue.
- El guard de import graph no exige admisión antes de leer stores. No es PASS de P-09 ni D1.
- Las APIs path-based siguen importables: las cinco queries leen Continuity directamente; Chronicle hace `loadCurrent()` de stores antes de abrir el owner. Es una brecha concreta de enforcement P-03/P-04.
- El wrapper de compatibilidad reexporta owner/bootstrap; no constituye una frontera de seguridad.
- El hijo Chronicle sigue siendo entrypoint directo; bootstrap es una ruta separada; repair permanece gated en las rutas wrapper identificadas, sin inferir inalcanzabilidad universal.

Estado:
- P-09: **OPEN / UNKNOWN**; cobertura estática interna parcial, consumers externos/loaders no literales no cerrados.
- P-03/P-04: D1–D6 RATIFICADAS; enforcement pre-read pendiente.
- P-05-C ratificada; P-05 OPEN.
- P-07-C UNKNOWN/BLOQUEANTE; E2/E3 PARTIAL/NOT CLOSED.
- NCS M0 **INCOMPLETO**; `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; commissioning/efectos protegidos STOP.

No runtime, tests, workflows, CI/Actions, Termux/POCO, bootstrap ni publicación. No se ejecutaron pruebas.



---

## DELTA — SEAMS DE ADMISIÓN P-03/P-04 MAPEADOS (2026-11-07)

El diseño técnico P-03/P-04 incorpora ahora un mapeo de integración contra los blobs actuales:
[ NCS_M0_D2_P03_P04_TECHNICAL_CLOSURE_DESIGN_2026-11-03.md ](BUILD/NCS_M0_D2_P03_P04_TECHNICAL_CLOSURE_DESIGN_2026-11-03.md), blob vigente `d9a55256bb9c3557a61ef14afe551f5934872ea3`.

La delta fija el seam por API pública:
- cinco queries/previews: wrapper público adquiere una vez antes de `loadCurrent()`; helper privado consume snapshot/contexto y no reentra;
- request→draft: una adquisición en el wrapper superior; draft directo conserva su propia admisión;
- Chronicle: `runNexoChronicleAppend` adquiere antes de cualquier lectura; el hijo es independiente; el padre no adquiere;
- compatibility reexports y factories path-based no son fronteras de seguridad y no pueden quedar como bypass público;
- se conserva admisión exclusiva D3, D2 forense sin stores, P-05-C fail-closed y locks per-store con semántica separada.

No se eligió primitiva filesystem: P-07-C sigue UNKNOWN/BLOCKING. El mapeo no es implementación ni test. P-03/P-04 enforcement pendiente; P-05 OPEN; P-09 OPEN/UNKNOWN; E2/E3 PARTIAL; NCS M0 INCOMPLETO. Sin runtime/tests/CI/Actions/Termux/POCO ni efectos protegidos.



---

## DELTA — P-07 MECANISM COMPARISON RECONCILIATION (2026-11-07)

El documento [NCS_M0_D2_P07_ANDROID_TERMUX_FILESYSTEM_MECHANISM_COMPARISON_2026-11-03.md](BUILD/NCS_M0_D2_P07_ANDROID_TERMUX_FILESYSTEM_MECHANISM_COMPARISON_2026-11-03.md) incorpora una delta de precedencia (blob `1feb5510454ee486c1d632d24d0dbdf620c56f01`):
- P-05-C está ratificada como política; P-05 sigue OPEN por falta de enforcement durable/interproceso y resolución.
- R1 fue aceptado por el propietario el 2026-11-02; E2/E3 siguen PARTIAL/NOT CLOSED.
- P-09 continúa OPEN/UNKNOWN; la cobertura estática parcial no cierra consumidores externos ni loaders no literales.
- Mecanismo filesystem seleccionado: **NINGUNO**. dirfd/openat2 + lock kernel por descriptor continúa como candidato condicionado; cleanup replacement-safe sigue sin solución demostrada.
- P07-C permanece UNKNOWN/BLOQUEANTE. No hay PASS nuevo ni pruebas ejecutadas.



---

## DELTA — R1 ACEPTADO: PRECEDENCIA DOCUMENTAL P-07 (2026-11-07)

Corrección transversal para evitar que snapshots V2.3 antiguos sigan mostrando R1 como no ratificado:

- R1 fue **ACEPTADO POR EL PROPIETARIO el 2026-11-02**. El límite es Android sandbox + HOME privado Termux, invocación manual foreground única; root/OS comprometido y procesos maliciosos con el mismo UID quedan fuera, según el perfil R1.
- P07 V2.3 continúa como propuesta documental no ratificada. La aceptación de R1 no ratifica V2.3 ni elige un mecanismo filesystem.
- P07-E sigue OPEN: permisos/ownership, target fingerprint y control de actores no están demostrados.
- E2/E3 PARTIAL / NOT CLOSED; P-09 OPEN/UNKNOWN. No clasificar procesos como COVERED por UID o ubicación; COVERED requiere ruta sometida a admisión demostrada.
- P-05-C RATIFICADA como política; P-05 OPEN por falta de enforcement durable/interproceso y procedimiento de resolución.
- P07-C UNKNOWN/BLOCKING; mecanismo seleccionado NINGUNO; harness NO IMPLEMENTADO; pruebas NO EJECUTADAS.
- NCS M0 INCOMPLETO; `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; commissioning y efectos protegidos STOP.

Artefactos reconciliados: P07 V2.3 normativa (blob `7a6fcd2e3d1c93fc725b43dd903f1d117efb9ee3`), oráculos (blob `39c59981a6036bb4f902560ffc9d756499174abe`), trazabilidad (blob `36c947aace1b68b2159d857cde13491ca811d006`) y contrato de aceptación filesystem con delta R1.


---

## DELTA — P-05/P-07 CRASH-PERSISTENCE PROOF OBLIGATIONS (2026-11-07)

Nuevo análisis de cierre técnico:
[ NCS_M0_D2_P05_P07_CRASH_PERSISTENCE_AND_ADMISSION_PROOF_OBLIGATIONS_2026-11-07.md ](BUILD/NCS_M0_D2_P05_P07_CRASH_PERSISTENCE_AND_ADMISSION_PROOF_OBLIGATIONS_2026-11-07.md), commit documental `c9e11c801bbfcf51831e094bd19c41a3a4f0f1d6`.

Resultado central: exclusión viva y cuarentena durable son garantías distintas. Un lock efímero asociado al proceso/descriptor puede coordinar participantes mientras está adquirido, pero su liberación por crash no demuestra que la operación anterior terminó de forma segura. Un path presente o ausente tampoco prueba identidad ni quiescencia. Por ello P-05-C exige una obligación durable/interproceso que no está demostrada actualmente.

Se formalizaron nueve obligaciones de aceptación O1–O9 para cualquier mecanismo futuro: supervivencia a crash, descubrimiento independiente, identidad estable, cleanup del objeto adquirido, no readmisión ante ausencia/ilegibilidad/sustitución, resolución aprobada, cobertura P-09, evidencia R1 y separación negocio/release/readmisión.

No se selecciona mecanismo ni se inventa marcador, lock hermano, tombstone, epoch, daemon o journal. Ninguna primitiva parcial se eleva a solución. Secuencia: P-07 identidad/target → P-07-C replacement-safe → P-05 durable → P-09 universo/callers → implementación P-03/P-04 autorizada → E2/E3 y aceptación ligada a SHA.

Estado sin cambio: P-05-C RATIFICADA; P-05 OPEN; P-07-C UNKNOWN/BLOCKING; P-09 OPEN/UNKNOWN; E2/E3 PARTIAL/NOT CLOSED; NCS M0 INCOMPLETO; `authorization: NOT_EVALUATED`; raíz constitucional PENDING/UNKNOWN; commissioning y efectos protegidos STOP. Solo documentación; sin código, tests, CI, runtime, workflows, Termux/POCO, bootstrap o efectos protegidos.


---

## DELTA — CURRENT SOURCE LOCK/RELEASE RECONCILIATION (2026-11-07)

Nuevo análisis estático ligado al snapshot de código de PR #110:
[NCS_M0_D2_CURRENT_SOURCE_LOCK_RELEASE_AND_P05C_RECONCILIATION_2026-11-07.md](BUILD/NCS_M0_D2_CURRENT_SOURCE_LOCK_RELEASE_AND_P05C_RECONCILIATION_2026-11-07.md), commit documental `58f7a58bb322b56f041a3635c7525c9977b8a118`.

Snapshot inspeccionado:
- Rama `ncs-lumina-decoupling-2026-10-29`, HEAD `d8b5ca8720908d926acc18130614cce132a43b5d`.
- `continuity-store.mjs` blob `c1eb81bf74d2df576079b3269ac4db22d87fe7b6`.
- `continuity-service.mjs` blob `53fd7043266635b30a1e01b69bb00d28feda300c`.
- `chronicle-store.mjs` blob `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`.

Hallazgo concreto adicional:
- Continuity y Chronicle validan owner token y después ejecutan cleanup con `rm(lockPath, { recursive: true })` por nombre; el objeto validado no queda ligado atómicamente al objeto eliminado. P07-C replacement-safe no está satisfecho.
- Continuity mantiene `lockReleaseFailures` en un `Set` process-local; no demuestra estado durable interproceso. Si el lock path devuelve ENOENT, la marca local se limpia y el flujo puede volver a adquirir.
- Ambos stores rechazan lock stale por edad/PID con estado de recovery requerido; esa rama no hace reap automático. Este comportamiento fail-closed parcial no demuestra O1–O5 ni cuarentena durable ante pérdida/sustitución del path.
- La publicación inicial Continuity usa temporal `wx` + `COPYFILE_EXCL` (no visibilidad atómica); los reemplazos usan temporal + rename. Los módulos declaran que no reclaman fsync/power-loss durability ni resistencia general a path attacks.
- Separación negocio/release existe en rutas concretas, pero no cierra P-05/P-07.

Clasificación:
- P-05-C RATIFICADA como política; P-05 OPEN.
- P07-C UNKNOWN/BLOCKING; O4 y O5 no satisfechas por los seams observados.
- P07-D PARTIAL/OPEN.
- P07-A/B/E siguen OPEN; el análisis de código no sustituye target fingerprint, decisión de aliases, permisos/ownership ni evidencia R1 del dispositivo.
- P-09 OPEN/UNKNOWN; P-03/P-04 D1–D6 ratificadas, enforcement pre-read pendiente.
- E2/E3 PARTIAL/NOT CLOSED; NCS M0 INCOMPLETO.

La rama `ncs-m0-lock-acquisition-cleanup` fue contrastada y no es progreso posterior: su HEAD `20cdf0715523256256a789271e283a452bd69b78` revierte la propuesta de cleanup inseguro tras revisión TOCTOU. No reutilizar esa propuesta.

Solo lectura estática y documentación. Sin cambios de código, tests, CI/Actions, syscalls, harness, POCO/Termux, bootstrap, publicación ni efectos protegidos.


---

## DELTA — P08 ROOT→STORES Y CHRONICLE INIT/APPEND RECONCILIADOS (2026-11-07)

Se integró trabajo documental previo que no estaba incorporado a esta rama, sin fusionar ramas divergentes ni repetir auditorías:
[NCS_M0_P08_ROOT_TO_STORE_MAPPING_AND_CHRONICLE_INIT_RECONCILIATION_2026-11-07.md](BUILD/NCS_M0_P08_ROOT_TO_STORE_MAPPING_AND_CHRONICLE_INIT_RECONCILIATION_2026-11-07.md), commit `622361824ad493c2a254510e4ea366f6e487446f`.

Procedencia: rama `ncs-m0-documentary-reconciliation-2026-11-02`, addendum blob `287e2585219206ff7281eef962b2884489719de9`, §§11–13. La reconciliación se liga al snapshot de producto `d8b5ca8720908d926acc18130614cce132a43b5d`.

Hallazgos incorporados:
- P08: O-08 ratificado como diseño, pero no hay resolver común demostrado que derive Continuity y Chronicle desde una sola root; CLI/APIs/factories siguen aceptando paths independientes.
- Candidato histórico, NO RATIFICADO: `<root>/.nexo-continuity.json` + `<root>/.nexo-chronicle.json`. Preserva el objeto Continuity publicado; el nombre Chronicle es candidato y no está creado/autorizado.
- El inventario Termux previo solo observó primer nivel y no detectó sidecars/temporales candidatos; no cubre subdirectorios, aliases/mounts ni cambios futuros. No repetir salvo brecha de alcance concreta.
- Brecha Chronicle: parser CLI admite `--initialize-chronicle` y el use case puede inicializar Chronicle dentro de append. Contrato objetivo: append nunca inicializa; flag rechazado antes de I/O; inicialización independiente con admisión y autorización propias.
- Sidecars derivados: `.lock`, `.tmp`, `.tmp-*`; el inventario futuro debe tratarlos como objetos separados, sin cleanup por nombre.

Estado:
- P08 OPEN / LAYOUT UNSELECTED; candidato no ratificado.
- Chronicle init/append separation: brecha estática identificada; corrección no implementada.
- P-03/P-04 D1–D6 ratificadas; enforcement pendiente.
- P-05-C ratificada; P-05 OPEN.
- P07-C UNKNOWN/BLOCKING; P-09 OPEN/UNKNOWN; E2/E3 PARTIAL/NOT CLOSED.
- M0 INCOMPLETO; no se eleva ningún gate.

No se fusionaron ramas divergentes. Solo lectura estática/documentación; sin cambios runtime/tests/workflows, sin comandos POCO/Termux, sin bootstrap ni efectos protegidos.


---

## DELTA — TRAZABILIDAD O7 / P07-C / P05 (2026-11-27)

Se preservó una evaluación documental de trazabilidad contra el contrato propuesto A1–A5/B1–B6:
[NCS_M0_O7_P07C_P05_TRACEABILITY_EVALUATION_2026-11-27.md](BUILD/NCS_M0_O7_P07C_P05_TRACEABILITY_EVALUATION_2026-11-27.md), blob `1134de1071c475572ae7f51755df7a9d97d32c0f`, commit `20376a5d2791fa585d07ade44686246de333432e`.

La evaluación reutiliza evidencia existente y no repite el inventario Termux, el barrido estático lock/release del snapshot `d8b5ca8720908d926acc18130614cce132a43b5d`, ni las reconciliaciones P08/P09/P03/P04.

Resultados conservadores:
- O7: UNKNOWN / OPEN; RAW-1 sigue siendo escritor condicional estático. El alias no fue observado en el shell capturado, lo que no demuestra ausencia global.
- P09: OPEN / UNKNOWN dentro del universo declarado; loaders dinámicos y consumidores externos no identificados permanecen UNKNOWN.
- P07-C: UNKNOWN / BLOCKING; B2 cleanup replacement-safe y B3 BLOCKED durable siguen contradichos/gap en seams inspeccionados.
- P05-C: RATIFICADA; P05 OPEN; O1/O4/O5 no cerradas; O6 GAP; O3/O8 UNKNOWN; O9 PARTIAL; C3/G2 decisión resuelta.
- E2/E3 PARTIAL / NOT CLOSED; M0 INCOMPLETO.
- `authorization: NOT_EVALUATED`; commissioning y protected effects STOP.

La evaluación no ratifica P07 V2.3 ni el contrato A/B del 26-11; no selecciona mecanismo, no implementa, no ejecuta pruebas y no declara PASS/CI-VERIFIED. No modifica código, PR #110 ni PR #111.

Siguiente unidad: resolver, con autoridad y evidencia, la definición del activo protegido y del claim O7 dentro de R1; mantener separados el universo de callers P09 y el universo de escritores O7. No seleccionar una primitiva mientras O7 y las contradicciones B2/B3 sigan abiertas.


---

## DELTA — PERÍMETRO O7/P07 RATIFICADO Y RAW-1/RAW-2 PRECISADOS (2026-11-27)

- El propietario ratificó el perímetro de activos protegidos para la evaluación O7/P07: Continuity principal; locks/objetos de coordinación; temporales y archivos de publicación; root/namespace relevante; Chronicle como almacén separado, protegido contra interferencias y colisiones. Los stores de Nexo y Lúmina permanecen separados.
- Registro de decisión: [NCS_M0_O7_P07_PROTECTED_ASSET_PERIMETER_OWNER_RATIFICATION_2026-11-27.md](DECISIONS/NCS_M0_O7_P07_PROTECTED_ASSET_PERIMETER_OWNER_RATIFICATION_2026-11-27.md), commit `9e2d04f645f386853221228e5038f885ee27d13c`.
- Reconciliación estática refinada contra snapshot `d8b5ca8720908d926acc18130614cce132a43b5d`: `scripts/assistants.mjs` usa `NEXO_LUMINA_MEMORY_PATH` y escribe el JSON derivado directamente en esa ruta. Si la ruta apunta al Continuity existente y el contenido es JSON parseable, la ruta estática puede sobrescribirlo sin admisión Nexo visible. Es capacidad condicional confirmada, no evidencia de alias configurado ni de uso runtime.
- Precisión RAW-2: `NEXO_STATE_PATH` llega a `persistState()`, pero el caller `assistants.mjs` ejecuta antes `loadStateStrict()` para un archivo existente. La envoltura Continuity no se ha demostrado compatible con el schema de simulación; por tanto, overwrite del Continuity existente por esa ruta queda NOT DEMONSTRATED. No repetir la afirmación más amplia sin contraejemplo compatible.
- P09 (grafo de callers/imports) y O7 (todos los actores/capacidades que pueden afectar el perímetro) siguen siendo universos distintos. Clasificar `assistants.mjs` como ENTRYPOINT_LUMINA no excluye RAW-1 del análisis O7.
- Estado: O7 UNKNOWN/OPEN; claim amplio de exclusión de toda ruta Lúmina CONTRADICTED por RAW-1; RAW-1 static conditional writer CONFIRMED; RAW-2 overwrite del Continuity existente NOT DEMONSTRATED; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05-C RATIFICADA/P05 OPEN; E2/E3 PARTIAL; M0 INCOMPLETO.
- Evaluación actualizada: [NCS_M0_O7_P07C_P05_TRACEABILITY_EVALUATION_2026-11-27.md](BUILD/NCS_M0_O7_P07C_P05_TRACEABILITY_EVALUATION_2026-11-27.md), commit `33f26dec71f3dbc2bba113d42435c34d9cef16f5`, blob `c5955a5fcbca575a9547877dec1f614b5242a666`.
- Solo documentación y análisis estático de blobs existentes. Sin cambios de código/tests/workflows/CI, sin runtime/Termux/POCO ni efectos protegidos. `authorization: NOT_EVALUATED`; commissioning/protected effects STOP. No se seleccionó mecanismo ni se ratificó P07 V2.3.


---

## DELTA — RAW-1 LAUNCHER / ENVIRONMENT TRACE (2026-11-27)

- En el snapshot `d8b5ca8`, `package.json` expone `npm run assistants` → `node scripts/assistants.mjs` (blob `a42af401a51fde4d38488d136420506b3ed80b38`). El entrypoint lee `NEXO_LUMINA_MEMORY_PATH` desde `process.env`; si no existe, usa `.lumina-assistant-memory.json` (blob `5d773332acf1f762ea9e2eb48dfcf5a5267470d6`).
- `.github/workflows/lumina-simulation.yml` invoca `npm run assistants` sin configurar esa variable en el workflow inspeccionado (blob `e11a11b5101c992396737f3520c427c2c6c4f350`); corre en `ubuntu-latest`, fuera de R1, y usa el destino por defecto según el source revisado.
- La captura Termux previa no mostró el alias configurado en ese instante. No prueba ausencia sostenida. No se repitió la captura ni se ejecutó una nueva observación R1.
- Clasificación: launch surface package-script CONFIRMED; default path CONFIRMED; environment override capability CONFIRMED; workflow override NOT FOUND in inspected workflow; R1 alias NOT OBSERVED in prior capture; runtime write to protected Continuity NOT OBSERVED.
- O7 continúa UNKNOWN/OPEN: capacidad estática confirmada, configuración efectiva R1 no demostrada y enforcement de exclusión no demostrado. La siguiente prueba, si se autoriza, debe estar ligada a una invocación/ventana R1 concreta; no repetir el censo P09 ni la captura anterior.
- Evaluación actualizada: commit `9d24b401fe1c134e4731a20828b6ce0092b85df5`, blob `4e630342c06268a70334ed74957b7470eb066812`.
- Solo documentación y análisis estático. Sin runtime, tests, CI, workflows, Termux/POCO ni efectos protegidos. `authorization: NOT_EVALUATED`; STOP permanece.


---

## DELTA — COBERTURA REAL DE TESTS B2/B3 REVISADA (2026-11-27)

- Inspección estática (sin ejecutar tests) de `continuity-store.test.mjs`, blob `1219b88a78d4c2994e004566905a778ad3b67183`, y `chronicle-store.test.mjs`, blob `8e182932ae98ad40c3655f6be3bf5e0585bfac26`, contra el snapshot `d8b5ca8`.
- Cobertura existente que sí debe reconocerse: owner malformed/oversized fail-closed; stale lock fail-closed; contender interproceso espera mientras existe lock; retries de cleanup; persistencia confirmada separada de handoff fallido; rechazo de reintento en el mismo proceso tras release failure; Chronicle no borra lock cuyo token ya aparece distinto al momento de lectura.
- Gaps que permanecen: (1) no se demuestra reemplazo del lock entre el token check y `rm(lockPath)`, ni vínculo atómico entre objeto validado y objeto eliminado; (2) la prueba de BLOCKED persistente verifica el marcador process-local en el mismo proceso, no un nuevo proceso tras restart/crash; el test interproceso reanuda después de retirar explícitamente el lock; (3) no son pruebas de fsync, power-loss ni orden durable.
- B2: CONTRADICTED-CODE/GAP; B3: CONTRADICTED-CODE/GAP; P07-C UNKNOWN/BLOCKING; P05-C RATIFICADA/P05 OPEN. No describir el suite como carente de tests de lock, pero tampoco elevar esta cobertura parcial a PASS.
- Evaluación ampliada: commit `29d7359082e92f21fbafcc4be46f9f4464d91b5c`, blob `b9e31dbf128992818ca829214a1404d3879dec30`.
- Solo inspección estática/documentación. No se ejecutaron tests, CI, runtime, Termux/POCO ni efectos protegidos. `authorization: NOT_EVALUATED`; STOP permanece.

---

## DELTA — CAPTURA R1 TERMUX / PACKAGE LAUNCHER PREFLIGHT (2026-11-27)

- El propietario aportó una nueva captura de solo lectura a las 2026-11-27 04:25:19Z. Desde Termux HOME: `NEXO_STATE_PATH=UNSET`, `NEXO_LUMINA_MEMORY_PATH=UNSET`; `npm pkg get scripts.assistants` falló con `ENOENT` porque no estaba en el repositorio.
- Desde `/data/data/com.termux/files/home/aldea-ia`: branch local `main`, HEAD reportado `1834182a2eaf4b1bfe59f9802ce3e49fc89b2ca7`, script `assistants` = `node scripts/assistants.mjs`; ambas variables continuaron `UNSET`.
- Esta evidencia confirma el estado de esas variables en esa sesión y la declaración del package script en ese checkout. No es una invocación real: no se ejecutó `npm run assistants`; por tanto, el entorno efectivo del proceso hijo, la activación/uso RAW-1 y la exclusión del Continuity protegido siguen sin demostrarse.
- Evidencia preservada: `NEXO_NCS/PROOF/NCS_M0_R1_TERMUX_ENVIRONMENT_LAUNCHER_PREFLIGHT_2026-11-27.md`, commit `c94b55e6434c77090c53df098622525e4a0a8df3`, blob verificado `d75a049c647ae3e72ec5b5ad42d85997126613dd`.
- El HEAD local reportado `1834182a...` no se equipara al snapshot estático `d8b5ca8720908d926acc18130614cce132a43b5d`.
- Disposición sin cambio: O7 UNKNOWN/OPEN; P07-C UNKNOWN/BLOCKING; P05-C RATIFICADA/P05 OPEN; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; M0 INCOMPLETO. Sin ejecución de asistente, escrituras, pruebas, CI ni cambios de código.


---

## DELTA — TERMUX CHECKOUT RECONCILIATION AFTER RAW-1 PREFLIGHT (2026-11-27)

**Source:** owner-provided read-only Termux transcript in the current session. This record preserves the observed output; it does not assert that the local checkout or working tree was modified by this documentation update.

### Checkout and working-tree state

- Local repository: `~/aldea-ia`
- Branch: `main`
- HEAD: `1834182a2eaf4b1bfe59f9802ce3e49fc89b2ca7`
- `git status --short` reports modified tracked files: `src/exploration.js`, `src/main-stable.js`, `src/movement.js`, `src/simulation.js`, and four visual/settlement audit tests.
- It also reports untracked paths: one filename containing a quoted `how-ref | grep ...` fragment, `lumina-test.log`, multiple `.bak*` files under `src/`, and one filename containing a quoted `... referencia remota ...` fragment.
- These dirty/untracked paths are not part of the NCS evidence record and were not inspected, modified, staged, deleted, or cleaned. Their origin and relevance are UNKNOWN. Do not run broad cleanup or reset commands.

### Launcher and source comparison

- `package.json` at local HEAD declares `"assistants": "node scripts/assistants.mjs"`.
- `git grep` at local HEAD finds the launcher declaration and a workflow invocation at `.github/workflows/lumina-simulation.yml:35`; it finds no `NEXO_LUMINA_MEMORY_PATH` reference in the searched `package.json`, `scripts`, or `.github` paths.
- Local HEAD `scripts/assistants.mjs` blob: `1dc2a8f67acda080205ef61d31a8d297aa8d7d2c`.
- Prior static-analysis snapshot `d8b5ca8720908d926acc18130614cce132a43b5d` had `scripts/assistants.mjs` blob `5d773332acf1f762ea9e2eb48dfcf5a5267470d6`.
- The blobs differ. Direct source comparison confirms that the prior snapshot resolved `NEXO_STATE_PATH` and `NEXO_LUMINA_MEMORY_PATH` from the environment (with defaults), used strict state loading/persistence, and wrote the memory file. The local HEAD version hardcodes `STATE_PATH` to `../world-state.json` and `MEMORY_PATH` to `../.lumina-assistant-memory.json`; it reads state with a fallback and writes the memory file. The local version does not contain the two environment-variable resolutions or the prior `persistState` call.
- Local `package.json` blob: `bb413229b3049efb6de05698a9e852c0e2a61153`; snapshot blob: `a42af401a51fde4d38488d136420506b3ed80b38`. The package script is the same, but the test script lists differ materially. This transcript did not execute tests.

### Interpretation and limits

- The previous RAW-1 finding about an environment-configurable `NEXO_LUMINA_MEMORY_PATH` applies to snapshot `d8b5ca8`, not to the current local HEAD `1834182a`.
- For the current local HEAD, the source statically identifies a fixed relative Lúmina memory destination `../.lumina-assistant-memory.json`; the prior configurable path into Continuity is not present in this file version. This narrows the RAW-1 claim for this exact HEAD, but does not by itself prove runtime exclusion/enforcement, classify every possible writer, or close O7.
- The checkout is dirty. The transcript does not establish whether the modified/untracked files are related to NCS, Lúmina, another project activity, or accidental shell artifacts. Preserve them untouched pending owner-directed classification.
- No assistant invocation, Node execution, tests, CI, device mutation, protected-store access, staging, commit, reset, or cleanup occurred in this observation.
- This is a new local checkout observation, not a new product snapshot integrated into the NCS branch. No claim is made that local HEAD is the current remote product branch HEAD.

### Disposition

- Current local launcher declaration: CONFIRMED.
- Current local `assistants.mjs` source differs from the earlier static-analysis snapshot: CONFIRMED by distinct blob SHAs and direct content comparison.
- Environment-variable RAW-1 path in current local `assistants.mjs`: NOT PRESENT.
- Fixed Lúmina memory write in current local source: STATICALLY CONFIRMED.
- Runtime invocation/environment and complete writer exclusion: NOT OBSERVED / NOT DEMONSTRATED.
- O7: UNKNOWN / OPEN; reassess the scoped RAW-1 claim against this newer source without erasing the older snapshot finding.
- P07-C: UNKNOWN / BLOCKING; P05: OPEN; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

### Exact continuation point

Do not repeat the variable check, launcher declaration check, or source comparison for these exact SHAs. First classify the dirty/untracked working-tree entries without modifying them, and identify the provenance/remote relationship of local HEAD `1834182a`. Then determine whether this newer source snapshot is within the ratified NCS/P09 evidence scope. No invocation of `npm run assistants` is authorized by this record.


---

## DELTA — LOCAL HEAD REMOTE ANCESTRY CHECK (2026-11-27)

- GitHub `fetch_commit` successfully retrieved exact local Termux HEAD `1834182a2eaf4b1bfe59f9802ce3e49fc89b2ca7` from `snowdenxrp/aldea-ia`.
- Commit metadata: message `fix: encode visual audit metadata safely`; authored/committed 2026-09-21; the commit diff touches `functions/api/capture.js` only. This confirms the SHA is a real repository commit, not that the dirty working tree is clean or attributable to that commit.
- GitHub compare `main...1834182a2eaf4b1bfe59f9802ce3e49fc89b2ca7` returned status `behind`, `ahead_by=0`, `behind_by=6018`, with merge base equal to `1834182a...`. The local HEAD is therefore an ancestor of the current remote `main` at comparison time, not its current tip.
- A branch-name search for `1834182a` returned no matching branch. This does not prove the commit was never pointed to by a branch; it only records that the search returned none.
- Interpretation: local `main` is a historical checkout point relative to remote `main`. The 6,018-commit divergence makes it unsafe to treat local HEAD as the current product snapshot or infer that its dirty files match current remote product state. The comparison does not classify the local modifications/untracked files or establish NCS/P09 inclusion.
- No local checkout action, fetch/pull, reset, checkout, clean, staging, commit, launcher invocation, tests, CI, or runtime action was performed. Dirty/untracked paths remain untouched and UNKNOWN in provenance.
- Disposition unchanged: reassess only the scoped RAW-1 claim for the exact local source already compared; do not generalize it to current remote `main`. O7 UNKNOWN/OPEN; P07-C UNKNOWN/BLOCKING; P05 OPEN; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.
- Next step: obtain owner-provided read-only evidence to classify the dirty/untracked paths and determine whether the local checkout is intentionally pinned to a historical snapshot or is an accidental stale clone. Do not modify it to answer that question.

---

## DELTA — TERMUX DIRTY TREE CLASSIFICATION PREFLIGHT (2026-11-27)

**Source:** owner-provided read-only Termux transcript following the ancestry check. No local file was modified by this analysis.

### Remote/tracking refs
- git remote -v reports origin as git@github.com:snowdenxrp/aldea-ia.git for fetch and push.
- git branch -vv reports local main at 1834182a tracking local origin/main at the same SHA.
- This does not contradict the GitHub comparison already recorded: local remote-tracking refs have not been refreshed in this observation; the remote GitHub main was 6,018 commits ahead of that historical commit at comparison time. No fetch/pull was performed.

### Tracked modifications
- Eight tracked files modified: src/exploration.js, src/main-stable.js, src/movement.js, src/simulation.js, and four visual/settlement audit tests.
- Diff summary: 8 files, 297 insertions, 29 deletions; src/simulation.js accounts for 229 additions and 9 deletions in numstat.
- Paths and subject matter indicate simulation/visual-audit work, not NCS documentation or NCS core paths. This is a scope clue, not definitive provenance or ownership attribution. Diff content has not yet been inspected.

### Untracked paths and metadata
- Untracked files include lumina-test.log (10,747 bytes; timestamp 2026-09-22), multiple simulation/movement/needs/spatial .bak files (timestamps 2026-09-22/23), and two anomalous filenames containing shell-command/text fragments.
- Backup names describe incremental simulation work such as survival, emergency-rest, food-priority, rest-loop, discovery-priority, and movement. These are potentially valuable local work artifacts; do not delete or overwrite.
- Two backups src/simulation.js.bak-survival-cycle-v3 and src/simulation.js.bak-survival-cycle-v3b share SHA-256 c2386813af644c1e0abc2e088c9be890b3b5885ab1471a7a6e3cdc388041d022; they are byte-identical according to the supplied hashes.
- The metadata loop failed on the final anomalous filename because git ls-files --others --exclude-standard was consumed as newline-delimited text. A filename containing a newline or other unusual bytes can be split. Its actual metadata/hash remain UNKNOWN; the error does not establish that the file is absent.

### Interpretation and safety
- The checkout is a historical local base with stale local origin/main tracking metadata, plus substantial uncommitted simulation changes and untracked backups/log/artifacts. It is not a clean representation of current remote main and must not be used as the current product snapshot without a separate exact-SHA scope decision.
- The dirty tree appears related to simulation/Lúmina work by path names and backup labels, but definitive provenance remains UNKNOWN pending read-only diff/content inspection and NUL-safe filename inventory.
- No reset, clean, checkout, stash, fetch, pull, stage, commit, launcher invocation, tests, CI, or runtime action was performed. Preserve all local changes and backups.

### Exact next step
Use NUL-delimited path handling (git ls-files -z --others --exclude-standard) to inventory anomalous names safely, then inspect the tracked diff read-only to identify its project/functionality and whether any NCS-relevant path or protected-store reference exists. Do not execute project code. No need to repeat the branch/remote/HEAD ancestry check.

Gate disposition unchanged: O7 UNKNOWN/OPEN; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09 OPEN/UNKNOWN; E2/E3 PARTIAL; authorization: NOT_EVALUATED; commissioning/protected effects STOP; NCS M0 INCOMPLETE.


---

## DELTA — CONTINUACIÓN DE CIERRE M0 Y RECUPERACIÓN DEL ÁRBOL LOCAL (2026-11-28)

**Punto remoto de partida:** rama documental/técnica `ncs-m0-o7-p07c-traceability-2026-11-27`, HEAD anterior `602afee4e0b8d995b7eafd98add338831dc100b2`. Esta continuación se preserva en una rama separada `ncs-m0-active-closure-2026-11-28`; no modifica PR #110 ni PR #111.

### Evidencia local proporcionada por el propietario
- Checkout Termux: rama `main`, HEAD local `1834182a2eaf4b1bfe59f9802ce3e49fc89b2ca7`.
- Cambios tracked: 7 archivos modificados sin preparar y `tests/settlement-state-audit.test.mjs` preparado (42 líneas, +30/-12).
- Diff no preparado: 295 inserciones / 27 eliminaciones en 7 archivos.
- 17 archivos auxiliares `.bak*` y 2 rutas anómalas sin seguimiento; también `lumina-test.log`.
- No se ejecutó reset, clean, checkout, stash, stage, commit ni modificación del árbol. Todo permanece intacto y su procedencia sigue sin clasificarse por completo.

### Reutilización de evidencia técnica existente — NO REABRIR D5/D6
- D5/D6, geometría `-46..46`, región 8, origen `5:5`, uso dinámico de `getRegionKey()` y test settlement 1 PASS/0 FAIL permanecen como evidencia ya documentada. No repetir la auditoría.
- C3/G2 permanece resuelto en `87decf9ec993b24f88ab2fb38bdeb117f458df3a`.
- P07-C/B2/B3: reutilizar la inspección estática fijada al snapshot de producto `d8b5ca8720908d926acc18130614cce132a43b5d`; blobs Continuity `c1eb81bf74d2df576079b3269ac4db22d87fe7b6`, Chronicle `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`, tests Continuity `1219b88a78d4c2994e004566905a778ad3b67183`, tests Chronicle `8e182932ae98ad40c3655f6be3bf5e0585bfac26`. Estos son los mismos objetos identificados por la reconciliación previa; no representan una nueva auditoría ni un PASS.
- Los gaps siguen siendo: B2 no demuestra identidad atómica entre objeto validado y objeto eliminado frente a sustitución TOCTOU; B3 no demuestra BLOCKED durable después de restart/crash en proceso independiente; no hay evidencia de fsync/power-loss.
- O7 sigue UNKNOWN/OPEN: la configuración efectiva durante la invocación R1 no está demostrada.

### Autoridad y límites aplicados
- Ratificación V2.1 registrada en commit `7d89f37f14f81c9eb25e051515a91d3e931cd13d`: permite trabajo técnico M0 acotado sobre contratos ratificados, cambios de código/tests/workflows y CI con sus salvaguardas.
- V2.1 no ratifica P07 V2.3, no cambia `authorization: NOT_EVALUATED`, no levanta STOP y excluye cambios a PR #110, modificaciones del entorno Termux/POCO, commissioning y efectos protegidos.
- No se seleccionó mecanismo nuevo. No se modificó código ni tests. No se ejecutó CI ni runtime.

### Próxima unidad de trabajo
Resolver primero la frontera de implementación sin tocar PR #110: identificar un target de código M0 autorizado y separable del PR excluido, y evaluar los oráculos vigentes de P07 V2.2 sin aplicar normativamente V2.3 no ratificada. Después abordar B2/B3 con un candidato que satisfaga O1–O9; no inventar marker, lock hermano, tombstone, epoch, daemon o journal ni convertir detección/retención en PASS.

**Disposición:** P05-C RATIFICADA / P05 OPEN; P07-C UNKNOWN/BLOCKING; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETO.

**Regla operativa reiterada:** antes de cualquier inspección, consultar STATUS/handoff/protocolo de no repetición y reutilizar blobs/SHAs vigentes. Cada avance o respuesta sustantiva se preservará con commit y verificación remota antes de continuar. No afirmar guardado hasta comprobar commit y contenido remoto.


---

## DELTA — PRECEDENCIA P07 V2.2+V2.3, DECISIONES OWNER Y TARGET B2/B3 (2026-11-28)

**Corrección de precedencia:** el checkpoint anterior contenía una afirmación desactualizada al decir que P07 V2.3 no estaba ratificada. La decisión propietaria posterior prevalece: `NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md`, blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`, ratifica los tres documentos V2.2 y los tres deltas V2.3. La punta remota de la rama de ratificación es `c8bc045f1eabd584090f99e9c8092f80df433b60`. V2.3 es normativa vigente solo como delta en los puntos que corrige; no selecciona mecanismo ni cierra P07.

**Decisiones propietarias ya ratificadas y no reabrir:**
- P07-A: raíz única explícita; aliases/rutas ambiguas no aceptadas por defecto, STOP/UNKNOWN.
- O6/G5: reclasificación manual del propietario por incidente, con expediente; ninguna señal técnica autoriza readmisión.
- APP-OWNER: atribución estricta del objeto exacto a operación/rol/lifecycle; si no se demuestra, retener residuo.
- Residuos: retención indefinida en M0; sin TTL, cuota ni purga automática.
Fuente: `NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md`, blob `6cc5b21448abc3d31e284aebda0d1b7be3e32514`.

**Target de código identificado sin modificar PR #110:**
- PR #110 permanece OPEN/DRAFT; head branch `ncs-lumina-decoupling-2026-10-29` en `d8b5ca8720908d926acc18130614cce132a43b5d`; base `ncs-clean-architecture` en `4d6432cd74af7c24c15b5a3c4bd1dbb79f181bc8`.
- Su lista de cambios incluye `continuity-store.mjs`, `continuity-service.mjs` y `continuity-store.test.mjs`; la rama del PR y el objeto PR quedan inmutables.
- `ncs-m0-active-closure-2026-11-28` desciende del snapshot de producto y los cinco blobs de Continuity/Chronicle y tests consultados coinciden exactamente con el head de PR #110. Por ello existe baseline reproducible para una rama hija M0 independiente. Ningún cambio se hará en la rama/head del PR ni se actualizará el PR.

**Paquete de diseño preservado:** `BUILD/NCS_M0_B2_B3_VERIFIABLE_DESIGN_PACKAGE_2026-11-28.md`, creado en commit `d1efbce253bb87063ec1b784184acaeed9d0d83e`. Define oráculos B2/O4 y B3/O1-O2-O5-O6 a partir de V2.2+V2.3 y decisiones propietarias; no elige mecanismo, no implementa y no ejecuta pruebas.

**Siguiente trabajo:** comparación de mecanismos contra criterios ratificados y la matriz Android/Termux ya existente, sin repetir el análisis de los mismos blobs ni el fingerprint histórico. Luego, solo si hay mecanismo compatible, rama hija independiente, implementación y tests con revisión independiente. O7/P09/O8/E2-E3/O9 y dependencias P05/P01/P02 permanecen gates separados.

**Estado:** P05 OPEN; P07 OPEN; P07-C UNKNOWN/BLOCKING; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETO. Sin cambios en runtime/tests/workflows/PR #110/#111/Termux/POCO; sin tests/CI/syscalls ni efectos protegidos.


### DELTA — SUFICIENCIA DE CANDIDATOS B2/B3 (2026-11-28)

Se preservó `BUILD/NCS_M0_B2_B3_CANDIDATE_SUFFICIENCY_REVIEW_2026-11-28.md`, commit `6f3562244522550406acc00a349f7a3d80da3d26`. Es una evaluación incremental contra V2.2+V2.3 y las decisiones D1–D4/O6 ratificadas; reutiliza la comparación Android/Termux previa y la matriz O1–O9, sin repetir el barrido de código ni el fingerprint.

Conclusión técnica: ningún candidato individual documentado satisface B2/O4 + B3/O1/O2/O5 y sus dependencias. Node path APIs/token/unlink y lock file/PID/TTL son insuficientes; dirfd/openat2 solo restringe resolución; flock/fcntl/OFD solo coordina participantes cooperativos mientras vive el lock; SQLite podría persistir estado si se configura/verifica, pero no resuelve por sí sola el namespace externo ni cleanup replacement-safe. La composición dirfd/openat2 + lock de kernel + estado transaccional independiente queda como hipótesis de investigación, no arquitectura seleccionada ni demostrada.

B2 requiere APP-OWNER, seam interno real y oráculo del objeto efectivamente afectado; ante atribución ambigua se retiene el residuo. B3 requiere BLOCKED fuera del proceso, crash real y lectura independiente, sin readmisión por PID/edad/ausencia/ENOENT; O6 exige decisión manual del propietario por incidente. D4 mantiene retención indefinida.

**Mecanismo seleccionado: NINGUNO.** B2/O4 UNKNOWN/BLOCKING; B3/O1/O2/O5 GAP/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09/O7 OPEN/UNKNOWN; O8 UNKNOWN; O9 PARTIAL. Sin cambios ejecutables ni pruebas/CI/syscalls/Termux/POCO.


### DELTA — DESCOMPOSICIÓN ADVERSARIAL DE COMPOSICIÓN B2/B3 Y CORTES DE CRASH (2026-11-28)

Se preservó `BUILD/NCS_M0_COMPOSED_ADMISSION_CRASH_CUT_ANALYSIS_2026-11-28.md`, commit `7bc596e0904594adce97aee42166884bcea6bef2`. Reutiliza la matriz O1–O9 reconciliada y los deltas P07 V2.3 ratificados; no reabre los blobs de implementación ya auditados.

Hallazgo: la composición debe separar admisión viva, estado persistente, resolución anclada, APP-OWNER y oráculo del seam real. Un lock de kernel solo serializa mientras vive; un registro transaccional podría conservar un estado no disponible, pero necesita CAS/linealización, anclaje de namespace, VFS/sidecars, durabilidad y anti-reinitialization probados. dirfd/openat2 no vuelve unlinkat una operación compare-and-unlink. Se documentaron nueve contraejemplos, incluidos crash tras lock, carrera de CAS, sustitución de registro/lock, cleanup de sustituto, ENOENT fail-open, APP-OWNER inferido y RAW-1.

Se explicitó la máquina semántica candidata AVAILABLE / OWNED / BLOCKED-UNKNOWN y sus cortes de crash, sin escoger representación ni afirmar que OWNED satisface automáticamente la literalidad O1. Se requiere demostrar que toda nueva invocación interpreta cualquier estado durable no resuelto como STOP/BLOCKED, y que no hay recreación silenciosa como AVAILABLE.

**Resultado:** composición = HIPÓTESIS DE TRABAJO, no arquitectura seleccionada. Mecanismo NINGUNO. B2/O4 UNKNOWN/BLOCKING; B3/O1/O2/O5 GAP/UNKNOWN; O7/P09 UNKNOWN/OPEN y claim amplio afectado por RAW-1; O8 UNKNOWN; O9 PARTIAL; P05/P07 OPEN; P07-C UNKNOWN/BLOCKING; M0 INCOMPLETO. Sin cambios ejecutables ni pruebas/CI/syscalls/crash injection/Termux/POCO.


### DELTA — TRAZABILIDAD A1–A5 / B1–B6 DE ACTORES Y OBLIGACIONES (2026-11-28)

Se preservó `BUILD/NCS_M0_A1_A5_B1_B6_ACTOR_AND_OBLIGATION_TRACEABILITY_2026-11-28.md`, commit `0fd2bf856cf944e1e7deaadb4230586f90e9ed54`. Esta unidad ejecuta la siguiente acción indicada por el contrato O7/P07-C del 2026-11-26: correlaciona el inventario ya existente de actors/paths, RAW-1/RAW-2, entrypoints y O1–O9 con A1–A5/B1–B6. No repite búsquedas Termux ni auditoría de los mismos blobs.

Hallazgos de trazabilidad: los entrypoints Nexo/Chronicle y APIs inferiores path-based están identificados, pero P09 sigue OPEN/UNKNOWN por pre-read, loaders no literales y consumidores externos. RAW-1 (`assistants.mjs` + `NEXO_LUMINA_MEMORY_PATH`) es una capacidad de escritura directa por alias; su ausencia en el shell Termux capturado solo acota ese instante. Por tanto, el claim amplio que incluya esa capacidad sin exclusión/enforcement está CONTRADICTED; un claim R1 más estrecho permanece UNKNOWN/STOP hasta demostrar exclusiones positivas. RAW-2 y `simulate.persistState(statePath)` se mantienen como capacidades condicionales, no como alias activos observados.

B1 permanece UNKNOWN por target/namespace; B2 CONTRADICTED-CODE/GAP por cleanup por nombre y falta de seam APP-OWNER; B3 GAP/CONTRADICTED-CODE por estado process-local, PID/edad y ENOENT; B4 política manual por incidente ratificada, enforcement/procedimiento verificable GAP; B5 sin crash tests/target durability; B6 bloqueado por conjunto. O7/P09 son gates separados.

**Siguiente cuestión verificable:** definir qué claim R1 exacto puede sostenerse sin incluir RAW-1/RAW-2 como escritores habilitados y qué evidencia positiva los excluye del activo protegido durante toda la ventana. UNSET no es prueba de exclusión. No modificar Lúmina, sus scripts ni configuración como parte de esta unidad.

**Estado:** P09 OPEN/UNKNOWN; O7 CONTRADICTED para claim amplio con RAW-1 y UNKNOWN/STOP para alcance estrecho no probado; B2/O4 UNKNOWN/BLOCKING; B3/O1/O2/O5 GAP/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; P05/P07 OPEN; P07-C UNKNOWN/BLOCKING; M0 INCOMPLETO. Sin cambios ejecutables ni pruebas/CI/syscalls/crash injection/Termux/POCO.


---

## DELTA — ALCANCE R1 RECONCILIADO CON RAW-1 / RAW-2 (2026-11-28)

Se actualizó el documento canónico de trazabilidad existente `BUILD/NCS_M0_A1_A5_B1_B6_ACTOR_AND_OBLIGATION_TRACEABILITY_2026-11-28.md` en commit `e3af8bb6d0324d17247cfd36dadd6865543ec156`, blob `ce84de19346fc57341d18d736d9d5b7b051fd994`, sección 8. Esta reconciliación reutiliza las decisiones R1 del 2026-11-02, el perímetro O7/P07 ratificado el 2026-11-27 y las pruebas ya preservadas; no crea una nueva decisión propietaria ni repite inventarios.

**Conclusión precisa:** R1 sí permite sostener un claim normativo de autorización/control operacional delimitado: durante una ventana identificada, el propietario es el único lanzador autorizado desde una sesión interactiva Termux manual; ningún otro escritor está autorizado; actores relevantes no controlados o no clasificables activan STOP; los riesgos residuales UNKNOWN aceptados permanecen explícitos. R1 no es una garantía de aislamiento técnico ni afirma que todas las rutas de código sean incapaces de alcanzar el activo.

**Aplicación al perímetro ratificado:** cualquier capacidad Lúmina, alias, path, launcher o proceso que pueda afectar Continuity, sus locks/temporales/publicación/root/namespace sigue dentro de O7. RAW-1 no se excluye por separación de stores ni por variables UNSET: su capacidad estática condicional está confirmada en snapshot `d8b5ca8`, pero uso runtime no observado y exclusión no demostrada. RAW-2 mantiene clasificación más estrecha: path configurable confirmado, overwrite del Continuity existente NOT DEMONSTRATED por la validación de schema previa. La captura UNSET en shell no es invocation-bound y pertenece al HEAD local histórico `1834182a`, distinto del snapshot estático `d8b5ca8`.

**Evidencia que falta:** vincular en una ventana R1 concreta el destino/objeto exacto, launcher autorizado, proceso y entorno efectivo del hijo; demostrar que RAW-1 no se lanzó o que su path efectivo no puede resolver al perímetro protegido; y mantener control de actores relevantes durante la ventana. La evidencia actual no satisface esos puntos. No se ordena ni autoriza una nueva operación Termux.

**Estado sin promoción:** R1 ACCEPTED BY OWNER (normativo); E2/E3 PARTIAL/NOT CLOSED; RAW-1 STATIC CONDITIONAL WRITER CONFIRMED / runtime NOT OBSERVED / exclusion NOT DEMONSTRATED; RAW-2 overwrite NOT DEMONSTRATED; O7 UNKNOWN/OPEN; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05 OPEN; B2/O4 UNKNOWN/BLOCKING; B3/O1/O2/O5 GAP/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETO.

No hubo cambios ejecutables, tests, CI, workflows, PR #110/#111, Termux/POCO ni stores. No se declaró PASS ni cierre de gate.


---

## DELTA — CONSISTENCIA DE TRAZABILIDAD R1 Y SIGUIENTE DEPENDENCIA B1/O8 (2026-11-28)

Se corrigieron dos conclusiones heredadas en `BUILD/NCS_M0_A1_A5_B1_B6_ACTOR_AND_OBLIGATION_TRACEABILITY_2026-11-28.md` que habían quedado desactualizadas tras la reconciliación R1 §8. La actualización se preservó en:
- commit `f3992b14a8ad356c5de7f4485ef9c6306a5d075d`, blob `3e95def180627a54dd5f2066604126d5f4747d52`: separa aceptación normativa R1 de evidencia operacional E2/E3 y corrige la clasificación de O7 a UNKNOWN/OPEN.
- commit `e31ee40c73b140d1543a94705a11ef751cbc3c2b`, blob `2afc6e439bfc585fa5ee45250141f0b16cb0f021`: sustituye la pregunta R1 ya resuelta por la siguiente dependencia real B1/O8.

**Corrección de consistencia:** R1 ACCEPTED BY OWNER es una decisión de autorización/control operacional delimitado, no una garantía de aislamiento. No exige inventario/exclusión universal de Android. RAW-1 mantiene capacidad estática condicional confirmada; uso runtime no observado y exclusión del perímetro no demostrada. O7 permanece UNKNOWN/OPEN; no se cambia a PASS ni se atribuye escritura efectiva.

**Siguiente dependencia concreta:** B1/O8 requieren fingerprint del target R1 real, filesystem/namespace, raíz canónica, permisos y condiciones de durabilidad ligados a SHA y ventana. Un scratch fixture o CI puede probar lógica, pero no cerrar el target Android/Termux ni O8. La rama no contiene evidencia nueva suficiente de ese fingerprint; no se inventa target ni se inspecciona/modifica Termux/POCO desde esta revisión. B5 tampoco puede reclamar durabilidad del target sin esta base.

**Estado sin promoción:** B1 UNKNOWN; O8 UNKNOWN; B5 GAP/UNKNOWN; O7 UNKNOWN/OPEN; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05 OPEN; E2/E3 PARTIAL; O9 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETO.

No hubo cambios de código/tests/workflows/configuración, no se ejecutaron tests/CI/syscalls/crash injection, no se modificaron PR #110/#111 ni Termux/POCO/stores. No se declaró PASS ni cierre de gate.


---

## DELTA CORRECTIVA — FINGERPRINT HISTÓRICO PARCIAL DEL TARGET R1 (2026-11-28)

**Corrección de precisión:** la delta anterior dijo que no había evidencia nueva suficiente de fingerprint del target; eso no debe interpretarse como ausencia de fingerprint histórico. El expediente `BUILD/NCS_M0_TERMUX_R1_OWNER_ACCEPTANCE_AND_E2_E3_EVIDENCE_2026-11-02.md`, blob `3ba45d5fd9e9e3912047f198fc2838e46849ed6f`, sí contiene una caracterización parcial de la publicación restringida previamente autorizada:
- Destino: `$HOME/.nexo-continuity.json`; root canónica `/data/data/com.termux/files/home`.
- Android 16/API 36; UID/GID 10378; contexto SELinux observado `u:r:untrusted_app_27:s0:c122,c257,c512,c768`.
- Verificación independiente posterior: archivo regular, no symlink, UID propietario coincidente con UID Termux, modo `0600`, tamaño 283 bytes y SHA-256 `3a1d5f25f00c7ba0e030fe8b99dda074b48f9b7950bd80d8a86f46de36236a81`.
- La publicación fue una inicialización vacía restringida en la ventana documentada del 2026-11-02; no repetirla ni tocar el objeto.

**Fingerprint aún incompleto para B1/O8/B5:** el expediente no preserva un fingerprint suficiente del filesystem/mount/namespace: `st_dev/st_ino`, mount ID/context, filesystem y opciones de montaje, kernel/runtime exactos vinculados al mismo target/ventana, ni evidencia de fsync(file)/fsync(directory) o power-loss durability. Tampoco demuestra simultáneamente R-OBJ/R-NAME ni que el target histórico sea equivalente al snapshot SHA actual de producto. El preflight del 2026-11-27 pertenece a un checkout local histórico distinto y solo observa variables UNSET; no completa esos campos.

El documento de trazabilidad fue actualizado en commit `3f9b1a35e7aa42869b7706642766bc97e03392d7`, blob `65ab25ffcba51f17ddf94777eaa1ead9ded65129`, con el fingerprint parcial y la lista precisa de faltantes. B1/O8 siguen UNKNOWN; B5 GAP/UNKNOWN. No se inicia una nueva ventana ni se solicita repetir publicación/lectura del objeto. Solo evidencia read-only adicional ya preservada o una futura captura expresamente autorizada y ligada a una ventana podría cerrar la brecha.

Sin acceso al objeto protegido, sin Termux/POCO, sin runtime/tests/CI/syscalls/crash injection y sin cambio de gates. `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETO.


---

## DELTA — P01-G: CEREMONIA CLI PRESENTE, BYPASS DE API SIN CERRAR (2026-11-28)

Se creó `BUILD/NCS_M0_P01_G_AUTHORIZATION_BOUNDARY_REVIEW_2026-11-28.md`, commit `8d428ef424ce12a26c0bdc6e393a0ccf405fe6e4`. Reutiliza la regla P01-G ratificada y el ejercicio histórico; no repite bootstrap ni toca el objeto real.

**Lo que sí está demostrado:** el package script `nexo:continuity:bootstrap` existe; el launcher CLI exige TTY, presenta root/path/destino/snapshot/ventana, calcula digest y exige `PUBLICAR <digest>`. La publicación restringida histórica y su verificación independiente están documentadas. RE-01/RE-02 permanecen IMPLEMENTED/EXERCISED en sus alcances documentados.

**Brecha nueva y concreta:** `continuity-service.mjs` exporta `bootstrapNexoContinuityStore(options)` sin exigir TTY ni confirmación humana; `scripts/nexo-continuity.mjs` reexporta esa API; `createNexoContinuityStore` devuelve `initializeExclusive` directamente. Son superficies estáticas capaces de alcanzar la primera creación sin pasar por la ceremonia CLI. No hay evidencia de que se hayan usado para la publicación real; es capacidad de bypass, no uso runtime demostrado. El digest/expectedDestination no constituye identidad ni autoridad. P09 no demuestra ausencia de consumidores alternos.

**Disposición:** P01-G = regla humana ratificada + camino CLI ejercitado + enforcement de frontera incompleto/UNKNOWN. RE-01/RE-02 no cierran el no-bypass. P09 OPEN/UNKNOWN; E2/E3 PARTIAL; P05 OPEN; P07-C UNKNOWN/BLOCKING; `authorization: NOT_EVALUATED`; ROOT_READY no establecido; commissioning/protected effects STOP; NCS M0 INCOMPLETO.

**Siguiente unidad:** comparar diseños acotados para cerrar no-bypass en primera creación y mapearlos contra el universo P09 declarado. No re-publicar ni tocar el objeto real; no modificar PR #110/#111, Lúmina ni Termux/POCO; no iniciar STEP 7. Sin código/tests/CI en esta unidad documental.


---

## DELTA — P01-G: SUPERFICIES ADICIONALES DE PRIMERA CREACIÓN (2026-11-28)

La revisión P01-G se amplió en commit `f69e0e3c21873c567b9abb32be09ca29e72ff3cd`, blob `4b38e36d477bf03d65b1c8e909024b9bf2f3b76f`.

Además del bootstrap directo y de la fábrica con initializeExclusive, continuity-service.mjs permite openNexoContinuityOwner({allowEmptyInitialization:true}) para crear snapshot vacío cuando falta el store; legacyMemory también puede activar una ruta de inicialización/migración. No se afirma que estas rutas hayan sido usadas en el objeto real. Su capacidad estática confirma que el launcher CLI no es la única superficie write-capable.

Comparación documental de cierres A–D quedó registrada sin seleccionar mecanismo: confirmación humana en cada API; encapsular inicialización; argumento/token/capability caller-supplied (rechazado por autocertificable); o confiar solo en el CLI (insuficiente sin cobertura). El alcance debe incluir initialize, initializeExclusive, bootstrapNexoContinuityStore, allowEmptyInitialization, legacyMemory y todos los reexports/callers.

**Estado:** P01-G RULE RATIFIED / CLI PATH EXERCISED / NO-BYPASS GAP UNKNOWN; RE-01/RE-02 IMPLEMENTED/EXERCISED; E2/E3 PARTIAL; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; NCS M0 INCOMPLETO. Sin cambios ejecutables ni pruebas. No repetir la publicación histórica ni tocar el objeto real.


---

## DELTA — EVIDENCIA ESTÁTICA DE TESTS SOBRE LA API P01-G (2026-11-28)

Se amplió el expediente P01-G en commit `fa30906f1c00b9014c3f12a2147503b575c346b5`, blob `07f734e121412326b68ba94774fa9386d960caee`.

La prueba existente `continuity-bootstrap-launcher.test.mjs` verifica que el CLI sin TTY se detiene; después llama directamente a `bootstrapNexoContinuityStore` y crea un fixture temporal sin ceremonia CLI. `continuity-contract.test.mjs` también ejercita directamente bootstrap y `initializeExclusive` sobre fixtures. Esto confirma por el propio contrato de tests que la API de servicio/store es no interactiva. No es ejecución nueva ni evidencia de que se haya usado para el objeto real. El test de opciones no prueba positivamente `allowEmptyInitialization: true`; esa capacidad se mantiene como hallazgo estático del servicio.

**Consecuencia:** la brecha P01-G no es solo teórica: el camino de test/producto admite inicialización directa en fixtures, mientras el CLI aplica TTY/digest. Para cerrar no-bypass se requiere separar el test seam de la interfaz de producción y mapear todos los callers; no borrar pruebas de store ni cambiar su intención. Tests modificados requieren justificación por requisito y revisión independiente. Ningún test se ejecutó en esta revisión.

Estado sin promoción: P01-G RULE RATIFIED / CLI PATH EXERCISED / NO-BYPASS GAP UNKNOWN; P09 OPEN/UNKNOWN; E2/E3 PARTIAL; P05 OPEN; P07-C UNKNOWN/BLOCKING; M0 INCOMPLETO.


---

## DELTA — CANDIDATO PREFERIDO DE DISEÑO NO-BYPASS P01-G (2026-11-28)

Se preservó `BUILD/NCS_M0_P01_G_NO_BYPASS_DESIGN_CANDIDATE_2026-11-28.md`, commit `a280822d3a639b97cc426289b8ceff402cd95916`.

Recomendación técnica: encapsular las superficies write-capable de primera creación y dejar un único entrypoint de producción detrás de la ceremonia humana ya ejercitada, con guard arquitectónico del import graph P09. La fábrica general no debe exponer initialize/initializeExclusive; open owner no debe auto-inicializar por allowEmptyInitialization ni usar legacyMemory como migración M0; el wrapper de compatibilidad no debe reexportar bootstrap. Los tests de store deben conservar fixtures reales mediante soporte interno de test separado y una prueba adicional de no-bypass, con revisión independiente.

No se recomienda authorized/token/digest como argumento caller-supplied. ESM internal no es aislamiento absoluto; el claim queda limitado a R1/P09, no a procesos hostiles same-UID excluidos por R1.

**No está seleccionado ni implementado.** Antes de código: reconciliar callers exactos P09, comprobar que el cambio puede ir en rama hija sin modificar PR #110/#111 y preservar todos los oráculos de store. P01-G enforcement GAP/UNKNOWN; P09 OPEN/UNKNOWN; E2/E3 PARTIAL; P05 OPEN; P07-C UNKNOWN/BLOCKING; M0 INCOMPLETO.


---

## DELTA — P09 AMPLIADO PARA NO-BYPASS DE PRIMERA CREACIÓN (2026-11-28)

Se actualizó el expediente P09 existente (sin repetir el grafo general) en commit `d8c85455329c39202c82e08d1da7d893adb2ae46`, blob `a3502b8a6db8435e56ca02ec787aa2262bcc43d1`.

Se añadieron las superficies exactas: bootstrapNexoContinuityStore directo, reexport de compatibilidad, initialize/initializeExclusive del store factory, allowEmptyInitialization y legacyMemory; y se contrastaron con tests existentes que permiten bootstrap directo en fixtures sin TTY. El guard de import graph actual clasifica dominios/roots pero no impone que solo el launcher pueda alcanzar la primitive de primera creación.

**Resultado:** P09 general OPEN/UNKNOWN; P09 bootstrap no-bypass GAP/UNKNOWN; P01-G regla ratificada + CLI path ejercitado + enforcement completo no demostrado; RE-01/RE-02 IMPLEMENTED/EXERCISED en alcance histórico; E2/E3 PARTIAL. Sin código/tests/CI ni acceso al objeto real. No se promueve ningún gate.


---

## DELTA CORRECTIVA — ATRIBUCIÓN DE CALLERS P01-G / P09 (2026-11-28)

Las revisiones P09 y P01-G se precisaron en commits:
- P09: `64df5dd58bf5afd1d3b5af1516f10370384ad3b4`, blob `2fe73631565e24aa9f09d15e1c40345dd6289f9f`.
- P01-G: `4917318efb21b607d06fb843a3d751d832e0b00d`, blob `fecfde36b74c39fdf385c90c4309dd01ee6db3da`.

El caller productivo conocido Chronicle append bloquea `initializeContinuity=true` antes de store I/O; no atribuirle ejercicio del bypass allowEmptyInitialization. En el set de archivos revisado, el caller productivo visible de bootstrap directo es el CLI; las llamadas directas adicionales observadas son tests sobre fixtures. No hay evidencia de uso runtime alterno sobre el objeto real.

La brecha permanece porque bootstrap/store/initialize APIs y reexports son superficies importables, y consumidores externos/dinámicos no están cerrados por P09. La clasificación correcta es capacidad estática + cobertura incompleta, no explotación ni caller productivo alterno observado.

Estados: P01-G enforcement GAP/UNKNOWN; P09 OPEN/UNKNOWN; E2/E3 PARTIAL; P05 OPEN; P07-C UNKNOWN/BLOCKING; M0 INCOMPLETO. Sin ejecución de tests/código ni cambios runtime.


---

## DELTA — P01-G/P09: READINESS AUDIT DE NO-BYPASS (2026-11-28)

Se preservó `BUILD/NCS_M0_P01_G_P09_NO_BYPASS_IMPLEMENTATION_READINESS_2026-11-28.md`, commit `f8d61174681ca65059566197723966b2e5fc21b9`, blob `392c14ff1b39651102d2c564155c9009bcbaa2ce`.

La revisión read-only confirmó que los blobs actuales de servicio, store, wrappers, launcher, package y tests coinciden con los citados por la evidencia previa. Se incorporó explícitamente `runNexoContinuityBootstrapCli(argv, io)` como superficie programática exportada adicional: el I/O inyectable no acredita identidad de operador. Se documentó la matriz de tratamiento de bootstrap directo, initialize/initializeExclusive, allowEmptyInitialization, legacyMemory, reexports y test support.

**Resultado:** no-bypass P01-G sigue GAP/UNKNOWN; P09 OPEN/UNKNOWN; E2/E3 PARTIAL. El candidato de encapsulación + launcher único + guard sigue siendo propuesta, no mecanismo ratificado. Próximo paso: decisión propietaria acotada antes de implementación en rama hija; PR #110/#111 intactos. Sin cambios de código/tests/workflows, sin ejecución de tests/CI, sin Termux/POCO/objeto protegido, sin bootstrap ni efectos. P05 OPEN; P07-C UNKNOWN/BLOCKING; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETO.


## DELTA — CHECKPOINT DE INVENTARIO DE CALLERS P01-G/P09 (2026-11-28)

Se preservó el inventario ampliado y las implicaciones para la implementación atómica en [NCS_M0_P01_G_P09_CONTINUITY_CALLER_INVENTORY_CHECKPOINT_2026-11-28.md](BUILD/NCS_M0_P01_G_P09_CONTINUITY_CALLER_INVENTORY_CHECKPOINT_2026-11-28.md), commit `95a2b1ab5e424b924fbe294147f3cd4f7dc28dc4`.

Se confirmaron las superficies de servicio/store, wrapper de compatibilidad, CLI, package script y seis grupos de callers de tests. Los tests de store/contrato contienen oráculos reales de filesystem, locking, exclusividad, carreras y cleanup que deben preservarse; los tests de migración/options deben pasar a probar que el API productivo rechaza legacyMemory/allowEmptyInitialization y no crea destinos, con fixtures seed solo por test support.

El guard de import graph actual no aplica política sobre primitivas Continuity. El inventario de esta unidad es una expansión verificada, no una afirmación de exhaustividad: el code search no devolvió resultados y no es evidencia de ausencia. P09 debe limitar explícitamente el claim al universo declarado y sus superficies comprobables; imports dinámicos calculados/consumidores externos permanecen fuera de lo demostrado.

Sin cambios de código/tests, sin ejecución runtime/CI, sin Termux/R1 ni acceso al objeto protegido. P01-G RATIFICADO / enforcement NOT IMPLEMENTED; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; B1/O8 UNKNOWN; `authorization: NOT_EVALUATED`; protected effects STOP; **NCS M0 INCOMPLETO**.


## DELTA — RECONCILIACIÓN DEL ÁRBOL COMPLETO P01-G/P09 (2026-11-28)

Se amplió el checkpoint de callers en commit `0b95b126b3180e165f9ee93abe65895918a7f972`. La inspección del Git tree recursivo del SHA base `7e8dd92b118aad392780140987c675ea4e733f00` devolvió 3.226 rutas sin truncamiento; se revisaron los módulos productivos Nexo, scripts, 50 tests Nexo y workflows Nexo relevantes.

Hallazgos adicionales: `src/nexo/application/chronicle-append.mjs` es consumidor productivo de service/store, pero su guard bloquea `initializeContinuity=true` antes de cualquier store I/O; el flag redundante se eliminará al convertir open a load-only. `continuity-queries.mjs` usa `loadCurrent`. Se detectaron más callers de fixtures heredados en chronicle-runtime, entrypoint, mission-request-preview, mission-preview-input-resource-limit, repair-owner-lifecycle, repair-session, repair-settlement-crash-cuts, repair-mission-verification, simulation-restart-persistence y temporary-cleanup-bounds. Los workflows M0 acceptance/chronicle/mission-status/repair-crash-cuts/settlement-replay y mission-admission-continuity activan parte de esos tests y deben permanecer alineados con los cambios.

La reconciliación ya no se limita a los cinco tests iniciales. Próximo paso de implementación: diseñar un seam test-only común y migrar todos los fixtures afectados preservando oráculos; confirmar métodos usados por cada consumidor productivo antes de reducir la facade; implementar el cambio atómico y ampliar guard P09 sobre source/package/workflow universe. El inventario estático no demuestra ausencia de imports calculados ni consumidores externos.

No hubo cambios ejecutables ni tests/CI/runtime/Termux/R1/objeto protegido. P01-G RATIFICADO / enforcement NOT IMPLEMENTED; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; B1/O8 UNKNOWN; `authorization: NOT_EVALUATED`; protected effects STOP; **NCS M0 INCOMPLETO**.


## DELTA — IMPLEMENTACIÓN P01-G/P09 Y CI DEL SHA EXACTO (2026-11-29)

Se implementó en la rama hija `ncs-m0-p01g-no-bypass-implementation-2026-11-28` el mecanismo ratificado de encapsulación + CLI único + guard arquitectónico. El registro detallado está en [NCS_M0_P01_G_IMPLEMENTATION_PROGRESS_2026-11-29.md](BUILD/NCS_M0_P01_G_IMPLEMENTATION_PROGRESS_2026-11-29.md).

SHA de código probado: `e356f62560d4eb107bd57f2c5ffc341e8893b91d`. Los nueve checks de GitHub Actions asociados a ese SHA terminaron SUCCESS, incluido el workflow determinista que ejecutó `npm test` completo. El log de ese run confirma que el guard P01-G pasó para los roots estáticos y los imports dinámicos literales declarados, y que las pruebas de store, owner, Chronicle, reparación y cleanup pasaron.

Cambios principales: store público load/conditional-commit solamente; inicializadores movidos a módulo interno; bootstrap de producción alcanzable únicamente desde el CLI foreground confirmado; owner open load-only y rechazo de `legacyMemory`/`allowEmptyInitialization`; retirada de reexports de bootstrap y del runner CLI inyectable; fixtures de tests aislados en `tests/nexo/support`; caller Chronicle append ajustado; tests y workflows M0 actualizados.

La primera ejecución CI en SHA anterior detectó un import duplicado en `simulation-restart-persistence.test.mjs`; se corrigió y la nueva ejecución de nueve checks en `e356f625...` quedó completamente verde.

**Límite:** CI-VERIFIED aplica a ese SHA y al universo probado. P09 general continúa OPEN/UNKNOWN para imports dinámicos calculados, consumidores externos y cargas no soportadas. La revisión independiente de cambios de tests exigida por la ratificación sigue PENDING. No hubo nueva ventana R1, acceso/escritura al objeto real, bootstrap real, commissioning ni efectos protegidos. `authorization: NOT_EVALUATED`; ROOT_READY no establecido; protected effects STOP. P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; B1/O8 UNKNOWN. **NCS M0 permanece INCOMPLETO.**


---

## DELTA — P01-G ADVERSARIAL TEST CORRECTIONS AND EXACT-SHA CI (2026-11-29)

La revisión adversarial de tests se amplió con correcciones focalizadas, sin mezclar P05 ni P07 en la rama P01-G.

SHA exacto de código/tests: `49796e164b4fd34fa9dcd252055414fa1d3143f1`. GitHub Actions confirmó 9/9 workflows SUCCESS con `head_sha` idéntico. El workflow determinista ejecutó `npm test`, el guard P01-G en un paso independiente, el contrato runtime de la fachada pública, las pruebas del CLI foreground (digest correcto, digest incorrecto y expiración), y la regresión de cleanup temporal.

Correcciones:
- El helper de fixtures exige igualdad profunda del snapshot persistido cuando la publicación devuelve conflicto.
- CI invoca el guard P01-G de forma independiente.
- La fachada pública se verifica en runtime: solo `loadCurrent` y `commitIfCurrent`, objeto congelado y sin inicialización al construir.
- El CLI real se prueba con pseudo-terminal sin exportar el runner privado; confirmación exacta publica, digest incorrecto bloquea y ventana expirada bloquea sin escribir.
- El guard canonicaliza rutas relativas/absolutas/`file://`, rechaza aliases no soportados, incluye CommonJS, bloquea loaders calculados en el universo declarado y sigue el cierre transitivo de imports locales.

Checkpoint de revisión: `BUILD/NCS_M0_P01G_TEST_REVIEW_CHECKPOINT_2026-11-29.md`. Run determinista exacto: https://github.com/snowdenxrp/aldea-ia/actions/runs/46225039562.

**Límite de aceptación:** el autor realizó revisión de fuente/diff, pero no se autoaprueba. La aprobación del propietario sobre las modificaciones de tests sigue pendiente conforme a la declaración de autorización M0 ratificada. P01-G no se declara cerrado hasta esa aprobación y la revisión del límite de claim. P09 continúa OPEN/UNKNOWN para consumidores externos y loaders no demostrados; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL. NCS M0 permanece INCOMPLETO. No hubo merge a `main`, nueva ventana R1, operación Termux/POCO, acceso/bootstrap real de Continuity, commissioning, repair ni efectos protegidos. `authorization: NOT_EVALUATED`; protected effects STOP.


---

## DELTA — P01-G FIXTURE CONFLICT ORACLE AND REVALIDATION (2026-11-29)

Se añadió una prueba determinista del caso de carrera R-TEST-03: un escritor competidor publica un snapshot distinto después del preflight de ausencia y antes de la inicialización del fixture. El helper rechaza el conflicto con `NEXO_TEST_CONTINUITY_FIXTURE_CONFLICT_MISMATCH`; la prueba comprueba que el snapshot competidor permanece intacto. El nuevo test está incluido en `npm test`.

SHA exacto de código/tests: `ce2f32b7f5f47eb8122c184e11de2f0718c390e1`. Los cuatro workflows disparados por este cambio terminaron SUCCESS con ese `head_sha`; el workflow determinista confirmó `npm test`, guard P01-G independiente, contrato runtime de la fachada, fixture-conflict test, CLI positivo/expirado/digest incorrecto y cleanup temporal.

Run determinista: https://github.com/snowdenxrp/aldea-ia/actions/runs/46225217972.

La aprobación del propietario sobre las modificaciones de tests sigue pendiente; no hay autoaprobación del autor. P01-G no se declara cerrado. P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; NCS M0 INCOMPLETO. `authorization: NOT_EVALUATED`; commissioning y protected effects STOP.


## DELTA — P01-G OWNER APPROVAL AND FOLLOW-UP GUARD REVIEW (2026-11-29)

El propietario aprobó expresamente las modificaciones de tests P01-G descritas en el checkpoint, limitado a continuar su revisión/cierre dentro de la autorización M0 ya ratificada. No aprueba P09/P05/P07-C ni commissioning/efectos protegidos; no sustituye revisión independiente ni CI exacto.

La revisión independiente identificó una omisión adicional del guard: `module.require()` y `process.mainModule.require()`. Se añadieron extracción de imports literales y rechazo de llamadas calculadas, con self-checks, en SHA de código/tests `68bb9469cac6f186c637f84a0d4a5417655d1446`. La fuente se recuperó de GitHub y se confirmó la presencia de las correcciones. CI exacto para ese SHA está PENDIENTE; los checks del SHA anterior no se heredan.

P01-G OPEN hasta CI exacto y aceptación del límite de claim; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; NCS M0 INCOMPLETO. `authorization: NOT_EVALUATED`; commissioning/protected effects STOP.


## DELTA CORRECTIVA — P01-G CI EXACTO Y LÍMITE P09 (2026-11-29)

La nota anterior que dejaba CI del SHA `68bb9469cac6f186c637f84a0d4a5417655d1446` como pendiente queda SUPERADA. Se recuperaron los check-runs y workflow-runs de GitHub: **9/9 SUCCESS**, todos con `head_sha` idéntico al SHA de código/tests. El workflow determinista ejecutó `npm test`, guard P01-G independiente y cleanup bounds; su log confirma además facade runtime, fixture conflict oracle y CLI positivo/expirado/digest incorrecto. Runs: 46229820067, 46229820049, 46229820097, 46229820066, 46229820094, 46229820085, 46229820077, 46229820140, 46229820084.

Disposición: P01-G no-bypass enforcement CI-VERIFIED dentro de los roots/universo de repositorio declarados. No prueba ausencia universal de loaders calculados no reconocidos, consumidores externos/procesos fuera del repositorio ni evidencia de ventana R1. P09 general permanece OPEN/UNKNOWN. La última rama remota continúa aislada; no se modifica `main`, PR #110 ni PR #111. P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; O7 UNKNOWN/OPEN; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETO.


## DELTA — P09 PRE-READ ADMISSION DEPENDENCY CHECKPOINT (2026-11-29)

Se creó rama hija aislada `ncs-m0-p09-pre-read-admission-implementation-2026-11-29` desde el checkpoint P01-G documental `b2e4238fc645d2717476a89acb74cc3bf681d0ea`. Se preservó [NCS_M0_P09_PRE_READ_ADMISSION_DEPENDENCY_CHECKPOINT_2026-11-29.md](BUILD/NCS_M0_P09_PRE_READ_ADMISSION_DEPENDENCY_CHECKPOINT_2026-11-29.md), commit `327712f6ea7e60f660a5d7fbcf0cd59be1da77e2`, blob `333e9924368c95d33fb7f91af3e5afe181b0e317`.

Reutiliza D1–D6 ratificadas y los inventarios existentes. La inspección focalizada del source actual confirma que las cinco APIs públicas de query/preview siguen path-based y hacen `loadCurrent()` sin contexto de admisión; Chronicle crea stores y lee ambos (`chronicleStore.loadCurrent` línea 319, `continuityStore.loadCurrent` línea 324) antes de `openNexoContinuityOwner` línea 335. No se repitió el censo de 188 archivos ni el grafo histórico.

No se implementa todavía la admisión: P05 sigue OPEN (C ratificada, enforcement durable/interproceso y readmission sin resolver); P07-C sigue UNKNOWN/BLOCKING y P07 V2.3 no está ratificada; P08 conserva cuestiones de gramática/compatibilidad CLI; P09 externo/dinámico permanece UNKNOWN. Inventar un lock o cleanup path-based aquí violaría los gates. La rama queda como preparación controlada; sin cambios runtime/tests/workflows ni operación de dispositivo.

P01-G bootstrap no-bypass: CI-VERIFIED dentro de roots/sintaxis declarados en SHA `68bb9469cac6f186c637f84a0d4a5417655d1446` (9/9 Actions exact-SHA). P09 pre-read: OPEN/NOT ENFORCED; P09 externo/dinámico: UNKNOWN/OPEN. P05 OPEN; P07-C UNKNOWN/BLOCKING; P08 OPEN; O7 UNKNOWN/OPEN; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; **NCS M0 INCOMPLETO**.


### Verificación de aislamiento de ramas — 2026-11-29

GitHub confirmó tras crear y actualizar la rama hija P09:
- `main` permanece en `49495f8105e80ad5a98c63fe5cc0ed64ecfd7cb6`.
- PR #110 permanece OPEN/DRAFT, head `d8b5ca8720908d926acc18130614cce132a43b5d`, base `4d6432cd74af7c24c15b5a3c4bd1dbb79f181bc8`.
- PR #111 permanece OPEN/DRAFT, head `ae6234f71d773a4d9276bbc1810fa71edd6f1eee`, base `0ba10bdee61e34e8592fa3138499f5e6337d3b0a`.
- Rama de trabajo P09 head: `c2e00f0a163ff14a205aebc4dfc7d9c43752b566`.

No se modificaron main ni los heads/bases de PR #110/#111.

## DELTA CORRECTIVA — PRECEDENCIA DE RATIFICACIONES P07 (2026-11-29)

La nota del checkpoint P09 que afirmaba «P07 V2.3 no está ratificada» queda SUPERADA por el acta primaria del propietario recuperada directamente de GitHub:

- `DECISIONS/NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md`, blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`: ratifica los tres documentos P07 V2.2 como base y los tres P07 V2.3 como delta normativa/oráculos/trazabilidad, solo en los puntos corregidos.
- `DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md`, blob `6cc5b21448abc3d31e284aebda0d1b7be3e32514`: ratifica P07-A (raíz única; aliases ambiguos STOP/UNKNOWN), O6/G5 (reclasificación manual del propietario por incidente), APP-OWNER estricto (objeto/operación/rol/lifecycle) y retención indefinida de residuos durante M0.

Alcance: decisiones de contrato/política; no seleccionan mecanismo, no demuestran enforcement, no declaran actores COVERED, no cierran P05/P07/P09/O7/O8/O9/E2/E3, no cambian `authorization: NOT_EVALUATED` ni levantan commissioning/efectos protegidos STOP.

**Estado corregido de dependencias:** P07 V2.2+V2.3 documentalmente RATIFICADO; P07-A y O6/G5/APP-OWNER/residuos ratificados como política. P05 sigue OPEN por enforcement durable/interproceso y resolución no implementados; P07-C sigue UNKNOWN/BLOCKING (B2 replacement-safe y B3 durable BLOCKED no demostrados); P09 pre-read sigue OPEN/NOT ENFORCED y externos/dinámicos UNKNOWN; P08 mapping está RATIFICADO pero resolver/gramática/compatibilidad efectiva siguen pendientes. Mecanismo P07 seleccionado: NINGUNO.

La secuencia continúa con reconciliación focalizada de B2/B3 y O1/O2/O4/O5/O6 contra las decisiones del 27-11, sin repetir el inventario estático ni el análisis crash-cut existentes. No runtime/tests/CI/Termux/POCO/stores/bootstrap/cleanup/readmission/commissioning ni efectos protegidos en esta actualización.

NCS M0 permanece **INCOMPLETO**; `authorization: NOT_EVALUATED`; commissioning y efectos protegidos **STOP**.

## DELTA — CRUCE B2/B3 CONTRA DECISIONES RATIFICADAS (2026-11-29)

Se completó la reconciliación focalizada de las decisiones del 27-11 con los gates B2/B3 y O1/O2/O4/O5/O6, sin repetir inventarios ni crash-cut analysis.

Artefacto: [NCS_M0_B2_B3_RATIFIED_DECISIONS_TO_EVIDENCE_CROSSWALK_2026-11-29.md](BUILD/NCS_M0_B2_B3_RATIFIED_DECISIONS_TO_EVIDENCE_CROSSWALK_2026-11-29.md), commit `174947d127e0d22f9f9186ff1fed837d60c02816`.

Resultado:
- B2/P07-C sigue UNKNOWN/BLOCKING: APP-OWNER/FS-OWNER, R-OBJ/R-NAME y el seam real deben demostrar que el objeto comprobado es el afectado. Ninguna familia de mecanismos evaluada satisface esa atribución/replacement-safe cleanup.
- B3/P05 sigue OPEN: ningún mecanismo demuestra BLOCKED durable, observable por proceso independiente, anti-reinitialization y crash consistency en el target.
- O1/O4/O5 continúan GAP/UNKNOWN; O2 está decidido como política pero enforcement abierto; O6/G5 tiene autoridad manual ratificada, con evidencia operativa por incidente pendiente.
- P07 V2.2+V2.3, P07-A, O6/G5, APP-OWNER y retención de residuos permanecen ratificados solo dentro de sus límites. Mecanismo seleccionado: NINGUNO.
- Próximo paso permitido: prueba de suficiencia/no-suficiencia de la composición candidata por propiedad y contraejemplo, sin seleccionar ni implementar primitiva. Cualquier claim de syscall/binding/filesystem real requiere fingerprint/ventana R1.

No hubo cambios runtime/tests/workflows ni ejecución CI, R1, Termux/POCO, stores, bootstrap, cleanup, readmission o commissioning. NCS M0 sigue INCOMPLETO; `authorization: NOT_EVALUATED`; commissioning/efectos protegidos STOP.


## DELTA — RECONCILIACIÓN B2 CLAUDE Y SUFICIENCIA B2/B3 (2026-11-29)

Rama aislada: `ncs-m0-b2-claude-delta-reconciliation-2026-11-29`. Se conserva la base del cross-review B2 commit `9430fb680715f194653d97572a57f6fa34166930`; no se modifican main ni PR #110/#111.

Artefactos nuevos registrados y verificados por lectura remota:
- `BUILD/NCS_M0_B2_CLAUDE_DELTA_RECONCILIATION_2026-11-29.md`: commit `172c968503ad076bc3cbc57f192a93e5fcbc9224`, blob `87f5f5b2f5a9434e2e9234bf99ea7eef72b42afe`.
- `BUILD/NCS_M0_B2_B3_COMPOSITION_SUFFICIENCY_MATRIX_2026-11-29.md`: commit `b74c000a89119c3a18a22575ef3834af522e1424`, blob `adecd73aa5dcc15984b0cee0812b6d9950a741aa`.
- `BUILD/NCS_M0_B2_ORACLE_SPEC_AND_ACTOR_BOUNDARY_2026-11-29.md`: commit `7152becd8f0bf04aab699d7119e988a529803342`, blob `4770e293d036f94aba9642a9e5ccce093309b892`.

Resultado:
- El inventario estático completo de cinco removedores de locks ya estaba preservado en el cross-review base; no se repite.
- La composición candidata no demuestra B2 ni B3. Esto es insuficiencia de evidencia/diseño actual, no prueba de imposibilidad.
- B2 oracle quedó especificado a nivel contractual (T0–T7, APP-OWNER, R-OBJ/R-NAME, seam destructivo real, nlink/centinelas y fail-closed); el seam real y la observabilidad target siguen sin demostrarse.
- No se declara ningún actor COVERED sin evidencia de control efectivo. RAW-1 mantiene su capacidad documentada; su observación previa con variables UNSET no elimina esa capacidad. Externos/dinámicos permanecen UNKNOWN.
- B2: UNKNOWN/BLOCKING. B3: GAP/UNKNOWN, diferido hasta completar la frontera de evidencia B2. Mecanismo seleccionado: NONE.
- Siguiente paso: revisión adversarial focalizada del oráculo B2 contra los documentos normativos ratificados y evidencia P09/O7 exacta; registrar solo discrepancias concretas, sin repetir caller census ni inventario de removedores.
- No hubo implementación, tests, CI, R1/Termux/POCO, operación de stores, cleanup/reclaim/readmission, commissioning ni efectos protegidos. `authorization: NOT_EVALUATED`; protected effects STOP; NCS M0 INCOMPLETE.


### DELTA CORRECTIVA — CONFORMIDAD DEL ORÁCULO B2 CON P07 V2.2+V2.3 (2026-11-29)

Se revisaron directamente los documentos P07 V2.2 normativo/matriz y V2.3 normativo/oráculo/trazabilidad, además de la evaluación O7/P07-C/P05 del 2026-11-27. La ratificación propietaria del 27-11 hace aplicable V2.2+V2.3 en su alcance documental; los encabezados históricos “NO RATIFICADO” de V2.3 son fotografías previas.

Se añadió al oráculo B2 la enumeración exacta actor_B_class (COVERED, RAW, PRIVILEGED, UNCLASSIFIABLE; NOT_PRESENT cuando no existe B), los campos obligatorios harness_verdict/result_class/product_state/gate_basis/root_claim y la precisión del predicado de centinela/nlink, A-temp/Library-temp/B-sentinel y cleanup owner.

También se acotó RAW-1/RAW-2 al snapshot d8b5ca8720908d926acc18130614cce132a43b5d: RAW-1 es capacidad estática condicional confirmada en ese snapshot; uso runtime no observado en la captura Termux; variables UNSET no demuestran exclusión global. La matriz no es un caller census nuevo ni una declaración de cobertura.

Oráculo actualizado:
- Commit: `3b39bd45ebfa9437e9b57ef033c6bcac0b69c9c4`.
- Blob: `85497ab4d7806d88e439d6bf58d7e4916a8078d8`.

B2 continúa UNKNOWN/BLOCKING. B3 sigue GAP/UNKNOWN y diferido. Mecanismo NONE. Sin implementación, tests, CI, R1, Termux/POCO, stores, cleanup, readmission ni commissioning. `authorization: NOT_EVALUATED`; protected effects STOP; NCS M0 INCOMPLETE.


### DELTA — TRAZABILIDAD DEL ORÁCULO B2 A ESCENARIOS P07 (2026-11-29)

Se añadió mapeo del oráculo B2 a P07-04/05/06/07/08/11/12/15/16/18b/19/21, conservando los límites de actor y resultado de V2.3. La agregación B2 exige todos los escenarios aplicables, APP-OWNER, R-OBJ/R-NAME, seam real, cobertura de actores y dependencias O7/P09 y O8/E2-E3. No existe PASS agregado por aprobar solo serialización COVERED.

Oráculo actualizado:
- Commit: `0388566df7c20c63e9a17413a94b41fa9228f082`.
- Blob: `77de4871c87dd3faca295a570b281994a3ea8517`.

Estado: especificación documental más precisa; no es ejecución ni cierre. B2 UNKNOWN/BLOCKING; B3 GAP/UNKNOWN; mecanismo NONE; sin tests/CI/R1/Termux/POCO ni efectos protegidos.


### DELTA — PAQUETE DE REVISIÓN ADVERSARIAL CLAUDE B2 (2026-11-29)

Se preparó un encargo puntual de solo lectura para Claude sobre el oráculo B2 actualizado, con referencias exactas a los documentos P07 V2.2+V2.3 ratificados, el crosswalk B2/B3 y la evaluación O7. No solicita repetir el inventario de locks, caller census ni crash cuts; no autoriza implementación ni R1.

Artefacto: `BUILD/NCS_M0_B2_ORACLE_ADVERSARIAL_REVIEW_REQUEST_CLAUDE_2026-11-29.md`.
Commit: `bc2e63e476bb0b4b715b589d86860be635f5c4c5`.
Verificación: lectura remota posterior confirmada.

Siguiente acción externa: entregar a Claude ese encargo y traer su respuesta para reconciliar únicamente defectos/gaps concretos. B2 UNKNOWN/BLOCKING; B3 GAP/UNKNOWN, diferido. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP.


### DELTA — RECONCILIACIÓN ADVERSARIAL CLAUDE DEL ORÁCULO B2 (2026-11-29)

Se recibió y contrastó el informe adversarial de Claude contra P07 V2.2 + V2.3 y las fuentes O7/P09 disponibles. Dictamen: **ORACLE INCOMPLETE**; el claim anterior permitía confundir retención/STOP con cierre P07-C, RAW-1/RAW-2 estaban fusionados y faltaban campos/escenarios normativos.

Se verificaron por contenido primario los blobs de ratificación:
- P07 V2.2 + V2.3: `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`.
- P07-A / O6-G5 / APP-OWNER / retención: `6cc5b21448abc3d31e284aebda0d1b7be3e32514`.
La primera acta ratifica expresamente V2.2 base + V2.3 delta y conserva todos los gates abiertos; la segunda ratifica política de atribución/retención, no enforcement.

Artefacto de reconciliación y overlay correctivo:
- `BUILD/NCS_M0_B2_ORACLE_CLAUDE_ADVERSARIAL_RECONCILIATION_AND_CORRECTION_ADDENDUM_2026-11-29.md`
- Commit: `2238afe6828d2d37427d2f3c7aed4e4a7d9fff25`.

El addendum corrige documentalmente: (1) C-SAFE separado de C-GATE; (2) enumeración cerrada actor_B_class y regla anti-inferencia por UID/proceso/instalación/repo; (3) RAW-1 assistants.mjs separado de RAW-2 simulate.mjs/persistState, con niveles de evidencia; (4) T0–T7 ampliado con fd/dirfd, mount/namespace, componentes de ruta y FS-OWNER por objeto/proceso; (5) R-OBJ en T3 debe ser fd-based; (6) predicado de centinela y cambios transitorios; (7) tabla de resultado V2.3 §5.4; (8) clasificación explícita obligatoria P07-01…22; (9) APP-OWNER y agregación; (10) citas de ratificación/D6 y timeline condicional al seam real.

Límites: no se reprodujeron las pruebas dinámicas RAW-1/RAW-2 reportadas por Claude; CI, repair-protocol, P07-18a y ciertos estados APP-OWNER requieren inspección de fuente adicional antes de fijarlos como hechos. No se ejecutó R1 ni pruebas. El addendum no se declara integración final del oráculo: resta completar la matriz 22/22 y verificar esas filas/fuentes.

Estado: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN y diferido; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mecanismo NONE; `authorization: NOT_EVALUATED`; protected effects/commissioning STOP; **NCS M0 INCOMPLETE**. Sin runtime/tests/CI/R1/Termux/POCO/stores/cleanup/readmission.


## DELTA — CLASIFICACIÓN P07-01…22 Y VERIFICACIÓN FOCALIZADA DE FUENTES B2 (2026-11-29)

Se preservó `BUILD/NCS_M0_B2_P07_01_22_CLASSIFICATION_AND_SOURCE_VERIFICATION_2026-11-29.md` en commit `5810a63188334369ff70da61f9e0aa8b5b0bede6`.

La matriz clasifica explícitamente P07-01…22 para el claim B2: 21 APPLICABLE y P07-20 NOT_APPLICABLE al gate B2 por tratar fsync/durabilidad (permanece en P07-D/B3). Los estados BLOCKED describen falta de evidencia/condiciones de ejecución; no son PASS. No se ejecutó ningún escenario.

Lectura estática focalizada de fuentes de la rama:
- RAW-1 `scripts/assistants.mjs` (blob `5d773332acf1f762ea9e2eb48dfcf5a5267470d6`): escritura configurable por `NEXO_LUMINA_MEMORY_PATH` mediante `fs.writeFile`; separada de persistState.
- RAW-2 `scripts/simulate.mjs` (blob `ec322cdff76392d7c99a4f45bf35f76a8b91b667`): `persistState(statePath)` path-based, lock por nombre, temporal + rename y cleanup por nombre.
- `scripts/nexo-repair-protocol.mjs` (blob `aff2cf14a30d49668a30167476c34a51400874d9`): usa `statePath` y `persistState` inyectados; queda UNCLASSIFIABLE hasta trazar callers/factories.
- `src/nexo/core/chronicle-store.mjs` (blob `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`): barrido/cleanup de temporales por nombre y publicación por rename; actor/admisión/seam siguen UNKNOWN.
- `src/nexo/core/continuity-store.mjs` (blob `b573d1dc73292dcc07e4742c8ad1a95a64e80d41`): solo fachada; no atribuirle directamente la implementación interna.

No se reprodujo RAW-1/RAW-2; no se afirma activación en producción ni solapamiento con el objeto protegido. Pendiente: módulo interno Continuity, callers/factories de repair protocol, workflow CI exacto, fuente/seam de P07-18a/18b y revisión completa APP-OWNER/O6 §7/D6.

Estado sin cambio: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mecanismo NONE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE. Sin runtime/tests/CI/R1/Termux/POCO/stores/cleanup/readmission/commissioning.


## DELTA — TRAZA DE FUENTE INTERNA, SEAM RENAME, REPAIR Y CI B2 (2026-11-29)

Se preservó `BUILD/NCS_M0_B2_INTERNAL_SOURCE_SEAM_REPAIR_CI_TRACE_2026-11-29.md`, commit `0332dd1780741637257cfa03e8b3036939025e85`.

Hallazgos estáticos:
- `src/nexo/core/continuity-store-internal.mjs` (blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7`) confirma publicación `writeFile(tempPath)` + `rename(tempPath,filePath)`, barrido/cleanup de temporales por nombre y cleanup de temp por nombre. No demuestra R-OBJ fd-based, APP-OWNER del destino ni continuidad temporal R-NAME.
- `tests/nexo/continuity-store.test.mjs` (blob `5c622a3c3bd95ba996b57e7ee7037f43e33f06da`) y Chronicle test (blob `8e182932ae98ad40c3655f6be3bf5e0585bfac26`) prueban fallos/respuestas perdidas y outcomes después de rename; no se encontró sustitución adversarial antes del rename real. `fsModule.rename` es un punto de inyección candidato, aún no seam P07 V2.3 validado.
- Repair protocol recibe `statePath`/`persistState`/`loadStateStrict` por inyección; wrappers públicos dispatch/entrypoint/session bloquean Option A y runtime-session retorna BLOCKED. El actor para B2 queda UNCLASSIFIABLE hasta trazar callers/factories; no clasificarlo RAW/COVERED por inferencia.
- `chronicle-append.mjs` (blob `898c5af1e93734666e2924a675503739ed17e9bf`) prelee Chronicle y Continuity antes de `openNexoContinuityOwner`; P09 pre-read OPEN/NOT ENFORCED queda corroborado.
- Los cuatro workflows NCS inspeccionados usan Node 22 y no incluyen la rama B2 en sus triggers push. Tienen workflow_dispatch, pero no se ejecutó ni se afirma CI exact-SHA para este checkpoint.

No se modifica código/tests/workflows ni se ejecuta CI/R1/Termux/POCO. Siguiente paso: diseñar y validar documentalmente si el punto `fsModule.rename` puede servir para un seam real con filesystem real y observación R-OBJ/R-NAME; completar trace de callers/factories repair. B2 UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; mecanismo NONE; authorization NOT_EVALUATED; protected effects/commissioning STOP; NCS M0 INCOMPLETE.


## DELTA — DISEÑO DE VALIDACIÓN DEL SEAM B2 EN fsModule.rename (2026-11-29)

Se preservaron:
- Diseño: `BUILD/NCS_M0_B2_RENAME_SEAM_VALIDATION_DESIGN_2026-11-29.md`, commit `721440f83f48effefaf3c5bf3565cfda11a0914d`.
- Encargo de revisión adversarial Claude: `BUILD/NCS_M0_B2_RENAME_SEAM_ADVERSARIAL_REVIEW_REQUEST_CLAUDE_2026-11-29.md`, commit `1845009c80372d51109be52c7111cd58b7c0327c`.

Se propone validar el punto de inyección `fsModule.rename` mediante un wrapper que coordine B y reenvíe exactamente una vez a `fs.rename` real, con filesystem de fixture, descriptor retenido y observación T3/T4/T5. Se separan subcasos B=RAW (caracterización) y B=COVERED (posible SERIALIZATION entre procesos). La validez del seam sigue NO EVALUADA hasta revisión adversarial; no se ha escrito ni ejecutado ningún test.

El diseño exige R-OBJ por fd/fstat, R-NAME/namespace, nlink, APP-OWNER/FS-OWNER separados, IPC sin sleeps, control sin intercalación y enlace al SHA/runtime. No usa stores reales ni autoriza R1/POCO. Próximo paso: obtener dictamen Claude sobre la validez del seam antes de implementar cualquier prueba.

Estado sin cambio: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mecanismo NONE; authorization NOT_EVALUATED; commissioning/protected effects STOP; NCS M0 INCOMPLETE.


## DELTA — APLICACIÓN DE POLÍTICAS RATIFICADAS APP-OWNER/O6/G5/D1–D6 AL B2 (2026-11-29)

Se preservó `BUILD/NCS_M0_B2_RATIFIED_OWNER_POLICY_APPLICATION_2026-11-29.md`, commit `17d8b565b26bc0b4d4c9f273559ed22f94d567c0`.

Reconciliación de fuentes primarias:
- P07 V2.2+V2.3 ratificado: blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`.
- P07-A/O6/G5/APP-OWNER/residuos: blob `6cc5b21448abc3d31e284aebda0d1b7be3e32514`.
- D1–D6 P03/P04: blob `bbea5dfba737c1bf584bc8d64b3437e491729687`.

Se precisa que D6 no excluye automáticamente todo proceso del mismo UID ni hace COVERED a un proceso local. RAW-1/RAW-2 no pueden excluirse del claim por ser scripts locales; la clasificación depende de ruta efectiva y admisión demostrada. APP-OWNER exige objeto+operación+rol+lifecycle y se separa de FS-OWNER. O6/G5 requiere decisión manual del propietario por incidente antes de cleanup/readmission; residuos ambiguos se retienen indefinidamente.

La fuente `chronicle-append.mjs` (blob `898c5af1e93734666e2924a675503739ed17e9bf`) confirma pre-read de ambos stores antes de abrir owner, incompatible con D1 como evidencia de COVERED en esa ruta; P09 pre-read sigue OPEN/NOT ENFORCED.

No cambia ningún gate ni autoriza ejecución. B2 UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mecanismo NONE; authorization NOT_EVALUATED; protected effects/commissioning STOP; NCS M0 INCOMPLETE.


## DELTA — INVENTARIO COMPLETO DE OPERACIONES REMOVEDORAS B2 Y RECONCILIACIÓN CLAUDE (2026-11-29)

Se preservó `BUILD/NCS_M0_B2_REMOVED_OPERATION_INVENTORY_AND_CLAUDE_DELTA_2026-11-29.md`, commit `235847143c77d1fb1db7475d32f0109d4ff1c318`, blob verificado `bdc8c840a220b68b9a3fdfedfd7471880afdfc0a`.

Inventario estático de los blobs completos inspeccionados:
- Continuity `continuity-store-internal.mjs`: tres removedores de lock por `rm(lockPath)): cleanup de acquire tras fallo de owner write (R5), release inicial (R1) y retry (R2). Los demás `rm/unlink` son limpieza de temporales de documentos; `rename` publica el documento, no elimina locks.
- Chronicle `chronicle-store.mjs`: dos removedores de lock por `rm(lock)): cleanup de acquire tras fallo de owner write (R4) y release (R3). Los demás `rm` son limpieza de temporales; `rename` publica el documento. No hay `unlink` ni `rmdir` en estos dos blobs.
- Ambos módulos fallan cerrados ante stale lock con `*_LOCK_STALE_RECOVERY_REQUIRED`; no se observó reclaim automático mediante rm.
- Los cinco call sites R1–R5 son path-based y no muestran revalidación de identidad del objeto en el instante de borrar. Esto no demuestra alcanzabilidad ni explotación.
- Matiz Chronicle: `readLockOwner` convierte errores de lectura/parseo en null, que release convierte en `not_owned`; la ruta de acquire hace una segunda lectura y sí propaga `NEXO_CHRONICLE_LOCK_STATE_UNKNOWN` para errores distintos de ENOENT. La exigencia de propagar UNKNOWN desde release requiere resolver contrato/decisión del propietario.

No se ejecutaron tests, runtime, R1, Termux, POCO, cleanup, readmission ni commissioning. Este informe es inventario estático, no validación del seam `fsModule.rename`. El dictamen Claude sobre el seam sigue pendiente por separado.

Estado sin cambio: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; mecanismo NONE; authorization NOT_EVALUATED; protected effects/commissioning STOP; NCS M0 INCOMPLETE.


## DELTA — CONTINUITY OWNER PATHS, R1/COVERED/RAW AND CI NODE BASELINE (2026-11-29)

Se preservó `BUILD/NCS_M0_B2_CONTINUITY_ACTOR_AND_CI_DELTA_RECONCILIATION_2026-11-29.md`, commit `414f5f022eb5228fb6986540c9fb638503e268d7`.

Resultados estáticos sobre blobs completos:
- Continuity `readLockOwner` convierte cualquier error en null; release convierte null/token mismatch en `not_owned`. Acquire hace una segunda lectura: ENOENT reintenta durante mkdir→owner write; otros errores/JSON inválido producen `NEXO_CONTINUITY_STORE_LOCK_STATE_UNKNOWN`.
- Continuity stale path termina en `NEXO_CONTINUITY_STORE_LOCK_STALE_RECOVERY_REQUIRED`; no se observó reclaim automático. R5 acquire cleanup, R1 release y R2 retry ya están en el inventario completo.
- Chronicle release también convierte helper-null en `not_owned`; acquire sí diferencia ENOENT (retry) de otros errores (UNKNOWN). No generalizar el swallowing de release a todo acquire.
- P07 V2.3 ratificado define COVERED como ruta demostrablemente sometida a admisión P-03/P-04; RAW ignora el protocolo; PRIVILEGED queda separado; UNCLASSIFIABLE = UNKNOWN-STOP. No inferir COVERED por UID, instalación, nombre de proceso o pertenencia al repo.
- R1 fue aceptado por el propietario: Android sandbox + HOME privado Termux; excluye root/OS comprometido y procesos maliciosos del mismo UID. La aceptación del límite no demuestra enforcement ni cobertura efectiva.
- Cinco workflows NCS inspeccionados declaran `actions/setup-node@v4` con `node-version: 22`. Es configuración de CI major-only, no patch exacto ni evidencia de ejecución/histórico; no verifica Node 26.4 en Termux/POCO ni semántica fs.rm en target.

Claude items 1–4 quedan contestados en el plano de fuentes estáticas/configuración. No hay cambio de gates: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; mecanismo NONE; authorization NOT_EVALUATED; protected effects/commissioning STOP; NCS M0 INCOMPLETE. El seam fsModule.rename sigue pendiente de dictamen separado.


## 2026-11-29 — Claude fragment review intake and next instructions

Incoming Claude review again concludes B2 UNKNOWN/BLOCKING and explicitly states it lacked branch/repository access and normative source documents. Its inventory is fragment-limited; it does not supersede the complete source inventory and Continuity/actor/CI reconciliations already committed on this branch.

Preserved report reconciliation and delta-only Claude instructions:
- `NEXO_NCS/BUILD/NCS_M0_B2_CLAUDE_FRAGMENT_REVIEW_AND_NEXT_INSTRUCTIONS_2026-11-29.md`
- Commit: `1aa1fcc2b24f86eaddb360f5b9dba0c08bd25205`
- Blob: `1583a991ff15182f271345cd315924dde7daf301`

No source changes, tests, runtime, Termux/device operations, R1 experiments, lock cleanup/reclaim, or protected effects were performed. Claude's R5/Continuity acquire-cleanup and missing full acquireLock/readLockOwner requests are already covered by the previously committed complete evidence documents; do not repeat those audits. Next Claude task is to verify and reconcile the existing committed evidence against its fragment report, then provide a B2 evidence-sufficiency verdict. Keep the fsModule.rename seam review separate. Chronicle release error propagation remains an owner decision; no behavior change is authorized here.

State unchanged: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; authorization NOT_EVALUATED; protected effects/commissioning STOP; NCS M0 INCOMPLETE.

## DELTA — RECONCILIACIÓN CRUZADA DE RATIFICACIONES Y DICTAMEN CLAUDE B2 (2026-11-29)

Se verificó el informe delta de Claude contra las ramas remotas y se preservó:
- `BUILD/NCS_M0_B2_CLAUDE_DELTA_CROSS_BRANCH_AUTHORITY_RECONCILIATION_2026-11-29.md`
- Commit: `4d30d0370185c7214f6a69df92d7206ed01cd13a`.

Corrección de procedencia: Claude encontró correctamente que las dos actas no están en la rama de revisión B2 ni en la rama P09 citada por el crosswalk. Sin embargo, ambas sí existen en la rama remota `ncs-m0-p07-v22-v23-final-ratification-review-2026-11-27`:
- Ratificación P07 V2.2+V2.3: commit `228df5e100fa969b99e6acdfc746cb690307427c`, blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`.
- Decisiones P07-A/P05-O6/APP-OWNER/residuos: commit `5fcf21c3aef51a66049b36f2dec7f5af09dfcdde`, blob `6cc5b21448abc3d31e284aebda0d1b7be3e32514`.

Ambos commits y archivos se verificaron por SHA exacto. La objeción “no verificables en el repositorio” queda SUPERSEDED BY CROSS-BRANCH EVIDENCE; permanece la inconsistencia de navegación/procedencia del crosswalk, que debe citar la rama y commits de ratificación correctos. Esto no altera el alcance de las decisiones ni los gates.

El dictamen global de Claude **INSUFFICIENT / UNKNOWN-BLOCKING** sigue siendo correcto para B2, pero no por ausencia de las ratificaciones. Persisten sin resolver la alcanzabilidad/runtime de R1–R5, R-OBJ/R-NAME y APP-OWNER en el seam destructivo real, la clasificación de actores y la semántica exacta del target. El seam `fsModule.rename` no intercepta los removedores de lock y permanece separado como asunto de publicación de documentos.

Se registran como observaciones estáticas no ejecutadas: posible lock-directory sin owner tras crash entre mkdir y owner write (con timeout por ENOENT retry) y asimetría de retry entre Continuity y Chronicle. No se califican como violaciones demostradas.

Decisión pendiente del propietario: semántica de release ante errores de lectura/parseo de owner distintos de ausencia confirmada, aclarando si aplica a Continuity y Chronicle. No se seleccionó alternativa ni se modificó comportamiento.

Sin cambios de código/tests/runtime/CI/R1/Termux/POCO ni efectos protegidos. Estado sin cambio: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.


## B2 owner ratification — lock-owner read error contract (2026-11-29)

The owner explicitly ratified the recommended policy for **both** Continuity and Chronicle:

- Confirmed `ENOENT` when reading the lock-owner record maps to `not_owned`.
- Any other read, I/O, or parse error maps to `UNKNOWN`; it must not be collapsed into `not_owned`.
- Under `UNKNOWN`, do not delete the lock and do not permit readmission; preserve fail-closed behavior.
- Apply the same semantic contract to both modules.
- This is an owner-level semantic decision only. It does **not** authorize implementation, tests, runtime/R1/Termux execution, filesystem experiments, CI, commissioning, or protected effects. Any such work remains subject to the existing M0 authorization boundaries and evidence requirements.

B2 remains **UNKNOWN/BLOCKING** until the outstanding reachability, destructive-syscall identity/ownership, target-runtime, adversarial, and exact-SHA CI evidence is established. This ratification does not constitute a B2 PASS or M0 closure.

Canonical decision record: `NEXO_NCS/DECISIONS/NCS_M0_B2_OWNER_RATIFICATION_LOCK_OWNER_READ_ERROR_CONTRACT_2026-11-29.md` (commit `3b7f44d44e6f571855a4312a2d422f999a85ba3e`).


## DELTA — REVISIÓN ADVERSARIAL DEL SEAM fsModule.rename (2026-11-29)

Se añadió la revisión adversarial al artefacto canónico existente:
- BUILD/NCS_M0_B2_RENAME_SEAM_VALIDATION_DESIGN_2026-11-29.md
- Commit: f95a08596956d2e91eb44f778daf9fafb9ca2364
- Blob verificado remotamente: 1cbcc2a6f92cd7624f2516730e48c702d02eaa55

Dictamen: VALID WITH CONDITIONS, limitado a caracterización de publicación rename(tempPath,filePath) para P07-18a/18b en fixture de filesystem real. No es seam de cleanup/release de locks R1–R5 y no cierra B2/P07-C. La llamada está dentro de la ruta real de writeEnvelope() y el wrapper puede reenviar a fs.rename real; sin embargo, T3 fstat(fd)+stat(path) no demuestra por sí solo continuidad R-NAME hasta la operación efectiva, ni APP-OWNER del destino.

Disposiciones:
- RAW: solo caracterización del límite; si el rename real desplaza el sentinel, es contraejemplo para cualquier claim de protección de ese destino. No demuestra por sí solo activación/alcance de RAW-1/RAW-2 en el target.
- COVERED: no demostrado. El segundo proceso debe probar entrada por la ruta pública y admisión P-03/P-04 antes de cualquier store read. Con la evidencia actual, no asignar COVERED ni declarar SERIALIZATION.
- Los resultados de esta prueba no pueden extrapolarse a los cinco removedores rm de lock ni a P07-19 cleanup.
- No se implementó ni ejecutó test; no hubo CI/R1/Termux/POCO ni efectos protegidos.

Corrección de precedencia: la decisión del propietario del 2026-11-29 sobre errores de lectura de lock-owner ya resuelve la cuestión semántica para ambos módulos. Cualquier mención anterior en esta rama a “decisión pendiente del propietario” queda SUPERSEDIDA. La implementación aún no demuestra enforcement del contrato ratificado.

Estado sin promoción: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mecanismo NONE; authorization: NOT_EVALUATED; commissioning/protected effects STOP; NCS M0 INCOMPLETE. Próximo paso seguro: resolver si el diseño se mantiene únicamente como prueba P07-18a/18b y completar el oráculo/observabilidad antes de cualquier autorización de implementación o ejecución.


## DELTA — RECIBO COMPLETO DE METADATOS DPKG NODEJS (2026-11-30)

El propietario ejecutó `dpkg-query -s nodejs`. La base de datos local registra: `Status: install ok installed`, `Version: 26.4.0-1`, `Architecture: aarch64`, `Installed-Size: 50488`, Maintainer declarado `Yaksh Bariya <thunder-coding@termux.dev>`, dependencias `libc++, openssl, c-ares, libicu, libsqlite, zlib, libffi`, Recommends `npm`, Suggests `clang, make, pkg-config, python`, Replaces `nodejs-current, nodejs-dev`, Breaks `nodejs-dev`, Conflicts `nodejs-lts, nodejs-current`, descripción y Homepage `https://nodejs.org/`.

La consulta complementa las capturas previas `dpkg-query -S/-W/-L` y `dpkg -V`; no las repite. Los metadatos de Maintainer/dominio son declarativos y no autentican al publicador ni establecen el repositorio histórico de descarga. Tampoco prueban identidad byte-a-byte con un .deb concreto.

Solo lectura: sin ejecutar Node, descargar/instalar/actualizar/modificar paquetes, hashes, tests, tracing ni experimentos de filesystem.

Registro: [NCS_M0_B2_TERMUX_DPKG_VERIFY_NODEJS_2026-11-30.md](BUILD/NCS_M0_B2_TERMUX_DPKG_VERIFY_NODEJS_2026-11-30.md), actualización del informe commit `764d0611aa46a8fa3dc810da0b9e8f13e16608d1`.

Gates sin cambio: B2/P07-C UNKNOWN/BLOCKING; P07-C UNKNOWN/BLOCKING; NCS M0 INCOMPLETE. No PASS ni promoción de gates.


## DELTA — POLÍTICA APT ACTUAL DE NODEJS (2026-11-30)

La consulta local `apt-cache policy nodejs` registra `Installed: 26.4.0-1` y `Candidate: 26.13.1`. El índice configurado ofrece el candidato desde `https://mirror.nevacloud.com/applications/termux/termux-main`, suite `stable/main`, arquitectura `aarch64`; prioridad 500. La versión instalada aparece en la base local `/data/data/com.termux/files/usr/var/lib/dpkg/status`, prioridad 100.

Esto identifica la fuente actualmente configurada para el candidato 26.13.1, **no el repositorio histórico de origen del paquete instalado 26.4.0-1** ni la identidad byte-a-byte/autenticidad del binario. Consulta de solo lectura; no se ejecutó Node ni se modificó/descargó/actualizó paquete alguno.

Registro: [NCS_M0_B2_TERMUX_DPKG_VERIFY_NODEJS_2026-11-30.md](BUILD/NCS_M0_B2_TERMUX_DPKG_VERIFY_NODEJS_2026-11-30.md), actualización commit `d245acba884c2d35de112f0b720569e63d2505f5`.

Gates sin cambio: B2/P07-C UNKNOWN/BLOCKING; NCS M0 INCOMPLETE. Sin PASS ni promoción.


---

## DELTA — AUTORIZACIÓN R1 ACOTADA DE SOLO LECTURA (2026-11-30)

El propietario respondió a la solicitud específica de comprobación R1: **«Autorizo la misión es cerrar M0»**. Se registra como autorización para inspección no mutante del POCO/Android/Termux destinada a determinar la disponibilidad y límites reales de mecanismos de observación de syscalls.

Alcance: solo lectura; reutilizar capturas existentes; no repetir inventarios; no ejecutar Node/Nexo; no instalar/actualizar paquetes; no modificar configuración, permisos, archivos ni repositorios; no root/depuración privilegiada; no tracing sobre stores/objetos protegidos; no cleanup, bootstrap, readmission, operación de stores, commissioning ni efectos protegidos. Si una comprobación exige cualquiera de esas acciones, detenerse y pedir autorización específica.

La autorización no demuestra ejecución ni cambia gates. B2/P07-C UNKNOWN/BLOCKING; B3/P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

Registro: [NCS_M0_OWNER_AUTHORIZATION_R1_READ_ONLY_OBSERVABILITY_2026-11-30.md](DECISIONS/NCS_M0_OWNER_AUTHORIZATION_R1_READ_ONLY_OBSERVABILITY_2026-11-30.md), commit `8108e6cc0816409c26ff589e0aed676863df76fb`.


---

## DELTA — PREFLIGHT R1 DE OBSERVABILIDAD DE SYSCALLS PREPARADO (2026-11-30)

Se preparó una captura mínima de solo lectura para identificar herramientas de observación ya presentes en Termux y restricciones visibles de kernel/Android (identidad/capacidades de sesión, seccomp, SELinux, ptrace/perf policy). No ejecuta Node/Nexo, no invoca strace/perf ni adjunta procesos, no instala herramientas y no modifica configuración.

Documento y bloque exacto de comandos: [NCS_M0_B2_R1_SYSCALL_OBSERVABILITY_PREFLIGHT_2026-11-30.md](BUILD/NCS_M0_B2_R1_SYSCALL_OBSERVABILITY_PREFLIGHT_2026-11-30.md), commit `3ccd9736ba617994882b17b9907ffa6c0c735b7d`.

**Estado:** preparado; la captura del dispositivo está pendiente del propietario. La disponibilidad nominal de herramientas no demostraría observación de la syscall real ni R-OBJ/R-NAME. No hay promoción de gate: B2/P07-C UNKNOWN/BLOCKING; B3/P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.


---

## DELTA — RESULTADO PREFLIGHT R1 DE OBSERVABILIDAD DE SYSCALLS (2026-11-30)

El propietario ejecutó el preflight de solo lectura a las 13:07:35 -06:00. Sesión Android 16/API 36, kernel 6.6.118 Android, UID/GID 10378, contexto `untrusted_app_27`, capacidades Linux efectivas/permisibles/heredadas/boundary en cero y seccomp modo filtro (2), un filtro activo. `strace`, `perf`, `bpftrace`, `simpleperf`, `gdb` y `ltrace` no están en PATH. `ptrace_scope` y SELinux enforce no disponibles por las rutas consultadas; `perf_event_paranoid=-1` fue legible, pero no demuestra que perf sea utilizable desde el sandbox. `getenforce` no está instalado. Los valores vacíos de `ro.debuggable`/`ro.secure` no se interpretan como valores efectivos.

**Dictamen:** observabilidad de syscalls reales de Node/libuv y verificación R-OBJ/R-NAME **NO DEMOSTRADAS / UNKNOWN**. No se probó ptrace/perf/attach, no se ejecutaron trazadores, Node/Nexo ni operaciones destructivas, y no se cambió configuración. No concluir imposibilidad absoluta de todo tracing. Instalar herramientas, cambiar políticas, elevar privilegios o intervenir stores/objetos protegidos queda fuera de esta autorización y requiere autorización específica.

Registro: [NCS_M0_B2_R1_SYSCALL_OBSERVABILITY_PREFLIGHT_RESULT_2026-11-30.md](BUILD/NCS_M0_B2_R1_SYSCALL_OBSERVABILITY_PREFLIGHT_RESULT_2026-11-30.md), commit 97bc0a4d8aa81013b349a9b4fc8d18329f98a5b6.

Gates sin cambio: B2/P07-C UNKNOWN/BLOCKING; B3/P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.


## DELTA — PRECISIÓN DEL ALCANCE DE DURABILIDAD P05/B3 (2026-11-30)

La revisión de las fuentes primarias confirma que P05-C está RATIFICADA: `UNKNOWN/BLOCKED` debe continuar bloqueando una invocación independiente después de que termine o falle el proceso propietario; no hay recuperación automática y cualquier reclasificación exige expediente por incidente y decisión expresa del propietario.

Se separan tres dominios que no deben confundirse:
- **Muerte/crash del proceso:** obligación interproceso ya incluida en la política; una nueva invocación no puede convertir la liberación de locks volátiles ni la desaparición del estado local en AVAILABLE. Enforcement de producto no demostrado.
- **Reinicio del sistema/kernel:** compatible con el término durable, pero sin criterio de aceptación ratificado por separado ni evidencia.
- **Pérdida abrupta de energía/recuperación del filesystem:** la ratificación no define por separado un claim power-loss con semántica concreta de fsync, directorio, sidecars, VFS y filesystem. No sobreafirmar ni excluirlo por inferencia.

Se preservó el análisis delta-only [NCS_M0_P05_B3_DURABILITY_SCOPE_PRECISION_2026-11-30.md](BUILD/NCS_M0_P05_B3_DURABILITY_SCOPE_PRECISION_2026-11-30.md), commit `33502e57e44d55e3cc3900d40bfe6a0ce8ddaa99`. No repite el análisis de composición/crash-cut ni selecciona mecanismo. La obligación mínima proceso-crash/interproceso sigue ratificada; reinicio y power-loss quedan como niveles de aceptación sin precisión independiente. B3/P05 permanece OPEN/GAP/UNKNOWN hasta demostrar enforcement y resolver el alcance de aceptación sin inferencias.

Sin cambios de código/tests/workflows/CI/R1/Termux/POCO/stores/cleanup/readmission/commissioning ni efectos protegidos. B2/P07-C UNKNOWN/BLOCKING; P09 OPEN/NOT ENFORCED; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.


## DELTA — ORÁCULO O5 DE ANTI-REINICIALIZACIÓN P05/B3 (2026-11-30)

Se formalizó un criterio de aceptación delta-only para O5, reutilizando P05-C, P07-A, el crosswalk y la suficiencia B2/B3 ya existentes. El punto nuevo explicitado es la indistinguibilidad observacional entre Genesis legítimo y Loss/Replacement/Corruption: ENOENT o un estado ausente, por sí solos, no prueban que una instancia nunca haya sido inicializada. Si la ausencia permite crear AVAILABLE, una instancia previamente bloqueada podría reingresar como si fuera nueva.

Regla del oráculo: tras la primera admisión, ausencia, corrupción, ilegibilidad, sustitución o pérdida de continuidad del estado no puede convertirse por sí sola en AVAILABLE; si no se demuestra continuidad/identidad, resultado UNKNOWN/BLOCKED/STOP. La primera publicación P01-G dentro de su universo declarado no demuestra por sí misma una fuente durable de continuidad para invocaciones posteriores; P09 sigue OPEN/UNKNOWN y la raíz constitucional P01/P02 no se presume resuelta.

Informe: [NCS_M0_P05_B3_O5_ANTI_REINITIALIZATION_ORACLE_2026-11-30.md](BUILD/NCS_M0_P05_B3_O5_ANTI_REINITIALIZATION_ORACLE_2026-11-30.md), commit `2d62a630498004ed3cac203eae14932cd21047eb`.

Dictamen: O5 criterio formalizado, pero enforcement/evidencia de producto NO DEMOSTRADOS; fuente aprobada de continuidad/identidad no seleccionada ni demostrada. P05/B3 OPEN/GAP/UNKNOWN; P07-C UNKNOWN/BLOCKING; P09 OPEN/UNKNOWN; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

Sin cambios de runtime/tests/workflows/CI/R1/Termux/POCO/stores/bootstrap/cleanup/readmission/commissioning ni efectos protegidos.


## DELTA — CRUCE P01/P02: AUTORIZACIÓN GENESIS VS. IDENTIDAD DE CONTINUIDAD O5 (2026-11-30)

La revisión delta-only confirmó que no debe reabrirse la regla normativa P01-G: el propietario ya ratificó la primera creación de Continuity L como autorización operacional humana explícita, única y acotada, separada de la autoridad constitucional; P01-A=L también está aceptado. La implementación P01-G conocida hace load-only la apertura ordinaria y devuelve UNKNOWN ante store ausente, mientras el no-bypass permanece limitado al universo declarado y P09 sigue OPEN/UNKNOWN.

La precisión nueva es que esa autorización de primera creación **no constituye una prueba durable de continuidad post-Genesis**. No se encontró en las decisiones/artefactos consultados una fuente aprobada y demostrada que distinga una instancia realmente virgen de una instancia previamente inicializada cuyo estado fue perdido, sustituido, corrompido o vuelto ilegible. La raíz filesystem única tampoco prueba la historia de identidad del objeto ni la legitimidad constitucional de una raíz.

Resultado: P01-A=L ACCEPTED; P01-G RULE RATIFIED; P09 OPEN/UNKNOWN; raíz constitucional/Genesis Trust Foundation PENDING/UNKNOWN; identidad/continuidad post-Genesis O5 NO DEMOSTRADA; P05/B3 O5 criterio formalizado pero enforcement/fuente durable no demostrados. Se conserva UNKNOWN/BLOCKED/STOP ante ausencia o identidad ambigua. No se selecciona marcador, epoch, journal, DB, lock, credencial ni mecanismo de recuperación.

Informe: [NCS_M0_P01_GENESIS_VS_CONTINUITY_IDENTITY_CROSSWALK_2026-11-30.md](BUILD/NCS_M0_P01_GENESIS_VS_CONTINUITY_IDENTITY_CROSSWALK_2026-11-30.md), commit `de7c053fb269eb166f30443f2a2809575ac6a8b6`.

Sin cambios de runtime/tests/workflows/CI/Termux/POCO/stores/bootstrap/cleanup/readmission/commissioning/efectos protegidos. `authorization: NOT_EVALUATED`; NCS M0 INCOMPLETE.


## CORRECCIÓN DE TAXONOMÍA — P-02 NO ES EL GATE DE RAÍZ/IDENTIDAD (2026-11-30)

La reconciliación inicial titulada P01/P02 se corrigió tras consultar el registro canónico `NCS_M0_D0_D1_D2_D3_DECISION_REGISTER_2026-10-24.md`, §8.2, blob `53691bce19edc20c6a3acb6dd99aca4d6d58e33a`: **P-02 corresponde a las fronteras Nexo/Lúmina**, no a raíz/identidad. Se eliminó el archivo con título incorrecto y se conservó la reconciliación bajo el alcance correcto: P01 + contratos de autoridad constitucional/Genesis + O5. P-02 queda explícitamente fuera de ese análisis y no se reclasifica.

Informe corregido: [NCS_M0_P01_GENESIS_VS_CONTINUITY_IDENTITY_CROSSWALK_2026-11-30.md](BUILD/NCS_M0_P01_GENESIS_VS_CONTINUITY_IDENTITY_CROSSWALK_2026-11-30.md), commit `267fb25fcd74df74aa294eb00b8294d063c6f73e`. El archivo mal rotulado fue retirado en commit `f007cf71734ef64420f092d8af13d91477289885`.


## DELTA — P05/O6: RECLASIFICACIÓN BLOCKED Y RESERVA DE DECISIÓN FUTURA (2026-11-30)

El cruce de O6 con la ratificación P05-C del 2026-11-07 confirma que no debe pedirse de nuevo una decisión general sobre recovery: la política vigente prohíbe recuperación/readmisión automática y establece que, si no se demuestra enforcement durable/interproceso, la instancia permanece STOP. Cualquier desbloqueo futuro requiere una decisión expresa posterior del propietario y un procedimiento concreto aprobado; la ratificación P05-C no aprobó hoy tal procedimiento.

O6 exige predicados explícitos, autoridad, evidencia y registro verificable para cualquier reclasificación. Por ello O6 sigue GAP/BLOCKED para transiciones futuras, sin permiso para intervención manual ad hoc. Esto no compensa O1–O4 ni O5: P05/B3 continúa abierto y sin enforcement durable demostrado; P07-C UNKNOWN/BLOCKING; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL.

Informe: [NCS_M0_P05_O6_RECLASSIFICATION_GATE_CROSSWALK_2026-11-30.md](BUILD/NCS_M0_P05_O6_RECLASSIFICATION_GATE_CROSSWALK_2026-11-30.md), commit `f590b5ee6930dbeff58d86b25a070009905bde9a`.

Sin cambios de runtime/tests/workflows/CI/configuración/dispositivo/stores/locks; sin recovery, cleanup, bootstrap, readmission, commissioning ni efectos protegidos.


## DELTA — RECONCILIACIÓN O1/O2 P05 CONTRA HEAD ACTUAL (2026-11-30)

Se completó una revisión documental delta-only de los blobs actuales de Continuity/Chronicle y sus pruebas en esta rama. No se repitieron inventario de callers, crash-cut general, preflight R1, dpkg/APT ni capturas del dispositivo.

Informe: [NCS_M0_P05_O1_O2_CURRENT_HEAD_EVIDENCE_RECONCILIATION_2026-11-30.md](BUILD/NCS_M0_P05_O1_O2_CURRENT_HEAD_EVIDENCE_RECONCILIATION_2026-11-30.md), commit inicial `2086b736c306c06fa7ff64b74eaa78ed6e94577a`.

Hallazgos:
- **O1:** `lockReleaseFailures` de Continuity es process-local. Las pruebas de fallo persistente verifican el fail-closed del mismo proceso; el test multiproceso existente comprueba un contender esperando mientras el lock permanece y continuando después de su eliminación explícita. No existe en la evidencia inspeccionada la secuencia owner en release incierto → SIGKILL → invocación independiente que observe BLOCKED durable. O1 permanece GAP/UNKNOWN.
- **O2:** Continuity y Chronicle siguen usando edad (>60 s) + PID muerto para clasificar stale y devolver recuperación explícita. Es fail-closed parcial, pero no satisface el oráculo de descubrir estado sin inferirlo por PID/edad. ENOENT/ausencia tampoco prueba continuidad. O2 permanece POLICY RATIFIED / ENFORCEMENT OPEN, con contradicción del predicado PID+edad y gap de escenario.
- **Alcance:** P05-C ya exige crash del proceso propietario y nueva invocación independiente en el mismo sistema operativo. Reinicio de sistema y power-loss no se elevan a claims ratificados separados por inferencia.

No se selecciona mecanismo ni se autoriza implementación/pruebas. Gates sin promoción: P05/B3 OPEN/GAP/UNKNOWN; P07-C/B2 UNKNOWN/BLOCKING; P09 OPEN/NOT ENFORCED; O7 UNKNOWN; O8 UNKNOWN; O9 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE. Sin runtime/tests/workflows/CI/R1/Termux/POCO/stores/cleanup/readmission/commissioning/efectos protegidos.


## DELTA — RECONFIRMACIÓN P09 PRE-READ CONTRA HEAD ACTUAL (2026-11-30)

Se compararon los blobs exactos de `chronicle-append.mjs`, `continuity-queries.mjs`, `application/index.mjs` y `m0-import-graph-guard.test.mjs` en el HEAD de esta rama con el checkpoint P09 del 2026-11-29. Los cuatro blobs coinciden; no existe delta de código que justifique repetir el inventario histórico de callers.

Informe: [NCS_M0_P09_CURRENT_HEAD_PRE_READ_DEPENDENCY_RECONFIRMATION_2026-11-30.md](BUILD/NCS_M0_P09_CURRENT_HEAD_PRE_READ_DEPENDENCY_RECONFIRMATION_2026-11-30.md), commit `337c24de20849f7d8ad3d8af5c99cc0dcfb9159b`.

Resultado: `runNexoChronicleAppend` sigue leyendo ambos stores antes de abrir Continuity owner; las APIs públicas de query siguen leyendo directamente por `continuityPath` sin adquirir/retener admisión D1. El import-graph guard cubre restricciones de imports literales del repositorio, no demuestra admisión D1 ni cierre de consumidores externos/dinámicos.

P09 pre-read permanece OPEN/NOT ENFORCED; externos/dinámicos/indirectos UNKNOWN/OPEN. No se autoriza modificar runtime: D1–D6 no eligen primitiva y las dependencias P05 durable BLOCKED, P07-C/B2 replacement-safe identity/cleanup y P08 resolver/CLI siguen abiertas. Mecanismo P07 = NONE SELECTED. No se repite este chequeo mientras no cambien los blobs fuente.

Sin cambios de código/tests/workflows/CI/R1/Termux/POCO/stores/bootstrap/cleanup/readmission/commissioning ni efectos protegidos. P05/B3 OPEN/GAP/UNKNOWN; P07-C/B2 UNKNOWN/BLOCKING; P09 OPEN/NOT ENFORCED; O7 UNKNOWN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.


## DELTA — RECONCILIACIÓN E2/E3/O8 CONTRA EVIDENCIA R1 EXISTENTE (2026-11-30)

Se reconciliaron, sin repetir capturas, el preflight Termux/launcher del 2026-11-27 y el preflight de observabilidad de syscalls del 2026-11-30. Informe: [NCS_M0_E2_E3_O8_R1_EVIDENCE_DELTA_2026-11-30.md](BUILD/NCS_M0_E2_E3_O8_R1_EVIDENCE_DELTA_2026-11-30.md), commit `c5d7a501a6b0453e3a8992f0d38ba189ed567a95`.

Resultado:
- E1: IDENTIFICADO (POCO X7 Pro / Android 16 / Termux).
- E2: UNKNOWN / NOT CLOSED. No hay exclusión sostenida ni prueba de no reanudación de todos los escritores/launchers relevantes.
- E3: UNKNOWN / NOT CLOSED. `NEXO_STATE_PATH` y `NEXO_LUMINA_MEMORY_PATH` estaban UNSET en una captura de shell, no en una invocación real; no se seleccionó/verificó launcher efectivo ni entorno hijo.
- E4: NOT READY; falta path efectivo y fingerprint de filesystem/mount ligado a invocación.
- O8: UNKNOWN; identidad de sesión/sandbox observada no equivale a fingerprint del target protegido.

El preflight de syscalls confirma límites visibles (UID 10378, capabilities cero, seccomp filter, herramientas de tracing no disponibles en PATH), pero no prueba observabilidad real ni imposibilidad absoluta de tracing. No se ejecutó Node/Nexo ni se intentó attach/ptrace.

No repetir el preflight de variables ni el de syscalls sin un delta de objetivo. La autorización R1 actual prohíbe ejecutar Node/Nexo, instalar herramientas, cambiar configuración/permisos, tracing/attach, operaciones sobre stores y efectos protegidos. No se infiere autorización adicional.

Gates sin promoción: E2/E3 PARTIAL/NOT CLOSED; E4 NOT READY; O8 UNKNOWN; O7 UNKNOWN/OPEN; P05/B3 OPEN/GAP/UNKNOWN; P07-C/B2 UNKNOWN/BLOCKING; P09 OPEN/NOT ENFORCED; O9 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.


## DELTA — O9a/O9b/O9c CONTRA CÓDIGO Y TESTS ACTUALES (2026-11-30)

Se reconcilió O9 contra los blobs actuales de Continuity/Chronicle y sus pruebas, sin ejecutar tests ni repetir el inventario O1/O2.

Informe: [NCS_M0_P05_O9_CURRENT_HEAD_OUTCOME_RELEASE_READMISSION_RECONCILIATION_2026-11-30.md](BUILD/NCS_M0_P05_O9_CURRENT_HEAD_OUTCOME_RELEASE_READMISSION_RECONCILIATION_2026-11-30.md), commit `4437b6d64e8a5e963b109c4ef25351c3cfdf9cfc`.

- **O9a PARTIAL:** Continuity y Chronicle separan persistencia de negocio (`persistenceStatus`/revisión) y release (`lockRelease`). Las pruebas verifican persistencia aun cuando el handoff queda bloqueado.
- **O9b GAP:** Continuity reporta `released_after_retry` de forma diferenciada; Chronicle expone `released/failed/not_owned/unknown`. Esto no constituye autoridad de readmisión ni prueba de un sucesor gobernado por BLOCKED durable. No existe prueba de frontera de readmisión independiente.
- **O9c GAP:** la política O6/G5 exige decisión expresa del propietario por incidente y expediente; no hay procedimiento operativo aprobado/implementado. La limpieza manual de fixtures de test no es recovery de producto.
- O9 compuesto permanece PARTIAL. No se infiere readmisión de lock removal, retry ni resultado de release.

Sin ejecución ni cambios de código/tests/workflows/CI/Termux/POCO/stores/cleanup/readmission/commissioning/efectos protegidos. Gates sin promoción: P05/B3 OPEN/GAP/UNKNOWN; P07-C/B2 UNKNOWN/BLOCKING; O9 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.


## DELTA — RATIFICACIÓN EXPRESA F1–F3 P01-G Y NUEVO HANDOFF (2026-11-30)

El propietario ratificó expresamente la corrección exclusiva de F1–F3 en la rama aislada P01-G, limitada al guard de import-graph y sus pruebas. La autorización supersede la espera de ratificación indicada en el handoff previo. Alcance: detectar loaders calculados quote-prefixed con concatenación; impedir que escapes JS en strings hagan desaparecer aristas relativas; reconocer imports estáticos con comentarios/trivia y sentencias en la misma línea; y fallar cerrado ante specifiers relativos del universo de producto no resolubles.

Exclusiones: sin runtime/product code, workflows, otras áreas/gates ni merge de ramas. F4–F7 permanecen UNKNOWN/riesgos acotados. Esta ratificación no cambia `authorization: NOT_EVALUATED`, commissioning/protected effects STOP, UNKNOWN-STOP, ni la autorización R1 read-only sobre el dispositivo.

**Estado:** autorización RECIBIDA; implementación F1–F3 PENDIENTE; R-TEST-10 OPEN; R-TEST-11 OPEN; P01-G closure NOT ESTABLISHED. La CI 9/9 del SHA `412a062b74f03b2662b34d5011887fcccaf8ba2c` es histórica y no se transfiere al nuevo SHA.

Handoff de continuidad ampliado: `NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-11-30_M0_CONTINUITY.md`, en la rama documental `ncs-m0-p01g-f1-f3-ratified-continuity-2026-11-30`. Contiene alcance exacto, exclusiones, secuencia obligatoria, comprobaciones SHA/CI, y lista de trabajos que no deben repetirse.

La siguiente sesión debe leer STATUS + handoff, verificar HEAD remoto de las ramas B2/B3 y P01-G, y comenzar la implementación guard/test-only en P01-G sin repetir la revisión Claude ni las auditorías/capturas previas. Cada avance debe quedar en GitHub con commit y verificación remota.

Gates globales sin cambio: P05/B3 OPEN/GAP/UNKNOWN; P07-C/B2 UNKNOWN/BLOCKING; P09 OPEN/NOT ENFORCED; E2/E3 PARTIAL/NOT CLOSED; E4 NOT READY; O8 UNKNOWN; O9 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

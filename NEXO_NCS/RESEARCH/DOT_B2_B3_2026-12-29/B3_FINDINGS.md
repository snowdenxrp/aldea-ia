# B3 — estado no disponible durable, primera creación y retroceso

Base `008cba3552835a7be19ef85562884de6c7152c4d`; blobs exactos en EVIDENCE. Sólo análisis documental. O1/O2/O5 y O6/G5 son obligaciones normativas, no tests ejecutados.

## 1. Semántica prevalente

- STATUS L5250–5267 (ratificación 06-dic): sólo AVAILABLE **durable, íntegro y explícitamente aprobado** admite; OWNED/IN_PROGRESS, ausente, corrupto, ilegible, reemplazado o ambiguo => UNKNOWN-STOP. No se exige etiqueta literal BLOCKED. Únicamente O6 manual, específica de incidente, sustentada en evidencia, restaura disponibilidad después de incertidumbre. PID, token, edad, ausencia, release o salida del proceso no son autorización.
- El análisis composed-crash-cut (blob `1c700c023061239819e52c8a6a48a5d11a37747c`, L25–45) describía finalización normal confirmada bajo condición contractual y O6 para BLOCKED/UNKNOWN. P05-C (blob `97e24c03d2c63dbab025a8a9912d788a63d9c125`, L34–44) distingue final normal e incierto. No convertir esa observación histórica en autorización automática de transición después de non-AVAILABLE ambiguo. Para esta propuesta, toda readmisión posterior a incidente, y todo retorno cuya autorización normal no esté expresamente establecida, queda STOP hasta decisión O6; plantear decisión separada sobre la semántica normal sin alterar ratificación vigente.
- DECISIONS P07_A_P05_O6, L29–45, obliga expediente por incidente y atribución exacta; D4 conserva residuos. La aprobación de creación inicial no equivale a O6.

## 2. B3-DOT-01 — falta de memoria interproceso de indisponibilidad

`src/nexo/core/continuity-store-internal.mjs` (blob `440870f546b2ce8e4c497b348945ca3b71253872`):
- L13,43–51: lockReleaseFailures es un Set process-local; ausencia del nombre por cleanup externo permite eliminar entrada; no consulta un expediente O6.
- L58–65: nombre lock y owner publicados en pasos distintos; información puede quedar parcial. L94–135 espera ante owner ausente/ENOENT y no reapea automáticamente stale; reconocer esta defensa cooperativa, no confundir espera con durable STOP.
- L153–162, L349–384: lectura ordinaria estricta ante falta/corrupción; no regenera snapshot por sí sola. L140–150 valida schema/revisión, no un registro independiente de admisión.
- L315–319: explícitamente no reclama fsync/power-loss ni frontera frente a manipulación de nombre; L195–209 writeFile/rename sin sync de archivo/directorio; L268–276 write/close/copyFile(EXCL) sin sync. Atomicidad de rename y cierre de fd no equivalen a persistencia física.

**CONFIRMED (fuente, alcance módulo):** estado de error de release no es durable; no hay verificación de un registro durable independiente AVAILABLE/OWNED/BLOCKED antes de adquirir y hacer store I/O en estas rutas. Si desaparece el nombre y el objeto válido permanece, no existe aquí comprobación O6 que explique la pérdida. Si el fichero primario falta, la lectura ordinaria falla; no se afirma que carga regular recupere automáticamente.
**CONDITIONAL:** tras muerte del dueño, pérdida del lock/residuo y nuevo proceso, una ruta que todavía pueda abrir el snapshot válido puede continuar sin evidencia de la admisión precedente. Falta probar ventana/actores y gates superiores; no hay efecto protegido observado. No afirmar que P05 esté implementado ni que una prueba de SIGKILL cierre B3.

## 3. B3-DOT-02 — concretar B3-N1 sin confundir bootstrap y commissioning

Seguir la cadena completa inalterada:

| Archivo | Líneas | Predicado observado |
|---|---:|---|
| scripts/nexo-continuity-bootstrap.mjs (865459620a77f78b7848e64fceca848bef588663) | 29–38 | Digest sobre operación primera publicación, ruta, snapshot vacío y ventana, no historial de instancia, dispositivo/objeto observado, registro de incidente ni O6. |
| mismo | 47–82 | TTY, preflight, plazo, frase con digest exacto; luego llama primitiva. Aprobación foreground de esa creación no autentica una historia perdida. |
| mismo | 58–60,83–84 | No establece ROOT_READY/autoridad/commissioning; devuelve NOT_EVALUATED y STOPPED. |
| continuity-bootstrap-contract.mjs (84f357f8b91642b3ac09b8cc5c0137e0a915c2d7) | 27–69,77–91 | Valida root/ruta actual, padres y temporales; destino y lock ausentes son condiciones locales. No hay marcador externo de «nunca inicializado» en esa función. |
| continuity-bootstrap-internal.mjs (e23a6d001d79faef4d32ceff90e520788ed9d8af) | 4–22 | Revalida destino textual; crea store interno; initializeExclusive(emptySnapshot()). |
| continuity-store-internal.mjs | 395–437,241–299 | Acquire, destino ausente, temporal sin colisión, write/copy EXCL a revisión 0. EXCL evita reemplazar existente; no distingue pérdida histórica. |

**CONFIRMED (estático, no ejecución):** el predicado visible de primera publicación comprueba una vista actual y no exige prueba independiente de no inicialización previa; el digest limita una operación, no prueba reinicio legítimo. Snapshot vacío no contiene un estado AVAILABLE explícito de admisión B3. Los tests de launcher (blob 0142713322cd8913f39c10c83f3e6c66de41a044, L25–55) y CLI positivo (9e892cb98deb5821b716dd9b93b9295b2d55282f, L18–69,74–172) cubren destino/lock, TTY, aprobación y expiración; no demuestran distinción histórica pérdida vs auténtica primera creación. No reejecutar.
**CONDITIONAL:** si se pierde el store/lock/temporales de una instancia previamente no disponible, y la ceremonia se satisface sin evidencia O6, puede publicarse un snapshot vacío de revisión 0. Falta integración del registro B3/authority/entrada habitual para una readmisión real; el propio launcher termina STOPPED. Leer el vacío como autorización sería una violación adicional, no consecuencia demostrada por este informe. **REFUTED:** «bootstrap válido por sí solo activa protected effects» o «ausencia de fichero prueba instancia virgen».

### Prueba de insuficiencia de información (delta de razonamiento, no experimento)

Considérense dos historias de fixture con idéntica vista final de ruta, directorio y entradas locales: H0 = instancia nunca creada; H1 = instancia creada y después perdida estando non-AVAILABLE. Si la ceremonia sólo consulta esa vista final y la misma clase de confirmación de creación, no hay una observación que separe H0 de H1. Un algoritmo que admite H0 basándose exclusivamente en esos datos no puede garantizar rechazo de H1. El predicado necesario es evidencia positiva de identidad/primera creación en dominio distinto del que puede desaparecer, o negar ambas historias (UNKNOWN) hasta decisión del propietario bajo contrato aplicable. Un marcador en el mismo dominio que puede desaparecer junto con el store no resuelve dicha indistinguibilidad. Esto no autoriza crear una nueva instancia de Nexo hoy.

## 4. B3-DOT-03 — dos clases de rollback, sin prometer ancla inexistente

B3-N2 anterior era PLAUSIBLE (auditoría §3, L151–159); no promover por inferencia. Distinguir:

1. **Sustitución local** por actor T-TERMUX de archivos bajo su dominio; TH-01 B exige que no pueda sustituir el estado/decisión del mediador de confianza, ni inducirle a aceptar entradas anteriores como propias. Frontera independiente candidata, no demostrada. Si el registro de frescura y el snapshot existen en dominios distintos, ambos deben vincular la misma instance-id, generación y contenido, no aceptar versión previa de otra instancia. Sin observador independiente, UNKNOWN.
2. **Retroceso consistente** del conjunto completo de evidencia local (incluida la versión/contador/hash chain del mismo archivo o DB). Historia H0: AVAILABLE(g) legítimo; H1: AVAILABLE(g) → OWNED(g+1) durable → intervención → restauración conjunta hasta g. Si la vista confiable de todo lo que lee el verificador coincide en H0/H1, no puede distinguirlas. Una MAC/firma preserva autenticidad de bytes, no frescura salvo referencia no revertida. **CONFIRMED** como argumento lógico condicionado a vistas idénticas; **PLAUSIBLE** como evento no observado. Restore global/OS no declarado no se incorpora al modelo TH-01 B. D-RB-01 moratoria íntegra y D-RB-04 A ancla ratificada/no satisfecha (auditoría §§12.5–13); una copia externa documental G-08 no constituye ancla. Restore conocido/sospechado STOP. No activar ancla, usar llaves ni pedir compra.

Implicación: un contador en SQLite/archivo, doble slot, checksum, journal append-only y firma dentro del mismo dominio aportan detección de fallos parciales, no monotonía ante rollback completo. No emplear reloj/PID/TTL. O6 no puede ser una reparación automática; debe verificar evidencia del caso y decisión propietaria, sin recuperar un AVAILABLE anterior por defecto.

## 5. Cortes de persistencia (reutilizar matriz 28-nov, no redibujarla)

Criterio nuevo para evaluación: distinguir tres barreras observables: **admisión durable** antes del primer I/O protegido, **publicación** unida al dueño vigente, **readmisión** independiente de éxito de negocio; cualquier fallo antes de confirmación está en UNKNOWN-STOP. Cada barrera requiere testigo externo de que fue alcanzada; matar proceso y observar bytes tras reiniciar no prueba fsync ni energía. Para casos de ausencia/corrupción/sustitución, exigir ausencia de I/O de negocio, de nueva instancia y de transición de readmisión, además de estado de retorno. Tests propuestos en TEST_PLAN.

B3/O1/O2/O5 GAP/UNKNOWN. O6 ratificado, enforcement no demostrado; P05 OPEN; P07-C UNKNOWN/BLOCKING. M0 INCOMPLETE / Authorization NOT_EVALUATED / Protected effects STOP / UNKNOWN-STOP.
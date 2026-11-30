# NCS M0 — P05/B3: precisión del alcance de durabilidad (2026-11-30)

## 1. Propósito y alcance

Revisión delta-only de la semántica de durabilidad exigida por P05-C. Reutiliza las fuentes normativas y el análisis B2/B3 ya existentes; no repite inventario de writers, composición candidata ni crash-cut.

Fuentes primarias reconciliadas:
- Definición técnica P05-C: `NEXO_NCS/BUILD/NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md`, blob `97e24c03d2c63dbab025a8a9912d788a63d9c125`, incluyendo su delta de ratificación expresa del 2026-11-07.
- Decisión propietaria P07-A/P05-O6/APP-OWNER/residuos: `NEXO_NCS/DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md`, blob `6cc5b21448abc3d31e284aebda0d1b7be3e32514`.
- Crosswalk B2/B3: `NEXO_NCS/BUILD/NCS_M0_B2_B3_RATIFIED_DECISIONS_TO_EVIDENCE_CROSSWALK_2026-11-29.md`, blob `4eff5909770e88fd3457ad9b2003f32c1bbbd442`.
- Composición/suficiencia B2/B3: `NEXO_NCS/BUILD/NCS_M0_B2_B3_COMPOSITION_SUFFICIENCY_DELTA_2026-11-29.md`, blob `903a3c6c00c72d5b0a06be466861de74491dc569`.

## 2. Lo que sí está ratificado

P05-C exige:
- Ante release/cleanup/quiescencia inciertos, conservar `UNKNOWN/BLOCKED`.
- No retry automático de negocio ni readmisión normal.
- La incertidumbre debe continuar bloqueando una invocación independiente después de que termine o falle el proceso propietario; estado local y lock vivo no bastan.
- Ausencia/ENOENT, PID muerto, edad, timeout, token, lock libre, corrupción o lectura fallida no autorizan `AVAILABLE` ni recreación automática.
- Si no puede demostrarse enforcement durable/interproceso de `BLOCKED`, la instancia permanece operacionalmente bloqueada y M0 permanece STOP.
- La reclasificación es manual, por incidente, con expediente y decisión expresa del propietario antes de readmisión/cleanup. No existe hoy un procedimiento operativo aprobado por inferencia.

## 3. Distinción de dominios de fallo

| Dominio | Qué sucede | Exigencia demostrable a partir de P05-C | Estado de evidencia |
|---|---|---|---|
| D1 — muerte/crash del proceso propietario | Desaparece memoria local y el kernel puede liberar locks ligados al proceso | Una invocación independiente posterior no debe interpretar la liberación del lock como `AVAILABLE`; `BLOCKED` debe persistir y ser observado | Exigencia explícita; enforcement no demostrado |
| D2 — reinicio del sistema/kernel | Desaparecen procesos y locks volátiles; el sistema arranca de nuevo | El registro de incertidumbre no debe convertirse silenciosamente en `AVAILABLE` por el reinicio | Compatible con el término durable, pero no existe criterio de aceptación ratificado separado ni evidencia |
| D3 — pérdida abrupta de energía / recuperación del filesystem | Puede perderse metadata o contenido no durable; puede intervenir journal/WAL/VFS | No afirmar supervivencia sin contrato de persistencia y pruebas del filesystem/target | Alcance exacto no explicitado en la ratificación P05-C; evidencia ausente |

**Precisión:** la frase ratificada «durable/interproceso» y la referencia a bloqueo «incluso después de crash» no autorizan a tratar un lock de kernel como suficiente. Tampoco bastan para afirmar que se ratificó una garantía específica de power-loss durability con un modelo de filesystem, barreras, fsync y recuperación determinado. No se debe reducir la exigencia a memoria/lock de proceso ni ampliarla a una promesa de supervivencia a pérdida de energía sin resolver el alcance.

## 4. Consecuencia para B3

B3 no puede cerrarse con pruebas únicamente dentro del mismo proceso. El mínimo ya exigido por la política es un escenario con proceso independiente: provocar incertidumbre de release, terminar el proceso propietario, iniciar una invocación separada y demostrar que ésta observa `BLOCKED` sin recrear estado como `AVAILABLE`.

Una prueba de reinicio del sistema y una prueba de pérdida de energía son niveles adicionales, no sustitutos de la prueba interproceso. Si el propietario confirma que ambos forman parte del claim M0, requerirán criterios separados para persistencia de archivo/directorio, sidecars, VFS, filesystem y recuperación. Ningún resultado de CI en Ubuntu ni una prueba de proceso en Termux demostraría por sí solo el nivel power-loss.

## 5. Decisión/clarificación pendiente — no inferir

Antes de fijar el alcance máximo de aceptación B3, debe quedar explícito si M0 reclama:
1. persistencia ante muerte/crash del proceso y nueva invocación en el mismo sistema operativo;
2. además, persistencia a través de reinicio del sistema;
3. además, persistencia ante pérdida abrupta de energía y recuperación del filesystem.

La ratificación existente ya exige el punto 1. Los puntos 2 y 3 no deben marcarse como ratificados de forma independiente por inferencia. Hasta que se aclare el alcance, no declarar que el sistema satisface ninguno de esos niveles en ejecución real; conservar B3/P05 OPEN/UNKNOWN.

Esta precisión no propone ni selecciona DB, marker, tombstone, epoch, journal, daemon, lock o composición. No autoriza implementación, tests, CI, R1/Termux/POCO, operaciones sobre stores, cleanup, readmission, commissioning ni efectos protegidos.

## 6. Estado

- P05-C: política RATIFICADA.
- B3/P05: OPEN / GAP / UNKNOWN; enforcement durable/interproceso no demostrado.
- Proceso-crash/interproceso: obligación ratificada; evidencia de producto pendiente.
- Reinicio y power-loss: alcance de aceptación no especificado separadamente; no sobreafirmar.
- B2/P07-C: UNKNOWN/BLOCKING; P09 OPEN/NOT ENFORCED.
- `authorization: NOT_EVALUATED`; commissioning/protected effects STOP.
- NCS M0 INCOMPLETE.

Documento analítico delta-only. Sin cambios de código/tests/workflows, sin ejecución de CI, R1/Termux/POCO, stores, cleanup, readmission ni commissioning.

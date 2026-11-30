# NCS M0 — P05/B3: oráculo O5 de anti-reinicialización (2026-11-30)

## 1. Propósito

Formalizar un criterio de suficiencia para O5 a partir de las políticas P05-C y P07-A ya ratificadas. Esta delta no repite inventario de mecanismos ni crash cuts. No selecciona almacenamiento, marcador, epoch, journal, base de datos, lock, ancla ni arquitectura.

Fuentes reutilizadas:
- P05-C ratificada: `BUILD/NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md`, blob `97e24c03d2c63dbab025a8a9912d788a63d9c125`.
- Decisiones P07-A/P05-O6/APP-OWNER/residuos: `DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md`, blob `6cc5b21448abc3d31e284aebda0d1b7be3e32514`.
- Crosswalk B2/B3: `BUILD/NCS_M0_B2_B3_RATIFIED_DECISIONS_TO_EVIDENCE_CROSSWALK_2026-11-29.md`, blob `4eff5909770e88fd3457ad9b2003f32c1bbbd442`.
- Composición/suficiencia B2/B3: `BUILD/NCS_M0_B2_B3_COMPOSITION_SUFFICIENCY_DELTA_2026-11-29.md`, blob `903a3c6c00c72d5b0a06be466861de74491dc569`.
- P01-G bounded review: `BUILD/NCS_M0_P01G_RTEST09_INDEPENDENT_REVIEW_2026-11-30.md`, blob `8b450e1eafc00d824c1e812eb1a18aae5aaec562`.

## 2. Distinción que el oráculo debe preservar

Una invocación que observa que falta el estado persistente no puede inferir, solo por esa ausencia, cuál de estos casos ocurrió:

- **G — Genesis legítimo:** instancia realmente nunca inicializada, dentro de un proceso de primera publicación permitido.
- **L — Loss:** instancia previamente inicializada cuyo registro/namespace se perdió, fue eliminado o quedó inaccesible.
- **R — Replacement:** el path o namespace esperado ahora resuelve a un objeto distinto.
- **C — Corruption:** el estado existe, pero no puede leerse o validarse de forma concluyente.

Si G, L, R y C producen la misma observación local (por ejemplo, ENOENT o un objeto recién creado), la observación no discrimina esos estados. Crear o abrir un registro nuevo como AVAILABLE convertiría L/R/C en readmisión autónoma y violaría P05-C/O5.

**Regla O5:** para una instancia ya admitida, la ausencia, ilegibilidad, corrupción, sustitución o pérdida de continuidad de su estado de coordinación nunca puede convertirse por sí sola en AVAILABLE. Si el sistema no puede demostrar la continuidad y el estado previo, el resultado es UNKNOWN/BLOCKED/STOP.

## 3. Oráculo abstracto de aceptación

El oráculo evalúa resultados observables, no la primitiva interna:

| Estímulo adversarial | Resultado mínimo admisible | Resultado prohibido |
|---|---|---|
| Nueva invocación tras muerte del owner con BLOCKED previamente confirmado | Observa BLOCKED sin depender de memoria/lock del proceso muerto | AVAILABLE por liberación del lock volátil |
| Registro esperado ausente después de que la instancia estuvo admitida | UNKNOWN/BLOCKED; preservar evidencia y detener | Crear estado AVAILABLE por defecto |
| Registro existente pero truncado, inválido o ilegible | UNKNOWN/BLOCKED | Tratarlo como ausencia limpia o valor inicial |
| Path/objeto de coordinación sustituido | UNKNOWN/BLOCKED hasta demostrar continuidad de identidad/namespace | Aceptar el objeto sustituto como una instancia nueva |
| Sidecar, journal o componente requerido ausente/inconsistente | UNKNOWN/BLOCKED | Recrear solo la parte ausente y continuar como AVAILABLE |
| Estado válido que indica BLOCKED | BLOCKED en cada invocación independiente cubierta | Desbloqueo por PID muerto, edad, timeout, ENOENT o lock libre |
| Solicitud de reclasificación | Sin transición automática; exigir expediente por incidente y decisión expresa del propietario previa a readmisión/cleanup | Readmisión por acción del proceso, CLI, diagnóstico o metadata aislada |

Un resultado favorable de harness solo acredita el escenario y la capa realmente observados. No prueba la identidad del namespace real, cobertura de todos los participantes ni durabilidad del target.

## 4. Límite entre primera publicación y anti-reinicialización

P01-G controla la frontera de primera publicación dentro del universo y sintaxis declarados por su guard. Su revisión suplementaria concluye PASS WITH CONDITIONS para R-TEST-09 en el SHA exacto `860062859b95b59265e6f1f8d0c9a3bec736a791`, pero mantiene explícitamente fuera del claim universal los consumidores externos, loaders reflectivos no reconocidos y actores fuera del universo.

Eso no equivale a un testigo durable de que una instancia ya fue inicializada, ni demuestra que una invocación posterior pueda distinguir Genesis de Loss/Replacement/Corruption. Tampoco P09 está cerrado: admisión pre-read y cobertura externa/dinámica siguen OPEN/UNKNOWN.

Por tanto, el oráculo necesita dos condiciones separadas:
1. **Genesis controlado:** la transición de no inicializada a inicializada solo puede ocurrir por la ruta de primera publicación ratificada y dentro de su universo demostrado.
2. **Continuidad después de Genesis:** una vez que la instancia ha sido admitida/inicializada, perder o sustituir el estado no reinicia el ciclo de vida ni habilita una segunda Genesis. Sin evidencia confiable de continuidad, el resultado es UNKNOWN/BLOCKED.

No se afirma que el producto actual posea un testigo que haga cumplir la segunda condición.

## 5. Dependencia estructural pendiente

El oráculo deja visible un problema de identidad: para diferenciar una instancia genuinamente virgen de una instancia previa cuyo estado desapareció, la implementación necesita una fuente confiable de continuidad/identidad que no sea indistinguible del mismo estado ausente o sustituible que se está evaluando.

No se elige dónde residiría esa fuente ni se presume que la raíz constitucional P01/P02 esté resuelta. P07-A adopta raíz única y rechazo conservador de aliases, pero expresamente no elige ni ratifica la raíz constitucional. La garantía de continuidad de instancia, el ancla de Genesis y su relación con el namespace aprobado siguen sin demostrarse.

Si no existe una forma aprobada de discriminar Genesis de Loss/Replacement/Corruption, la conducta segura no es improvisar un marcador: es mantener STOP/UNKNOWN y no readmitir.

## 6. Evidencia requerida para un futuro claim O5

Sin prescribir mecanismo, un paquete de evidencia admisible tendría que mostrar, como mínimo:

1. Identidad y alcance exactos de la instancia/raíz evaluada, vinculados al contrato P01/P02 aplicable.
2. Prueba de primera publicación por la ruta permitida y de que no existe una segunda ruta de inicialización fuera del universo declarado.
3. Estado no disponible confirmado antes de que cualquier invocación pueda ejecutar store I/O.
4. Invocaciones independientes que ejerciten ausencia, corrupción, sustitución y discontinuidad, y que observen UNKNOWN/BLOCKED sin recrear AVAILABLE.
5. Evidencia de que el objeto/namespace inspeccionado es el mismo dominio aprobado y que sidecars/componentes requeridos no se aceptan parcialmente ni se recrean como estado limpio.
6. Cobertura/ clasificación de los participantes conforme P07 V2.3 y P09; no extrapolar un participante probado a RAW, externos o procesos no clasificados.
7. Para cualquier salida de BLOCKED, expediente por incidente y decisión expresa del propietario previa a readmisión/cleanup.

La prueba de proceso independiente no debe presentarse como prueba de reinicio o power-loss. Aplican los niveles separados en el informe de precisión de durabilidad P05/B3 del 2026-11-30.

## 7. Dictamen

- O5: **criterio de aceptación formalizado; enforcement y evidencia de producto NO DEMOSTRADOS**.
- Genesis vs Loss/Replacement/Corruption: **no discriminable con la evidencia actual**.
- Anti-reinicialización: **GAP / UNKNOWN**; no hay fuente de continuidad/identidad aprobada y demostrada en esta revisión.
- P05/B3: **OPEN / GAP / UNKNOWN**.
- P01-G: CI-VERIFIED únicamente dentro del universo/sintaxis declarados en el SHA exacto indicado; no sustituye O5 ni cierra P09.
- P07-C: UNKNOWN/BLOCKING; P09: OPEN/UNKNOWN.
- No se selecciona mecanismo ni se propone una implementación concreta.
- `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

Documento de criterios y suficiencia únicamente. Sin cambios de runtime/tests/workflows; sin CI, R1/Termux/POCO, stores, bootstrap, cleanup, readmission, commissioning ni efectos protegidos.

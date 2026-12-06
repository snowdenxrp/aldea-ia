# NCS M0 — Matriz de anclajes RAW-1 por entorno

**Fecha:** 2026-12-06  
**Rama:** `ncs-m0-p01g-template-interpolation-fix-2026-12-05`  
**Estado:** RECONCILIACIÓN DOCUMENTAL; SIN SELECCIÓN DE RUTAS; SIN IMPLEMENTACIÓN  
**Gate:** O7 / RAW-1 / LP-2

## 1. Decisiones ya ratificadas

- Opción C: deshabilitar provisionalmente la persistencia de memoria de aprendizaje Lúmina, fail-closed, sin fallback ni escrituras mientras no exista una raíz dedicada aprobada y enforcement verificado.
- Opción A: arquitectura permanente objetivo de raíz dedicada y propiedad exclusiva de Lúmina, separada del perímetro protegido Nexo.
- Opción B: no adoptada.
- Entornos dentro del alcance documental: R1/Termux, GitHub Actions y desarrollo local.
- Las condiciones C/A se aplican a los tres entornos, pero no los hacen equivalentes en filesystem, permisos, ciclo de vida ni aislamiento.

Estas ratificaciones no equivalen a ratificar individualmente LP-1…LP-6, elegir rutas literales ni autorizar cambios adicionales de runtime/tests/package/workflow, operaciones R1 o I/O de stores reales.

## 2. Matriz por entorno

| Entorno | Hecho verificado o decisión existente | Anclaje Lúmina permanente | Postura operativa actual |
|---|---|---|---|
| R1 / Termux | Android sandbox; Termux HOME privado; ejecución manual foreground; sin root. Existe una captura histórica de HOME, pero no prueba exclusividad sostenida ni identidad de un namespace Lúmina. | **NO SELECCIONADO.** No inferir `$HOME`, subdirectorio, CWD ni repo. | C: no persistir; no fallback; no I/O de stores. No realizar observación nueva del dispositivo bajo esta matriz. |
| GitHub Actions | Decisión específica ratificada: no conservar memoria Lúmina entre ejecuciones. El workflow fue modificado para no invocar `npm run assistants` ni stagear/publicar `.lumina-assistant-memory.json`; conserva `npm run simulate` y `world-state.json`. | **NO APLICA AL CONTRATO ACTUAL DE PERSISTENCIA ENTRE RUNS:** no se selecciona un root durable de Actions. Cambiar esto requiere nueva decisión del propietario. | No persistencia entre runs. El cambio del workflow está remoto; CI exact-SHA de ese cambio sigue pendiente. No declarar enforcement CI-VERIFIED. |
| Desarrollo local | Entorno incluido en alcance; no hay identidad de instalación/root de datos estable demostrada en la evidencia reconciliada. | **NO SELECCIONADO.** No inferir HOME, CWD, repo, directorio de usuario ni ruta relativa. | C: no persistir; no fallback; no I/O de stores. |

## 3. Invariantes comunes

1. `NEXO_LUMINA_MEMORY_PATH` no será un override productivo; su tratamiento LP-1 requiere ratificación explícita antes de implementación.
2. Nunca usar Continuity, Chronicle, locks, sidecars, temporales, directorios de coordinación ni aliases Nexo como destino alternativo.
3. No derivar el destino desde CWD, nombre de repo, HOME o configuración mutable del caller por conveniencia.
4. Un path ambiguo, ausente, no aprobado, con symlink/alias/traversal, colisión o ownership no demostrable conduce a STOP antes de I/O.
5. No crear, reparar, truncar, reemplazar, borrar, migrar ni redirigir stores reales.
6. La memoria Lúmina y el payload histórico `nexo` permanecen separados; no hay sincronización ni conversión en store operacional Nexo.
7. Cualquier futuro root de A requiere anclaje explícito por entorno, validación de no-colisión contra el perímetro protegido y política de inicialización separada.

## 4. Bloqueos de autorización y evidencia

- LP-1…LP-6: propuesta documental; no ratificada individualmente.
- LP-2: BLOCKED para entornos donde se pretenda persistencia; no existe anclaje físico Lúmina aprobado.
- R1: no hay autorización derivada de esta matriz para capturas/observaciones nuevas ni operaciones en Termux.
- GitHub Actions: cambio workflow remoto en commit `e9daf693ccaa394df75518becc47a92465df68db`, blob `dde40bd6f0be1426d8402a5d3744c3ba26a21887`. No se encontró run `push` asociado a ese SHA; el workflow se dispara por push a `main`, por lo que el push de la rama aislada no produjo CI. No inventar dispatch ni PASS.
- Desarrollo local: no se ejecutó ni inspeccionó filesystem local en esta reconciliación.
- RAW-1: STATIC CONDITIONAL WRITER CONFIRMED; R1 USE NOT OBSERVED; ENFORCEMENT NOT DEMONSTRATED.
- O7: UNKNOWN/OPEN. P08: OPEN / LAYOUT UNSELECTED. P09: OPEN/UNKNOWN.

## 5. Siguiente secuencia sin repetición

1. Mantener C como postura provisional en los tres entornos; en Actions conservar además la decisión específica de no persistencia entre runs.
2. No volver a inspeccionar P08, el writer, package, inventario P09, captura histórica R1 ni workflow ya revisados, salvo cambio de blob/SHA o evidencia contradictoria.
3. Resolver con el propietario únicamente los puntos LP-1…LP-6 que no estén cubiertos por C/A y por la decisión específica de Actions. No pedir rutas que no sean necesarias para mantener el modo sin persistencia.
4. Si en el futuro se requiere persistencia R1 o local, solicitar y ratificar el anclaje exacto de ese entorno antes de cualquier implementación.
5. Para Actions, obtener evidencia de CI sobre el SHA exacto por un mecanismo de ejecución autorizado; no modificar el trigger de `main` ni permisos como atajo.
6. Mantener O7 UNKNOWN/OPEN hasta enforcement en entrypoint y evidencia aplicable a todos los launchers relevantes.

## 6. Estado global y límites

NCS M0 **INCOMPLETE**. P07-C UNKNOWN/BLOCKING; P05 OPEN (P05-C ratificada); P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 OPEN/LAYOUT UNSELECTED. `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP.

No se modificó runtime, tests, package, workflow adicional, stores ni filesystem operativo. No se ejecutó Termux/R1, pruebas, CI ni efectos protegidos durante esta reconciliación.

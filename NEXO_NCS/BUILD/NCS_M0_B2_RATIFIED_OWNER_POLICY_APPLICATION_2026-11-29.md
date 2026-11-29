# NCS M0 — Aplicación de decisiones ratificadas APP-OWNER, O6/G5 y D1–D6 al B2

**Fecha:** 2026-11-29  
**Rama:** `ncs-m0-b2-claude-delta-reconciliation-2026-11-29`  
**Base:** `b5fa2ffe30fe4b68986264bd2ea902128a9d7bb4`  
**Tipo:** reconciliación documental de autoridad y alcance; no implementación ni prueba.

## 1. Autoridad primaria y precedencia

Se inspeccionaron los contenidos primarios:
- Ratificación P07 V2.2 + V2.3: blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`.
- Decisiones del propietario P07-A / P05-O6 / cleanup / residuos: blob `6cc5b21448abc3d31e284aebda0d1b7be3e32514`.
- Dirección contractual D1–D6 P03/P04 ratificada: blob `bbea5dfba737c1bf584bc8d64b3437e491729687`.

La ratificación P07 aplica V2.2 como base y V2.3 como delta en los puntos que corrige. No selecciona mecanismo, no declara actores COVERED, no cierra P05/P07/P09/O7/E2/E3, no cambia `authorization: NOT_EVALUATED` ni levanta STOP.

## 2. Obligaciones del propietario que gobiernan el seam B2

### P07-A — raíz y aliases (decisión D1 de la hoja P07-A/O6)

- Una raíz explícita y aprobada define el dominio.
- Symlink en componentes protegidos, bind mount/alias de montaje, ruta alternativa o resolución ambigua no se aceptan por defecto: STOP/UNKNOWN salvo clasificación expresa posterior.
- Hardlinks de archivos son clase distinta; no son aliases de raíz.
- Ni igualdad textual de paths ni una observación aislada de `(st_dev, st_ino)` prueban identidad estable.
- La política no selecciona la raíz constitucional; P01/P02 siguen aplicando.

### APP-OWNER — atribución de cleanup (decisión D3)

APP-OWNER debe vincular el objeto exacto con una operación admitida y con su rol/lifecycle. Se mantiene separado de FS-OWNER (UID/GID/mode/ACL/permissions). Token, nombre, PID, antigüedad, hash o propiedad filesystem aislados no bastan. Si no se demuestra la atribución y la identidad del objeto realmente afectado, se conserva el residuo y permanece UNKNOWN/BLOCKED. Tras error ambiguo, terminación o crash no hay cleanup automático por inferencia.

### O6/G5 — autoridad de resolución (decisión D2)

Solo el propietario puede reclasificar UNKNOWN/BLOCKED por incidente. Ningún proceso, lock, PID, token, TTL, timestamp ni ausencia de archivo puede hacerlo. El expediente debe incluir identidad de objetos/namespace, causa, estado de procesos, ventana R1, residuos, APP-OWNER, SHA exacto y límites de verificación. La decisión expresa debe quedar registrada antes de cualquier cleanup o readmisión. Si falta evidencia, permanece BLOCKED/UNKNOWN.

### Residuos (decisión D4)

Durante M0, residuos ambiguos se retienen indefinidamente. No TTL, purga por antigüedad, cuotas ni cleanup automático. La presión de almacenamiento detiene la operación y requiere revisión del propietario; no crea autoridad de borrado.

## 3. D1–D6 P03/P04 y clasificación de actores

- **D1:** admisión por caso de uso público, adquirida antes de la primera lectura persistente y mantenida hasta el último uso del snapshot/última escritura. Chronicle pertenece a `runNexoChronicleAppend`, incluso en llamada directa.
- **D2:** en UNKNOWN/BLOCKED solo se permite inspección forense limitada de evidencia externa/metadata del protocolo; no puede leer ni alterar Continuity/Chronicle ni readmitir.
- **D3:** admisión exclusiva para operaciones normales cubiertas por M0; no reader/writer compartido.
- **D4:** terminación, ausencia de resultado estructurado o release no demostrable = UNKNOWN/BLOCKED; no retry ni readmisión automática. Timeout no es release confirmado.
- **D5:** archivos externos/stdin no son stores ni autorización; metadata de raíz se rige por P07.
- **D6:** no se afirma protección universal. Se excluyen root/OS comprometido y procesos maliciosos con el mismo UID fuera del límite R1 aceptado. Los actores/callers que no se demuestren dentro de cobertura permanecen UNKNOWN/BLOCKED.

**No inferencia crítica:** D6 no clasifica automáticamente todo proceso del mismo UID como PRIVILEGED ni fuera de R1. Tampoco hace COVERED a un proceso local. RAW-1/RAW-2 no pueden excluirse del claim solo por ser scripts del mismo repositorio/usuario. La clase debe derivarse de la ruta efectiva, la frontera de admisión y el alcance exacto del actor.

## 4. Consecuencia verificada para las fuentes actuales

`runNexoChronicleAppend` en blob `898c5af1e93734666e2924a675503739ed17e9bf` realiza `chronicleStore.loadCurrent()` y `continuityStore.loadCurrent()` antes de llamar a `openNexoContinuityOwner()`. Esto es anterior a la admisión D1 ratificada. Por tanto, no se puede clasificar COVERED esa ruta por la mera presencia posterior de owner/store; el pre-read P09 continúa OPEN/NOT ENFORCED.

Los wrappers de repair Option A bloquean las rutas públicas inspeccionadas, pero ello no prueba ausencia de imports directos/tests ni resuelve la clase del actor de filesystem. El protocolo que recibe `persistState` por inyección permanece UNCLASSIFIABLE hasta completar el trace.

## 5. Aplicación al diseño de seam fsModule.rename

Cualquier prueba futura debe:
1. usar exclusivamente un fixture privado, no leer/escribir el store real;
2. atribuir A-temporary y B-sentinel por operación/rol/lifecycle, no por token/path;
3. mantener FS-OWNER separado de APP-OWNER;
4. fijar actor_B_class antes de ejecutar y no cambiarlo después;
5. demostrar que el actor COVERED entra por la API pública y la misma admisión exclusiva antes de cualquier store read;
6. tratar un actor RAW como caracterización del límite, salvo que el alcance R1/claim exija protegerlo;
7. preservar residuos ambiguos; no limpiar ni readmitir por el resultado del test;
8. no usar la inspección forense D2 como vía de lectura de Continuity/Chronicle.

Un wrapper de `fsModule.rename` no aporta por sí solo APP-OWNER ni actor coverage. Solo puede ser seam candidato si el test demuestra el call path real y reenvía a la operación filesystem real.

## 6. Estado

La política está ratificada; su enforcement no está demostrado. Ningún actor queda COVERED por esta reconciliación. B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mecanismo NONE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

No se ejecutaron tests/CI/R1/Termux/POCO ni se modificaron runtime/tests/workflows.
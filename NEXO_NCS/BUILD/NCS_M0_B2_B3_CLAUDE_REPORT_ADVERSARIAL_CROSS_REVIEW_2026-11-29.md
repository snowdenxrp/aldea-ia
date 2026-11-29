# NCS M0 — Revisión adversarial del informe Claude B2/B3

**Fecha:** 2026-11-29  
**Tipo:** revisión documental y estática de solo lectura del informe Claude; no selecciona mecanismo ni cierra gates.  
**Base de informe:** reporte Claude entregado por el propietario en la conversación.  
**Base Git verificada:** rama `ncs-m0-p09-pre-read-admission-implementation-2026-11-29`, HEAD `5a51fd5ee621abe2cadf937db38790d8f806bfb4`; el informe Claude inspeccionó `577b6657e6f9b416f6ddfbb12d4df3c901417946`, padre directo del HEAD actual.

## 1. Resultado ejecutivo

El informe Claude contiene hallazgos estáticos útiles y contraejemplos que deben conservarse, pero no debe aceptarse íntegramente como conclusión normativa ni como demostración final.

- La diferencia de HEAD queda reconciliada: el commit `5a51fd5` añade únicamente este handoff de continuidad (397 líneas) sobre `577b665`; el commit no cambia código ni documentos técnicos que Claude inspeccionó. La base de código evaluada es la misma.
- Los defectos de release path-based de Continuity y Chronicle descritos en C-1/C-2 son compatibles con el código inspeccionado. Son evidencia estática de carreras posibles, no reproducción dinámica ni prueba de explotación.
- El análisis de B2 identifica correctamente que dirfd/openat2 no convierte por sí solo unlinkat en compare-and-unlink. No obstante, «no demostrable con los mecanismos y evidencia actuales» no equivale a «imposibilidad arquitectónica permanente».
- La supuesta contradicción O5/D6 está sobregeneralizada. D6 excluye del claim de protección universal a procesos maliciosos con el mismo UID fuera del límite R1 aceptado; no autoriza que ausencia, corrupción o sustitución de estado se conviertan en AVAILABLE para actores/casos dentro del alcance. Los actores no clasificados permanecen UNKNOWN/BLOCKED.
- C-7 (hardlink/nlink como ambigüedad contractual) contradice una decisión ya resuelta: C3/G2 está cerrado. Toda modificación de nlink del inode protegido cuenta como afectación, aunque sea reversible. No reabrir.
- O6 no carece de decisión ni de requisitos de expediente: la decisión del propietario enumera los contenidos mínimos del dossier y exige decisión expresa previa. Lo pendiente es evidencia de un expediente/caso operativo aplicado, no definir desde cero la autoridad.
- RAW-1 es una capacidad estática condicional confirmada; el uso efectivo en R1 no fue observado. El informe no leyó completamente el inventario A1–A5 ni D8B5CA8, por lo que no puede cerrar la evaluación de cobertura O7/P09.

**Estado:** B2 UNKNOWN/BLOCKING; B3 UNKNOWN/BLOCKING; P07-C UNKNOWN/BLOCKING; P05 OPEN; P09/O7 OPEN/UNKNOWN; mecanismo seleccionado NONE; M0 INCOMPLETO.

## 2. Reconciliación de commits

La API remota de GitHub confirmó:

- Rama: `ncs-m0-p09-pre-read-admission-implementation-2026-11-29`
- HEAD remoto: `5a51fd5ee621abe2cadf937db38790d8f806bfb4`
- Padre de HEAD: `577b6657e6f9b416f6ddfbb12d4df3c901417946`
- El commit `5a51fd5` modifica únicamente `NEXO_NCS/BUILD/NCS_M0_CONTINUITY_HANDOFF_B2_B3_CLAUDE_2026-11-29.md`, con 397 adiciones y cero eliminaciones.
- Por tanto, el informe de Claude fue inspección del padre inmediato, no de un árbol técnico divergente. No es necesario repetir la lectura de código por esta diferencia.

## 3. Hallazgos del informe confirmados en inspección estática

### 3.1 Continuity release (C-1)

En `src/nexo/core/continuity-store-internal.mjs` (blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7`), `release()` lee `owner.json` y compara el token antes del primer `rm(lockPath)`. Si ese primer `rm` falla, el retry ejecuta un segundo `rm(lockPath)` sin repetir la comprobación del token. La secuencia de sustitución entre intentos es un contraejemplo estático válido.

La marca `lockReleaseFailures` es un `Set` de proceso; no es estado durable ni observable por una nueva instancia. La ruta de `ENOENT` puede retirar la marca local cuando el path ya no existe. Esto no demuestra por sí solo que una invocación real haya explotado la carrera.

### 3.2 Chronicle release (C-2)

En `src/nexo/core/chronicle-store.mjs` (blob previamente inventariado como `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`), `release()` lee el owner/token y después elimina el directorio lock por path. No existe compare-and-unlink entre ambas operaciones. La sustitución del lock entre lectura y rm es un contraejemplo estático plausible.

### 3.3 Durabilidad

Los stores declaran expresamente que no reclaman fsync/power-loss durability. La ausencia de fsync de archivo/directorio y la diferencia entre crash de proceso y pérdida de energía ya estaban identificadas en el análisis de suficiencia y crash cuts. No es una garantía nueva ni una prueba de que ocurrió pérdida de estado en el target.

### 3.4 RAW-1

`scripts/assistants.mjs` (blob `5d773332acf1f762ea9e2eb48dfcf5a5267470d6`) lee `NEXO_LUMINA_MEMORY_PATH` desde el entorno y escribe mediante `fs.writeFile`. El inventario O7 clasifica esto como escritor condicional estático: puede apuntar al path Continuity, pero la activación en el shell capturado no fue observada y la variable estaba UNSET en esa captura. El workflow revisado no configura esa variable y escribe sus archivos Lúmina predeterminados fuera de R1.

No afirmar que RAW-1 estaba activo en R1. Tampoco afirmar que la capacidad queda excluida universalmente. El informe Claude reconoce que no leyó completamente A1–A5 y el inventario D8B5CA8; O7/P09 sigue abierto.

## 4. Correcciones necesarias al informe Claude

### 4.1 O5 frente a D6: no declarar contradicción lógica sin acotar el claim

D6, en `NCS_M0_D2_P03_P04_CONTRACT_RATIFICATION_PROPOSAL_2026-11-03.md` §10.1, dice que R1 no ofrece protección universal frente a root/OS comprometido ni frente a procesos maliciosos con el mismo UID fuera del límite aceptado. También establece que actores/callers no demostrados dentro de la cobertura permanecen UNKNOWN/BLOCKED.

O5, según el crosswalk B2/B3, exige que ausencia, ENOENT, corrupción, sustitución o lectura fallida no habiliten AVAILABLE ni recreación automática.

Estas reglas no son automáticamente incompatibles: D6 limita el adversario frente al cual se promete protección; O5 fija el comportamiento fail-closed ante estados no verificables dentro del contrato. El diseño debe declarar qué actores y fallos están dentro del claim. Si se pretende resistir a un proceso malicioso del mismo UID excluido expresamente por D6, entonces se estaría ampliando el modelo de amenaza y haría falta una nueva decisión; no debe presentarse como requisito ya ratificado.

### 4.2 C-7 hardlinks/nlink: decisión cerrada, no ambigüedad abierta

El estado canónico y la evaluación O7/P07-C registran C3/G2 como RESUELTO: clasificar primero el rol del inode; cualquier cambio de nlink del inode protegido cuenta como afectación, incluso si se restaura. La decisión procede del commit `87decf9ec993b24f88ab2fb38bdeb117f458df3a`.

Por tanto, no queda pendiente decidir si eliminar un nombre protegido mientras sobrevive otro hardlink «cuenta» como eliminación del objeto. El cambio de nlink del inode protegido ya es afectación prohibida. No reabrir C3/G2 sin evidencia nueva.

### 4.3 O6: política ratificada; evidencia operativa pendiente

El acta `NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md` (blob `6cc5b21448abc3d31e284aebda0d1b7be3e32514`) especifica que cada incidente requiere expediente con identidad de objetos/namespace, causa del bloqueo, estado de procesos y ventana R1, residuos, atribución APP-OWNER, SHA exacto y límites de verificación; exige decisión expresa del propietario antes de readmisión o cleanup.

El crosswalk clasifica correctamente O6 como POLICY DECIDED / EVIDENCE PENDING. Puede faltar un formato operativo/checklist detallado o un expediente ejecutado, pero no es correcto decir que la autoridad y los requisitos mínimos no están definidos.

### 4.4 Retención D4 no equivale todavía a prohibición universal de cleanup

D4 ordena retener indefinidamente los residuos ambiguos y prohíbe TTL, cuota o purga automática. APP-OWNER permite cleanup solo cuando objeto, operación, rol/lifecycle e identidad del objeto afectado estén demostrados. La propuesta de «no borrar ningún objeto del perímetro protegido» sería un cambio de alcance/diseño más amplio que D4; debe formularse como propuesta al propietario, no como consecuencia ya ratificada.

### 4.5 Conclusión B2: límite actual, no imposibilidad universal

La afirmación defendible es: no se ha demostrado en el snapshot actual un seam real que vincule de forma replacement-safe el objeto validado con el objeto afectado por la syscall, bajo R-OBJ/R-NAME y el modelo de actores aplicable. dirfd/openat2 restringe resolución, pero no añade por sí solo compare-and-unlink.

No hay evidencia suficiente para seleccionar binding nativo, syscall o arquitectura en R1. La conclusión «4» de Claude debe leerse como límite de demostrabilidad con las restricciones y evidencia actualmente conocidas, no como teorema de imposibilidad para cualquier diseño futuro.

### 4.6 Conclusión B3: el gap principal es anti-reinitialization y durabilidad demostrable

El problema no se resuelve con lock vivo: la cuarentena debe sobrevivir al proceso y ser visible a otra invocación. Falta demostrar estado persistente, atomicidad, durabilidad para el claim elegido, anclaje/identidad del namespace, fail-closed ante ausencia/sustitución y conexión entre inicialización explícita y O6.

Antes de pedir un cambio de contrato, debe distinguirse:
- inicialización legítima de una instalación nueva;
- pérdida/corrupción/sustitución de una instancia existente;
- readmisión tras incidente, que exige expediente y decisión expresa O6.

No existe evidencia actual para afirmar que una composición candidata satisface esos casos. Tampoco está demostrado que sea necesario cambiar el contrato ratificado: puede bastar con especificar y demostrar el protocolo compatible con D6/O5/O6. Si no puede, entonces se eleva una propuesta concreta al propietario.

## 5. Qué no queda demostrado

- No hubo reproducción dinámica de C-1/C-2.
- No hubo test de concurrencia, SIGKILL, restart, power-loss o filesystem.
- No se verificó ABI/binding de openat2/renameat2/unlinkat en Termux.
- No se verificó fsync/directory durability en el filesystem R1.
- No se demostró estado BLOCKED durable visible desde proceso independiente.
- No se demostró anti-reinitialization.
- No se completó la lectura integral A1–A5/D8B5CA8 en el informe Claude.
- No se seleccionó mecanismo ni se cerró gate alguno.

Las pruebas propuestas por Claude son propuestas; no se ejecutaron y no autorizan ejecución por sí mismas.

## 6. Siguiente unidad recomendada — sin repetir auditorías

1. Mantener C-1/C-2 como contraejemplos estáticos registrados; no repetir el barrido histórico de locks.
2. Corregir el razonamiento O5/D6 y retirar C-7 como ambigüedad pendiente, preservando C3/G2 cerrado.
3. Tratar O6 como política ratificada con evidencia operativa pendiente.
4. Delimitar por escrito los claims B2/B3 frente al modelo D6, separando actores COVERED, RAW, PRIVILEGED y UNCLASSIFIABLE.
5. Evaluar si B2 puede satisfacerse conservando residuos ambiguos y limitando cualquier cleanup a objetos APP-OWNER demostrados, sin asumir que D4 prohíbe todo cleanup.
6. Para B3, especificar los estados de instalación nueva, estado existente ausente/corrupto/sustituido y readmisión O6; no seleccionar formato ni mecanismo todavía.
7. Si una propiedad sigue sin poder demostrarse, conservar UNKNOWN/STOP y avanzar a otra obligación M0 independiente que pueda progresar sin R1 ni efectos protegidos.

## 7. Estado y límites

- B2: UNKNOWN/BLOCKING.
- B3: UNKNOWN/BLOCKING.
- P07-C: UNKNOWN/BLOCKING.
- P05: OPEN; P05-C política RATIFICADA.
- O6: POLICY DECIDED / EVIDENCE PENDING.
- O7/P09: UNKNOWN/OPEN.
- O8: UNKNOWN.
- O9: PARTIAL.
- E2/E3: PARTIAL.
- Mecanismo seleccionado: NONE.
- `authorization: NOT_EVALUATED`.
- Commissioning y efectos protegidos: STOP.
- NCS M0: INCOMPLETO.

Este documento es una revisión documental. No cambia código, tests, workflows, `main`, PR #110/#111, Termux/POCO, stores ni decisiones ratificadas. No ejecuta cleanup, bootstrap, readmisión ni efectos protegidos.

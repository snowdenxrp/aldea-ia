# NCS M0 — Paquete de diseño verificable B2/B3 tras ratificaciones (2026-11-28)

**Clasificación:** diseño técnico documental; no selecciona primitiva, no implementa, no ejecuta pruebas y no eleva gates.  
**Rama:** `ncs-m0-active-closure-2026-11-28`  
**Base de producto conservada:** `d8b5ca8720908d926acc18130614cce132a43b5d`.

## 1. Corrección de precedencia normativa

La continuación anterior contenía una afirmación desactualizada: que P07 V2.3 no estaba ratificada. La evidencia remota posterior y específica prevalece:

- La decisión del propietario `NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md`, blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`, ratifica expresamente los tres documentos V2.2 y los tres deltas V2.3.
- La punta de la rama de ratificación `ncs-m0-p07-v22-v23-final-ratification-review-2026-11-27` es `c8bc045f1eabd584090f99e9c8092f80df433b60`.
- Por tanto, V2.3 sí es parte del contrato documental vigente, únicamente como delta sobre V2.2 en los puntos que corrige. No se selecciona mecanismo ni se cierra P07 por esa ratificación.
- La autorización V2.1 está ratificada por separado en `NCS_M0_CONSTITUTIONAL_AUTHORIZATION_DECLARATION_V2_1_RATIFICATION_2026-11-26.md`, blob `7113f04becbd4cbe047cdb53b63b16692881e22a`. Permite trabajo M0 sobre contratos ratificados y exige revisión independiente de cambios de pruebas. Mantiene fuera cambios a PR #110, Termux/POCO, commissioning y efectos protegidos.

## 2. Decisiones del propietario aplicables — ya resueltas, no reabrir

La ratificación `NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md`, blob `6cc5b21448abc3d31e284aebda0d1b7be3e32514`, fija:

1. **P07-A:** raíz única explícita y aprobada; symlink en resolución protegida, bind mount/alias, ruta alternativa o resolución ambigua producen STOP/UNKNOWN salvo clasificación expresa. Hardlinks de archivos son clase separada.
2. **O6/G5:** reclasificación manual del propietario por incidente. Ningún proceso, lock, PID, token, TTL, timestamp ni ausencia de archivo puede reclasificar UNKNOWN/BLOCKED. Expediente de evidencia y decisión expresa deben preceder cualquier readmisión o cleanup.
3. **APP-OWNER:** atribución estricta del objeto exacto a una operación admitida y a su rol/lifecycle. Token, nombre, PID, antigüedad, hash o FS-OWNER aislados no bastan. Si identidad/atribución del objeto afectado no se demuestra, se conserva el residuo y queda UNKNOWN/BLOCKED.
4. **Residuos:** retención indefinida durante M0; sin TTL, cuota ni purga automática. Presión de almacenamiento detiene la operación y solicita revisión, no concede autoridad de cleanup.

El perímetro O7/P07 ratificado (blob `ddb026275b64027f9fc95aab3861ed0614143c34`) incluye Continuity, locks/coordinación, temporales/publicación/reemplazo y root/namespace; Chronicle es separado y protegido frente a interferencias/colisiones. La separación Nexo/Lúmina se conserva.

## 3. Frontera de rama y baseline — resuelta sin tocar PR #110

- PR #110 sigue **OPEN / DRAFT**, head branch `ncs-lumina-decoupling-2026-10-29`, head SHA `d8b5ca8720908d926acc18130614cce132a43b5d`, base branch `ncs-clean-architecture`, base SHA `4d6432cd74af7c24c15b5a3c4bd1dbb79f181bc8`.
- La lista remota de archivos de PR #110 incluye `src/nexo/core/continuity-store.mjs`, `src/nexo/core/continuity-service.mjs` y `tests/nexo/continuity-store.test.mjs`. No se debe actualizar la rama del PR ni modificar el objeto PR.
- La rama documental activa es descendiente del snapshot `d8b5ca8` (compare remoto: 93 commits ahead, 0 behind). En los cinco archivos críticos consultados, los blobs de `ncs-m0-active-closure-2026-11-28` coinciden exactamente con los blobs del head de PR #110:
  - Continuity store `c1eb81bf74d2df576079b3269ac4db22d87fe7b6`
  - Continuity service `53fd7043266635b30a1e01b69bb00d28feda300c`
  - Continuity tests `1219b88a78d4c2994e004566905a778ad3b67183`
  - Chronicle store `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`
  - Chronicle tests `8e182932ae98ad40c3655f6be3bf5e0585bfac26`
- Conclusión: existe un baseline remoto identificable y limpio para trabajo separado, sin necesidad de tocar el checkout Termux sucio ni reescribir PR #110. Cualquier implementación posterior debe hacerse en una rama hija independiente de `ncs-m0-active-closure-2026-11-28`; PR #110 y su head permanecen inmutables. No abrir ni actualizar un PR de implementación hasta revisión del diff y de las pruebas.

## 4. B2 / O4 — criterio de diseño obligatorio

**Propiedad objetivo:** release/cleanup solo puede afectar el objeto exacto atribuido a la operación admitida; un sustituto o centinela ajeno no puede ser eliminado ni desplazado.

La implementación candidata deberá demostrar, con el seam interno real exigido por V2.3:

- APP-OWNER liga objeto, operación admitida, rol y lifecycle; FS-OWNER se registra aparte.
- El seam se encuentra en el producto entre la última verificación relevante y la operación destructiva efectiva; no vale un hook externo decorativo.
- Se identifica el syscall/API destructivo real y el objeto realmente afectado; el nombre/path por sí solo no es atribución.
- El oráculo registra por separado fd retenido, R-OBJ, R-NAME, nombre protegido, namespace, nlink según rol y centinelas antes/después. Desplazamiento temporal o delta de nlink de inode protegido cuenta como afectación según C3/G2 ya resuelto.
- Se prueba control positivo del harness y del producto, y control negativo con sustituto/centinela. Los participantes cubiertos se evalúan por serialización/admisión; los RAW se caracterizan sin reclamar prevención.
- Si atribución o identidad del objeto afectado no se demuestra, no se ejecuta cleanup destructivo: se conserva residuo indefinidamente y permanece UNKNOWN/BLOCKED.

**No son prueba suficiente:** token/nombre/PID/edad/hash/UID aislados; stat/fstat seguido de unlink por path; fd retenido sin continuidad del nombre; dirfd por sí solo; comparación inode inmediatamente antes de unlink; inspección posterior; STOP o detección sin prevención/serialización aplicable.

## 5. B3 / O1-O2-O5-O6 — criterio de diseño obligatorio

**Propiedad objetivo:** BLOCKED debe sobrevivir a terminación del dueño y ser descubierto por una invocación independiente; pérdida, sustitución, ilegibilidad o desaparición del estado nunca concede readmisión automática.

La implementación candidata deberá demostrar:

- Estado de admisión persistente fuera de memoria/proceso del dueño.
- Crash real del proceso dueño después de registrar BLOCKED, terminación/reaping confirmados y lectura por un proceso independiente.
- Descubrimiento que dependa del estado persistido; no de PID, edad, TTL, lock ausente ni ENOENT.
- La desaparición, sustitución, corrupción o ilegibilidad del registro produce UNKNOWN/BLOCKED, nunca adquisición nueva.
- Release de negocio, resultado de release y autorización de readmisión son campos/decisiones separados (O9a–O9c).
- Salir de BLOCKED exige expediente por incidente y decisión manual expresa del propietario antes de cualquier cleanup/readmisión (O6/G5).
- Se distingue process-crash, restart, filesystem recovery, fsync(file), fsync(directory) y power-loss. SIGKILL no demuestra pérdida de energía; invocar fsync no demuestra durabilidad física universal.

No se selecciona aquí marker, tombstone, epoch, journal, daemon, SQLite, flock, fcntl/OFD, dirfd/openat2 ni otra primitiva. La ratificación de política no autoriza inferir una arquitectura.

## 6. Orden de trabajo y gates dependientes

1. Preparar diseño comparativo de mecanismos únicamente contra los criterios anteriores y la matriz Android/Termux ya existente; no repetir el barrido de código ni el fingerprint histórico.
2. Seleccionar mecanismo solo después de demostrar que satisface B2/B3 dentro del modelo de actores ratificado y sin contradicción con D1–D4.
3. Preparar cambio de código en rama hija separada; modificar tests solo con justificación por requisito, preservando intención, y obtener revisión independiente antes de aceptar su resultado.
4. Ejecutar pruebas locales/CI solo en la autorización M0 ratificada, sin Termux/POCO ni efectos protegidos. Vincular cada resultado al SHA exacto.
5. Resolver P09/O7 (cobertura de callers/writers), O8/E2-E3 (fingerprint R1), O9 y dependencias P05/P01/P02. Ningún resultado aislado cierra P07-C.

**Estados conservados:** P05 OPEN; P07 OPEN; P07-C UNKNOWN/BLOCKING; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETO.

## 7. No ejecución

Este paquete es documental. No modifica runtime, tests, workflows, PR #110/#111, Termux/POCO ni stores. No ejecuta tests, CI, syscalls, bootstrap, publicación, cleanup ni readmisión. No selecciona mecanismo ni cambia gates.

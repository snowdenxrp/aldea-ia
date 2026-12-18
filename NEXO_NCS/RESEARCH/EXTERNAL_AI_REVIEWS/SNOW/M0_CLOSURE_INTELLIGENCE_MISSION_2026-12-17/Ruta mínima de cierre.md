# 05 — Ruta mínima de cierre ordenada por prioridad

**Misión:** SNOW — NCS M0 Independent Closure Intelligence (Kevin, 2026-12-17 20:10 CST). **Método:** solo lectura sobre clon local `~/workspace/nexo-ncs/aldea-ia`, rama `ncs-m0-p01g-template-interpolation-fix-2026-12-05`, HEAD `14419197c3529cef744705eac3c3dc2615bb3578`; refs locales sin fetch; sin ejecutar código del repo ni `npm test`; sin R1/stores/main/PR#110. **Etiquetas:** EVIDENCIA (fuente primaria citada) / PROPUESTA / HIPÓTESIS / UNKNOWN. Ningún PASS/CLOSED/CI-VERIFIED nuevo se declara en esta misión; los PASS citados son registros documentales previos en su alcance y SHA exactos. `authorization: NOT_EVALUATED`; efectos protegidos STOP; UNKNOWN-STOP se conserva. **M0 sigue INCOMPLETE.**


Principio: primero eliminar incertidumbre documental/decisiones que bloquean diseño; en paralelo, validaciones ya implementadas; nunca implementar mecanismo antes de fijar claim y oráculo. Cada paso: criterio verificable y autorización. Nada aquí está autorizado por esta misión.

## Fase 0 — Decisiones sin código (desbloquean todo lo demás)
1. **U2 active-closure:** Kevin/NEXO declaran qué rama manda para B2/B3/O8/E2-E3 y si los 34 commits se reconcilian a la línea HEAD. Criterio: registro en STATUS/handoff con SHA de ambas ramas. Sin esto, UNKNOWN-STOP parcial.
2. **Alcance del claim B2/B3:** completo (oráculos + fingerprint R1) vs reducido cooperativo, con actores/adversario/power-loss explícitos. Criterio: texto ratificado; si reducido, qué gates quedan fuera declarados.
3. **Checklist único P05:** resolver capas E/O/B, inclusión B6/O7, «durable», actores, paridad stores. Criterio: lista única versionada.
4. **Paquete P08:** excepciones de «operación normal», condiciones finas 07-11, disyunción cierre con/sin path físico. Criterio: decisiones registradas, sin código.
5. **Adjudicar RAW-2(b)** y **alcance O7** (main/Actions) / **claim P09** externos. Criterio: contrato y alcance escritos.
6. **U1 PR#111 y L415 revisión suficiente:** integrar/rechazar y ChatGPT vs Claude. Criterio: decisión registrada.

## Fase 1 — Validaciones baratas ya preparadas (paralelo)
7. **RAW-2(a) dispatch** sobre HEAD con nota de equivalencia de blobs a 3475013e. Criterio: run SUCCESS + head_sha registrado. Cierra solo esa validación.
8. **P01-G:** recepción archive+manifiesto bfb08abd, verificación integridad (SHA-256/tree/blobs) y STOP ante discrepancia; siguiente paso solo con aprobación. Criterio: checklist de integridad firmado en registro.
9. **DISC-08A/B:** búsqueda acotada y registro. Criterio: fuente o UNKNOWN permanente.

## Fase 2 — Diseño demostrable B2/B3/P05 (documental, luego autorización)
10. **Oráculo B2/B3** según claim: sustitución en ventana, SIGKILL+reaping+descubrimiento independiente, anti-ENOENT/bootstrap, O6 enforcement, niveles durabilidad. Criterio: escenarios con centinelas R-OBJ/R-NAME revisables.
11. **Sonda target desechable** (solo con ventana R1 autorizada): seccomp openat2/Landlock, F2FS rename flags/O_TMPFILE, hardlinks SELinux, node:sqlite, Stats dev/ino. Criterio: resultados registrados por ventana; hijo desechable ante SIGSYS.
12. **Selección de mecanismo** con literatura 06: suelo portable (objetos inmutables por hash + SQLite WAL/journal + rename/fsync + O_EXCL/O_NOFOLLOW + verificación por fd) vs addon nativo (dirfd, RENAME_NOREPLACE, flock/OFD). Criterio: mecanismo ratificado con límites declarados; si adversario mismo-UID activo queda fuera, decirlo.

## Fase 3 — Implementación acotada autorizada (seams separados)
13. B2/B3 + O9b/c; 14. P05 enforcement; 15. P08 resolver + init Chronicle separado + tests reescritos; 16. P09 pre-read enforcement; 17. alias fixtures sandbox; 18. reconciliación main/Actions si en alcance. Cada seam: autorización expresa, revisión independiente de tests, CI exact-SHA, registro STATUS. Sin mezclar seams en un PR masivo.

## Fase 4 — Evidencia target y cierre
19. **Ventana R1 invocation-bound** E2/E3/O8 con protocolo STATUS L657–660. Criterio: actor/mecanismo no clasificado = UNKNOWN-STOP, sin repetir inventarios genéricos.
20. **Adjudicación gate por gate** contra 02 (condición exacta de cierre por fila), revisión independiente final, y solo entonces propuesta de cierre M0 a Kevin. `authorization`/efectos protegidos: decisión separada, no implicada por cierre técnico.

**Lo que NO hacer:** repetir auditorías con blobs idénticos, integrar ramas B2 como cierre, declarar PASS por CI ajeno, tocar stores reales/R1 sin ventana, implementar P07 V2.3 o mecanismo sin claim/oráculo, mergear main/PR#110/#111 sin decisión.

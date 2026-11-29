# NCS M0 — Confirmación de prioridad y alcance
Fecha: 2026-11-28

El usuario confirma que la prioridad exclusiva es continuar con el cierre de NCS M0. El trabajo de Lúmina/simulación queda fuera del alcance actual y no debe desviar la ejecución.

Esta decisión no autoriza alterar ni descartar los cambios locales preexistentes de simulación/Lúmina. Se mantienen preservados e intactos para evitar pérdida de trabajo, pero no se inspeccionarán más salvo que sea imprescindible para proteger el worktree.

La ejecución continúa dentro de la autorización ratificada para P01-G:
- rama aislada: `ncs-m0-p01g-no-bypass-implementation-2026-11-28`;
- no mezclar P07-C, P05 ni otros frentes;
- no declarar PASS sin ejecución verificable;
- no declarar CI-VERIFIED sin CI del SHA exacto;
- mantener UNKNOWN-STOP y protected effects STOP;
- registrar los avances y verificar los commits remotos.

Este registro expresa prioridad y límites. No acredita implementación, pruebas, CI ni cierre de M0.

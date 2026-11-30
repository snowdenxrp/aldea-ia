# NCS M0 — P05/O6: cruce de reclasificación BLOCKED y reserva de decisión del propietario

Fecha: 2026-11-30  
Rama: `ncs-m0-b2-chronicle-lock-release-race-2026-11-29`  
Base: `4fac36a0c777796a78dc9e9149a60583dece9104`  
Tipo: reconciliación documental delta-only; no define ni ejecuta recuperación.

## 1. Pregunta

Determinar si O6 (“el estado solo se reclasifica mediante procedimiento aprobado”) sigue esperando una decisión general del propietario, o si P05-C ya decidió la política de no recuperación automática y reservó cualquier desbloqueo futuro a una decisión/procedimiento posterior.

## 2. Decisión ya ratificada — no volver a pedirla

El propietario ratificó P05-C el 2026-11-07:

- La incertidumbre de release/cleanup permanece `UNKNOWN/BLOCKED`; no hay retry automático ni readmisión normal.
- Si no se demuestra enforcement durable/interproceso de BLOCKED, la instancia permanece operacionalmente bloqueada y M0 permanece STOP; no se improvisa workaround.
- Cualquier desbloqueo o recuperación futura queda reservado a una decisión expresa posterior del propietario y a evidencia de un procedimiento concreto aprobado.
- La ratificación no aprueba hoy ningún procedimiento de recuperación.
- Diagnóstico D2 solo observa evidencia externa/metadata; no abre stores canónicos, no modifica locks ni concede readmisión.

La decisión no está abierta en cuanto a si se permite recuperación automática: está prohibida. Lo que no existe es una autorización futura concreta para reclasificar una instancia específica.

## 3. Correspondencia exacta con O6

O6 exige que BLOCKED solo se reclasifique mediante procedimiento aprobado, con predicados explícitos, autoridad, evidencia y registro verificable. La política P05-C satisface el lado negativo: sin procedimiento aprobado no hay reclasificación/readmisión. No satisface el lado positivo de un procedimiento futuro porque ninguno ha sido seleccionado ni aprobado.

Por tanto:

- **No existe una decisión propietaria pendiente de “elegir ahora” un método de recovery.** La regla vigente es no recuperar automáticamente y mantener STOP.
- **O6 permanece GAP/BLOCKED** para cualquier transición futura desde BLOCKED: faltan procedimiento específico, predicados verificables, autoridad aplicable a la incidencia y registro de la reclasificación.
- No convertir el requisito O6 en una invitación a diseñar ahora una recuperación, ni tratar la decisión de diagnóstico como autorización.
- La ausencia de procedimiento no debe interpretarse como permiso para una intervención manual ad hoc.

## 4. Consecuencia para P05/B3 y dependencias

O6 no es el único bloqueo. P05/B3 sigue sin enforcement durable/interproceso demostrado (O1), sin descubrimiento fiable del estado previo tras crash (O2), sin identidad estable demostrada para el objeto de coordinación (O3), y sin cleanup/release replacement-safe demostrado (O4). O5 ya tiene un oráculo anti-reinitialization formalizado, pero no tiene fuente durable de continuidad/identidad ni enforcement de producto demostrado.

P07-C/B2 continúa UNKNOWN/BLOCKING; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL. La política de O6 no compensa estos gaps.

## 5. Invariante operativo

Hasta que exista una decisión futura específica y un procedimiento aprobado, cualquier estado BLOCKED/UNKNOWN permanece sin reclasificar. No se elimina, reemplaza, repara, reinicializa ni readmite por edad, PID, timeout, ausencia, corrupción, conveniencia o diagnóstico no concluyente. Cualquier acción futura requerirá su propia autorización y evidencia; este documento no la concede.

## 6. Fuentes exactas consultadas

- `NEXO_NCS/BUILD/NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md` — blob `97e24c03d2c63dbab025a8a9912d788a63d9c125`, incluye la ratificación P05-C del 2026-11-07.
- `NEXO_NCS/BUILD/NCS_M0_D2_P05_P07_CRASH_PERSISTENCE_AND_ADMISSION_PROOF_OBLIGATIONS_2026-11-07.md` — blob `7af04a84748bb1174ca5c361d8d0ed24b8d97a43`, define O6.
- `NEXO_NCS/BUILD/NCS_M0_D2_P05_P07_O1_O9_VERIFICATION_MATRIX_2026-11-25_RECONCILED_2026-11-26.md` — blob `44559bd80a6872cdc0a6a4621953de0d7facba6b`, O6 GAP y O1–O9.
- `NEXO_NCS/BUILD/NCS_M0_D2_READMISSION_AND_OWNER_DECISION_GATES_2026-10-24.md` — blob `10307ef246ba7ed5c8c0eba5def82b9b413856ef`.
- `NEXO_NCS/BUILD/NCS_M0_P05_B3_DURABILITY_SCOPE_PRECISION_2026-11-30.md` — blob `bd73f073e62f68b1d518f895c98241d8f8e99e50`.
- `NEXO_NCS/BUILD/NCS_M0_P05_B3_O5_ANTI_REINITIALIZATION_ORACLE_2026-11-30.md` — blob `cc293ecb828edc4aaea73bfe38449dc03ac5a119`.

## 7. Límites

Solo reconciliación documental. No se definió procedimiento de recovery, no se modificó runtime/tests/workflows/CI/configuración/dispositivo/stores/locks, no se ejecutó Termux/POCO, no se autorizó cleanup, bootstrap, readmission, commissioning ni efectos protegidos.

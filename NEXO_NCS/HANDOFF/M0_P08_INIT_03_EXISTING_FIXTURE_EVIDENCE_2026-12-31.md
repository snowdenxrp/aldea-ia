# P08-INIT-03 — aplicabilidad de preparación sintética existente
31-12-2026 · Base aed07612a92ac3e587905cd2291842f51fde7a5b · Revisión focal de evidencia existente autorizada. No se ejecutó Nexo ni se reprodujeron ensayos históricos.

## Resultado
La inicialización independiente de Chronicle a nivel de store en laboratorio **ya tiene evidencia funcional acotada**. No equivale a demostrar una ceremonia productiva ni a una regresión positiva de la aplicación integrada. El bloqueo integral P08 permanece UNKNOWN; INT-M0-01 STOP. Evitar volver a medir la preparación básica.

## Evidencia reutilizable
Fuentes leídas en la base:
- LAB/D14_A04_R1_PHYSICAL_2026-12-31/RC5_CHRONICLE_BASELINE.md, blob 7f489741a4f00969428b063b83cc8a8bf01df1b0: propietario reportó RC5 exacto, Android 17, Node 26.4.0, directorio temporal, inicialización separada y lectura posterior correcta, exit 0; 94 bytes lógicos tras inicializar. No manifiesto del instrumento ni observador independiente.
- LAB/D14_A04_R1_PHYSICAL_2026-12-31/RC5_JOINT_BASELINE.md, blob 02ac5655f0351a321dcd58ae0c1f33fa2ff53522: mismo RC5 y entorno reportado, preparación separada de dos stores de laboratorio, lectura final y exit 0. 94 y 283 bytes iniciales respectivamente. No runtime integrado; instrumento retirado posteriormente, SHA-256 reportado no cotejado contra bytes originales. No reconstruirlo.
- HANDOFF/M0_P08_SEM_RC5_REGRESSION_SCOPE_2026-12-30.md, blob 37e1b5273184f804bd6d7b7eef08297e846add28: distingue la preparación de fixtures de la autorización de alta operativa y conserva los oráculos de las regresiones.
- HANDOFF/M0_P08_O7_W4_CANDIDATE_ADJUDICATION_2026-12-30.md, blob 9a911ea9a168a67b93424a9d97a220626c689a9b: pruebas de diseño condicionadas, sin candidata integrada ni autorización operativa.

## Nuevo cotejo de identidad
Se consultó directamente la identidad Git del archivo src/nexo/core/chronicle-store.mjs en los cuatro commits. Resultado:
- 80534d5dfbfe862b78db4727c225aa7bc789365d: 38e08728d2ff8e14282b5d7f1c1d941281d5b883
- d0f6ef3ccd9bc41f2f4d706027812e5ca72010be: 38e08728d2ff8e14282b5d7f1c1d941281d5b883
- ddc55dfcb0159abf40bd3f9fc134b44d5c4bbf1d: 38e08728d2ff8e14282b5d7f1c1d941281d5b883
- fe515d7a4fddf26ed5465218a50c42958e81cab8: 38e08728d2ff8e14282b5d7f1c1d941281d5b883

El mismo blob aparece en las cuatro referencias. Esto establece igualdad de ese archivo, no de sus dependencias, configuración, entorno, ejecución o de la aplicación combinada. No transferir el PASS histórico a otro SHA. P08 d0f6ef3c sigue siendo un expediente con parche, no producto integrado.

## Disposición
- Preparación básica a nivel de componente: evidencia histórica favorable OWNER-REPORTED / alcance limitado a RC5.
- Identidad del archivo del store en las cuatro referencias: comprobada.
- Preparación positiva atribuible al candidato combinado, regresiones de la aplicación, compatibilidad P08/C13/D14 y alta productiva conforme a política: UNKNOWN. No convertir preparación de laboratorio en autorización ni cambiar oráculos.
- No repetir D14-03/05 ni el cotejo de cinco hashes de P08 ya realizado en INT-M0-01. Los originales de P08-REGRESSION-08 no fueron recuperados. No hay instrumentos experimentales nuevos, ni salida de ejecución que custodiar; se preservan las fuentes y sus identidades.
- No se creó candidata integral: la evidencia consultada no acredita su composición. No iniciar otra campaña idéntica sin un artefacto nuevo, ni utilizar este cotejo como sustituto de las pruebas aplicables al candidato exacto.

Sin Codex, gastos adicionales solicitados, cambios de producto, main, RC5, contratos, gates ni workflows. Publicación exclusivamente documental. M0 INCOMPLETE · P08 integrado UNKNOWN · INT-M0-01 STOP · Authorization NOT_EVALUATED · Protected effects STOP.

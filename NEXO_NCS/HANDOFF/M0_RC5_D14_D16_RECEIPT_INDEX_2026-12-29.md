# D14/D16 — índice de recibos RC5
Delta documental de Misión A. Candidato 80534d5dfbfe862b78db4727c225aa7bc789365d. Recibos recuperados del checkpoint 72833dadce8776ba00e4d98458a5c1168c26fc44, directorio NEXO_NCS/LAB/D14_SERIALIZATION_2026-12-28.
| Recibo | Blob |
|---|---|
| RC5_RECEIPT.json | 577a32017aed6a46bba5ec5bc936034879ad9265 |
| RC5_LOCAL.json | 7f3510e4ca3131d8a62e9e5b1c2000254421e95d |
| RC5_IO.json | 83eb9454cfc8d2a39ce0c11cd6aa17ad2ad266a3 |
## D14
RC5_LOCAL commands rc1-store-boundaries exit 0: 10 casos, log SHA256 9b4458a0672ff3e218cd14647959a3855e85d444c3d9b4389fa202094603ec9c. Cubre cinco colecciones Continuity, envoltura, cardinalidad y documento Chronicle, preservación de bytes. read-boundaries 6/6, serialization-boundaries 6/6. RC5_IO registra cuatro lecturas acotadas, dos casos de competencia por capacidad y rechazo de entrada sin llamadas FS observadas. stdin: RC5_VALIDATION remite a tests/nexo/chronicle-runtime.test.mjs. No se reclama cuota agregada ni cobertura Android integral.
## D16
RC5_RECEIPT ci registra 10 runs, 97 pasos, 91 comandos npm test, 42 archivos Nexo dentro de npm y 10 fuera, 52 distintos. RC5_LOCAL registra ejecución Linux de copia parcial de 248 fuentes, Node 24.24.0, sin dependencias externas. CI Node 22.24.0 según informe. No equiparar pruebas externas a CI. El workflow individual Chronicle no se ejecutó como tal; sus archivos sí se ejecutaron según informe. No se volvieron a consultar jobs individuales ni ejecutar pruebas en esta entrega.
## Continuidad
Evidencia favorable acotada a RC5, aceptación global pendiente. Mantener matriz anterior sin cambiar estados. Siguiente: identificar cobertura obligatoria pendiente y preparar integración documental sin merge. M0 INCOMPLETE / NOT_EVALUATED / STOP.

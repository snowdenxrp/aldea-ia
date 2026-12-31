# REP-B-01 — compatibilidad de consumidores (documental)

Base 07c437a59c832a5ea7a4ede374787ff2c09ccb14; RC5 80534d5dfbfe862b78db4727c225aa7bc789365d. Evaluación autorizada de B, no selección ni cambio contractual. Reutiliza AUTHORITY-01 RUTAS blob 90acb27ce1c6cf6e600bb125a4c91f21d7653b19 y P08/O7 README blob 3f2140db2d0a020e9810d676c2adae9f258f077e; no repite inventario.

Cotejo focal RC5: application/index.mjs fd2f219f5f3731cb0badfe0b4ab2f26afdea14c3; core/continuity-store.mjs 4a32531175ca42ea2bc34513d7be0fce640abd8c; core/continuity-service.mjs 8dbb81a21139bff03b8887ae9686d19b690deb04; adapters/chronicle-observation.mjs 82c7531fcb143f38a5f121ffcc5b5ab44a9d419f (primeras 100 líneas). No ejecución.

| Superficie | Dependencia | Disposición B |
|---|---|---|
| Consultas y planificación | Estado lógico C, API de aplicación | Adaptabilidad potencial, no equivalencia acreditada |
| Fachada y servicio C | Ruta física, loadCurrent/commitIfCurrent, identidad y resultado | Cambio de representación requiere conciliación; conservar semántica |
| Observación J | Lectura persistida, revisión, identidad y contenido | Adaptabilidad potencial; no sustituye atribución causal ni O0 |
| Alta C/J | Destino, autorización y separación de operaciones | Decisión expresa si cambia destino autoritativo; no alta implícita |
| Persistencia y recursos | Objetos canónicos, publicación y presupuesto | Cambio estructural; D14 físico UNKNOWN |
| Consumidores externos y versiones previas | Inventario incompleto | UNKNOWN; no presumir compatibilidad |
| Lúmina | Dominio separado | Separación obligatoria; persistencia deshabilitada |

Resultado: las interfaces lógicas permiten estudiar B sin asumir reescritura completa del Core, pero no demuestran sustitución transparente. Proyecciones JSON no son equivalentes por nombre a destinos canónicos. Deben conservarse identidad, semántica de alta, revisión, recibos, límites y separación; la autoridad efectiva, W4, B2/B3 y R3/O0 no se acreditan por el motor. No seleccionar tecnología ni modificar P08/O7. La alternativa A conserva precedencia; B sigue candidata de investigación. Siguiente decisión sólo tras identificar si se acepta evaluar un cambio explícito de representación autoritativa, sin inferir aprobación de migración. No repetir censo ni mediciones; no ejecutar pruebas, Codex, CI ni efectos; no modificar producto, contratos, STATUS o gates. Custodia documental, sin instrumentos experimentales nuevos.

M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP.

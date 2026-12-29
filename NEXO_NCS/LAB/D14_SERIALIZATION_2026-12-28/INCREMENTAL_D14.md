# D14 · Medición incremental y dictamen de preparación de RC2

28 de diciembre de 2026 · **RC2 pendiente**. El cambio D14 pasa los casos locales seleccionados. La suite general falló y existe una ejecución remota fallida. Se conserva M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.

## Identidad y alcance

- Base RC1 `593af0a3bd38be943107dd2886583520516dc110`. Laboratorio anterior `c3b894042a54128e4965210f3a4c34a9b6ae0510`.
- Rama experimental `ncs-m0-d14-incremental-size-2026-12-28`, [commit 6f6a1f6bc1a95895e8baf9b21377b9f0db0517e8](https://github.com/snowdenxrp/aldea-ia/commit/6f6a1f6bc1a95895e8baf9b21377b9f0db0517e8), árbol `ed7d28d8f14678dde5ec6c6ad20dc2c769d0b1a3`. Comparación de árboles recursivos y lectura de ambos archivos remotos contra el contenido local.
- Únicos cambios del producto experimental respecto de RC1
  - `src/nexo/core/resource-limits.mjs` · `e0aff457211a8e533f0ec102080d202b49c197a9`
  - `tests/nexo/incremental-json-size.test.mjs` · `17633eb3e01c928f48f48f14a3463a0c74432eb8`
- Se preservan los topes, los códigos de límite, el escritor y los controles. La prueba añadida se ejecuta directamente con `node --test tests/nexo/incremental-json-size.test.mjs`. No se cambió package.json y por ello npm test no incluye la prueba nueva.

La medición cuenta los delimitadores, las comas, los espacios, la sangría y el LF. Cada cadena se codifica en tramos de hasta 4096 unidades UTF-16 preservando pares sustitutos. Al exceder el presupuesto el comprobador interrumpe el recorrido. La función pública de conteo exacto conserva la firma y usa el mismo recorrido sin tope. La escritura de un candidato aceptado sigue generando el JSON completo.

La equivalencia se refiere a los datos JSON planos de los almacenes. Se rechazan objetos con prototipos personalizados o toJSON ejecutable en la medición de objetos ordinarios. No se presupone compatibilidad general con serializadores personalizados. Se mantienen las claves del objeto en curso y los marcos de los ancestros. El cambio no establece una cuota de memoria total ni impide que otra fase valide, copie o recorra un objeto antes de medirlo.

## Evidencia local

Linux x86_64, Node v24.24.0, npm 11.21.3. Copias parciales verificadas por blob, directorios temporales, HOME y TMPDIR separados del entorno habitual para la suite. Sin instalación de dependencias. Se contrastaron [247 archivos de RC1](INCREMENTAL_BASE.txt) y se verificó que sólo difieren las dos rutas indicadas en la copia experimental de 248 archivos. Los ensayos locales iniciales preceden a la creación del commit. Tras la lectura remota se volvió a comprobar la prueba nueva localmente sobre los mismos bytes.

| Comprobación | Resultado observado |
|---|---|
| Prueba nueva sobre RC1 | 3 fallos esperados y 2 éxitos. Se detectaron la codificación de un contenedor entero y la visita al registro posterior al exceso en cada almacén. |
| Prueba nueva sobre el cambio | 5/5. Incluye 2000 valores deterministas frente al resultado nativo, Unicode, escapes, formato y parada temprana. La repetición de verificación no se suma. |
| [Serialización](serialization-boundaries.test.mjs) | 6/6 a 16 y 32 MiB, límite exacto y ±1 byte. |
| [Almacenes](rc1-store-boundaries.test.mjs) | 10/10 con archivos sintéticos. Incluye máximos y exceso de cardinalidad y tamaño, recarga y comparación binaria. |
| npm test | exit 1 en P01-G, script 69 de 90, después de 68 comandos con éxito. |
| 21 comandos posteriores | Se ejecutaron por separado, 20 con éxito incluida limpieza temporal. Falló continuity-contract.test.mjs. |
| Controles sobre RC1 | Ambos fallos reproducidos en los scripts originales por separado sin el cambio D14 ni la prueba nueva. |

[Salidas y códigos](INCREMENTAL_RESULTS.txt). Los logs combinan stdout y stderr. Se normalizó la raíz local a [SCRATCH] y se registró SHA-256 de cada log original. El resumen status incluye repeticiones de diagnóstico. El registro de la serie posterior concatena salidas en orden y algunos scripts son silenciosos.

## Bloqueos de la candidata

1. `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs:747` señala `scripts/nexo-continuity-bootstrap.mjs` al esperar una lista vacía. Se reprodujo con el guard independiente en ambas copias. No se adjudica la causa por este resultado.
2. `tests/nexo/continuity-contract.test.mjs:1423` espera dos intentos de liberación y observa uno en ambas copias. Confirmado también en el job remoto 162286564195, Node v22.24.0. Antes de proponer un ajuste se debe conciliar la expectativa con el contrato de liberación vigente y la evidencia B2. No se cambió la prueba ni la operación de liberación.

La reproducción sobre RC1 demuestra que ambos síntomas ya se observan en la base local. No resuelve su causa ni acredita la ausencia de cualquier otra regresión.

## GitHub Actions en el SHA experimental

La publicación activó tres workflows existentes. [Recibos por job y paso](INCREMENTAL_ACTIONS.json).

| Workflow | Run | Resultado |
|---|---|---|
| Nexo — STEP 4 semantic validation | [52460070971](https://github.com/snowdenxrp/aldea-ia/actions/runs/52460070971) | success |
| Nexo — STEP 5 outcome classification | [52460070942](https://github.com/snowdenxrp/aldea-ia/actions/runs/52460070942) | success |
| Nexo — bounded mission admission and restart continuity | [52460070926](https://github.com/snowdenxrp/aldea-ia/actions/runs/52460070926) | failure |

En el flujo de admisión y continuidad se omitieron cuatro pruebas posteriores al fallo. Los éxitos locales de esas rutas conservan su propio alcance. D16 continúa pendiente. Ninguna de estas ejecuciones equivale al workflow completo de aceptación. Android/Termux R1 no se ejecutó.

## Continuidad

Conservar el cambio experimental y los recibos. No crear RC2 mientras los dos fallos sigan pendientes. El siguiente trabajo requiere adjudicar P01-G y la discrepancia del contrato de continuidad por separado sin relajar los controles. Después de cambios pertinentes comprobar la suite completa y la CI del SHA que corresponda. No repetir la recogida de evidencia histórica por defecto.

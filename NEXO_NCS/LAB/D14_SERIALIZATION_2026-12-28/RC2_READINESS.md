# RC2 · Resolución de los dos fallos de la suite local

**Candidata preparada.** Rama `ncs-m0-rc2-2026-12-28` verificada en [220fa237b189db7b82cfaefe1a5237621f6aabe7](https://github.com/snowdenxrp/aldea-ia/commit/220fa237b189db7b82cfaefe1a5237621f6aabe7), árbol `8c59fe72a75da53eac1a22d7c061d9e752149cd7`. Mismo SHA que la rama de preparación `ncs-m0-rc2-readiness-2026-12-28`. Padre `6f6a1f6bc1a95895e8baf9b21377b9f0db0517e8`, con la medición incremental de D14. RC1 se conserva en `593af0a3bd38be943107dd2886583520516dc110`.

## Cambios verificados

1. El lanzador privado de Continuity recibía el objeto process completo como valor predeterminado. Se limitó su entrada a stdin y stdout explícitos. Se conservaron los controles de terminal, aprobación, plazo y destino. El guard P01-G sigue en el blob `6a1db4bc4f37c14ffab68baa0ca0c8174f081e9c` sin cambios. El resultado se limita a la comprobación ejecutada.
2. El caso de publicación exclusiva esperaba dos intentos de eliminación. La implementación y la prueba de inicialización normal del antecedente B2 `aa7c81a1e660bcb773e7331a04f8f3a39e8d2ef4` ya establecían un único intento ante un resultado ambiguo. Los tres archivos de implementación y pruebas pertinentes en esa referencia coincidían por blob con el padre de RC2. Se corrigió la expectativa de la prueba exclusiva y se añadió verificación del error EACCES, revisión 0, contenido persistido, lock pendiente y posterior escritura impedida antes de comenzar en el mismo proceso, sin segundo intento ni cambio de bytes. No se modificó la liberación del almacén. El resultado no certifica recuperación entre procesos ni cierra B2/B3.

El cotejo de los árboles completos contra el padre encontró sólo estos cambios.

| Ruta | Blob RC2 |
|---|---|
| `scripts/nexo-continuity-bootstrap.mjs` | `984395b1916b39e171c58d020e7eac17433ebd52` |
| `tests/nexo/continuity-contract.test.mjs` | `a1daa08b53ca1f53f4e3e4882b94543954b05f06` |

## Pruebas locales

Linux x86_64, Node v24.24.0, npm 11.21.3, sin instalación adicional. Copia parcial de 248 archivos comprobados contra el padre antes de editar. [Manifiesto de RC1](INCREMENTAL_BASE.txt) más las dos diferencias consignadas en [D14 incremental](INCREMENTAL_D14.md) y las dos de esta tabla. Verificación posterior de los 248 archivos. HOME y TMPDIR aislados, datos de prueba. Los primeros ensayos locales precedieron a la publicación y se comprobó la identidad de los archivos publicados.

| Ensayo | Resultado |
|---|---|
| Reproducción en el padre | P01-G L747 y continuity-contract L1423 dieron exit 1 |
| Tras el cambio | Los dos anteriores y los dos scripts de bootstrap dieron exit 0 |
| npm test | exit 0 en la cadena completa de 90 comandos. Antes se detenía en el 69 |
| P01-G y limpieza temporal independientes | exit 0 en ambos |
| Prueba incremental independiente | 5/5, incluye 2000 comparaciones con la serialización nativa |
| [Prueba externa de almacenes](rc1-store-boundaries.test.mjs) | 10/10, blob `6f4184ba81b4a159d4c2905b795238bc43aded3d` |

[Salidas locales y códigos](RC2_RESULTS.txt). Se sustituyó el directorio raíz por [SCRATCH]. Los SHA-256 de los logs corresponden a las salidas originales. Los nombres before y after indican los ensayos dirigidos. Los comandos posteriores fueron `npm test`, `node tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`, `node tests/nexo/temporary-cleanup-bounds.test.mjs`, `node --test tests/nexo/incremental-json-size.test.mjs` y `node --test --test-concurrency=1 <ruta del ensayo externo>` desde la raíz de la copia. No sumar repeticiones como casos nuevos.

## GitHub Actions

La publicación en la rama de preparación activó los siguientes workflows del SHA de RC2, configurados para Node 22. Se verificaron SHA, job y pasos. [Recibos](RC2_ACTIONS.json).

| Workflow | Run | Job | Resultado |
|---|---|---|---|
| Nexo — bounded mission admission and restart continuity | [52460767086](https://github.com/snowdenxrp/aldea-ia/actions/runs/52460767086) | 162288863068 | success |
| Nexo — STEP 4 semantic validation | [52460767070](https://github.com/snowdenxrp/aldea-ia/actions/runs/52460767070) | 162288862581 | success |
| Nexo — STEP 5 outcome classification | [52460767182](https://github.com/snowdenxrp/aldea-ia/actions/runs/52460767182) | 162288863252 | success |

El job de admisión y continuidad superó continuity-contract y los cuatro ensayos omitidos en el run anterior 52460070926. Los recibos siguen vinculados al SHA y a la rama de preparación. No se inició manualmente ningún workflow. La suite local completa y estas tres verificaciones parciales no cubren la ejecución completa de nexo-deterministic-tests.yml en GitHub.

## Continuidad

D16 pendiente de la CI integral en el SHA aplicable y de la revisión de contratos obligatorios. D14 conserva la evidencia funcional y queda pendiente el alcance final, incluido Android/Termux R1. No hay dictamen sobre cuotas agregadas ni cambio de otros bloqueos. Conservar M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP. No repetir el diagnóstico de estos dos fallos sin un cambio o resultado nuevo.

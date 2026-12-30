# Procedencia y alcance

Consulta documental del 30 de diciembre de 2026. Las conclusiones sobre la geometría, los cortes y el coste auxiliar son deducciones de este expediente. No son mediciones ni ratificaciones.

## Precedencias conservadas

La base es [a477b618d115b32d3d18f91473121a79d30a4ab9](https://github.com/snowdenxrp/aldea-ia/commit/a477b618d115b32d3d18f91473121a79d30a4ab9). Los enlaces relativos se refieren a documentos presentes en su árbol.

| Fuente | Alcance utilizado |
|---|---|
| [P05-C L151–170](../../BUILD/NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md#L151-L170) y [O6 L29–54](../../DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md#L29-L54) | Ratificación de conservación del bloqueo, decisiones por incidente, separación de resultado y liberación, límites de diagnóstico y retención de residuos. |
| [Admisión compuesta L36–62](../../BUILD/NCS_M0_COMPOSED_ADMISSION_CRASH_CUT_ANALYSIS_2026-11-28.md#L36-L62) | Orden de exclusión, indisponibilidad, acceso, cierre y liberación. Análisis de cortes. |
| [AUTHORITY-01 L38–70](../AUTHORITY_01_2026-12-30/README.md#L38-L70) y [B2-MED L18–41](../B2_MED_2026-12-30/MODELO.md#L18-L41) | División G/X, autoridad propuesta y estados de trabajo ya emitido. El modelo MED comienza después de confirmar HOLD. |
| [H1](../D14_MED_H1_2026-12-30/CRITERIO.md) y [H2](../D14_MED_04_2026-12-30/H2.md) | Preasignación anterior a X y límites del perfil. No se hereda una cuota física. |

La [rama de diseño residual en fbd15cd3](https://github.com/snowdenxrp/aldea-ia/blob/fbd15cd38db1943f307de1d67df23030b29e1430/NEXO_NCS/LAB/B2_B3_ADMISSION_2026-12-29/D14_OP_2026-12-29/RESIDUAL_DESIGN.md#L17-L33) se consulta por su SHA independiente. Su propuesta no concede autoridad. Se reutilizan [publicación en el destino](https://github.com/snowdenxrp/aldea-ia/blob/fbd15cd38db1943f307de1d67df23030b29e1430/NEXO_NCS/LAB/B2_B3_ADMISSION_2026-12-29/PUBLICATION.md), [pérdida de respuesta](https://github.com/snowdenxrp/aldea-ia/blob/fbd15cd38db1943f307de1d67df23030b29e1430/NEXO_NCS/LAB/B2_B3_ADMISSION_2026-12-29/JOINT.md), [cierre normal L30–38](https://github.com/snowdenxrp/aldea-ia/blob/fbd15cd38db1943f307de1d67df23030b29e1430/NEXO_NCS/LAB/B2_B3_ADMISSION_2026-12-29/NORMAL.md#L30-L38) y [vigencia L49–54](https://github.com/snowdenxrp/aldea-ia/blob/fbd15cd38db1943f307de1d67df23030b29e1430/NEXO_NCS/LAB/B2_B3_ADMISSION_2026-12-29/FRESHNESS.md#L49-L54). La coincidencia con esos antecedentes no añade observaciones independientes.

## Documentación pública de plataforma

| Fuente primaria | Lectura acotada | Consecuencia para la propuesta |
|---|---|---|
| [Android Os](https://developer.android.com/reference/android/system/Os) y [posix_fallocate(3), DESCRIPTION](https://man7.org/linux/man-pages/man3/posix_fallocate.3.html) | Android expone la operación por descriptor. Tras éxito, el contrato descrito protege las escrituras en el intervalo frente a falta de espacio. | Candidata para el rango preexistente. No demuestra que se haya provisionado, que el objeto siga bajo custodia ni que todas las demás operaciones del cierre estén cubiertas. |
| [Android StorageManager, allocateBytes y getAllocatableBytes](https://developer.android.com/reference/android/os/storage/StorageManager) | La variante por volumen admite carreras. La variante por descriptor garantiza asignación al archivo si tiene éxito. La asignación puede provocar eliminación de cachés. | El espacio potencial y la preasignación a un objeto tienen alcances distintos. No se solicita recuperación de caché ni asignación en el dispositivo. |
| [Android AtomicFile](https://developer.android.com/reference/android/util/AtomicFile) | Escribe un archivo nuevo y lo renombra. La exclusión concurrente corresponde al llamador. | La asignación del archivo original no acredita espacio para el nuevo ni la continuidad de su identidad. Esta clase por sí sola no implementa el esquema de rango estable. |
| [pwrite(2), RETURN VALUE](https://man7.org/linux/man-pages/man2/pwrite.2.html), [write(2), NOTES](https://man7.org/linux/man-pages/man2/write.2.html) y [fsync(2), ERRORS](https://man7.org/linux/man-pages/man2/fsync.2.html) | Una transferencia puede ser parcial. Escritura completa y persistencia son hechos separados. La documentación general de sincronización contempla errores, incluido ENOSPC. | No se infiere que ese error ocurra sobre un rango preasignado en el equipo. Falta una garantía específica de toda la operación. |
| [Linux 6.6, F2FS, opciones de montaje](https://docs.kernel.org/6.6/filesystems/f2fs.html) | Se documentan políticas de asignación, modos de sincronización y reserva para usuario o grupo privilegiado. | La existencia de esas opciones no acredita su configuración, una asignación exclusiva para MED ni una garantía aplicable a HyperOS. Sin cambio de privilegios. |

Las páginas Android y man-pages son referencias vivas. La documentación del núcleo se fija en 6.6. Ninguna acredita el binario, la configuración, el montaje, la disponibilidad efectiva ni la conducta del POCO concreto. No se inspeccionó el equipo. No se seleccionó un sistema de archivos ni se propusieron cambios de permisos. La identidad de las fuentes externas consultadas no equivale a custodia de sus bytes.

El manifiesto local del expediente cubre los cuatro documentos Markdown en UTF-8. No incluye las páginas enlazadas ni se incluye a sí mismo.

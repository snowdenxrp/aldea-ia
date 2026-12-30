# Adjudicación documental de una fuente candidata

30 de diciembre de 2026 · AndroidX DataStore multiproceso como posible soporte de W · Sin ejecución

**Dictamen.** DataStore ofrece garantías útiles para una actualización condicional del propio estado de coordinación. Su documentación pública, por sí sola, no acredita una autoridad completa para B3. No se selecciona dependencia, versión, canal ni motor. No se ha constatado que el producto lo use.

## 1. Qué concede el contrato publicado

| Fuente primaria | Lectura | Aplicación limitada |
|---|---|---|
| [Guía Android, Use DataStore in multi-process code](https://developer.android.com/topic/libraries/architecture/datastore) | La guía describe lecturas de datos persistidos, coherencia tras escritura y escrituras serializadas. La función multiproceso se documenta desde 1.1.0. | Respalda estudiar el registro compartido. Falta fijar artefacto, backend y condiciones reales. |
| [DataStore, updateData y data](https://developer.android.com/reference/kotlin/androidx/datastore/core/DataStore) | Actualización transaccional mediante lectura, transformación y escritura atómicas. La finalización satisfactoria sigue a la persistencia durable. La transformación o escritura fallida aborta con excepción. Puede haber lecturas en caché. Los cambios serializan el objeto completo. | El cambio debe decidirse sobre el valor recibido dentro de la transformación. Una transformación ejecutada, una igualdad al leer después o el silencio de una llamada interrumpida no acreditan que este intento ganara. La persistencia de W no cubre G ni X. |
| [MultiProcessDataStoreFactory, create](https://developer.android.com/reference/kotlin/androidx/datastore/core/MultiProcessDataStoreFactory) | La referencia describe consistencia eventual entre procesos, una instancia por archivo en cada proceso y una ubicación estable. | No derivar una lectura linealizable para cualquier observador ni identidad estable por ruta. |
| [StorageConnection, readScope y writeScope](https://developer.android.com/reference/kotlin/androidx/datastore/core/StorageConnection) | El ámbito de escritura exige escritor único y lectura actual dentro de ese ámbito. El de lectura informa si obtuvo el bloqueo. | Hay respaldo documental para exigir actualidad dentro de la operación exclusiva. No se traslada automáticamente esa semántica a toda lectura externa ni se propone una segunda conexión paralela. |
| [InterProcessCoordinator, lock y tryLock](https://developer.android.com/reference/kotlin/androidx/datastore/core/InterProcessCoordinator) | Coordinación entre instancias participantes. La operación ordinaria puede esperar. El bloque de la variante de intento recibe el indicador de adquisición incluso si falla. | La serialización de la biblioteca no satisface por sí sola el rechazo sin cola de MED, el retiro de trabajo ni la cobertura de todos los escritores. |
| [Serializer, defaultValue](https://developer.android.com/reference/kotlin/androidx/datastore/core/Serializer) | Puede devolverse un valor predeterminado si falta el dato en disco. | Nunca permitir que un valor predeterminado cree un origen o AVAILABLE. Exigir denegación ante ausencia, corrupción y sustitución. Sin reparación automática ni migración implícita. |

Las fuentes son documentos vivos consultados en esta fecha. La guía y la referencia de la fábrica emplean formulaciones de consistencia distintas. No se infiere un defecto de implementación ni una contradicción formal entre operaciones diferentes. Para una adjudicación favorable se requiere precisar la garantía de la misma operación y versión sobre la misma configuración, incluidas interrupciones. Las páginas pertenecen al mismo linaje AndroidX. No son observaciones independientes en el dispositivo.

## 2. Discriminador para una implementación concreta

La prueba documental de W debe poder responder a tres preguntas sin consultar X.

1. **¿Quién ganó?** La decisión de toma compara el estado exacto, el cierre y la versión, y confirma una transición exclusiva atribuible al intento. Una operación que deja el estado intacto por discrepancia debe devolver rechazo inequívoco. Dos llamadas que observan el mismo titular final no obtienen permiso por coincidencia.
2. **¿Qué puede sobrevivir?** Para una llamada interrumpida antes de comunicar su resultado, especificar qué decisiones puede observar un proceso nuevo, desde cuándo son durables y cómo se rechaza una decisión anterior mientras una toma aún puede publicarse. La garantía del retorno exitoso no determina por sí sola el comportamiento de toda llamada que nunca retornó.
3. **¿Qué queda después del compromiso?** Identificar cuándo cesa la capacidad de la operación anterior de modificar W y si existe algún cierre o liberación relevante que pueda fallar después de hacer visible la decisión positiva. El estado terminal no puede adelantar ese fallo. Sin respuesta verificable, W3/W4 quedan UNKNOWN.

**Contraejemplo de alcance.** Incluso un registro con actualizaciones perfectamente atómicas y durables puede guardar AVAILABLE y, después, intentar soltar un recurso externo cuya liberación queda incierta. Se cumpliría la promesa local del registro mientras fallaría el relevo. De ahí el orden propuesto para G y la obligación de identificar el último recurso de W. El ejemplo no atribuye esa conducta a AndroidX.

## 3. Obligaciones y evidencia conservada

| Criterio | Aporte de esta revisión | Pendiente en la instancia real |
|---|---|---|
| O1, O2, O5 | OCUPADO precede todo intento sobre G. El permiso previo se consume y el nuevo se emite al final. | Prueba de bloqueo durable y lectura independiente tras caída, sin confundirla con reinicio del sistema o pérdida de energía. |
| O3, O4 | Identidad estable y liberación efectiva son condiciones expresas. | Identidad del objeto afectado, custodia y resultado de cada liberación. |
| O6 | Ninguna transición propuesta sale de un incidente. | Exclusivamente expediente y decisión expresa del propietario por incidente según política vigente. |
| O7, O8 | La decisión cubre sólo a participantes que respeten la autoridad común. | Cobertura real de rutas, independencia de Termux, evidencia O0 y garantía del entorno objetivo. |
| O9a–c | Se distinguen negocio, liberación, decisión de coordinación y respuesta del cliente. | Evidencia vinculada al mismo turno y acreditación de la confirmación final sin efectos posteriores pendientes. |
| H1, B2 | Se cargan las dos decisiones a control. El derecho de publicar negocio sigue consumiéndose en el destino de X. | Capacidad protegida para todos los pasos y aplicación efectiva de la titularidad vigente en el destino. |

## 4. Precedencias y continuidad

- [P05-C L151–170](../../BUILD/NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md#L151-L170) y [decisiones de raíz, O6 y residuos L18–54](../../DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md#L18-L54). La [ratificación de P07 V2.2 y V2.3](../../DECISIONS/NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md) no ratifica esta propuesta.
- [Matriz O1–O9 L21–41](../../BUILD/NCS_M0_D2_P05_P07_O1_O9_VERIFICATION_MATRIX_2026-11-25_RECONCILED_2026-11-26.md#L21-L41) y [obligaciones de persistencia L41–66](../../BUILD/NCS_M0_D2_P05_P07_CRASH_PERSISTENCE_AND_ADMISSION_PROOF_OBLIGATIONS_2026-11-07.md#L41-L66). Las decisiones posteriores de O6 tienen precedencia sobre las menciones históricas pendientes.
- [Admisión compuesta L26–62](../../BUILD/NCS_M0_COMPOSED_ADMISSION_CRASH_CUT_ANALYSIS_2026-11-28.md#L26-L62), [autoridad G/X L38–72](../AUTHORITY_01_2026-12-30/README.md#L38-L72) y [relevo MED L17–41](../B2_MED_2026-12-30/MODELO.md#L17-L41). W conserva la exclusión exterior durante la liberación de G. Esto refina el diseño anterior y exige revisión propia.
- [Antecedente inmediato](../B2_B3_G_2026-12-30/README.md) y [capacidad anterior a HOLD](../D14_MED_H1_2026-12-30/CRITERIO.md). No se repitieron los ensayos previos ni se dimensionó de nuevo el producto.

**Contraste con fuente.** El [cotejo de una revisión concreta](FUENTE_ANDROIDX.md) identifica la liberación interna posterior al cambio de archivo. Para completar W3 hace falta un expediente que identifique el punto de decisión durable, la decisión observable tras interrupción y el fin de las obligaciones internas de liberación. Si sólo documenta retorno exitoso y lecturas ordinarias, conservar UNKNOWN. No iniciar build ni ensayo en el equipo a partir de este documento.

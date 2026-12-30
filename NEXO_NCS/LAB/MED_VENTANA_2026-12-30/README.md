# MED · Un único titular por ventana y ninguna herencia al reiniciar

Nexo NCS M0 · 30 de diciembre de 2026 · [Base 90e8458a](https://github.com/snowdenxrp/aldea-ia/commit/90e8458a32b4e80f4adcfbe71b69fa2926791ba5) · Propuesta documental

**Resultado condicional.** Una ventana previamente autorizada puede producir a lo sumo un MED habilitado. La reserva de ventana se consume una vez y permanece gastada incluso al terminar limpiamente. Sólo la continuación que recibió el éxito de su propia toma y terminó todas las liberaciones puede activar el control vivo de [W3](../B3_W3_2026-12-30/PROTOCOLO.md). La lectura posterior del registro sólo sirve para denegar. La viabilidad integrada sigue UNKNOWN.

[Contraste con Android 16 y SQLite](ANDROID.md) · [Integridad](SHA256SUMS)

## Punto de partida y frontera

Se presupone una instancia provisionada con una única decisión positiva de apertura pendiente para la ventana e. Esta decisión está ligada a la raíz, instancia, versión de reglas, artefacto, operación y ventana exactos. Es metadata de control, sin credencial recuperable. El solicitante necesita además la autorización vigente de apertura por un canal de propietario independiente de Termux, limitada a un intento y sin repetición tras duda. No se ha demostrado ese canal. No se genera autorización por inicio de proceso, nombre de archivo, PID, antigüedad o ausencia de datos.

La [regla P01-G](../../BUILD/NCS_M0_P01_G_AUTHORIZATION_BOUNDARY_REVIEW_2026-11-28.md#L8-L18) trata de la primera creación de Continuity. No se reutiliza para habilitar MED. El [antecedente R2](../../RESEARCH/EXTERNAL_AI_REVIEWS/TH01B_P0_CLAUDE_2026-12-30/ADJUDICATION.md#L19-L28) respalda sólo la revisión estática de una capacidad efímera de un intento. No acredita este protocolo ni un STOP durable.

## Una sola transición persistente

1. Todo proceso nace con su control vivo cerrado. Sin autorización original, identidad y capacidad previa suficientes, no solicita la toma. La instancia de control se separa de X, G, W y sus diarios. No se abre negocio para determinar quién ganó.
2. La autoridad consume el intento de apertura antes de emitir el trabajo. Sobre un único registro y en la misma transacción se verifica la decisión pendiente exacta y se cambia irrevocablemente a GASTADA(e, intento). Sin alta implícita, sustitución, reasignación, reinicio de contador ni segunda tentativa. El registro gastado excluye a cualquier otro MED durante todos los turnos y después de la ventana.
3. Sólo considerar el éxito si la operación propia cambió exactamente una decisión válida, se confirmó durablemente la transacción exterior y concluyeron los cierres y retiros relevantes. Resolver primero cualquier tarea auxiliar obligatoria. Ante fallo o acuse perdido no se reconstruye éxito releyendo GASTADA.
4. La misma continuación local, todavía vigente y sin incidente, puede entregar una sola vez la habilitación al control vivo privado de W3. No se serializa, duplica, exporta ni restaura. Una respuesta del cliente jamás sustituye el acuse. Cada turno conserva los requisitos de W, G, B2 y autorización. La habilitación de ventana no concede un efecto.
5. Al perder el mediador o acabar la ventana desaparece la habilitación viva. El registro queda gastado. No hay transición ordinaria inversa, ni escritura de desbloqueo al salir. Un incidente conserva el régimen [P05-C](../../BUILD/NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md#L151-L170) y [O6](../../DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md#L29-L54).

## Demostración y cortes

Para una misma decisión, el orden serial de las modificaciones confirmadas sólo admite una primera transición desde pendiente. Después de ella, la condición es falsa permanentemente. Dos MED habilitados requerirían dos consumos confirmados o dos entregas de una misma continuación. La irreversibilidad y la entrega local única excluyen ambos casos bajo las premisas. Si el proceso acaba, el nuevo carece de continuación y no puede consumir de nuevo. Si la toma no se confirmó, el solicitante tampoco pudo actuar válidamente.

| Corte | Consecuencia |
|---|---|
| Dos candidatos concurrentes para e | A lo sumo uno cambia la decisión. El otro se detiene, sin espera para otro turno. |
| Interrupción antes de confirmar el consumo | Nadie se habilita por ese intento. Si el registro aún aparece pendiente, exigir evidencia independiente de que no hay incidente. |
| Una fila modificada o callback de commit, sin retorno exterior | Ninguna habilitación. El acto todavía puede no haber terminado. |
| Commit efectivo seguido de error de liberación o pérdida del acuse | Cero titulares admitidos. Se sacrifica la ventana y se conserva el bloqueo. |
| Muerte tras confirmar y antes de activar el control vivo | La decisión ya está gastada. Cero titulares. |
| Activación normal | El mismo MED puede atender solicitudes distintas mediante W3. No se consume otra ventana por turno. |
| Caída tras activación o salida normal | El siguiente MED nace cerrado. No se transfiere el estado Listo. |
| Sustitución, restauración sospechada, falta de registro o corrupción | STOP. Sin reconstrucción desde otro archivo, sin limpieza automática. |

**Límite crítico.** Si un intento ambiguo deja la misma imagen pendiente que una ventana aún no intentada, el disco por sí solo no permite distinguir ambas historias. Para denegar en la primera se necesita que la autorización de un intento no se reemita tras el corte. Sin prueba de ese origen y de la custodia entre procesos, no hay apertura admisible. La seguridad de un titular como máximo no garantiza que alguno llegue a activarse.

El argumento presupone una sola raíz auténtica, ausencia de retroceso dentro del alcance declarado, exclusión de escritores no mediados y actuación de toda versión por la misma frontera. [TH-01 B](../../BUILD/NCS_M0_CLAUDE_ADVERSARIAL_CLOSURE_AUDIT_2026-12-28.md#L838-L846) sigue exigiendo independencia efectiva. La extensión a otra ventana, el alta inicial, la recuperación y las pruebas de dispositivo quedan fuera. No se selecciona tecnología.

**Próximo discriminador.** Identificar qué fuente independiente del cliente distingue una autorización original aún utilizable de su copia después de una apertura incierta, sin abrir X ni regenerar el permiso. Si sólo ofrece el registro pendiente, conservar STOP.

M0 INCOMPLETE · B2/B3 abiertos · MED y D14-OP UNKNOWN · R3/O0 BLOCKING/UNKNOWN · authorization NOT_EVALUATED · protected effects STOP.

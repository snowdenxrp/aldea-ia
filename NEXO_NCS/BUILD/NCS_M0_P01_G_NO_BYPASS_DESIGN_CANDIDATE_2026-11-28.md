# NCS M0 — candidato de diseño no-bypass para P01-G

**Fecha:** 2026-11-28  
**Tipo:** propuesta técnica de cierre; no es decisión propietaria ni implementación.  
**Precedencia:** P01-G ratificado; R1 aceptado; D0-C4 excluye migración automática del alcance M0; P09 sigue OPEN/UNKNOWN.  
**Restricción:** PR #110/#111, Termux/POCO, objeto real, Lúmina y STEP 7 permanecen intactos.

## 1. Objetivo

Conservar la ceremonia humana que ya se ejercitó en el launcher, pero impedir que una ruta alternativa de API pueda realizar primera creación sin atravesar esa frontera. La autorización humana debe seguir siendo externa, explícita, única y ligada a la operación exacta. No se introduce autoridad constitucional, credential persistente ni autoridad paralela.

## 2. Candidato recomendado para avanzar — encapsulación + frontera de launcher

La opción más coherente con R1 y P01-G es **una sola interfaz de producción para primera creación**, con implementación interna no publicada como API general, y un guard arquitectónico sobre el universo de callers declarado.

### 2.1 Frontera de producción

- El único entrypoint de producción para primera creación es el launcher manual/foreground/TTY ya existente.
- El launcher calcula y presenta root canónica, ruta relativa, destino efectivo, snapshot inicial, SHA/contrato y ventana; exige la confirmación humana literal asociada a esa operación; ante cambio, expiración, error o discrepancia => STOP.
- La confirmación humana permanece fuera del archivo que se crea y no se representa como un boolean/token que el caller pueda autocertificar.
- La identidad del operador no se declara criptográficamente verificada; se apoya en la garantía operacional R1 aceptada. No extrapolar a actores excluidos por R1.

### 2.2 Superficie interna de escritura

Separar la implementación interna de primera creación de la API general de store:
- La fábrica pública del store no debe devolver métodos de inicialización capaces de crear un archivo nuevo.
- La inicialización exclusiva y cualquier inicialización normal quedan en una superficie interna que solo puede alcanzar el launcher de producción dentro del grafo declarado.
- La API general de apertura no puede crear automáticamente un snapshot vacío al observar ENOENT.
- La ruta legacyMemory no se utiliza para bootstrap/migración M0; D0-C4 excluye migración automática/dual-write/merge heurístico. Si falta Continuity y el caller intenta abrir/migrar, STOP/UNKNOWN según el contrato.
- El wrapper de compatibilidad no reexporta bootstrap ni primitivas de inicialización.

**Límite técnico:** ESM no convierte un módulo “internal” en una barrera de seguridad contra cualquier import por ruta relativa. La garantía se limita al universo R1/P09 declarado, con guard arquitectónico y control de actores; no se afirma aislamiento contra un proceso hostil con el mismo UID, expresamente excluido por R1.

### 2.3 Test support sin debilitar la intención

- Mantener pruebas de store que ejercitan escritura/cleanup en fixtures temporales; no eliminarlas ni convertirlas en mocks que omitan el comportamiento real.
- Mover el acceso de test a la superficie interna a un helper ubicado bajo tests/support, no reexportado por la interfaz de producción.
- Mantener separadas: (a) pruebas de lógica del store, (b) prueba del launcher interactivo, (c) prueba arquitectónica de no-bypass de producción.
- Añadir guard de import graph que permita el módulo interno solo desde el launcher/servicio interno autorizado y los helpers de test; todo caller productivo adicional exige clasificación.
- La prueba de no-bypass debe fallar si package scripts, wrappers o módulos productivos vuelven a exponer initialize, initializeExclusive, bootstrap directo, allowEmptyInitialization o legacyMemory como ruta de primera creación.
- Cualquier modificación de tests necesita justificación por requisito, preservar intención y revisión independiente.

## 3. Alternativas no recomendadas

| Alternativa | Motivo |
|---|---|
| Añadir authorized=true, ownerToken, digest o capability como argumento | Caller self-assertion/replay; no prueba quién aprobó |
| Confiar solo en que el operador recuerde usar el CLI | No cierra APIs alternativas ya exportadas |
| Poner prompt en cada módulo de store de forma dispersa | Duplica ceremonia y puede dejar métodos sin cubrir; acopla capas |
| Declarar privados los archivos por nombre o carpeta | Convención ESM, no control de imports; requiere guard del grafo |
| Tratar initializeExclusive como autorización | Exclusividad de publicación no es autoridad humana |

## 4. Matriz de superficies que el diseño debe cerrar

| Superficie actual | Tratamiento requerido |
|---|---|
| bootstrapNexoContinuityStore(options) | No disponible como API no interactiva; solo flujo detrás de frontera de launcher |
| createNexoContinuityStore().initializeExclusive() | No expuesto por la fábrica general |
| createNexoContinuityStore().initialize() | No expuesto como ruta general de primera creación |
| openNexoContinuityOwner({allowEmptyInitialization:true}) | Rechazado/eliminado en M0; no auto-init por ENOENT |
| openNexoContinuityOwner({legacyMemory}) | No usar como migración/bootstrap M0; D0-C4 conserva migración fuera del alcance |
| scripts/nexo-continuity.mjs reexports | No exponer funciones de bootstrap/init |
| scripts/nexo-continuity-bootstrap.mjs | Único entrypoint de producción para primera creación |
| tests de store | Conservar fixtures reales mediante soporte interno de test, fuera del grafo productivo |

## 5. Dependencias y condiciones de aceptación

Antes de implementar:
1. Reconciliar callers reales de todas las superficies anteriores con el universo P09 ratificado; no asumir que los imports externos no existen.
2. Determinar si la propuesta afecta código dentro de PR #110. Cualquier cambio se haría solo en una rama hija independiente; el branch/head/PR #110 no se modifica.
3. Confirmar que la operación sigue terminal y no crea owner, abre Chronicle, despacha misión ni habilita efectos.
4. Definir el contrato exacto del helper interno y su alcance de test; no aceptar test-only export que reaparezca en producción.
5. Asegurar que ausencia, corrupción, permisos, path/namespace ambiguo, lock/temporal residual o resultado incierto => STOP/UNKNOWN; no reintentar ni inicializar automáticamente.
6. Añadir pruebas específicas de no-bypass y mantener intactos los oráculos del store; revisión independiente de tests.
7. Asociar resultados a SHA exacto. Ningún PASS aislado cierra P01-G/P09/E2/E3 ni gates P05/P07.

## 6. Riesgos abiertos que este diseño no resuelve

- No cierra P09 para loaders dinámicos ni consumidores externos no identificados.
- No cierra E2/E3 de control sostenido de actores/relanzadores en una ventana R1 concreta.
- No cierra B1/O8 target fingerprint, B2/O4 replacement-safe ni B3/O1/O2/O5 BLOCKED durable.
- No demuestra fsync ni power-loss durability.
- No cambia authorization: NOT_EVALUATED, ROOT_READY, commissioning ni protected effects STOP.

## 7. Recomendación

Avanzar con el candidato de encapsulación + launcher único + guard de import graph como **diseño preferido**, sujeto a reconciliación P09. No seleccionar una credencial ni añadir un parámetro de autorización caller-supplied. No implementar hasta cerrar el alcance de callers y confirmar que el diff puede quedar en una rama independiente sin modificar PR #110/#111.

**Estado:** propuesta documental; no ratificada como mecanismo de implementación, no implementada, no probada.

# NEXO — Registro de tecnologías candidatas
**Fecha:** 2026-12-15  
**Clasificación:** investigación preliminar / NO ADMITIDO EN ARQUITECTURA  
**Rama de registro:** `research/nexo-technology-candidates-2026-12-15`  
**Base documental de trabajo:** `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`

## Propósito y límites

Conservar tecnologías que podrían aportar capacidades a Nexo sin convertir una mención, repositorio popular, benchmark o prueba aislada en una decisión arquitectónica.

Este registro es una lista de evaluación, no una aprobación de dependencias ni una autorización de implementación. No modifica NCS M0, su código, tests, workflows, stores, dispositivo, autoridad, ni gates. M0 conserva prioridad exclusiva.

Criterios de admisión futura:
1. necesidad concreta y trazable en una tarea autorizada;
2. compatibilidad con MASTER, CORE y decisiones ratificadas;
3. funcionamiento local/offline cuando sea requisito;
4. licencia, procedencia, mantenimiento y superficie de ataque revisados;
5. dependencias y datos enviados fuera del dispositivo identificados;
6. pruebas reproducibles y límites explícitos;
7. incorporación reversible, sustituible y sin convertir el componente en identidad o autoridad de Nexo.

## Candidatos y referencias

### T-001 — llama.cpp
- **Categoría:** motor de inferencia local.
- **Repositorio:** https://github.com/ggml-org/llama.cpp
- **Documentación Android:** https://github.com/ggml-org/llama.cpp/blob/master/docs/android.md
- **Estado:** CANDIDATO PARA LABORATORIO; NO SELECCIONADO.
- **Aporte posible:** ejecutar modelos GGUF localmente, incluyendo en Android arm64 por CPU; puede servir para experimentar con razonamiento local sin API.
- **Compatibilidad conocida:** la documentación oficial describe compilación/ejecución Android arm64 y Termux. La aceleración Android publicada incluye rutas específicas para Snapdragon/Adreno; no hay evidencia aquí de aceleración GPU compatible con la Mali del POCO X7 Pro. CPU es la ruta conservadora para una futura prueba.
- **Límites:** tamaño del archivo no equivale a RAM total; contexto, KV cache, runtime y Android consumen memoria adicional. El motor no proporciona por sí mismo identidad, memoria persistente, autoridad, seguridad de Core ni autonomía operacional.
- **No repetir:** ya existe `NCS/STEP_7_LOCAL_ONLY_INFERENCE_REPOSITORY_FEASIBILITY_CHECK_2026-10-08.md`, que documentó que la rama inspeccionada no contenía un cliente/runtime local de Nexo y no seleccionó proveedor ni plataforma. Este registro añade un candidato externo concreto, no invalida aquella conclusión histórica.
- **Siguiente evaluación admisible:** solo en un laboratorio separado y autorizado; verificar versión/commit, licencia, modelo compatible, RAM real, latencia, temperatura, consumo y comportamiento offline. No instalar ni probar como parte de M0.

### T-002 — The Update Framework (TUF)
- **Categoría:** seguridad de actualizaciones y cadena de confianza.
- **Repositorio:** https://github.com/theupdateframework
- **Especificación:** https://theupdateframework.github.io/specification/latest/
- **Estado:** REFERENCIA YA INVESTIGADA; NO REABRIR INVESTIGACIÓN GENÉRICA.
- **Aporte posible:** modelo de roles de confianza, umbrales de firmas, delegación/revocación, snapshots coherentes y defensas contra rollback/freeze para una futura distribución segura de actualizaciones.
- **Evidencia previa en este repositorio:** `docs/nexo/NEXO_AB104_199_TRUST_ANCHOR_CONTINUITY_ROOT_ROTATION_ATTACK_V1_2026-09-25.md`; `docs/nexo/NEXO_GLOBAL_AUDIT-062_CROSS_DOMAIN_TRUST_ROOT_ROTATION_2026-09-28.md`; otras auditorías AB104 ya citan TUF.
- **Límites:** TUF no resuelve por sí solo la identidad constitucional de Nexo, la autorización de efectos ni la seguridad de un runtime. No integrar ni copiar arquitectura sin una necesidad de actualización verificable.
- **Reapertura:** únicamente ante un contrato concreto de actualización/rotación de componentes y una brecha no cubierta por la evidencia existente.

### T-003 — Sigstore / Cosign
- **Categoría:** firma y verificación de artefactos de software.
- **Repositorio:** https://github.com/sigstore/cosign
- **Documentación:** https://docs.sigstore.dev/quickstart/quickstart-cosign/ y https://docs.sigstore.dev/cosign/verifying/verify/
- **Estado:** CANDIDATO NUEVO PARA EVALUACIÓN DE CADENA DE SUMINISTRO; NO SELECCIONADO.
- **Aporte posible:** verificar firmas, identidad del firmante y claims del artefacto; podría ayudar a revisar binarios, paquetes, modelos o entregables antes de admitirlos.
- **Condición offline:** la documentación describe verificación con bundles locales y material de confianza local. La operación keyless de firma obtiene certificados mediante Fulcio/OIDC y registra transparencia en Rekor; por tanto, no debe confundirse la verificación offline de evidencia previamente descargada con una ceremonia de firma/actualización totalmente autónoma.
- **Riesgos/pendientes:** fijar raíces de confianza, identidad esperada, issuer, política de rotación y actualización de trust roots; evaluar formato de bundle, dependencia de transparencia y modo de verificación sin red. No aceptar “firma válida” como prueba de que el contenido es seguro o está autorizado por Nexo.
- **Siguiente evaluación admisible:** análisis de amenaza y prueba offline aislada con un artefacto de prueba; no integrar en Core ni cambiar CI de M0.

### T-004 — SQLite
- **Categoría:** almacenamiento transaccional embebido.
- **Repositorio:** https://github.com/sqlite/sqlite
- **Documentación:** https://www.sqlite.org/atomiccommit.html y https://www.sqlite.org/wal.html
- **Estado:** REFERENCIA YA INVESTIGADA; NO SELECCIONADA.
- **Aporte posible:** modelo de transacciones locales, recuperación, journal/WAL y pruebas de crash.
- **Evidencia previa:** múltiples expedientes del repositorio ya estudian SQLite como referencia de atomicidad/durabilidad, entre ellos `docs/nexo/NEXO_ADMISSION_ATTEMPT_RACE_ATTACK_V1_2026-09-25.md`, `docs/nexo/NEXO_LUMINA_CRASH_CUT_RECOVERY_EVIDENCE_V1_2026-09-25.md` y `docs/nexo/NEXO_AB104_201_DURABLE_FRESHNESS_ANCHOR_ATTACK_V1_2026-09-25.md`.
- **Límite crítico:** SQLite no demuestra por sí mismo autoridad Nexo, fencing de escritores externos, identidad de objeto filesystem, ausencia de TOCTOU ni efectos externos exactly-once. El handoff M0 vigente prohíbe seleccionar SQLite por inferencia para B2/B3.
- **No repetir:** no rehacer la comparación genérica SQLite/journal/WAL. Reabrir solo si un contrato concreto requiere comparar una propiedad no cubierta y la evidencia existente es insuficiente.

### T-005 — OpenCode
- **Categoría:** herramienta auxiliar de desarrollo.
- **Sitio/documentación:** https://opencode.ai/
- **Estado:** UTILIDAD EXTERNA OPCIONAL; NO ES COMPONENTE DE NEXO.
- **Aporte posible:** asistencia para navegación, edición y pruebas de código durante el desarrollo.
- **Límite de independencia:** al usar un proveedor/modelo remoto, depende de Internet, proveedor, disponibilidad, políticas de retención y condiciones de acceso. Los modelos gratuitos publicados se describen como temporales; no basar continuidad de trabajo ni arquitectura en su permanencia.
- **Regla de uso:** solo como herramienta auxiliar, con revisión humana, mínimo acceso necesario y sin enviar datos sensibles o secretos. No otorgar autoridad para cambios protegidos ni usar sus resultados como evidencia de PASS.

## Elementos en observación — no admitidos todavía

- **Modelos GGUF destilados (incluidas variantes Qwen/DeepSeek):** tratar cada modelo como artefacto distinto. Verificar repositorio de origen, commit/hash, licencia aplicable, dataset/procedencia, tokenizer, plantilla de chat, cuantización, compatibilidad del runtime y memoria real. La etiqueta “uncensored”, el nombre del modelo o el tamaño del GGUF no acreditan calidad, seguridad ni independencia. Ningún modelo está seleccionado.
- **Interfaces móviles de inferencia (PocketPal, Layla, ChatterUI u otras):** son posibles frontends de laboratorio, no arquitectura de Nexo. Verificar código, licencias, telemetría, rutas de red, motor subyacente y soporte real para el chipset antes de usarlas. No se declara compatibilidad con POCO X7 Pro.

## Regla de separación

Nexo debe conservar identidad, continuidad, memoria, autoridad y seguridad aunque un motor de inferencia, frontend, proveedor, repositorio o dispositivo desaparezca. Los motores son capacidades sustituibles; no son Nexo ni pueden convertirse en autoridad del Core.

## Relación con M0

Este inventario no abre M1, STEP 7, implementación de inferencia, actualización automática, firma de artefactos, instalación en POCO/Termux, cambios de stores ni nuevas pruebas M0. No cambia `authorization: NOT_EVALUATED`, UNKNOWN-STOP, ni ningún gate.

La investigación externa solo se convierte en trabajo de construcción cuando:
- existe una dependencia concreta demostrada en el BUILD activo;
- se recupera y aplica el protocolo de no repetición;
- el análisis MASTER + AB + P converge sin contradicción;
- existe decisión/autorización específica para el alcance propuesto.

## Historial de revisión

- 2026-12-15: registro inicial. llama.cpp y Cosign se anotan como candidatos por evaluar; TUF y SQLite quedan marcados como referencias ya estudiadas; OpenCode queda limitado a herramienta auxiliar externa. Ninguna tecnología fue admitida en arquitectura ni incorporada al runtime.

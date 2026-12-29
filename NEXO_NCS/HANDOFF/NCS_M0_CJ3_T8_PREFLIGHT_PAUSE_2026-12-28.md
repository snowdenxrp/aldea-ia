# NCS M0 — CJ3-T8: preflight y pausa solicitada
Fecha local 2026-12-28. Documento de continuidad, sin cambios operativos.

## Estado y motivo
Kevin autorizó avanzar con CJ3-T8 tras la recepción de Claude, luego indicó «Solo guarda todo nuestros avance en github porfavor». Queda PAUSED por petición del propietario. No ejecutar ahora. El alcance autorizado previamente era prueba de consistencia/concurrencia en fixtures sintéticos, rama aislada, sin tocar código productivo, datos reales, workflows, gates/main. No interpretar como permiso nuevo de cambios de Core, integración, despliegue, pruebas en Android ni CI. Reanudar sólo al pedirlo el propietario.

## Base GitHub comprobada
- Repo `snowdenxrp/aldea-ia`, rama documental `ncs-m0-claude-adversarial-audit-2026-12-28`.
- Base exacta `8e8fa27cadff6b4700fc8a4ee5a73a38039964c3`, árbol `d68b4081fafc2f9a8b2182cf61953e8afecf49e9` no truncado. Contiene original exacto de Claude CJ3 y adjudicación (leer `NEXO_NCS/BUILD/NCS_M0_CLAUDE_EFFECTJOURNAL_CJ3_ADJUDICATION_2026-12-28.md`).
- No confundir CJ3-T8 con B2/O4 histórico ni con LAB-TH-P0 R1/R2 Java; este último sigue en su rama independiente.
- Preflight local: Node v24.24.0, Git 2.56.1, copia desechable de fuentes. No se instalaron dependencias ni se ejecutó suite/test. La copia histórica tenía `src/nexo/core/continuity-store-internal.mjs` con blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7` en lugar de `440870f546b2ce8e4c497b348945ca3b71253872`; no reutilizar esa copia sin verificación. También faltaban los dos archivos .py de src/nexo (inventario, no necesarios para afirmar ejecución). Se recuperaron los tres archivos únicamente en una copia local aislada, sin alteración del repo. Se calcularon hashes Git blob de toda la carpeta src más package.json y se compararon con árbol remoto: **89/89 coinciden, 0 divergencias**. Verificación repetida al solicitar la pausa. No es una prueba de comportamiento o seguridad.
- Directorio local `cj3-t8-lab` (puede desaparecer en otra sesión): scratch/ncs estaba vacío al pausar. No se escribió harness, no hubo ejecución T8, no se creó rama remota de laboratorio CJ3. No declarar reproducción, PASS ni FAIL de T8.

## Punto exacto de reanudación
1. Verificar HEAD y manifiesto a continuación. Si cambian blobs, evaluar delta y no reutilizar conclusiones incompatibles. Si no cambian, no repetir adjudicación estática CJ3 ni B2 histórico.
2. Preparar harness mínimo en rama nueva de laboratorio separada sobre base fijada, con almacenes nuevos, aislamiento local y verificación de procedencia. No modificar Core ni suites existentes. Criterios de prueba y controles ya están en adjudicación CJ3 §2. No usar datos reales ni ejecutar pruebas mientras esta pausa siga vigente.
3. Registrar salida y estado de ambos almacenes en prueba de consistencia autorizada. Distinguir reproducción de la condición investigada de un PASS del producto. No seleccionar ni aplicar corrección sin decisión del propietario.
4. P0 R1/R2 sigue trabajo separado; no sustituir review Java por CJ3.

**Estado:** CJ3-RACE ventana confirmada por fuente; CJ3-T8 PREFLIGHT VERIFICADO / NOT-RUN / PAUSED. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. STATUS, gates, main, código y workflows intactos. El usuario notificó que la interfaz del chat mostraba avisos y mensajes desaparecían; no se conoce su causa. Este documento garantiza continuidad documental sin dependencia del chat.

## Manifiesto exacto de preflight (89 archivos)
| Ruta | Git blob |
|---|---|
| `package.json` | `3e3c5c2b950ef6539a6de2e94268c38190ba5a8d` |
| `src/README.md` | `9143da14e09844cd55779bdf57e609b126becf4c` |
| `src/actions.js` | `93745c691f0fdf6f976211c89a406ec1b11f8810` |
| `src/agents.js` | `e9c559314d189ff04188662f30565a66f6e38a27` |
| `src/assistants/analyst.js` | `965f9da24600051b11b27fb722b794f2c72dbbcd` |
| `src/assistants/debugger.js` | `28f159b36a8ba6dc9fbece9cc1b8c7a9d1a5f248` |
| `src/assistants/index.js` | `afa342403d8b46d19480ee8e7f381435ce695270` |
| `src/assistants/memory.js` | `2b51f77b8ba46476462434e232fa9707962cf6d5` |
| `src/assistants/render.js` | `9b9731f84a96804743a07b1c79ce4901818e7ad9` |
| `src/assistants/squad.js` | `6d9b9bdfbabf79c8924033c72046f056806d9918` |
| `src/assistants/tester.js` | `f991738be75600f18e1835999579e0077d99cf77` |
| `src/collective.js` | `261ca9ff76d33ed1a0a0cc15829d838cfaaad168` |
| `src/decision.js` | `1b6961e27e263318c9a5aea0e099254472e7473b` |
| `src/development.js` | `0a7f5446e1406957f5fbd4949c10863ede5ae660` |
| `src/discovery.js` | `db8972b6fdca3dcf8c0463ff45d54f1ec281c8c9` |
| `src/economy.js` | `c9d3b86e3deaae3c9efacc2dcb3381036ed35e93` |
| `src/ecosystem.js` | `2cf9804caa0a95118f9fb2f384e8301cafc26577` |
| `src/exploration.js` | `fdb67f4ce8cb36edf5bf96aa5171e23dd3bb5038` |
| `src/governance.js` | `4e42e1d241e9fb2ef65ecb48ebfd9b5b7b8c434d` |
| `src/institutions.js` | `b10ecf33a3945cf2427031dc1354534f203e170f` |
| `src/lumina/runtime-bridge.mjs` | `6b09964b83a4bf8946810bc58d0b530408809d98` |
| `src/lumina/simulation-adapter.mjs` | `8820e62c616b96f04b6a0d4aa1308830452419d6` |
| `src/main-stable.js` | `4c1c8305eb5be0e37609ac36c1cad76040fac698` |
| `src/main.js` | `5167171f54730fe34881d9a3674353e0ebe13c76` |
| `src/memory.js` | `e0b76a7241b7b3dc251257401ed7769c026fa738` |
| `src/movement.js` | `970e678182949a9bf6b59c7674683ec10e291880` |
| `src/needs.js` | `ccaaa8ebab6a85a4919446209a6a6f085f0edf60` |
| `src/nexo/adapters/chronicle-effect.mjs` | `6daf742eb0048724557151a728bf807613a854e9` |
| `src/nexo/adapters/chronicle-observation.mjs` | `82c7531fcb143f38a5f121ffcc5b5ab44a9d419f` |
| `src/nexo/adapters/conditional-commit-persist-state.mjs` | `d6dc517f9c7841a957749804d612fbfe6e66c9a6` |
| `src/nexo/adapters/persisted-repair-observation.mjs` | `af4c86182896b6d43c8dd8ede4e0d9423bc607c1` |
| `src/nexo/application/chronicle-append.mjs` | `898c5af1e93734666e2924a675503739ed17e9bf` |
| `src/nexo/application/continuity-queries.mjs` | `e1915e94e53e71d37a37952fead37ba62bdae79a` |
| `src/nexo/application/index.mjs` | `fd2f219f5f3731cb0badfe0b4ab2f26afdea14c3` |
| `src/nexo/application/mission-request-preview.mjs` | `4e317b646d0c7b7403acfb63732dec8c3fe7778b` |
| `src/nexo/core/chronicle-settlement-contract.mjs` | `4d04930cbf67b5943916cc497dd44b14c87e27bd` |
| `src/nexo/core/chronicle-store.mjs` | `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a` |
| `src/nexo/core/continuity-bootstrap-contract.mjs` | `84f357f8b91642b3ac09b8cc5c0137e0a915c2d7` |
| `src/nexo/core/continuity-bootstrap-internal.mjs` | `e23a6d001d79faef4d32ceff90e520788ed9d8af` |
| `src/nexo/core/continuity-contract.mjs` | `6ea25fa828ca7ceb9c82984e2a7e768888b2cd8a` |
| `src/nexo/core/continuity-data-guard.mjs` | `1aaca792c710be1f66021c1384510eb621d09401` |
| `src/nexo/core/continuity-operations.mjs` | `cc295e3bf9fe1c0c4ae7e0de172d0d22e8d9b3c5` |
| `src/nexo/core/continuity-owner.mjs` | `6d1fa37745ca57e5ab5093b9cdcabf1ff5495261` |
| `src/nexo/core/continuity-service.mjs` | `8dbb81a21139bff03b8887ae9686d19b690deb04` |
| `src/nexo/core/continuity-snapshot.mjs` | `56cbd1753f1fa3fb67c3592e5a5664b58d96c4c3` |
| `src/nexo/core/continuity-store-internal.mjs` | `440870f546b2ce8e4c497b348945ca3b71253872` |
| `src/nexo/core/continuity-store.mjs` | `4a32531175ca42ea2bc34513d7be0fce640abd8c` |
| `src/nexo/core/contracts.mjs` | `47a60aa0414e0282ade8e39b7544745678dfb135` |
| `src/nexo/core/final-semantic-validator.mjs` | `37a966a4f8b489b4cde75a367d36269d084346fd` |
| `src/nexo/core/lock-deadline.mjs` | `60f80eeb5f213fff539f5e4224a387898899d668` |
| `src/nexo/core/mission-admission-contract.mjs` | `d4ddd88c6c59827e944f8811d00e52cea336f0c1` |
| `src/nexo/core/observation-equivalence.mjs` | `ad608c08ca50345de58f7a36e8fcb3e63f82e24f` |
| `src/nexo/core/observation.mjs` | `84757c4c816301ce8ad7a147159abc112a22ffa6` |
| `src/nexo/core/outcome-classifier.mjs` | `0e0e4b4c13028a41a2fb282208f768152aa80f73` |
| `src/nexo/core/owner-backed-runtime.mjs` | `a7a014489209273ce78d0103afa785728d4c467c` |
| `src/nexo/core/ownership.mjs` | `3b66d07e67df09b058b37716716573f6c17a2099` |
| `src/nexo/core/policy-context-resolver.mjs` | `f66ad6c6fff63d294af645a83b9fa822e548a37f` |
| `src/nexo/core/protected-transition.mjs` | `39a602b80cda8f3939b2ffed7e726d06c21b077f` |
| `src/nexo/core/reconciliation.mjs` | `71301297ea0c85315feea7d572f50a51cc9f99d2` |
| `src/nexo/core/resource-limits.mjs` | `98355d5dc8298695233495d4bab2264b3eeba7b3` |
| `src/nexo/dependency_closure_evaluator.py` | `2eb22aeeac6a605679d474d9285d7058471217cf` |
| `src/nexo/effect-adapter.js` | `e9d1c6983f33df2deeba4c0abb4ad929cb89cf81` |
| `src/nexo/formal_correspondence_checker.py` | `49253bfc6866e1a2a1bf64c38157bb5c4dade9df` |
| `src/nexo/mission-memory.mjs` | `7154c1a2632328e14ca873f24f90b7c650f33956` |
| `src/nexo/orchestrator.js` | `9f87a53fee59163c05dde30c8260cfe9b46208fa` |
| `src/nexo/runtime.js` | `30095725e6676fb3dddfd510fbf1915c22694c50` |
| `src/perception.js` | `d40d373eec4bf973c3883caf5d4c1f163f4a1332` |
| `src/planning.js` | `057f5c69b61750f2155dcf441de99f231f30fa6e` |
| `src/production.js` | `79f059cc013026afe9a5f882e9947fee5fd64712` |
| `src/random.js` | `7981ae5b759ddc6e837eb1db3804bddabcdbcb55` |
| `src/relationships.js` | `e20bd2de016e9440305e701083ebc1161cd59683` |
| `src/research.js` | `b4198ebb7f9e9fdf89a2730066e4b5a6e4a2c6c8` |
| `src/shared/effect-adapter.mjs` | `fd9dbbb55a5be8fff389f5e9f645920967e10415` |
| `src/simulation.js` | `9d83b475ae914f4d376b380983be55ac4d20f57f` |
| `src/society.js` | `acbaaf02a43ee252c5fcb5ca8cb6975a5d9b16a6` |
| `src/spatial.js` | `5484f1cfde97d7f3898e72cdfbfa0fb1635206b5` |
| `src/specialization.js` | `afe648176051a892df9cc218360744f5aea7c285` |
| `src/technology.js` | `9c35dc6a2ef74535aac149a610ec2a7cd531ae4c` |
| `src/terrain-material.js` | `96a01dcc8c566d5abc3e40fe7304826f27136c42` |
| `src/territorial.js` | `aeeb69daf97673a401710f82b500611275e561ea` |
| `src/three-remote.js` | `ca6ce3ae6fb17765df06007db86a7ed2827b96f3` |
| `src/three.core.js` | `7dcd0fbcbc04b8d9a20ecb96c1ce344cb55150d5` |
| `src/three.module.js` | `477ca4dafa7af919a2b9818e01b5ae25198d4aa4` |
| `src/village-ambience.js` | `3c8869f8dd2b5b21ba1fb745630ca8f68589be2e` |
| `src/village-layout.js` | `e5f5a0fb4a75ee6541aa93aa31a829de32fad5ed` |
| `src/village-lod.js` | `ff1732cd4af4f2e468d3a1b415ab1143b00ad102` |
| `src/village-materials.js` | `b2bca4f359ae60cb60bd98288e339d675f4689d7` |
| `src/village.js` | `6e2d8e51311a82308404b31a3290a2a7c34cb21c` |
| `src/world.js` | `4586d87d7a0b2a87e733f1cfb87eddf7ba1a0383` |

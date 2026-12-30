# NEXO NCS M0 — Recursos gratuitos de laboratorio para calibración documental

Fecha de consulta: 2026-12-30. Propietario: Kevin Omar Temix Morales.

## Estado y alcance

- **M0 INCOMPLETE**.
- **authorization: NOT_EVALUATED**.
- **protected effects: STOP**.
- R3: **BLOCKING/UNKNOWN**. P0 y P1: **NOT-RUN**.
- Investigación exclusivamente documental. No se accedió a GitHub, no se ejecutó software, no se instaló nada, no se creó cuenta ni proyecto, no se registró el propietario en ningún servicio, no se compró nada y no se accedió a datos reales.
- No se repite la selección de mecanismo O0 y no se atribuye equivalencia al emulador ni a ningún laboratorio remoto.
- Expediente leído íntegramente: `05_Muse_LAB-RESOURCES_0_w9ht.md`, SHA-256 `e0da7f5b8aa02fb41b9598793e5540dc995351832f2d73aeb07fbc41c01c11ce`, 4.309 bytes, 24 líneas.
- La base O0 citada en el expediente es un contrato propuesto, no implementación ni medición. El entorno objetivo reportado es POCO X7 Pro, Android 16, HyperOS 3, kernel 6.6.118, verified boot green y sin root; las capacidades O0 no han sido medidas en ese equipo.

## Conclusión ejecutiva

Existe un recurso gratuito **documentalmente factible para calibración preparatoria**: **Firebase Test Lab en plan Spark, usando dispositivos físicos**, con cuota publicada de 5 ejecuciones diarias en dispositivos físicos y sin información de pago para empezar en Spark. Esto es **CONDITIONAL**, no una disponibilidad comprobada para la cuenta/proyecto del propietario, porque esta misión prohibió registrarse/crear proyecto y porque la disponibilidad concreta de modelo, API, capacidad y región sólo puede confirmarse en el catálogo aplicable al proyecto.

Ese recurso **no acredita O0**, no equivale al POCO X7 Pro/HyperOS 3 y no resuelve por sí solo I/A/P/O/C/W. Su valor documental es más estrecho: preparar y depurar fixtures sintéticos, controles positivos/negativos del arnés, captura de artefactos y disciplina de custodia en hardware Android comercial remoto, sin depender de KVM en el host scratch. Cualquier inferencia hacia HyperOS comercial seguiría siendo **UNKNOWN**.

Android Device Streaming también publica 30 minutos sin costo por proyecto y mes en Spark, pero su ruta documentada actual conecta el dispositivo físico remoto a `adb`; como el expediente impone “sin root ni ADB”, no debe tratarse como recurso admisible para esta calibración sin una decisión expresa posterior que modifique esa restricción y analice la contaminación de autoridad/custodia. Además, 30 minutos mensuales es una ventana pobre para repetición.

El emulador local ofrece la mejor custodia y reproducibilidad potencial si se fijan versiones y hashes, pero el host scratch históricamente sin KVM hace **UNKNOWN** su viabilidad práctica para Android 16; la documentación oficial recomienda 16 GB RAM y 16 GB de disco para la mejor experiencia y advierte que por debajo puede funcionar sin fluidez. No se instaló ni ejecutó para comprobarlo. Cuttlefish queda descartado para ese host porque AOSP declara dependencia de virtualización/KVM.

AWS Device Farm publica una prueba única de 1.000 minutos de dispositivo, pero es temporal, exige cuenta AWS y, tras la prueba, cobra por minuto; además su documentación de protección de datos declara retención larga de logs/artefactos y que los datos de pruebas en dispositivos físicos no están cifrados en reposo. Es inferior a Firebase Spark para este encargo por acceso, custodia y riesgo de cargo accidental.

## Método y criterio de comparación

Se compararon sólo recursos con fuente primaria oficial consultable el 2026-12-30. “Gratuito” se interpretó estrictamente:

1. cuota sin costo publicada actualmente, no una promesa comercial genérica;
2. sin compra en esta misión;
3. registro/cuenta futura identificado como condición, no ejecutado;
4. ausencia de KVM local no debe bloquear el uso;
5. custodia: quién controla dispositivo, artefactos, retención y borrado;
6. reproducibilidad: fijación de modelo/API/build, versiones de herramientas e imágenes, hashes y repetición;
7. equivalencia: distancia frente a POCO X7 Pro + Android 16 + HyperOS 3 + kernel reportado + verified boot green + sin root, y frente a A0/T0/O0.

Las clasificaciones son:

- **CONFIRMED**: afirmación directamente sostenida por la fuente primaria citada, dentro de su alcance.
- **CONDITIONAL**: factible sólo si se cumple una condición explícita aún no verificada o no autorizada.
- **UNKNOWN**: no demostrado con la evidencia disponible; no se eleva por inferencia.

## Comparación

| Recurso | Acceso y costo | KVM local | Custodia | Reproducibilidad | Equivalencia | Clasificación para calibración preparatoria |
|---|---|---|---|---|---|---|
| Firebase Test Lab, dispositivos físicos, Spark | Cuenta Google/Firebase y proyecto requeridos en uso futuro; Spark sin información de pago para empezar; 5 ejecuciones/día en físicos según cuota publicada | No requiere KVM del host scratch porque el dispositivo está en centro de datos de Google | Artefactos en Cloud Storage; bucket por defecto retiene 90 días; bucket propio posible en ruta gcloud, con implicaciones de permisos/facturación no verificadas para Spark | Modelo/API/orientación/locale seleccionables; capacidad y estabilidad variables; build exacto/fingerprint no garantizado por la documentación consultada | Hardware Android real, pero no POCO/HyperOS; no reproduce A0/T0/O0 ni kernel/verified boot objetivo | **CONDITIONAL**: mejor opción documental para preparación, no evidencia O0 |
| Android Device Streaming, Spark | Cuenta/proyecto y permisos Editor/Owner o roles específicos; 30 min sin costo/proyecto/mes | No requiere KVM local | Dispositivo remoto de Google; sesión interactiva; artefactos/custodia dependen de lo que se extraiga y del proyecto | Reserva por modelo/API; ventana corta; estado se pierde al devolver/borrar según documentación histórica no revalidada como garantía actual en las páginas principales consultadas | Hardware real no equivalente; acceso ADB introduce autoridad distinta y choca con “sin ADB” | **CONDITIONAL/NO ADMISIBLE bajo restricción actual** |
| Android Emulator local | Descarga/instalación futuras de Android Studio/SDK e imagen; sin cuenta para uso local básico según documentación general, pero licencia/aceptación de SDK no evaluada aquí | Aceleración VM en Linux usa KVM; sin KVM, rendimiento/viabilidad no demostrados en el host scratch | Custodia local completa si el host es confiable; artefactos bajo control del propietario | Alta potencial: fijar emulator, system image, AVD config, snapshots/cold boot y hashes; no verificado porque no se instaló | Simulador; imágenes Google APIs/Play/userdebug no equivalen a HyperOS comercial; userdebug no acredita comercial | **UNKNOWN** para este host; **no equivalente** |
| Cuttlefish AOSP | Descarga/build/instalación de paquetes host e imágenes; userdebug en la ruta documentada | Requiere virtualización/KVM en host | Custodia local si hubiera host apto | Build ID y paquetes del mismo build pueden fijarse; no ejecutado | Dispositivo virtual AOSP userdebug; no HyperOS comercial | **Descartado para host sin KVM** |
| AWS Device Farm | Cuenta AWS; prueba única 1.000 min; después USD 0,17/minuto de dispositivo | No requiere KVM local | Apps/paquetes 30 días; logs/video/artefactos 400 días; datos físicos no cifrados en reposo según AWS | Modelo/OS seleccionables; re-firma de apps puede alterar identidad/firma; build exacto no garantizado | Hardware real no equivalente; re-firma y laboratorio AWS alteran premisas | **CONDITIONAL**, inferior; riesgo de cargo y custodia |

## Afirmaciones, fuentes, premisas y límites

### 1. Firebase Spark no exige información de pago para empezar, pero sí cuenta/proyecto en uso real

- **Afirmación:** Firebase ofrece Spark como plan sin costo y declara que no se necesita información de pago para empezar o usar sólo productos sin costo; Test Lab es producto con nivel de pago pero con cuota sin costo.
- **Fuente primaria:** Firebase, *Firebase pricing plans*, secciones “Spark pricing plan” y tabla inicial, consultada 2026-12-30: https://firebase.google.com/docs/projects/billing/firebase-pricing-plans
- **Premisa:** el propietario autorizaría en el futuro crear/usar cuenta Google y proyecto Firebase; esta misión no lo hizo.
- **Clasificación:** **CONFIRMED** para la condición comercial publicada; **CONDITIONAL** para disponibilidad en una cuenta/proyecto concreto.
- **Limitación:** “sin pago para empezar” no significa sin cuenta, sin términos, sin límites ni disponibilidad garantizada de un modelo/API.
- **Evidencia faltante:** proyecto Spark real, país/región de la cuenta, aceptación de términos, cuota efectiva y catálogo visible para ese proyecto.

### 2. Cuota Spark de Test Lab: 5 ejecuciones/día en dispositivos físicos y 10 en virtuales

- **Afirmación:** La cuota de pruebas Spark es de hasta 15 ejecuciones/día en total: 10 en dispositivos virtuales y 5 en físicos. Android Device Streaming en Spark tiene 30 minutos sin costo por proyecto y mes.
- **Fuente primaria:** Firebase, *Usage levels, quotas, and pricing for Test Lab*, secciones “Testing quota” y “Android Device Streaming quotas”, consultada 2026-12-30: https://firebase.google.com/docs/test-lab/usage-quotas-pricing
- **Premisa:** la cuota publicada sigue vigente al momento de una futura autorización y el proyecto permanece en Spark.
- **Clasificación:** **CONFIRMED** como cuota publicada; **CONDITIONAL** como recurso utilizable por el propietario.
- **Limitación:** una “ejecución” no garantiza duración suficiente para todos los controles C1–C6 ni repeticiones; la matriz puede consumir cuota por dispositivo/ejecución y los reintentos por flakiness cuentan contra cuota según la FAQ oficial.
- **Evidencia faltante:** duración máxima aplicable a la prueba elegida, consumo exacto por matriz, timeout, y si el fixture/arnés cabe en 5 ejecuciones físicas diarias sin fragmentar la ventana de correlación.

### 3. Test Lab usa dispositivos en centros de datos de Google; el catálogo concreto debe consultarse

- **Afirmación:** Test Lab permite probar en variedad de dispositivos/versiones; el catálogo se consulta en consola, gcloud o APIs Explorer. La capacidad puede ser alta/media/baja y los dispositivos con estabilidad reducida se marcan.
- **Fuente primaria:** Firebase, *Available devices in Test Lab*, secciones introductoria, “Device stability indicator” y “Device capacity”, consultada 2026-12-30: https://firebase.google.com/docs/test-lab/android/available-testing-devices
- **Premisa:** existe en el catálogo un dispositivo físico Android 16/API 36 adecuado y con capacidad suficiente cuando se autorice.
- **Clasificación:** **CONFIRMED** que el mecanismo de catálogo existe; **UNKNOWN** que haya un modelo/API concreto disponible para el propietario en una fecha futura.
- **Limitación:** la página consultada no fija un modelo Android 16 garantizado ni un build/fingerprint. La capacidad baja puede retrasar; la estabilidad reducida puede producir inconclusos.
- **Evidencia faltante:** salida de catálogo con `model_id`, forma física, API, ABI, capacidad, estabilidad y, si el servicio lo expone, build/fingerprint y parche de seguridad.

### 4. Custodia de artefactos en Test Lab: 90 días por defecto

- **Afirmación:** tras la ejecución, los artefactos se descargan del dispositivo, se procesan y se suben a Cloud Storage; el bucket de resultados por defecto retiene objetos 90 días. Para retener más, la documentación indica usar bucket propio con `--results-bucket`.
- **Fuente primaria:** Firebase, *Test Lab troubleshooting & FAQ*, sección “App not returning data and can't locate screenshots”, consultada 2026-12-30: https://firebase.google.com/docs/test-lab/troubleshooting
- **Premisa:** el arnés produce artefactos exportables y el propietario descarga y hashea la evidencia antes del vencimiento.
- **Clasificación:** **CONFIRMED** para retención por defecto publicada; **CONDITIONAL** para custodia independiente suficiente.
- **Limitación:** Google custodia dispositivo, ejecución inicial y bucket por defecto; eso no es custodia independiente del propietario en sentido fuerte. La independencia frente a T0 podría mejorar respecto a stdout local, pero introduce dependencia del proveedor y de la cuenta.
- **Evidencia faltante:** lista exacta de artefactos por tipo de prueba, integridad/hash ofrecido por el servicio, exportación completa, borrado anticipado, región de almacenamiento y si un bucket propio es viable en Spark sin facturación.

### 5. Privacidad/seguridad Firebase: cifrado y ubicación, sin equivalencia automática a custodia O0

- **Afirmación:** Firebase declara cifrado en tránsito con HTTPS, aislamiento lógico de datos de cliente y cifrado en reposo para Test Lab; también indica que, salvo selección de ubicación aplicable, puede procesar/almacenar datos donde Google o sus agentes tengan instalaciones, e incluye Test Lab entre servicios con selección de ubicación en la lista consultada.
- **Fuente primaria:** Firebase, *Privacy and Security in Firebase*, última modificación publicada 2026-11-16, secciones “Data storage and processing locations” y “Data encryption”, consultada 2026-12-30: https://firebase.google.com/support/privacy
- **Premisa:** sólo se subirían fixtures sintéticos y artefactos sin datos reales, conforme al expediente.
- **Clasificación:** **CONFIRMED** como declaración del proveedor; **UNKNOWN** como garantía suficiente para I/W de O0.
- **Limitación:** una declaración de seguridad del proveedor no demuestra independencia de custodia frente a todos los actores relevantes ni correlación actor/objeto/ventana.
- **Evidencia faltante:** términos aplicables exactos al proyecto, ubicación efectiva, subprocesadores, acceso de empleados, borrado verificable y exportación con cadena de custodia.

### 6. Firebase Test Lab está deprecado con soporte hasta 2027-09-30; Device Streaming continúa en otra plataforma

- **Afirmación:** Google declara que las ejecuciones en Firebase Test Lab estarán soportadas hasta el 30 de septiembre de 2027 y que después consola/API se apagarán; Android Device Streaming no se depreca y pasa a Developer Device Platform. También declara que Developer Device Platform requiere facturación habilitada, a diferencia de cierto uso sin facturación en Test Lab.
- **Fuente primaria:** Firebase, *Firebase Test Lab Deprecation FAQ*, consultada 2026-12-30: https://firebase.google.com/docs/test-lab/migrate-faq
- **Premisa:** la calibración preparatoria ocurriría antes del apagado y sin depender de continuidad posterior gratuita.
- **Clasificación:** **CONFIRMED** como calendario publicado; **CONDITIONAL** para planificación.
- **Limitación:** la ruta gratuita actual tiene fecha de caducidad; migrar después puede exigir facturación. No debe construirse una dependencia permanente sobre Spark/Test Lab.
- **Evidencia faltante:** condiciones futuras de Developer Device Platform y si mantendrá cuota sin costo equivalente; la FAQ sugiere lo contrario al exigir facturación.

### 7. Android Device Streaming es hardware real remoto, pero la ruta actual usa ADB y permisos de proyecto

- **Afirmación:** Device Streaming permite interactuar con dispositivo real en centros de datos seguros de Google desde Android Studio; requiere proyecto Firebase con permisos Editor u Owner, o roles específicos. La documentación de Android CLI describe reservar dispositivos físicos remotos y conectarlos a `adb`, con facturación a un proyecto Google Cloud y login previo.
- **Fuentes primarias:** Firebase, *Test your app with Android Device Streaming*, secciones “Get started” y “Enable permissions”, consultada 2026-12-30: https://firebase.google.com/docs/test-lab/android/android-device-streaming ; Android Developers, *android device remote*, sección “Description” y “Typical workflow”, consultada 2026-12-30: https://developer.android.com/tools/agents/android-cli/commands/device_remote
- **Premisa:** se levantaría expresamente la restricción “sin ADB” y se aceptaría la autoridad que ADB concede en ese dispositivo remoto.
- **Clasificación:** **CONFIRMED** para acceso ADB documentado; **UNKNOWN/NO ADMISIBLE** bajo el expediente actual.
- **Limitación:** ADB puede contaminar la independencia del observador y la atribución; además 30 min/mes en Spark es insuficiente para calibración repetida salvo una comprobación muy acotada.
- **Evidencia faltante:** decisión del propietario sobre ADB, alcance exacto de permisos en el dispositivo, borrado de sesión garantizado en documentación vigente y exportación de artefactos sin depender de afirmaciones del actor.

### 8. Android Emulator local: custodia fuerte potencial, viabilidad sin KVM no demostrada

- **Afirmación:** El emulador simula dispositivos Android en la computadora, viene con Android Studio, cada AVD tiene almacenamiento privado propio y la documentación recomienda 16 GB RAM, sistema de 64 bits y 16 GB de disco para la mejor experiencia; con menos, puede funcionar sin fluidez.
- **Fuente primaria:** Android Developers, *Run apps on the Android Emulator*, secciones “Emulator system requirements” y “Create an Android Virtual Device”, consultada 2026-12-30: https://developer.Android.com/studio/run/emulator.html
- **Premisa:** el host scratch tendría recursos suficientes y una imagen Android 16 arrancable sin aceleración VM en tiempo útil.
- **Clasificación:** **CONFIRMED** para requisitos recomendados y naturaleza simulada; **UNKNOWN** para viabilidad en el host scratch sin KVM.
- **Limitación:** no se instaló ni ejecutó; no hay medición de arranque, memoria, CPU, disco ni estabilidad. La aceleración VM en Linux depende de KVM en la ruta documentada general; sin KVM no se debe prometer calibración repetible.
- **Evidencia faltante:** especificaciones exactas del host scratch, disponibilidad real de `/dev/kvm`, versión de emulator, imagen exacta, hash del paquete, AVD config y medición autorizada de arranque/ejecución.

### 9. Cuttlefish depende de KVM; no resuelve el host scratch

- **Afirmación:** AOSP indica verificar disponibilidad de virtualización/KVM porque Cuttlefish es un dispositivo virtual dependiente de virtualización en el host; la ruta documentada instala paquetes Debian host, usa imágenes AOSP/CI y objetivo `userdebug`.
- **Fuente primaria:** Android Open Source Project, *Get started* de Cuttlefish, secciones “Verify KVM availability” y “Launch Cuttlefish”, consultada 2026-12-30: https://source.android.com/docs/devices/cuttlefish/get-started
- **Premisa:** el host scratch históricamente sin KVM sigue sin KVM.
- **Clasificación:** **CONFIRMED** como dependencia documentada; recurso **descartado** para ese host.
- **Limitación:** aunque hubiera KVM, sería AOSP virtual/userdebug, no HyperOS comercial; la calibración no acreditaría el objetivo.
- **Evidencia faltante:** ninguna para descartarlo bajo la premisa sin KVM; si el host cambiara, haría falta nueva evaluación.

### 10. AWS Device Farm: prueba única amplia, pero con cuenta, cargo posterior y custodia más débil

- **Afirmación:** AWS publica prueba única de 1.000 minutos de dispositivo por tiempo limitado, frente a 250 estándar, y después USD 0,17 por minuto de dispositivo.
- **Fuente primaria:** AWS, *AWS Device Farm Pricing*, FAQ “Pay as you go” y nota al pie, consultada 2026-12-30: https://aws.amazon.com/device-farm/pricing/?sc_ichannel=ha&sc_icampaign=acq_awsblogsb&sc_icontent=mobiledev-resources
- **Premisa:** el propietario aceptaría crear cuenta AWS y el riesgo operativo de cargos tras agotar la prueba.
- **Clasificación:** **CONFIRMED** como oferta publicada; **CONDITIONAL** como recurso gratuito utilizable.
- **Limitación:** no es cuota renovable; “gratuito” es trial. La misión prohibió registrarse/comprar, y no se verificó elegibilidad, método de pago exigido ni controles de gasto.
- **Evidencia faltante:** requisitos de alta, tarjeta, región, límites de concurrencia/duración, catálogo Android 16 y mecanismos para impedir cargos.

- **Afirmación adicional de custodia:** AWS declara retención de aplicaciones/paquetes subidos 30 días y logs/video/otros artefactos 400 días; también declara que los datos de pruebas en dispositivos físicos no están cifrados en reposo.
- **Fuente primaria:** AWS, *Data protection in AWS Device Farm*, sección de retención y “Physical device testing”, localizada en documentación oficial y consultada mediante resultado oficial el 2026-12-30: https://docs.aws.amazon.com/devicefarm/latest/developerguide/data-protection.html
- **Premisa:** sólo fixtures sintéticos, sin datos reales.
- **Clasificación:** **CONFIRMED** como declaración AWS; custodia **inferior** para este encargo.
- **Limitación:** retención larga y falta de cifrado en reposo en físico aumentan superficie de custodia; re-firma de apps en sesiones puede romper funcionalidad dependiente de firma según documentación de sesiones.
- **Evidencia faltante:** borrado anticipado verificable, región, exportación íntegra y efecto de re-firma sobre el fixture.

## Equivalencia: lo que ningún recurso comparado demuestra

- **POCO X7 Pro/HyperOS 3:** ningún recurso gratuito comparado ofrece ese hardware ni esa capa OEM. Un Pixel/Samsung remoto, un emulador Google APIs/Play o Cuttlefish AOSP no equivalen a HyperOS comercial. Clasificación: **UNKNOWN** para transferencia de resultados.
- **Kernel 6.6.118 y verified boot green:** el catálogo remoto no garantiza kernel ni estado de verified boot del objetivo; el emulador/Cuttlefish tampoco. Clasificación: **UNKNOWN**.
- **A0/T0/O0:** un laboratorio de apps no reproduce automáticamente aplicación fixture privada con UID separado, actor ordinario Termux y observador independiente. Instalar Termux o herramientas adicionales en un dispositivo remoto sería una premisa nueva no evaluada y podría chocar con términos, ADB, permisos o custodia. Clasificación: **UNKNOWN**.
- **I/A/P/O/C/W:** el recurso aporta entorno y artefactos, no el testigo independiente. Logs, video, screenshots o resultados de test no demuestran por sí solos actor real, objeto resuelto, causa de denegación, ausencia de pérdida ni correlación completa. Clasificación: **UNKNOWN** hasta diseñar y autorizar una calibración que no repita selección O0 en esta misión.
- **Userdebug:** el expediente ya establece que calibración userdebug no acredita HyperOS comercial. Cuttlefish y ciertas imágenes de emulador caen en esa advertencia. Clasificación: **CONFIRMED** como límite del expediente.

## Reproducibilidad mínima exigible si el propietario autoriza una fase posterior

Sin ejecutar nada ahora, una calibración preparatoria documentalmente defendible debería fijar antes de usar el recurso:

1. proveedor, plan, proyecto, región si aplica, fecha/hora y cuota consumida;
2. `model_id`, forma física/virtual, API, ABI, capacidad, estabilidad y build/fingerprint si el servicio lo expone;
3. hashes SHA-256 de APK/fixture/arnés y de cada artefacto descargado;
4. versión de herramientas cliente si se usa gcloud/Android Studio, sin instalar en esta misión;
5. matriz exacta: dispositivo, API, locale, orientación, timeout, reintentos y criterio de inconcluso;
6. exportación inmediata de artefactos antes de 90 días y registro de cadena de custodia;
7. separación explícita entre resultado de laboratorio y cualquier afirmación sobre POCO/HyperOS;
8. controles C1–C6 tratados como calibración del arnés, no como PASS de P0/P1 ni de O0.

Si el servicio no expone build/fingerprint o no permite exportar artefactos completos con hash verificable, la reproducibilidad queda **CONDITIONAL/UNKNOWN**, aunque la cuota sea gratuita.

## Riesgos adversariales

- **Disponibilidad actual no comprobada en cuenta:** las páginas oficiales prueban oferta/cuota publicada, no que el propietario pueda crear proyecto, que su cuenta sea elegible o que un dispositivo Android 16 esté libre.
- **Registro prohibido en esta misión:** cualquier uso real exige una autorización posterior separada para cuenta/proyecto/términos; no debe inferirse del encargo documental.
- **Cargo accidental:** Spark reduce riesgo al no pedir pago para empezar; Blaze/AWS/Developer Device Platform introducen facturación. No vincular tarjeta ni subir a Blaze sin decisión expresa.
- **Deprecación:** Test Lab gratuito tiene horizonte 2027-09-30; la plataforma sucesora exige facturación según FAQ.
- **Custodia del proveedor:** artefactos y dispositivo quedan inicialmente bajo Google/AWS. Para fixtures sintéticos puede ser aceptable en preparación; para evidencia O0 fuerte sigue sin demostrar independencia suficiente.
- **Re-firma/identidad:** laboratorios que re-firman apps pueden alterar identidad de paquete/firma y contaminar A/P. Debe verificarse antes de interpretar resultados.
- **ADB:** Device Streaming resuelve acceso interactivo pero introduce autoridad y contradice la restricción actual.
- **Sin KVM:** Cuttlefish no es salida; emulador local sin aceleración es hipótesis de rendimiento, no recurso confirmado.
- **Equivalencia falsa:** hardware real remoto no es “casi el POCO”; Android 16 genérico no es HyperOS 3.

## Recomendación acotada

Recurso a conservar como candidato documental: **Firebase Test Lab Spark con dispositivos físicos**, sólo para calibración preparatoria de fixtures/arnés/custodia de artefactos, condicionado a autorización futura de cuenta/proyecto y a confirmar catálogo Android 16, cuota efectiva, artefactos exportables y ausencia de facturación.

No se recomienda Android Device Streaming bajo la restricción “sin ADB”. No se recomienda AWS Device Farm como primera opción por trial no renovable, cuenta/cargo posterior y custodia declarada más débil. No se recomienda basar el plan en emulador local hasta demostrar host/recursos sin KVM; Cuttlefish queda fuera por KVM.

## Evidencia faltante prioritaria

1. Autorización expresa posterior para crear/usar cuenta y proyecto Firebase Spark, o decisión de no hacerlo.
2. Catálogo aplicable: modelo físico Android 16/API 36, ABI, capacidad, estabilidad, build/fingerprint/parche si se expone.
3. Confirmación de que el proyecto permanece Spark sin método de pago y de la cuota efectiva.
4. Lista de artefactos exportables, retención/borrado, región y hash/integridad.
5. Efecto de preparación/re-firma del laboratorio sobre APK/fixture.
6. Definición de calibración preparatoria que no afirme O0 ni equivalencia HyperOS.
7. Especificaciones actuales del host scratch si se quiere reevaluar emulador local.

## Siguiente paso mínimo

Que Kevin decida, en una autorización separada y expresa, si permite **sólo verificar disponibilidad** creando/usando un proyecto Firebase Spark sin facturación y consultando catálogo/cuota, sin subir fixtures ni ejecutar pruebas. Si no autoriza cuenta/proyecto, el recurso queda como **CONDITIONAL documental** y no debe presentarse como disponible.

## Cierre

No hay PASS. **M0 INCOMPLETE**. **authorization: NOT_EVALUATED**. P0/P1 siguen **NOT-RUN** y R3 sigue **BLOCKING/UNKNOWN**. La única conclusión favorable acotada es que existe una cuota gratuita publicada y un laboratorio físico remoto que evita KVM local para preparación; todo lo demás —disponibilidad en cuenta, equivalencia, O0 y transferencia a HyperOS— permanece **CONDITIONAL** o **UNKNOWN**.

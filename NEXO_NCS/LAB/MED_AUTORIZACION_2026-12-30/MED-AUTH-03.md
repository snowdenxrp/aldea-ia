### MED-AUTH-03 · Evidencia pública de confirmación local (`BiometricPrompt`)

**Familia única analizada:** `BiometricPrompt` (contrato público de plataforma `android.hardware.biometrics.BiometricPrompt`, interfaz `BiometricManager.Authenticators`, guía oficial Android Developers `biometric-auth` y contrato de clases biométricas/Keystore vinculado en AOSP/Android Developers).

**Estado y alcance:** Este informe es estrictamente documental. No propone integración, implementación, ampliación de privilegios, evasión ni pruebas. No elige tecnología ni infiere comportamiento del POCO X7 Pro / HyperOS 3. Sin autoridad para aprobar.  
`M0 INCOMPLETE` · `authorization NOT_EVALUATED` · `protected effects STOP` · `R3/O0 BLOCKING/UNKNOWN`.

---

#### 1. Registro de fuentes oficiales consultadas

| ID | Fuente / versión | URL | Sección(es) consultada(s) |
| --- | --- | --- | --- |
| **F1** | Android Developers — *Show a biometric authentication dialog* (publicada/actualizada: 4 dic 2026) | https://developer.android.com/identity/sign-in/biometric-auth | *Declare the types of authentication*, *Check that biometric authentication is available*, *Determine how the user authenticated*, *Display the login prompt*, *Use a cryptographic solution*, *Authenticate using only biometric credentials*, *Authenticate using either biometric or lock screen credentials*, *Authenticate using auth-per-use keys*, *Authenticate without explicit user action*, *Allow for fallback to non-biometric credentials* |
| **F2** | Android Developers — API Reference `BiometricManager.Authenticators` (API 30+; `IDENTITY_CHECK` API 36; `LESS_THAN_STRONG` API 37) | https://developer.android.com/reference/android/hardware/biometrics/BiometricManager.Authenticators | Constants: `BIOMETRIC_STRONG`, `BIOMETRIC_WEAK`, `DEVICE_CREDENTIAL`, `IDENTITY_CHECK`, `LESS_THAN_STRONG` |
| **F3** | Android Developers — API Reference `BiometricPrompt.AuthenticationResult` (API 30+, act. 17 dic 2026) | https://developer.android.com/reference/kotlin/android/hardware/biometrics/BiometricPrompt.AuthenticationResult | `getAuthenticationType()`, `getCryptoObject()` |
| **F4** | Android Developers — Jetpack `androidx.biometric` release notes (act. 2 dic 2026) | https://developer.android.com/jetpack/androidx/releases/biometric | Version 1.1.0-alpha02 (*New Features*, *API Changes*) |
| **F5** | Android Developers — `KeyGenParameterSpec.Builder` & *Android Keystore system* (act. 17 dic 2026) | https://developer.android.com/reference/android/security/keystore/KeyGenParameterSpec.Builder · https://developer.android.com/privacy-and-security/keystore | *Key use authorizations*, *Require user authentication for key use*, `setInvalidatedByBiometricEnrollment`, `setUserAuthenticationParameters`, *StrongBox KeyMint* |
| **F6** | AOSP Security — *Biometrics* (act. 16 dic 2026) | https://source.android.com/docs/security/features/biometric | Tabla de autenticadores/Keystore, *HAL implementation guidelines*, *Customization*, *Validation* |
| **F7** | AOSP Security — *Measure biometric unlock security* (act. 16 dic 2026) | https://source.android.com/docs/security/features/biometric/measure | *Biometric classes* (Class 3 / Class 2 / Class 1), FAR / SAR / IAR |

> **Nota sobre Android 16 CDD:** Se localizó el índice de [Android 16 Compatibility Definition](https://source.android.com/docs/compatibility/16/android-16-cdd) (secciones 7.3 y 9.11), pero el snippet indexado no devolvió el texto específico de `7.3.10`. Por ello, el detalle normativo de clases biométricas se cita exclusivamente desde F2, F6 y F7; el texto exacto de `7.3.10` en Android 16 CDD queda **UNKNOWN** en esta consulta.

---

#### 2. Contrato público documentado vs. limitaciones

##### A. Interacción

* **Documento [F1, *Display the login prompt*]:** `BiometricPrompt` presenta un diálogo provisto por el sistema (*system-provided dialog*), consistente entre apps.
* **Documento [F1, *Authenticate without explicit user action*]:** Por defecto, el sistema requiere una acción explícita del usuario (por ejemplo, pulsar un botón) tras aceptarse la credencial biométrica. La app puede enviar `setConfirmationRequired(false)` únicamente como **sugerencia (*hint*)** para omitir ese paso en modalidades pasivas (rostro/iris). El documento advierte expresamente: *«Because this flag is passed as a hint to the system, the system might ignore the value if the user has changed their system settings for biometric authentication.»*
* **Documento [F1, *Declare the types of authentication* / *Allow for fallback*]:** No se permite combinar `setNegativeButtonText()` con `DEVICE_CREDENTIAL` en `setAllowedAuthenticators()` en la misma instancia.
* **Documento [F2, `IDENTITY_CHECK`, API 36]:** Define un bit para solicitar *Identity Check*, que exige `BIOMETRIC_STRONG` y elimina el fallback a credencial de dispositivo **solo si** se cumplen las cuatro condiciones: (1) el usuario activó *Identity Check* en ajustes, (2) hay al menos un sensor `BIOMETRIC_STRONG` enrolado, (3) el dispositivo determina estar en un entorno de alto riesgo (p. ej. fuera de ubicaciones confiables), y (4) el bit está activo.
* **Limitación documental:** El contrato no documenta un canal de texto inmutable ni verificado independientemente entre la intención humana y los textos arbitrarios del prompt (`setTitle`/`setSubtitle`), ni garantiza que el usuario no cambie sus ajustes de confirmación explícita.

##### B. Identidad

* **Documento [F2, F6]:** Existen tres niveles de autenticador en `BiometricManager.Authenticators`:
  * `BIOMETRIC_STRONG` (Clase 3): biometría que cumple/supera Clase 3 del CDD; única biometría apta para Keystore (tanto por tiempo como por operación).
  * `BIOMETRIC_WEAK` (Clase 2): superconjunto de `BIOMETRIC_STRONG` (`BIOMETRIC_STRONG | BIOMETRIC_WEAK == BIOMETRIC_WEAK`); permite integración con `BiometricPrompt`, pero **no** con Keystore.
  * `DEVICE_CREDENTIAL`: credencial no biométrica del dispositivo (PIN, patrón o contraseña).
  * (`BIOMETRIC_CONVENIENCE`, Clase 1: solo lockscreen; **no** permitida en APIs `android.hardware.biometrics` [F6].)
* **Documento [F3, `getAuthenticationType()`]:** Tras el éxito, el resultado reporta únicamente **dos categorías**: `AUTHENTICATION_RESULT_TYPE_BIOMETRIC` o `AUTHENTICATION_RESULT_TYPE_DEVICE_CREDENTIAL`. No expone qué modalidad específica (huella vs. rostro), qué plantilla biométrica concreta ni qué persona real presentó la credencial.
* **Documento [F7, *Biometric classes*]:** Los umbrales de seguridad biométrica son probabilísticos y no nulos:
  * Clase 3 (*Strong*): `FAR 1/50k`, `FRR 10%`, `SAR` de todas las especies PAI 0–7% (Nivel A ≤7%, Nivel B ≤20%, cualquier especie individual ≤40%).
  * Clase 2 (*Weak*): `FAR 1/50k`, `FRR 10%`, `SAR` de todas las especies PAI 7–20%.
* **Documento [F5, `setInvalidatedByBiometricEnrollment`]:** Por defecto es `true`, pero **aplica solo** a claves que requieren autenticación de usuario **y no tienen duración de validez positiva** (solo biometría). La propia doc advierte que alguien que obtenga la contraseña/PIN del dispositivo puede enrolar su propia biometría (y si `invalidateKey` fuera `false`, usar claves biométricas; si la clave admite `DEVICE_CREDENTIAL`, no aplica esa invalidación exclusiva por enrolamiento).
* **Limitación documental:** El contrato público acredita la presentación de *una* credencial aceptada por el dispositivo bajo el modelo de seguridad del fabricante; **no** acredita la identidad civil/única del propietario frente a terceros con acceso al PIN/patrón, biometría compartida o ataques dentro de los márgenes FAR/SAR.

##### C. Alcance de la confirmación

* **Documento [F1, *Use a cryptographic solution* / *auth-per-use keys*]:** `BiometricPrompt` puede invocarse sin `CryptoObject` (solo callback) o con un `CryptoObject` (`Signature`, `Cipher`, `Mac`, `KeyAgreement`). Con claves *auth-per-use* (`setUserAuthenticationParameters(0, ...)`), cada operación de la clave exige autenticación del usuario.
* **Documento [F1, *Authenticate using either biometric or lock screen credentials*]:** Con una clave configurada por ventana de tiempo (`VALIDITY_DURATION_SECONDS`), la app puede realizar **múltiples operaciones criptográficas sin re-autenticación** dentro de ese periodo. Además, para ese tipo de clave no se pasa `CryptoObject` a `authenticate()`.
* **Documento [F5, *Android Keystore system*]:** La protección de autorización de uso de claves se describe explícitamente como útil frente a un compromiso del proceso de la app **después** de generar/importar la clave (no antes ni durante).
* **Documento [F1, F3]:** `AuthenticationResult` solo entrega `getAuthenticationType()` y `getCryptoObject()` asociado a la transacción criptográfica.
* **Limitación documental:** El contrato público de `BiometricPrompt` **no** vincula criptográficamente el resultado de autenticación ni el `CryptoObject` a una operación de usuario específica mostrada en pantalla (por ejemplo, una ventana o efecto MED concreto) más allá de lo que la propia app decida cifrar/firmar posteriormente en su callback. Tampoco certifica por sí mismo que la operación autorizada se haya ejecutado ni su resultado efectivo.

##### D. Limitaciones de disponibilidad del dispositivo

* **Documento [F1, *Check that biometric authentication is available*; F4]:** `BiometricManager.canAuthenticate(...)` devuelve estados que incluyen: `BIOMETRIC_SUCCESS`, `BIOMETRIC_ERROR_NO_HARDWARE`, `BIOMETRIC_ERROR_HW_UNAVAILABLE`, `BIOMETRIC_ERROR_NONE_ENROLLED`, además de `BIOMETRIC_ERROR_UNSUPPORTED` (combinación de autenticadores no soportada por el dispositivo) y `BIOMETRIC_STATUS_UNKNOWN` (añadidos en `androidx.biometric:1.1.0-alpha02`).
* **Documento [F1, *Declare the types of authentication*]:** Para usar un autenticador, el usuario debe haber creado previamente un PIN, patrón o contraseña.
* **Documento [F6, *Customization*]:** Si el dispositivo soporta múltiples biometrías, `BiometricPrompt` debe preferir Clase 3 salvo que el usuario lo anule explícitamente en ajustes (mostrando advertencia de riesgo).
* **Documento [F7, *Biometric classes*]:** Las modalidades Clase 3 tienen límite de hasta 72 h antes de exigir autenticación primaria; Clase 2 hasta 24 h (o 4 h de inactividad / 3 intentos fallidos).
* **Limitación documental:** Ninguna documentación pública de Android especifica qué sensores concretos, en qué clase (3/2/1), con qué `canAuthenticate()` o con qué configuración de *Identity Check* opera una unidad específica **POCO X7 Pro con Android 16 / HyperOS 3**.

---

#### 3. Distinción explícita: documento vs. inferencia

* **Documentado (verificado en fuentes F1–F7):**
  * `BiometricPrompt` es un diálogo del sistema que distingue `BIOMETRIC_STRONG`, `BIOMETRIC_WEAK`, `DEVICE_CREDENTIAL` e `IDENTITY_CHECK` (API 36).
  * `setConfirmationRequired(false)` es un *hint* anulable por el sistema según ajustes del usuario.
  * `getAuthenticationType()` solo distingue biométrico vs. credencial de dispositivo.
  * Solo `BIOMETRIC_STRONG` y `DEVICE_CREDENTIAL` integran con Android Keystore; `BIOMETRIC_WEAK` no.
  * Las tasas FAR/SAR de Clase 3 y Clase 2 son distintas de cero.
  * Las claves con validez temporal permiten múltiples operaciones tras una sola autenticación.
* **Inferencia (separada de lo documental):**
  * *Inferencia de alcance:* A partir de la separación entre `BiometricPrompt` (evento de autenticación/desbloqueo de clave) y la lógica de la app, autenticar al usuario mediante `BiometricPrompt` **no equivale por sí solo** a demostrar qué operación exacta revisó el propietario ni a garantizar su efecto posterior en el sistema.
  * *Lo que NO se infiere:* No se infiere la clase biométrica real (3 vs. 2 vs. 1), el comportamiento de HyperOS 3 sobre `BiometricPrompt`/`IDENTITY_CHECK`, la presencia de StrongBox ni la disponibilidad en el POCO X7 Pro reportado.

---

#### 4. Qué queda sin acreditar (evidencia faltante)

Para reconocer una **decisión específica del propietario** sobre una operación/ventana exacta, el contrato público de `BiometricPrompt` deja sin acreditar:

1. **Identidad del propietario humano (vs. titular de credencial):** No distingue entre el propietario y otra persona con PIN/patrón, biometría enrolada adicional o presentación dentro de márgenes FAR/SAR.
2. **Estado y clase real en el dispositivo objetivo (POCO X7 Pro / Android 16 / HyperOS 3):** Qué autenticadores están presentes, enrolados y clasificados como Clase 3 vs. Clase 2 vs. Clase 1, y si existen desviaciones OEM sobre el contrato AOSP/CDD (texto exacto de `7.3.10` en Android 16 CDD: **UNKNOWN** en esta consulta).
3. **Vinculación entre confirmación humana y operación exacta:** El contrato no prueba que el contenido presentado en el prompt corresponda de forma íntegra y verificable a la operación/ventana concreta que luego se ejecuta, ni evita reutilización de una autorización dentro de una ventana temporal (`VALIDITY_DURATION_SECONDS`).
4. **Raíz de autoridad y estado del entorno en el momento de uso:** El contrato público no acredita por sí solo la integridad previa del proceso llamante ni del entorno de ejecución del OS frente a compromisos ocurridos antes o durante la creación de claves.
5. **Resultado efectivo de la operación:** Un `onAuthenticationSucceeded` únicamente notifica autenticación exitosa (o desbloqueo del `CryptoObject`); no acredita ejecución ni resultado efectivo de una operación externa o protegida.

**Conclusión documental:** Con base únicamente en la documentación pública de `BiometricPrompt`, **NO** queda acreditado que una confirmación local estándar equivalga a una autorización verificable de una decisión específica del propietario para una ventana MED. Estado mantenido: `M0 INCOMPLETE` · `authorization NOT_EVALUATED` · `protected effects STOP` · `R3/O0 BLOCKING/UNKNOWN`.

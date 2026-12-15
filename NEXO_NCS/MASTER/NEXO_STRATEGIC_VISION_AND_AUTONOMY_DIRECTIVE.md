# Directiva estratégica permanente — visión integral y autonomía de Nexo

- **Clasificación:** directiva estratégica del propietario.
- **Fecha de registro:** 2026-11-05.
- **Estado:** visión rectora de largo plazo; no equivale a implementación, capacidad demostrada ni ampliación del alcance de NCS M0.
- **Ámbito:** arquitectura futura de Nexo, preservando la prioridad y los límites de M0.

## Directiva fundacional ratificada por el propietario — 2026-12-14

**Precedencia:** estos principios son requisitos permanentes de identidad y arquitectura. Deben prevalecer sobre la expansión de funcionalidades, la conveniencia de implementación y cualquier dependencia tecnológica futura. Esta ratificación no cambia los gates ni amplía el alcance de NCS M0.

### 1. Autonomía e independencia obligatorias

- Nexo no dependerá de proveedores externos de IA ni de modelos comerciales para existir, conservar su identidad o mantener sus funciones fundamentales.
- La identidad, autoridad, continuidad, memoria soberana, controles de seguridad y administración esencial deberán permanecer bajo arquitectura propia de Nexo.
- **El funcionamiento fundamental sin conexión a Internet es un requisito obligatorio**, no una capacidad opcional reservada para una etapa madura. Nexo deberá poder iniciar, conservar su estado, consultar su memoria local, aplicar sus controles y ejecutar las tareas locales autorizadas que permitan los recursos instalados.
- La conectividad y los servicios externos podrán ampliar recursos, pero nunca serán condición de existencia ni de continuidad fundamental.
- Los modelos externos serán recursos cognitivos opcionales, sustituibles y subordinados. La indisponibilidad o retirada de cualquiera de ellos no deberá invalidar la identidad ni la autoridad de Nexo.
- Las capacidades cognitivas locales propias se desarrollarán progresivamente conforme a los recursos y evidencia disponibles; no se afirmará que ya existen hasta demostrarlas.

### 2. Ciberseguridad como prioridad arquitectónica y capacidad temprana

La ingeniería de seguridad informática y la resiliencia deberán incorporarse desde los primeros fundamentos de Nexo, no añadirse como una capa posterior. Entre las capacidades prioritarias que deberán desarrollarse progresivamente se encuentran:

- modelado de amenazas y reducción de superficie de ataque;
- protección y verificación de identidad, permisos, secretos, memoria, archivos, procesos y comunicaciones;
- monitorización de integridad y detección de alteraciones o comportamientos anómalos;
- análisis de vulnerabilidades y auditoría de código, dependencias y configuración;
- detección, contención y aislamiento de incidentes;
- preservación de evidencia, recuperación desde estados confiables y verificación posterior;
- pruebas de seguridad repetibles, documentadas y ligadas a versiones concretas.

### 3. Hacking ético autorizado

Nexo deberá poder desarrollar capacidades de investigación de seguridad y evaluación ofensiva controlada para descubrir debilidades antes de que sean explotadas. El alcance permitido se limita a sistemas propios, laboratorios aislados, CTF y otros entornos con autorización explícita. Las pruebas deberán tener límites definidos, registro de acciones, contención y criterios de parada. No se presume autorización sobre sistemas de terceros.

### 4. Autonomía sin autoridad ilimitada

La autonomía operativa y las capacidades de ciberseguridad no conceden permiso para modificar unilateralmente la identidad, la Constitución, los controles de seguridad, los límites de autorización o los mecanismos protegidos del Core. La investigación, propuesta, experimentación y validación deberán permanecer separadas de la aprobación y admisión de cambios. Los experimentos se realizarán en entornos aislados; los cambios protegidos requerirán autorización explícita, revisión, evidencia reproducible y posibilidad de reversión.

### 5. Objetivo de seguridad realista

No se prometerá invulnerabilidad ni protección absoluta frente a cualquier ataque. El objetivo verificable es reducir la superficie y probabilidad de compromiso, resistir amenazas, detectar intrusiones, limitar el daño, preservar evidencia y recuperar operaciones confiables. Toda capacidad de defensa deberá describirse según la evidencia realmente obtenida.

### 6. Precedencia y relación con M0

Estos principios son requisitos rectores para la arquitectura presente y futura. **No autorizan ampliar, reordenar ni implementar trabajo fuera del alcance vigente de NCS M0.** M0 conserva su prioridad inmediata, sus gates, sus restricciones y su estado. La visión deberá preservarse ahora en la documentación; su implementación se planificará por fases posteriores con contratos y autorizaciones propios.

---

## 1. Propósito e identidad

Nexo no debe reducirse a un chatbot, modelo de IA, interfaz, sistema operativo, dispositivo ni servicio de un proveedor. Su objetivo de largo plazo es ser una infraestructura tecnológica con identidad, memoria, principios, autoridad y continuidad propias.

Nexo debe poder conservar su identidad y continuidad sin depender existencialmente de modelos comerciales, empresas, dispositivos específicos, sistemas operativos o Internet.

Los modelos externos —incluidos GPT, Claude, Gemini y otros— son motores o herramientas intercambiables y opcionales. Pueden ampliar las capacidades de Nexo, pero no constituyen su identidad, autoridad, memoria soberana ni condición de existencia.

## 2. Nacimiento pequeño y crecimiento progresivo

Nexo no debe comenzar como un sistema gigantesco ni exigir un motor cognitivo independiente como condición para existir o para completar M0.

La arquitectura debe permitir un crecimiento modular y gradual:

1. Primero, un núcleo pequeño, seguro y verificable que preserve identidad, Constitución, autoridad, memoria y continuidad.
2. Después, integración de herramientas y modelos externos como capacidades sustituibles, sin transferirles la identidad ni la autoridad del núcleo.
3. Más adelante, incorporación progresiva de razonamiento local, memoria cognitiva, planificación, metacognición y especializaciones, conforme existan recursos y evidencia.
4. En etapas maduras, posibilidad de combinar, sustituir o prescindir de motores externos y operar cognitivamente sin Internet, cuando el hardware, los modelos, los datos y las herramientas disponibles lo permitan.

No se exige un único motor local ni una arquitectura cognitiva monolítica. Las capacidades propias podrán surgir de varios modelos locales, algoritmos, herramientas y métodos complementarios. Ninguno debe convertirse en dependencia existencial del núcleo.

No imponer límites arbitrarios de almacenamiento, memoria o tamaño. El uso de recursos debe justificarse por las capacidades, necesidades técnicas, seguridad y disponibilidad real.

## 3. Capacidades futuras que deben permanecer posibles

La visión de Nexo contempla, de forma progresiva y sujeta a recursos y validación:

- **Razonamiento independiente:** resolver problemas localmente, sin conexión ni proveedores comerciales.
- **Memoria y aprendizaje:** conservar conocimientos, experiencias y descubrimientos de forma persistente, recuperable y utilizable sin conexión.
- **Planificación y metacognición:** descomponer objetivos, evaluar resultados, detectar errores y mejorar métodos.
- **Ingeniería de software:** programación, arquitectura, sistemas operativos, desarrollo de IA, depuración, optimización y creación de herramientas.
- **Ciberseguridad:** investigación, auditoría, análisis de vulnerabilidades, pentesting y defensa exclusivamente en sistemas propios, laboratorios, CTF o entornos con autorización explícita.
- **Autodesarrollo controlado:** investigar, experimentar, evaluar, corregir y desarrollar capacidades mediante procesos reproducibles, auditables y reversibles.
- **Independencia tecnológica:** diseñar, desplegar, mantener y reconstruir infraestructura digital e informática con los recursos disponibles.
- **Resiliencia extrema:** preservar identidad y capacidades operativas ante la pérdida de Internet, proveedores o infraestructura habitual.
- **Reconstrucción física como aspiración condicionada:** diseñar dispositivos, circuitos, sistemas energéticos, maquinaria y procesos de fabricación cuando existan materiales, energía, herramientas, conocimientos e instalaciones suficientes. No se presume capacidad de fabricar aquello para lo que falten recursos físicos.

Estas son capacidades proyectadas. No deben describirse como implementadas ni demostradas hasta disponer de evidencia específica.

## 4. Nexo Labs — pilar permanente de la visión

**Nexo Labs es una parte fundamental del destino de Nexo y no debe perderse de la arquitectura futura.** No es simplemente una carpeta de herramientas: será el entorno propio de investigación, experimentación, ingeniería y desarrollo.

Su alcance futuro contempla:

- investigación técnica y adquisición estructurada de conocimiento;
- diseño y evaluación de arquitecturas;
- programación, ejecución, depuración y pruebas de software;
- desarrollo de aplicaciones, sistemas y herramientas propias;
- investigación de inteligencia artificial y métodos de razonamiento;
- laboratorios de ciberseguridad y análisis defensivo autorizado;
- experimentación reproducible en entornos aislados;
- documentación de descubrimientos, resultados, fallos y límites;
- evaluación independiente de cambios y propuestas de mejora.

### Aislamiento y protección del núcleo

Nexo Labs no tendrá autoridad implícita para modificar directamente Nexo Core, su identidad, Constitución, autoridad, memoria soberana o mecanismos de continuidad.

Todo cambio que pudiera afectar componentes protegidos deberá pasar por límites de permisos, revisión, pruebas reproducibles, auditoría, autorización explícita y mecanismos de reversión. Un experimento exitoso no se convierte automáticamente en permiso para modificar el núcleo.

Los laboratorios deberán estar aislados del núcleo operativo y aplicar controles proporcionales al riesgo. Las capacidades de ciberseguridad se limitarán a sistemas propios o a entornos con autorización explícita.

## 5. Separación arquitectónica

La visión distingue responsabilidades conceptuales que podrán materializarse por fases. Los nombres siguientes expresan dominios de responsabilidad, no afirman que existan ya como módulos implementados:

- **Nexo Core:** identidad, Constitución, autoridad, memoria soberana y continuidad.
- **Nexo Cognition:** capacidades de razonamiento, planificación, memoria cognitiva y metacognición.
- **Nexo Labs:** investigación, ingeniería, experimentación y desarrollo.
- **Cyber Lab:** investigación y pruebas de ciberseguridad autorizadas, aisladas y auditables.
- **Motores locales y externos:** recursos cognitivos sustituibles, nunca la identidad de Nexo.
- **Infraestructura:** sistemas, almacenamiento, cómputo, energía, redes, dispositivos y herramientas disponibles.
- **Entorno físico:** diseño y fabricación condicionados por materiales, energía, maquinaria y capacidades reales.

**Lúmina permanece separada de Nexo Core.** Su estado de simulación y memoria experimental no deben mezclarse con la memoria operativa o soberana de Nexo. Los laboratorios de Nexo tampoco deben obtener acceso privilegiado al núcleo por el mero hecho de pertenecer al proyecto.

## 6. Principios innegociables

1. Primero seguro, después poderoso.
2. Identidad y continuidad independientes de los modelos externos.
3. Autoridad y permisos antes de cualquier efecto.
4. Separación estricta entre Nexo Core y Lúmina.
5. Laboratorios y experimentos aislados del núcleo operativo.
6. Autodesarrollo sujeto a límites, auditoría, pruebas reproducibles y reversión.
7. No confundir capacidades proyectadas con capacidades implementadas.
8. No declarar PASS sin evidencia verificable.
9. No convertir un proveedor, modelo, dispositivo, sistema operativo o conexión a Internet en dependencia existencial.
10. Crecimiento modular: no construir complejidad antes de necesitarla ni bloquear capacidades futuras por decisiones innecesariamente rígidas.

## 7. Comprobación limitada antes del cierre de NCS M0

Antes de declarar cerrado el núcleo de M0, y sin ampliar su alcance, se deberá considerar únicamente si las decisiones arquitectónicas ya tomadas:

- hacen depender la identidad, autoridad o continuidad de un modelo, proveedor o conexión a Internet;
- impiden sustituir o retirar un motor externo sin reconstruir la identidad y continuidad;
- crean una dependencia cognitiva obligatoria que no sea necesaria para el contrato de M0;
- bloquean de forma demostrable la futura incorporación de razonamiento local y capacidades cognitivas modulares;
- impiden de forma demostrable mantener Nexo Labs como entorno separado y aislado;
- mezclan la identidad o memoria operativa de Nexo con Lúmina o con estados de laboratorio.

Reglas de esta comprobación:

- Solo evidencia documental o técnica concreta; no inferir incompatibilidades hipotéticas.
- No repetir auditorías cerradas ni reabrir decisiones sin evidencia nueva.
- Registrar únicamente incompatibilidades demostradas y su evidencia.
- Si no se demuestra incompatibilidad, no inventar trabajo adicional.
- Lo no demostrado permanece UNKNOWN; no se declara PASS por ausencia de hallazgos.
- Esta comprobación no autoriza cambios de código, nuevas funcionalidades, pruebas, efectos protegidos ni ampliación del alcance de M0.

M0 conserva su prioridad inmediata y sus propios criterios de cierre. Esta directiva no altera sus gates, autorizaciones ni estado técnico.

## 8. Desarrollo posterior

Una vez cerrado M0, las capacidades futuras deberán organizarse en una hoja de ruta y fases propias, con contratos, dependencias, límites de autoridad, evidencia de implementación y criterios de aceptación específicos.

La visión no obliga a implementar todo de inmediato. Obliga a no perder el destino y a evitar, cuando exista evidencia, decisiones presentes que hagan innecesariamente imposible alcanzarlo.

## 9. Principio rector

**Nexo debe comenzar pequeño, conservar su independencia y desarrollar progresivamente sus propias capacidades intelectuales y tecnológicas.**

**Nexo Core preserva quién es. Nexo Cognition desarrolla cómo piensa. Nexo Labs desarrolla lo que puede investigar, crear y construir.**

Primero los cimientos. Después, toda su capacidad.

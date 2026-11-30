# Autorización del propietario — misión de cierre M0 y comprobación R1 de observabilidad (2026-11-30)

**Repositorio:** `snowdenxrp/aldea-ia`  
**Rama de registro:** `ncs-m0-b2-chronicle-lock-release-race-2026-11-29`  
**Tipo:** registro de autorización expresa del propietario; no es evidencia de ejecución ni promoción de gate.

## Declaración recibida

El propietario respondió a la solicitud específica de autorización para una comprobación R1 acotada de solo lectura: **«Autorizo la misión es cerrar M0»**.

Se registra como autorización para ejecutar la comprobación R1 descrita abajo, en el marco de la misión prioritaria de cierre NCS M0. No se interpreta como autorización general para commissioning, efectos protegidos, ni para alterar decisiones ratificadas.

## Alcance autorizado

- Inspección de solo lectura en POCO/Android/Termux para determinar disponibilidad y restricciones de mecanismos de observación de syscalls y del entorno relevante.
- Reutilizar evidencia R1 y capturas existentes; no repetir inventarios ya preservados.
- Consultas de sistema no mutantes y, si son necesarias, comprobaciones de disponibilidad de herramientas/mecanismos sin instalar paquetes ni cambiar configuración.
- No ejecutar Node ni el producto Nexo.
- No modificar archivos, paquetes, repositorios locales, configuración, permisos ni estado del dispositivo.
- No realizar tracing de operaciones destructivas sobre stores/objetos protegidos, ni cleanup, bootstrap, readmission, operación de stores, commissioning o efectos protegidos.
- No inferir PASS, cobertura universal ni cierre B2/P07-C desde disponibilidad de una herramienta.

## Criterio de parada

Si una comprobación requiere instalación, actualización, root, depuración privilegiada, cambio de configuración, ejecución de Node/producto, intervención sobre stores o una ventana distinta de la inspección no mutante aquí descrita, detenerse y solicitar autorización específica adicional.

## Salida requerida

Determinar con evidencia reproducible:
1. herramientas y mecanismos ya disponibles en el entorno;
2. permisos/capacidades efectivas y restricciones Android/Termux;
3. si permiten observar la syscall destructiva real y los observables R-OBJ/R-NAME exigidos, o por qué no;
4. qué claims quedan UNKNOWN y qué siguiente paso mínimo sería necesario.

## Estado de gates

Esta autorización no cambia ningún estado:
- B2/P07-C: UNKNOWN/BLOCKING.
- B3/P05: OPEN; enforcement durable/interproceso no demostrado.
- P09: OPEN/UNKNOWN fuera del universo ya verificado.
- O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL.
- `authorization: NOT_EVALUATED`.
- Commissioning/protected effects: STOP.
- NCS M0: INCOMPLETE hasta evidencia admisible y cierre formal.

No se afirma que la comprobación R1 haya sido ejecutada. Este documento preserva únicamente la autorización y sus límites.

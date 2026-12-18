# 06 — B2/B3 oracle specification (sin seleccionar mecanismo)
Separaciones: R-OBJ≠R-NAME, APP-OWNER≠token, objeto≠nombre, check≠destructiva/TOCTOU, muerte≠reinicio≠fs recovery≠power-loss, process-local≠durable, ausencia lock≠AVAILABLE, cooperativo≠RAW mismo-UID≠privilegiado≠unclassifiable. Detalle A-15, GM02 fragmento 03.
| Criterio | Invariante | Escenario | Evidencia observable | Fallo |
|---|---|---|---|---|
| R-OBJ | objeto destruido = validado | swap entre check y rm | identidad dev/ino/nlink antes/después | se destruye sustituto |
| R-NAME/C3-G2 | nombre protegido no desplazado ni nlink cambiado aunque se restaure | rename temporal | historial nombre/nlink | desplazamiento sin registro |
| APP-OWNER | lifecycle atribuido al rol, no token | token copiado/reusado | atribución independiente | token basta |
| Sucesor | release de A nunca destruye lock legítimo de B | retry α/β/γ con barrera | lock B intacto + identidad | B destruido |
| B3 BLOCKED durable | tras muerte propietario, proceso independiente descubre BLOCKED | kill en cortes R0–R12 | lectura independiente post-crash | ausencia leída AVAILABLE |
| O6/G5 | salida BLOCKED solo expediente+decisión manual | intento reapertura automática | registro decisión | reapertura sin propietario |
| D4 | residuos ambiguos retenidos M0, sin TTL | residuo ambiguo + tiempo | retención | purga automática |
| O1–O9/C3-G2 | por obligación matriz 44559bd8 | adversariales A/C | por fila | ninguna O PASS hoy |
Qué no concluir: oráculo estático no prueba R1/power-loss; CI en un SHA no prueba otro; ausencia no prueba AVAILABLE.

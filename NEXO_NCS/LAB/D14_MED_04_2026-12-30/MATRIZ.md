# Matriz provisional de aceptación D14-OP

Los identificadores A01–G04 se conservan de la matriz maestra de la conversación. No son gates. Fuentes por ID en [FUENTES](FUENTES.md). DOCUMENTED identifica documento o mapa, ABSTRACT una propiedad del modelo, CONDITIONAL una conclusión dependiente de premisas; UNKNOWN integrado significa que no existe evidencia suficiente para declarar aceptación del sistema real. NOT-RUN identifica validación pendiente. Las celdas no transfieren resultados entre SHA.

| ID | Obligación | Evidencia conservada | Límite de aceptación integrada |
|---|---|---|---|
| A01 | Identificar dimensiones ratificadas | P; H2, DOCUMENTED | 10 máximos iniciales, alcance exacto; extras no ratificados por P |
| A02 | Consumo confirmado anterior | A §Protocolo, C §Resultados; DeepSeek C1 | Inventario completo y vigente, deuda antigua real UNKNOWN |
| A03 | Obligaciones anteriores pendientes | A, C, V; modelo de retención | No omitir ni duplicar obligaciones; legado real UNKNOWN |
| A04 | Costes de contabilidad y persistencia | C excluye índices y motor; E §4 ilustra 512 bytes; Grok P8 | Control, temporales, residuos y envolventes transitorias UNKNOWN |
| B01 | Reserva antes de admitir | A y C; presupuesto lógico | H1 control antes de HOLD; si no cabe, STOP; UNKNOWN integrado |
| B02 | Máximo coste de transiciones futuras | SIZE, A, C; ABSTRACT/CONDITIONAL | Cota de todas las ramas autorizadas y control antes/cierre |
| B03 | Finitud de repeticiones | A; DeepSeek C6, E04-C | No se deduce de 77 estados; cota de consumo/obligaciones UNKNOWN |
| B04 | Conservar reserva en espera e interrupción | A, C, R, V | Reapertura de maqueta, no durabilidad física/R1 |
| C01 | Autoridad efectiva común | G, M, A; premisa | Independencia y autoridad en destino UNKNOWN |
| C02 | Revisión vigente verificable | A, G, B; B3 | Frescura/identidad de G y X; ausencia dudosa STOP |
| C03 | Asignación exclusiva | C y M; escenarios acotados | Todos los escritores reales y consumo indivisible UNKNOWN |
| C04 | Cobertura de escritores | G inventario y F | P01-G/P09/custodia independiente; inventario no demuestra cobertura |
| D01 | Publicar cambio + consumo | A, C, E | Transacción en maqueta; JSON separados no acreditan composición |
| D02 | Recibo verificable | C, V, C13 | Identidad, origen, fase y conservación en productor UNKNOWN |
| D03 | Diferenciar API y persistencia | C13, A, E; recibos acotados | Evidencia independiente y del SHA integrado; R3 UNKNOWN |
| D04 | Retener obligaciones con publicación incierta | A, C, C13 | Conservar hechos conocidos sin consumir nuevamente; integrado UNKNOWN |
| E01 | Cancelación no libera | M L35–41 y C | Trabajo ya emitido sigue acotado; no asumir fin físico |
| E02 | Liberación ambigua retiene | A, C, M, O | Sin descuento ni readmisión ante duda; R1 UNKNOWN |
| E03 | Incertidumbre bloquea nuevas asignaciones | A, M, C | Intercalaciones y vigencia real UNKNOWN |
| E04 | Incertidumbre bloquea nuevo consumo afectado aunque esté reservado | DeepSeek C4/E04-D, Claude G1/G3/G4, M | Distinguir orden emitida y no emitida; evidencia de suficiencia vigente UNKNOWN |
| F01 | Obligaciones sobreviven interrupción | C/R/V; cortes de proceso | No prueba power loss/anti-rollback en R1 |
| F02 | Ausencia no readmite | O L29–54, A, B, G | Regla DOCUMENTED, exigibilidad B3 UNKNOWN |
| F03 | Liberar tras cierre acreditado | A, M, G, Claude CE/CA/CC/CD | Distinguir cierre normal, incertidumbre y coordinación final |
| F04 | Recuperación conforme O6 | O L29–54 y N; DOCUMENTED | No reclasificación automática; requiere propietario por incidente |
| G01 | Evidencia atribuible a transición | R/V, C13, Qwen D14-EVID | Origen y alcance de evidencia en producto UNKNOWN |
| G02 | Acreditar premisas R1 | G, E, F delimitan brechas | UNKNOWN; no extrapolar Linux al POCO |
| G03 | Observador independiente cuando se exige | A TH-01 B/O0; adjudicaciones previas | R3 BLOCKING/UNKNOWN; control O0-C3 sin acreditar |
| G04 | Validación del candidato integrado | H y RC, CAN, C13 con SHA distintos | NOT-RUN; preservar cobertura y recibos, D16 pendiente |

### Correspondencia de las 14 obligaciones de Claude

Los IDs de esta tabla son los O1–O14 del informe consultivo; no confundir con las decisiones canónicas O1–O9 de Nexo, particularmente O6. Todas quedan subordinadas a las 28 filas.

| Claude | Descripción | Filas maestras | Evidencia existente |
|---|---|---|---|
| O1 | Identidades y estados comunes | C01 C02 D02 | A/G; condicional |
| O2 | Extinción de capacidades | C04 E01 F03 | M/F; modelo condicionado |
| O3 | Conservación de obligaciones en relevo | A02 A03 E02 F03 | A/C/M; exactitud en maqueta |
| O4 | Residuo y repeticiones cubiertos | A03 B02 B03 E01 | SIZE/A/C; alcance conocido |
| O5 | Costes de control/observación | A04 B01 B02 G01 | G/E/C; cobertura restante UNKNOWN |
| O6 | Envolvente conjunta e intermedios | A04 B02 D01 | C/E; costes físicos fuera |
| O7 | Autorización y vigencia al emitir | C01 C02 C03 D01 E04 | A/M/G; integración UNKNOWN |
| O8 | CE, CA, CC, CD | E01 E02 F01 F03 | M/A/B y Claude; formulación analítica |
| O9 | Invalidación común | C02 D04 E03 E04 G01 | E04/DeepSeek y Qwen; UNKNOWN integrado |
| O10 | Presupuesto antes de HOLD | A04 B01 F02 | A L29, M L18, G L38–44; H1 abierto |
| O11 | Preservación en transiciones | B02 D01 D04 E04 | M y C, no sistema compuesto |
| O12 | Acreditación sin circularidad | B01 F03 F04 G01 | Claude; hipótesis condicionadas |
| O13 | Correspondencia con límites | A01 A04 G02 | H2 DOCUMENTED; aceptación experimental pendiente |
| O14 | Cota trabajo emitido tras STOP | B02 B04 E01 E02 E04 | M L29–41, C y Claude; UNKNOWN real |

Las premisas P1–P10 de DeepSeek se trazan así: P1 B02/D01/G01; P2 A02/A03; P3 A01; P4 A02/B01/C02; P5 B02/D01/D04; P6 E01/E02/F03; P7 C01/C02/C03/C04/D01; P8 A01/A04/B02/D01; P9 A04/B02; P10 B03/E03/E04/F02/F04. La evidencia y la clasificación se anotan por proposición, no por número de revisores. Ninguna fila permite PASS integrado.

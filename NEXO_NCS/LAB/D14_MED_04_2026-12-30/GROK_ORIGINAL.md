# D14-ARITH-01 — Aritmética conservadora de suficiencia

Revisión consultiva única. Matemática abstracta. Ejemplos sintéticos.

| Estado que esta revisión no altera | Valor |
|---|---|
| M0 | INCOMPLETE |
| D14-OP | UNKNOWN |
| Authorization | NOT_EVALUATED |
| Protected effects | STOP |
| PASS integrado | No declarado |

El esquema inductivo quedó fuera de alcance: ya fue revisado por otra parte. Aquí no se rehace.

No hay evidencia en este encargo sobre una implementación concreta. Nada de lo que sigue afirma un defecto de Nexo. Las condiciones son del modelo abstracto.

---

## 1. Premisas matemáticas

### 1.1 Objeto

Sea D un conjunto finito de dimensiones. Para cada d ∈ D el predicado de aceptación propuesto es

```text
S(d) := U(d) + Q(d) + R(d) + K(d)  ≤  L(d)
```

| Símbolo | Papel en el modelo | Lado |
|---|---|---|
| U(d) | Consumo confirmado | Costo |
| Q(d) | Cota de obligaciones inciertas adicionales | Costo (cota, no estimación) |
| R(d) | Reservas pendientes | Costo (retención, no permiso) |
| K(d) | Costes de cierre no contabilizados | Costo |
| L(d) | Límite aplicable | Tope |

La aceptación es por dimensión. Un resultado vectorial exige el predicado en cada d. No hay suma entre dimensiones distintas.

### 1.2 Dónde viven los números

Cada término de una misma d toma valores en el semianillo ordenado extendido

```text
ℝ≥0 ∪ {+∞}
```

con la aritmética habitual y las convenciones x + ∞ = ∞, x · ∞ = ∞ si x > 0, y 0 · ∞ dejado sin definir (no se usa).

Para una comprobación verificable los valores que entran al fallo o al pase tienen que ser finitos y estar representados en un subconjunto calculable. El portador previsto es ℚ≥0 (en la práctica, enteros de una unidad mínima) o un flotante acompañado de redondeo dirigido registrado. Un real «a ojo» no es un testigo.

Tres estados, y no son intercambiables:

| Estado | Significado | Puede entrar a la suma como número |
|---|---|---|
| ACOTADO | Existe cota finita acreditada del lado correcto | Sí |
| NO_ACOTADO | Está acreditado que no hay cota finita (+∞) | Solo como +∞, y entonces la desigualdad falla si L es finito |
| UNKNOWN | No hay valor ni cota acreditada | No. La comparación es UNKNOWN |

UNKNOWN no es 0. +∞ no es un número grande sustituto. 0 solo entra si el cero está acreditado.

### 1.3 Dimensión y unidad

La suma y el orden ≤ solo están definidos entre cantidades de la misma dimensión Δ_d y la misma unidad, o ya reducidas a ella.

```text
[U(d)] = [Q(d)] = [R(d)] = [K(d)] = [L(d)] = Δ_d
```

Bytes no se suman con tokens, ni segundos con unidades monetarias. Una norma escalar que mezcle dimensiones es otro modelo: exige su propia envolvente acreditada y no se deduce de la suma componente a componente.

### 1.4 No negatividad

U, Q, R, K, L ≥ 0, y +∞ solo en el sentido de la sección 1.2. La no negatividad es la hipótesis que hace monótona la suma: omitir un sumando no negativo nunca aumenta S; añadir un cargo no puede hacer decrecer una cota superior correcta.

Un saldo contable con signo no es un R del modelo. Un crédito no cancela un costo no acreditado.

### 1.5 Categorías y doble conteo

Los cuatro sumandos son una partición lógica de cargos, no cuatro nombres del mismo cargo.

Si las familias de cargos pueden solaparse y la masa μ es no negativa, la suma sigue siendo envolvente superior:

```text
μ(⋃ i A_i) ≤ ∑ i μ(A_i)
```

Eso conserva el lado seguro y afloja el test. Restar un solape solo es válido si se resta una cota inferior acreditada de la intersección. Sin esa cota, restar es UNKNOWN o está prohibido: puede convertir un incumplimiento real en un pase.

### 1.6 Q es un supremo, no una media

Sobre un conjunto acreditado de escenarios Ω,

```text
Q(d) ≥ sup { q(d, ω) : ω ∈ Ω }
```

Una media, una mediana o un valor «típico» no cumplen esa fórmula. Una cota probabilista (cuantil, VaR) no es suficiencia determinista: el residuo de probabilidad tiene que quedar escrito como otra afirmación, no como este predicado.

### 1.7 K y el cero por defecto

K ≥ 0. K = 0 solo con certificado de ausencia de costes de cierre. La ausencia de asiento no es ese certificado.

### 1.8 R no es autorización y no es L

La reserva contable cuenta en el lado izquierdo. No sustituye a L ni a una autorización vigente.

Si el tope que de verdad obliga es el mínimo de varias restricciones (política, autorización vigente, otros topes de la misma unidad), entonces

```text
L_aplicable = min { topes de la misma unidad }
```

y la cifra que entra al test tiene que ser una cota inferior de ese mínimo. Usar un saldo de reserva como si fuera ese mínimo cambia de categoría el símbolo.

### 1.9 Costes no aditivos

Si el costo real es φ de varios cargos y φ no es la suma (exclusión mutua, tramos, máximos, compartición), hace falta una envolvente E acreditada con E ≥ φ, y E ocupa el lugar de la suma. La suma de términos ≥ 0 sigue siendo envolvente cuando la concurrencia es posible; el máximo solo lo es si la exclusión mutua está acreditada.

### 1.10 Qué significa «conservadora» y «verificable»

Conservadora, para la aceptación: si el procedimiento declara SUFICIENTE, entonces la desigualdad real se cumple en todos los escenarios acreditados. Los rechazos falsos están permitidos. Los pases falsos no.

Verificable: un tercero, con el expediente finito y sin leer la intención de quien midió, rehace la misma desigualdad y obtiene el mismo booleano.

Esta revisión demuestra condiciones suficientes para esa implicación, y que cada guarda es necesaria para que la implicación valga en todos los casos no negativos. No demuestra que un sistema concreto las cumpla.

---

## 2. Reglas de aritmética conservadora

Sea x un costo real (cualquier contribución a U, Q, R, K o a una conversión que los aumente) y ℓ el límite real aplicable.

**R1. Misma dimensión y misma unidad antes de operar.** Si no se puede exhibir la unidad común, el resultado es UNKNOWN. No hay coerción silenciosa entre dimensiones.

**R2. Cierre no negativo y finito para poder aceptar.** Cada costo entra por una cota superior finita ≥ 0. El límite entra por una cota inferior finita ≥ 0. Si un costo es +∞, no hay SUFICIENTE contra un L finito. Si un dato es UNKNOWN, el resultado es UNKNOWN. Prohibido mapear desconocido → 0.

**R3. Redondeo dirigido.**

```text
costo representado  x̂ ≥ x     (hacia +∞, o al cuanto superior)
límite representado ℓ̂ ≤ ℓ     (hacia 0, o al cuanto inferior)
```

Entonces, con sumas y productos por constantes ≥ 0 evaluados hacia arriba,

```text
x̂_U + x̂_Q + x̂_R + x̂_K ≤ ℓ̂    ⇒    U + Q + R + K ≤ L
```

El redondeo al más cercano no da esa implicación. El truncamiento de un costo tampoco. El desbordamiento de un costo se trata como fallo del test, no como saturación al máximo representable que luego se compara.

**R4. Una sola conversión, redondeada al final.** Si el factor α es racional exacto y acreditado (identidad de unidad incluida), se calcula la cantidad en ℚ y se aplica R3 una vez, al entrar en la desigualdad. Si α no es exacto, un costo solo puede usar una cota superior acreditada α_hi, y un límite que dependa de una conversión solo puede usar el lado que no lo agranda. Sin cota del lado correcto, la conversión es UNKNOWN.

Encadenar factores redondeados al más cercano en cada paso no preserva el sentido del error.

**R5. La unidad forma parte del certificado.** 10^3 y 2^10 no son la misma identidad aunque ambos se llamen «k». Un factor exacto de la unidad equivocada es una cuenta exacta de otra magnitud.

**R6. Q entra como supremo acreditado sobre Ω.** Ω tiene que estar dicho. Si Ω no está acreditado, Q es UNKNOWN aunque haya un número en una celda.

**R7. Solapes.** Sumar familias que se pisan es admisible (envolvente floja). Restar solo una cota inferior acreditada de la intersección. Dos nombres del mismo cargo no se suman como si fueran cargos distintos; eso no rompe la seguridad si se acepta solo al cumplir ≤, pero un alta posterior que «compense» el doble conteo restando sí puede romperla.

**R8. No cancelar términos que no son el mismo átomo.** En los reales, (R + U) − U = R. En un testigo de cotas eso solo vale si se cancela el mismo átomo acreditado. Restar una cantidad parecida, o restar una cota inferior de un costo distinto de una cota superior de una reserva, no es esa identidad.

En particular, una cota superior de reserva no es un límite. No se calcula «disponible» como R̂ − U y se lo trata como holgura contra L.

**R9. La resta para exhibir holgura no trunca.** El predicado es la comparación. max(L − S, 0) como entrada de un paso posterior borra el déficit. Una cadena de restas truncadas a cero no es equivalente a la suma de cotas superiores ≤ cota inferior del límite.

**R10. Reservas: solo álgebra compatible con el significado.**

| Operación | Válida si |
|---|---|
| Sumar retenciones de la misma unidad | Son altas distintas, o se acepta la envolvente floja |
| Escalar por n ∈ ℕ acreditado | n es un conteo, no una probabilidad; el producto se redondea hacia arriba |
| max(r_i) como envolvente | La exclusión mutua está acreditada y la lista está completa |
| Suma de alternativas no negativas | Siempre envolvente si la lista está completa; obligatoria si la exclusión no está acreditada |
| R negativo de un libro contable | No entra. Se mapea por una función explícita a un R ≥ 0 o a UNKNOWN |
| R(t_0) para un horizonte [t_0, t_1] | Solo con envolvente sup temporal acreditada; si no, el resultado queda condicionado al instante |

Multiplicar una reserva por una probabilidad y meter el producto en la desigualdad determinista viola R6.

**R11. Precisión numérica y precisión de medida no se compensan.** La medida aporta un intervalo o una cota, o UNKNOWN. El formato numérico solo transporta esa cota. Un flotante largo de una medición gruesa no añade exactitud. Las reglas escolares de cifras significativas no son una cota. Lo que importa para aceptar es el error absoluto dirigido frente a la holgura, no el error relativo: un error relativo pequeño sobre un U grande puede tragarse una holgura corta.

**R12. Testigo reproducible.** SUFICIENTE exige un expediente del que sale, sin elecciones ocultas, la desigualdad ya redondeada. Misma expresión, mismo sentido de redondeo, mismo resultado.

### Teorema (aceptación conservadora)

Hipótesis, para una d fija:

1. Los cinco términos están en la misma dimensión y la misma unidad.
2. U ≤ Û, q(ω) ≤ Q̂ para todo ω ∈ Ω, R ≤ R̂, K ≤ K̂, y ℓ̂ ≤ L, con todas esas cotas finitas y ≥ 0. Ω es el conjunto acreditado.
3. Û, Q̂, R̂, K̂ salen de esas cotas por sumas y por productos con constantes acreditadas ≥ 0, cada operación evaluada hacia arriba (o en ℚ exacto y redondeo final hacia arriba). ℓ̂ está evaluado hacia abajo.
4. Ningún término proviene de coerción de UNKNOWN, ni de restar un solape sin cota inferior de la intersección, ni de tratar una reserva como límite.

Entonces

```text
Û + Q̂ + R̂ + K̂ ≤ ℓ̂
    ⇒  ∀ω ∈ Ω,  U + q(ω) + R + K ≤ L
```

Motivo, sin reabrir el esquema inductivo ya revisado en otra parte: en ℝ≥0 la suma y el producto por una constante ≥ 0 son monótonos. Cada redondeo hacia arriba sustituye un valor por otro mayor o igual, así que la cifra final de costos es ≥ U + q(ω) + R + K. La cifra de límite es ≤ L. Una desigualdad entre esas dos cifras arrastra la desigualdad real.

El recíproco es falso. Hay rechazos falsos. Un rechazo por cota floja no prueba por sí solo que el caso real sea insuficiente: prueba que este testigo no alcanza para aceptar.

La condición es suficiente para aceptar. Cada guarda es necesaria para que la aceptación sea válida en todos los casos, porque al quitar una sola aparece un contramodelo finito (sección 3). No son la única sintaxis posible: enteros exactos sustituyen al flotante dirigido. Lo necesario es el sentido de la cota, no un formato concreto.

---

## 3. Ejemplos sintéticos

Todos inventados. Ninguno es una medición de un sistema.

### E1. Cuanto entero: rechazo falso, pase seguro

Cifras reales: U = 2.2, Q = 0, R = 1, K = 0.1, L = 3.4.
Suma real 3.3 ≤ 3.4. El caso sí alcanza.

Cuanto 1, costos hacia arriba, límite hacia abajo:
Û = 3, Q̂ = 0, R̂ = 1, K̂ = 1, ℓ̂ = 3.
Suma 5 ≤ 3 es falso. El test no acepta.

Eso es conservador. Perder este caso es el precio del cuanto, no un fallo de la regla.

### E2. Truncar el costo o subir el límite rompe el pase

Cifras reales: U = 1.6, Q = R = K = 0, L = 1.4.
1.6 ≤ 1.4 es falso.

Truncando el costo y subiendo el límite al entero: 1 ≤ 2, que pasaría. Ese pase es inválido.

Con R3: costo 2, límite 1, 2 ≤ 1, no acepta.

Misma lección con el límite solo: costo exacto 11, límite real 10.2. Subir el límite a 11 produce 11 ≤ 11, pase inválido. Bajarlo a 10 produce 11 ≤ 10, rechazo correcto.

### E3. Flotante binario64: el 1 que desaparece

Sea 2^53 = 9007199254740992, representable exacto. El siguiente representable es 2^53 + 2.

Cifras reales: U = 2^53, K = 1, Q = R = 0, L = 2^53.
Suma real 2^53 + 1 > L. No alcanza.

En binary64 al más cercano, 2^53 + 1 se evalúa como 2^53, y 2^53 ≤ 2^53 pasaría. Pase inválido: el costo K cayó por debajo de 1 ulp.

Con redondeo hacia arriba, 2^53 + 1 pasa a 2^53 + 2, que no es ≤ L. No acepta.

Con enteros exactos la suma es 9007199254740993 ≤ 9007199254740992, falso, y no hace falta modo de redondeo.

### E4. UNKNOWN no es cero

U = 5, Q = UNKNOWN, R = K = 0, L = 10.

Si se sustituye Q por 0, 5 ≤ 10 pasaría sin expediente sobre las obligaciones inciertas. Resultado correcto del modelo: UNKNOWN.

Si se sustituye Q por +∞, no se acepta. Eso es un rechazo por falta de cota, no una medición de déficit.

### E5. Identidad de unidad

Costo 1.5 MiB contra límite 1 600 000 B.

Factor exacto acreditado: 1 MiB = 1 048 576 B.
1.5 × 1 048 576 = 1 572 864 ≤ 1 600 000. Aceptación válida en enteros.

Usar 10^6 porque «mega» es mil veces mil:
1.5 × 1 000 000 = 1 500 000 ≤ 1 600 000 pasaría, pero 1 500 000 < 1 572 864. Se subestimó el costo en bytes. La aritmética es exacta y la unidad es la equivocada. R5 lo impide.

### E6. Factor no exacto

Costo 10 USD, límite 9.20 EUR, tipo real posible dentro de [0.90, 0.93] EUR/USD.

Costo real posible: 10 × 0.93 = 9.30 > 9.20. No alcanza en el peor caso acreditado.

Con el punto medio 0.915: 9.15 ≤ 9.20 pasaría. Inválido.
Con α_hi = 0.93: 9.30 ≤ 9.20 es falso. No acepta. Correcto para suficiencia determinista.

### E7. Solape restado de más

Masa real: parte solo-U = 3, solo-R = 3, intersección = 1. Total 7. L = 6. No alcanza.

Libros que duplican la intersección: informan U = 4 y R = 4. Suma bruta 8 ≤ 6, no acepta (flojo, seguro).

Si alguien resta un solape «de 4» sin cota inferior real de la intersección: 4 + 4 − 4 = 4 ≤ 6 pasaría. El solape real solo suma 1 de doble conteo, y 8 − 1 = 7 sigue por encima de 6. El pase es inválido.

Resta admisible: cota inferior acreditada de la intersección. Si esa cota es 0 porque no se sabe, se resta 0.

### E8. Exclusión no acreditada

Dos retenciones, 40 y 70. L = 100.

Si es seguro que solo una ocurrirá, max = 70 ≤ 100 y la envolvente ajustada vale.
Si pueden concurrir, 110 ≤ 100 es falso.
Si la exclusión es UNKNOWN, usar el máximo acepta un caso que puede incumplir. La envolvente conservadora de una lista completa es la suma. Si la lista puede estar incompleta, UNKNOWN.

### E9. La media no es Q

P(Q = 0) = 0.9, P(Q = 100) = 0.1, U = R = K = 0, L = 50.
E[Q] = 10 ≤ 50, pero el supremo es 100 ≰ 50.

Aceptar con la media declara SUFICIENTE un escenario acreditado que incumple. Si la política de verdad admite un 10 % de incumplimiento, esa frase es otra afirmación y no es el predicado ≤ de este modelo.

### E10. Cancelación entre símbolos distintos

R̂ = 100 (cota superior de una reserva), consumo confirmado U = 90, L = 20.

Interpretar «queda 100 − 90 = 10» y tratar 10 como si ya cupiera en el límite mezcla un techo de reserva con un saldo disponible. El predicado del modelo es 90 + 100 + Q + K contra L, no 10 contra L.

Cancelación que sí es una identidad: el mismo átomo de reserva, cota superior 100, y una liberación que es subconjunto suyo con cota inferior 90. Entonces el remanente de ese átomo es ≤ 10, y ese 10 es el nuevo R̂, que vuelve a sumarse con U, Q y K. No sustituye a L.

### E11. Saldo contable negativo

U = 10, apunte de reserva −5, L = 8.
10 + (−5) = 5 ≤ 8 pasaría, y el −5 es un crédito de libro, no una reserva del modelo. Entrada rechazada: R tiene que ser ≥ 0 acreditado, o UNKNOWN. Un crédito no se resta de U dentro de este predicado.

### E12. Precisión de medida distinta de la del formato

La medición solo acredita U ∈ [10, 14]. El límite es 12 exacto. Representar el centro 12.000 en doble precisión no da U ≤ 12. La cota de costo es 14. 14 ≤ 12 no acepta. Los dígitos extra del 12.000 no pagan la holgura que la medición no tiene.

### E13. Horizonte

R(t_0) = 4, L = 10, U = Q = K = 0 en el instante t_0. 4 ≤ 10 vale en t_0.
Si en el horizonte la reserva puede llegar a 15 y no hay supremo acreditado, el pase instantáneo no se extiende al intervalo. Resultado condicionado al instante, o UNKNOWN sobre el horizonte.

---

## 4. Matriz de obligaciones de prueba

Para declarar SUFICIENTE en una dimensión d, el expediente tiene que cubrir todas las filas. Si falta una, el estado de esa fila no es un pase.

| Id | Obligación | Testigo mínimo | Si falta |
|---|---|---|---|
| P1 | Dimensión y unidad común de U, Q, R, K, L | Nombre de Δ_d y de la unidad; conversiones citadas | UNKNOWN |
| P2 | U cota superior finita ≥ 0 | Cifra y de dónde sale el consumo confirmado | UNKNOWN |
| P3 | Q ≥ sup_Ω, Ω descrito, cifra finita | Conjunto de escenarios o argumento de cierre | UNKNOWN |
| P4 | R envolvente de reservas pendientes, ≥ 0 | Altas incluidas; instante u horizonte | UNKNOWN, o solo instante |
| P5 | K envolvente; cero solo certificado | Certificado de ausencia, o cifra > 0 con origen | UNKNOWN (el cero mudo no vale) |
| P6 | ℓ̂ cota inferior del límite aplicable | Política y autorización vigente si forman parte del mínimo; no un saldo de reserva | UNKNOWN |
| P7 | Partición o regla de solape | Familias disjuntas, o intersección no restada, o cota inferior de la intersección | UNKNOWN si se restó |
| P8 | No aditividad | Envolvente E ≥ φ, o aditividad afirmada con las familias | UNKNOWN |
| P9 | Aritmética del sentido correcto | Enteros o racionales exactos, o registro de redondeo hacia arriba en costos y hacia abajo en el límite; sin desborde mudo | No verificable |
| P10 | Conversiones | Factor exacto y unidad, o α del lado conservador; un redondeo final | UNKNOWN |
| P11 | Sin coerción | Lista de campos desconocidos vacía; ningún nulo tratado como 0; ningún crédito como R negativo | UNKNOWN |
| P12 | Reproducción | Un tercero obtiene la misma comparación desde el expediente | No verificable |
| P13 | Alcance temporal | Instante o supremo en el horizonte, dicho por escrito | Condicionado, no extensible |

P1–P13 son obligaciones del testigo numérico. No son un dictamen sobre un sistema, ni un PASS de un conjunto de pruebas más amplio.

---

## 5. Limitaciones

1. Esto no examina una implementación, un repositorio ni una ejecución. D14-OP sigue UNKNOWN.
2. El teorema cubre la aceptación. No es un procedimiento completo: casos que sí alcanzan pueden ser rechazados por cotas flojas o por el cuanto (E1, E3).
3. Un rechazo por cota no acredita insuficiencia real. Acreditar insuficiencia pediría cotas del otro lado (costos acotados por abajo, límite acotado por arriba) y esta misión no lo pide.
4. No se rehizo el esquema inductivo previo. La monotonía usada aquí es solo la de suma y producto en ℝ≥0 dentro de una expresión.
5. No se modelan dimensiones acopladas, sustituciones entre recursos, ni una utilidad escalar. Sin envolvente propia, no hay un número único que resuma D.
6. Las cotas probabilistas quedan fuera del predicado determinista. Adoptarlas cambia el enunciado.
7. La calidad empírica de un certificado (si el medidor mintió, si Ω está mal cerrado en el mundo) no es un teorema aritmético. La aritmética empieza cuando el certificado ya está dado. Esta revisión no dice cómo obtenerlo en una operación real.
8. Enteros y racionales evitan el error de formato; no evitan el error de unidad (E5) ni el de categoría (E10, E11).
9. No se declara PASS integrado. No se evalúa autorización. Los efectos protegidos siguen en STOP. M0 sigue INCOMPLETE.

---

## 6. Clasificación

| Enunciado | Clase |
|---|---|
| Condiciones R1–R12 y P1–P13, como criterio suficiente de aceptación conservadora y verificable en el modelo abstracto | DEMONSTRATED-ABSTRACT |
| Necesidad de cada guarda para que no exista un pase falso, vía contramodelos finitos E2–E13 | DEMONSTRATED-ABSTRACT |
| Extensión a un horizonte, exclusión mutua, factores no exactos o Ω no cerrado, cuando el expediente sí trae esa hipótesis | CONDITIONAL |
| Que un libro, un programa o D14-OP cumplan el criterio | UNKNOWN |
| Insuficiencia real a partir de un rechazo por cota floja | UNKNOWN |
| PASS integrado, estado de M0, autorización, efectos protegidos | No evaluados; se mantienen los valores de la tabla inicial |

Clasificación de esta revisión, en una línea: el criterio abstracto queda DEMONSTRATED-ABSTRACT; su aplicación a cualquier cifra real de operación queda CONDITIONAL al expediente P1–P13; D14-OP queda UNKNOWN.

---

## Cierre

M0 INCOMPLETE. D14-OP UNKNOWN. Authorization NOT_EVALUATED. Protected effects STOP. PASS integrado no declarado.

Revisión única. No se ejecutó sistema alguno, no se modificó contrato ni compuerta, no se generó gasto.

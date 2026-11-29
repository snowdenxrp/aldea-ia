# NCS M0 — Reconciliación del complemento Claude B2 (2026-11-29)

**Base:** `9430fb680715f194653d97572a57f6fa34166930`  
**Rama:** `ncs-m0-b2-claude-delta-reconciliation-2026-11-29`  
**Tipo:** contraste documental de solo lectura; sin implementación, pruebas, CI ni ejecución R1.

## 1. Dictamen

B2 permanece **UNKNOWN / BLOCKING**. El complemento Claude no aporta evidencia runtime nueva ni demuestra replacement-safe cleanup. No se declara imposible. No se selecciona mecanismo.

## 2. Evidencia previa reutilizada — no repetir

El cross-review base ya verificó los archivos completos:

- `src/nexo/core/continuity-store-internal.mjs`, blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7`.
- `src/nexo/core/chronicle-store.mjs`, blob `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`.

Ese inventario ya distingue cinco removedores de lock:
1. Continuity acquire cleanup tras fallo de escritura de owner.
2. Continuity release normal.
3. Continuity release retry.
4. Chronicle acquire cleanup tras fallo de escritura de owner.
5. Chronicle release normal.

También quedó documentado que ambos módulos exigen recuperación explícita para locks stale y no realizan reclaim automático. Por tanto, no procede repetir una búsqueda general de `rm/unlink/rmdir/rename` en esos dos archivos salvo cambio de fuente.

## 3. Contraste del complemento Claude

### Confirmado / consistente
- R1–R4 describen ventanas path-based y ausencia de revalidación observables estáticamente en los fragmentos.
- R5 estaba pendiente para Claude, pero ya quedó inspeccionado en la fuente completa de Continuity en el cross-review base.
- La distinción entre presencia estática y alcanzabilidad runtime es correcta.
- Node CI 22 y R1 Node 26.4 deben permanecer separados.
- R-OBJ/R-NAME y APP-OWNER no están demostrados por token + path check.

### Matices necesarios
- La tabla COVERED/RAW de Claude no es una clasificación normativa completa. El acta P07 V2.2+V2.3 prohíbe declarar COVERED a un participante concreto sin evidencia de que P-03/P-04 controle efectivamente su ruta.
- La decisión APP-OWNER/O6 también prohíbe declarar COVERED a RAW-1 sin evidencia de admisión/exclusión. No se debe inventar una definición más amplia ni convertir desconocimiento en COVERED.
- Chronicle `readLockOwner` convierte errores en `null`, y release devuelve `not_owned`. Esto pierde la distinción diagnóstica entre token distinto y estado no verificable. No basta, por sí solo, para concluir que el llamador admite una operación: debe revisarse el resultado externo. El cross-review base documenta que los wrappers Chronicle convierten `not_owned` en resultado `blocked` con `NEXO_CHRONICLE_LOCK_RELEASE_FAILED`. Clasificarlo como pérdida de precisión/diagnóstico, y verificar cualquier contrato de propagación sin prescribir un cambio de comportamiento.
- El inventario estático completo no demuestra que un actor admitido pueda sustituir el directorio durante la ventana. Tampoco demuestra que sea imposible.

## 4. Autoridad normativa aplicable

- P07 V2.2+V2.3, ratificación propietaria del 2026-11-27, blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`: contrato documental ratificado; ningún participante concreto se declara COVERED sin evidencia P-03/P-04; no cierra gates ni selecciona mecanismo.
- P07-A / P05-O6 / APP-OWNER / residuos, blob `6cc5b21448abc3d31e284aebda0d1b7be3e32514`: atribución exacta por operación/objeto/rol/lifecycle; token, nombre, PID, antigüedad o propiedad filesystem aislados no bastan; ante incertidumbre se retiene el residuo y se conserva UNKNOWN/BLOCKED; no hay reclasificación autónoma ni purga automática.
- Crosswalk B2/B3, blob `4eff5909770e88fd3457ad9b2003f32c1bbbd442`: B2 requiere R-OBJ/R-NAME y seam destructivo real; evidencia runtime/Node/libuv/syscall del target, oráculo y actor coverage siguen faltando.

## 5. Próximo trabajo B2 — acotado

No repetir inventarios ni crash-cut analysis. Preparar únicamente una matriz de suficiencia B2, propiedad por propiedad:

| Propiedad | Evidencia actual | Evidencia faltante | Estado |
|---|---|---|---|
| APP-OWNER | Contrato ratificado; código usa token leído por path | Atribución al objeto exacto y operación admitida en el seam real | UNKNOWN |
| R-OBJ | No hay vínculo atómico demostrado entre objeto comprobado y eliminado | Oráculo que identifique el objeto realmente afectado | UNKNOWN |
| R-NAME | Operaciones observadas son path-based | Continuidad del nombre/namespace en el instante destructivo | UNKNOWN |
| Actor COVERED/RAW | Política exige prueba efectiva P-03/P-04; RAW-1 no se presume cubierto | Matriz de actores/rutas con evidencia de admisión o exclusión | UNKNOWN |
| Runtime target | CI Node 22; R1 documenta Node 26.4 | Fingerprint Node/libuv/syscall/filesystem del target y seam real | UNKNOWN |

La preparación documental del oráculo puede avanzar sin R1. Cualquier afirmación de syscall/FS real, sustitución alcanzable o cleanup replacement-safe exige evidencia del target y ventana R1 autorizada. No ejecutar experimentos destructivos ni inferir resultados.

## 6. Límites y estado

- B2: **UNKNOWN / BLOCKING**.
- B3: **UNKNOWN / BLOCKING**, fuera del alcance de esta reconciliación B2.
- Mecanismo: **NONE SELECTED**.
- No implementar, no modificar tests/workflows, no ejecutar CI/R1/Termux/POCO, no cleanup/reclaim/readmission/commissioning.
- `authorization: NOT_EVALUATED`; protected effects STOP; NCS M0 INCOMPLETE.

Esta nota registra el contraste documental y no constituye PASS, gate closure ni autorización adicional.

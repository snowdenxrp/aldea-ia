# GM03 — Independent adversarial review (2026-12-18)

Método: 4 áreas paralelas contra fuentes primarias (código snapshot 14419197 = e91212f4, STATUS blob b1134e18), tres pasadas de consistencia, parada tras dos estables. Detalle línea a línea: fragments/F2_ADVERSARIAL_ABC.md (6e598f5d…) y F3_ADVERSARIAL_DEF.md (a59cea0e…). READ-ONLY, sin ejecutar código/tests/CI. M0 INCOMPLETE, authorization NOT_EVALUATED, UNKNOWN-STOP, ningún PASS nuevo.

## A. Continuity/B2 — NO DEMOSTRADO
Retry sin revalidar confirmado (continuity-store-internal.mjs blob 129ece5a L67–92), pero el encuadre previo era incompleto: TOCTOU por nombre ya entre validación L68–69 y primer rm L71; revalidar token no ligaría objeto. Validación de propietario = igualdad de token legible de entropía débil. Nuevos: rm sin revalidar tras fallo writeFile(owner) L64; temporales por prefijo L173–201; doble release() concurrente latente sin guarda de un solo uso; marca lockReleaseFailures claveada por cadena de ruta (alias la esquiva, también D-5). Defecto estático demostrado; manifestación R1 UNKNOWN; sin exploit confirmado.

## B. B3 — GAP/UNKNOWN, garantía BLOCKED durable NO DEMOSTRADA
«B3 AUSENTE» refutado: residuo durable parcial (lock+owner+sobre, fail-closed corrupto/stale L115–140). Descubrimiento por inferencia pid/edad/ausencia; ausencia readmite en 3 rutas (no 6); marca muere con el proceso; lock vacío bloquea sin clasificación (owner ENOENT continue L112–114; también D-6 bucle hasta deadline en Continuity y Chronicle); temporal residual UNKNOWN; sin fsync, power-loss no demostrado con no-claim L323. AUSENTE solo para registro BLOCKED previo a I/O.

## C. P01-G — OPEN, HIGH confirmado (guard aca865e7)
Niveles: N1 defecto scanner, N2 sintaxis válida, N3 ocultación demostrados por traza; N4 solo canal spawnSync genérico presente apuntando a módulo escaneado; N5 bypass demostrado NO. Contraejemplos nuevos: spread [.../\\/\\//.source], a + +/re/ (guarda anti-++ L35–38), export default /re/, class extends /re/ (keywords fuera de L28–31), alias const {require:r}=module, require.call. Confirmados alias/?. /Unicode. Falsos positivos: división tras obj.return, hashbang, import() con opciones, CJS extensionless. Corrección previa insuficiente; «corregir canStartRegex basta» refutado. Rama candidata remota ncs-m0-p01g-regex-context-fix-candidate-2026-12-12 @ 6dd7638e sin inspeccionar: no duplicar corrección sin read-back autorizado.

## D. P05 OPEN
P05-C política ratificada (STATUS L4124–4138), sin checklist único (O1–O9/E1–E9/B1–B6), enforcement contradicho O5/O4/O2, marca Set process-local L13. Política ≠ PASS. Dependencias duras exageradas refutadas (condicionales vía B6/claim).

## E. P09 OPEN/UNKNOWN, O7 UNKNOWN/OPEN conjunción
Pre-read NOT ENFORCED. Cobertura raíces declaradas no incondicional (HIGH + alias/?.). RAW-1/RAW-2 alcance launcher/test; CI #4642 run 48922910614 head_sha 14419197 registro documental STATUS L5315–5324, no reverificado Actions; «npm test 14/14» falso (suite assistant-cli-decoupling). RAW-2(b) taxonomía Snow. Nuevo E-6: fail-open loadState vivo en API persistState (default, expectedRevision=null, revisión a 0), mitigado en launchers.

## F. P08 RATIFIED/IMPLEMENTATION PENDING; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL
Divergencia Chronicle verificada (append inicializa vía --initialize-chronicle, sin resolver común; loadCurrent sin lock F-2). O8 criterio no único. E2/E3 criterio canónico STATUS L640–660, cierre solo ventana R1 autorizada. writeFile+rename sin fsync; crash ≠ power-loss, ninguno demostrado en R1.

## Refutados / confirmados
Refutados: defecto=solo retry; token=identidad; B3 AUSENTE y conteos 6/1; α/β/γ/δ independientes; claim sin firmar; corregir canStartRegex basta; dependencias P05/P09 duras; RAW-2(a)/(b) canónico; FB-02=P08; O8+fsync criterio fijado. Confirmados: retry sin revalidar, B2 no demostrado, núcleo HIGH, pre-read NOT ENFORCED, O7 conjunción, U2 34 commits.

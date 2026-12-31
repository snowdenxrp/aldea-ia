# D16 — cobertura de ejecución del futuro candidato, delta 2026-12-31

Base aea72d5c9e6b9082bba7b74b3d03a6836bc8d8d0. RC5 80534d5dfbfe862b78db4727c225aa7bc789365d. Complementa M0_D16_CANDIDATE_IDENTITY_DELTA_2026-12-31.md (2b40b7891b501fd21b8dca6db10bfbeead85e771); no repite comparación de rutas ni recibos históricos.

Fuentes RC5 leídas: .github/workflows/nexo-m0-acceptance.yml (288859bd7e125598b310172f15338d884f64d619), nexo-m0-chronicle.yml (ee92feb6b2e767424643656680a96f06ae758dcd), nexo-mission-admission-continuity.yml (e37cb1502440ec7c53232a0ab2c09a2e9003b346), nexo-deterministic-tests.yml (16c855ad89850a37a1131156f8bddddb86bbedb8), package.json (3c9a831a6a8a30ec437215adea307880c2464549).

Los tres primeros declaran ejecuciones de pruebas concretas; el cuarto declara npm test y comprobaciones adicionales. Los dos archivos de regresión añadidos por C13 que identifica el delta de identidad no están nombrados en esas listas RC5 ni en su script npm test. Esto es un cotejo limitado de fuentes históricas, no un dictamen sobre todos los workflows ni sobre ejecución indirecta o la futura candidata.

Obligación de evidencia D16: al existir candidato integrado autorizado, cotejar su manifiesto de pruebas y los recibos reales de ejecución contra las regresiones incorporadas, conservando cobertura previa y oráculos. Acreditar ejecución efectiva y resultado por SHA, no sólo existencia de archivos o éxito de un job. P08: conservar clasificación reportada L1642 PASS ACOTADO, L1665 PARTIAL, seis UNKNOWN/NOT-RUN; originales no recuperados, custodia UNKNOWN según 782537b1c07302640e05aee1b949802f7ad6a6e7. No transferir a candidato integrado ni repetir evidencia acreditada. Aplicar protocolo de custodia aea72d5c9e6b9082bba7b74b3d03a6836bc8d8d0.

No se selecciona ni congela candidata, no se modifica workflow ni suite, no se ejecuta CI. Cobertura declarada histórica DOCUMENTED; cobertura efectiva futura UNKNOWN; D16 NOT-RUN. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP.

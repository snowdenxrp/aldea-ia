# INT-M0-01 — preflight de identidad y custodia
31-12-2026 · Base 3e92d756c8adf69555105622f124a075cc7bfb26 · Propietario autorizó integración experimental aislada, sin Codex, gastos, cambios de main, RC5, contratos, gates ni efectos protegidos. STOP ante incertidumbre bloqueante.

## Resultado
PREFLIGHT VERIFIED / INTEGRATION STOP. No se creó rama de producto ni se modificó código. Esta misión ejecutó únicamente consultas GitHub y verificación de bytes de artefactos históricos. La rama documental coincidía con la base antes de publicar.

| Referencia comparada con RC5 80534d5dfbfe862b78db4727c225aa7bc789365d | Diferencia verificada |
|---|---|
| C13 ddc55dfcb0159abf40bd3f9fc134b44d5c4bbf1d | 2 commits, 5 rutas de producto/prueba |
| D14 fe515d7a4fddf26ed5465218a50c42958e81cab8 | 1 commit, 2 rutas de producto/prueba; ambas compartidas con C13 |
| P08 d0f6ef3ccd9bc41f2f4d706027812e5ca72010be | 1 commit, 7 archivos de laboratorio; 0 cambios de producto |

## Nuevo cotejo de custodia
Se recuperaron directamente de GitHub, en base64, los cinco artefactos originales de P08-SEM-REJECTION del commit d0f6ef3ccd9bc41f2f4d706027812e5ca72010be, ruta NEXO_NCS/LAB/P08_SEM_REJECTION_2026-12-30/. SHA-256 recalculado sobre bytes decodificados y comparado con artifact_sha256 del receipt.json conservado en eeff034e8861c924dd11d110d6ed559dc9d1076b, blob b2109da44c4875042c446803d285a0dd44394941. Cálculo comprobado previamente con el vector conocido SHA-256 de abc. 5/5 coincidencias. No se ejecutaron los artefactos ni se reconstruyeron archivos.

| Archivo | Bytes | Blob | SHA-256 comprobado |
|---|---:|---|---|
| focal.mjs | 2324 | e195f00a6d06b92ff3485945f504dac161a7e96f | 7b10f8de26e55c0eef703e118db9b47a9159c50033a442798ed8e14dcce3d5c0 |
| P08-SEM.patch | 3337 | 07044095a2a6da10b8f29f7a4981f4f0160acac7 | 25c1700d5bd4b0cc1cea50784c76ec44e5cdc542ea24384c8088bd603774c9cb |
| stdout.txt | 147 | 1347c6aadc77a2df16806af4432b50c9fc324e53 | 973b5a5e7b26dad003f1644441cfccb1bd1d8f17fd7bc6ef43d0ea77524d8140 |
| stderr.txt | 0 | e69de29bb2d1d6434b8b29ae775ad8c2e48c5391 | e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855 |
| exit.txt | 2 | 573541ac9702dd3969c9bc859d2b91ec1f7e6e56 | 9a271f2a916b0b6ee6cecb2426f0b3206ef074578be55d9bc94f6f3fe3ab86aa |

Esto verifica integridad de los bytes archivados, no autenticidad independiente de la ejecución ni las garantías integradas. Recibo focal histórico 6/6 continúa limitado a los casos documentados; successful_append_executed=false. No confundir estos cinco originales con los de la campaña posterior P08-REGRESSION-08, que siguen sin recuperar.

## Condición de parada
Fuentes releídas:
- D16 identidad, blob 2b40b7891b501fd21b8dca6db10bfbeead85e771 en base: 7 rutas conocidas, no candidata conjunta.
- C13/D14 owner lab, blob fe91fb8497d01fd85f507d2f800fd2d7a7dbad1d en base: corrección adicional y resultados históricos limitados a copia parcial, no commit combinado.
- P08 REGRESSION_RECONCILIATION.md blob 62749d9b625157a87ae5c0d9748f5aaa01d47acf e INIT_RESIDUAL.md blob f23bc74126d265be31972dfbb2d8a57afc8a4f67 en eeff034e8861c924dd11d110d6ed559dc9d1076b: preparación positiva independiente y preservación de oráculos no acreditadas.
- M0_P08_DOT_EVIDENCE_CUSTODY_2026-12-31.md blob 55eaa0c6092e8ac8126da83a5613801e2a88af4d en base: L1642 PASS ACOTADO reportado; L1665 PARTIAL reportado, seis UNKNOWN/NOT-RUN; originales de esa campaña no recuperados.

La coincidencia de rutas o de hashes no implica compatibilidad semántica ni acredita preparación positiva. No se puede certificar una candidata integrada a partir de estos materiales sin resolver la condición P08 ya registrada. No crear una rama vacía presentándola como candidata de producto, no sustituir oráculos ni generar pruebas para reconstruir los originales perdidos. Conservar el trabajo C13/D14 sin degradar sus resultados. Reanudar únicamente con preparación sintética independiente acreditable y evidencia atribuible a un candidato exacto, manteniendo la separación respecto de toda admisión productiva. No repetir el preflight ni el cotejo SHA salvo cambio de identidad. No se fija un nuevo criterio de aceptación.

Publicación exclusivamente en rama documental de continuidad. No hay nuevos instrumentos experimentales, stdout/stderr ni exit de ejecución Nexo; los cinco archivos originales permanecen en sus commits de origen. No se ejecutaron pruebas, instalaciones, cambios de privilegios o efectos protegidos. Sin Codex ni gastos adicionales solicitados.

M0 INCOMPLETE · INT-M0-01 STOP / candidata integral UNKNOWN · D16 NOT-RUN · Authorization NOT_EVALUATED · Protected effects STOP.

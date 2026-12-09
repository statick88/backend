# Enlaces de evidencia del informe final — Calva y Calva

Esta lista cubre [#110](https://github.com/statick88/backend/issues/110). Expone el enlace esperado entre una afirmación, el resultado que podría evaluarse, la prueba o evidencia necesaria y la referencia que delimita el contexto. Un enlace faltante se registra como brecha; no equivale a evidencia disponible.

## Criterio de lectura

- **Afirmación**: enunciado limitado a un documento versionado o a una fuente identificada.
- **Resultado a evaluar**: resultado futuro descrito en R-01..R-06; no acredita un resultado obtenido.
- **Prueba o evidencia esperada**: artefacto contrastable requerido para evaluar el resultado.
- **Brecha visible**: vínculo aún no disponible o no verificado; debe mantenerse explícito en el informe.

## Enlaces esperados

| ID | Afirmación o capacidad delimitada | Resultado relacionado | Prueba o evidencia esperada | Referencia o fuente que la delimita | Estado del enlace |
|---|---|---|---|---|---|
| L-01 | Las operaciones del catálogo técnico deben evaluarse contra su contrato y validaciones documentadas. | R-01: comportamiento del catálogo técnico. | Ejecución documentada de pruebas de contrato y resultados reproducibles contra el backend publicado. | [Matriz de resultados y evidencia](results-evidence-matrix.md#resultados-observables), [matriz problema-método-evidencia-resultado](problem-method-evidence-result-matrix.md#matriz-de-evaluación) y [registro de requisitos](requirements-register.md). | Enlace documental presente; prueba ejecutada y resultado reproducible: **BRECHA VISIBLE**. |
| L-02 | La creación, consulta y validación de pedidos deben evaluarse frente al contrato técnico. | R-02: comportamiento técnico de pedidos. | Pruebas reproducibles de contrato, con casos válidos y errores documentados. | [Matriz de resultados y evidencia](results-evidence-matrix.md#resultados-observables), [matriz problema-método-evidencia-resultado](problem-method-evidence-result-matrix.md#matriz-de-evaluación) y [registro de requisitos](requirements-register.md). | Enlace documental presente; pruebas reproducibles: **BRECHA VISIBLE**. |
| L-03 | Las transiciones técnicas de distribución deben evaluarse conforme al contrato de distribución. | R-03: transiciones técnicas permitidas. | Pruebas reproducibles de transición y de rechazo de estados no permitidos. | [Matriz de resultados y evidencia](results-evidence-matrix.md#resultados-observables), [matriz problema-método-evidencia-resultado](problem-method-evidence-result-matrix.md#matriz-de-evaluación) y [registro de requisitos](requirements-register.md). | Enlace documental presente; pruebas de transición: **BRECHA VISIBLE**. |
| L-04 | El intercambio backend–IA y una respuesta `REVIEW` solo pueden evaluarse bajo un contrato publicado. | R-04: recomendación de abastecimiento evaluable. | Contrato ejecutable o versión verificable, pruebas de integración y criterios de evaluación autorizados. | [Matriz de resultados y evidencia](results-evidence-matrix.md#resultados-observables), [C-01](citation-claim-reference-matrix.md#correspondencias-sustentadas) y [registro de requisitos](requirements-register.md). | Contexto conceptual y enlace documental presentes; contrato, pruebas y criterios autorizados: **BRECHA VISIBLE**. |
| L-05 | Un indicador solo puede mostrarse e interpretarse con nombre, período, unidad, fuente y aprobación verificables. | R-05: indicador operativo evaluable. | Catálogo de indicadores aprobado y evidencia de visualización o validación reproducible. | [Matriz de resultados y evidencia](results-evidence-matrix.md#resultados-observables), [C-03](citation-claim-reference-matrix.md#correspondencias-sustentadas) y [registro de requisitos](requirements-register.md). | Contexto conceptual presente; catálogo aprobado, evidencia de visualización y referencia B-03 completa: **BRECHA VISIBLE**. |
| L-06 | La evidencia técnica debe poder trazarse a requisitos sin atribuir datos no revelados a la empresa. | R-06: trazabilidad y operación responsable evaluables. | Referencias versionadas, revisión de configuración autorizada y resultados de comprobaciones aplicables. | [Matriz de resultados y evidencia](results-evidence-matrix.md#resultados-observables), [C-04](citation-claim-reference-matrix.md#correspondencias-sustentadas) y [estructura del informe final](final-report-structure.md#secciones-y-evidencia-integrada). | Referencias versionadas presentes; revisión autorizada y comprobaciones aplicables: **BRECHA VISIBLE**. |

## Brechas visibles del informe

| ID | Enlace faltante o incompleto | Qué se requiere para cerrarlo | Estado |
|---|---|---|---|
| BRI-01 | R-01..R-03 no tienen una ejecución documentada de pruebas reproducibles contra el backend publicado. | Resultados de pruebas de contrato y transición con contexto, versión y resultado revisables. | **BRECHA VISIBLE**; no se presentan comportamientos como verificados. |
| BRI-02 | R-04 no vincula un contrato backend–IA, pruebas de integración ni criterios de evaluación autorizados. | Contrato verificable, evidencia de integración y criterios autorizados que permitan evaluar `REVIEW`. | **BRECHA VISIBLE**; no se declara recomendación válida, modelo, datos ni efecto comercial. |
| BRI-03 | R-05 no tiene catálogo aprobado de indicadores ni evidencia reproducible de visualización; B-03 sigue incompleta. | Catálogo autorizado, evidencia revisable y contraste de los metadatos pendientes de B-03. | **BRECHA VISIBLE**; no se presentan KPI, fórmulas, valores ni tendencias. |
| BRI-04 | R-06 no tiene revisión de configuración autorizada ni resultados de comprobaciones aplicables; B-04 sigue incompleta. | Revisión autorizada, resultados de comprobaciones y contraste de los metadatos pendientes de B-04. | **BRECHA VISIBLE**; no se declara seguridad, privacidad, auditoría, disponibilidad ni conformidad. |
| BRI-05 | Las afirmaciones de adopción, cumplimiento o beneficios siguen sin una decisión y evidencia delimitadas. | Fuente de decisión y evidencia específica para cada afirmación, conforme a P-01 y P-02. | **BRECHA VISIBLE**; las citas conceptuales no demuestran adopción ni resultados. |

## Límites de uso

1. La presencia de un enlace documental no prueba que la prueba, evidencia o resultado asociado exista o haya sido revisado.
2. Las referencias C-01..C-05 solo sustentan afirmaciones conceptuales limitadas; no sustituyen pruebas, decisiones autorizadas ni evidencia de proyecto.
3. Las entradas B-03, B-04 y B-05 del inventario APA 7 se mantienen **NO VERIFICADA — COMPLETAR**; este documento no completa sus metadatos.
4. Toda brecha debe conservarse como **BRECHA VISIBLE** hasta contar con el artefacto contrastable indicado.

## Comprobación de aceptación

- Cada enlace L-01..L-06 relaciona una afirmación o capacidad con resultado, prueba o evidencia esperada y referencia o fuente delimitadora.
- Los enlaces faltantes o no verificados se identifican como **BRECHA VISIBLE**.
- El documento no inventa enlaces ni presenta una brecha como evidencia disponible.

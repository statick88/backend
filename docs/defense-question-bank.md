# Banco de preguntas de defensa — Calva y Calva

Este banco cubre [#111](https://github.com/statick88/backend/issues/111). Registra preguntas previsibles, la evidencia que permite responderlas de forma acotada y los asuntos que requieren validación antes de una defensa. Una pregunta sin respaldo no recibe una respuesta inventada.

## Criterio de lectura

- **Respuesta respaldada**: formulación limitada que se apoya en un artefacto versionado identificable.
- **Evidencia de respuesta**: enlace al documento que respalda o delimita la respuesta.
- **PENDIENTE DE VALIDACIÓN**: pregunta cuya respuesta requiere una prueba, decisión, dato o metadato que todavía no está disponible.

## Preguntas previsibles

| ID | Pregunta probable | Respuesta respaldada o límite de respuesta | Evidencia de respuesta | Estado |
|---|---|---|---|---|
| Q-01 | ¿Qué problema aborda el proyecto? | El repositorio documenta límites y dudas sobre catálogo, pedidos, distribución, indicadores, recomendaciones y operación; no los presenta como datos operativos confirmados de la empresa. | [Evidencia del problema](business-problem-evidence.md) y [guion de defensa](defense-script.md#narrativa-de-defensa). | Respaldada como delimitación documental; no acredita necesidades operativas validadas. |
| Q-02 | ¿Cuál es la solución propuesta? | Se proponen capacidades técnicas de catálogo, pedidos, distribución, recomendaciones, indicadores y trazabilidad bajo requisitos y arquitectura planificada. | [Registro de requisitos](requirements-register.md), [contexto C4](architecture/c4-context.md) y [guion de defensa](defense-script.md#narrativa-de-defensa). | Respaldada como propuesta; no declara implementación completa, API aprobada, despliegue ni adopción. |
| Q-03 | ¿Qué resultados se han obtenido? | Los resultados disponibles para presentar son artefactos documentales: matrices de resultados, método y trazabilidad. R-01..R-06 son criterios futuros y no resultados obtenidos. | [Resultados disponibles](defense-script.md#resultados-disponibles-y-evidencia) y [matriz de resultados](results-evidence-matrix.md#resultados-observables). | Respaldada; toda conclusión de desempeño sigue **PENDIENTE DE VALIDACIÓN**. |
| Q-04 | ¿Cómo se verificará el catálogo, los pedidos y la distribución? | Se requieren pruebas reproducibles de contrato y de transiciones documentadas contra el backend publicado. | [L-01..L-03](final-report-evidence-links.md#enlaces-esperados) y [BRI-01](final-report-evidence-links.md#brechas-visibles-del-informe). | **PENDIENTE DE VALIDACIÓN**; no hay ejecución documentada de esas pruebas. |
| Q-05 | ¿La recomendación backend–IA o `REVIEW` ya es válida? | No puede afirmarse validez: se necesitarían contrato verificable, pruebas de integración y criterios de evaluación autorizados. | [L-04](final-report-evidence-links.md#enlaces-esperados), [BRI-02](final-report-evidence-links.md#brechas-visibles-del-informe) y [resultado no obtenido](defense-script.md#resultados-no-obtenidos). | **PENDIENTE DE VALIDACIÓN**; no se responde con modelo, datos ni efecto comercial inventados. |
| Q-06 | ¿Qué indicadores se pueden mostrar o interpretar? | Solo podrían evaluarse con nombre, período, unidad, fuente y aprobación verificables; el catálogo y la evidencia de visualización aún son requeridos. | [L-05](final-report-evidence-links.md#enlaces-esperados) y [BRI-03](final-report-evidence-links.md#brechas-visibles-del-informe). | **PENDIENTE DE VALIDACIÓN**; no se presentan KPI, fórmulas, valores ni tendencias. |
| Q-07 | ¿Están verificados seguridad, privacidad, auditoría o disponibilidad? | No se declara verificación; harían falta revisión de configuración autorizada y resultados de comprobaciones aplicables. | [L-06](final-report-evidence-links.md#enlaces-esperados) y [BRI-04](final-report-evidence-links.md#brechas-visibles-del-informe). | **PENDIENTE DE VALIDACIÓN**; no se afirma conformidad ni controles validados. |
| Q-08 | ¿Las fuentes externas prueban adopción, cumplimiento o beneficios? | No. Las fuentes delimitan afirmaciones conceptuales y no sustituyen una decisión ni evidencia específica de aplicación o resultado. | [Matriz cita-afirmación-referencia](citation-claim-reference-matrix.md#afirmaciones-pendientes-de-sustento) y [BRI-05](final-report-evidence-links.md#brechas-visibles-del-informe). | **PENDIENTE DE VALIDACIÓN**; no se atribuyen beneficios empresariales, académicos o técnicos. |

## Asuntos pendientes antes de defender

| ID | Asunto que requiere validación | Preguntas afectadas | Evidencia o decisión necesaria | Estado |
|---|---|---|---|---|
| V-01 | Ejecución documentada de pruebas reproducibles de catálogo, pedidos y distribución. | Q-04; cualquier afirmación sobre R-01..R-03. | Resultados de pruebas de contrato y transiciones con versión, contexto y resultado revisables. | **PENDIENTE DE VALIDACIÓN**. |
| V-02 | Contrato backend–IA, pruebas de integración y criterio para evaluar `REVIEW`. | Q-05; cualquier afirmación sobre R-04. | Contrato verificable, pruebas de integración y criterios autorizados. | **PENDIENTE DE VALIDACIÓN**. |
| V-03 | Catálogo aprobado de indicadores, evidencia de visualización y metadatos completos de B-03. | Q-06; cualquier afirmación sobre R-05. | Catálogo autorizado, evidencia reproducible y contraste bibliográfico pendiente. | **PENDIENTE DE VALIDACIÓN**. |
| V-04 | Revisión de configuración autorizada, comprobaciones aplicables y metadatos completos de B-04. | Q-07; cualquier afirmación sobre R-06. | Revisión autorizada, resultados de comprobaciones y contraste bibliográfico pendiente. | **PENDIENTE DE VALIDACIÓN**. |
| V-05 | Decisión y evidencia para adopción, cumplimiento o beneficios. | Q-08; cualquier conclusión de impacto. | Fuente de decisión y evidencia específica de aplicación o resultado. | **PENDIENTE DE VALIDACIÓN**. |

## Límites de uso

1. El banco no convierte una propuesta, enlace documental, referencia conceptual o brecha en evidencia de implementación o resultado.
2. Las respuestas respaldadas se limitan a lo que los documentos enlazados afirman; no completan datos empresariales, técnicos ni bibliográficos ausentes.
3. Toda pregunta sin respaldo debe conservar el estado **PENDIENTE DE VALIDACIÓN** y la evidencia requerida antes de recibir una respuesta concluyente.
4. El banco no autoriza acceso a datos privados, cambios de producto ni declaraciones de conformidad.

## Comprobación de aceptación

- Cada pregunta Q-01..Q-08 incluye evidencia de respuesta o un estado explícito **PENDIENTE DE VALIDACIÓN**.
- Los asuntos V-01..V-05 identifican qué debe validarse antes de defender afirmaciones de resultado.
- El documento no inventa respuestas para preguntas sin respaldo.

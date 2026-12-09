# Guion de defensa — Calva y Calva

Este guion cubre [#73](https://github.com/statick88/backend/issues/73). Ordena una exposición de problema, solución propuesta, resultados disponibles y evidencia identificable. Distingue los artefactos documentados de los resultados todavía no obtenidos.

## Criterio de lectura

- **Afirmación de problema o solución**: se apoya en un documento versionado del repositorio.
- **Resultado disponible**: artefacto documental existente; no implica beneficio empresarial, adopción ni validación técnica.
- **Resultado a evaluar**: condición futura que permanece **PENDIENTE DE EVIDENCIA** hasta disponer de respaldo contrastable.
- **Evidencia identificable**: enlace directo al artefacto que respalda o delimita la afirmación.

## Narrativa de defensa

| Paso | Narrativa propuesta | Afirmación controlada | Evidencia identificable | Límite que debe exponerse |
|---|---|---|---|---|
| G-01 | **Problema.** El punto de partida es un conjunto de límites documentados: el contrato técnico no representa todas las reglas comerciales de catálogo, pedido, distribución, indicadores, recomendaciones y operación. | Los límites se registran como problemas o dudas pendientes, no como datos operativos confirmados de la empresa. | [Evidencia del problema](business-problem-evidence.md) y [registro de requisitos](requirements-register.md). | No afirmar SKU, precios, stock, pagos, rutas, KPI, modelo IA, permisos o condiciones empresariales que no estén validadas. |
| G-02 | **Solución propuesta.** La propuesta organiza capacidades técnicas de catálogo, pedidos, distribución, recomendaciones, indicadores y trazabilidad bajo requisitos y una arquitectura planificada. | Se describen capacidades y alcance propuestos para revisión. | [Registro de requisitos](requirements-register.md) y [contexto C4](architecture/c4-context.md). | No presentarla como implementación completa, API aprobada, servicio desplegado ni solución adoptada. |
| G-03 | **Método de evaluación.** La defensa explica que cada límite requiere evidencia futura específica antes de determinar un resultado. | PMER-01..PMER-06 vinculan límite, método de revisión, evidencia requerida y resultado a evaluar. | [Matriz problema-método-evidencia-resultado](problem-method-evidence-result-matrix.md#matriz-de-evaluación). | El método no sustituye pruebas ejecutadas, validación empresarial ni acceso autorizado a datos. |
| G-04 | **Evidencia y trazabilidad.** La exposición muestra los enlaces esperados entre capacidades, resultados, pruebas y fuentes, además de las brechas actuales. | L-01..L-06 documentan los enlaces esperados y BRI-01..BRI-05 hacen explícitas las brechas. | [Enlaces de evidencia del informe](final-report-evidence-links.md). | Un enlace documental no prueba que exista una prueba ejecutada, una evidencia revisada ni un resultado. |
| G-05 | **Cierre responsable.** La conclusión comunica qué puede revisarse en el futuro y qué no se debe afirmar todavía. | R-01..R-06 permanecen como criterios de evaluación futuros. | [Matriz de resultados y evidencia](results-evidence-matrix.md#resultados-observables) y [estructura del informe final](final-report-structure.md#resultados-sin-respaldo-verificable). | No declarar beneficios, desempeño, adopción, conformidad, validación de usuarios ni resultados empresariales. |

## Resultados disponibles y evidencia

| ID | Resultado disponible para presentar | Evidencia identificable | Forma segura de comunicarlo |
|---|---|---|---|
| RD-01 | Existe una matriz que relaciona seis resultados observables a evaluar con capacidades y evidencia prevista. | [Matriz de resultados y evidencia](results-evidence-matrix.md#resultados-observables). | “El proyecto documenta seis criterios de evaluación; todos están **PENDIENTE DE EVIDENCIA**.” |
| RD-02 | Existe una matriz que vincula límites documentados, método de revisión, evidencia requerida y resultados a evaluar. | [Matriz problema-método-evidencia-resultado](problem-method-evidence-result-matrix.md#matriz-de-evaluación). | “La evaluación propuesta requiere evidencia contrastable antes de concluir cobertura o desempeño.” |
| RD-03 | Existen enlaces esperados entre afirmaciones/capacidades, resultados, pruebas y fuentes; las ausencias son visibles. | [Enlaces de evidencia del informe](final-report-evidence-links.md#enlaces-esperados) y [brechas visibles](final-report-evidence-links.md#brechas-visibles-del-informe). | “La trazabilidad documental existe, pero las brechas se mantienen visibles y no se presentan como evidencia.” |
| RD-04 | Existe una distinción entre afirmaciones conceptuales con fuente y afirmaciones que requieren sustento adicional. | [Matriz cita-afirmación-referencia](citation-claim-reference-matrix.md#correspondencias-sustentadas) y [afirmaciones pendientes](citation-claim-reference-matrix.md#afirmaciones-pendientes-de-sustento). | “Las fuentes delimitan conceptos; no demuestran adopción, cumplimiento ni resultados del proyecto.” |

## Resultados no obtenidos

| Resultado o afirmación que no debe declararse | Evidencia que sería necesaria | Estado actual |
|---|---|---|
| Comportamiento verificado de catálogo, pedidos o distribución (R-01..R-03). | Pruebas reproducibles de contrato y transiciones, documentadas contra el backend publicado. | **PENDIENTE DE EVIDENCIA**; [BRI-01](final-report-evidence-links.md#brechas-visibles-del-informe). |
| Recomendación backend–IA válida o respuesta `REVIEW` evaluada (R-04). | Contrato verificable, pruebas de integración y criterios de evaluación autorizados. | **PENDIENTE DE EVIDENCIA**; [BRI-02](final-report-evidence-links.md#brechas-visibles-del-informe). |
| Indicadores aprobados, visualizados o interpretables (R-05). | Catálogo autorizado, evidencia reproducible de visualización y metadatos completos de B-03. | **PENDIENTE DE EVIDENCIA**; [BRI-03](final-report-evidence-links.md#brechas-visibles-del-informe). |
| Seguridad, privacidad, auditoría, disponibilidad o conformidad verificadas (R-06). | Revisión de configuración autorizada, comprobaciones aplicables y metadatos completos de B-04. | **PENDIENTE DE EVIDENCIA**; [BRI-04](final-report-evidence-links.md#brechas-visibles-del-informe). |
| Adopción, cumplimiento o beneficios empresariales, académicos o técnicos. | Decisión verificable y evidencia específica de aplicación o resultado. | **PENDIENTE DE SUSTENTO**; [BRI-05](final-report-evidence-links.md#brechas-visibles-del-informe). |

## Límites de uso

1. Cada afirmación de resultado del guion enlaza un artefacto identificable; si no hay evidencia, se formula como pendiente o brecha.
2. Los resultados documentales RD-01..RD-04 describen la existencia de artefactos, no resultados de operación, negocio, usuarios ni implementación.
3. Las referencias conceptuales no reemplazan pruebas técnicas, decisiones autorizadas ni evidencia de adopción o conformidad.
4. El guion no autoriza cambios de producto, acceso a datos privados ni declaración de resultados no respaldados.

## Comprobación de aceptación

- El guion ordena problema, solución, resultados disponibles y evidencia identificable sin declarar resultados no obtenidos.
- Cada afirmación de resultado RD-01..RD-04 y cada estado pendiente apunta a un enlace identificable.
- Los resultados no obtenidos permanecen **PENDIENTE DE EVIDENCIA** o **PENDIENTE DE SUSTENTO** según corresponda.

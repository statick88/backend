# Estructura del informe final — Calva y Calva

Esta estructura cubre [#72](https://github.com/statick88/backend/issues/72). Organiza las secciones de un informe final alrededor de evidencia trazable ya registrada en el repositorio. No exige ni declara resultados que aún no dispongan de respaldo verificable.

## Criterio de lectura

- **Evidencia integrada**: documento o artefacto versionado que aporta el problema, método, resultado a evaluar o límite correspondiente.
- **Resultado a evaluar**: condición futura; no es un resultado obtenido mientras siga sin evidencia revisable.
- **PENDIENTE DE EVIDENCIA**: estado que debe conservarse cuando falta respaldo contrastable.

## Secciones y evidencia integrada

| ID | Sección del informe | Propósito documental | Problema, método, resultado o evidencia integrada | Evidencia de proyecto que debe enlazarse | Límite de redacción |
|---|---|---|---|---|---|
| I-01 | Introducción y problema | Delimitar el contexto, la necesidad documentada y lo que no se conoce todavía. | Problemas y límites del catálogo, pedido, distribución, indicadores, recomendaciones y operación. | [Evidencia del problema](business-problem-evidence.md) y [registro de requisitos](requirements-register.md). | No presenta necesidades pendientes como hechos operativos de la empresa ni inventa datos comerciales. |
| I-02 | Objetivo, alcance y exclusiones | Indicar qué capacidades técnicas están propuestas y qué decisiones permanecen abiertas. | Requisitos RF/RNF y dudas D-01..D-06 que acotan alcance y exclusiones. | [Registro de requisitos](requirements-register.md) y [contexto C4](architecture/c4-context.md). | No aprueba reglas comerciales, identidad, datos, proveedores ni despliegue. |
| I-03 | Método de trabajo y evaluación | Explicar cómo una revisión futura relacionaría límites, método, evidencia requerida y resultado a evaluar. | PMER-01..PMER-06: método propuesto y evidencia necesaria para cada límite documentado. | [Matriz problema-método-evidencia-resultado](problem-method-evidence-result-matrix.md). | El método propuesto no acredita ejecución, validación empresarial ni resultados obtenidos. |
| I-04 | Diseño y trazabilidad técnica | Describir capacidades y relaciones técnicas planificadas, con sus límites explícitos. | Contexto y contenedores planificados; vínculos entre requisito, capacidad y evidencia técnica. | [Contexto C4](architecture/c4-context.md), [contenedores C4](architecture/c4-containers.md) y [matriz de trazabilidad académica](academic-results-traceability.md). | No declara arquitectura ejecutada, API aprobada, datos disponibles, seguridad validada ni integración implementada. |
| I-05 | Resultados a evaluar y evidencia prevista | Registrar qué resultados observables podrían evaluarse y qué evidencia haría falta para revisarlos. | R-01..R-06: capacidades, resultados observables a evaluar y evidencia prevista. | [Matriz de resultados y evidencia](results-evidence-matrix.md). | Cada resultado permanece **PENDIENTE DE EVIDENCIA**; no se reportan KPI, beneficios, desempeño, adopción ni validación de usuarios. |
| I-06 | Discusión de límites y decisiones pendientes | Distinguir evidencia disponible, supuestos, decisiones futuras y afirmaciones sin sustento. | Límites de resultados, datos bibliográficos incompletos y afirmaciones pendientes de sustento. | [Registro de supuestos](business-assumptions-register.md), [inventario APA 7](apa7-bibliographic-inventory.md) y [matriz cita-afirmación-referencia](citation-claim-reference-matrix.md). | No convierte una fuente conceptual, un supuesto o una cita en adopción, conformidad o conclusión de proyecto. |
| I-07 | Conclusiones y próximos pasos verificables | Cerrar con el estado documentado y las evidencias que aún deben aportarse antes de una conclusión futura. | Dependencias de evidencia de PMER-01..PMER-06 y R-01..R-06. | [Matriz problema-método-evidencia-resultado](problem-method-evidence-result-matrix.md) y [matriz de resultados y evidencia](results-evidence-matrix.md). | No afirma resultados finales mientras las filas permanezcan **PENDIENTE DE EVIDENCIA**. |

## Resultados sin respaldo verificable

1. Los resultados R-01..R-06 y PMER-01..PMER-06 deben redactarse como criterios de evaluación futura mientras su evidencia requerida o prevista no haya sido revisada.
2. Ninguna sección debe declarar mejora de inventario, pedidos, distribución, indicadores, recomendaciones, seguridad, privacidad, disponibilidad o adopción sin evidencia contrastable específica.
3. Las fuentes bibliográficas o conceptuales apoyan únicamente las afirmaciones limitadas que documentan; no demuestran uso, cumplimiento, implementación ni resultados en el proyecto.
4. Los próximos pasos deben identificar el artefacto, prueba o decisión verificable faltante, sin exigir acceso a datos privados ni autorizar cambios de producto.

## Límites de uso

1. Esta estructura no implementa código, configuración, pruebas, indicadores, modelos ni procesos operativos.
2. El informe debe conservar enlaces a la evidencia versionada y diferenciar problema, método, resultado a evaluar y evidencia disponible.
3. Una sección sin fuente de proyecto debe declararse pendiente de sustento en vez de completarse con una inferencia.
4. Todo cambio posterior debe respetar el [criterio de cambio](requirements-register.md#criterio-de-cambio).

## Comprobación de aceptación

- Cada sección I-01..I-07 vincula su propósito con un problema, método, resultado o evidencia de proyecto correspondiente.
- Los resultados sin respaldo verificable se identifican como **PENDIENTE DE EVIDENCIA** y no se exigen como resultados obtenidos.
- El documento no declara beneficios, implementación, adopción, conformidad ni validación sin evidencia trazable.

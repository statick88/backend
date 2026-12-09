# Matriz concepto-decisión — Calva y Calva

Esta matriz cubre [#106](https://github.com/statick88/backend/issues/106). Distingue el fundamento conceptual de las decisiones ya documentadas en el repositorio y de las decisiones aún pendientes. No certifica implementación, adopción, cumplimiento ni resultados empresariales.

## Criterio de lectura

- **Fundamento conceptual**: una fuente pública describe el concepto; no prueba que el proyecto lo implemente.
- **Decisión documentada del proyecto**: una fuente versionada del repositorio expresa un alcance, límite o estado técnico verificable.
- **Decisión pendiente**: una pregunta o condición sin decisión contrastable; no autoriza implementación ni cambios de producto.

## Matriz trazable

| ID | Concepto | Fuente conceptual trazable | Decisión documentada del proyecto | Decisión pendiente | Evidencia y límite |
|---|---|---|---|---|---|
| CD-01 | Gestión de riesgos de sistemas de IA. | [NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework) se presenta como guía para gestionar riesgos de IA durante su ciclo de vida; [F-IA](concept-source-map.md#fuentes-verificables) conserva esa afirmación limitada. | El [registro de requisitos](requirements-register.md#requisitos-funcionales-trazables) mantiene RF-04, RNF-03 y RNF-06 como pendientes de publicación del backend; no los declara implementados. | Validar fuentes, regla o modelo, significado de `REVIEW`, explicaciones y evaluación de recomendaciones (D-05). | La teoría fundamenta analizar riesgos; no prueba modelo, datos, contrato ejecutable ni recomendaciones válidas. |
| CD-02 | Análisis de datos para apoyar decisiones. | [Microsoft Learn: Power BI overview](https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview) describe una plataforma que conecta datos y produce información para decisiones; [F-BI](concept-source-map.md#fuentes-verificables) delimita la fuente. | RF-06 limita los indicadores a los que estén aprobados y tengan nombre, período, unidad y fuente; su estado es pendiente de catálogo. | Validar indicadores, fórmulas, fuentes, períodos, unidades, umbrales y propietario del dato (D-04). | La teoría no aprueba KPI, datasets, cálculos, producto de BI ni una implementación de indicadores. |
| CD-03 | Descripción de arquitectura según interesados y preocupaciones. | [ISO/IEC/IEEE 42010:2022](https://committee.iso.org/cms/live/live/en/sites/isoorg/contents/data/standard/07/43/74393.html) trata descripciones de arquitectura en relación con interesados, preocupaciones y puntos de vista; [F-ARQ](concept-source-map.md#fuentes-verificables) registra ese alcance. | El [contexto C4](architecture/c4-context.md) y los [contenedores C4](architecture/c4-containers.md) documentan una arquitectura objetivo y distinguen capacidades de decisiones pendientes. | Validar decisiones de identidad, datos, API y despliegue que no estén confirmadas por esos diagramas. | C4 e ISO no acreditan conformidad, arquitectura ejecutable ni aprobación de interfaces, identidad o despliegue. |
| CD-04 | Dirección, planificación y control de proyectos. | [Project Delivery Functional Standard](https://www.gov.uk/government/publications/project-delivery-functional-standard) describe expectativas de dirección y gestión; [F-GES](concept-source-map.md#fuentes-verificables) conserva la afirmación trazable. | El [registro de evidencia de eventos Scrum](scrum-artifacts-events-evidence.md) conserva artefactos y eventos propuestos como evidencia de seguimiento, sin afirmar su ejecución real. | Validar método aprobado, calendario, responsables, presupuesto, métricas y criterios de seguimiento aplicables. | La fuente y los artefactos no prueban un proceso ejecutado, una metodología adoptada ni conformidad con el estándar. |

## Límites de interpretación

1. Ninguna fuente conceptual valida que una capacidad esté implementada; ese estado solo puede apoyarse en evidencia técnica específica y versionada.
2. Una decisión documentada delimita lo que el repositorio declara, pero no confirma reglas empresariales, aceptación, adopción ni resultados de Calva y Calva Cía. Ltda.
3. Las decisiones pendientes no se infieren de teoría, diagramas, contratos ni artefactos de seguimiento; requieren una fuente contrastable y una decisión explícita conforme al [criterio de cambio](requirements-register.md#criterio-de-cambio).
4. Esta matriz no selecciona proveedores, modelos, herramientas, estándares obligatorios, datos, permisos ni mecanismos de implementación.

## Comprobación de aceptación

- Cada fila enlaza un concepto con una fuente trazable y una decisión documentada del proyecto o una decisión pendiente.
- La matriz diferencia explícitamente fundamento conceptual, evidencia del repositorio y pendientes.
- No presenta teoría como validación de implementación, adopción, conformidad ni resultado inexistente.

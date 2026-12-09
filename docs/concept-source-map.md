# Mapa de conceptos y fuentes

Este mapa cubre [backend#68](https://github.com/statick88/backend/issues/68). Relaciona conceptos de inteligencia artificial (IA), inteligencia de negocios (BI), arquitectura y gestión de proyectos con fuentes públicas verificables. Cada relación conserva una afirmación limitada e identificable; no afirma que el proyecto cumpla, implemente o haya adoptado una práctica descrita por una fuente externa.

## Fuentes verificables

| ID | Fuente | Enlace verificable | Afirmación identificable que sustenta |
|---|---|---|---|
| F-IA | National Institute of Standards and Technology (NIST), *AI Risk Management Framework* | [NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework) | El marco de NIST se presenta como guía para gestionar riesgos asociados a sistemas de IA durante su ciclo de vida. |
| F-BI | Microsoft Learn, *What is Power BI?* | [Power BI overview](https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview) | Power BI se describe como una plataforma de análisis que conecta datos y permite producir información para decisiones. |
| F-ARQ | ISO/IEC/IEEE 42010:2022 | [ISO 42010](https://committee.iso.org/cms/live/live/en/sites/isoorg/contents/data/standard/07/43/74393.html) | La norma trata la descripción de arquitectura en relación con interesados, sus preocupaciones y puntos de vista. |
| F-GES | Gobierno del Reino Unido, *Project Delivery Functional Standard* | [Project Delivery Functional Standard](https://www.gov.uk/government/publications/project-delivery-functional-standard) | La norma establece expectativas para la dirección y gestión de portafolios, programas y proyectos, e incluye gobierno, planificación y control, y entrega de soluciones. |

Las descripciones de esta tabla se limitan a lo publicado en los enlaces. Una fuente externa aporta fundamento conceptual; no autoriza decisiones de negocio, datos, proveedores, mecanismos técnicos ni cumplimiento certificado.

## Mapa trazable

| Dominio | Concepto relacionado | Fuente | Afirmación respaldada | Relación con la evidencia del repositorio | Límite explícito |
|---|---|---|---|---|---|
| IA | Gestión de riesgos para sistemas de IA | F-IA | El AI RMF de NIST ofrece guía para gestionar riesgos asociados a sistemas de IA a lo largo de su ciclo de vida. | El [registro de requisitos](requirements-register.md#dudas-abiertas-y-responsable-de-validación) mantiene D-05 pendiente: fuentes, regla o modelo, significado de `REVIEW`, explicaciones y evaluación de recomendaciones. | No afirma que el proyecto use el AI RMF, tenga un modelo aprobado, datos disponibles ni recomendaciones válidas. |
| BI | Análisis de datos para apoyar decisiones | F-BI | La fuente describe una plataforma de análisis que conecta datos y produce información para decisiones. | RF-06 y D-04 del [registro de requisitos](requirements-register.md#requisitos-funcionales-trazables) exigen un catálogo aprobado antes de mostrar o interpretar indicadores. | No aprueba indicadores, fórmulas, fuentes de datos, períodos, umbrales ni un producto de BI concreto. |
| Arquitectura | Descripción arquitectónica basada en interesados y preocupaciones | F-ARQ | ISO/IEC/IEEE 42010 trata las descripciones de arquitectura mediante interesados, preocupaciones y puntos de vista. | Los [contenedores C4](architecture/c4-containers.md) y el [contexto C4](architecture/c4-context.md) describen arquitectura objetivo y distinguen capacidades de decisiones pendientes. | No declara conformidad con ISO/IEC/IEEE 42010 ni convierte el C4 en aprobación de API, datos, identidad o despliegue. |
| Gestión | Dirección y control de proyectos | F-GES | La fuente establece expectativas de dirección y gestión que incluyen gobierno, planificación y control, y entrega de soluciones. | El [registro de evidencia de eventos Scrum](scrum-artifacts-events-evidence.md) conserva artefactos y eventos propuestos como evidencia de seguimiento, sin declarar ejecución real. | No atribuye al proyecto un método aprobado, calendario, responsable, presupuesto, métrica ni conformidad con la norma. |

## Relaciones entre dominios

1. La arquitectura documenta el contexto y los límites técnicos planificados; no valida por sí sola datos ni reglas de IA o BI.
2. IA y BI dependen de decisiones verificables sobre fuentes, definiciones, evaluación y uso de datos. Esas decisiones siguen pendientes en D-04 y D-05.
3. La gestión de proyecto permite conservar evidencia de decisiones y seguimiento, pero no convierte una fuente externa ni un artefacto técnico en aprobación empresarial o académica.
4. Por tanto, las cuatro áreas se relacionan mediante trazabilidad de evidencia: una fuente respalda un concepto, mientras que los documentos del repositorio muestran qué decisiones permanecen pendientes antes de cualquier implementación.

## Límites

Este documento no implementa código, configuración, modelos, ETL, indicadores, arquitectura ejecutable, autenticación, métricas ni procesos de gestión. Tampoco selecciona proveedor, herramienta, metodología, estándar obligatorio o fuente de datos.

Los enlaces deben revisarse antes de una decisión posterior. Cualquier afirmación sobre adopción, cumplimiento, resultados o aprobación requiere evidencia adicional contrastable y una decisión explícita fuera de este mapa.

## Comprobación de aceptación

- Cada dominio —IA, BI, arquitectura y gestión— aparece en el mapa con una fuente pública verificable y una afirmación identificable respaldada por esa fuente.
- El mapa separa fundamento conceptual de evidencia del repositorio y de las decisiones pendientes, por lo que no presenta conclusiones sin referencia ni adopciones no aprobadas.

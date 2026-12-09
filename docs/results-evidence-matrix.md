# Matriz de resultados y evidencia — Calva y Calva

Esta matriz cubre [#70](https://github.com/statick88/backend/issues/70) y relaciona resultados observables con una capacidad, la [épica #37](https://github.com/statick88/backend/issues/37) y la evidencia prevista para evaluarlos. No informa resultados obtenidos, beneficios empresariales ni validación de usuarios.

## Criterio de lectura

- **Resultado observable a evaluar**: condición futura que puede revisarse cuando exista evidencia contrastable.
- **Evidencia prevista**: artefacto, prueba o fuente que aún debe aportarse o ejecutarse; no equivale a resultado.
- **PENDIENTE DE EVIDENCIA**: estado obligatorio cuando el resultado no dispone de evidencia revisada y verificable.

## Resultados observables

| ID | Capacidad | Épica | Resultado observable a evaluar | Evidencia prevista | Límite y estado |
|---|---|---|---|---|---|
| R-01 | Catálogo técnico de productos (RF-01). | [#37](https://github.com/statick88/backend/issues/37) — resultados e integración de asignaturas. | Evaluar si las operaciones del catálogo se comportan conforme al contrato técnico y sus validaciones. | Ejecución documentada de pruebas de contrato y resultados reproducibles contra el backend publicado. | **PENDIENTE DE EVIDENCIA**; no evalúa SKU, precios, stock ni reglas comerciales (D-01). |
| R-02 | Pedidos con referencia a producto (RF-02). | [#37](https://github.com/statick88/backend/issues/37) — resultados e integración de asignaturas. | Evaluar si la creación, consulta y validación de pedidos observan el contrato técnico. | Pruebas reproducibles de contrato, incluyendo casos válidos y errores documentados. | **PENDIENTE DE EVIDENCIA**; no acredita pagos, reservas, clientes, cancelaciones ni cumplimiento (D-02). |
| R-03 | Distribución y transiciones de estado (RF-03). | [#37](https://github.com/statick88/backend/issues/37) — resultados e integración de asignaturas. | Evaluar si las transiciones técnicas permitidas se comportan como especifica el contrato de distribución. | Pruebas reproducibles de transición y de rechazo de estados no permitidos. | **PENDIENTE DE EVIDENCIA**; no informa rutas, costos, transportistas, plazos ni desempeño logístico (D-03). |
| R-04 | Recomendaciones de abastecimiento (RF-04, RF-07). | [#37](https://github.com/statick88/backend/issues/37) — resultados e integración de asignaturas. | Evaluar si el intercambio backend–IA y una respuesta `REVIEW` pueden verificarse bajo un contrato publicado. | Contrato ejecutable o versión verificable, pruebas de integración y criterios de evaluación autorizados. | **PENDIENTE DE EVIDENCIA**; no declara recomendación válida, modelo, datos ni efecto comercial (D-05). |
| R-05 | Indicadores operativos (RF-06). | [#37](https://github.com/statick88/backend/issues/37) — resultados e integración de asignaturas. | Evaluar si un indicador puede mostrarse solo con nombre, período, unidad, fuente y aprobación verificables. | Catálogo de indicadores aprobado y evidencia de visualización o validación reproducible. | **PENDIENTE DE EVIDENCIA**; no presenta KPI, fórmulas, datasets, valores ni tendencias (D-04). |
| R-06 | Trazabilidad y operación responsable (RNF-01, RNF-04, RNF-05). | [#37](https://github.com/statick88/backend/issues/37) — resultados e integración de asignaturas. | Evaluar si la evidencia técnica puede vincularse a requisitos sin atribuir datos no revelados a la empresa. | Referencias versionadas, revisión de configuración autorizada y resultados de comprobaciones aplicables. | **PENDIENTE DE EVIDENCIA**; no declara permisos, privacidad, auditoría, disponibilidad ni cumplimiento (D-06). |

## Límites de interpretación

1. Las capacidades del [contexto C4](architecture/c4-context.md) son planificadas; no convierten una fila en evidencia de implementación completa, adopción o beneficio.
2. Una evidencia prevista no es evidencia obtenida. Hasta su revisión, todo resultado se mantiene **PENDIENTE DE EVIDENCIA**.
3. La matriz no proyecta reducción de costos, tiempos, errores, inventario, ventas ni otra métrica empresarial.
4. La evidencia futura debe ser contrastable y respetar el [criterio de cambio](requirements-register.md#criterio-de-cambio); no autoriza acceso a sistemas privados ni cambios de producto.

## Comprobación de aceptación

- Cada fila enlaza resultado observable, capacidad, épica y evidencia prevista.
- Todos los resultados sin evidencia revisada se identifican como **PENDIENTE DE EVIDENCIA**.
- No se presentan proyecciones ni resultados obtenidos como hechos.

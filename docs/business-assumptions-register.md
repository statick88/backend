# Registro de supuestos empresariales — Calva y Calva

Este registro cubre [#105](https://github.com/statick88/backend/issues/105). Relaciona supuestos que requieren validación con las capacidades planificadas de la plataforma; no describe hechos de Calva y Calva Cía. Ltda., ni aprueba requisitos, reglas comerciales, prioridades, datos, permisos o decisiones de producto.

## Criterio de lectura

Cada fila es un **SUPUESTO POR VALIDAR**. La capacidad afectada indica únicamente dónde una respuesta podría tener consecuencias de análisis; no obliga a implementar, cambiar ni aceptar esa capacidad. El supuesto solo puede dejar de serlo mediante una fuente contrastable y una decisión explícita, como establece el [criterio de cambio](requirements-register.md#criterio-de-cambio).

## Supuestos por validar

| ID | SUPUESTO EMPRESARIAL POR VALIDAR | Capacidad afectada | Pregunta de validación | Fuente que delimita el supuesto | Estado |
|---|---|---|---|---|---|
| A-01 | Que el catálogo comercial requiere SKU, precios, stock, proveedores, impuestos, unidades, bajas o disponibilidad. | Inventarios y catálogo técnico. | ¿Qué datos y operaciones de inventario representan el negocio y bajo qué reglas autorizadas? | [D-01](requirements-register.md#dudas-abiertas-y-responsable-de-validación) y el [contrato de productos](product-contract.md) delimitan que esos datos no están en el catálogo técnico actual. | **SUPUESTO POR VALIDAR**; no se añade ningún campo ni regla. |
| A-02 | Que el proceso de pedido requiere clientes, direcciones, pagos, reservas, cancelaciones, estados o cumplimiento. | Pedidos. | ¿Qué condiciones y significados comerciales debe tener un pedido? | [D-02](requirements-register.md#dudas-abiertas-y-responsable-de-validación) conserva esas condiciones como pendientes; el [contrato de pedidos](order-contract.md) es técnico. | **SUPUESTO POR VALIDAR**; no define un flujo comercial. |
| A-03 | Que la distribución requiere transportista, destino, rutas, fechas, costos, comprobantes o manejo de excepciones. | Distribución. | ¿Qué operación logística y excepciones son aplicables al negocio? | [D-03](requirements-register.md#dudas-abiertas-y-responsable-de-validación) mantiene la operación pendiente; el [contrato de distribución](distribution-contract.md) solo limita estados técnicos. | **SUPUESTO POR VALIDAR**; no afirma operación logística real. |
| A-04 | Que existen indicadores comerciales aprobados con fórmula, fuente, período, unidad, umbral y propietario del dato. | Indicadores operativos e inteligencia de negocios. | ¿Qué indicadores pueden mostrarse y qué evidencia autoriza su interpretación? | [D-04](requirements-register.md#dudas-abiertas-y-responsable-de-validación) exige un catálogo validado antes de calcular o interpretar métricas. | **SUPUESTO POR VALIDAR**; no crea KPI, fórmula ni dataset. |
| A-05 | Que una recomendación de abastecimiento tiene entradas, respuesta, significado operativo y evaluación definidos. | Recomendaciones. | ¿Qué fuentes, regla o modelo, explicación y criterio de evaluación son autorizados? | [D-05](requirements-register.md#dudas-abiertas-y-responsable-de-validación) y el [registro de brechas IA](ai-service-contract.md#ai-contract-gap-register) mantienen el contrato y el significado de `REVIEW` pendientes. | **SUPUESTO POR VALIDAR**; no afirma integración ni resultado de recomendación. |
| A-06 | Que propietarios, administradores y colaboradores tienen responsabilidades y límites distintos por capacidad. | Acceso y operación transversal. | ¿Qué actor necesita qué interacción y bajo qué límite verificable? | El [mapa de actores](actors-map.md) conserva la asignación individual pendiente; [D-06](requirements-register.md#dudas-abiertas-y-responsable-de-validación) no concede permisos. | **SUPUESTO POR VALIDAR**; no asigna roles ni autorizaciones. |
| A-07 | Que la interfaz y el backend tienen un despliegue o enrutamiento operativo que satisface same-origin. | Interacción interfaz–backend. | ¿Cómo se verifica el recorrido bajo una decisión documentada de despliegue? | [D-07](requirements-register.md#dudas-abiertas-y-responsable-de-validación) mantiene la decisión pendiente y no presume proxy ni CORS. | **SUPUESTO POR VALIDAR**; no elige una arquitectura de despliegue. |

## Límites de uso

1. Este registro no confirma que alguno de los supuestos sea cierto para Calva y Calva Cía. Ltda.
2. Una referencia a una capacidad planificada no convierte el supuesto en requisito ni en alcance aprobado.
3. La validación futura debe conservar la fuente contrastable y la decisión que responda la pregunta, sin acceder a sistemas privados ni atribuir datos no revelados.
4. Hasta esa validación, las decisiones pendientes del [registro de requisitos](requirements-register.md#dudas-abiertas-y-responsable-de-validación) prevalecen sobre cualquier inferencia derivada de esta tabla.

## Comprobación de aceptación

- Cada fila identifica un supuesto empresarial, la capacidad afectada y una pregunta de validación.
- Todas las filas se etiquetan como **SUPUESTO POR VALIDAR**.
- El registro no prescribe funcionalidades, datos, prioridades, reglas comerciales, responsables, permisos ni decisiones de producto.

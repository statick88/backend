# Historias verificables del alcance contextual

Este documento cubre [#43](https://github.com/statick88/backend/issues/43): historias trazadas a las capacidades aprobadas en el [contexto C4](architecture/c4-context.md) y al [registro de requisitos](requirements-register.md). Son **historias propuestas de análisis**, no aprobación empresarial ni evidencia de implementación integral.

## Actor común y límites

En cada historia, «integrante del grupo de usuarios» significa **propietario, administrador o colaborador de Calva y Calva**, según el grupo aprobado en `R-C1`. No significa que todos tengan acceso a cada operación: la asignación individual y los permisos siguen pendientes.

Las historias se limitan a inventarios, pedidos, distribución, recomendaciones e indicadores, capacidades ya enumeradas en el C4. No amplían el alcance de las ocho épicas mencionado en #43. Su inventario completo no se reconstruye ni se certifica aquí; se conserva únicamente ese subconjunto respaldado por la fuente versionada.

No se agregan fidelización, segmentación de clientes, CRM, pagos, facturación, nuevos actores ni funciones extra. Tampoco se inventan contratos IA, fórmulas, proveedores, fechas, responsables o puntos de estimación.

## HU-01 — Consultar y mantener el catálogo técnico dentro del ámbito de inventarios

**Historia:** Como integrante del grupo de usuarios, quiero crear, consultar y actualizar productos del catálogo técnico para disponer de información identificable de los productos.

- **Capacidad aprobada:** inventarios, limitada aquí al catálogo técnico ya trazado por RF-01.
- **Resultado observable:** un producto creado puede consultarse; una actualización aceptada aparece en consultas posteriores conforme al [contrato de productos](product-contract.md). Una entrada inválida se rechaza según ese contrato.
- **Evidencia:** RF-01, contrato de productos y pruebas existentes identificadas en la [guía de evidencia](test-evidence.md).
- **Estado:** implementación técnica documentada; validación comercial y asignación por actor pendientes.
- **Límite:** el catálogo no acredita stock, movimientos, disponibilidad, SKU, precios o proveedores. La gestión de inventario comercial continúa pendiente; no se declara terminada con esta historia.

## HU-02 — Registrar y consultar un pedido técnico

**Historia:** Como integrante del grupo de usuarios, quiero registrar un pedido de un producto existente y consultarlo para comprobar la solicitud técnica registrada.

- **Capacidad aprobada:** pedidos.
- **Resultado observable:** un pedido aceptado puede consultarse asociado al producto; una referencia inexistente o una entrada inválida se rechaza conforme al [contrato de pedidos](order-contract.md).
- **Evidencia:** RF-02, contrato y pruebas citadas en la guía de evidencia.
- **Estado:** implementación técnica documentada; flujo comercial y asignación por actor pendientes.
- **Límite:** no se agregan cliente, dirección, pago, reserva, cancelación o reglas de cumplimiento.

## HU-03 — Consultar y actualizar el estado técnico de una distribución

**Historia:** Como integrante del grupo de usuarios, quiero consultar una distribución asociada a un pedido y actualizar su estado permitido para observar su avance técnico.

- **Capacidad aprobada:** distribución.
- **Resultado observable:** una distribución nueva empieza en `pending`; se acepta la secuencia `pending → in_transit → delivered` y se rechaza un salto no permitido conforme al [contrato de distribución](distribution-contract.md).
- **Evidencia:** RF-03 y contrato; la guía identifica pruebas de persistencia y rechazo sin mutación.
- **Estado:** implementación técnica documentada; operación logística real y asignación por actor pendientes.
- **Límite:** no se inventan transportistas, rutas, fechas, costos, comprobantes ni excepciones operativas.

## HU-04 — Distinguir una recomendación válida de un resultado no utilizable

**Historia:** Como integrante del grupo de usuarios, quiero distinguir una recomendación válida de una respuesta vacía, inválida o con error de integración para no tratar un resultado no válido como recomendación.

- **Capacidad aprobada:** recomendaciones para apoyar decisiones.
- **Resultado observable:** una respuesta inválida no se presenta como recomendación válida; los resultados válidos, vacíos y con error se distinguen conforme al contrato que se valide. No se fijan aquí payloads, rutas ni códigos nuevos.
- **Evidencia:** RF-04/RF-07 y [registro de brechas del servicio IA](ai-service-contract.md).
- **Estado:** integración backend–IA y validación de datos/modelo pendientes. RF-07 figura técnicamente implementado en el frontend según el registro, pero esta historia no verifica ese repositorio ni el recorrido entre servicios.
- **Límite:** no se atribuye aprobación a un transporte, timeout, proveedor, modelo o esquema; tampoco se transforma una respuesta en una decisión automática de stock.

## HU-05 — Consultar únicamente indicadores aprobados y completos

**Historia:** Como integrante del grupo de usuarios, quiero distinguir indicadores aprobados y completos de resultados vacíos, incompletos o con error para interpretar únicamente información respaldada.

- **Capacidad aprobada:** indicadores operativos.
- **Resultado observable:** solo se muestra un indicador cuando el catálogo aprobado aporta nombre, período, unidad y fuente, conforme a RF-06; un resultado vacío, incompleto o con error se distingue sin calcular métricas nuevas.
- **Evidencia:** RF-06 y duda D-04 del registro.
- **Estado:** pendiente del catálogo validado y de la definición del recorrido verificable; no existe aquí evidencia de cálculo o de BI implementado.
- **Límite:** no se inventan fórmulas, valores, umbrales, datasets, visualizaciones ni responsables del dato.

## Trazabilidad y futura validación

| Historia | Actor | Capacidad contextual | Requisito | Evidencia que permite evaluar el resultado | Escenario de aceptación previsto | Estado de revisión |
|---|---|---|---|---|---|---|
| HU-01 | Grupo de usuarios de `R-C1`; asignación individual pendiente. | Inventarios: catálogo técnico, no stock. | RF-01 | Contrato de productos y evidencia técnica acotada; validación comercial pendiente. | [P01, P02 y P03](acceptance-scenarios.md#rf-01--technical-product-catalog) (técnicos previstos). | Revisión comercial pendiente; referencias técnicas no son PASS ni aceptación empresarial o académica. |
| HU-02 | Mismo grupo contextual; asignación individual pendiente. | Pedidos. | RF-02 | Contrato de pedidos y persistencia/rechazos identificados por la guía. | [O01, O02 y O03](acceptance-scenarios.md#rf-02--technical-product-requests) (técnicos previstos). | Revisión comercial pendiente; referencias técnicas no son PASS ni aceptación empresarial o académica. |
| HU-03 | Mismo grupo contextual; asignación individual pendiente. | Distribución. | RF-03/RF-05 | Contrato técnico de estados; no aprobación logística ni recorrido frontend validado aquí. | [D01, D02, D03, D04, D05 y D06](acceptance-scenarios.md#rf-03--technical-distribution-state-sequence) (técnicos previstos para RF-03). | Revisión logística pendiente; no hay aceptación frontend de RF-05 ni aceptación empresarial o académica. |
| HU-04 | Mismo grupo contextual; asignación individual pendiente. | Recomendaciones. | RF-04/RF-07 | Contrato y datos IA pendientes; no se declara satisfecho un recorrido integral. | PENDIENTE DE ESCENARIO / REVISIÓN. | PENDIENTE DE ESCENARIO / REVISIÓN. |
| HU-05 | Mismo grupo contextual; asignación individual pendiente. | Indicadores. | RF-06 | Catálogo/fuente pendientes; no se declara satisfecha la historia. | PENDIENTE DE ESCENARIO / REVISIÓN. | PENDIENTE DE ESCENARIO / REVISIÓN. |

Los resultados observables son criterios de lectura de las historias, no actas de aceptación. La evidencia técnica existente no resuelve por sí sola las dudas de negocio del registro. Las asignaciones por actor deben validarse antes de derivar permisos.

## Comprobación de aceptación

- Cada historia identifica actor contextual, una capacidad del C4 y un resultado observable.
- Las cinco capacidades nombradas por #43 quedan trazadas sin ampliar el alcance.
- Fidelización y funciones ajenas quedan expresamente excluidas.
- Los estados pendientes se conservan; no se convierten historias propuestas en capacidades nuevas implementadas.

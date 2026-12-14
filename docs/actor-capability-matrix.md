# Matriz actor-capacidad: evidencia y asignaciones pendientes

Esta matriz cubre [#80](https://github.com/statick88/backend/issues/80), con el [mapa de actores de #42](actors-map.md) como prerrequisito. **Está acreditada la relación grupal con la plataforma; no está acreditado qué consulta o utiliza cada actor individual.** Ninguna celda concede acceso ni decide autorización.

## Cómo interpretar la matriz

- **Hecho contextual:** `R-C1` del [contexto C4](architecture/c4-context.md) vincula al grupo de propietarios, administradores y colaboradores con la plataforma planificada. No asigna operaciones individuales.
- **Evidencia técnica:** los contratos y requisitos muestran capacidades técnicas o previstas, no su aprobación comercial ni quién puede utilizarlas.
- **H — hipótesis pendiente de validación:** falta confirmar si el actor consulta o utiliza la capacidad y en qué condiciones. No significa acceso permitido, prohibido por una regla implementada ni exclusión del actor.

El catálogo de productos se separa de inventario: disponer de productos no acredita existencias ni movimientos. Esta separación hace visible el límite de RF-01; no incorpora una capacidad comercial nueva.

## Actor × capacidad

Cada celda conserva explícitamente la pregunta pendiente; no propone una asignación como aprobada.

| Actor contextual | Productos | Inventario | Pedidos | Distribución | Recomendaciones | Indicadores |
|---|---|---|---|---|---|---|
| Propietarios de Calva y Calva | H: confirmar si consulta o usa el catálogo. | H: confirmar si consulta o usa inventario. | H: confirmar si consulta o usa pedidos. | H: confirmar si consulta o usa distribución. | H: confirmar si consulta o usa recomendaciones. | H: confirmar si consulta indicadores. |
| Administradores de Calva y Calva | H: confirmar si consulta o usa el catálogo. | H: confirmar si consulta o usa inventario. | H: confirmar si consulta o usa pedidos. | H: confirmar si consulta o usa distribución. | H: confirmar si consulta o usa recomendaciones. | H: confirmar si consulta indicadores. |
| Colaboradores de Calva y Calva | H: confirmar si consulta o usa el catálogo. | H: confirmar si consulta o usa inventario. | H: confirmar si consulta o usa pedidos. | H: confirmar si consulta o usa distribución. | H: confirmar si consulta o usa recomendaciones. | H: confirmar si consulta indicadores. |

Las dieciocho celdas son hipótesis porque ninguna fuente citada acredita una asignación individual. El nombre «administrador» no implica privilegios de software. La [matriz de necesidades de acceso](access-needs-matrix.md) conserva por separado los límites pendientes de las cinco capacidades contextuales; este documento no los reemplaza ni los resuelve.

## Evidencia por capacidad y límites

| Capacidad | Fuente verificable | Qué acredita y qué no |
|---|---|---|
| Productos | [Contrato de productos](product-contract.md), RF-01 del [registro de requisitos](requirements-register.md). | Catálogo técnico con creación, listado, consulta y actualización. No acredita uso por un actor concreto, stock ni reglas comerciales. |
| Inventario | `R-C1`, mapa de actores y D-01 del registro. | Alcance contextual previsto. El catálogo no prueba existencias o movimientos implementados ni quién los utiliza. |
| Pedidos | [Contrato de pedidos](order-contract.md), RF-02 y D-02. | Operaciones técnicas de creación, listado y consulta. No prueba asignación individual, estados de pedido ni flujo comercial validado. |
| Distribución | [Contrato de distribución](distribution-contract.md), RF-03/RF-05 y D-03. | Operaciones y estados técnicos documentados. No acredita responsabilidad logística individual ni permisos para cambiar estados. |
| Recomendaciones | [Límite backend–IA](ai-service-contract.md), RF-04/RF-07 y D-05. | Capacidad prevista y límites de integración/evidencia registrados. No acredita un usuario individual, una decisión automática ni validación empresarial. |
| Indicadores | RF-06 y D-04 del registro. | Consulta prevista condicionada a indicadores aprobados. No define fórmulas, fuentes ni asignación individual de consulta. |

Las referencias RF/D conservan el estado de su fuente; esta matriz no cambia requisitos ni afirma implementación por la mera existencia de un enlace.

## Evidencia necesaria para cambiar una celda

Una asignación solo dejará de ser hipótesis cuando se conserve una fuente o decisión verificable que identifique actor, capacidad e interacción concreta de consulta o uso. La evidencia debe distinguir alcance grupal de asignación individual y validación comercial de implementación técnica.

Esa confirmación documenta una necesidad; **no autoriza acceso por sí sola**. Los límites y decisiones de autorización continúan en la matriz de acceso y D-06, sin crear cuentas, roles, permisos, responsables o fechas. Mientras falte evidencia, se conserva H.

## Comprobación de aceptación de #80

- La matriz distingue los tres actores y las seis capacidades solicitadas, con evidencia y límites por capacidad.
- Las dieciocho relaciones individuales sin evidencia permanecen como hipótesis explícitas; no se infieren permisos ni exclusiones.
- El mapa de #42 y la relación grupal `R-C1` se mantienen sin alterar su significado.

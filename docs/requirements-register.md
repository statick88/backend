# Registro de requisitos — Calva y Calva Cía. Ltda.

**Estado:** consolidación técnica verificable para `backend#7`; no sustituye validación empresarial.

## Alcance y evidencia

La ficha autoritativa del proyecto define una plataforma web con IA e inteligencia de negocios para gestionar inventarios, pedidos, abastecimiento y distribución en Calva y Calva Cía. Ltda., Loja, para propietarios, administradores y colaboradores ([contexto local](github-project-context.md)).

La investigación pública disponible identifica a la entidad como comercio/distribuidor de Loja, pero no acredita catálogo vigente, precios, existencias, proveedores ni políticas comerciales ([propuesta de contrato de productos](calva-y-calva-product-contract-proposal.md)). Por ello, los contratos técnicos listados abajo no se presentan como reglas operativas reales de la empresa.

## Requisitos funcionales trazables

| ID | Requisito verificable | Evidencia | Estado |
|---|---|---|---|
| RF-01 | Gestionar el catálogo técnico mediante `id`, `name` y `category`; crear, listar, consultar y actualizar; rechazar entradas inválidas; no exponer borrado. | `docs/product-contract.md` | Implementado técnicamente; semántica comercial pendiente. |
| RF-02 | Registrar pedidos de un producto existente con UUID y cantidad entera permitida; crear, listar y consultar; informar errores `400` y `404` conforme al contrato. | `docs/order-contract.md` | Implementado técnicamente; flujo comercial pendiente. |
| RF-03 | Registrar una distribución para un pedido existente, iniciar en `pending` y permitir únicamente `pending → in_transit → delivered`; crear, listar, consultar y actualizar estado. | `docs/distribution-contract.md` | Implementado técnicamente; operación logística pendiente. |
| RF-04 | Validar y retransmitir solicitudes de recomendación con fecha e ítems; devolver únicamente `REVIEW` y explicación del servicio IA, sin derivar reglas de stock. | [backend#23](https://github.com/statick88/backend/issues/23) y contrato IA local | Pendiente de publicación del backend; modelo y datos operativos pendientes. |
| RF-05 | Mostrar distribución con operaciones same-origin y distinguir carga, vacío, rechazo y error. | `frontend README.md` (PR #45) | Implementado técnicamente. |
| RF-06 | Mostrar indicadores solo si están aprobados y contienen nombre, período, unidad y fuente; distinguir vacío, incompleto y error sin calcular métricas. | `odd/tasks/indicator-contract.md` | Pendiente de catálogo de indicadores. |
| RF-07 | Mostrar recomendaciones válidas, vacías, inválidas o con error de integración sin presentar una respuesta inválida como recomendación. | `frontend#36`, PR #45 | Implementado técnicamente. |

> Las rutas sin prefijo son archivos del repositorio backend. La evidencia del frontend se identifica por su PR publicado; no se duplica ni se interpreta como una regla comercial.

## Requisitos no funcionales trazables

| ID | Requisito verificable | Evidencia | Estado |
|---|---|---|---|
| RNF-01 | Mantener trazabilidad entre evidencia pública, decisiones técnicas y requisitos; no atribuir a la empresa datos no revelados ni acceder a sistemas privados. | `reports/calva-y-calva-product-contract-proposal.md` | Obligatorio. |
| RNF-02 | Preservar integridad referencial entre producto→pedido y pedido→distribución mediante UUID y claves foráneas PostgreSQL. | `docs/order-contract.md`, `docs/distribution-contract.md` | Implementado técnicamente. |
| RNF-03 | Rechazar entradas inválidas sin persistir cambios no autorizados; distinguir errores de IA: `400`, `503` y `502`. | [backend#23](https://github.com/statick88/backend/issues/23) y contrato IA local | Pendiente de publicación del backend. |
| RNF-04 | Informar indisponibilidad mediante `/health` cuando PostgreSQL no esté listo. | `src/app.controller.ts` | Implementado técnicamente. |
| RNF-05 | Obtener la conexión de base de datos desde `DATABASE_URL` sin credenciales embebidas. | `src/config/database.ts` | Implementado técnicamente. |
| RNF-06 | Aplicar timeout configurable al servicio IA, con valor por defecto de 5 segundos, y validar su respuesta antes de retornarla. | [backend#23](https://github.com/statick88/backend/issues/23) y contrato IA local | Pendiente de publicación del backend. |
| RNF-07 | Requerir enrutamiento same-origin para navegación frontend↔backend; no se asume proxy ni CORS. | `frontend README.md` (PR #45) | Pendiente de decisión de despliegue. |

## Dudas abiertas y responsable de validación

| ID | Duda abierta | Responsable de validación |
|---|---|---|
| D-01 | Catálogo real: SKU, precios, stock, proveedor, impuestos, unidades, bajas y disponibilidad. | Representante autorizado de inventario/comercial de Calva y Calva. |
| D-02 | Semántica de pedido: cliente, dirección, pago, reserva, cancelación, estados y cumplimiento. | Responsable comercial y de operaciones de Calva y Calva. |
| D-03 | Operación de distribución: transportista, destino, rutas, fechas, costos, comprobantes y excepciones. | Responsable de logística/despacho de Calva y Calva. |
| D-04 | Indicadores: definición, fórmula, fuente, período, unidad, umbrales y propietario del dato. | Responsable de negocio y responsable BI/analítica designados por Calva y Calva. |
| D-05 | Recomendaciones: fuentes, regla/modelo, significado operativo de `REVIEW`, explicaciones y evaluación. | Responsable de abastecimiento de Calva y Calva y responsable IA/datos del proyecto. |
| D-06 | Autenticación, autorización, privacidad, retención, auditoría, respaldos, disponibilidad y rendimiento. | Patrocinador del proyecto para prioridad; líder técnico/seguridad para especificación y pruebas. |
| D-07 | Enrutamiento y despliegue same-origin entre navegador y backend. | Liderazgo técnico de frontend, backend e infraestructura. |

## Criterio de cambio

Un requisito de negocio pendiente solo podrá cambiar de estado cuando su responsable aporte una fuente o decisión verificable. Hasta entonces, se conserva como duda y no autoriza cambios de reglas comerciales, métricas, analítica ni automatización.

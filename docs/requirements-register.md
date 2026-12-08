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

## Registro de validación de las dudas — #79

Las fuentes de esta matriz son **previstas y todavía no aportadas como validación**. Cada decisión sigue pendiente; una implementación técnica no confirma por sí sola reglas comerciales, permisos, datos o aceptación empresarial. El [contexto C4](architecture/c4-context.md) respalda las capacidades de alto nivel, no las respuestas a estas dudas.

La tabla anterior se conserva como antecedente, incluidas sus referencias de validación. Esta ampliación **no asigna responsables ni fechas**, no crea obligaciones nominales y no convierte una fuente prevista en evidencia recibida.

| Duda | Fuente prevista, no acreditada como recibida | Decisión pendiente | Capacidad que quedaría afectada y trazabilidad | Estado de validación |
|---|---|---|---|---|
| D-01 | Catálogo y reglas de inventario documentados y autorizados para su uso en el proyecto, en una versión verificable. | Confirmar qué información y operaciones de inventario representan el negocio, sin deducirlas del catálogo técnico. | Inventarios y catálogo; RF-01, con impacto en las asociaciones de RNF-02. | PENDIENTE; no autoriza stock, movimientos ni reglas comerciales. |
| D-02 | Descripción validada del proceso de pedidos y sus reglas, con referencia que pueda contrastarse. | Confirmar el significado comercial del pedido y sus condiciones, sin asumir pagos, reservas o cancelaciones. | Pedidos; RF-02 y sus relaciones de RNF-02. | PENDIENTE; no modifica el contrato técnico existente. |
| D-03 | Descripción y evidencia autorizada del proceso de despacho/distribución, identificables por versión. | Confirmar el significado operativo de los estados y las excepciones logísticas. | Distribución y su presentación; RF-03/RF-05 y relaciones de RNF-02. | PENDIENTE; la secuencia técnica no acredita la operación logística real. |
| D-04 | Catálogo de indicadores aprobado y documentación de sus definiciones, fuentes y unidades. | Confirmar cuáles indicadores pueden mostrarse y qué evidencia sustenta su interpretación; no derivar fórmulas nuevas. | Indicadores e inteligencia de negocios; RF-06. | PENDIENTE; no autoriza métricas, cálculos ni datasets. |
| D-05 | Contrato backend–IA validado y documentación autorizada de datos, significado de la recomendación y evaluación. | Confirmar entradas, respuestas, errores y condiciones de evaluación del servicio antes de afirmar integración o resultado de negocio. | Recomendaciones; RF-04/RF-07, RNF-03/RNF-06. | PENDIENTE; no selecciona modelo, transporte ni contrato ejecutable. |
| D-06 | Necesidades de acceso y condiciones de seguridad/operación validadas mediante una decisión verificable, sin recopilar credenciales ni datos privados. | Confirmar límites por actor y condiciones de privacidad, retención, auditoría, respaldo, disponibilidad y rendimiento. | Acceso y operación transversal de las cinco capacidades; RNF-01/RNF-04/RNF-05 y asignaciones individuales aún desconocidas. | PENDIENTE; no concede permisos ni elige mecanismos o umbrales. |
| D-07 | Decisión documentada de enrutamiento/despliegue y evidencia de un recorrido entre interfaz y backend bajo esa decisión. | Confirmar cómo se satisface same-origin y cómo se verificará la comunicación, sin asumir proxy ni CORS. | Interacción interfaz–backend de las capacidades; RF-05/RF-07 y RNF-07. | PENDIENTE; no afirma que exista un despliegue integrado. |

Los identificadores RF/RNF ubican el impacto de cada duda; no cambian sus textos ni estados. Las siete filas conservan las preguntas originales y no añaden capacidades. Las fuentes previstas deberán poder aportarse por un canal autorizado, sin acceder a sistemas privados ni inventar datos de la empresa.

Una duda solo puede resolverse al conservar una fuente contrastable y la decisión explícita que responda la pregunta. Registrar esa evidencia no equivale por sí solo a aprobar funcionalidades; rige el criterio de cambio siguiente. Los enlaces heredados o las referencias a otros repositorios no sustituyen esa validación.

## Criterio de cambio

Un requisito de negocio pendiente solo podrá cambiar de estado cuando su responsable aporte una fuente o decisión verificable. Hasta entonces, se conserva como duda y no autoriza cambios de reglas comerciales, métricas, analítica ni automatización.

# Problema comercial, impacto y evidencia — Calva y Calva

Este documento cubre [#67](https://github.com/statick88/backend/issues/67). Organiza evidencia pública versionada para el diagnóstico de una plataforma destinada a Calva y Calva Cía. Ltda.; no mide la operación de la empresa ni convierte capacidades técnicas en reglas comerciales verificadas.

## Criterio de lectura

- **Respaldado**: la afirmación se limita a lo que declara una fuente enlazada.
- **Límite de evidencia**: identifica qué no permite concluir la fuente.
- **SUPUESTO POR VALIDAR**: pregunta o impacto posible sin fuente que lo acredite; no es un hallazgo ni una decisión.

## Matriz problema-impacto-evidencia

| ID | Problema o necesidad documentada | Impacto relacionado | Evidencia verificable | Límite de evidencia | Estado |
|---|---|---|---|---|---|
| E-01 | La plataforma planificada busca gestionar inventarios, pedidos y distribución, y apoyar decisiones comerciales mediante recomendaciones de abastecimiento e indicadores operativos. | Delimita las áreas que el proyecto pretende apoyar: operación comercial, abastecimiento e información para decisiones. | [Contexto C4](architecture/c4-context.md) describe ese propósito y alcance. | Es una arquitectura planificada; no acredita una necesidad medida, el proceso actual ni una mejora ya obtenida por Calva y Calva. | Respaldado como contexto de proyecto. |
| E-02 | El catálogo técnico solo contempla `id`, `name` y `category`. | Sin reglas comerciales validadas no se puede usar este catálogo para diagnosticar precios, existencias, proveedores, disponibilidad o SKU. | [Contrato de productos](product-contract.md) delimita los campos y exclusiones; [D-01](requirements-register.md#dudas-abiertas-y-responsable-de-validación) conserva la información comercial real como pendiente. | La exclusión técnica no prueba que la empresa no posea esos datos internamente. | Respaldado como límite de representación técnica. |
| E-03 | El backend registra pedidos de productos existentes con UUID y cantidad válida. | El flujo técnico permite trazar producto→pedido, pero no permite evaluar condiciones comerciales del pedido. | [Contrato de pedidos](order-contract.md) define el recurso técnico; [D-02](requirements-register.md#dudas-abiertas-y-responsable-de-validación) mantiene cliente, pago, reserva, cancelación y cumplimiento pendientes. | No acredita el proceso de venta real, sus volúmenes ni sus incidencias. | Respaldado como cobertura técnica acotada. |
| E-04 | La distribución técnica empieza en `pending` y limita las transiciones a `pending → in_transit → delivered`. | Puede representar una secuencia técnica, pero no permite diagnosticar costos, rutas, transportistas, plazos o excepciones logísticas. | [Contrato de distribución](distribution-contract.md) define la secuencia; [D-03](requirements-register.md#dudas-abiertas-y-responsable-de-validación) conserva la operación logística como pendiente. | La secuencia no equivale a evidencia de operación de distribución de Calva y Calva. | Respaldado como cobertura técnica acotada. |
| E-05 | Los indicadores solo pueden mostrarse si están aprobados y contienen nombre, período, unidad y fuente. | Hasta que exista un catálogo validado, no corresponde calcular, interpretar ni comparar KPI comerciales. | RF-06 y [D-04](requirements-register.md#dudas-abiertas-y-responsable-de-validación) exigen catálogo, definición, fuente, período, unidad, umbrales y responsable del dato. | No existen en esta evidencia fórmulas, datasets, valores ni tendencias de Calva y Calva. | Respaldado como brecha de gobernanza de datos. |
| E-06 | **SUPUESTO POR VALIDAR:** que un backend publicado valida o retransmite una respuesta `REVIEW` de recomendaciones. | Sin un contrato y una integración verificables no corresponde afirmar una recomendación de abastecimiento, su resultado técnico ni su impacto comercial. | RF-04 figura como pendiente de publicación; [#23](https://github.com/statick88/backend/issues/23) permanece abierta; el [contrato IA](ai-service-contract.md#ai-contract-gap-register) declara `REVIEW` y el intercambio como referencias pendientes; [AppModule](../src/app.module.ts) solo registra controladores de productos, pedidos y distribuciones. | Estas fuentes no prueban un comportamiento de recomendaciones publicado, un contrato ejecutable, proveedor, modelo, calidad, adopción ni efecto comercial. | **SUPUESTO POR VALIDAR**; límite pendiente de integración y negocio. |
| E-07 | Propietarios, administradores y colaboradores son beneficiarios contextuales de la plataforma. | Las responsabilidades y límites individuales deben validarse antes de atribuir necesidades, permisos o impactos por persona. | [Mapa de actores](actors-map.md) identifica el grupo y conserva las asignaciones individuales pendientes; [D-06](requirements-register.md#dudas-abiertas-y-responsable-de-validación) mantiene acceso y operación sin validar. | No se presume que un actor use una capacidad, tenga un permiso o sea responsable de un proceso. | Respaldado como límite de asignación. |

## Supuestos por validar

| ID | SUPUESTO POR VALIDAR | Evidencia necesaria para evaluarlo | Relación con la matriz |
|---|---|---|---|
| S-01 | Que el control de existencias, el abastecimiento o el seguimiento de pedidos presentan una deficiencia actual y medible en Calva y Calva. | Fuente empresarial autorizada que describa el proceso actual y métricas o incidencias contrastables. | No puede deducirse de E-01, que solo declara el propósito del proyecto. |
| S-02 | Que SKU, precios, stock, proveedores, impuestos, unidades, bajas y disponibilidad son datos y reglas aplicables al negocio bajo un significado concreto. | Catálogo y reglas comerciales versionados y autorizados. | E-02; D-01. |
| S-03 | Que pagos, reservas, cancelaciones, clientes, direcciones y cumplimiento forman parte del proceso de pedidos que debe resolver la plataforma. | Descripción validada del proceso comercial y sus reglas. | E-03; D-02. |
| S-04 | Que rutas, transportistas, fechas, costos, comprobantes y excepciones describen la operación de distribución que debe soportarse. | Proceso logístico autorizado y evidencia operativa contrastable. | E-04; D-03. |
| S-05 | Que existe un conjunto de KPI, fórmulas, fuentes, umbrales y responsables aprobado para decisiones comerciales. | Catálogo de indicadores con definiciones y propietarios de datos. | E-05; D-04. |
| S-06 | Que una recomendación `REVIEW` tiene significado operativo, es evaluable y produce un efecto comercial. | Datos y contrato IA validados, más criterio de evaluación autorizado. | E-06; D-05. |
| S-07 | Que cada propietario, administrador o colaborador tiene responsabilidades y permisos definidos para una capacidad concreta. | Decisión verificable de asignación por actor y límites de acceso. | E-07; D-06. |

## Uso de la matriz

La matriz permite distinguir el contexto documentado y la cobertura técnica de los datos necesarios para un diagnóstico empresarial. Una fila respaldada no autoriza cambios funcionales, cálculos, automatización ni acceso a información privada. Un supuesto solo deja de serlo al conservar una fuente contrastable y una decisión explícita, conforme al [criterio de cambio](requirements-register.md#criterio-de-cambio).

## Comprobación de aceptación

- La matriz relaciona necesidad o límite de gestión comercial, impacto y evidencia disponible para Calva y Calva Cía. Ltda.
- Las afirmaciones sin evidencia empresarial verificable se identifican como **SUPUESTO POR VALIDAR**.
- Los enlaces apuntan a documentos versionados del repositorio; no se atribuyen datos internos ni resultados operativos a la empresa.

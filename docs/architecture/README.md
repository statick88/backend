# Arquitectura planificada

Este índice reúne los diagramas C4 para la plataforma de inventarios, pedidos y distribución de Calva y Calva Cía. Ltda. Cubre las tarjetas **#46** y **#84** y distingue la arquitectura objetivo de las capacidades implementadas. No da por terminada la plataforma ni las tarjetas posteriores.

## Lectura rápida

1. Revise el [contexto C4](c4-context.md): alcance, personas y límites.
2. Continúe con los [contenedores C4](c4-containers.md): responsabilidades planificadas.
3. Use el estado y las fuentes siguientes antes de convertir el diseño en contratos o implementación.

## Alcance aprobado

| Tema | Definición de Project 9 |
|---|---|
| Problema | Mejorar el control de existencias, la planificación de abastecimiento y el seguimiento de pedidos mediante un sistema centralizado con IA e inteligencia de negocios. |
| Objetivo | Implementar una plataforma web inteligente para inventarios, pedidos y distribución, con recomendaciones de abastecimiento e indicadores operativos para apoyar decisiones comerciales. |
| Beneficiarios | Propietarios, administradores y colaboradores de Calva y Calva Cía. Ltda. |
| Pila planificada | Angular, NestJS, FastAPI y PostgreSQL. |

Fuente principal: [GitHub Project 9](https://github.com/users/statick88/projects/9). La definición del Project prevalece para este borrador.

## Estado del diseño frente a la implementación

| Área | Planificado por este diseño | Implementación observada localmente |
|---|---|---|
| Frontend | Angular es el contenedor web. | Vistas de indicadores, recomendaciones y distribución; contratos relativos `/api/distributions` y `/api/recommendations`. No calcula métricas ni genera recomendaciones. |
| Backend | NestJS concentra la API. | APIs persistentes de productos, pedidos y distribución; `/health` comprueba disponibilidad de PostgreSQL. |
| Servicio IA | FastAPI es el límite previsto para recomendaciones. | Solo `GET /health` devuelve `{"status":"ok"}`; sin inferencia ni modelos. |
| Persistencia | PostgreSQL almacena datos de la plataforma. | Tablas de productos, pedidos y distribución, claves foráneas y restricciones; inicialización de esquema en ejecución, sin migraciones versionadas. |
| Integración | Angular → NestJS → PostgreSQL y NestJS → FastAPI. | NestJS–PostgreSQL implementado. El enrutamiento same-origin del navegador y la integración NestJS–IA siguen pendientes. |

Los entornos de desarrollo, recarga y CI y el entrypoint versionado `compose.stack.yaml` están publicados. El arranque coordinado no equivale a integración funcional completa. Consulte los contratos de [productos](../product-contract.md), [pedidos](../order-contract.md) y [distribución](../distribution-contract.md).

## Orden de trabajo y límites

| Orden | Tarjeta | Resultado esperado | Estado en este borrador |
|---|---|---|---|
| 1 | [#46](https://github.com/statick88/backend/issues/46) | Contexto: personas, plataforma y límites externos. | Cubierta por `c4-context.md`. |
| 2 | [#84](https://github.com/statick88/backend/issues/84) | Contenedores y responsabilidades de la pila planificada. | Cubierta por `c4-containers.md`. |
| Después | [#13](https://github.com/statick88/backend/issues/13), [#47](https://github.com/statick88/backend/issues/47), [#85](https://github.com/statick88/backend/issues/85) | Operaciones, contratos, entradas, salidas y errores de API. | Hay contratos de productos, pedidos y distribución; las demás operaciones y su aceptación se revisan en sus tarjetas. |
| Después | [#14](https://github.com/statick88/backend/issues/14), [#48](https://github.com/statick88/backend/issues/48), [#86](https://github.com/statick88/backend/issues/86) | Esquema/ER, migración y validación de datos. | Hay tablas, claves y restricciones implementadas; el ER formal, las migraciones versionadas y su aceptación se revisan en sus tarjetas. |
| Después | [#49](https://github.com/statick88/backend/issues/49), [#87](https://github.com/statick88/backend/issues/87) | Matriz de acceso y autenticación. | Pendiente; no se asignan permisos ni mecanismo de autenticación. |
| Después | [#16](https://github.com/statick88/backend/issues/16), [#50](https://github.com/statick88/backend/issues/50), [#88](https://github.com/statick88/backend/issues/88) | Límite e intercambio verificable backend–IA. | Pendiente; no se decide transporte, contrato ni proveedor. |

La dependencia de componentes C4 #12 no se da por completada: estos documentos solo expresan el alcance de #46 y #84.

## Convenciones de revisión

- **Plataforma** significa el sistema central planificado, no un sistema ya desplegado.
- **Pendiente** señala una decisión o sistema que no está aprobado; no se dibuja como integración activa.
- Cada flecha Mermaid usa un identificador `R-*`; su tabla de trazabilidad enlaza la fuente aprobada.
- No hay proveedor externo, autenticación, autorización por rol, endpoints, versiones, ORM, cola, nube ni contrato de intercambio decidido.

## Estado de entrega

Los artefactos de #46 y #84 son este índice y los dos diagramas enlazados. Su entrega documental no cierra #12 ni las tarjetas posteriores de contratos, datos, acceso e IA. La revisión estructural cubre límites, responsabilidades, relaciones y trazabilidad; el render visual Mermaid no se verificó localmente.

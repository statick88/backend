# C4 nivel 2 — Contenedores planificados

La plataforma planificada se divide en un frontend Angular, una aplicación/API NestJS, un servicio FastAPI para recomendaciones y PostgreSQL para persistencia. Este diagrama cubre la tarjeta [#84](https://github.com/statick88/backend/issues/84) y depende del contexto de [#46](https://github.com/statick88/backend/issues/46).

## Semántica C4 y límite

| Elemento | Significado en este diagrama |
|---|---|
| **Container** | Aplicación o proceso desplegable planificado con una responsabilidad delimitada. |
| **Database** | Almacenamiento persistente planificado; no describe tablas ni modelo de datos. |
| **System boundary** | Delimita la plataforma web inteligente planificada. |
| Flecha | Relación arquitectónica prevista, no evidencia de una conexión implementada ni de un contrato decidido. |

```mermaid
flowchart LR
    subgraph S["System boundary: Plataforma web inteligente (planificada)"]
        A["Container: Frontend Angular<br/>Experiencia web para inventarios, pedidos y distribución"]
        N["Container: Aplicación/API NestJS<br/>Capacidades de la plataforma y límite de integración"]
        F["Container: Servicio FastAPI<br/>Límite para recomendaciones de abastecimiento"]
        D[("Database: PostgreSQL<br/>Persistencia planificada")]
    end
    A -->|"R-K1: solicita capacidades de la plataforma"| N
    N -->|"R-K2: persiste datos de la plataforma"| D
    N -->|"R-K3: solicita recomendaciones"| F
```

## Responsabilidades

| Contenedor | Tecnología planificada | Responsabilidad | Límite explícito |
|---|---|---|---|
| Frontend | Angular | Proveer la experiencia web de inventarios, pedidos y distribución. | No se decide autenticación, permisos ni contrato con la API. |
| Aplicación/API | NestJS | Concentrar las capacidades de la plataforma y actuar como límite hacia persistencia y recomendaciones. | Existen contratos de productos, pedidos y distribución con validación; el intercambio con IA y la autenticación no están implementados. |
| Servicio de recomendaciones | FastAPI | Delimitar la capacidad de recomendaciones de abastecimiento. | No se define modelo, entrenamiento, proveedor, contrato ni acceso directo a datos. |
| Persistencia | PostgreSQL | Persistir productos, pedidos y distribución mediante NestJS. | Hay tablas, claves foráneas y restricciones; no hay migraciones versionadas ni acceso directo desde FastAPI. |

## Relaciones y trazabilidad

| ID | Relación planificada | Fuente aprobada | Capacidad o requisito enlazado |
|---|---|---|---|
| R-K1 | Angular → NestJS | [Project 9](https://github.com/users/statick88/projects/9), [#84](https://github.com/statick88/backend/issues/84) | Plataforma web para inventarios, pedidos y distribución; #84 exige nombrar Angular y NestJS con responsabilidades y relaciones. |
| R-K2 | NestJS → PostgreSQL | [Project 9](https://github.com/users/statick88/projects/9), [#84](https://github.com/statick88/backend/issues/84) | Sistema centralizado y pila PostgreSQL planificada; #84 exige su relación sin fijar diseño de datos. |
| R-K3 | NestJS → FastAPI | [Project 9](https://github.com/users/statick88/projects/9), [#84](https://github.com/statick88/backend/issues/84) | Recomendaciones de abastecimiento y pila FastAPI planificada; #84 exige su relación sin seleccionar proveedor. |

No se dibujan flechas FastAPI → PostgreSQL, navegador → FastAPI ni frontend → PostgreSQL: esas integraciones no están aprobadas.

## Decisiones pendientes

| Tema | Tarjetas posteriores | Estado |
|---|---|---|
| Operaciones y contratos de API | [#13](https://github.com/statick88/backend/issues/13), [#47](https://github.com/statick88/backend/issues/47), [#85](https://github.com/statick88/backend/issues/85) | Productos, pedidos y distribución tienen contratos; quedan las demás operaciones y la aceptación de esas tarjetas. |
| Esquema y migración de datos | [#14](https://github.com/statick88/backend/issues/14), [#48](https://github.com/statick88/backend/issues/48), [#86](https://github.com/statick88/backend/issues/86) | Hay tablas, claves foráneas y restricciones; ER formal, migraciones versionadas y aceptación pendientes. |
| Acceso | [#49](https://github.com/statick88/backend/issues/49), [#87](https://github.com/statick88/backend/issues/87) | Matriz de acceso y autenticación pendientes. |
| Intercambio backend–IA | [#16](https://github.com/statick88/backend/issues/16), [#50](https://github.com/statick88/backend/issues/50), [#88](https://github.com/statick88/backend/issues/88) | Contrato verificable, transporte y cualquier proveedor pendientes. |

## Diferencia con el estado actual

El diagrama expresa la arquitectura objetivo; cada relación tiene distinto grado de entrega:

| Relación | Estado implementado |
|---|---|
| R-K1: Angular → NestJS | Angular consume contratos relativos de distribución y recomendaciones; falta configurar y verificar enrutamiento same-origin para el navegador. NestJS no expone todavía la API de recomendaciones. |
| R-K2: NestJS → PostgreSQL | Implementada con `pg`: productos, pedidos y distribución persistentes, claves foráneas y restricciones. `/health` devuelve 503 si la base no está disponible. |
| R-K3: NestJS → FastAPI | Pendiente. FastAPI solo expone salud; no hay inferencia, modelos ni intercambio de recomendaciones. |

Los contratos actuales están en [productos](../product-contract.md), [pedidos](../order-contract.md) y [distribución](../distribution-contract.md). El esquema se inicializa en ejecución; esto no equivale a migraciones versionadas.

## Revisión de #84

- El diagrama nombra Angular, NestJS, FastAPI y PostgreSQL con responsabilidades separadas.
- Las relaciones `R-K1`, `R-K2` y `R-K3` se trazan a Project 9 y a #84.
- No se atribuyen proveedor externo, autenticación ni integración no aprobada.

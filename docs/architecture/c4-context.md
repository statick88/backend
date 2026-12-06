# C4 nivel 1 — Contexto de la plataforma

La plataforma centralizada planificada ayuda a Calva y Calva Cía. Ltda. a gestionar inventarios, pedidos y distribución, y a apoyar decisiones comerciales con recomendaciones de abastecimiento e indicadores operativos. Este diagrama cubre la tarjeta [#46](https://github.com/statick88/backend/issues/46).

## Semántica C4 y límite

| Elemento | Significado en este diagrama |
|---|---|
| **Person** | Grupo de usuarios de la organización; no representa permisos individuales. |
| **System** | La plataforma planificada que concentra las capacidades del objetivo aprobado. |
| **System boundary** | El rectángulo «Plataforma web inteligente» delimita el software bajo diseño; las personas y los sistemas externos no forman parte de ese software. |
| Sistemas externos | No están identificados ni aprobados como integración. Se registran como pendientes, no como nodos o flechas. |

```mermaid
flowchart LR
    U["Person: Usuarios de la organización<br/>Propietarios, administradores y colaboradores"]
    subgraph B["System boundary: Plataforma web inteligente"]
        P["System: Plataforma web inteligente<br/>Inventarios, pedidos, distribución, recomendaciones e indicadores"]
    end
    U -->|"R-C1: usa para la operación y decisiones comerciales"| P
```

## Relaciones y trazabilidad

| ID | Relación | Fuente aprobada | Capacidad o requisito enlazado |
|---|---|---|---|
| R-C1 | Usuarios de la organización → Plataforma web inteligente | [Project 9](https://github.com/users/statick88/projects/9) | Beneficiarios directos: propietarios, administradores y colaboradores; objetivo de apoyar decisiones comerciales. |

La única relación dibujada corresponde al alcance y beneficiarios aprobados. No se infiere una matriz de acceso ni permisos distintos entre propietarios, administradores y colaboradores.

## Personas y plataforma

| Elemento | Descripción | Estado |
|---|---|---|
| Usuarios de la organización | Grupo de beneficiarios directos de Calva y Calva Cía. Ltda. que usarán la plataforma. | Aprobado como grupo; segmentación de acceso pendiente. |
| Plataforma web inteligente | Sistema centralizado previsto para inventarios, pedidos, distribución, recomendaciones e indicadores operativos. | Alcance aprobado; implementación de negocio pendiente. |

## Sistemas externos conocidos o pendientes

No hay un sistema externo concreto aprobado para dibujar. Los siguientes límites se mantienen explícitamente pendientes:

| Pendiente | Decisión que falta | No se afirma |
|---|---|---|
| Integraciones externas | Identificar sistemas y capacidades externas necesarias. | Proveedor, producto, API o flecha de integración. |
| Acceso | Definir matriz de acceso y autenticación. | Roles con permisos, identidad o mecanismo de inicio de sesión. |
| Datos y analítica | Validar fuentes, modelo de datos e indicadores. | Entidades, reglas, conexiones o proveedor de inteligencia de negocios. |

## Límites de este nivel

Este nivel no define contenedores, contratos, operaciones, errores, esquema de datos ni mecanismos técnicos. Esas decisiones se encadenan después de #46: API en #13/#47/#85, datos en #14/#48/#86, acceso en #49/#87 e integración backend–IA en #16/#50/#88.

## Revisión de #46

- El contexto identifica a los usuarios de la organización y distingue el límite del software respecto de sus usuarios.
- Los sistemas externos no aprobados se declaran pendientes sin inventar una integración.
- La relación `R-C1` enlaza su alcance con la fuente aprobada.

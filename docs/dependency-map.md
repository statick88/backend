# Mapa de precedencias de capacidades

Este mapa ordena decisiones e integraciones por la evidencia existente. No convierte una capacidad contextual en un contrato, una aprobación de negocio ni una conexión ya implementada.

## Cómo leerlo

- **Contextualmente aprobado**: el alcance de la plataforma nombra la capacidad, pero no sus campos, reglas ni permisos.
- **Planificado**: C4 describe un contenedor o relación objetivo; no prueba cableado en ejecución.
- **Técnico actual**: existe un límite HTTP o de persistencia local; no aprueba semántica comercial, logística o académica.
- **PENDIENTE**: falta la decisión, contrato o evidencia indicada. Es una dependencia condicional, no un bloqueo de todo el trabajo del área.

## Precedencias verificables

| Precedencia | Capacidad trazada | Fuente | Estado | Qué precede o permite | Límite verificable |
| --- | --- | --- | --- | --- | --- |
| Arquitectura → datos | Persistir capacidades de inventarios, pedidos y distribución dentro de la plataforma. | [Contexto C4](architecture/c4-context.md#personas-y-plataforma); [contenedores C4](architecture/c4-containers.md#responsabilidades) | Contextualmente aprobado / planificado | Delimita PostgreSQL como persistencia prevista antes de decidir un modelo de datos. | No aprueba entidades, esquema de negocio, migraciones ni fuentes analíticas. |
| Arquitectura → frontend | Experiencia web para inventarios, pedidos y distribución. | [Contenedores C4](architecture/c4-containers.md#responsabilidades) | Planificado | Delimita el contenedor Angular antes de que una vista consuma una operación futura. | Una UI puede existir sin integración real con backend, BI o IA. |
| Arquitectura → backend | API NestJS como límite de las capacidades de la plataforma. | [Contenedores C4](architecture/c4-containers.md#responsabilidades) | Planificado; técnico actual para productos, pedidos y distribución | Enmarca contratos técnicos antes de integrar otros contenedores. | No decide autenticación, roles ni nuevas operaciones. |
| Arquitectura → IA | Límite FastAPI para recomendaciones de abastecimiento. | [Contexto C4](architecture/c4-context.md#personas-y-plataforma); [contenedores C4](architecture/c4-containers.md#responsabilidades) | Contextualmente aprobado / planificado | Delimita una futura capacidad de recomendaciones. | No aprueba modelo, proveedor, datos, transporte o acceso directo a PostgreSQL. |
| Arquitectura → BI | Indicadores operativos para apoyar decisiones comerciales. | [Contexto C4](architecture/c4-context.md#personas-y-plataforma) | Contextualmente aprobado | Delimita la capacidad de indicadores antes de escoger sus insumos. | No aprueba catálogo, fórmula, fuente, unidad ni umbral de una métrica. |
| Datos → backend | Cadena técnica producto → pedido → distribución mediante claves foráneas. | [DDL actual](../src/database/database.service.ts); [contratos técnicos](technical-contracts.md#er-model-runtime-ddl-and-database-evidence) | Técnico actual | Permite las operaciones HTTP actuales sobre esos tres recursos. | Sus nueve campos no establecen stock, tiempo, historial, ubicación, demanda ni plazo de entrega. |
| Contrato técnico backend → frontend | Consumo futuro de operaciones de productos, pedidos o distribución. | [Contratos técnicos](technical-contracts.md#api-contracts-and-evidence); [contenedores C4](architecture/c4-containers.md#relaciones-y-trazabilidad) | Técnico actual / PENDIENTE de enrutamiento | Una vista que consuma HTTP depende del contrato de la operación y del enrutamiento autorizado. | La relación Angular → NestJS planificada no prueba consumo del navegador ni bloquea una UI aislada. |
| Datos y contrato backend → IA | Consumo futuro de recomendaciones a través del límite NestJS → FastAPI. | [Límite IA](ai-service-contract.md#ai-contract-gap-register); [contenedores C4](architecture/c4-containers.md#decisiones-pendientes) | PENDIENTE | Requiere contrato autorizado, semántica de datos y evaluación antes de consumo real. | No hay solicitud, respuesta, error, transporte, timeout, modelo ni ruta implementados. |
| Datos y contrato backend → BI | Cálculo o exposición futura de indicadores operativos. | [Contexto C4](architecture/c4-context.md#personas-y-plataforma); [evaluación de calidad](architecture/quality-evaluation.md#versioned-decision-and-commitment-register) | PENDIENTE | Requiere aprobar definiciones respaldadas por fuente, catálogo, fórmula y unidad; y, si aplica, un umbral antes de consumir datos como indicadores. | Los recursos técnicos actuales no derivan semántica de BI. |
| IA → frontend | Presentación futura de recomendaciones. | [Límite IA](ai-service-contract.md#evidence-boundary); [contenedores C4](architecture/c4-containers.md#relaciones-y-trazabilidad) | PENDIENTE | Una vista que muestre recomendaciones depende de un contrato y resultado autorizados. | No existe flujo navegador → backend → IA ni se impide una pantalla sin ese consumo. |
| Arquitectura, datos y backend → calidad | Evaluar límites y evidencia de persistencia e interfaces existentes. | [Evaluación de calidad](architecture/quality-evaluation.md#verifiable-quality-scenarios) | Propuesto | Ordena la evidencia que una evaluación futura debe observar. | No declara atributo de calidad satisfecho, métrica, objetivo ni resultado de prueba. |

## Fuentes y estados

| Fuente | Uso en este mapa | No demuestra |
| --- | --- | --- |
| [Contexto C4](architecture/c4-context.md) | Alcance contextual de las cinco capacidades: inventarios, pedidos, distribución, recomendaciones e indicadores. | Esquemas, acceso o integración externa. |
| [Contenedores C4](architecture/c4-containers.md) | Responsabilidades y relaciones previstas entre Angular, NestJS, FastAPI y PostgreSQL. | Contrato, enrutamiento o flujo ejecutándose. |
| [DDL y contratos técnicos](technical-contracts.md) | Cadena local de productos, pedidos y distribución. | Datos de negocio para IA o BI. |
| [Límite IA](ai-service-contract.md) | Decisiones que deben permanecer pendientes antes de una integración. | Una interfaz utilizable o un modelo evaluado. |
| [Evaluación de calidad](architecture/quality-evaluation.md) | Escenarios propuestos y evidencia futura separada por límite. | Un atributo satisfecho o una aceptación. |

## Uso de la secuencia

1. Ubique la capacidad que se quiere cambiar en la columna **Capacidad trazada**.
2. Confirme la fuente enlazada antes de interpretar una flecha como dependencia.
3. Si el estado es **PENDIENTE**, registre la decisión faltante fuera de este mapa.
4. Si el estado es técnico actual, limite la afirmación al contrato o DDL enlazado.
5. Si una integración futura necesita datos, contrato y evaluación, complete esos tres límites antes de consumo real.
6. No use esta secuencia para convertir una pantalla independiente en integración de IA o BI.

## Referencias inmediatas

- La [propuesta de backlog de #83](backlog-dependency-sequence.md) aplica estas precedencias sin calendario ni asignaciones y sin declarar dependencias cumplidas.
- Para las operaciones existentes, consulte los contratos técnicos enlazados en cada fila.
- Para decisiones de datos o acceso, conserve el estado pendiente hasta una aprobación explícita.
- Para un resultado de prueba, consulte su evidencia específica; este mapa no registra ejecuciones.

## Límites de coordinación

Los servicios pueden estar sanos por separado sin que exista un flujo navegador → backend → IA. Las flechas C4 describen relaciones previstas, no cableado de ejecución ni dependencias de entrega ya resueltas.

Los documentos de límite de #44 y #82 se citan solo para explicar que no son prerrequisitos de este mapa ni autorizan su alcance. No aportan contratos, datos, IA ni BI a esta tarjeta.

## Revisión de la tarjeta #45

- Las siete áreas —arquitectura, datos, frontend, backend, IA, BI y calidad— aparecen con precedencias trazables.
- Cada fila vincula una capacidad existente y declara si su base es contextual, planificada, técnica actual, propuesta o pendiente.
- No se asignan fechas, estimaciones, responsables, permisos, protocolos, modelos ni métricas.

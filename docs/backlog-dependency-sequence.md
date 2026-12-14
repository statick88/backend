# Propuesta de backlog por dependencias, sin calendario

Esta propuesta cubre [#83](https://github.com/statick88/backend/issues/83) y deriva del [mapa de precedencias de #45](dependency-map.md). Ordena trabajo por evidencia necesaria, **no por sprints, fechas, esfuerzo ni personas**. No modifica GitHub Project ni declara tarjetas terminadas.

## Lectura y estado

Los grupos siguientes son una secuencia lógica propuesta, no una selección de Sprint Backlog ni una prioridad comercial aprobada. Las ramas independientes pueden avanzar en paralelo; una dependencia condicional solo limita la integración que la necesita, no todo el trabajo de un área.

Los enlaces a tarjetas identifican trabajo trazable, no demuestran que sus prerrequisitos estén cumplidos ni cambian sus criterios. Antes de ejecutar una tarjeta se debe leer su descripción vigente y comprobar sus artefactos. Los estados de las fuentes del mapa no se actualizan por aparecer aquí.

## Secuencia propuesta

| Orden lógico | Trabajo de backlog trazado | Depende de / fuente | Evidencia esperada antes de consumir el resultado | Iteration | Fechas | Puntos | Responsables |
|---|---|---|---|---|---|---|---|
| A | Delimitar arquitectura y capacidades: [C4 #12](https://github.com/statick88/backend/issues/12). | [Contexto C4](architecture/c4-context.md) y [contenedores](architecture/c4-containers.md); precedencias arquitectura → datos, frontend, backend, IA y BI del mapa. | Límites y relaciones trazables; distinguir lo contextual, planificado y técnico de contratos o reglas aún pendientes. | Sin asignar | Sin asignar | Sin asignar | Sin asignar |
| B | Contratos y datos técnicos: [API #47](https://github.com/statick88/backend/issues/47), [modelo #48](https://github.com/statick88/backend/issues/48), [persistencia #52](https://github.com/statick88/backend/issues/52). | A para delimitar capacidades; [contratos técnicos](technical-contracts.md) y precedencia datos → backend del mapa. | Contrato de cada operación, modelo/DDL y evidencia de persistencia pertinentes a la tarjeta. La cadena técnica producto → pedido → distribución no prueba stock, historial ni datos comerciales. | Sin asignar | Sin asignar | Sin asignar | Sin asignar |
| C | Operaciones técnicas de [productos #53](https://github.com/statick88/backend/issues/53), [pedidos #55](https://github.com/statick88/backend/issues/55) y [distribución #56](https://github.com/statick88/backend/issues/56). | B para cada operación; [producto](product-contract.md), [pedido](order-contract.md) y [distribución](distribution-contract.md). | Resultado HTTP y persistencia dentro del contrato aplicable; un rechazo no se presenta como cambio exitoso. El producto referenciado precede al pedido y el pedido referenciado precede a la distribución. No se inventan operaciones ni transiciones. | Sin asignar | Sin asignar | Sin asignar | Sin asignar |
| D | Integración con frontend y [pruebas entre servicios #101](https://github.com/statick88/backend/issues/101), solo en los límites disponibles. | Contrato de B/C y decisión de enrutamiento autorizada; precedencia contrato backend → frontend del mapa. | Evidencia del recorrido real en el límite integrado y de sus errores, conforme a la tarjeta. Una pantalla aislada o servicios sanos por separado no prueban integración. | Sin asignar | Sin asignar | Sin asignar | Sin asignar |
| E | Contrato y consumo de recomendaciones: [contrato IA #50](https://github.com/statick88/backend/issues/50), [secuencia #88](https://github.com/statick88/backend/issues/88), [endpoint #57](https://github.com/statick88/backend/issues/57). | A/B y decisiones de datos; [límite backend–IA](ai-service-contract.md); precedencias datos y contrato backend → IA, e IA → frontend. | Contrato autorizado, semántica de datos y evaluación verificables antes del consumo real. La presentación integrada requiere además resultado autorizado y enrutamiento. No se seleccionan modelo, transporte ni datos por este documento. | Sin asignar | Sin asignar | Sin asignar | Sin asignar |
| F | BI: [indicadores #58](https://github.com/statick88/backend/issues/58), [preparación #59](https://github.com/statick88/backend/issues/59), [consultas #60](https://github.com/statick88/backend/issues/60). | A/B y decisiones de datos; precedencia datos y contrato backend → BI; D-04 del [registro de requisitos](requirements-register.md). | Definición, fuente, catálogo, fórmula y unidad aprobadas; umbral si aplica. Solo después, evidencia de transformación y consulta conforme a cada tarjeta. No se deducen indicadores del esquema técnico actual. | Sin asignar | Sin asignar | Sin asignar | Sin asignar |
| G | Evidencia de calidad pertinente: [unitarias #28](https://github.com/statick88/backend/issues/28), [integración #29](https://github.com/statick88/backend/issues/29), [funcionales #30](https://github.com/statick88/backend/issues/30). | Escenario y límite que cambie en B–F; [evaluación de calidad](architecture/quality-evaluation.md) y [guía de evidencia](test-evidence.md). | Comandos, salidas, resultados y límites reales vinculados al criterio correspondiente. Las pruebas aplicables acompañan cada cambio, no se posponen hasta terminar todas las filas. No se declara un atributo satisfecho ni aceptación empresarial por existir CI. | Sin asignar | Sin asignar | Sin asignar | Sin asignar |

D, E y F no constituyen un orden obligatorio entre sí: se habilitan por sus propias dependencias. G acompaña las filas aplicables. Las operaciones técnicas existentes pueden aportar evidencia de B/C; esto no afirma que sus tarjetas estén cerradas ni que reglas comerciales pendientes estén resueltas.

## Condición para avanzar y adaptar

1. Identificar la tarjeta y el límite que se pretende consumir.
2. Contrastar el artefacto enlazado, su versión y la decisión exigida por ese límite; una etiqueta «dependencias resueltas» no basta.
3. Si falta contrato, fuente o decisión de producto, conservar el pendiente y comunicar el bloqueo concreto. Continuar solo trabajo independiente cuyo alcance ya esté definido.
4. Registrar evidencia por criterio al implementar, distinguiendo resultados locales, integración, publicación y aceptación.
5. Adaptar la secuencia cuando cambie una dependencia con evidencia; no asignar automáticamente Iteration, fechas, puntos ni responsables.

El [protocolo de evidencia Scrum](scrum-artifacts-events-evidence.md) distingue Product Backlog, Sprint Backlog e Increment de los registros técnicos. Esta propuesta no crea Sprint, Sprint Goal, calendario, ceremonia, compromiso de entrega ni Definition of Done. Tampoco acredita aprobación de negocio, permisos o aceptación académica.

## Comprobación de aceptación de #83

- El backlog queda enlazado a precedencias y evidencia esperada, con ramas independientes y condiciones de consumo explícitas, sin sprints calendados.
- Iteration, fechas, puntos y responsables permanecen **Sin asignar** en todas las filas; no se escriben campos del tablero.

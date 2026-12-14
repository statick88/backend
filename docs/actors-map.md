# Mapa de actores contextuales de Calva y Calva

Este mapa cubre [#42](https://github.com/statick88/backend/issues/42). Desglosa los tres beneficiarios del [contexto C4](architecture/c4-context.md) sin convertirlos en roles de aplicación. **La relación aprobada es grupal; las asignaciones individuales y los permisos siguen pendientes de validación.**

## Fuente y alcance de la aprobación

La fuente versionada es el C4 de contexto publicado en `83c9423`, sección «Personas y plataforma» y relación `R-C1`. Su grupo de usuarios incluye propietarios, administradores y colaboradores; la plataforma planificada comprende inventarios, pedidos, distribución, recomendaciones e indicadores.

«Aprobado» se refiere a ese alcance contextual. No acredita reglas comerciales, autenticación, permisos por persona ni implementación completa de las cinco capacidades. El [registro de requisitos](requirements-register.md) conserva esas diferencias.

## Actores y relaciones

| Actor contextual | Relación conocida con la plataforma | Capacidades enlazadas por el contexto común | Pendiente de validación |
|---|---|---|---|
| Propietarios de Calva y Calva | Integran el grupo de usuarios de `R-C1`, previsto para operación y decisiones comerciales. | Inventarios, pedidos, distribución, recomendaciones e indicadores, como alcance del grupo. | Qué capacidades concretas utiliza cada propietario y qué operaciones puede realizar. |
| Administradores de Calva y Calva | Integran el mismo grupo contextual de `R-C1`. | Las mismas cinco capacidades del alcance grupal; no se afirma acceso individual a todas ellas. | Responsabilidades, operaciones y límites individuales; no se presume privilegio administrativo de software. |
| Colaboradores de Calva y Calva | Integran el mismo grupo contextual de `R-C1`. | Las mismas cinco capacidades del alcance grupal; no se deducen exclusiones ni autorizaciones. | Qué interacciones corresponden a cada colaborador y bajo qué condiciones. |

Las tres filas son una descomposición de los beneficiarios ya nombrados, no tres relaciones de autorización nuevas. Una relación individual desconocida permanece **pendiente de validación**, no aprobada por repetición de la relación grupal.

## Interacciones previstas y evidencia disponible

| Capacidad del C4 | Interacción contextual prevista para el grupo | Evidencia técnica o límite actual |
|---|---|---|
| Inventarios | Usar la plataforma para la gestión de inventarios prevista en el contexto. | RF-01 y [contrato de productos](product-contract.md) cubren un catálogo técnico. No prueban existencias, movimientos ni inventario comercial real. |
| Pedidos | Usar la capacidad de gestión de pedidos. | RF-02 y [contrato de pedidos](order-contract.md) describen operaciones técnicas; cliente, pago, reserva y flujo comercial continúan pendientes. |
| Distribución | Usar la capacidad de gestión de distribución. | RF-03 y [contrato de distribución](distribution-contract.md) describen estados técnicos; transportista, destino y operación logística real no están validados. |
| Recomendaciones | Apoyar decisiones comerciales mediante recomendaciones previstas. | RF-04/RF-07 y [límite de integración IA](ai-service-contract.md). No hay contrato backend–IA aprobado ni integración ejecutable acreditada por este mapa. |
| Indicadores | Consultar indicadores operativos previstos para apoyar decisiones. | RF-06 y D-04 del registro. Catálogo, fórmulas, fuentes y responsables de los datos permanecen pendientes. |

Estas interacciones corresponden al grupo aprobado. La matriz no asigna una interacción a un actor individual como permiso concedido, ni agrega capacidades.

La [matriz actor-capacidad de #80](actor-capability-matrix.md) desglosa productos, inventario, pedidos, distribución, recomendaciones e indicadores y conserva las asignaciones individuales sin evidencia como hipótesis; no decide autorización.

## Registro de incógnitas

| Relación o decisión | Estado | Evidencia necesaria para cambiarlo |
|---|---|---|
| Actor individual → capacidad concreta | Pendiente de validación. | Decisión verificable que confirme la asignación, conservando su fuente. |
| Actor individual → operación o dato autorizado | Pendiente de validación. | Matriz de necesidades de acceso validada; no basta el nombre del actor. |
| Actor → identidad o mecanismo de inicio de sesión | Pendiente de validación. | Decisión de autenticación y autorización; véase D-06 del registro. |
| Actor → responsabilidad comercial o logística | Pendiente de validación. | Confirmación de la operación de negocio correspondiente; véanse D-01 a D-03. |

No se crean cuentas, roles RBAC, jerarquías de privilegio, permisos CRUD ni responsables nominales. El término «administrador» conserva su significado contextual, no se convierte en un permiso global.

## Comprobación de aceptación

- Los tres actores exigidos por #42 están nombrados y enlazados a las cinco capacidades mediante la relación grupal aprobada `R-C1`.
- Las relaciones individuales desconocidas están marcadas como pendientes, sin autorización implícita.
- Los contratos técnicos existentes se citan como evidencia acotada, no como aceptación empresarial.
- Este documento no modifica el C4 aprobado, el código ni las decisiones pendientes.

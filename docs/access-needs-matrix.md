> Las quince filas de #49 se conservan como análisis histórico. La decisión posterior de #192, separada al final, establece solo el límite técnico de ingreso del backend.

# Matriz de necesidades y límites de acceso pendientes

Esta matriz cubre [#49](https://github.com/statick88/backend/issues/49). Relaciona los tres actores contextuales de Calva y Calva con las cinco capacidades del [contexto C4](architecture/c4-context.md), **sin conceder acceso ni seleccionar un mecanismo de autenticación**.

## Lectura correcta

El [mapa de actores](actors-map.md) desglosa propietarios, administradores y colaboradores como integrantes del grupo aprobado en `R-C1`. Esa relación grupal no demuestra que cada integrante pueda realizar cualquier operación ni que exista una jerarquía de permisos.

**PENDIENTE / no constituye autorización** significa que falta evidencia de la asignación individual y del límite aplicable. No significa acceso permitido, acceso público, una regla de denegación implementada ni una decisión de diseño ya aprobada. Esta es una matriz de análisis, no una configuración de seguridad ejecutable.

La capacidad puede pertenecer al alcance aprobado aunque sus reglas comerciales, datos, implementación o asignación individual estén pendientes. Se conserva esa distinción en el [registro de requisitos](requirements-register.md), especialmente D-06.

## Actor × capacidad × límite

| Actor contextual | Capacidad del alcance C4 | Necesidad de acceso por validar | Límite de acceso y estado |
|---|---|---|---|
| Propietarios | Inventarios. | Confirmar si requieren consultar o modificar información de inventario y bajo qué condiciones. | PENDIENTE / no constituye autorización; catálogo técnico no equivale a stock ni a permiso de modificación. |
| Propietarios | Pedidos. | Confirmar qué interacciones de pedidos corresponden al actor. | PENDIENTE / no constituye autorización; no se asignan operaciones, datos visibles ni condiciones comerciales. |
| Propietarios | Distribución. | Confirmar qué consultas o cambios de distribución corresponden al actor. | PENDIENTE / no constituye autorización; conocer los estados técnicos no concede poder para cambiarlos. |
| Propietarios | Recomendaciones. | Confirmar cómo y bajo qué condiciones usarían las recomendaciones previstas. | PENDIENTE / no constituye autorización; no se aprueba integración, modelo ni decisión automática. |
| Propietarios | Indicadores. | Confirmar qué información aprobada podrían consultar y con qué límites. | PENDIENTE / no constituye autorización; no se definen catálogo, métricas ni alcance de los datos. |
| Administradores | Inventarios. | Confirmar las interacciones necesarias de inventario para este actor contextual. | PENDIENTE / no constituye autorización; el nombre del actor no concede control global ni de existencias. |
| Administradores | Pedidos. | Confirmar las interacciones necesarias de pedidos para este actor. | PENDIENTE / no constituye autorización; no se presume acceso a todos los pedidos u operaciones. |
| Administradores | Distribución. | Confirmar las interacciones necesarias de distribución para este actor. | PENDIENTE / no constituye autorización; no se presupone autorización para cambiar estados. |
| Administradores | Recomendaciones. | Confirmar las necesidades de uso y sus límites. | PENDIENTE / no constituye autorización; no se presume gestión del modelo o del servicio IA. |
| Administradores | Indicadores. | Confirmar qué indicadores validados necesitan y con qué alcance. | PENDIENTE / no constituye autorización; no se presume visibilidad universal ni capacidad de definir métricas. |
| Colaboradores | Inventarios. | Confirmar las interacciones de inventario necesarias según la operación validada. | PENDIENTE / no constituye autorización; no se deduce acceso de lectura ni de modificación. |
| Colaboradores | Pedidos. | Confirmar las interacciones de pedidos y los datos necesarios. | PENDIENTE / no constituye autorización; no se crea una asignación por persona o conjunto de pedidos. |
| Colaboradores | Distribución. | Confirmar las interacciones de distribución que correspondan a la operación. | PENDIENTE / no constituye autorización; no se deducen consultas o cambios permitidos. |
| Colaboradores | Recomendaciones. | Confirmar la necesidad de uso y las condiciones de consulta. | PENDIENTE / no constituye autorización; no se presupone acceso al servicio ni ejecución de recomendaciones. |
| Colaboradores | Indicadores. | Confirmar qué información aprobada necesitan consultar. | PENDIENTE / no constituye autorización; no se inventan filtros, datos visibles ni niveles de privilegio. |

Cada fila deriva únicamente del cruce de actores y capacidades ya nombrados. Las preguntas no son solicitudes aprobadas ni permisos propuestos como decisión tomada. No se añaden actores, capacidades ni roles de aplicación.

## Decisiones que esta matriz no toma

| Área | Límite de esta entrega |
|---|---|
| Identidad y autenticación | No se selecciona proveedor, protocolo, mecanismo, almacenamiento de identidad ni flujo de inicio de sesión. |
| Autorización | No se crean roles RBAC, jerarquías, permisos CRUD ni reglas de acceso por recurso o usuario. |
| Datos y negocio | No se definen clasificación de datos, fuentes privadas, responsabilidades individuales ni reglas comerciales. |
| Implementación | No se agregan guards, middleware, cuentas, credenciales, rutas o cambios de código/configuración. |

Las operaciones técnicas existentes no prueban una política de acceso aprobada. La ausencia de autenticación en una línea base no autoriza a exponer datos reales ni resuelve estas filas. Tampoco se afirma que esta documentación proteja el sistema.

## Evidencia necesaria para cambiar una fila

La validación debe identificar el actor contextual, la capacidad, la interacción necesaria y su límite, conservando una fuente o decisión verificable. Mientras no exista esa evidencia, la fila permanece pendiente. No se asignan personas ni fechas para obtenerla.

La selección posterior de una estrategia o mecanismo corresponde a una decisión separada; esta matriz no la anticipa ni la ejecuta. El registro D-06 y el mapa de actores conservan las incógnitas de acceso sin transformarlas en autorizaciones.

## Comprobación de aceptación

- Los tres actores contextuales están relacionados con las cinco capacidades aprobadas: quince combinaciones explícitas.
- Cada fila diferencia una necesidad por validar de un límite aprobado o implementado; no hay acceso concedido por omisión.
- No se selecciona proveedor, protocolo ni rol no aprobado.
- La relación contextual `R-C1` y los estados pendientes de negocio y acceso no cambian.

## Decisión técnica posterior: ingreso #192

Google identifica cuentas explícitamente autorizadas por configuración del
servidor, mediante `sub` verificado. En las APIs técnicas actuales:

| Rol de aplicación | Consultas | Escrituras existentes |
| --- | --- | --- |
| `admin` | Permitidas | Permitidas |
| `collaborator` | Permitidas | Denegadas |

Solo `GET /health` es público y devuelve disponibilidad mínima, sin datos
sensibles. Un rol enviado por el cliente no concede acceso; una política
desconocida se deniega. Esto no asigna permisos empresariales a propietarios
contextuales, no ratifica datos comerciales ni concede acceso al servicio IA.
No hay alta abierta, dominios implícitos ni identidad de servicio.
Los valores privados de cuentas y tokens se configuran fuera del repositorio.

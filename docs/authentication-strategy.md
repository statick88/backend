> El análisis histórico de #87 se conserva abajo. El alcance posterior aprobado para #192 está separado al final; no reescribe aquella entrega documental.

# Estrategia de autenticación — decisión pendiente

Este documento cubre [backend#87](https://github.com/statick88/backend/issues/87). Compara alternativas, riesgos y criterios para una decisión futura; **no selecciona ni aprueba** una estrategia y no autoriza su implementación.

## Alcance y estado

La [matriz de necesidades de acceso](access-needs-matrix.md) mantiene pendientes las quince relaciones actor×capacidad y no concede permisos. El [registro de requisitos](requirements-register.md) conserva D-06 como duda abierta para autenticación, autorización, privacidad, retención, auditoría, respaldos, disponibilidad y rendimiento. El [contexto C4](architecture/c4-context.md) solo identifica capacidades planificadas, no una política de acceso.

**Estado: PENDIENTE.** No existe evidencia verificable de identidad autorizada, asignación individual de acceso, datos personales permitidos, requisitos de auditoría ni condiciones operativas. El comportamiento técnico actual no demuestra una política de acceso aprobada.

## Alternativas

| Alternativa por evaluar | Supuestos y dependencias a validar | Límites actuales |
|---|---|---|
| Proveedor externo de identidad con federación | Identidad organizacional, contrato, disponibilidad, administración de usuarios, tratamiento de datos, integración y operación autorizados. | No se selecciona proveedor, protocolo, flujo ni configuración. |
| Identidad administrada por la aplicación | Fuente de identidad, alta/baja, recuperación, almacenamiento, protección de secretos, auditoría y operación aprobados. | No se define almacenamiento, esquema de usuario, credenciales, recuperación ni sesión. |
| Federación con el directorio o inicio de sesión institucional existente | Existencia, propietario, límites de interoperabilidad, grupos atribuibles y evidencia de consentimiento/privacidad. | No se presume directorio, grupos, atributos ni un mecanismo de federación. |
| Mantener la línea base técnica sin autenticación mientras se decide | Confirmación explícita de que el entorno y los datos son no productivos y no sensibles durante la preparación. | No constituye autorización para exponer datos reales, desplegar públicamente ni operar sin controles. |

Estas alternativas son opciones de análisis, no propuestas aceptadas. Su inclusión no presupone que alguna sea compatible con el contexto de Calva y Calva Cía. Ltda.

## Riesgos

| Área de riesgo | Riesgo que debe evaluarse antes de elegir | Evidencia requerida |
|---|---|---|
| Identidad y ciclo de vida | Una fuente de identidad o proceso de alta/baja no verificado puede permitir cuentas o accesos sin respaldo. | Decisión verificable sobre la fuente, el propietario y el ciclo de vida. |
| Secretos y credenciales | El manejo no definido de credenciales, claves, tokens o recuperación puede exponer acceso. | Requisitos aprobados de almacenamiento, rotación, recuperación y respuesta a incidentes. |
| Sesiones y expiración | La ausencia de reglas de sesión puede prolongar acceso o impedir una revocación comprobable. | Condiciones aprobadas de inicio, expiración, revocación y cierre. |
| Autorización | La identidad por sí sola no resuelve las relaciones pendientes de actor×capacidad ni límites por recurso. | Límites de acceso validados para cada interacción necesaria, compatibles con la matriz. |
| Privacidad y auditoría | Datos de identidad, trazas y registros pueden exceder propósito, retención o acceso autorizados. | Clasificación de datos, propósito, retención, auditoría y límites de consulta aprobados. |
| Disponibilidad y operación | Dependencias de identidad sin requisitos de continuidad pueden bloquear capacidades o degradarlas sin control. | Objetivos y procedimientos operativos verificables, incluidos respaldo y recuperación cuando correspondan. |
| Evidencia insuficiente | Una selección basada en supuestos puede convertir una decisión técnica en una autorización inexistente. | Fuente contrastable, decisión explícita y criterio de aceptación revisable. |

## Criterios de validación

Una alternativa solo podrá ser evaluada para aprobación cuando exista una fuente o decisión verificable que permita comprobar, como mínimo:

1. La identidad o fuente de cuentas autorizada, su responsable y su propósito, sin recopilar credenciales en este repositorio.
2. La compatibilidad con los límites actor×capacidad pendientes en la [matriz de necesidades de acceso](access-needs-matrix.md); no basta con conocer los nombres contextuales de los actores.
3. Los requisitos de privacidad, retención, auditoría, disponibilidad, recuperación y manejo de incidentes que correspondan al alcance validado.
4. El contrato público afectado, sus respuestas de error y los escenarios de prueba necesarios antes de modificar rutas o servicios.
5. Evidencia reproducible de revisión y, cuando se autorice una implementación, pruebas unitarias e integración aplicables a la estrategia aprobada.

Estos criterios permiten revisar alternativas sin declarar que alguna ya cumple. Los umbrales, proveedores y mecanismos permanecen PENDIENTE hasta una decisión explícita.

## Decisiones que este documento no toma

Este documento no selecciona ni aprueba proveedor, protocolo, flujo, roles, permisos, atributos de identidad, credenciales, tokens, sesiones, guards, middleware, rutas, configuración, infraestructura ni integración con servicios externos.

Tampoco implementa autenticación o autorización, concede acceso, modifica contratos técnicos ni sustituye la validación empresarial, operativa o de privacidad. Cualquier implementación posterior requiere una decisión verificable que resuelva D-06 y un alcance autorizado separado.

## Comprobación de aceptación

- La comparación anterior enumera alternativas, sus supuestos y límites, junto con riesgos y criterios de validación revisables.
- El estado PENDIENTE y las no-decisiones impiden interpretar este documento como selección, aprobación o implementación de autenticación.

## Alcance posterior aprobado: #192

La decisión posterior de [#192](https://github.com/statick88/backend/issues/192)
autoriza Google y cuentas explícitamente aprobadas: administradores modifican,
colaboradores consultan y solo `GET /health` permanece público. No modifica
retroactivamente el alcance documental de #49/#87.

La primera unidad incorporó configuración y el adaptador de verificación sin
activar el guard. La unidad de integración registra el guard global y las
políticas explícitas de negocio junto con su cobertura CI/PostgreSQL; el código
no acredita por sí solo un despliegue protegido.

| Nombre de configuración | Contrato server-side |
| --- | --- |
| `GOOGLE_CLIENT_ID` | Audiencia OAuth explícita, no vacía y sin espacios de relleno. |
| `AUTH_AUTHORIZED_ACCOUNTS` | Objeto JSON no vacío: Google `sub` → `admin` o `collaborator`. |

Los valores se aprovisionan manualmente fuera del repositorio. No hay alta
abierta, dominio implícito, rol enviado por el cliente ni identidad de servicio.
La configuración ausente o inválida debe detener el arranque con
`Authentication configuration is required and must be valid`, sin su valor
ni causa original. Antes de un arranque correcto no se puede servir health.

El adaptador usa [google-auth-library 10.5.0](https://github.com/googleapis/google-auth-library-nodejs/tree/v10.5.0)
y `OAuth2Client.verifyIdToken`, siempre con audiencia requerida. El SDK verifica
firma, issuer y ventana temporal; solo se utiliza el `sub` verificado para
consultar roles del servidor. No implementamos criptografía JWT propia.
Las pruebas del adaptador reemplazan el SDK: no prueban un login Google real.
Los fallos se sanitizan a Unauthorized, sin token, claims ni cause.

El subárbol `rimraf@5.0.10` incorporado por el SDK fija `glob` 14.0.6 y
`minimatch` 11.0.10 mediante overrides acotados, para conservar la política de
dependencias existente y corregir los avisos de glob del nuevo subárbol.
No se relajan los tests de seguridad ni se actualizan paquetes preexistentes.
Las correcciones publicadas se contrastan con [minimatch 11.0.10](https://github.com/advisories/GHSA-3924-r96c-gp9w)
y [glob 14.0.6](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g).
La instalación limpia, la compatibilidad del nuevo subárbol y el audit son
comprobaciones distintas del login Google real, que estas pruebas no realizan.

### Núcleo de autorización y límite de activación

El guard aplica políticas explícitas por handler: `query` para ambos roles y
`write` solo para `admin`; una política desconocida se rechaza. El principal
proviene del verificador y el rol del mapa server-side, nunca de headers o body.
Solo el handler marcado y la ruta exacta `GET /health` se eximen. Los errores
son 401/403 genéricos, sin detalles del token ni de la verificación.
Las pruebas HTTP del núcleo usan handlers sintéticos bajo `test/` y el
controlador health real; no publican nuevos endpoints de producción.
El registro global y las políticas de negocio se integran junto con la
configuración CI y cobertura PostgreSQL autorizada. El smoke usa un bootstrap
solo del target check, sustituye únicamente el verificador y conserva config,
guard, política y DB reales. El runtime normal no incluye ese archivo ni acepta
identidades sintéticas. El estado verificado y la publicación se registran por
separado; ninguna prueba inyectada acredita login Google real.

### Contexto autenticado de capacidades (backend197, unidad aditiva)

`GET /api/auth/context` usa el mismo SDK, allowlist y guard global, con política
explícita query. Devuelve solo `{"capabilities":["query","write"]}` para admin
o `{"capabilities":["query"]}` para colaborador, con orden estable y
`Cache-Control: no-store`. No devuelve identidad, rol, claims, tokens ni
expiración. La proyección del servidor es inmutable y exclusiva de la petición;
no hay caché del último principal ni segunda verificación.

La petición no consulta ni modifica negocio/DB. El proveedor DB y su ciclo de
arranque siguen existiendo. Las envolturas401/403, el retorno string del
verificador y el bootstrap que sustituye solo el verificador se conservan.
Consultar productos o probar una escritura no acredita admisión. Véase el
[contrato de contexto](auth-context.md). No implica login Google real, sesión
persistente ni despliegue, y no reabre backend192.

### Transporte de navegador opcional por origen exacto

`BROWSER_ALLOWED_ORIGINS` es un array JSON explícito de orígenes canónicos
esquema/host/puerto; ausente o `[]` desactiva CORS. Configuración inválida
detiene el arranque con `Browser origin configuration is invalid`, sin valor
ni cause original. No admite wildcard, null, userinfo, path, query, fragment
ni previews inferidos. Compose solo pasa el nombre opcional, sin default.

El setup HTTP compartido por main y tests permite origen exacto/Vary:Origin,
GET/POST/PATCH y Authorization/Content-Type, sin credenciales de cookies. El
preflight vacío se resuelve antes de los guards sin verificador ni negocio/DB:
es metadata de transporte, no autenticación. No existe exención OPTIONS
universal en AccessGuard. Las peticiones reales mantienen Bearer y policy;
los401/403 de origen admitido son legibles. Rechazar una concesión CORS no
implica un403 universal. Solo health es público como dato de aplicación.

API base, orígenes reales y client-ID son configuración humana pública posterior,
no valores inventados ni bloqueo para estas pruebas sintéticas. CORS no crea un
proxy, una sesión ni un despliegue. El bootstrap PG que sustituye únicamente el
verificador queda intacto; las pruebas CORS usan el setup del runtime normal.
Véase el [contrato aditivo](auth-context.md).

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

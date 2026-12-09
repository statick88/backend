# Registro de cambios de alcance

Este registro conserva solicitudes futuras de cambio de alcance como evidencia pendiente de decisión. No aprueba requisitos, funcionalidades, datos, integraciones, fechas, responsables ni trabajo de implementación. Las capacidades de referencia son las capacidades técnicas y documentales ya trazables; no sustituyen las decisiones pendientes del [registro de requisitos](requirements-register.md#dudas-abiertas-y-responsable-de-validación).

## Regla de registro

Cada solicitud debe identificar, antes de cualquier decisión:

1. un identificador estable y la solicitud descrita sin convertirla en requisito aprobado;
2. la capacidad afectada con un enlace a su fuente trazable;
3. el motivo y la evidencia disponible para evaluarla; y
4. una decisión explícita, inicialmente `PENDIENTE`.

Una decisión `ACEPTADA` o `RECHAZADA` exige una fuente verificable de aprobación. Hasta entonces, la solicitud conserva el estado `PENDIENTE` y no modifica la [matriz de alcance histórico](scope-matrix.md), contratos, código, prioridades ni el alcance comprometido.

## Solicitudes registradas

No hay solicitudes de cambio documentadas al publicar este registro. No se inventan solicitudes, capacidades afectadas, motivos ni decisiones para completar la tabla.

| ID | Solicitud de cambio | Capacidad afectada | Motivo | Evidencia trazable | Decisión | Estado |
| --- | --- | --- | --- | --- | --- | --- |
| — | Sin solicitud registrada. | No aplica. | No aplica. | [backend#82](https://github.com/statick88/backend/issues/82) define el artefacto; no acredita una solicitud de negocio. | `PENDIENTE` de una solicitud trazable. | No comprometido. |

## Criterio de decisión

Registrar una solicitud permite evaluarla, no incorporarla al producto. Solo una decisión aprobada y trazable puede cambiar el alcance; la ausencia de decisión mantiene la solicitud fuera del alcance comprometido.

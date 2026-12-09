# Matriz problema-método-evidencia-resultado — Calva y Calva

Esta matriz cubre [#107](https://github.com/statick88/backend/issues/107). Define cómo relacionar problemas o límites documentados con un método de trabajo, la evidencia que permitiría revisarlos y un resultado **a evaluar**. No afirma que la empresa haya obtenido mejoras, resultados operativos ni validaciones empresariales.

## Criterio de lectura

- **Problema o límite documentado**: se limita a una fuente versionada del repositorio.
- **Método de trabajo**: describe una revisión o comprobación posible; no ejecuta ni prueba la operación de Calva y Calva Cía. Ltda.
- **Evidencia requerida**: identifica el artefacto o fuente contrastable necesaria para evaluar el resultado.
- **Resultado a evaluar**: es un criterio futuro; permanece pendiente hasta que exista evidencia revisable.

## Matriz de evaluación

| ID | Problema o límite documentado | Método de trabajo propuesto | Evidencia requerida | Resultado a evaluar | Estado actual |
|---|---|---|---|---|---|
| PMER-01 | El catálogo técnico no representa SKU, precios, stock, proveedores ni reglas comerciales (E-02; D-01). | Revisar un catálogo y reglas comerciales autorizados contra los campos y exclusiones del contrato técnico. | Catálogo y reglas comerciales versionados, autorizados y contrastables. | Determinar si el alcance técnico representa los datos y operaciones de inventario validados, o documentar la brecha. | **PENDIENTE DE EVIDENCIA**; no se afirma cobertura comercial. |
| PMER-02 | El pedido técnico no acredita cliente, pago, reserva, cancelación ni cumplimiento (E-03; D-02). | Contrastar una descripción validada del proceso de pedido con el contrato técnico y sus errores documentados. | Proceso comercial autorizado, con condiciones y significados contrastables. | Determinar si los límites del recurso técnico son coherentes con el proceso validado, o registrar decisiones pendientes. | **PENDIENTE DE EVIDENCIA**; no se declara que el flujo comercial esté resuelto. |
| PMER-03 | La secuencia técnica de distribución no acredita costos, rutas, transportistas, plazos ni excepciones (E-04; D-03). | Comparar un proceso logístico autorizado con los estados técnicos y transiciones del contrato de distribución. | Proceso logístico versionado y evidencia operativa contrastable. | Determinar si los estados técnicos cubren la secuencia validada o qué límites deben mantenerse explícitos. | **PENDIENTE DE EVIDENCIA**; no se informa desempeño logístico. |
| PMER-04 | Los indicadores requieren catálogo, definición, fuente, período, unidad, umbrales y responsable antes de interpretarse (E-05; D-04). | Revisar un catálogo aprobado de indicadores contra las condiciones de RF-06, sin calcular métricas nuevas. | Catálogo de KPI autorizado con definiciones, fuentes, unidades y propietarios de datos. | Determinar si un indicador puede mostrarse e interpretarse bajo su evidencia disponible, o conservarlo como pendiente. | **PENDIENTE DE EVIDENCIA**; no se presentan KPI ni tendencias obtenidas. |
| PMER-05 | La recomendación `REVIEW` y su integración permanecen sin contrato publicado, modelo, datos ni evaluación validada (E-06; D-05). | Revisar un contrato backend–IA y criterios de evaluación autorizados frente a las referencias pendientes de RF-04, RNF-03 y RNF-06. | Contrato ejecutable o versión verificable, datos autorizados y criterio de evaluación definido. | Determinar si una respuesta de recomendación es evaluable bajo condiciones explícitas, o registrar las brechas restantes. | **PENDIENTE DE EVIDENCIA**; no se declara una recomendación válida ni efecto comercial. |
| PMER-06 | Roles, permisos y condiciones de privacidad, auditoría y operación permanecen sin validación (E-07; D-06). | Revisar una decisión de acceso y operación contrastable frente a las capacidades y límites documentados. | Decisión verificable por actor, alcance de permisos y condiciones de operación autorizadas. | Determinar qué límites pueden trazarse a una capacidad y cuáles deben continuar pendientes. | **PENDIENTE DE EVIDENCIA**; no se asignan permisos ni se declara cumplimiento. |

## Límites de resultado

1. Un resultado a evaluar no es un resultado obtenido: ninguna fila acredita mejora, adopción, desempeño, aceptación ni impacto comercial.
2. Los métodos propuestos no sustituyen pruebas técnicas, validación empresarial ni acceso autorizado a datos; solo orientan la revisión de evidencia futura.
3. La ausencia de evidencia mantiene el resultado en estado **PENDIENTE DE EVIDENCIA** y no autoriza cambios de producto, métricas, reglas comerciales, automatización ni permisos.
4. Toda decisión posterior debe conservar una fuente contrastable y seguir el [criterio de cambio](requirements-register.md#criterio-de-cambio).

## Comprobación de aceptación

- Cada fila enlaza un problema o límite, método de trabajo, evidencia requerida y resultado a evaluar.
- Los resultados se expresan como criterios futuros y se etiquetan como **PENDIENTE DE EVIDENCIA**.
- La matriz no declara resultados obtenidos sin evidencia verificable.

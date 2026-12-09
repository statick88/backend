# Flujo de dos issues en paralelo

Este diagrama es un runbook para dos issues autorizados que comparten repositorio, no una afirmación de que estén aceptados o cerrados. Mantiene el trabajo paralelo aislado; la CI puede correr en paralelo, mientras los merges y el cierre son seriales y el segundo PR recibe CI nueva tras actualizarse.

- [Ver la captura PNG comprobada](parallel-issues.workflow.png).
- [Editar la fuente Archify](parallel-issues.workflow.json).
- [Regenerar HTML interactivo y SVG localmente](#editar-y-regenerar).

[![Flujo autorizado para dos issues en paralelo](parallel-issues.workflow.png)](parallel-issues.workflow.png)

*La captura resume 13 pasos y tres rutas de fallo: dos carriles independientes, pruebas y merges seriales. La tabla y las explicaciones de cada nodo en el visor regenerado conservan las condiciones, evidencia y salidas completas. La captura es una vista del artefacto original, no un export PNG nativo ni una prueba de ejecución de las issues.*

Se versionan JSON, PNG, esta guía y la licencia. HTML, SVG y recibos se generan localmente: sus bytes originales no se recortan ni minifican para eludir diagnósticos de whitespace. La notificación de actualización visible en la captura no cambia la versión fijada del generador.

## Antes de empezar

Necesita Git, Docker Engine con daemon disponible, Docker Compose v2 y, para los contratos Compose/CI, `python3`. La regeneración está verificada para Bash/Linux con Node 22+ y un Chrome/Chromium local; no son requisitos de arranque del backend. No lea `.env` ni credenciales. Toda llamada Compose lleva `COMPOSE_DISABLE_ENV_FILE=1`.

Use una `main` reciente y conserve cambios ajenos. Para cada issue, asigne explícitamente una rama, un worktree, una superficie de edición y un nombre de proyecto Compose únicos. No comparta un checkout; no mueva worktrees manualmente. Use puertos loopback efímeros y descubra el asignado con `docker compose ... port`, en vez de reservar un puerto fijo.

```sh
# Ejemplo nuevo: las guardas evitan reutilizar rutas humanas existentes.
git fetch origin
BASE="$(git rev-parse origin/main)"
STAMP="$(date +%s)"
WORKTREE_A=".worktrees/parallel-demo-a-$STAMP"
WORKTREE_B=".worktrees/parallel-demo-b-$STAMP"
test ! -e "$WORKTREE_A" && test ! -e "$WORKTREE_B"
git worktree add -b "parallel-demo-a-$STAMP" "$WORKTREE_A" "$BASE"
git worktree add -b "parallel-demo-b-$STAMP" "$WORKTREE_B" "$BASE"
```

## Camino reproducible

El diagrama abrevia los títulos para conservar legibilidad; esta tabla es la leyenda completa de los 13 pasos, sus condiciones de flecha y sus salidas.

| Paso | Acción segura | Evidencia que se conserva | Puerta de salida |
| --- | --- | --- | --- |
| 1 | Lea issue, AC, dependencias y fuera de alcance; compruebe el prerrequisito real. | Matriz issue→AC y brechas. | Si falta un requisito, retenga ese carril e informe; no invente contratos. |
| 2 | Confirme autoridad humana explícita o concesión vigente del host que cubra cada operación. | Alcance autorizado, rama objetivo y responsable. | No infiera merge desde push; push, PR y merge no cierran por sí solos un issue. |
| 3 | Desde main reciente, cree dos ramas/worktrees y asigne superficies permitidas, proyectos Compose y puertos distintos. | Rutas, ramas y aislamiento declarado. | Se preservan cambios ajenos y exclusiones privadas; no se comparte checkout. |
| 4 | En A, escriba el ODD por issue y guarde el espejo Engram mediante la herramienta del agente si aplica. | Reglas observables, límites y siguiente paso. | No afirme sincronización automática de Engram desde shell. |
| 5 | En A, haga RED/GREEN/preservación solo ante conducta pública determinista; para docs registre la excepción. | Comandos y resultados, o excepción. | No fabrique RED ni amplíe el issue. |
| 6 | En A, ejecute los checks configurados y, si corresponde, una prueba HTTP pública aislada. | Estado, URL real, JSON exacto y límite mock/PG. | Estático no sustituye dinámico; mock no sustituye PostgreSQL real. |
| 7 | Repita para B un ODD y espejo Engram independientes. | AC B y dependencias comprobadas. | Una etiqueta de dependencia no prueba el artefacto previo. |
| 8 | En B, aplique RED/GREEN/preservación cuando corresponda. | RED/GREEN o excepción proporcional. | Un check fallido exige diagnóstico acotado, no reintentos automáticos. |
| 9 | En B, ejecute evidencia estática y, cuando aplique, HTTP público/PG real aislados. | Comandos, URL asignada y alcance de la prueba. | Induzca una caída solo sobre PostgreSQL probado como propio y con recuperación preparada. |
| 10 | Integre solo el primer candidato: commit propio, PR autorizado y referencias issue/commit/PR. | PR, SHA exacto, CI requerida y autoridad nativa. | Espere CI requerida y autoridad nativa en la cabeza exacta antes del primer merge; publicar no equivale a aprobar ni completar el issue. |
| 11 | Tras el primer merge autorizado, actualice el segundo PR sobre main nuevo y espere CI nueva. | SHA actualizado, checks requeridos y autoridad nativa. | Haga el segundo merge solo tras CI nueva aprobada en esa cabeza; no la salte antes de archivar. |
| 12 | Antes de limpiar, confirme el recibo Engram con issue, commit, PR, pruebas, límites y siguiente paso. | Recibo confirmado y `git status --short`. | Si falla el guardado o hay trabajo sucio/no preservado, mantenga el worktree e informe. |
| 13 | Detenga solo ejecutores y recursos Compose propios; retire un worktree limpio e informe parcial o completo. | Limpieza acotada e informe de límites. | Sin `-v`, sin `--force`, sin borrar ramas automáticamente; no cierre issues ni Projects. |

## Procedencia y verificación

El 2026-12-07, Archify v3.3.2 fijado a `a0199aab7bc1e87821c286f9b297afb8f98894ec` finalizó correctamente el candidato: validación, entrega, `check` estricto y `browser-check` pasaron, con 0 diagnósticos y 17 referencias fuente verificadas. La fuente JSON tiene SHA-256 `88ca0ba98a343eb6a78ad695e4715f7f2a21f49121d66bc0cb2be346867b104b`; el HTML entregado tiene SHA-256 `c0169182027d2ecd27a0bbdc8e6392cd19c7ef9a72291e5f172009f53275e4db` (984577 bytes).

El export SVG terminó correctamente. `visual-check` capturó cuatro viewports claro/oscuro; se inspeccionaron el claro 1440×900, el oscuro 2048×1320 y el flujo completo 1440×2400. Esas vistas permiten seguir los pasos 12–13 y las ramas rojas, pero no sustituyen una afirmación de revisión perceptual de todo contenido en todos los temas. La réplica fresca generó el mismo SHA HTML y volvió a pasar los cuatro gates.

La captura PNG original es de 1440×2400, SHA-256 `4f6f898982fd15c9961803849740cbe6bcaddb53de9143d8592e59d9d4e6c254`; se comprobaron su formato y legibilidad antes de publicarla. El modelo describe el flujo con evidencia histórica fijada, no un inventario del avance actual del producto. La réplica de esta corrección volvió a pasar validación, entrega, `check` estricto y `browser-check` con cero diagnósticos; su HTML y SVG coincidieron byte por byte con los originales. Se conservó un primer intento fallido por un `TMPDIR` demasiado largo y se corrigió únicamente ese contexto antes de usar una salida fresca. Los recibos nuevos no reescriben la historia ni los originales.

La revisión nativa depende del riesgo y del interruptor RDD: una evaluación que no requiere revisión adicional no implica ejecutar revisores. La autoridad humana de entrega sigue siendo independiente.

No se ejecutaron pruebas de aplicación para esta entrega documental; los siguientes comandos son procedimiento de evidencia para un issue que modifique la aplicación, no resultados del diagrama.

## Comandos de evidencia de aplicación

Ejecute desde la raíz de cada worktree, sustituyendo valores de ejemplo por nombres nuevos que no pertenezcan a otro trabajo.

```sh
# Configuración y checks estáticos configurados
COMPOSE_DISABLE_ENV_FILE=1 docker compose -f compose.yaml config --quiet
python3 -m unittest tests/test_compose_contract.py
python3 -m unittest tests/test_stack_compose_contract.py
python3 -m unittest tests/test_ci_workflow_contract.py
COMPOSE_DISABLE_ENV_FILE=1 docker compose -f compose.yaml run --build --rm --no-deps backend-check

# Runtime aislado: puerto efímero; descubra la URL, no la codifique.
PROJECT="backend-issue-a-${USER:-local}-$(date +%s)"
BACKEND_PORT=0 COMPOSE_DISABLE_ENV_FILE=1 docker compose -p "$PROJECT" -f compose.yaml up --build --wait --wait-timeout 180 backend
ADDRESS="$(COMPOSE_DISABLE_ENV_FILE=1 docker compose -p "$PROJECT" -f compose.yaml port backend 3000)"
curl --max-time 15 --silent --show-error "http://$ADDRESS/health"
```

`backend-check` cubre lint, tipos, pruebas HTTP y build, pero sus pruebas reemplazan el proveedor PostgreSQL. Para una smoke real de persistencia, el artefacto existente es `COMPOSE_PROJECT_NAME=<nombre-unico> BACKEND_PORT=<puerto-libre> npm run test:products:postgres`; conserva proyecto/puerto y no infiere cobertura de todos los rechazos ni durabilidad tras reinicio. La prueba de caída/recuperación solo aplica cuando el issue modifica readiness y únicamente para PostgreSQL probado como propiedad de esta tarea.

Ante requisito faltante, fallo de check, cambio de main, recibo Engram fallido o estado no preservado, siga la rama roja del diagrama: conserve el worktree, informe la evidencia y espere el siguiente paso autorizado. No cambie credenciales, dependencias ni configuración global para hacer pasar un check.

## Editar y regenerar

La fuente usa Workflow v2, perfil `showcase` y evidencia del commit fijado en `meta.repository`. El cache es Archify v3.3.2 fijado a `a0199aab7bc1e87821c286f9b297afb8f98894ec`; no presuponga que `.atl/` existe tras un clone nuevo, una URL `main`, instalación, actualizador ni configuración global. `--repo-root` valida las referencias contra `6a3e475...`, por lo que el clon del repositorio debe contener ese commit; no regenere con evidencia fuente si un clon superficial no lo tiene.

```sh
# Solo si no existe el cache fijado; no reemplace un cache existente.
if [ ! -e .atl/archify-v3.3.2 ]; then
  git clone --depth 1 --branch v3.3.2 https://github.com/tt-a1i/archify.git .atl/archify-v3.3.2
fi
test "$(git -C .atl/archify-v3.3.2 rev-parse HEAD)" = a0199aab7bc1e87821c286f9b297afb8f98894ec
git cat-file -e 6a3e4757a8bfc7fe11a0c2c88afc3d5f852e0d76^{commit}

# Respeta una ruta personalizada; el valor por defecto es Chromium local probado.
: "${ARCHIFY_CHROME:=/usr/bin/chromium}"
test -x "$ARCHIFY_CHROME"
export ARCHIFY_CHROME

# Salida fresca: no sobrescribe los artefactos canónicos ni reutiliza recibos.
OUT=".atl/archify-reproduce/$(date +%Y%m%d-%H%M%S)-$$"
test ! -e "$OUT"
node .atl/archify-v3.3.2/archify/bin/archify.mjs finalize workflow docs/workflow/parallel-issues.workflow.json "$OUT/parallel-issues.workflow.html" --repo-root . --quality showcase --out-dir "$OUT/checks" --json
node .atl/archify-v3.3.2/archify/bin/export-svg.mjs "$OUT/parallel-issues.workflow.html" "$OUT/parallel-issues.workflow.svg" auto
```

En Linux, un `TMPDIR` demasiado largo puede superar el límite del socket Unix de Chromium (`Socket path too long`). Use un directorio temporal corto y autorizado para ese proceso; no apunte `TMPDIR` a un worktree anidado largo ni desactive el sandbox para resolverlo. Los intentos fallidos se conservan y cualquier repetición usa salida y evidencia frescas.

El primer comando usa el `ARCHIFY_CHROME` verificado e incluye validación, entrega, `check` estricto y `browser-check`; no lo sustituya por render directo. El export usa el mismo ejecutable. El patrón de salida fresca fue probado con un override explícito de salida y produjo el mismo SHA HTML; sus recibos y capturas quedan bajo `.atl/` y no se versionan. No instale ni actualice Archify para regenerar.

`parallel-issues.workflow.delivery.json` contiene rutas absolutas de la máquina y prueba estricta ligada a ese artefacto; es local, no portable y no debe versionarse. Abrir el HTML no necesita ese sidecar. En un clon nuevo regenere una salida fresca: copiar recibos no prueba un artefacto reubicado.

El HTML original tiene 16922 líneas y 984577 bytes; el SVG original, 1530 líneas y 232009 bytes. Ambos se preservan en el archivo local original, no se versionan en esta entrega y no se minifican. Una nueva entrega conserva su propia procedencia; las notificaciones informativas del generador pueden hacer variar sus bytes, por lo que no se copian ni reescriben recibos para atribuirle el hash de otra ejecución. El HTML/SVG generado conserva la atribución de Archify; [ARCHIFY-LICENSE.txt](ARCHIFY-LICENSE.txt) contiene el texto Apache-2.0 copiado de la raíz del cache fijado.

## Límites verificables

Las fuentes del diagrama son `README.md`, `docs/test-evidence.md` y los tres skills versionados bajo `.pi/skills/`. No convierten una integración planificada en implementación, ni el historial de merge en aceptación de negocio. Engram es una herramienta del agente, no una copia de seguridad Git ni una CLI de generación: sin acuse confirmado se conserva el worktree. Ante un fallo de generación, conserve fuente y evidencia, diagnostique el gate señalado y no reduzca calidad para forzar la entrega.

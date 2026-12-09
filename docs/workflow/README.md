# Flujo de una issue

Este diagrama describe una única issue autorizada: alcance, autoridad, worktree, plan, cambio, pruebas, CI/merge, recibo y cierre seguro. No aprueba ni implementa una issue concreta, no certifica aceptación de negocio y no cierra tarjetas ni Projects.

- [Ver el flujo PNG](parallel-issues.workflow.png).
- [Editar la fuente Archify](parallel-issues.workflow.json).
- [Regenerar HTML interactivo y SVG localmente](#editar-y-regenerar).

[![Flujo autorizado para una issue](parallel-issues.workflow.png)](parallel-issues.workflow.png)

*Los nueve pasos pertenecen a una sola issue; las tres rutas de fallo conservan requisitos faltantes, diagnóstico acotado y trabajo no preservado. La tabla y las explicaciones del visor contienen las condiciones y salidas completas.*

Los nombres históricos `parallel-issues.workflow.*` se conservan únicamente para mantener válidos los enlaces publicados. Su contenido actual es de **una issue**, sin carril B ni un segundo PR/merge. Se versionan JSON, PNG comprobada, guía y licencia; HTML, SVG y recibos se generan localmente, sin minificar ni eludir comprobaciones de whitespace.

## Antes de empezar

Use main reciente y preserve cambios ajenos. Asigne a la issue una rama, un worktree, una superficie permitida y un proyecto Compose propios. Git y Docker/Compose son requisitos del trabajo de aplicación; `python3` es necesario para sus contratos de configuración. Node 22+ y Chrome/Chromium solo son necesarios aquí para regenerar el diagrama.

```sh
git fetch origin main
BASE="$(git rev-parse origin/main)"
STAMP="$(date +%s)"
WORKTREE=".worktrees/issue-demo-$STAMP"
test ! -e "$WORKTREE" && git worktree add -b "chore/issue-demo-$STAMP" "$WORKTREE" "$BASE"
```

No lea `.env` ni credenciales. Todas las llamadas Compose llevan `COMPOSE_DISABLE_ENV_FILE=1`. Para runtime use loopback y un puerto efímero; descubra la dirección asignada, no asuma 3000.

## Camino reproducible

| Paso | Acción segura | Evidencia que se conserva | Puerta de salida |
| --- | --- | --- | --- |
| 1 | Lea la issue, AC, dependencias y fuera de alcance; compruebe el prerrequisito real. | Matriz issue→AC y brechas. | Si falta un requisito, retenga el trabajo e informe; no invente contratos. |
| 2 | Confirme autoridad humana explícita o concesión vigente del host para cada operación. | Alcance y destino autorizados. | Push no autoriza merge; publicación no equivale a aceptación ni cierre de tarjeta. |
| 3 | Cree una rama/worktree propios desde main reciente; asigne superficie y Compose únicos. | Ruta, rama, proyecto y puerto asignado. | Preserve cambios ajenos y exclusiones privadas; no reutilice un checkout ajeno. |
| 4 | Escriba reglas observables y registro ODD; guarde espejo Engram cuando corresponda. | AC, límites, decisiones y siguiente paso. | No afirme sincronización automática de Engram desde shell ni aprobación empresarial. |
| 5 | Ante conducta pública determinista, observe RED/GREEN y preservación; para docs o cobertura sin cambio de conducta, declare la excepción. | Comandos/resultados o excepción explícita. | No fabrique RED ni amplíe el contrato. |
| 6 | Ejecute checks configurados y, cuando aplique, HTTP público/PG real en un proyecto aislado. | Estado, URL real, JSON y límite mock/PG. | Estático no sustituye dinámico; mocks no prueban persistencia real. Capture fallos antes de limpiar. |
| 7 | Evalúe riesgo/RDD; siga revisión/consentimiento nativo cuando corresponda. Publique solo con autoridad y espere CI requerida en el SHA exacto antes de merge autorizado. | Commit, PR, SHA, checks y autoridad aplicable. | No use CI de una cabeza anterior; assessment/revisión no conceden autoridad de entrega. No existe segundo PR obligatorio. |
| 8 | Confirme el recibo Engram antes de retirar trabajo. | Issue, commit, PR, pruebas, límites, siguiente paso y estado Git. | Si falta ACK o hay cambios no preservados, conserve el worktree. |
| 9 | Limpie solo recursos propios autorizados y retire el worktree limpio/publicado/fusionado; informe resultados y límites. | Recibo y limpieza observada. | Sin borrado de volúmenes, force ni ramas automáticos; no cierre issues ni Projects por inferencia. |

Ante un requisito ausente, fallo de check, cambio de main, recibo fallido o estado no preservado, conserve el trabajo y exponga la condición que falta. Diagnostique antes de repetir; no cambie credenciales, dependencias o configuración global para forzar un resultado. Una caída de PostgreSQL solo se induce cuando el alcance lo exige, sobre recursos propios y con recuperación preparada.

## Comprobación y procedencia

La fuente es Workflow v2 con perfil `showcase` y referencias históricas fijadas en `meta.repository`: evidencia de controles de desarrollo, no del avance actual del producto. La modificación a una issue y sus resultados observados se registran en [el documento de trabajo](../../odd/tasks/single-issue-workflow.md).

La captura publicada de 2048×1900 se inspeccionó: se ven los nueve pasos y las tres rutas de fallo sin que la barra inferior tape los nodos. Es una captura adicional de Chromium del HTML validado, no un export PNG nativo ni una aprobación perceptual automática de todas las vistas. Los cuatro gates Archify pasaron con cero diagnósticos y 13 referencias verificadas; los recibos se conservan sin modificar. No atribuya a esta versión los hashes o recibos del flujo anterior. Los exportes originales de dos issues se preservan sin cambios en su archivo local; no se reutilizan como evidencia del diagrama nuevo.

Para un cambio de aplicación siga [la guía de evidencia](../test-evidence.md), no interprete este diagrama como resultados de pruebas de una issue. Ejecute el check aislado configurado desde el worktree correspondiente:

```sh
COMPOSE_DISABLE_ENV_FILE=1 docker compose -f compose.yaml config --quiet
COMPOSE_DISABLE_ENV_FILE=1 docker compose -f compose.yaml run --build --rm --no-deps backend-check
```

## Editar y regenerar

Archify permanece fijado a v3.3.2, commit `a0199aab7bc1e87821c286f9b297afb8f98894ec`. El clon backend debe contener `6a3e4757a8bfc7fe11a0c2c88afc3d5f852e0d76` para validar las referencias históricas. No actualice el generador ni copie recibos de otra ejecución.

```sh
# Solo cree el cache si no existe; nunca reemplace uno ajeno.
if [ ! -e .atl/archify-v3.3.2 ]; then
  git clone --depth 1 --branch v3.3.2 https://github.com/tt-a1i/archify.git .atl/archify-v3.3.2
fi
test "$(git -C .atl/archify-v3.3.2 rev-parse HEAD)" = a0199aab7bc1e87821c286f9b297afb8f98894ec
git cat-file -e 6a3e4757a8bfc7fe11a0c2c88afc3d5f852e0d76^{commit}
: "${ARCHIFY_CHROME:=/usr/bin/chromium}"
test -x "$ARCHIFY_CHROME"
export ARCHIFY_CHROME
OUT=".atl/archify-single-issue/$(date +%Y%m%d-%H%M%S)-$$"
test ! -e "$OUT"
node .atl/archify-v3.3.2/archify/bin/archify.mjs finalize workflow docs/workflow/parallel-issues.workflow.json "$OUT/parallel-issues.workflow.html" --repo-root . --quality showcase --out-dir "$OUT/checks" --json
node .atl/archify-v3.3.2/archify/bin/export-svg.mjs "$OUT/parallel-issues.workflow.html" "$OUT/parallel-issues.workflow.svg" auto
node .atl/archify-v3.3.2/archify/bin/archify.mjs visual-check "$OUT/parallel-issues.workflow.html" --out-dir "$OUT/visual" --summary --require-provenance
```

Para reproducir el PNG completo cuando la barra del visor se superponga a la captura de viewport, use un perfil/HOME nuevos y un temporal corto autorizado. No copie perfiles humanos ni cambie el sandbox:

```sh
: "${ARCHIFY_TMPDIR:?Defina un directorio temporal corto y autorizado}"
ABS_OUT="$(cd "$OUT" && pwd)"
mkdir "$OUT/capture-home" "$OUT/capture-cache"
env -i PATH="$PATH" HOME="$ABS_OUT/capture-home" XDG_CACHE_HOME="$ABS_OUT/capture-cache" TMPDIR="$ARCHIFY_TMPDIR" "$ARCHIFY_CHROME" --headless --no-first-run --disable-background-networking --user-data-dir="$ABS_OUT/capture-profile" --window-size=2048,1900 --virtual-time-budget=2000 --screenshot="$ABS_OUT/single-issue-full.png" "file://$ABS_OUT/parallel-issues.workflow.html"
```

Esta captura adicional no altera los recibos nativos. Compruebe el HTML contra su recibo y el PNG real antes de actualizar la vista publicada; no use una imagen recodificada desde la previsualización del chat.

En Linux, use un directorio temporal corto y autorizado si define `TMPDIR`: un worktree anidado largo puede superar el límite del socket Unix de Chromium. No desactive el sandbox. Cada candidato modificado usa salida/evidencia frescas; preserve fallos anteriores.

`finalize` incluye validación, entrega, check estricto y browser-check real. El export y visual-check usan el mismo navegador; este último genera cuatro PNG claro/oscuro y una hoja de contacto. Inspeccione las capturas antes de seleccionar el PNG publicado. No se reescriben hashes ni recibos para ocultar diferencias.

El sidecar `*.delivery.json` tiene rutas locales y está ligado a los bytes del artefacto; no se versiona ni prueba un archivo reubicado. Abrir el HTML no requiere copiar el recibo. El HTML/SVG generado conserva atribución Archify; la [licencia Apache-2.0](ARCHIFY-LICENSE.txt) permanece sin cambios.

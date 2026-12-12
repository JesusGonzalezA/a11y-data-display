# Módulo 5. Patrón grid

**≈ 35 minutos.** Cuándo hace falta un grid, cómo se recorre con el teclado, cómo se actúa dentro y cuándo usar un treegrid. Termina con el cierre del curso.

| Lección | Persona y tarea | Errores → solución | Ejemplo |
| --- | --- | --- | --- |
| [5.1 Cuándo elegir una tabla y cuándo un grid](./05.01-elegir-tabla-o-grid/README.md) | Andrés (teclado) consulta un horario | `tabindex` en cada celda, `role="grid"` sin necesidad → tabla sin paradas de foco | [`horario`](https://weaaare.github.io/curso-presentacion-de-datos-accesible/horario/) |
| [5.2 Navegación por celdas y gestión del foco](./05.02-navegacion-y-gestion-del-foco/README.md) | Andrés reserva una pista | 20 paradas de Tab, flechas sin efecto, sin instrucciones → tabindex itinerante, teclas del grid, ayuda visible | [`pistas`](https://weaaare.github.io/curso-presentacion-de-datos-accesible/pistas/) |
| [5.3 Acciones dentro de las celdas y revisión del recorrido](./05.03-acciones-y-revision-del-recorrido/README.md) | Andrés cancela suscripciones | Foco en la celda, foco perdido, sin confirmación → foco en el botón, foco a la fila siguiente, `role="status"` | [`suscripciones`](https://weaaare.github.io/curso-presentacion-de-datos-accesible/suscripciones/) |
| [5.4 Treegrid: filas jerárquicas que se pliegan y despliegan](./05.04-treegrid/README.md) | Elena (lector) explora carpetas | Solo sangría visual, icono sin estado, clic con ratón → `role="treegrid"`, `aria-level`, `aria-expanded`, flechas y `role="status"` | [`carpetas`](/ejemplos/carpetas/) (local) |
| [5.5 Cómo continuar aprendiendo](./05.05-como-continuar-aprendiendo/README.md) | Repaso de las cuatro personas y cierre del curso | — | — |

## Materiales

| Material | Dirección |
| --- | --- |
| Diapositivas | `/diapositivas/#/modulo-5` |
| Ejemplos | [weaaare.github.io/curso-presentacion-de-datos-accesible/#module-5](https://weaaare.github.io/curso-presentacion-de-datos-accesible/#module-5) |
| Contenido | `/contenido/modulo-5` y `/contenido/<lección>` |
| Notas del presentador | `/contenido/<lección>/presentador` |

## Evidencia y límites

- [`gridKeys.ts`](https://github.com/weAAAre/curso-presentacion-de-datos-accesible/blob/main/src/examples/gridKeys.ts) calcula la celda de destino de cada tecla; lo comparten `pistas` y `suscripciones` y tiene sus propios tests en el [repositorio de ejemplos](https://github.com/weAAAre/curso-presentacion-de-datos-accesible).
- El ejemplo `carpetas` de la lección 5.4 vive en este repositorio (`src/lessons/05-patron-grid/05.04-treegrid/examples/DocumentTreegrid/`), con sus tests de teclado (`treegridKeys.test.ts`) y componente (`DocumentTreegrid.test.tsx`).
- Los tests comprueban rol `grid` y `treegrid`, `tabindex` itinerante, teclas, límites, foco tras la acción, atributos jerárquicos y mensajes de estado; no lo que anuncia cada lector ni su cambio a modo foco.
- En los ejemplos, las celdas de cabecera de columna no reciben foco; el nombre de cada control incluye su contexto.
- Fuera de alcance: edición de celdas, selección múltiple, virtualización y comportamientos de hoja de cálculo.

## Matriz manual pendiente

| Entorno | Qué revisar |
| --- | --- |
| NVDA y JAWS con Chrome/Firefox, VoiceOver con Safari | Anuncio de «cuadrícula» y «treegrid», modo foco, cabeceras de fila y columna, `aria-level`, `aria-expanded`, descripción y mensajes de estado |
| Teclado | Una parada de Tab, flechas (incluido desplegar/plegar), Inicio/Fin (Fn+flechas en Mac), límites, foco tras dar de baja |
| Zoom 400 % / 320 px | `horario`, `pistas`, `suscripciones` y `carpetas` sin contenido inalcanzable |
| Autor | Revisión visual y ensayo |

---
name: course-structure
description: Use when creating, moving, or reviewing course modules, lessons, slides, presenter notes, Markdown content, example pages, or tests in this repository. Apply the vertical-slice lesson structure and keep the continuous slide registry ordered.
---

# Course structure

Organiza cada lección como un **vertical slice**: todo lo necesario para explicar,
presentar, ejecutar y verificar una unidad vive dentro de su carpeta.

## Estructura canónica

```text
src/lessons/
├── 01-intro/
│   └── 01.01-nombre-de-la-leccion/
│       ├── README.md
│       ├── presenter.md
│       └── slides.tsx
└── 02-nombre-del-modulo/
```

El módulo 1 conserva las lecciones «Bienvenida y presentación» y «Objetivos y
contenidos» en todos los cursos. Su contenido y duración se adaptan al curso.
Los módulos siguientes se definen según el temario validado por el autor en GitHub.

Los módulos contienen un `README.md` con el mapa del módulo. Las lecciones usan
numeración `02.01`, `02.02`, etc., seguida de un nombre en kebab-case.

## Flujo de autoría

Desarrolla una lección en este orden para que el código siga a la explicación y
no al revés:

1. **Define la tarea de la persona.** Expresa en lenguaje cotidiano qué intenta
   entender o completar, qué información necesita reconocer, dónde actúa y cómo
   sabe que ha terminado. Separa los conceptos imprescindibles de los que se
   enseñarán más adelante.
   **Completado cuando:** el objetivo puede explicarse sin depender todavía de
   nombres de componentes, atributos ARIA ni tests.
2. **Traza el descubrimiento.** Ordena la narración como
   necesidad de la persona → control o relación que la resuelve → nombre técnico.
   Introduce cada término después del problema que permite resolver y conserva el
   orden real de la tarea, incluido el recorrido de teclado.
   **Completado cuando:** ningún concepto técnico aparece antes de tener una razón
   comprensible para la persona.
3. **Fija la columna vertebral.** Define juntos el título y la idea visible de cada
   slide, el desarrollo oral correspondiente y, si procede, la página de ejemplo que se abrirá.
   El presentador amplía lo que la slide plantea; no mantiene una segunda narrativa
   ni introduce afirmaciones ausentes de la presentación.
   **Completado cuando:** cada slide tiene un único apartado equivalente en el guion
   y ambos cuentan la misma lección en el mismo orden. Si una slide se elimina o se
   reordena, su apartado se elimina o se renumera en el mismo cambio.
4. **Diseña las superficies ejecutables.** Elige para cada barrera la página real
   donde aparecería con más naturalidad y define qué arreglos la corrigen. Las
   páginas de ejemplo viven en el repositorio externo
   `weAAAre/curso-presentacion-de-datos-accesible` y se enlazan desde este curso.
   **Completado cuando:** cada nombre describe un componente o un escenario, pero no
   mezcla ambos papeles.
5. **Valida la lección completa.** Comprueba contenido, slides, guion, ejemplos,
   tests y revisión local como una unidad. Ajusta primero la columna pedagógica cuando
   una revisión revele que la explicación no se entiende.
   **Completado cuando:** todos los artefactos enseñan el mismo alcance y distinguen
   claramente lo automatizado, lo manual y lo aplazado.

## Contrato de una lección

Toda lección práctica cuenta la misma historia, centrada en una persona usuaria:

1. **Lección:** título completo de la lección y qué se va a aprender.
2. **Situación:** una persona de `src/personas.ts` (Andrés, Elena, Lucía, Manuel,
   Ana), cómo usa la web y qué quiere hacer en la página del ejemplo.
3. **Error común:** qué falla en el código y qué le pasa a esa persona.
4. **Solución:** el código corregido, por qué funciona y los enlaces a la página
   de ejemplo con y sin arreglo.

Cuando una lección tiene varias barreras, repite pares error → solución. Puede
añadir slides de tipo «Lección» con conceptos previos y cerrar con un «Resumen».

- `slides.tsx`: se entiende sin el vídeo ni otro material. Usa las piezas de
  `src/slides/parts.tsx`: `SlideTitle` (tipo `leccion`, `situacion`, `error`,
  `solucion`, `comprobar` o `resumen`), `PersonaCard`, `Code` (tono `error`,
  `solucion` o `neutral`) y `ExampleLinks`. La primera slide es de tipo
  `leccion` y su título es el nombre completo de la lección. Cada título nombra
  el concepto o el error concreto en lenguaje cotidiano. El texto de error dice
  «Qué le pasa a <persona>». El código reproduce el antes y el después de los
  ejemplos del repositorio externo. `ExampleLinks` recibe la tarea en
  minúscula («revisar los envíos») y rotula los dos enlaces a la web externa:
  «Con barreras: …» y «Arreglada: …». Cada texto de una slide es
  una frase corta con una sola idea; como máximo tres viñetas por slide. **Nunca muestres tiempos en las slides.**
- `presenter.md`: guía para presentar, no texto para leer. Por cada slide, un
  apartado `## N. Título` con palabras clave en viñetas, frases importantes como
  cita (`> «…»`) y acotaciones `[Ejemplo: …]` cuando cambia la pantalla. La
  cabecera puede indicar la duración aproximada y la demo.
- `README.md`: resumen esquemático con estas secciones: Objetivo, Situación,
  Errores comunes → solución (tabla error / qué le pasa / solución), Ejemplo
  (página, pasos de la demo, enlace al código en el repositorio externo),
  Conceptos clave, Pruebas (automatizadas en el repositorio externo y manuales
  pendientes) y Fuentes. Sin prosa larga ni duplicar las slides.

Las lecciones de introducción y cierre (1.1, 1.2 y 5.4) no tienen persona ni
ejemplo: usan slides `leccion` y `resumen`.

## Páginas de ejemplo externas

Cada ejemplo vive en `weAAAre/curso-presentacion-de-datos-accesible` y es una
página simple y creíble de un sitio distinto (tienda, receta, noticia…), elegido
porque la barrera aparece ahí con naturalidad. Se despliegan en GitHub Pages en
`https://weaaare.github.io/curso-presentacion-de-datos-accesible/`:

- `<slug>/`: versión con barreras, sin barras ni avisos del curso en pantalla.
- `<slug>/arreglo/`: la misma web ya arreglada.
- `#module-N`: sección del módulo en la portada de ejemplos (módulos 2–5).

Las rutas y el tipo `ExampleSlug` se centralizan en `src/routes.ts` (`exampleUrl`,
`examplesModuleUrl`, `examplesBase`). Cada lección práctica registra su `example`
(`slug` y `name`) en `src/lessons/lessonRegistry.ts`.

## Slides continuas y superficies del servidor

`src/lessons/lessonRegistry.ts` (`courseModules`) es la única fuente del orden de
módulos, lecciones y slides. Cada lección exporta `slides` (elementos React con
claves únicas) desde su `slides.tsx`. `CourseSlides` añade la portada, una slide
separadora por módulo (`#/modulo-N`), el identificador de la primera slide de cada
lección (`#/leccion-N-M`) y la etiqueta «Lección N.M · Título»; no contiene
contenido de lecciones. Una lección no importa `lessonRegistry` (dependencia
circular).

El servidor ofrece tres superficies locales (rutas en `src/routes.ts`):

- `/`: índice; por módulo y lección enlaza diapositivas, ejemplos externos y contenido.
- `/diapositivas/`: la presentación.
- `/contenido/`: Markdown del repositorio (`modulo-N`, `N.M`, `N.M/presentador`).

`src/lessons/slides.test.tsx` valida todas las slides: tipo y título, axe,
situación → error → solución en lecciones con ejemplo, enlaces a cada ejemplo y
ausencia de tiempos.

## Reglas de colocación

1. Mantén las páginas de ejemplo y sus tests en el repositorio externo
   `weAAAre/curso-presentacion-de-datos-accesible`, y enlázalas mediante
   `src/routes.ts` y `src/lessons/lessonRegistry.ts`.
2. Reutiliza un módulo desde otra lección solo cuando sea realmente compartido; entonces
   muévelo a un módulo común explícito y documenta su interfaz.
3. No dupliques el contenido completo en Markdown y slides: el primero desarrolla, las
   segundas sintetizan.
4. Usa nombres de carpetas estables, numerados y sin espacios ni tildes.
5. Mantén una correspondencia uno a uno entre los apartados de `presenter.md` y
   las slides. Cuando una acotación abra un ejemplo, incluye en esa misma slide
   un enlace directo con `ExampleLinks` o `exampleUrl(slug, fixed)` y nombre descriptivo.

## Checklist de finalización

- [ ] La lección está bajo el módulo numerado correcto.
- [ ] El README del módulo y el README de la lección describen la ubicación actual y enlazan al despliegue y código externos.
- [ ] El README permite reconocer los conceptos y sus consideraciones de accesibilidad sin duplicar el guion.
- [ ] La tarea de la persona, el orden de descubrimiento y lo que queda para
      lecciones posteriores están definidos antes de los detalles técnicos.
- [ ] `presenter.md` y `slides.tsx` existen cuando la lección está preparada.
- [ ] Las slides siguen lección → situación → error común → solución, con una
      persona de `src/personas.ts`, y no muestran tiempos.
- [ ] `presenter.md` contiene palabras clave y frases importantes por slide, no
      narración para leer.
- [ ] Cada slide usa `SlideTitle`, tiene fondo blanco y contenido alineado a la
      izquierda, y tiene un apartado equivalente en `presenter.md`.
- [ ] Los títulos y el texto principal se entienden sin conocer el ejemplo; cualquier
      detalle del escenario queda dentro de código de apoyo y los enlaces nombran el
      concepto o la interacción que permiten revisar.
- [ ] El guion desarrolla únicamente conceptos presentes en las slides y mantiene
      su mismo orden pedagógico.
- [ ] Las slides retiradas o reordenadas tienen el mismo cambio reflejado en el
      guion del presentador, incluidos sus números y acotaciones.
- [ ] Cada salto a un ejemplo indicado en el guion tiene un enlace directo a la
      página externa en la slide correspondiente.
- [ ] La lección está incluida una sola vez y en orden en `lessonRegistry.ts` (con
      su `example` si procede) y aparece en el índice `/` con sus diapositivas,
      ejemplo externo y contenido.
- [ ] Las slides afectadas quedan disponibles para la revisión manual del autor,
      y la PR indica si esa revisión está pendiente o completada.
- [ ] `pnpm test`, `pnpm lint` y `pnpm build` pasan.

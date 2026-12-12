# Presentación de datos accesible: Data Display

Curso de **weAAAre** para personas que ya conocen lo básico de HTML semántico,
nombre accesible y teclado. Docente: **Jesús González Álvarez**.

Enseña a presentar datos para que cualquier persona pueda entenderlos y usarlos:
iconos, tooltips, listas, cards, tablas y grids. Publicado en
<https://jesusgonzaleza.github.io/a11y-data-display/>.

## Cómo está construida cada lección

1. **Lección:** qué vamos a aprender.
2. **Situación:** una persona, cómo usa la web y qué quiere hacer.
3. **Error común:** qué falla en la página y qué le pasa a esa persona.
4. **Solución:** el cambio en el código, con enlace a su página de ejemplo.

| Persona | Cómo usa la web |
| --- | --- |
| Andrés | Temblor en las manos; sobre todo teclado |
| Elena | Ciega; lector de pantalla |
| Lucía | TDAH y dislexia; necesita etiquetas claras que no desaparezcan |
| Manuel | Daltonismo (deuteranopía); confunde rojo y verde |

## Programa

| Módulo | Lecciones | Ejemplos |
| --- | --- | --- |
| [1. Introducción](./src/lessons/01-intro/README.md) | 1.1 Bienvenida y presentación · 1.2 Objetivos y contenidos | — |
| [2. Iconografía y ayuda contextual](./src/lessons/02-iconografia-y-ayuda-contextual/README.md) | 2.1 Iconografía: significado y nombre accesible · 2.2 Tooltip: ayuda contextual y límites | [`envios`](https://weaaare.github.io/curso-presentacion-de-datos-accesible/envios/), [`correo`](https://weaaare.github.io/curso-presentacion-de-datos-accesible/correo/) |
| [3. Listas, cards y orden de lectura](./src/lessons/03-listas-cards-y-orden-de-lectura/README.md) | 3.1 Listas · 3.2 Cards | [`casa-rural`](https://weaaare.github.io/curso-presentacion-de-datos-accesible/casa-rural/), [`academia`](https://weaaare.github.io/curso-presentacion-de-datos-accesible/academia/) |
| [4. Tablas accesibles](./src/lessons/04-tablas-accesibles/README.md) | 4.1 Tabla simple · 4.2 Tabla con doble eje · 4.3 Tabla ordenable · 4.4 Tabla con filtros | [`pedidos`](https://weaaare.github.io/curso-presentacion-de-datos-accesible/pedidos/), [`tarifas`](https://weaaare.github.io/curso-presentacion-de-datos-accesible/tarifas/), [`carrera`](https://weaaare.github.io/curso-presentacion-de-datos-accesible/carrera/), [`empleo`](https://weaaare.github.io/curso-presentacion-de-datos-accesible/empleo/) |
| [5. Patrón grid](./src/lessons/05-patron-grid/README.md) | 5.1 Tabla o grid · 5.2 Navegación y foco · 5.3 Acciones en las celdas · 5.4 Treegrid · 5.5 Cómo continuar aprendiendo | [`horario`](https://weaaare.github.io/curso-presentacion-de-datos-accesible/horario/), [`pistas`](https://weaaare.github.io/curso-presentacion-de-datos-accesible/pistas/), [`suscripciones`](https://weaaare.github.io/curso-presentacion-de-datos-accesible/suscripciones/), `carpetas` (local) |

Temario original: [issue #1](https://github.com/JesusGonzalezA/a11y-data-display/issues/1).

## Instalar y ejecutar

Requisitos: Node.js 22.12 o posterior y pnpm 10.26.1 (`.nvmrc` selecciona Node 22).

```bash
pnpm install --frozen-lockfile
pnpm dev
```

| Ruta | Qué es |
| --- | --- |
| `/` | Índice: por módulo y lección, enlaces a diapositivas, ejemplos y contenido |
| `/diapositivas/` | Presentación completa; `#/modulo-2` o `#/leccion-2-1` abren un punto concreto |
| `/contenido/` | Documentación Markdown: `/contenido/modulo-2`, `/contenido/2.1`, `/contenido/2.1/presentador` |

Las páginas de ejemplo viven en otro repositorio y se publican en
<https://weaaare.github.io/curso-presentacion-de-datos-accesible/>.

Al publicar en un servidor estático, configura que las rutas desconocidas sirvan
`index.html`, como hacen `pnpm dev` y `pnpm preview`.

## Materiales de cada lección

Cada lección vive en `src/lessons/<módulo>/<lección>/`:

- `slides.tsx`: diapositivas que se entienden sin otro material.
- `presenter.md`: guía del presentador con palabras clave y frases importantes.
- `README.md`: resumen esquemático (objetivo, situación, errores, ejemplo, pruebas, fuentes).

`src/lessons/lessonRegistry.ts` fija el orden de módulos, lecciones, slides y
el ejemplo asociado de cada lección; `src/routes.ts` centraliza las URLs de las
superficies locales y del despliegue externo de ejemplos.

## Páginas de ejemplo

Las webs de ejemplo principales viven en
[weAAAre/curso-presentacion-de-datos-accesible](https://github.com/weAAAre/curso-presentacion-de-datos-accesible)
y se publican en <https://weaaare.github.io/curso-presentacion-de-datos-accesible/>.
El ejemplo de la lección 5.4 (`carpetas`) se sirve localmente en este repositorio
en `/ejemplos/carpetas/` y `/ejemplos/carpetas/arreglo/`.

Cada página es una web ficticia que se sirve en `/<slug>/` con sus barreras y en
`/<slug>/arreglo/` ya arreglada, sin barras ni avisos del curso en pantalla, para
que el DOM, el árbol de accesibilidad y el orden de foco sean solo los suyos.

## Despliegue

Cada push a `develop` publica el curso en GitHub Pages con
`.github/workflows/deploy.yml`:
<https://jesusgonzaleza.github.io/a11y-data-display/>. El build usa
`BASE_PATH=/a11y-data-display/` y copia `index.html` a cada superficie, a cada
página de contenido y a `404.html`, porque Pages no reescribe rutas.

## Validación

```bash
pnpm check
```

Ejecuta tests (Vitest + Testing Library + axe), lint (Biome) y build. Las pruebas
en JSDOM no sustituyen la revisión con teclado, lector de pantalla, zoom, ajustes
del sistema y la revisión visual del autor; cada módulo enumera las comprobaciones
manuales pendientes.

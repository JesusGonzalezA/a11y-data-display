# 3.2 Cards: estructura, acciones y orden de lectura

> Módulo 3 · Listas, cards y orden de lectura · ejemplo: [academia](https://weaaare.github.io/curso-presentacion-de-datos-accesible/academia/) ([arreglada](https://weaaare.github.io/curso-presentacion-de-datos-accesible/academia/arreglo/))

## Objetivo

- Organizar cards con encabezado, información y acciones identificables.
- Separar la navegación al detalle de las acciones secundarias; sin controles anidados.
- Hacer coincidir orden visual, orden del documento y recorrido del foco.

## Situación

- **Personas:** Elena — ciega, usa lector de pantalla — en la estructura y los nombres; Andrés — temblor en las manos, usa teclado — en el orden del foco y el área clicable.
- **Tarea:** recorrer el catálogo, guardar dos cursos y abrir el destacado.

## Errores comunes → solución

| Error | Qué les pasa | Solución |
| --- | --- | --- |
| Título en un `span` | Elena no puede saltar de card en card | `<h2>` con el enlace dentro |
| Toda la card es un enlace con un botón dentro | Controles anidados; Elena oye toda la card como un enlace y cuatro «Guardar» iguales | Enlace solo en el título y botón hermano con nombre completo (`::after` solo si diseño exige toda la card clicable, sabiendo que puede provocar clics accidentales junto al botón) |
| Destacado al final del HTML, subido con `order` | Andrés ve el destacado primero, pero con Tab llega al final | Orden del DOM = orden visual |

## Ejemplo

- Página: «Cursos de otoño» de Academia Faro, con vista de cuadrícula o lista.
- Demo:
  1. Tab desde el principio en cuadrícula: el destacado llega al final.
  2. Enlace de la primera card con el lector: nombre con toda la card.
  3. Navegar por encabezados: no hay.
  4. Abrir la [versión arreglada](https://weaaare.github.io/curso-presentacion-de-datos-accesible/academia/arreglo/); repetir en cuadrícula y en lista.
- Código: [`src/examples/3.2-academia`](https://github.com/weAAAre/curso-presentacion-de-datos-accesible/tree/main/src/examples/3.2-academia).

## Conceptos clave

- Colección de cards = lista; cada card = encabezado + información + acciones.
- Enlace solo en el título y botón separado: opción más segura (permite seleccionar texto y evita activar el enlace al fallar el botón por unos píxeles).
- Patrón de enlace extendido (`::after` absoluto, usado en el ejemplo `academia`): tiene el compromiso de que un clic al lado de un botón abre el enlace y bloquea la selección de texto.
- Nombre del botón: texto visible al principio + contexto oculto.
- `order`, `row-reverse` y colocación en grid cambian lo visual, no la lectura.

## Pruebas

- Automatizadas (`CourseCatalog.test.tsx`, en el [repositorio de ejemplos](https://github.com/weAAAre/curso-presentacion-de-datos-accesible)): sin arreglo, botón dentro de enlace, sin encabezados y destacado al final; con arreglo, encabezados en orden, enlace con nombre corto, recorrido de Tab enlace → botón → siguiente card, `aria-pressed` y axe.
- Manuales pendientes: orden visual frente a foco en navegador (JSDOM no calcula CSS); lector de pantalla en ambas vistas.

## Fuentes

- [WCAG 2.4.3 Orden del foco](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html) · [WCAG 1.3.2 Secuencia significativa](https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html)
- [HTML: contenido interactivo dentro de `a`](https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-a-element)
- [Inclusive Components: Cards, Heydon Pickering](https://inclusive-components.design/cards/)
- [MagentaA11y: card](https://www.magentaa11y.com/checklist-web/card/)

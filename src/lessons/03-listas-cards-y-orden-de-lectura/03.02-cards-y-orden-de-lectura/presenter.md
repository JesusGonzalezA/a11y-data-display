# Notas · 3.2 Cards: estructura, acciones y orden de lectura

≈ 12 min · demo: academia

## 1. Lección

- Card = un elemento de la colección + sus acciones
- Viene de 3.1: una colección de cards es una lista
- Tres problemas típicos: sin encabezado · todo es un enlace · orden visual distinto del orden del código

## 2. La anatomía de una card

- `ul` > `li` · encabezado · información · acciones
- Acción principal: navegar al detalle → enlace en el título
- Acciones secundarias: guardar, comparar, añadir → botones separados
- > «Una card no es un control: es un contenedor con controles dentro.»

## 3. Situación · Elena recorre el catálogo

- Lector de pantalla: necesita estructura para saltar de curso en curso y nombres claros en enlaces y botones
- Tarea: recorrer los cursos, distinguir cada título y guardar dos para después
- [Ejemplo: abrir «Con barreras: recorrer el catálogo»]

## 4. Error · El título solo lo parece

- `span` grande ≠ encabezado
- Elena: navega por encabezados (H) para saltar de card en card · aquí no puede y tiene que oír cada card entera

## 5. Solución · Cada card empieza con un encabezado

- `h2` (o el nivel que toque según la página)
- Enlace dentro del encabezado: nombre corto = título del curso
- Bonus: la lista de enlaces del lector ya no es «Excel desde cero 12 horas En línea Fórmulas…»

## 6. Error · Un botón dentro de un enlace

- Contenido interactivo anidado: no válido en HTML
- Para Elena: el nombre del enlace es todo el texto de la card (botón incluido) y oye «Guardar» × 4 sin saber de qué curso es cada uno
- Además, al pulsar «Guardar» se puede disparar el enlace padre y salir de la página (comportamiento distinto según navegador y lector)
- [Ejemplo: Tab por la primera card · escuchar el nombre del enlace con el lector]

## 7. Solución · Enlace en el título y botón separado

- Dos controles hermanos en el HTML: enlace corto en el título y botón «Guardar» fuera del enlace
- Nombre del botón: «Guardar Excel desde cero» con texto oculto visualmente (el visible «Guardar» sigue al principio del nombre: control por voz) y estado `aria-pressed`
- Opción más segura: dejar el enlace solo en el título para que nadie dispare el enlace por error y se pueda seleccionar el texto
- Compromiso del ejemplo `academia`: usa `::after` con `position: absolute; inset: 0` para hacer toda la card clicable (`z-index: 1` en el botón). Límite real: si alguien con temblor como Andrés falla el botón por unos píxeles y pulsa al lado, navega al curso sin querer; además impide arrastrar texto. Solo usarlo si es requisito de diseño y separando bien las áreas clicables

## 8. Situación · Andrés busca el curso destacado

- Teclado: cada Tab es un esfuerzo, el orden visual y el de foco deben coincidir
- Tarea: abrir el curso destacado que ve primero en la cuadrícula usando el teclado
- [Ejemplo: abrir «Con barreras: recorrer el catálogo»]

## 9. Error · Se ve primero, pero se alcanza el último

- `order: -1` sube el destacado solo visualmente
- WCAG 2.4.3 Orden del foco y 1.3.2 Secuencia significativa
- [Ejemplo: Tab desde el principio en la vista de cuadrícula · luego cambiar a «Lista»]

## 10. Solución · El código manda el orden

- Orden del DOM = orden de lectura = orden del foco
- `order`, `row-reverse`, `grid-area`, `grid-auto-flow: dense`: cambian solo lo visual
- Si de verdad hace falta otro orden visual en una pantalla, cambiar el DOM para esa vista
- > «Si el CSS reordena, el teclado se desordena.»
- [Ejemplo: abrir «Arreglada: recorrer el catálogo» · Tab en ambas vistas]

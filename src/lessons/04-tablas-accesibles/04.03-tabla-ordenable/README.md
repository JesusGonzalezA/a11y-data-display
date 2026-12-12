# 4.3 Tabla ordenable: controles y dirección de ordenación

> Módulo 4 · Tablas accesibles · ejemplo: [carrera](https://weaaare.github.io/curso-presentacion-de-datos-accesible/carrera/) ([arreglada](https://weaaare.github.io/curso-presentacion-de-datos-accesible/carrera/arreglo/))

## Objetivo

- Convertir la ordenación en un control operable con teclado.
- Exponer la columna y el sentido de ordenación con `aria-sort`.
- Comunicar el resultado sin mover el foco.

## Situación

- **Persona:** Andrés — temblor en las manos, usa teclado. (También Elena, con lector.)
- **Tarea:** ordenar la clasificación por nombre y volver a ordenarla por tiempo.

## Errores comunes → solución

| Error | Qué le pasa | Solución |
| --- | --- | --- |
| `onclick` en el `th` | Andrés no puede ordenar con teclado | `<button>` dentro del `<th>` |
| Dirección solo con una flecha | Elena no sabe qué columna manda | `aria-sort` en el `th` ordenado; flecha `aria-hidden`; caption que explica |
| Filas que cambian sin aviso | Nadie confirma que ha ocurrido algo | Región viva (`role="status"`, educada) existente en el DOM con columna y sentido |

## Ejemplo

- Página: clasificación de los 10 km de la Carrera popular de Villaverde.
- Demo:
  1. Intentar ordenar por nombre con Tab y Enter.
  2. Con el lector, escuchar el encabezado «Tiempo».
  3. Abrir la [versión arreglada](https://weaaare.github.io/curso-presentacion-de-datos-accesible/carrera/arreglo/): ordenar con Enter, invertir con Espacio, escuchar el mensaje.
- Código: [`src/examples/4.3-carrera`](https://github.com/weAAAre/curso-presentacion-de-datos-accesible/tree/main/src/examples/4.3-carrera).

## Conceptos clave

- Control (botón en `th`) · estado (`aria-sort`, una columna) · resultado (región viva `role="status"`).
- El foco se queda en el botón.
- Una región viva (`aria-live="polite"`, implícito en `role="status"`) vigila cambios de texto y los anuncia al terminar la frase actual sin mover el foco ni interrumpir como haría `role="alert"`.
- El contenedor debe existir ya en el DOM antes de ordenar y actualizar la frase completa para evitar anuncios parciales.
- El anuncio del cambio de `aria-sort` no es uniforme entre lectores: por eso la región viva.

## Pruebas

- Automatizadas (`RaceResults.test.tsx`, en el [repositorio de ejemplos](https://github.com/weAAAre/curso-presentacion-de-datos-accesible)): sin arreglo, sin botones ni `aria-sort` (aunque ordena con clic); con arreglo, Enter ordena, foco en el botón, un solo `aria-sort`, inversión con Espacio, mensaje de estado y axe.
- Manuales pendientes: anuncio de `aria-sort` y del mensaje con NVDA, JAWS y VoiceOver.

## Fuentes

- [WAI-ARIA APG: Sortable Table](https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/)
- [WAI-ARIA 1.2: `aria-sort`](https://www.w3.org/TR/wai-aria-1.2/#aria-sort)
- [WCAG 4.1.3 Mensajes de estado](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
- [WCAG 2.1.1 Teclado](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)

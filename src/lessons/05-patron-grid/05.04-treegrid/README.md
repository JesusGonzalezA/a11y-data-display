# 5.4 Treegrid: filas jerárquicas que se pliegan y despliegan

> Módulo 5 · Patrón grid · ejemplo local: [carpetas](/ejemplos/carpetas/) ([arreglada](/ejemplos/carpetas/arreglo/))

## Objetivo

- Reconocer cuándo hace falta un *treegrid* (árbol en cuadrícula) y cuándo basta una lista o acordeón.
- Exponer niveles, posición y estado abierto o cerrado con `role="treegrid"`, `aria-level`, `aria-posinset`, `aria-setsize` y `aria-expanded`.
- Combinar la navegación por filas/celdas con las teclas de plegado y desplegado, reforzando los cambios con `role="status"`.

## Situación

- **Persona:** Elena — ciega; usa lector de pantalla. (También Andrés, con teclado.)
- **Tarea:** abrir la carpeta «Diseño» en los documentos del proyecto, revisar sus archivos y consultar quién los actualizó.

## Errores comunes → solución

| Error | Qué le pasa a Elena | Solución |
| --- | --- | --- |
| Jerarquía solo por sangría visual | Oye una tabla plana; no sabe qué hay dentro de cada carpeta | `role="treegrid"` con `aria-level`, `aria-posinset` y `aria-setsize` en cada `<tr>` |
| Icono `▸` sin estado ni aviso | Oye «triángulo»; no sabe si está abierta ni qué cambió | `aria-expanded` solo en filas padre, icono `aria-hidden`, y región viva `role="status"` |
| `onclick` en un `<span>` | Con teclado salta la tabla; no puede desplegar ni recorrer celdas | `tabindex` itinerante en filas y celdas, `aria-describedby` y flechas APG |

## Ejemplo

- Página: «Proyecto «Web municipal»» de Estudio Bruma.
- Demo:
  1. [Con barreras](/ejemplos/carpetas/): intentar llegar con Tab, o escuchar con lector cómo todas las filas suenan al mismo nivel y el icono `▸` no anuncia su estado.
  2. [Versión arreglada](/ejemplos/carpetas/arreglo/): entrar con Tab, bajar con flecha abajo hasta «Diseño», desplegar con flecha derecha, entrar en las celdas con flecha derecha, volver y plegar con flecha izquierda.
- Código: [`DocumentTreegrid.tsx`](./examples/DocumentTreegrid/DocumentTreegrid.tsx) y [`treegridKeys.ts`](./examples/DocumentTreegrid/treegridKeys.ts).

## Conceptos clave

- **Cuándo usarlo:** solo cuando hay datos en varias columnas **y** filas jerárquicas plegables. Con una sola columna, una lista o acordeones son más simples y tienen mejor soporte.
- **Atributos de árbol en filas:** `aria-level`, `aria-posinset` y `aria-setsize` en los `<tr>`; `aria-expanded` solo en filas que tienen hijos (nunca en filas hoja).
- **Foco híbrido:** una sola parada de `Tab` (`tabindex="0"` itinerante); flechas derecha/izquierda alternan entre desplegar/plegar la fila y recorrer sus celdas.
- **Región viva `role="status"`:** anuncia qué carpeta se ha desplegado (y con cuántos elementos) o plegado, compensando el soporte desigual de `treegrid` y `aria-level` entre lectores de pantalla.

## Pruebas

- **Automatizadas** ([`treegridKeys.test.ts`](./examples/DocumentTreegrid/treegridKeys.test.ts) y [`DocumentTreegrid.test.tsx`](./examples/DocumentTreegrid/DocumentTreegrid.test.tsx)):
  - Sin arreglo: verifica tabla plana sin `role="treegrid"`, sin `aria-level`/`aria-expanded`, sin paradas de foco y apertura solo con ratón.
  - Con arreglo: verifica `role="treegrid"`, nombre (`caption`), descripción (`aria-describedby`), una sola parada de `Tab`, `aria-level`/`aria-posinset`/`aria-setsize`, `aria-expanded` únicamente en filas padre, navegación completa con `userEvent` (`Tab`, flechas, `Enter`, `Espacio`, `Home`, `End`, `Ctrl+Home`/`Ctrl+End`), actualización de `role="status"`, pulsación con ratón manteniendo el foco y `axe-core` sin violaciones en estado inicial y desplegado.
- **Manuales pendientes** (no verificables en JSDOM):
  - Lectura de «cuadrícula en árbol», nivel, posición («1 de 3»), estado («contraído» / «expandido») y mensajes de estado en NVDA + Firefox/Chrome, JAWS + Chrome y VoiceOver + Safari.
  - Contraste del foco visible y reflujo a 320 px / zoom 400 % en navegador real.

## Fuentes

- [WAI-ARIA APG: Treegrid Email Inbox Example](https://www.w3.org/WAI/ARIA/apg/patterns/treegrid/examples/treegrid-1/)
- [WAI-ARIA 1.2: `treegrid` role](https://www.w3.org/TR/wai-aria-1.2/#treegrid)
- [WCAG 2.1.1 Teclado](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) · [4.1.2 Nombre, función, valor](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) · [4.1.3 Mensajes de estado](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
- [a11ysupport.io: `treegrid`](https://a11ysupport.io/tech/aria/treegrid_role) · [`aria-level`](https://a11ysupport.io/tech/aria/aria-level_attribute) · [`aria-expanded`](https://a11ysupport.io/tech/aria/aria-expanded_attribute)
- [MagentaA11y](https://www.magentaa11y.com/) (no publica una lista de verificación específica para `treegrid`; los criterios de teclado, estado y mensajes dinámicos se contrastan con los de cuadrícula/acordeón).

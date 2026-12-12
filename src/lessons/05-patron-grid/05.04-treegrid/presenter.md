# Notas · 5.4 Treegrid: filas jerárquicas que se pliegan y despliegan

≈ 10 min · demo: carpetas

## 1. Lección

- Último patrón de datos del curso: cuando un **grid** necesita filas anidadas que se pliegan y despliegan
- Combina dos ideas: la jerarquía de un árbol (*tree*) y las columnas de un grid
- > «El treegrid solo merece el coste si tienes columnas de datos y niveles que se abren y cierran.»

## 2. Las teclas de un treegrid

- Se suman las flechas del árbol (abrir, cerrar, subir al padre) y las del grid (recorrer columnas)
- Arriba/Abajo mantienen la columna si ya estás dentro de una celda
- Derecha sobre fila cerrada: despliega; si ya está abierta (o es hoja), entra en la primera celda
- Izquierda: sale de las celdas hacia la fila → si está abierta la pliega → si no, sube a la fila padre
- Enter y Espacio alternan filas con hijos cuando el foco está en la fila o en la primera celda
- Tab entra y sale en una sola parada

## 3. Situación · Elena revisa las carpetas del proyecto

- Lector de pantalla · necesita entender jerarquía, estado (abierta o cerrada) y moverse por las columnas
- Tarea: abrir «Diseño», revisar los archivos dentro (incluso un tercer nivel «Componentes») y ver quién los actualizó
- [Ejemplo: abrir «Con barreras: explorar las carpetas del proyecto»]

## 4. Error · La jerarquía solo se ve por la sangría

- CSS (`padding-inline-start`) crea sangría visual, pero para el lector todas las filas están al mismo nivel
- Sin estructura, Elena oye archivos sueltos mezclados con carpetas
- [Ejemplo: recorrer la tabla con el lector → todo suena plano]

## 5. Solución · role="treegrid" y atributos de nivel en cada fila

- `role="treegrid"` en `<table>` + `role="gridcell"` en las celdas de datos (la primera columna usa `<th scope="row">`)
- En cada `<tr>`: `aria-level` (1, 2, 3…), `aria-posinset` y `aria-setsize` (posición entre hermanas de la misma carpeta)
- Alternativa nativa cuando solo hay una columna: lista anidada `<ul>` o acordeones con `<button aria-expanded>`
- Advertencia de soporte: `treegrid` y `aria-level` tienen soporte parcial según la combinación de navegador y lector (`a11ysupport.io`), por eso conviene evitar niveles muy profundos y reforzar con mensajes claros

## 6. Error · El icono no dice si la carpeta está abierta

- Carácter `▸` o `▾` sin ocultar: el lector dice «triángulo negro» y no relaciona ese símbolo con «desplegable»
- Si se pulsa con ratón, el DOM añade filas en silencio
- [Ejemplo: hacer clic con ratón en `▸ Diseño`]

## 7. Solución · aria-expanded en las filas padre y aviso al cambiar

- `aria-expanded="true"` o `"false"` solo en filas con hijos; **nunca** en archivos hoja (si lo pones, el lector cree que se puede abrir)
- `aria-hidden="true"` en `▸` y `▾`
- Región viva `role="status"` fija en el DOM: confirma «Carpeta «Diseño» desplegada: 2 elementos.» o «Carpeta «Diseño» plegada.»
- También útil para Lucía y para compensar lectores que no anuncian automáticamente la inserción de filas

## 8. Error · Las carpetas solo se abren con el ratón

- `onclick` en un `<span>`: ni recibe el foco con Tab ni responde a flechas o Enter
- [Ejemplo: intentar llegar a las carpetas con Tab → se las salta]

## 9. Solución · Una parada de Tab y flechas de árbol y cuadrícula

- Un único elemento con `tabindex="0"` dentro del treegrid; el resto con `tabindex="-1"`
- Evitar botones interactivos anidados dentro de un `<tr tabindex="0">` (el clic en la primera celda también puede alternar en ratón manteniendo el foco coherente)
- Instrucción visible enlazada con `aria-describedby` en el `treegrid`
- [Ejemplo: abrir «Arreglada: explorar las carpetas del proyecto» · Tab · Abajo hasta Diseño · Derecha (abre) · Derecha (celdas) · Izquierda (vuelve/pliega)]
- Puente al cierre 5.5: elegir siempre la estructura más sencilla que resuelva la tarea

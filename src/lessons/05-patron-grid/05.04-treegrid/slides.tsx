import { Fragment } from 'react'
import {
  Code,
  ExampleLinks,
  PersonaCard,
  SlideTitle,
} from '../../../slides/parts'

export const slides = [
  <Fragment key="5.4-leccion">
    <SlideTitle kind="leccion">
      Treegrid: filas jerárquicas que se pliegan y despliegan
    </SlideTitle>
    <p>
      Un <strong>treegrid</strong> (árbol en cuadrícula) es un grid cuyas filas
      tienen niveles y se pueden abrir o cerrar como carpetas.
    </p>
    <p>En esta lección:</p>
    <ul>
      <li>Cuándo usar un treegrid y cuándo basta algo más simple.</li>
      <li>Cómo indicar nivel y estado abierto o cerrado.</li>
      <li>Cómo se recorre con el teclado sin romper el grid.</li>
    </ul>
  </Fragment>,
  <Fragment key="5.4-teclas">
    <SlideTitle kind="leccion">Las teclas de un treegrid</SlideTitle>
    <table className="summary-table">
      <thead>
        <tr>
          <th scope="col">Tecla</th>
          <th scope="col">Qué hace</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Arriba / Abajo</th>
          <td>Cambia entre filas visibles</td>
        </tr>
        <tr>
          <th scope="row">Derecha</th>
          <td>Si está plegada, abre la fila; si no, entra en las celdas</td>
        </tr>
        <tr>
          <th scope="row">Izquierda</th>
          <td>Sale de las celdas, pliega la fila o sube a la fila padre</td>
        </tr>
        <tr>
          <th scope="row">Enter / Espacio</th>
          <td>Abre o cierra una fila con elementos dentro</td>
        </tr>
      </tbody>
    </table>
    <p>
      <kbd>Tab</kbd> entra y sale en una sola parada, igual que en un grid.
    </p>
  </Fragment>,
  <Fragment key="5.4-situacion">
    <SlideTitle kind="situacion">
      Elena revisa las carpetas del proyecto
    </SlideTitle>
    <PersonaCard
      id="elena"
      task="Quiere abrir la carpeta «Diseño», ver qué archivos hay dentro y consultar quién los ha actualizado."
    />
    <ExampleLinks slug="carpetas" task="explorar las carpetas del proyecto" />
  </Fragment>,
  <Fragment key="5.4-error-jerarquia">
    <SlideTitle kind="error">La jerarquía solo se ve por la sangría</SlideTitle>
    <Code tone="error" caption="Así está">
      {
        '<table>\n  <tr><th>Investigación</th><td>Carpeta</td>…</tr>\n  <tr><th class="nivel-2">Entrevistas.pdf</th><td>PDF</td>…</tr>\n</table>'
      }
    </Code>
    <p>
      <strong>Qué le pasa a Elena:</strong> su lector lee una tabla plana. No
      sabe qué archivos están dentro de cada carpeta ni en qué nivel está.
    </p>
  </Fragment>,
  <Fragment key="5.4-solucion-jerarquia">
    <SlideTitle kind="solucion">
      role="treegrid" y atributos de nivel en cada fila
    </SlideTitle>
    <Code tone="solucion" caption="Así se arregla">
      {
        '<table role="treegrid" aria-describedby="ayuda">\n  <tr aria-level="1" aria-posinset="1" aria-setsize="3">…</tr>\n  <tr aria-level="2" aria-posinset="1" aria-setsize="2">…</tr>\n</table>'
      }
    </Code>
    <ul>
      <li>
        <code>aria-level</code> marca la profundidad (nivel 1, 2, 3…).
      </li>
      <li>
        <code>aria-posinset</code> y <code>aria-setsize</code> dicen qué
        posición ocupa dentro de su carpeta.
      </li>
      <li>Si solo hay una columna, basta una lista o acordeones.</li>
    </ul>
  </Fragment>,
  <Fragment key="5.4-error-estado">
    <SlideTitle kind="error">
      El icono no dice si la carpeta está abierta
    </SlideTitle>
    <Code tone="error" caption="Así está">
      {
        '<tr>\n  <th><span onclick="alternar()">▸</span> Diseño</th>\n  <td>Carpeta</td>\n</tr>'
      }
    </Code>
    <p>
      <strong>Qué le pasa a Elena:</strong> oye «triángulo a la derecha Diseño».
      Si otra persona lo abre con el ratón, nada le avisa de qué ha cambiado.
    </p>
  </Fragment>,
  <Fragment key="5.4-solucion-estado">
    <SlideTitle kind="solucion">
      aria-expanded en las filas padre y aviso al cambiar
    </SlideTitle>
    <Code tone="solucion" caption="Así se arregla">
      {
        '<p role="status">Carpeta «Diseño» desplegada: 2 elementos.</p>\n<tr aria-level="1" aria-expanded="true">…</tr>\n<tr aria-level="2"><!-- Sin aria-expanded -->…</tr>'
      }
    </Code>
    <ul>
      <li>
        <code>aria-expanded</code> va en las filas que tienen elementos dentro;
        en los archivos sueltos, no se pone.
      </li>
      <li>
        El triángulo lleva <code>aria-hidden="true"</code>.
      </li>
      <li>
        La región viva <code>role="status"</code> confirma qué carpeta se ha
        abierto o cerrado.
      </li>
    </ul>
  </Fragment>,
  <Fragment key="5.4-error-teclado">
    <SlideTitle kind="error">
      Las carpetas solo se abren con el ratón
    </SlideTitle>
    <Code tone="error" caption="Así está">
      {'<span onclick="alternar()">▸</span>'}
    </Code>
    <p>
      <strong>Qué le pasa a Elena:</strong> llega al enlace anterior y con{' '}
      <kbd>Tab</kbd> salta toda la tabla. No puede desplegar «Diseño» ni entrar
      en sus celdas.
    </p>
  </Fragment>,
  <Fragment key="5.4-solucion-teclado">
    <SlideTitle kind="solucion">
      Una parada de Tab y flechas de árbol y cuadrícula
    </SlideTitle>
    <Code tone="solucion" caption="Así se arregla" lang="js">
      {
        'if (key === "ArrowRight" && enFila && plegada) desplegar(fila)\nelse if (key === "ArrowRight") enfocarCelda(fila, columna + 1)\nelse if (key === "ArrowLeft" && enPrimeraCelda) enfocarFila(fila)'
      }
    </Code>
    <ul>
      <li>
        Una única parada de <kbd>Tab</kbd> con <code>tabindex</code> itinerante
        en filas y celdas.
      </li>
      <li>
        <kbd>Derecha</kbd> despliega antes de entrar en las columnas;{' '}
        <kbd>Izquierda</kbd> vuelve a la fila, pliega o sube a la carpeta padre.
      </li>
      <li>
        El soporte en lectores es desigual: anuncia las teclas y los cambios en
        una región viva.
      </li>
    </ul>
    <ExampleLinks slug="carpetas" task="explorar las carpetas del proyecto" />
  </Fragment>,
]

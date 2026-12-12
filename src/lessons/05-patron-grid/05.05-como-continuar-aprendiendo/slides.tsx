import { Fragment } from 'react'
import { portalUrl } from '../../../routes'
import { SlideTitle } from '../../../slides/parts'

export const slides = [
  <Fragment key="5.5-repaso">
    <SlideTitle kind="leccion">Cómo continuar aprendiendo</SlideTitle>
    <p>Primero, un repaso: qué necesita cada persona y cómo se lo damos.</p>
    <table className="summary-table">
      <thead>
        <tr>
          <th scope="col">Persona</th>
          <th scope="col">Necesita</th>
          <th scope="col">Solución</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Andrés</th>
          <td>Hacerlo todo con el teclado, en el orden que ve</td>
          <td>
            Botones de verdad, HTML en orden, grids con una sola parada de Tab
          </td>
        </tr>
        <tr>
          <th scope="row">Elena</th>
          <td>Que su lector le diga qué es cada dato</td>
          <td>
            Texto junto a los iconos, listas, encabezados de tabla,{' '}
            <code>aria-sort</code>
          </td>
        </tr>
        <tr>
          <th scope="row">Lucía</th>
          <td>Saber qué está filtrando y qué ha pasado</td>
          <td>Etiquetas visibles, recuento de resultados, una salida</td>
        </tr>
        <tr>
          <th scope="row">Manuel</th>
          <td>Entender estados sin depender del color</td>
          <td>Texto visible y formas distintas, no solo color</td>
        </tr>
      </tbody>
    </table>
  </Fragment>,
  <Fragment key="5.5-estructuras">
    <SlideTitle kind="resumen">Qué estructura elegir</SlideTitle>
    <table className="summary-table">
      <thead>
        <tr>
          <th scope="col">Si tienes…</th>
          <th scope="col">Usa…</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Un dato o un estado</th>
          <td>Texto. El icono acompaña.</td>
        </tr>
        <tr>
          <th scope="row">Una ayuda breve</th>
          <td>Un tooltip. Si es imprescindible, texto visible.</td>
        </tr>
        <tr>
          <th scope="row">Varios elementos</th>
          <td>
            Una lista: <code>ul</code>, <code>ol</code> o <code>dl</code>.
          </td>
        </tr>
        <tr>
          <th scope="row">Elementos con título y acciones</th>
          <td>Cards dentro de una lista.</td>
        </tr>
        <tr>
          <th scope="row">Elementos con los mismos datos</th>
          <td>Una tabla, con título y encabezados.</td>
        </tr>
        <tr>
          <th scope="row">Muchas celdas en las que actuar</th>
          <td>Un grid. Solo si hace falta.</td>
        </tr>
        <tr>
          <th scope="row">Datos en niveles con columnas</th>
          <td>Un treegrid, solo si se pliegan filas.</td>
        </tr>
      </tbody>
    </table>
    <p>Elige por lo que la persona quiere hacer, no por el aspecto.</p>
  </Fragment>,
  <Fragment key="5.5-cursos">
    <SlideTitle kind="resumen">Cursos para profundizar</SlideTitle>
    <ul>
      <li>
        Estructura y significado del contenido:{' '}
        <a href="https://weaaare.com/cursos/curso-accesibilidad-digital-html-semantico-para-disenadores">
          HTML Semántico
        </a>
        .
      </li>
      <li>
        Nombres, roles y estados:{' '}
        <a href="https://weaaare.com/cursos/curso-accesibilidad-digital-introduccion-a-aria">
          Introducción a ARIA
        </a>
        .
      </li>
      <li>
        Comprobar los componentes:{' '}
        <a href="https://weaaare.com/cursos/curso-testing-de-accesibilidad-digital-para-desarrolladores">
          Testing de accesibilidad
        </a>
        .
      </li>
      <li>
        Menús y navegación:{' '}
        <a href="https://weaaare.com/cursos/aria-avanzado-navegacion-accesible">
          ARIA Avanzado: Navegación accesible
        </a>
        .
      </li>
      <li>
        Filtros y formularios:{' '}
        <a href="https://weaaare.com/cursos/aria-avanzado-formularios-accesibles">
          ARIA Avanzado: Formularios accesibles
        </a>
        .
      </li>
      <li>
        Cómo usan la web las personas:{' '}
        <a href="https://weaaare.com/cursos/curso-discapacidad-y-tecnologias-asistivas">
          Discapacidad y tecnologías asistivas
        </a>
        .
      </li>
    </ul>
    <p>
      Hay más en el{' '}
      <a href="https://weaaare.com/cursos">catálogo de cursos de weAAAre</a>.
    </p>
    <p>
      <a className="lesson-slide__example-link" href={portalUrl}>
        Volver al índice del curso: diapositivas, ejemplos y contenido
      </a>
    </p>
  </Fragment>,
]

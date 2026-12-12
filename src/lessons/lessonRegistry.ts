import type { ReactElement } from 'react'
import type { ExampleSlug } from '../routes'
import { slides as welcomeSlides } from './01-intro/01.01-bienvenida-y-presentacion/slides'
import { slides as objectivesSlides } from './01-intro/01.02-objetivos-y-contenidos/slides'
import { slides as iconSlides } from './02-iconografia-y-ayuda-contextual/02.01-iconografia-y-nombre-accesible/slides'
import { slides as tooltipSlides } from './02-iconografia-y-ayuda-contextual/02.02-tooltip/slides'
import { slides as listSlides } from './03-listas-cards-y-orden-de-lectura/03.01-listas/slides'
import { slides as cardSlides } from './03-listas-cards-y-orden-de-lectura/03.02-cards-y-orden-de-lectura/slides'
import { slides as simpleTableSlides } from './04-tablas-accesibles/04.01-tabla-simple/slides'
import { slides as twoAxisSlides } from './04-tablas-accesibles/04.02-tabla-con-doble-eje/slides'
import { slides as sortableSlides } from './04-tablas-accesibles/04.03-tabla-ordenable/slides'
import { slides as filterSlides } from './04-tablas-accesibles/04.04-tabla-con-filtros/slides'
import { slides as tableOrGridSlides } from './05-patron-grid/05.01-elegir-tabla-o-grid/slides'
import { slides as gridNavigationSlides } from './05-patron-grid/05.02-navegacion-y-gestion-del-foco/slides'
import { slides as gridActionsSlides } from './05-patron-grid/05.03-acciones-y-revision-del-recorrido/slides'
import { slides as treegridSlides } from './05-patron-grid/05.04-treegrid/slides'
import { slides as closingSlides } from './05-patron-grid/05.05-como-continuar-aprendiendo/slides'

export interface LessonExample {
  slug: ExampleSlug
  name: string
}

export interface CourseLesson {
  /** Número humano: `2.1`. */
  number: string
  title: string
  /** Carpeta dentro de `src/lessons/<módulo>/`. */
  folder: string
  slides: ReactElement[]
  example?: LessonExample
}

export interface CourseModule {
  number: number
  title: string
  /** Carpeta dentro de `src/lessons/`. */
  folder: string
  lessons: CourseLesson[]
}

/** Única fuente del orden del curso: módulos, lecciones y slides. */
export const courseModules: CourseModule[] = [
  {
    number: 1,
    title: 'Introducción',
    folder: '01-intro',
    lessons: [
      {
        number: '1.1',
        title: 'Bienvenida y presentación',
        folder: '01.01-bienvenida-y-presentacion',
        slides: welcomeSlides,
      },
      {
        number: '1.2',
        title: 'Objetivos y contenidos',
        folder: '01.02-objetivos-y-contenidos',
        slides: objectivesSlides,
      },
    ],
  },
  {
    number: 2,
    title: 'Iconografía y ayuda contextual',
    folder: '02-iconografia-y-ayuda-contextual',
    lessons: [
      {
        number: '2.1',
        title: 'Iconografía: significado y nombre accesible',
        folder: '02.01-iconografia-y-nombre-accesible',
        slides: iconSlides,
        example: {
          slug: 'envios',
          name: 'Seguimiento de envíos de una mensajería',
        },
      },
      {
        number: '2.2',
        title: 'Tooltip: ayuda contextual y límites',
        folder: '02.02-tooltip',
        slides: tooltipSlides,
        example: {
          slug: 'correo',
          name: 'Barra de acciones de un correo web',
        },
      },
    ],
  },
  {
    number: 3,
    title: 'Listas, cards y orden de lectura',
    folder: '03-listas-cards-y-orden-de-lectura',
    lessons: [
      {
        number: '3.1',
        title: 'Listas: expresar relaciones entre elementos',
        folder: '03.01-listas',
        slides: listSlides,
        example: {
          slug: 'casa-rural',
          name: 'Ficha de una casa rural',
        },
      },
      {
        number: '3.2',
        title: 'Cards: estructura, acciones y orden de lectura',
        folder: '03.02-cards-y-orden-de-lectura',
        slides: cardSlides,
        example: {
          slug: 'academia',
          name: 'Catálogo de cursos en cards',
        },
      },
    ],
  },
  {
    number: 4,
    title: 'Tablas accesibles',
    folder: '04-tablas-accesibles',
    lessons: [
      {
        number: '4.1',
        title: 'Tabla simple: título, encabezados y celdas',
        folder: '04.01-tabla-simple',
        slides: simpleTableSlides,
        example: {
          slug: 'pedidos',
          name: 'Historial de pedidos de una papelería',
        },
      },
      {
        number: '4.2',
        title: 'Tabla con doble eje: encabezados de fila y columna',
        folder: '04.02-tabla-con-doble-eje',
        slides: twoAxisSlides,
        example: {
          slug: 'tarifas',
          name: 'Comparativa de tarifas de fibra y móvil',
        },
      },
      {
        number: '4.3',
        title: 'Tabla ordenable: controles y dirección de ordenación',
        folder: '04.03-tabla-ordenable',
        slides: sortableSlides,
        example: {
          slug: 'carrera',
          name: 'Clasificación ordenable de una carrera popular',
        },
      },
      {
        number: '4.4',
        title: 'Tabla con filtros: resultados y continuidad de la tarea',
        folder: '04.04-tabla-con-filtros',
        slides: filterSlides,
        example: {
          slug: 'empleo',
          name: 'Ofertas de empleo con filtros',
        },
      },
    ],
  },
  {
    number: 5,
    title: 'Patrón grid',
    folder: '05-patron-grid',
    lessons: [
      {
        number: '5.1',
        title: 'Cuándo elegir una tabla y cuándo un grid',
        folder: '05.01-elegir-tabla-o-grid',
        slides: tableOrGridSlides,
        example: {
          slug: 'horario',
          name: 'Horario de clases de un polideportivo',
        },
      },
      {
        number: '5.2',
        title: 'Navegación por celdas y gestión del foco',
        folder: '05.02-navegacion-y-gestion-del-foco',
        slides: gridNavigationSlides,
        example: {
          slug: 'pistas',
          name: 'Reserva de pistas de pádel',
        },
      },
      {
        number: '5.3',
        title: 'Acciones dentro de las celdas y revisión del recorrido',
        folder: '05.03-acciones-y-revision-del-recorrido',
        slides: gridActionsSlides,
        example: {
          slug: 'suscripciones',
          name: 'Suscripciones de un quiosco digital',
        },
      },
      {
        number: '5.4',
        title: 'Treegrid: filas jerárquicas que se pliegan y despliegan',
        folder: '05.04-treegrid',
        slides: treegridSlides,
        example: {
          slug: 'carpetas',
          name: 'Documentos de un proyecto en carpetas',
        },
      },
      {
        number: '5.5',
        title: 'Cómo continuar aprendiendo',
        folder: '05.05-como-continuar-aprendiendo',
        slides: closingSlides,
      },
    ],
  },
]

export const courseLessons = courseModules.flatMap((module) =>
  module.lessons.map((lesson) => ({ ...lesson, module })),
)

export interface LessonSlide {
  lessonNumber: string
  slide: ReactElement
}

/** Slides en orden, con el número de su lección. */
export const lessonSlides: LessonSlide[] = courseLessons.flatMap((lesson) =>
  lesson.slides.map((slide) => ({ lessonNumber: lesson.number, slide })),
)

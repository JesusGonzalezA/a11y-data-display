import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'
import {
  examplesBase,
  exampleUrl,
  externalExampleSlugs,
  localExampleSlugs,
  localExamplesBase,
} from '../routes'
import { SlideFrame } from '../slides/CourseSlides'
import { courseLessons } from './lessonRegistry'

describe('Diapositivas del curso', () => {
  it('cada slide tiene tipo, título, no muestra tiempos y pasa axe', async () => {
    for (const lesson of courseLessons) {
      expect(lesson.slides.length).toBeGreaterThan(0)
      for (const slide of lesson.slides) {
        const { container, unmount } = render(<main>{slide}</main>)
        const heading = screen.getByRole('heading', { level: 2 })
        expect(heading).toHaveClass('lesson-slide__title')
        expect(container.querySelector('.lesson-slide__kind')).not.toBeNull()
        expect(container.textContent).not.toMatch(/\b\d+\s*(min|minutos)\b/i)
        expect(await axe(container)).toHaveNoViolations()
        unmount()
      }
    }
  })

  it('las lecciones prácticas siguen situación → error → solución y enlazan sus ejemplos externos', () => {
    for (const lesson of courseLessons) {
      const rendered = lesson.slides.map((slide) => {
        const { container, unmount } = render(<main>{slide}</main>)
        const kind = container.querySelector('.lesson-slide__kind')?.textContent
        const hrefs = Array.from(container.querySelectorAll('a')).map((a) =>
          a.getAttribute('href'),
        )
        unmount()
        return { kind, hrefs }
      })

      if (lesson.example) {
        const kinds = rendered.map((item) => item.kind)
        const situationIndex = kinds.indexOf('Situación')
        const errorIndex = kinds.indexOf('Error común')
        const solutionIndex = kinds.indexOf('Solución')
        expect(situationIndex, lesson.number).toBeGreaterThan(0)
        expect(errorIndex, lesson.number).toBeGreaterThan(situationIndex)
        expect(solutionIndex, lesson.number).toBeGreaterThan(errorIndex)

        const allHrefs = rendered.flatMap((item) => item.hrefs)
        expect(allHrefs, lesson.number).toContain(
          exampleUrl(lesson.example.slug),
        )
        expect(allHrefs, lesson.number).toContain(
          exampleUrl(lesson.example.slug, true),
        )

        const situationSlides = rendered.filter(
          (item) => item.kind === 'Situación',
        )
        expect(situationSlides.length, lesson.number).toBeGreaterThan(0)
        for (const item of situationSlides) {
          expect(item.hrefs, lesson.number).toContain(
            exampleUrl(lesson.example.slug),
          )
          expect(item.hrefs, lesson.number).toContain(
            exampleUrl(lesson.example.slug, true),
          )
        }
      }
    }
  })

  it('el marco de cada slide muestra enlaces accesibles a las dos versiones cuando la lección tiene ejemplo', async () => {
    const example = {
      slug: 'correo' as const,
      name: 'Barra de acciones de un correo web',
    }
    const { container, unmount } = render(
      <main>
        <SlideFrame
          moduleNumber={2}
          moduleTitle="Iconografía y ayuda contextual"
          example={example}
        >
          <p>Contenido</p>
        </SlideFrame>
      </main>,
    )

    expect(
      screen.getByRole('link', { name: /Con barreras.*correo web/i }),
    ).toHaveAttribute('href', exampleUrl('correo'))
    expect(
      screen.getByRole('link', { name: /Arreglada.*correo web/i }),
    ).toHaveAttribute('href', exampleUrl('correo', true))
    expect(await axe(container)).toHaveNoViolations()
    unmount()

    render(
      <main>
        <SlideFrame moduleNumber={1} moduleTitle="Introducción">
          <p>Sin ejemplo</p>
        </SlideFrame>
      </main>,
    )
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('la bienvenida enlaza el sitio externo de ejemplos sin mencionar herramientas retiradas', () => {
    const welcome = courseLessons.find((lesson) => lesson.number === '1.1')
    expect(welcome).toBeDefined()
    const { container } = render(<main>{welcome?.slides}</main>)
    const hrefs = Array.from(container.querySelectorAll('a')).map((a) =>
      a.getAttribute('href'),
    )
    expect(hrefs).toContain(examplesBase)
    expect(container.textContent).not.toMatch(/botón flotante/i)
    expect(container.textContent).not.toContain('Explicación')
  })

  it('ninguna slide conserva enlaces rotos o rutas antiguas de ejemplos', () => {
    for (const lesson of courseLessons) {
      const { container, unmount } = render(<main>{lesson.slides}</main>)
      const hrefs = Array.from(container.querySelectorAll('a'))
        .map((a) => a.getAttribute('href'))
        .filter((href): href is string => href !== null)

      for (const href of hrefs) {
        expect(href, lesson.number).not.toContain('?arreglo=1')
        if (href.startsWith(localExamplesBase)) {
          const path = href.slice(localExamplesBase.length)
          const slug = path.split('/')[0]
          expect(
            (localExampleSlugs as Set<string>).has(slug),
            `${lesson.number}: ${href}`,
          ).toBe(true)
        } else {
          expect(href, lesson.number).not.toContain('/ejemplos/')
        }
        if (href.startsWith(examplesBase)) {
          expect(href, lesson.number).not.toContain('#modulo-')
          const path = href.slice(examplesBase.length)
          if (path !== '') {
            const slug = path.split('/')[0]
            expect(
              (externalExampleSlugs as Set<string>).has(slug),
              `${lesson.number}: ${href}`,
            ).toBe(true)
          }
        }
      }
      unmount()
    }
  })
})

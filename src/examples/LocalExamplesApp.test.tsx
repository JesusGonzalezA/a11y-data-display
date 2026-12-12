import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'
import { LocalExamplesApp } from './LocalExamplesApp'

describe('Ejemplos locales', () => {
  it('sirve la versión con barreras en /ejemplos/carpetas/', () => {
    render(<LocalExamplesApp pathname="/ejemplos/carpetas/" />)
    expect(
      screen.getByRole('table', { name: 'Documentos del proyecto' }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('treegrid')).not.toBeInTheDocument()
  })

  it('sirve la versión arreglada en /ejemplos/carpetas/arreglo/', async () => {
    const { container } = render(
      <LocalExamplesApp pathname="/ejemplos/carpetas/arreglo/" />,
    )
    expect(
      screen.getByRole('treegrid', { name: 'Documentos del proyecto' }),
    ).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('avisa cuando el ejemplo local no existe', () => {
    render(<LocalExamplesApp pathname="/ejemplos/no-existe" />)
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Ejemplo no encontrado',
      }),
    ).toBeInTheDocument()
  })
})

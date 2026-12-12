import { useEffect } from 'react'
import { course } from '../course'
import { DocumentTreegrid } from '../lessons/05-patron-grid/05.04-treegrid/examples/DocumentTreegrid/DocumentTreegrid'
import { localExamplesBase, portalUrl } from '../routes'
import './local-example-base.css'

export function localExamplePathFromPathname(pathname: string) {
  return decodeURIComponent(pathname)
    .slice(localExamplesBase.length - 1)
    .replace(/^\/+|\/+$/g, '')
}

/**
 * Sirve las páginas de ejemplo alojadas en este repositorio en su propia ruta
 * (`/ejemplos/<slug>/` y `/ejemplos/<slug>/arreglo/`), sin barras ni avisos del curso.
 */
export function LocalExamplesApp({ pathname }: { pathname: string }) {
  const path = localExamplePathFromPathname(pathname)
  const isCarpetas = path === 'carpetas' || path === 'carpetas/arreglo'
  const fixed = path === 'carpetas/arreglo'

  useEffect(() => {
    document.title = isCarpetas
      ? 'Documentos del proyecto · Estudio Bruma'
      : `Ejemplo no encontrado · ${course.title}`
  }, [isCarpetas])

  if (isCarpetas) {
    return <DocumentTreegrid fixed={fixed} />
  }

  return (
    <main style={{ padding: '2rem', fontFamily: 'var(--font-body)' }}>
      <h1>Ejemplo no encontrado</h1>
      <p>
        No existe ningún ejemplo local en «{path}».{' '}
        <a href={portalUrl}>Vuelve al índice del curso</a>.
      </p>
    </main>
  )
}

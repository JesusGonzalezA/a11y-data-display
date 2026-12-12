const base = import.meta.env.BASE_URL

/** Superficies del servidor (portal, diapositivas, contenido) y ejemplos. */
export const portalUrl = base
export const slidesBase = `${base}diapositivas/`
export const contentBase = `${base}contenido/`
export const localExamplesBase = `${base}ejemplos/`
export const examplesBase =
  'https://weaaare.github.io/curso-presentacion-de-datos-accesible/'
export const examplesRepoUrl =
  'https://github.com/weAAAre/curso-presentacion-de-datos-accesible'

export type ExternalExampleSlug =
  | 'envios'
  | 'correo'
  | 'casa-rural'
  | 'academia'
  | 'pedidos'
  | 'tarifas'
  | 'carrera'
  | 'empleo'
  | 'horario'
  | 'pistas'
  | 'suscripciones'

export type LocalExampleSlug = 'carpetas'

export type ExampleSlug = ExternalExampleSlug | LocalExampleSlug

export const externalExampleSlugs = new Set<ExternalExampleSlug>([
  'envios',
  'correo',
  'casa-rural',
  'academia',
  'pedidos',
  'tarifas',
  'carrera',
  'empleo',
  'horario',
  'pistas',
  'suscripciones',
])

export const localExampleSlugs = new Set<LocalExampleSlug>(['carpetas'])

/** Enlace a una web de ejemplo: con barreras (`/<slug>/`) o arreglada (`/<slug>/arreglo/`). */
export function exampleUrl(slug: ExampleSlug, fixed = false) {
  const origin = localExampleSlugs.has(slug as LocalExampleSlug)
    ? localExamplesBase
    : examplesBase
  return `${origin}${slug}/${fixed ? 'arreglo/' : ''}`
}

/** Enlace al módulo correspondiente en la portada externa de ejemplos (`#module-N`). */
export function examplesModuleUrl(moduleNumber: number) {
  return `${examplesBase}#module-${moduleNumber}`
}

export const moduleAnchor = (moduleNumber: number) => `modulo-${moduleNumber}`
export const lessonAnchor = (lessonNumber: string) =>
  `leccion-${lessonNumber.replace('.', '-')}`

/** Diapositivas, opcionalmente en la slide con ese identificador. */
export function slidesUrl(anchor?: string) {
  return anchor ? `${slidesBase}#/${anchor}` : slidesBase
}

export const moduleContentPath = (moduleNumber: number) =>
  `modulo-${moduleNumber}`
export const presenterContentPath = (lessonNumber: string) =>
  `${lessonNumber}/presentador`

/** Documentación Markdown del curso servida como página. */
export function contentUrl(path = '') {
  return `${contentBase}${path}`
}

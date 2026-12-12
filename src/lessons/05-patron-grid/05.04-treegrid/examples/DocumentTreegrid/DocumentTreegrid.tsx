import {
  type CSSProperties,
  type KeyboardEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'
import './document-treegrid.css'
import {
  nextTreegridAction,
  type TreegridFocus,
  type VisibleTreeRow,
} from './treegridKeys'

interface TreeNode {
  id: string
  name: string
  kind: string
  owner: string
  updated: string
  children?: TreeNode[]
}

interface FlattenedRow extends VisibleTreeRow {
  name: string
  kind: string
  owner: string
  updated: string
  level: number
  posinset: number
  setsize: number
  childCount: number
}

const projectTree: TreeNode[] = [
  {
    id: 'investigacion',
    name: 'Investigación',
    kind: 'Carpeta',
    owner: 'Elena M.',
    updated: 'Hoy, 09:30',
    children: [
      {
        id: 'entrevistas',
        name: 'Entrevistas a vecinos.pdf',
        kind: 'PDF',
        owner: 'Elena M.',
        updated: 'Ayer',
      },
      {
        id: 'hallazgos',
        name: 'Resumen de hallazgos.md',
        kind: 'Documento',
        owner: 'Andrés R.',
        updated: '10 dic',
      },
    ],
  },
  {
    id: 'diseno',
    name: 'Diseño',
    kind: 'Carpeta',
    owner: 'Lucía G.',
    updated: 'Hoy, 10:15',
    children: [
      {
        id: 'bocetos',
        name: 'Bocetos de portada.fig',
        kind: 'Diseño',
        owner: 'Lucía G.',
        updated: '9 dic',
      },
      {
        id: 'componentes',
        name: 'Componentes',
        kind: 'Carpeta',
        owner: 'Lucía G.',
        updated: '8 dic',
        children: [
          {
            id: 'botones-foco',
            name: 'Botones y foco.fig',
            kind: 'Diseño',
            owner: 'Lucía G.',
            updated: '8 dic',
          },
          {
            id: 'tablas-filtros',
            name: 'Tablas y filtros.fig',
            kind: 'Diseño',
            owner: 'Andrés R.',
            updated: '7 dic',
          },
        ],
      },
    ],
  },
  {
    id: 'entrega',
    name: 'Entrega',
    kind: 'Carpeta',
    owner: 'Andrés R.',
    updated: '6 dic',
    children: [
      {
        id: 'verificacion',
        name: 'Lista de verificación.md',
        kind: 'Documento',
        owner: 'Andrés R.',
        updated: '6 dic',
      },
    ],
  },
]

const columnCount = 4

function flattenVisibleRows(
  nodes: TreeNode[],
  expandedIds: Set<string>,
  level = 1,
  parentId: string | null = null,
): FlattenedRow[] {
  const result: FlattenedRow[] = []
  const setsize = nodes.length

  nodes.forEach((node, index) => {
    const childCount = node.children?.length ?? 0
    const hasChildren = childCount > 0
    const expanded = hasChildren && expandedIds.has(node.id)

    result.push({
      id: node.id,
      name: node.name,
      kind: node.kind,
      owner: node.owner,
      updated: node.updated,
      parentId,
      hasChildren,
      expanded,
      level,
      posinset: index + 1,
      setsize,
      childCount,
    })

    if (expanded && node.children) {
      result.push(
        ...flattenVisibleRows(node.children, expandedIds, level + 1, node.id),
      )
    }
  })

  return result
}

/**
 * Documentos del proyecto: árbol en cuadrícula (treegrid) con filas
 * jerárquicas plegables, navegación con teclado y región viva de estado.
 */
export function DocumentTreegrid({ fixed }: { fixed: boolean }) {
  const id = useId()
  const helpId = `${id}-help`
  const tableRef = useRef<HTMLTableElement>(null)
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(['investigacion']),
  )
  const [active, setActive] = useState<TreegridFocus>({
    rowId: 'investigacion',
    column: null,
  })
  const [statusMessage, setStatusMessage] = useState('')
  const pendingFocus = useRef<TreegridFocus | undefined>(undefined)

  const visibleRows = flattenVisibleRows(projectTree, expandedIds)

  const focusTarget = ({ rowId, column }: TreegridFocus) => {
    const selector =
      column === null
        ? `tr[data-row-id="${rowId}"]`
        : `[data-row-id="${rowId}"][data-col="${column}"]`
    tableRef.current?.querySelector<HTMLElement>(selector)?.focus()
  }

  // biome-ignore lint/correctness/useExhaustiveDependencies: enfoca tras actualizar filas visibles
  useEffect(() => {
    if (!fixed) return
    const target = pendingFocus.current
    pendingFocus.current = undefined
    if (target) focusTarget(target)
  }, [expandedIds, fixed])

  const setFolderExpanded = (row: FlattenedRow, expand: boolean) => {
    if (!row.hasChildren) return
    setExpandedIds((current) => {
      const next = new Set(current)
      if (expand) next.add(row.id)
      else next.delete(row.id)
      return next
    })
    if (fixed) {
      setStatusMessage(
        expand
          ? `Carpeta «${row.name}» desplegada: ${row.childCount} ${
              row.childCount === 1 ? 'elemento' : 'elementos'
            }.`
          : `Carpeta «${row.name}» plegada.`,
      )
      const target: TreegridFocus = { rowId: row.id, column: null }
      pendingFocus.current = target
      setActive(target)
    }
  }

  const onKeyDown = (event: KeyboardEvent<HTMLTableElement>) => {
    if (!fixed) return
    const targetElement = (event.target as HTMLElement).closest<HTMLElement>(
      '[data-row-id]',
    )
    if (!targetElement?.dataset.rowId) return

    const colAttr = targetElement.dataset.col
    const current: TreegridFocus = {
      rowId: targetElement.dataset.rowId,
      column: colAttr === undefined ? null : Number(colAttr),
    }

    const action = nextTreegridAction(
      event.key,
      event.ctrlKey || event.metaKey,
      current,
      visibleRows,
      columnCount,
    )
    if (!action) return

    event.preventDefault()

    if (action.type === 'focus') {
      setActive(action.target)
      focusTarget(action.target)
      return
    }

    const row = visibleRows.find((item) => item.id === action.rowId)
    if (!row) return

    if (action.type === 'expand') setFolderExpanded(row, true)
    else if (action.type === 'collapse') setFolderExpanded(row, false)
    else if (action.type === 'toggle') setFolderExpanded(row, !row.expanded)
  }

  const cellProps = (rowId: string, col: number, isHeader = false) =>
    fixed
      ? {
          role: isHeader ? undefined : ('gridcell' as const),
          tabIndex: active.rowId === rowId && active.column === col ? 0 : -1,
          'data-row-id': rowId,
          'data-col': col,
          onFocus: () => setActive({ rowId, column: col }),
        }
      : {}

  return (
    <div className={`treegrid-site${fixed ? '' : ' treegrid-site--barrier'}`}>
      <header className="treegrid-site__header">
        <p className="treegrid-site__brand">Estudio Bruma</p>
        <nav aria-label="Principal" className="treegrid-site__nav">
          <a href={`#${id}-main`}>Proyectos</a>
          <a href={`#${id}-main`}>Documentos</a>
          <a href={`#${id}-main`}>Equipo</a>
        </nav>
      </header>
      <main id={`${id}-main`} className="treegrid-site__main">
        <h1>Proyecto «Web municipal»</h1>
        <p id={helpId} className="treegrid-site__intro">
          {fixed
            ? 'Usa las flechas arriba y abajo para cambiar de fila, derecha para desplegar o entrar en las celdas, e izquierda para plegar o subir de nivel.'
            : 'Carpeta compartida con la documentación de esta entrega.'}
        </p>
        {fixed && (
          <p className="treegrid-site__status" data-fix="status" role="status">
            {statusMessage}
          </p>
        )}
        <div className="treegrid-site__frame">
          <table
            ref={tableRef}
            className="treegrid-site__table"
            role={fixed ? 'treegrid' : undefined}
            aria-describedby={fixed ? helpId : undefined}
            onKeyDown={onKeyDown}
          >
            <caption>Documentos del proyecto</caption>
            <thead>
              <tr>
                <th scope="col">Nombre</th>
                <th scope="col">Tipo</th>
                <th scope="col">Responsable</th>
                <th scope="col">Actualizado</th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row) => {
                const isRowActive =
                  active.rowId === row.id && active.column === null
                const rowStyle = {
                  '--tree-level': row.level,
                } as CSSProperties

                return (
                  <tr
                    key={row.id}
                    style={rowStyle}
                    aria-level={fixed ? row.level : undefined}
                    aria-posinset={fixed ? row.posinset : undefined}
                    aria-setsize={fixed ? row.setsize : undefined}
                    aria-expanded={
                      fixed && row.hasChildren ? row.expanded : undefined
                    }
                    tabIndex={fixed ? (isRowActive ? 0 : -1) : undefined}
                    data-row-id={fixed ? row.id : undefined}
                    onFocus={
                      fixed
                        ? (event) => {
                            if (event.target === event.currentTarget) {
                              setActive({ rowId: row.id, column: null })
                            }
                          }
                        : undefined
                    }
                  >
                    <th
                      scope="row"
                      className="treegrid-site__name-cell"
                      {...cellProps(row.id, 0, true)}
                      onClick={
                        fixed && row.hasChildren
                          ? () => setFolderExpanded(row, !row.expanded)
                          : undefined
                      }
                    >
                      <span className="treegrid-site__name-wrap">
                        {row.hasChildren ? (
                          fixed ? (
                            <span
                              className="treegrid-site__caret"
                              aria-hidden="true"
                            >
                              {row.expanded ? '▾' : '▸'}
                            </span>
                          ) : (
                            // Barrera: solo responde al clic con ratón y el triángulo se lee en voz alta.
                            // biome-ignore lint/a11y/noStaticElementInteractions: barrera deliberada sin rol interactivo
                            // biome-ignore lint/a11y/useKeyWithClickEvents: barrera deliberada sin teclado
                            <span
                              className="treegrid-site__caret treegrid-site__caret--clickable"
                              onClick={() =>
                                setFolderExpanded(row, !row.expanded)
                              }
                            >
                              {row.expanded ? '▾' : '▸'}
                            </span>
                          )
                        ) : (
                          <span
                            className="treegrid-site__spacer"
                            aria-hidden="true"
                          />
                        )}
                        <span>{row.name}</span>
                      </span>
                    </th>
                    <td {...cellProps(row.id, 1)}>{row.kind}</td>
                    <td {...cellProps(row.id, 2)}>{row.owner}</td>
                    <td {...cellProps(row.id, 3)}>{row.updated}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p>
          <a href={`#${id}-main`}>Ver historial completo</a>
        </p>
      </main>
      <footer className="treegrid-site__footer">
        <p>Estudio Bruma · Información de demostración</p>
      </footer>
    </div>
  )
}

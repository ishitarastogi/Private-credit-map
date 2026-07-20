import { LAYERS, layerByKey } from '../../data/layers.js'
import { PROJECTS, projectById } from '../../data/projects.js'

const COL_W = 300 // horizontal gap between layer columns
const ROW_H = 70 // vertical gap between nodes in a column
const HEADER_GAP = 96 // space above the tallest column for the header row

const layerIndex = Object.fromEntries(LAYERS.map((l, i) => [l.key, i]))

// Build positioned nodes. Columns are vertically centered on a shared axis so
// short columns sit in the middle and the whole graph reads as balanced.
// Headers align on one row above the tallest column.
export function buildNodes() {
  const nodes = []
  const counts = LAYERS.map((l) => PROJECTS.filter((p) => p.layer === l.key).length)
  const maxCount = Math.max(...counts)
  const headerY = -((maxCount - 1) * ROW_H) / 2 - HEADER_GAP

  LAYERS.forEach((layer, li) => {
    const items = PROJECTS.filter((p) => p.layer === layer.key)
    const x = li * COL_W
    const startY = -((items.length - 1) * ROW_H) / 2 // center this column

    nodes.push({
      id: `header-${layer.key}`,
      type: 'layerHeader',
      position: { x: x - 4, y: headerY },
      data: { n: layer.n, name: layer.name, long: layer.long, colorVar: layer.cssVar },
      draggable: false,
      selectable: false,
      connectable: false,
    })

    items.forEach((p, i) => {
      nodes.push({
        id: p.id,
        type: 'project',
        position: { x, y: startY + i * ROW_H },
        data: {
          name: p.name,
          ticker: p.ticker,
          chains: p.chains,
          ctx: p.ctx,
          flag: p.flag,
          colorVar: layer.cssVar,
        },
      })
    })
  })

  return nodes
}

// Undirected edges (deduped), routed left -> right by layer order.
export function buildEdges() {
  const seen = new Set()
  const edges = []

  PROJECTS.forEach((p) => {
    ;(p.conns ?? []).forEach((cid) => {
      if (!projectById[cid]) return
      const key = [p.id, cid].sort().join('~')
      if (seen.has(key)) return
      seen.add(key)

      let a = p.id
      let b = cid
      if (layerIndex[projectById[a].layer] > layerIndex[projectById[b].layer]) {
        ;[a, b] = [b, a]
      }
      const sameCol = projectById[a].layer === projectById[b].layer
      edges.push({
        id: key,
        source: a,
        target: b,
        sourceHandle: 'r',
        targetHandle: sameCol ? 'r' : 'l',
        type: 'default',
        data: { targetLayer: projectById[b].layer, sourceLayer: projectById[a].layer },
      })
    })
  })

  return edges
}

export { layerByKey }

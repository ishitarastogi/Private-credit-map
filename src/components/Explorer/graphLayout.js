import { LAYERS, layerByKey } from '../../data/layers.js'
import { PROJECTS, projectById } from '../../data/projects.js'

const COL_W = 172, NODE_W = 152, NODE_H = 54, ROW_H = 64, HEADER_H = 46
const layerIndex = Object.fromEntries(LAYERS.map((l, i) => [l.key, i]))
const counts = LAYERS.map((l) => PROJECTS.filter((p) => p.layer === l.key).length)
const MAX_ROWS = Math.max(...counts)
export const CONTENT_W = (LAYERS.length - 1) * COL_W + NODE_W

export function buildNodes() {
  const nodes = []
  LAYERS.forEach((layer, li) => {
    const items = PROJECTS.filter((p) => p.layer === layer.key)
    const x = li * COL_W
    const centerOffset = ((MAX_ROWS - items.length) / 2) * ROW_H
    nodes.push({
      id: `header-${layer.key}`, type: 'layerHeader', position: { x: x - 2, y: 0 },
      draggable: false, selectable: false, connectable: false,
      data: { n: layer.n, name: layer.name, long: layer.long, count: items.length, colorVar: layer.cssVar },
    })
    items.forEach((p, i) => {
      nodes.push({
        id: p.id, type: 'project', position: { x, y: HEADER_H + centerOffset + i * ROW_H },
        data: { name: p.name, ticker: p.ticker, chains: p.chains, ctx: p.ctx, flag: p.flag, colorVar: layer.cssVar, width: NODE_W, height: NODE_H },
      })
    })
  })
  return nodes
}
export function buildEdges() {
  const seen = new Set(); const edges = []
  PROJECTS.forEach((p) => (p.conns ?? []).forEach((cid) => {
    if (!projectById[cid]) return
    const key = [p.id, cid].sort().join('~'); if (seen.has(key)) return; seen.add(key)
    let a = p.id, b = cid
    if (layerIndex[projectById[a].layer] > layerIndex[projectById[b].layer]) [a, b] = [b, a]
    const sameCol = projectById[a].layer === projectById[b].layer
    edges.push({ id: key, source: a, target: b, sourceHandle: sameCol ? 'b' : 'r', targetHandle: sameCol ? 't' : 'l', type: 'default',
      data: { targetLayer: projectById[b].layer, sourceLayer: projectById[a].layer } })
  }))
  return edges
}
export { layerByKey }

import { LAYERS } from '../../data/layers.js'
import { PROJECTS } from '../../data/projects.js'
import { LINKS } from '../../data/links.js'

// Static cluster layout for the Ecosystem map. No links, just grouped circles.
const RX = 600, RY = 360
const R0 = 100, RING_STEP = 62, NODE_ARC = 64
const CIRCLE = 56

function domainOf(id) {
  const u = LINKS[id]?.url; if (!u) return null
  try { return new URL(u).hostname.replace(/^www\./, '') } catch { return null }
}
function initials(name) {
  const parts = name.replace(/[^A-Za-z0-9 ]/g, '').split(/\s+/).filter(Boolean)
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase()
  return name.replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase()
}
function ring(cx, cy, n) {
  const out = []; let placed = 0, r = 0
  while (placed < n) {
    const rad = R0 + r * RING_STEP
    const cap = Math.max(1, Math.floor((2 * Math.PI * rad) / NODE_ARC))
    const count = Math.min(cap, n - placed)
    const offset = (r % 2 ? Math.PI / count : 0) - Math.PI / 2
    for (let k = 0; k < count; k++) {
      const a = offset + (k / count) * 2 * Math.PI
      out.push({ x: cx + rad * Math.cos(a), y: cy + rad * Math.sin(a) })
    }
    placed += count; r++
  }
  return { out, radius: R0 + (r - 1) * RING_STEP + CIRCLE / 2 + 18 }
}

export function buildClusterGraph() {
  const nodes = []
  LAYERS.forEach((layer, li) => {
    const items = PROJECTS.filter((p) => p.layer === layer.key)
    const ang = (-90 + li * (360 / LAYERS.length)) * (Math.PI / 180)
    const cx = RX * Math.cos(ang), cy = RY * Math.sin(ang)
    const { out, radius } = ring(cx, cy, items.length)

    nodes.push({ id: `halo-${layer.key}`, type: 'halo', position: { x: cx - radius, y: cy - radius },
      draggable: false, selectable: false, connectable: false, zIndex: -10,
      data: { size: radius * 2, colorVar: layer.cssVar } })

    nodes.push({ id: `label-${layer.key}`, type: 'clusterLabel', position: { x: cx - 70, y: cy - 21 },
      draggable: false, selectable: false, connectable: false, zIndex: 6,
      data: { n: layer.n, name: layer.name, long: layer.long, count: items.length, colorVar: layer.cssVar, layer: layer.key } })

    items.forEach((p, i) => {
      nodes.push({ id: p.id, type: 'logo', position: { x: out[i].x - CIRCLE / 2, y: out[i].y - CIRCLE / 2 }, zIndex: 3,
        data: { name: p.name, ctx: p.ctx, flag: p.flag, colorVar: layer.cssVar,
          favicon: domainOf(p.id) ? `https://www.google.com/s2/favicons?sz=64&domain=${domainOf(p.id)}` : null,
          initials: initials(p.name) } })
    })
  })
  return { nodes }
}

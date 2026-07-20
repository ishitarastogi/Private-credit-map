import { useState, useMemo, useRef, useLayoutEffect, useCallback } from 'react'
import { LAYERS, layerByKey } from '../../data/layers.js'
import { PROJECTS, neighborsOf, projectById, ALL_CHAINS } from '../../data/projects.js'
import LayerBand from './LayerBand.jsx'
import DetailDrawer from './DetailDrawer.jsx'

const cssColor = (v) =>
  getComputedStyle(document.documentElement).getPropertyValue(v).trim()

export default function Explorer() {
  const [selected, setSelected] = useState(null)
  const [query, setQuery] = useState('')
  const [chain, setChain] = useState('all')
  const [hiddenLayers, setHiddenLayers] = useState(() => new Set())
  const [lines, setLines] = useState([])
  const mapRef = useRef(null)

  const neighbors = useMemo(
    () => (selected ? neighborsOf(selected) : []),
    [selected]
  )

  // which layers are visible
  const visibleLayers = LAYERS.filter((l) => !hiddenLayers.has(l.key))

  // search matches (by name or ticker); empty query = all match
  const matches = useCallback(
    (p) => {
      const q = query.trim().toLowerCase()
      if (!q) return true
      return (
        p.name.toLowerCase().includes(q) ||
        (p.ticker ?? '').toLowerCase().includes(q)
      )
    },
    [query]
  )

  const chainMatch = useCallback(
    (p) => chain === 'all' || (p.chains ?? []).includes(chain),
    [chain]
  )

  // per-card visual state
  const cardState = useCallback(
    (id) => {
      const p = projectById[id]
      if (selected) {
        if (id === selected) return 'active'
        if (neighbors.includes(id)) return 'linked'
        return 'dim'
      }
      if (!matches(p) || !chainMatch(p)) return 'dim'
      return 'normal'
    },
    [selected, neighbors, matches, chainMatch]
  )

  const projectsFor = (layerKey) =>
    PROJECTS.filter((p) => p.layer === layerKey)

  const select = (id) => setSelected(id)
  const clear = () => setSelected(null)

  // ---- draw connection lines whenever selection / layout changes ----
  const drawLines = useCallback(() => {
    const container = mapRef.current
    if (!container || !selected) {
      setLines([])
      return
    }
    const src = container.querySelector(`[data-card="${selected}"]`)
    if (!src) {
      setLines([])
      return
    }
    const crect = container.getBoundingClientRect()
    const s = src.getBoundingClientRect()
    const sx = s.left - crect.left + s.width / 2
    const sy = s.top - crect.top + s.height / 2
    const next = neighbors
      .map((nid) => {
        const el = container.querySelector(`[data-card="${nid}"]`)
        if (!el) return null
        const r = el.getBoundingClientRect()
        return {
          id: nid,
          x1: sx,
          y1: sy,
          x2: r.left - crect.left + r.width / 2,
          y2: r.top - crect.top + r.height / 2,
          color: cssColor(layerByKey[projectById[nid].layer].cssVar),
        }
      })
      .filter(Boolean)
    setLines(next)
  }, [selected, neighbors])

  useLayoutEffect(() => {
    drawLines()
    window.addEventListener('resize', drawLines)
    return () => window.removeEventListener('resize', drawLines)
  }, [drawLines, hiddenLayers])

  const toggleLayer = (key) => {
    setHiddenLayers((prev) => {
      const n = new Set(prev)
      n.has(key) ? n.delete(key) : n.add(key)
      return n
    })
    clear()
  }

  return (
    <div className="page">
      <div className="page-head">
        <h1>Explorer</h1>
        <p>
          Every project in tokenized private credit, arranged as a stack. A loan
          is made at the top and borrowed against at the bottom. Click any card
          to light up how it connects across the layers.
        </p>
      </div>

      <div className="toolbar">
        <div className="search">
          <svg className="si" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            placeholder="Search projects…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              clear()
            }}
          />
        </div>

        <select
          className="select"
          value={chain}
          onChange={(e) => {
            setChain(e.target.value)
            clear()
          }}
        >
          <option value="all">All chains</option>
          {ALL_CHAINS.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <span className="tb-spacer" />

        {LAYERS.map((l) => (
          <button
            key={l.key}
            className={`lchip ${hiddenLayers.has(l.key) ? 'off' : 'on'}`}
            onClick={() => toggleLayer(l.key)}
            title={`Toggle ${l.name}`}
          >
            <span className="dot" style={{ background: `var(${l.cssVar})` }} />
            {l.name}
          </button>
        ))}

        <button
          className={`ghost-btn ${selected === 'jaaa' ? 'solid' : ''}`}
          onClick={() => setSelected((s) => (s === 'jaaa' ? null : 'jaaa'))}
        >
          Trace the JAAA flow
        </button>
      </div>

      <div className="map" ref={mapRef}>
        <svg className="map-svg">
          {lines.map((ln) => {
            const mx = (ln.x1 + ln.x2) / 2
            const len = Math.hypot(ln.x2 - ln.x1, ln.y2 - ln.y1) + 200
            return (
              <path
                key={ln.id}
                d={`M ${ln.x1} ${ln.y1} C ${mx} ${ln.y1}, ${mx} ${ln.y2}, ${ln.x2} ${ln.y2}`}
                fill="none"
                stroke={ln.color}
                strokeWidth="1.6"
                opacity="0.55"
                style={{ strokeDasharray: len, strokeDashoffset: 0 }}
              />
            )
          })}
        </svg>

        {visibleLayers.map((layer) => (
          <LayerBand
            key={layer.key}
            layer={layer}
            projects={projectsFor(layer.key)}
            cardState={cardState}
            onSelect={select}
          />
        ))}
      </div>

      <div className="legend">
        <div className="item">
          <span className="k solid" />
          <span><b>Tracked project</b> · in the directory</span>
        </div>
        <div className="item">
          <span className="k dash" />
          <span><b>Connected infrastructure</b> · context, not tracked yet</span>
        </div>
        <div className="item">
          <span style={{ color: 'var(--l5)' }}>◆</span>
          <span><b>Anchor</b> · a node the whole map leans on</span>
        </div>
        <div className="item">
          <span>Click a card to trace its connections. Click the close button to reset.</span>
        </div>
      </div>

      <DetailDrawer
        projectId={selected}
        neighbors={neighbors}
        onSelect={select}
        onClose={clear}
      />
    </div>
  )
}

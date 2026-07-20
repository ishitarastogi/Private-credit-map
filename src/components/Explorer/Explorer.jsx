import { useState, useMemo, useCallback, useEffect, useRef } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  ReactFlowProvider,
  useReactFlow,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'

import { LAYERS, layerByKey } from '../../data/layers.js'
import { neighborsOf, projectById, ALL_CHAINS } from '../../data/projects.js'
import { buildNodes, buildEdges } from './graphLayout.js'
import ProjectNode from './ProjectNode.jsx'
import LayerHeaderNode from './LayerHeaderNode.jsx'
import DetailDrawer from './DetailDrawer.jsx'

const nodeTypes = { project: ProjectNode, layerHeader: LayerHeaderNode }
const BASE_NODES = buildNodes()
const BASE_EDGES = buildEdges()

function cssColor(v) {
  return getComputedStyle(document.documentElement).getPropertyValue(v).trim()
}
const FADE = '#b4bac4'

function ExplorerInner() {
  const { fitView } = useReactFlow()
  const wrapRef = useRef(null)

  const [selected, setSelected] = useState(null)
  const [hovered, setHovered] = useState(null)
  const [query, setQuery] = useState('')
  const [chain, setChain] = useState('all')
  const [hidden, setHidden] = useState(() => new Set())
  const [showAllLinks, setShowAllLinks] = useState(false)

  const focus = selected ?? hovered
  const neighbors = useMemo(
    () => (selected ? neighborsOf(selected) : []),
    [selected]
  )
  const neighborSet = useMemo(() => new Set(neighbors), [neighbors])

  const matches = useCallback(
    (id) => {
      const p = projectById[id]
      const q = query.trim().toLowerCase()
      const okQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.ticker ?? '').toLowerCase().includes(q)
      const okC = chain === 'all' || (p.chains ?? []).includes(chain)
      return okQ && okC
    },
    [query, chain]
  )

  // reliable fit: on mount, and whenever the canvas resizes
  const doFit = useCallback(() => {
    fitView({ padding: 0.14, duration: 0, minZoom: 0.2, maxZoom: 1.6 })
  }, [fitView])

  useEffect(() => {
    const id = requestAnimationFrame(doFit)
    const t = setTimeout(doFit, 120)
    return () => {
      cancelAnimationFrame(id)
      clearTimeout(t)
    }
  }, [doFit])

  useEffect(() => {
    const el = wrapRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(doFit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [doFit])

  const nodes = useMemo(() => {
    return BASE_NODES.map((n) => {
      if (n.type === 'layerHeader') {
        const key = n.id.replace('header-', '')
        return { ...n, hidden: hidden.has(key) }
      }
      if (hidden.has(projectById[n.id].layer)) return { ...n, hidden: true }

      let state = 'normal'
      if (selected) {
        if (n.id === selected) state = 'active'
        else if (neighborSet.has(n.id)) state = 'linked'
        else state = 'dim'
      } else if (!matches(n.id)) {
        state = 'dim'
      }
      return { ...n, data: { ...n.data, state } }
    })
  }, [selected, neighborSet, matches, hidden])

  const edges = useMemo(() => {
    return BASE_EDGES.map((e) => {
      if (hidden.has(projectById[e.source].layer) || hidden.has(projectById[e.target].layer)) {
        return { ...e, hidden: true }
      }

      const incidentToFocus = focus && (e.source === focus || e.target === focus)
      const otherLayer = e.source === focus ? e.data.targetLayer : e.data.sourceLayer
      const color = cssColor(layerByKey[otherLayer]?.cssVar ?? '--l7')

      // resting: only show links if the global toggle is on
      if (!focus) {
        return {
          ...e,
          animated: false,
          style: { stroke: FADE, strokeWidth: 1, opacity: showAllLinks ? 0.2 : 0 },
        }
      }

      // something is focused (hover or click): its links glow, rest recede
      if (incidentToFocus) {
        return {
          ...e,
          animated: !!selected,
          style: { stroke: color, strokeWidth: 2, opacity: 0.95 },
          zIndex: 10,
        }
      }
      return {
        ...e,
        animated: false,
        style: { stroke: FADE, strokeWidth: 1, opacity: showAllLinks ? 0.08 : 0 },
      }
    })
  }, [focus, selected, hidden, showAllLinks])

  const onNodeClick = useCallback((_, node) => {
    if (node.type === 'project') setSelected(node.id)
  }, [])
  const onNodeEnter = useCallback((_, node) => {
    if (node.type === 'project') setHovered(node.id)
  }, [])
  const onNodeLeave = useCallback(() => setHovered(null), [])

  const toggleLayer = (key) => {
    setHidden((prev) => {
      const n = new Set(prev)
      n.has(key) ? n.delete(key) : n.add(key)
      return n
    })
    setSelected(null)
  }

  return (
    <div className="page graph-page">
      <div className="page-head">
        <h1>Explorer</h1>
        <p>
          The tokenized private credit graph. Seven columns, one per layer of the
          stack. Hover a node to preview its links, click to isolate its
          connections, or turn on “Show all links” for the whole network. Drag to
          pan, scroll to zoom.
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
              setSelected(null)
            }}
          />
        </div>
        <select
          className="select"
          value={chain}
          onChange={(e) => {
            setChain(e.target.value)
            setSelected(null)
          }}
        >
          <option value="all">All chains</option>
          {ALL_CHAINS.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <button
          className={`lchip ${showAllLinks ? 'on' : 'off'}`}
          onClick={() => setShowAllLinks((s) => !s)}
          title="Show every relationship at once"
        >
          Show all links
        </button>

        <span className="tb-spacer" />

        {LAYERS.map((l) => (
          <button
            key={l.key}
            className={`lchip ${hidden.has(l.key) ? 'off' : 'on'}`}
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
          Trace JAAA
        </button>
      </div>

      <div className="graph-canvas" ref={wrapRef}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onInit={doFit}
          onNodeClick={onNodeClick}
          onNodeMouseEnter={onNodeEnter}
          onNodeMouseLeave={onNodeLeave}
          onPaneClick={() => setSelected(null)}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable
          proOptions={{ hideAttribution: true }}
          fitView
          fitViewOptions={{ padding: 0.14 }}
          minZoom={0.2}
          maxZoom={1.6}
          defaultEdgeOptions={{ type: 'default' }}
        >
          <Background color="#e1e5eb" gap={28} size={1} />
          <Controls showInteractive={false} />
          <MiniMap
            pannable
            zoomable
            nodeColor={(n) =>
              n.type === 'project'
                ? cssColor(layerByKey[projectById[n.id].layer].cssVar)
                : 'transparent'
            }
            nodeStrokeWidth={0}
            maskColor="rgba(245,246,248,0.7)"
          />
        </ReactFlow>
      </div>

      <div className="legend">
        {LAYERS.map((l) => (
          <div className="item" key={l.key}>
            <span className="k" style={{ background: `var(${l.cssVar})`, border: 'none' }} />
            <span>{l.name}</span>
          </div>
        ))}
        <div className="item">
          <span style={{ color: 'var(--l5)' }}>&#9670;</span>
          <span>anchor node</span>
        </div>
        <div className="item"><span>Hover a node to preview links · click to isolate</span></div>
      </div>

      <DetailDrawer
        projectId={selected}
        neighbors={neighbors}
        onSelect={(id) => setSelected(id)}
        onClose={() => setSelected(null)}
      />
    </div>
  )
}

export default function Explorer() {
  return (
    <ReactFlowProvider>
      <ExplorerInner />
    </ReactFlowProvider>
  )
}

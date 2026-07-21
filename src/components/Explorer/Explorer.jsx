import { useState, useMemo, useCallback, useEffect, useRef } from 'react'
import { ReactFlow, Background, Controls, MiniMap, ReactFlowProvider, useReactFlow } from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { LAYERS, layerByKey } from '../../data/layers.js'
import { neighborsOf, projectById, ALL_CHAINS } from '../../data/projects.js'
import { buildNodes, buildEdges, CONTENT_W } from './graphLayout.js'
import ProjectNode from './ProjectNode.jsx'
import LayerHeaderNode from './LayerHeaderNode.jsx'
import DetailDrawer from './DetailDrawer.jsx'

const nodeTypes = { project: ProjectNode, layerHeader: LayerHeaderNode }
const BASE_NODES = buildNodes(); const BASE_EDGES = buildEdges()
const FADE = '#aeb4bf'
const cssColor = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim()

function ExplorerInner() {
  const { setViewport } = useReactFlow()
  const wrapRef = useRef(null)
  const [selected, setSelected] = useState(null)
  const [hovered, setHovered] = useState(null)
  const [query, setQuery] = useState('')
  const [chain, setChain] = useState('all')
  const [hidden, setHidden] = useState(() => new Set())
  const [showAll, setShowAll] = useState(false)
  const focus = selected ?? hovered
  const neighbors = useMemo(() => (selected ? neighborsOf(selected) : []), [selected])
  const neighborSet = useMemo(() => new Set(neighbors), [neighbors])
  const matches = useCallback((id) => {
    const p = projectById[id]; const q = query.trim().toLowerCase()
    const okQ = !q || p.name.toLowerCase().includes(q) || (p.ticker ?? '').toLowerCase().includes(q)
    return okQ && (chain === 'all' || (p.chains ?? []).includes(chain))
  }, [query, chain])
  const fitWidth = useCallback(() => {
    const el = wrapRef.current; if (!el) return
    const pad = 30; const zoom = Math.min(1.1, (el.clientWidth - pad * 2) / CONTENT_W)
    setViewport({ x: pad, y: pad, zoom }, { duration: 0 })
  }, [setViewport])
  useEffect(() => { const r = requestAnimationFrame(fitWidth); const t = setTimeout(fitWidth, 120); return () => { cancelAnimationFrame(r); clearTimeout(t) } }, [fitWidth])
  useEffect(() => { const el = wrapRef.current; if (!el || typeof ResizeObserver === 'undefined') return; const ro = new ResizeObserver(fitWidth); ro.observe(el); return () => ro.disconnect() }, [fitWidth])

  const nodes = useMemo(() => BASE_NODES.map((n) => {
    if (n.type === 'layerHeader') return { ...n, hidden: hidden.has(n.id.replace('header-', '')) }
    if (hidden.has(projectById[n.id].layer)) return { ...n, hidden: true }
    let state = 'normal'
    if (selected) { state = n.id === selected ? 'active' : neighborSet.has(n.id) ? 'linked' : 'dim' }
    else if (!matches(n.id)) state = 'dim'
    return { ...n, data: { ...n.data, state } }
  }), [selected, neighborSet, matches, hidden])

  const edges = useMemo(() => BASE_EDGES.map((e) => {
    if (hidden.has(projectById[e.source].layer) || hidden.has(projectById[e.target].layer)) return { ...e, hidden: true }
    const incident = focus && (e.source === focus || e.target === focus)
    const otherLayer = e.source === focus ? e.data.targetLayer : e.data.sourceLayer
    const color = cssColor(layerByKey[otherLayer]?.cssVar ?? '--l7')
    if (!focus) return { ...e, animated: false, style: { stroke: FADE, strokeWidth: 1.2, opacity: showAll ? 0.18 : 0 } }
    if (incident) return { ...e, animated: !!selected, style: { stroke: color, strokeWidth: 2, opacity: 0.9 }, zIndex: 10 }
    return { ...e, animated: false, style: { stroke: FADE, strokeWidth: 1, opacity: showAll ? 0.06 : 0 } }
  }), [focus, selected, hidden, showAll])

  const onNodeClick = useCallback((_, n) => { if (n.type === 'project') setSelected(n.id) }, [])
  const onEnter = useCallback((_, n) => { if (n.type === 'project') setHovered(n.id) }, [])
  const onLeave = useCallback(() => setHovered(null), [])
  const toggleLayer = (key) => { setHidden((prev) => { const n = new Set(prev); n.has(key) ? n.delete(key) : n.add(key); return n }); setSelected(null) }

  return (
    <div className="page graph-page">
      <div className="page-head">
        <div className="kicker">Relationship graph</div>
        <h1>Explorer</h1>
        <p>The tokenized private credit graph. Each column is a layer of the stack, left to right, each node a project, each line a real relationship. Hover a node to light up its links, click for details. Scroll to move through the taller columns.</p>
      </div>
      <div className="toolbar">
        <div className="search">
          <svg className="si" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
          <input type="text" placeholder="Search projects…" value={query} onChange={(e) => { setQuery(e.target.value); setSelected(null) }} />
        </div>
        <select className="select" value={chain} onChange={(e) => { setChain(e.target.value); setSelected(null) }}>
          <option value="all">All chains</option>
          {ALL_CHAINS.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <button className={`lchip ${showAll ? 'on' : 'off'}`} onClick={() => setShowAll((s) => !s)} title="Show every relationship">Show all links</button>
        <span className="tb-spacer" />
        {LAYERS.map((l) => (
          <button key={l.key} className={`lchip ${hidden.has(l.key) ? 'off' : 'on'}`} onClick={() => toggleLayer(l.key)} title={`Toggle ${l.name}`}>
            <span className="dot" style={{ background: `var(${l.cssVar})` }} />{l.name}
          </button>
        ))}
        <button className={`ghost-btn ${selected === 'jaaa' ? 'solid' : ''}`} onClick={() => setSelected((s) => (s === 'jaaa' ? null : 'jaaa'))}>Trace JAAA</button>
      </div>
      <div className="graph-canvas" ref={wrapRef}>
        <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes}
          onNodeClick={onNodeClick} onNodeMouseEnter={onEnter} onNodeMouseLeave={onLeave} onPaneClick={() => setSelected(null)}
          nodesDraggable={false} nodesConnectable={false} elementsSelectable proOptions={{ hideAttribution: true }}
          minZoom={0.35} maxZoom={1.6} panOnScroll panOnScrollSpeed={0.7} zoomOnScroll={false} zoomOnDoubleClick={false}
          defaultViewport={{ x: 30, y: 30, zoom: 0.9 }}>
          <Background color="#e3e7ec" gap={28} size={1} />
          <Controls showInteractive={false} />
          <MiniMap pannable zoomable nodeStrokeWidth={0} maskColor="rgba(245,246,248,0.7)"
            nodeColor={(n) => n.type === 'project' ? cssColor(layerByKey[projectById[n.id].layer].cssVar) : 'transparent'} />
        </ReactFlow>
      </div>
      <div className="legend">
        {LAYERS.map((l) => (<div className="item" key={l.key}><span className="k" style={{ background: `var(${l.cssVar})`, border: 'none' }} /><span>{l.name}</span></div>))}
        <div className="item"><span style={{ color: 'var(--l5)' }}>◆</span><span>anchor</span></div>
        <div className="item"><span>hover to light up links · click for details</span></div>
      </div>
      <DetailDrawer projectId={selected} neighbors={neighbors} onSelect={(id) => setSelected(id)} onClose={() => setSelected(null)} />
    </div>
  )
}
export default function Explorer() { return <ReactFlowProvider><ExplorerInner /></ReactFlowProvider> }

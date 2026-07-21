import { useState, useMemo, useCallback, useEffect, useRef } from 'react'
import { ReactFlow, Background, Controls, MiniMap, ReactFlowProvider, useReactFlow } from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { LAYERS, layerByKey } from '../data/layers.js'
import { PROJECTS, neighborsOf, projectById } from '../data/projects.js'
import { buildClusterGraph } from './Explorer/clusterLayout.js'
import { HaloNode, LogoNode, ClusterLabelNode } from './Explorer/nodes.jsx'
import DetailDrawer from './Explorer/DetailDrawer.jsx'

const nodeTypes = { halo: HaloNode, logo: LogoNode, clusterLabel: ClusterLabelNode }
const GRAPH = buildClusterGraph()
const cssColor = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim()

function MapInner() {
  const { fitView } = useReactFlow()
  const wrapRef = useRef(null)
  const [selected, setSelected] = useState(null)
  const [hovered, setHovered] = useState(null)
  const [infoLayer, setInfoLayer] = useState(null)
  const neighbors = useMemo(() => (selected ? neighborsOf(selected) : []), [selected])
  const neighborSet = useMemo(() => new Set(neighbors), [neighbors])

  // fit once, then only on resize — steady, no drift
  useEffect(() => {
    const el = wrapRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => fitView({ padding: 0.08, duration: 0 }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [fitView])

  const nodes = useMemo(() => GRAPH.nodes.map((n) => {
    if (n.type !== 'logo') return n
    const active = selected || hovered
    let state = 'normal'
    if (selected) state = n.id === selected ? 'active' : neighborSet.has(n.id) ? 'linked' : 'dim'
    else if (hovered) state = n.id === hovered ? 'active' : 'dim'
    return { ...n, data: { ...n.data, state: active ? state : 'normal' } }
  }), [selected, hovered, neighborSet])

  const onNodeClick = useCallback((_, n) => {
    if (n.type === 'logo') { setSelected(n.id); setInfoLayer(null) }
    else if (n.type === 'clusterLabel') { setInfoLayer(n.data.layer); setSelected(null) }
  }, [])

  const info = infoLayer ? layerByKey[infoLayer] : null

  return (
    <div className="eco-map" ref={wrapRef}>
      <ReactFlow nodes={nodes} edges={[]} nodeTypes={nodeTypes}
        onNodeClick={onNodeClick}
        onNodeMouseEnter={(_, n) => { if (n.type === 'logo') setHovered(n.id) }}
        onNodeMouseLeave={() => setHovered(null)}
        onPaneClick={() => { setSelected(null); setInfoLayer(null) }}
        nodesDraggable={false} nodesConnectable={false} elementsSelectable={false}
        proOptions={{ hideAttribution: true }}
        fitView fitViewOptions={{ padding: 0.08 }} minZoom={0.4} maxZoom={2.4}
        zoomOnScroll zoomOnDoubleClick={false}>
        <Background color="#eaedf1" gap={34} size={1} variant="dots" />
        <Controls showInteractive={false} />
        <MiniMap pannable zoomable nodeStrokeWidth={0} maskColor="rgba(245,246,248,0.7)"
          nodeColor={(n) => n.type === 'logo' ? cssColor(layerByKey[projectById[n.id].layer].cssVar) : 'transparent'} />
      </ReactFlow>

      {info && (
        <div className="layer-info" style={{ '--lc': `var(${info.cssVar})` }}>
          <button className="li-close" onClick={() => setInfoLayer(null)} aria-label="Close">&times;</button>
          <div className="li-eyebrow"><span className="li-dot" />Layer {info.n}</div>
          <h4>{info.name}</h4>
          <p>{info.long}</p>
        </div>
      )}

      <DetailDrawer projectId={selected} neighbors={neighbors} onSelect={setSelected} onClose={() => setSelected(null)} />
    </div>
  )
}

export default function Ecosystem() {
  const stats = useMemo(() => ({
    tracked: PROJECTS.filter((p) => !p.ctx).length,
    chains: new Set(PROJECTS.flatMap((p) => p.chains ?? [])).size,
  }), [])
  return (
    <div className="page">
      <div className="page-head eco-hero">
        <h1>State of Private Credit</h1>
        <div className="eco-subtitle">The Private Credit Ecosystem</div>
        <p>
          Every project turning private credit into on-chain assets, grouped by the
          job it does in the stack. Hover a circle for its name, click it for
          details, or tap a layer label to learn what that part of the market does.
        </p>
      </div>

      <div className="stats">
        <div className="stat"><div className="v">{stats.tracked}</div><div className="l">Tracked projects</div></div>
        <div className="stat"><div className="v">7</div><div className="l">Layers</div></div>
        <div className="stat"><div className="v">{stats.chains}+</div><div className="l">Chains</div></div>
      </div>

      <ReactFlowProvider><MapInner /></ReactFlowProvider>

      <div className="coverage">
        <div className="cov-col"><h4>What v1 covers</h4><p>The full structure: every project, its category, what it does, its links, and how the market is organized.</p></div>
        <div className="cov-col"><h4>What v2 adds</h4><p>Live TVL and yields from RWA.xyz and DefiLlama, launch dates, per-project sources, and shareable links.</p></div>
      </div>

      <p className="foot-note"><b>Anchor projects</b> (highlighted ring) are the ones the whole market leans on. <b>Dashed circles</b> are connected infrastructure. Logos load from each project's site, with initials as a fallback.</p>
    </div>
  )
}

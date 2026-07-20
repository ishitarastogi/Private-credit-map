import { LAYERS, layerByKey } from '../../data/layers.js'
import { projectById } from '../../data/projects.js'

export default function DetailDrawer({ projectId, neighbors, onSelect, onClose }) {
  const p = projectId ? projectById[projectId] : null
  const layer = p ? layerByKey[p.layer] : null

  // group neighbors by layer, in layer order
  const grouped = {}
  neighbors.forEach((nid) => {
    const l = projectById[nid].layer
    ;(grouped[l] ??= []).push(nid)
  })

  return (
    <>
      <div className={`scrim ${p ? 'show' : ''}`} onClick={onClose} />
      <aside className={`drawer ${p ? 'open' : ''}`} aria-hidden={!p}>
        {p && (
          <>
            <div className="drawer-head">
              <button className="drawer-close" onClick={onClose} aria-label="Close">
                &times;
              </button>
              <span className="eyebrow">
                <span className="dot" style={{ background: `var(${layer.cssVar})` }} />
                Layer {layer.n} · {layer.name}
              </span>
              <h2>{p.name}</h2>
              <div className="tags">
                {p.ticker && <span className="tag">{p.ticker}</span>}
                {(p.chains ?? []).map((c) => (
                  <span className="tag" key={c}>{c}</span>
                ))}
                <span className="tag">{p.ctx ? 'context' : 'tracked'}</span>
              </div>
            </div>
            <div className="drawer-body">
              <p className="what">{p.what}</p>
              <h4>Connections {neighbors.length > 0 && `(${neighbors.length})`}</h4>
              {neighbors.length === 0 && (
                <p className="conn-empty">No links mapped yet in v1.</p>
              )}
              {LAYERS.map((L) =>
                (grouped[L.key] ?? []).map((nid) => {
                  const q = projectById[nid]
                  return (
                    <button className="conn" key={nid} onClick={() => onSelect(nid)}>
                      <span className="dot" style={{ background: `var(${L.cssVar})` }} />
                      <span className="conn-name">{q.name}</span>
                      <span className="conn-layer">{L.name}</span>
                    </button>
                  )
                })
              )}
            </div>
          </>
        )}
      </aside>
    </>
  )
}

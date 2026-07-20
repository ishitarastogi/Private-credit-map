import { LAYERS, layerByKey } from '../../data/layers.js'
import { projectById } from '../../data/projects.js'
import { LINKS } from '../../data/links.js'

export default function DetailDrawer({ projectId, neighbors, onSelect, onClose }) {
  const p = projectId ? projectById[projectId] : null
  const layer = p ? layerByKey[p.layer] : null
  const link = (projectId && LINKS[projectId]) || {}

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
                {p.flag && <span className="tag tag-anchor">◆ anchor</span>}
              </div>
            </div>

            <div className="drawer-body">
              <p className="what">{p.what}</p>

              {(link.url || link.x) && (
                <div className="drawer-links">
                  {link.url && (
                    <a className="dlink primary" href={link.url} target="_blank" rel="noreferrer">
                      Visit website
                      <span className="ext" aria-hidden>↗</span>
                    </a>
                  )}
                  {link.x && (
                    <a className="dlink" href={`https://x.com/${link.x}`} target="_blank" rel="noreferrer">
                      <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden>
                        <path fill="currentColor" d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.22-6.82-5.97 6.82H1.66l7.73-8.84L1.24 2.25h6.83l4.71 6.23 5.46-6.23Zm-1.16 17.52h1.83L7.01 4.13H5.05l12.03 15.64Z" />
                      </svg>
                      @{link.x}
                      <span className="ext" aria-hidden>↗</span>
                    </a>
                  )}
                </div>
              )}

              <h4>Connections {neighbors.length > 0 && `(${neighbors.length})`}</h4>
              {neighbors.length === 0 && <p className="conn-empty">No links mapped yet in v1.</p>}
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

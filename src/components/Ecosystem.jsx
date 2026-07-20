import { useState, useMemo } from 'react'
import { LAYERS } from '../data/layers.js'
import { PROJECTS, neighborsOf } from '../data/projects.js'
import DetailDrawer from './Explorer/DetailDrawer.jsx'

export default function Ecosystem() {
  const [selected, setSelected] = useState(null)
  const [openInfo, setOpenInfo] = useState(() => new Set())

  const neighbors = selected ? neighborsOf(selected) : []

  const stats = useMemo(() => {
    const tracked = PROJECTS.filter((p) => !p.ctx).length
    const chains = new Set(PROJECTS.flatMap((p) => p.chains ?? [])).size
    return { tracked, chains, layers: LAYERS.length, total: PROJECTS.length }
  }, [])

  const toggleInfo = (key) =>
    setOpenInfo((prev) => {
      const n = new Set(prev)
      n.has(key) ? n.delete(key) : n.add(key)
      return n
    })

  return (
    <div className="page">
      <div className="page-head">
        <h1>Ecosystem</h1>
        <p>
          The whole map at a glance. Every category is a section, and every
          project sits inside the one it belongs to. Tap the info icon on a
          category to learn what it does, or tap any project for its details and
          links.
        </p>
      </div>

      <div className="stats">
        <div className="stat">
          <div className="v">{stats.tracked}</div>
          <div className="l">Tracked projects</div>
        </div>
        <div className="stat">
          <div className="v">{stats.total}</div>
          <div className="l">Total nodes</div>
        </div>
        <div className="stat">
          <div className="v">{stats.layers}</div>
          <div className="l">Layers</div>
        </div>
        <div className="stat">
          <div className="v">{stats.chains}+</div>
          <div className="l">Chains</div>
        </div>
      </div>

      <div className="eco-sections">
        {LAYERS.map((l) => {
          const items = PROJECTS.filter((p) => p.layer === l.key)
          const open = openInfo.has(l.key)
          return (
            <section className="eco-section" key={l.key} style={{ '--lc': `var(${l.cssVar})` }}>
              <div className="eco-section-head">
                <span className="cat-n">{l.n}</span>
                <h3>{l.name}</h3>
                <span className="eco-sub">{l.short}</span>
                <span className="cat-count">{items.length}</span>
                <button
                  className={`cat-info ${open ? 'active' : ''}`}
                  onClick={() => toggleInfo(l.key)}
                  aria-label={`Explain ${l.name}`}
                  title={`Explain ${l.name}`}
                >
                  i
                </button>
              </div>

              {open && <p className="cat-long">{l.long}</p>}

              <div className="eco-grid">
                {items.map((p) => (
                  <button
                    key={p.id}
                    className={`pbox ${p.ctx ? 'ctx' : ''} ${p.flag ? 'flag' : ''}`}
                    onClick={() => setSelected(p.id)}
                  >
                    <span className="pbox-name">{p.name}</span>
                    <span className="pbox-tick">
                      {p.ticker ? p.ticker : (p.chains ?? [])[0] ?? ''}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )
        })}
      </div>

      <div className="coverage">
        <div className="cov-col">
          <h4>What v1 covers</h4>
          <p>The full structure: every project, its category, what it does, its links, and how the pieces connect. This is the map.</p>
        </div>
        <div className="cov-col">
          <h4>What v2 adds</h4>
          <p>Live TVL and yields from RWA.xyz and DefiLlama, launch dates, per-project sources, and shareable links. This is where the numbers come in.</p>
        </div>
      </div>

      <p className="foot-note">
        <b>Anchor nodes</b> (◆) are the projects the whole market leans on.{' '}
        <b>Dashed boxes</b> are connected infrastructure, not yet fully tracked.
        Figures are point-in-time and for orientation, not investment guidance.
      </p>

      <DetailDrawer
        projectId={selected}
        neighbors={neighbors}
        onSelect={setSelected}
        onClose={() => setSelected(null)}
      />
    </div>
  )
}

import { useState, useMemo } from 'react'
import { LAYERS, layerByKey } from '../data/layers.js'
import { PROJECTS } from '../data/projects.js'

export default function Directory() {
  const [query, setQuery] = useState('')
  const [layerFilter, setLayerFilter] = useState('all')
  const [sort, setSort] = useState({ key: 'layer', dir: 1 })

  const counts = useMemo(() => {
    const c = {}
    PROJECTS.forEach((p) => (c[p.layer] = (c[p.layer] ?? 0) + 1))
    return c
  }, [])

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = PROJECTS.filter((p) => {
      const okQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.ticker ?? '').toLowerCase().includes(q) ||
        p.what.toLowerCase().includes(q)
      const okL = layerFilter === 'all' || p.layer === layerFilter
      return okQ && okL
    })
    const { key, dir } = sort
    list = [...list].sort((a, b) => {
      let av, bv
      if (key === 'layer') {
        av = a.layer; bv = b.layer
      } else if (key === 'name') {
        av = a.name.toLowerCase(); bv = b.name.toLowerCase()
      } else if (key === 'type') {
        av = a.ctx ? 1 : 0; bv = b.ctx ? 1 : 0
      }
      if (av < bv) return -1 * dir
      if (av > bv) return 1 * dir
      return a.name.localeCompare(b.name)
    })
    return list
  }, [query, layerFilter, sort])

  const setSortKey = (key) =>
    setSort((s) => ({ key, dir: s.key === key ? -s.dir : 1 }))

  return (
    <div className="page">
      <div className="page-head">
        <div className="kicker">Full index</div>
        <h1>Directory</h1>
        <p>
          Every category and every project in one place. Use it as the reference
          table behind the Explorer. Search names, tickers, or descriptions.
        </p>
      </div>

      {/* category cards */}
      <div className="cat-grid">
        {LAYERS.map((l) => (
          <div key={l.key} className="cat-card" style={{ '--lc': `var(${l.cssVar})` }}>
            <div className="n">{l.n} · {l.name}</div>
            <h4>{l.short}</h4>
            <p>{l.long}</p>
            <div className="count">{counts[l.key] ?? 0} projects</div>
          </div>
        ))}
      </div>

      {/* toolbar */}
      <div className="toolbar">
        <div className="search">
          <svg className="si" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            placeholder="Search directory…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          className="select"
          value={layerFilter}
          onChange={(e) => setLayerFilter(e.target.value)}
        >
          <option value="all">All categories</option>
          {LAYERS.map((l) => (
            <option key={l.key} value={l.key}>{l.name}</option>
          ))}
        </select>
        <span className="tb-spacer" />
        <span style={{ fontFamily: 'var(--font-m)', fontSize: 11, color: 'var(--faint)' }}>
          {rows.length} shown
        </span>
      </div>

      {/* table */}
      <div className="table-wrap">
        <table className="dir">
          <thead>
            <tr>
              <th onClick={() => setSortKey('name')}>Project</th>
              <th onClick={() => setSortKey('layer')}>Category</th>
              <th onClick={() => setSortKey('type')}>Type</th>
              <th>Chains</th>
              <th>What it does</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => {
              const l = layerByKey[p.layer]
              return (
                <tr key={p.id}>
                  <td>
                    <div className="cell-name">{p.name}</div>
                    {p.ticker && <div className="cell-tick">{p.ticker}</div>}
                  </td>
                  <td>
                    <span className="pill">
                      <span className="dot" style={{ background: `var(${l.cssVar})` }} />
                      {l.name}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${p.ctx ? 'ctx' : ''}`}>
                      {p.ctx ? 'context' : 'tracked'}
                    </span>
                  </td>
                  <td className="cell-tick">{(p.chains ?? []).join(', ')}</td>
                  <td className="cell-what">{p.what}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <p className="foot-note">
        <b>Version 1.</b> Structure and relationships only. v2 adds live TVL,
        yields, launch dates, and per-project source links.
      </p>
    </div>
  )
}

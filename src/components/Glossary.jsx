import { useState, useMemo } from 'react'
import { GLOSSARY } from '../data/glossary.js'

export default function Glossary() {
  const [query, setQuery] = useState('')

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return GLOSSARY
    return GLOSSARY.map((g) => ({
      ...g,
      terms: g.terms.filter(
        ([t, d]) => t.toLowerCase().includes(q) || d.toLowerCase().includes(q)
      ),
    })).filter((g) => g.terms.length > 0)
  }, [query])

  return (
    <div className="page">
      <div className="page-head">
        <div className="kicker">Reference</div>
        <h1>Glossary</h1>
        <p>
          Plain-language definitions of the terms behind tokenized private
          credit, from private credit and ABF to tranches, CLOs, and oracles.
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
            placeholder="Search terms…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {groups.map((g) => (
        <div className="gloss-group" key={g.group}>
          <h3>{g.group}</h3>
          <dl className="gloss-grid">
            {g.terms.map(([term, def]) => (
              <div className="gcard" key={term}>
                <dt>{term}</dt>
                <dd>{def}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}

      {groups.length === 0 && (
        <p className="conn-empty">No terms match “{query}”.</p>
      )}
    </div>
  )
}

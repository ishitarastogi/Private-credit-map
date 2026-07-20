const ICONS = {
  ecosystem: 'M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z',
  explorer: 'M4 5h16M4 12h16M4 19h10',
  directory: 'M4 5h16v14H4zM4 9h16M9 9v10',
  glossary: 'M5 4h11a3 3 0 013 3v13H8a3 3 0 00-3 3zM5 4v16',
}

const ITEMS = [
  ['ecosystem', 'Ecosystem'],
  ['explorer', 'Explorer'],
  ['directory', 'Directory'],
  ['glossary', 'Glossary'],
]

export default function Sidebar({ view, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="mark">Private Credit<b>.</b>Map</div>
        <div className="ver">v1 · structure</div>
      </div>
      <nav className="nav">
        <div className="nav-label">Sections</div>
        {ITEMS.map(([key, label]) => (
          <button
            key={key}
            className={`nav-item ${view === key ? 'active' : ''}`}
            onClick={() => onNavigate(key)}
          >
            <svg className="ico" viewBox="0 0 24 24">
              <path d={ICONS[key]} />
            </svg>
            {label}
          </button>
        ))}
      </nav>
      <div className="sidebar-foot">
        An open map of tokenized private credit.<br />
        v2 adds live TVL, yields, and sources.
      </div>
    </aside>
  )
}

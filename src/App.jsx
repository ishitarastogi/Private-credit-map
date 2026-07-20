import { useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Ecosystem from './components/Ecosystem.jsx'
import Explorer from './components/Explorer/Explorer.jsx'
import Directory from './components/Directory.jsx'
import Glossary from './components/Glossary.jsx'

const VIEWS = {
  ecosystem: Ecosystem,
  explorer: Explorer,
  directory: Directory,
  glossary: Glossary,
}

export default function App() {
  const [view, setView] = useState('ecosystem')
  const Active = VIEWS[view]
  return (
    <div className="app">
      <Sidebar view={view} onNavigate={setView} />
      <main className="main">
        <Active onNavigate={setView} />
      </main>
    </div>
  )
}

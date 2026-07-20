import ProjectCard from './ProjectCard.jsx'

export default function LayerBand({ layer, projects, cardState, onSelect }) {
  return (
    <div className="band" style={{ '--lc': `var(${layer.cssVar})` }}>
      <div className="band-meta">
        <div className="n">{layer.n}</div>
        <h3>{layer.name}</h3>
        <p>{layer.short}</p>
      </div>
      <div className="cards">
        {projects.map((p) => (
          <ProjectCard
            key={p.id}
            project={p}
            colorVar={layer.cssVar}
            state={cardState(p.id)}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  )
}

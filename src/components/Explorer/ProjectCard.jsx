export default function ProjectCard({ project, state, colorVar, onSelect }) {
  const { id, name, ticker, chains, ctx, flag } = project
  const cls = ['card']
  if (ctx) cls.push('ctx')
  if (flag) cls.push('flag')
  if (state === 'dim') cls.push('dim')
  if (state === 'active') cls.push('active')
  if (state === 'linked') cls.push('linked')

  return (
    <div
      className={cls.join(' ')}
      style={{ '--lc': `var(${colorVar})` }}
      data-card={id}
      role="button"
      tabIndex={0}
      onClick={() => onSelect(id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(id)
        }
      }}
    >
      <span className="info" aria-hidden>i</span>
      <span className="cn">{name}</span>
      <span className="ct">
        {ticker ? `${ticker} · ` : ''}
        {(chains ?? []).join(' / ')}
      </span>
    </div>
  )
}

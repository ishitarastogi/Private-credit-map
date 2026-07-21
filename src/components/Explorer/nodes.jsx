export function HaloNode({ data }) {
  return <div className="halo" style={{ width: data.size, height: data.size, '--lc': `var(${data.colorVar})` }} />
}
export function LogoNode({ data }) {
  const cls = ['logo-node']
  if (data.ctx) cls.push('ctx'); if (data.flag) cls.push('flag'); if (data.state) cls.push(data.state)
  return (
    <div className={cls.join(' ')} style={{ '--lc': `var(${data.colorVar})` }}>
      <div className="logo-circle">
        <span className="logo-fallback">{data.initials}</span>
        {data.favicon && <img src={data.favicon} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none' }} />}
      </div>
      <div className="logo-name">{data.name}</div>
    </div>
  )
}
export function ClusterLabelNode({ data }) {
  return (
    <div className="cluster-label" style={{ '--lc': `var(${data.colorVar})` }} title={`${data.name} — click for details`}>
      <span className="cl-n">{data.n}</span>
      <span className="cl-name">{data.name}</span>
      <span className="cl-count">{data.count}</span>
      <span className="cl-info">i</span>
    </div>
  )
}

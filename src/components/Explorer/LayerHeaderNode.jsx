export default function LayerHeaderNode({ data }) {
  return (
    <div className="lhead" style={{ '--lc': `var(${data.colorVar})` }}>
      <span className="lhead-n">{data.n}</span>
      <span className="lhead-name">{data.name}</span>
      <span className="lhead-count">{data.count}</span>
      <span className="lhead-info" title={data.long}>i</span>
    </div>
  )
}

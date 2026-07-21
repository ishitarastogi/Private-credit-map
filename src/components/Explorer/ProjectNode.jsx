import { Handle, Position } from '@xyflow/react'
const SIDES = [['l',Position.Left],['r',Position.Right],['t',Position.Top],['b',Position.Bottom]]
export default function ProjectNode({ data }) {
  const cls = ['pnode']
  if (data.ctx) cls.push('ctx'); if (data.flag) cls.push('flag'); if (data.state) cls.push(data.state)
  return (
    <div className={cls.join(' ')} style={{ '--lc': `var(${data.colorVar})`, width: data.width, height: data.height }}>
      {SIDES.map(([id, pos]) => (
        <span key={id}>
          <Handle id={id} type="source" position={pos} className="pnode-h" isConnectable={false} />
          <Handle id={id} type="target" position={pos} className="pnode-h" isConnectable={false} />
        </span>
      ))}
      {data.flag && <span className="pnode-anchor" aria-hidden>◆</span>}
      <span className="pnode-name">{data.name}</span>
      <span className="pnode-meta">{data.ticker || (data.chains ?? [])[0] || ''}</span>
    </div>
  )
}

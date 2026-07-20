import { Handle, Position } from '@xyflow/react'

const SIDES = [
  ['l', Position.Left],
  ['r', Position.Right],
  ['t', Position.Top],
  ['b', Position.Bottom],
]

export default function ProjectNode({ data }) {
  const cls = ['pnode']
  if (data.ctx) cls.push('ctx')
  if (data.flag) cls.push('flag')
  if (data.state) cls.push(data.state) // active | linked | dim

  return (
    <div className={cls.join(' ')} style={{ '--lc': `var(${data.colorVar})` }}>
      {SIDES.map(([id, pos]) => (
        <span key={id}>
          <Handle id={id} type="source" position={pos} className="pnode-h" isConnectable={false} />
          <Handle id={id} type="target" position={pos} className="pnode-h" isConnectable={false} />
        </span>
      ))}
      <span className="pnode-info" aria-hidden>i</span>
      <span className="pnode-name">{data.name}</span>
      <span className="pnode-meta">
        {data.ticker ? `${data.ticker}` : (data.chains ?? [])[0] ?? ''}
      </span>
    </div>
  )
}

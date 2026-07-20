import { LAYERS } from '../data/layers.js'
import { PROJECTS } from '../data/projects.js'

export default function Ecosystem({ onNavigate }) {
  const tracked = PROJECTS.filter((p) => !p.ctx).length
  const chains = new Set(PROJECTS.flatMap((p) => p.chains ?? [])).size

  return (
    <div className="page">
      <div className="hero">
        <div className="kicker">Tokenized Private Credit · v1</div>
        <h1>The first open map of who does what in tokenized private credit.</h1>
        <p>
          There is no public dashboard for this market yet. This is a start: a
          clear map of the projects, the layers they sit in, and how they connect.
        </p>
        <div className="stats">
          <div className="stat">
            <div className="v">{tracked}</div>
            <div className="l">Tracked projects</div>
          </div>
          <div className="stat">
            <div className="v">7</div>
            <div className="l">Layers</div>
          </div>
          <div className="stat">
            <div className="v">{chains}+</div>
            <div className="l">Chains</div>
          </div>
        </div>
      </div>

      <p style={{ fontFamily: 'var(--font-d)', fontSize: 18, lineHeight: 1.5, maxWidth: 720, margin: '0 0 14px' }}>
        Tokenized private credit is a factory line. A loan gets made, bundled
        into a fund, turned into a token, sliced by risk, bought, and borrowed
        against. Seven layers, each doing one job.
      </p>

      <div className="flow">
        {LAYERS.map((l) => (
          <div
            key={l.key}
            className="flow-row"
            style={{ '--lc': `var(${l.cssVar})` }}
            onClick={() => onNavigate('explorer')}
          >
            <div className="fn">{l.n}</div>
            <div className="fname"><span className="bar" />{l.name}</div>
            <div className="fdesc">{l.short}</div>
          </div>
        ))}
      </div>

      <div className="callout">
        <h4>The one worked example: JAAA</h4>
        <p>
          Janus Henderson runs a fund of the safest AAA loans. Centrifuge turns
          it into a token. Sky buys $1B of it and Ethena adds it to a stablecoin.
          Morpho lets people borrow against it. One product, the whole line. Open
          the Explorer and hit “Trace the JAAA flow” to see it light up.
        </p>
      </div>

      <p className="foot-note">
        <b>What v1 covers:</b> structure and relationships. <b>What v2 adds:</b>{' '}
        live TVL and yields, launch dates, per-project sources, and a data feed
        so numbers stay current. Figures shown are point-in-time and for
        orientation, not investment guidance.
      </p>
    </div>
  )
}

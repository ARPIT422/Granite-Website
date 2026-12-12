import { Reveal } from './ui'
import { markets } from '../lib/data'

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }
const feats = [
  ['Bulk Export Supply', <svg key="a" viewBox="0 0 24 24" width="30" height="30" {...S}><path d="M3 17l2 3h14l2-3H3z" /><path d="M5 17v-4h14v4M8 13V9h8v4M10 9V6h4v3M12 3v3" /></svg>],
  ['Secure Packing', <svg key="b" viewBox="0 0 24 24" width="30" height="30" {...S}><path d="m12 3 8 4.2v9.6L12 21l-8-4.2V7.2z" /><path d="m4 7.2 8 4.3 8-4.3M12 11.5V21M8 5l8 4.2" /></svg>],
  ['Export Documentation', <svg key="c" viewBox="0 0 24 24" width="30" height="30" {...S}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4M14 3l5 5v3M14 3v5h5M8 12h5M8 16h3" /><circle cx="17" cy="17" r="3.5" /><path d="m15.5 17 1.2 1.2 2-2.2" /></svg>],
  ['Port-ready Loading', <svg key="d" viewBox="0 0 24 24" width="30" height="30" {...S}><path d="M3 21V9l9-5 9 5v12M7 21V12h10v9M3 9h18M9 12v9M12 12v9M15 12v9" /></svg>],
]

export default function ReachShowcase() {
  return (
    <section className="rx" id="reach">
      <Reveal className="rx-head">
        <p className="rx-eye"><i />Global Reach<i /></p>
        <h2>Exporting Indian Granite <em>Worldwide</em></h2>
        <span className="rx-rule" aria-hidden="true" />
      </Reveal>
      <div className="rx-grid">
        <Reveal className="rx-art"><img src="/reach-art.jpg" alt="Globe with export routes from India, a container ship and red granite blocks" loading="lazy" /></Reveal>
        <div className="rx-info">
          <Reveal><div className="rx-copy">
            <h3>From Our Quarries to Global Projects</h3>
            <p>From block yard to container, we ship premium Indian granite to builders, dealers and designers across continents &mdash; with export documentation, secure packing and port-ready loading handled for you.</p>
          </div></Reveal>
          <Reveal d={120}><ul className="rx-feats">{feats.map(([t, ic]) => <li key={t}><span className="rx-ic">{ic}</span><b>{t}</b></li>)}</ul></Reveal>
          <Reveal d={200}>
            <p className="rx-mk"><svg viewBox="0 0 24 24" width="22" height="22" {...S}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" /></svg>Our Export Markets<i /></p>
            <div className="rx-chips">{markets.map((m, i) => <span key={m} style={{ animationDelay: i * 60 + 'ms' }}>{m}</span>)}</div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

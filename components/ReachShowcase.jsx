import './ReachExtra.css'
import { Reveal } from './ui'

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }
const feats = [
  ['Bulk Export Supply', <svg key="a" viewBox="0 0 24 24" width="30" height="30" {...S}><path d="M3 17l2 3h14l2-3H3z" /><path d="M5 17v-4h14v4M8 13V9h8v4M10 9V6h4v3M12 3v3" /></svg>],
  ['Secure Packing', <svg key="b" viewBox="0 0 24 24" width="30" height="30" {...S}><path d="m12 3 8 4.2v9.6L12 21l-8-4.2V7.2z" /><path d="m4 7.2 8 4.3 8-4.3M12 11.5V21M8 5l8 4.2" /></svg>],
  ['Export Documentation', <svg key="c" viewBox="0 0 24 24" width="30" height="30" {...S}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4M14 3l5 5v3M14 3v5h5M8 12h5M8 16h3" /><circle cx="17" cy="17" r="3.5" /><path d="m15.5 17 1.2 1.2 2-2.2" /></svg>],
  ['Port-ready Loading', <svg key="d" viewBox="0 0 24 24" width="30" height="30" {...S}><path d="M3 21V9l9-5 9 5v12M7 21V12h10v9M3 9h18M9 12v9M12 12v9M15 12v9" /></svg>],
]

const rays = [
  ['M476 236Q430 140 346 138', 346, 138], ['M476 236Q530 150 591 131', 591, 131], ['M476 236Q380 190 298 201', 298, 201],
  ['M476 236Q535 200 595 205', 595, 205], ['M476 236Q560 205 633 203', 633, 203], ['M476 236Q370 240 300 308', 300, 308],
  ['M476 236Q385 280 362 372', 362, 372], ['M476 236Q600 255 669 364', 669, 364], ['M482 246Q520 330 562 440', 562, 440],
]
function RaysFx() {
  return (
    <svg className="rx-fx" viewBox="0 0 850 669" aria-hidden="true">
      <defs><filter id="rxg" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
      {[0, 1, 2].map(i => <circle key={i} className="rx-org" cx="476" cy="236" r="9" style={{ animationDelay: i + 's' }} />)}
      <g filter="url(#rxg)">
        {rays.map(([d, x, y], i) => { const dl = (i * 0.4).toFixed(2) + 's'; return (
          <g key={i} style={{ '--d': dl }}>
            <path className="rx-tail" d={d} pathLength="1" />
            <path className="rx-ray" d={d} pathLength="1" />
            <circle className="rx-ring" cx={x} cy={y} r="6" />
            <circle className="rx-dot" cx={x} cy={y} r="4" />
          </g>) })}
      </g>
    </svg>
  )
}

export default function ReachShowcase() {
  return (
    <section className="rx" id="reach">
      <Reveal className="rx-head">
        <p className="rx-eye"><i />Global Reach<i /></p>
        <h2>Exporting Indian Granite <em>Worldwide</em></h2>
        <span className="rx-rule" aria-hidden="true" />
      </Reveal>
      <div className="rx-grid">
        <Reveal className="rx-art"><div className="rx-stage"><img src="/reach-art.jpg" alt="Globe with export routes from India, a container ship and red granite blocks" loading="lazy" /><RaysFx /></div></Reveal>
        <div className="rx-info">
          <Reveal><div className="rx-copy">
            <h3>From Our Quarries to Global Projects</h3>
            <p>From block yard to container, we ship premium Indian granite to builders, dealers and designers across continents &mdash; with export documentation, secure packing and port-ready loading handled for you.</p>
          </div></Reveal>
          <Reveal d={120}><ul className="rx-feats">{feats.map(([t, ic]) => <li key={t}><span className="rx-ic">{ic}</span><b>{t}</b></li>)}</ul></Reveal>
          <Reveal d={200}><div className="rx-stats">{[['25+', 'Countries Served'], ['1000+', 'Granite Varieties'], ['6', 'Surface Finishes']].map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div></Reveal>
          <Reveal d={300}><ul className="rx-notes">
            {['Custom packing \u2014 crates, A-frames and euro pallets built around your order.', 'Complete paperwork \u2014 invoice, packing list and certificate of origin prepared by our team.', 'One point of contact from block selection to port dispatch, with regular shipment updates.'].map(t => <li key={t}><i aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg></i><span>{t}</span></li>)}
          </ul></Reveal>
        </div>
      </div>
    </section>
  )
}

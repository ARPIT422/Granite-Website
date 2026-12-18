'use client'
import './ReachGlobal.css'
import { useEffect, useRef, useState } from 'react'

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }
const Ic = ({ children, size = 30 }) => <svg viewBox="0 0 24 24" width={size} height={size} {...S} aria-hidden="true">{children}</svg>

const feats = [
  ['Bulk Export', 'Supply', <Ic key="a"><path d="M3 17l2 3h14l2-3H3z" /><path d="M5 17v-4h14v4M8 13V9h8v4M10 9V6h4v3M12 3v3" /></Ic>],
  ['Secure', 'Packing', <Ic key="b"><path d="m12 3 8 4.2v9.6L12 21l-8-4.2V7.2z" /><path d="m4 7.2 8 4.3 8-4.3M12 11.5V21M8 5l8 4.2" /></Ic>],
  ['Export', 'Documentation', <Ic key="c"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4M14 3l5 5v3M14 3v5h5M8 12h5M8 16h3" /><circle cx="17" cy="17" r="3.5" /><path d="m15.5 17 1.2 1.2 2-2.2" /></Ic>],
  ['Port-ready', 'Loading', <Ic key="d"><path d="M3 21V9l9-5 9 5v12M7 21V12h10v9M3 9h18M9 12v9M12 12v9M15 12v9" /></Ic>],
]
const stats = [
  ['25+', 'Countries Served', <Ic key="a" size={44}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.8 2.6 4 5.6 4 9s-1.2 6.4-4 9c-2.8-2.6-4-5.6-4-9s1.2-6.4 4-9z" /></Ic>],
  ['1000+', 'Granite Varieties', <Ic key="b" size={44}><path d="m12 3 9 5-9 5-9-5z" /><path d="m3 12.5 9 5 9-5" /><path d="m3 17 9 5 9-5" /></Ic>],
  ['6', 'Surface Finishes', <Ic key="c" size={44}><rect x="3.5" y="3.5" width="7" height="7" rx="1.6" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.6" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.6" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.6" /></Ic>],
]
const notes = [
  'Custom packing \u2014 crates, A-frames and euro pallets built around your order.',
  'Complete paperwork \u2014 invoice, packing list and certificate of origin prepared by our team.',
  'One point of contact from block selection to port dispatch, with regular shipment updates.',
]

// export rays travelling from India across the globe.
// desktop artwork (reach-art2.webp, 960 x 828) and phone artwork (reach-art.jpg, 850 x 669) each have their own coordinates
const mk = (ox, oy, pts) => pts.map(([cx, cy, x, y]) => [`M${ox} ${oy}Q${cx} ${cy} ${x} ${y}`, x, y])
const RAYS_D = { vb: '0 0 960 828', ox: 494, oy: 318, id: 'rxgd', cls: 'gr-d', rays: mk(494, 318, [
  [430, 232, 357, 214], [565, 232, 621, 206], [400, 268, 308, 283], [568, 282, 631, 291],
  [392, 318, 312, 386], [405, 352, 375, 451], [620, 335, 683, 437], [518, 410, 577, 513]]) }
const RAYS_M = { vb: '0 0 850 669', ox: 476, oy: 236, id: 'rxgm', cls: 'gr-m', rays: [
  ['M476 236Q430 140 346 138', 346, 138], ['M476 236Q530 150 591 131', 591, 131], ['M476 236Q380 190 298 201', 298, 201],
  ['M476 236Q535 200 595 205', 595, 205], ['M476 236Q560 205 633 203', 633, 203], ['M476 236Q370 240 300 308', 300, 308],
  ['M476 236Q385 280 362 372', 362, 372], ['M476 236Q600 255 669 364', 669, 364], ['M482 246Q520 330 562 440', 562, 440]] }
function RaysFx({ c }) {
  return (
    <svg className={'rx-fx ' + c.cls} viewBox={c.vb} aria-hidden="true">
      <defs><filter id={c.id} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
      {[0, 1, 2].map(i => <circle key={i} className="rx-org" cx={c.ox} cy={c.oy} r="9" style={{ animationDelay: i + 's' }} />)}
      <g filter={`url(#${c.id})`}>
        {c.rays.map(([d, x, y], i) => { const dl = (i * 0.4).toFixed(2) + 's'; return (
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
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  const [act, setAct] = useState(1)
  const hov = useRef(false)

  // entrance replays every time the section scrolls into view
  useEffect(() => {
    const el = ref.current; if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio >= 0.25 || e.intersectionRect.height > innerHeight * 0.4) setOn(true)
      else if (e.intersectionRatio < 0.04) setOn(false)
    }, { threshold: [0, 0.04, 0.1, 0.25, 0.4, 0.6] })
    io.observe(el); return () => io.disconnect()
  }, [])
  // the highlighted feature card moves along by itself
  useEffect(() => {
    if (!on) return
    const t = setInterval(() => { if (!hov.current) setAct(a => (a + 1) % feats.length) }, 2600)
    return () => clearInterval(t)
  }, [on])

  const d = n => ({ '--d': n + 'ms' })
  return (
    <section ref={ref} id="reach" className={'gr fx-skip' + (on ? ' on' : '')}>
      <div className="gr-art gr-a" style={d(0)}>
        <img className="gr-d" src="/reach-art2.webp" alt="Globe with export routes from India, a container ship and red granite blocks" loading="lazy" />
        <img className="gr-m" src="/reach-art.jpg" alt="" aria-hidden="true" loading="lazy" />
        <RaysFx c={RAYS_D} />
        <RaysFx c={RAYS_M} />
      </div>
      <div className="gr-body">
        <i className="gr-dash gr-a" style={d(150)} aria-hidden="true" />
        <h2>
          <span className="ln"><span className="in" style={d(250)}>From Our Quarries to</span></span>
          <span className="ln"><span className="in" style={d(380)}><em>Global Projects</em></span></span>
        </h2>
        <p className="gr-lead gr-a" style={d(520)}>From block yard to container, we ship premium Indian granite to builders, dealers and designers across continents &mdash; with export documentation, secure packing and port-ready loading handled for you.</p>
        <ul className="gr-feats">
          {feats.map(([a, b, ic], i) => (
            <li key={a} className={'gr-a' + (i === act ? ' hot' : '')} style={d(620 + i * 100)} onMouseEnter={() => { hov.current = true; setAct(i) }} onMouseLeave={() => { hov.current = false }}>
              <span className="gr-ic">{ic}</span><b>{a}<br />{b}</b>
            </li>
          ))}
        </ul>
        <div className="gr-stats">
          {stats.map(([n, l, ic], i) => <div key={l} className="gr-a" style={d(1050 + i * 110)}><span className="gr-sic">{ic}</span><div><b>{n}</b><span>{l}</span></div></div>)}
        </div>
        <ul className="gr-notes">
          {notes.map((t, i) => <li key={t} className="gr-a" style={d(1400 + i * 120)}><i aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg></i><span>{t}</span></li>)}
        </ul>
      </div>
    </section>
  )
}

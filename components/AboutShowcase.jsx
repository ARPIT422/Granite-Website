'use client'
import { useEffect, useRef, useState } from 'react'
import { A } from './ui'
import './AboutSlides.css'

const R = ({ d = 0, className = '', children }) => <div className={'rv2 ' + className} style={{ '--d': d + 'ms' }}>{children}</div>

const P = {
  mountain: <><path d="M2.5 19.5 9.5 6.5l4.2 7.4 2.3-3.6 5.5 9.2z" /><path d="m8 9.7 1.5 1.6 1.6-1.8" /></>,
  factory: <><path d="M3 20.5V10l5.2 3V10l5.2 3V5.5h3.2v15z" /><path d="M7 17h2M12 17h2M17 17h.5" /></>,
  shield: <><path d="M12 3 4.5 6v5.6c0 4.5 3.2 8 7.5 9.4 4.3-1.4 7.5-4.9 7.5-9.4V6z" /><path d="m8.8 12.2 2.4 2.4 4.2-4.7" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3.2 3 3.2 15 0 18M12 3c-3.2 3-3.2 15 0 18" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5z" /><path d="m3 12.5 9 5 9-5M3 17l9 5 9-5" /></>,
  pin: <><path d="M12 21.5s-6.5-6-6.5-11.2a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11.2-6.5 11.2z" /><circle cx="12" cy="10.2" r="2.4" /></>,
  chev: <path d="m9 5.5 6.5 6.5L9 18.5" />,
  arrow: <path d="M4 12h15M13 6l6 6-6 6" />,
}
const Ic = ({ n, size = 24, sw = 1.7, className = '' }) => <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[n]}</svg>

const features = [['mountain', 'Own Quarries', 'Direct and reliable sourcing'], ['factory', 'Advanced Processing', 'Precise and consistent finish'], ['shield', 'Quality Controlled', 'Rigorous inspection at every stage'], ['globe', 'Global Supply', 'Serving clients worldwide']]
const stats = [['mountain', 500, 'Acres of Quarry Area'], ['factory', 100000, 'Sq. Ft. Processing Facility'], ['layers', 1000, 'Granite Variety in 6 Finishes'], ['globe', 25, 'Countries Served']]
const slides = [
  { src: '/quarry.jpg', t: 'Our Quarry', s: 'Lakha Red Granite' },
  { src: '/hero-bg.jpg', t: 'Our Yard', s: 'Blocks & Slabs' },
  { src: '/about/entrance.jpg', t: 'Grand Entrances', s: 'Steps, Columns & Facades' },
  { src: '/about/lobby.jpg', t: 'Luxury Interiors', s: 'Feature Walls & Counters' },
]
const SLIDE_MS = 5000

function Stat({ icon, to, label, d, run }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!run) { setN(0); return }
    let raf = 0; const t0 = performance.now() + d
    const f = t => { const p = Math.min(Math.max((t - t0) / 1800, 0), 1); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(f) }
    raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf)
  }, [run, to, d])
  return (<R d={d}><div className="abx-stat"><Ic n={icon} size={46} sw={1.4} /><div><b>{to >= 100000 ? n.toLocaleString('en-IN') : n}+</b><span>{label}</span></div></div></R>)
}

export default function AboutShowcase() {
  const [i, setI] = useState(0)
  const [prev, setPrev] = useState(-1)   // photo currently flying away
  const cur = useRef(0), last = useRef(0)
  const sec = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.intersectionRatio >= 0.3) setOn(true); else if (e.intersectionRatio < 0.12) setOn(false) }, { threshold: [0, 0.05, 0.12, 0.2, 0.3] })
    o.observe(sec.current); return () => o.disconnect()
  }, [])
  const next = () => {
    if (Date.now() - last.current < 3000) return          // never faster than one photo per 3s
    last.current = Date.now()
    const from = cur.current, to = (from + 1) % slides.length
    cur.current = to; setPrev(from); setI(to)
  }
  useEffect(() => { if (prev < 0) return; const t = setTimeout(() => setPrev(-1), 1300); return () => clearTimeout(t) }, [prev])
  // one steady timer, only while the section is on screen
  useEffect(() => { if (!on) return; last.current = Date.now(); const t = setInterval(next, SLIDE_MS); return () => clearInterval(t) }, [on])
  const s = slides[i]
  return (
    <section id="about" ref={sec} className={'abx' + (on ? ' on' : '')}>
      <div className="abx-grid">
        <div className="abx-text">
          <R><h2>Crafting Natural Stone.<br />Building <em>Timeless Legacies.</em></h2></R>
          <R d={200}><p className="abx-p">MM Enterprises is a leading manufacturer and exporter of premium Lakha Red Granite. Sourced directly from our own quarries and processed with precision, our stone is known for its rich red tone, uniform texture and lasting strength. Every block, slab and tile is inspected before dispatch, so builders, dealers and designers worldwide receive material they can trust.</p></R>
          <div className="abx-feats">{features.map(([ic, t, d], k) => (
            <R key={t} d={300 + k * 90}><A href="/about" className="abx-feat"><Ic n={ic} size={40} sw={1.5} className="ic" /><span><b>{t}</b></span><Ic n="chev" size={18} sw={2} className="ch" /></A></R>))}</div>
        </div>
        <R d={150} className="abx-media">
          <div className="abx-frame">
            <div className="abx-plate" />
            <div className="abx-img">
              {slides.map((x, k) => <img key={x.src} src={x.src} alt={x.t} className={(k === i ? 'on' : '') + (k === prev ? ' prev' : '')} />)}
              <div className="abx-badge" key={'b' + i}><span><Ic n="pin" size={20} sw={2} /></span><div><b>{s.t}</b><small>{s.s}</small></div></div>
            </div>
          </div>
        </R>
      </div>
      <div className="abx-stats">{stats.map(([ic, n, l], k) => <Stat key={l} icon={ic} to={n} label={l} d={k * 120} run={on} />)}</div>
    </section>
  )
}

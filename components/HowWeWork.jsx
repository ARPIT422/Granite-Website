'use client'
import { useEffect, useRef, useState } from 'react'
import './HowWeWork.css'
import { Reveal } from './ui'

const ic = {
  mountain: <><path d="M6 50 24 18l9 14 6-9 19 27z" /><path d="m18 28 6 6 6-6" /><path d="m36 41 4-5 5 5" /></>,
  clipboard: <><rect x="14" y="12" width="32" height="42" rx="4" /><path d="M24 12v-3h12v3M20 24h4M28 24h14M20 33h4M28 33h10M20 42h4M28 42h6" /><circle cx="44" cy="46" r="9" fill="#fff" /><path d="m39.5 46 3.2 3.2 5.3-6" /></>,
  cubes: <><path d="M20 28 30 22l10 6v11l-10 6-10-6z" /><path d="m20 28 10 6 10-6M30 34v11" /><path d="M8 44l10-6 10 6v11L18 61 8 55z" /><path d="m8 44 10 6 10-6M18 50v11" /><path d="M32 44l10-6 10 6v11l-10 6-10-6z" /><path d="m32 44 10 6 10-6M42 50v11" /></>,
  container: <><path d="M30 6v10M25 16h10M30 16v6" /><rect x="10" y="24" width="40" height="28" rx="2" /><path d="M18 24v28M26 24v28M34 24v28M42 24v28M6 52h48M12 52v5M48 52v5" /></>,
}
const items = [
  ['01', 'Selection', 'Choose colour, finish and size from our catalogue.', '/work/selection.jpg', ic.mountain, 'center 38%'],
  ['02', 'Inspection', 'Blocks and slabs checked at the yard and after polishing.', '/work/inspection.jpg', ic.clipboard, 'center 45%'],
  ['03', 'Packing', 'Crates, A-frames and euro pallets for safe transit.', '/work/packing.jpg', ic.cubes, 'center 58%'],
  ['04', 'Delivery', 'Container loading and dispatch to your site or port.', '/work/delivery.jpg', ic.container, '72% 50%'],
]

export default function HowWeWork() {
  const N = items.length
  const [cur, setCur] = useState(0)
  const [prev, setPrev] = useState(-1)   // card currently flying away
  const [snap, setSnap] = useState(-1)   // card being re-seated at the back of the deck
  const last = useRef(0), sx = useRef(null)
  const go = t => { last.current = Date.now(); setCur(c => { const x = ((t % N) + N) % N; if (x !== c) setPrev(c); return x }) }
  // phones only: stacked deck, auto-advancing
  useEffect(() => {
    const t = setInterval(() => {
      if (innerWidth > 640 || Date.now() - last.current < 6000) return
      setCur(c => { setPrev(c); return (c + 1) % N })
    }, 3400)
    return () => clearInterval(t)
  }, [N])
  useEffect(() => {
    if (prev < 0) return
    const t1 = setTimeout(() => { setSnap(prev); setPrev(-1) }, 700)
    return () => clearTimeout(t1)
  }, [prev])
  useEffect(() => { if (snap < 0) return; const t = setTimeout(() => setSnap(-1), 80); return () => clearTimeout(t) }, [snap])
  return (
    <section className="how" id="process">
      <Reveal className="head how-head">
        <p className="eyebrow"><span className="how-ln" />How We Work<span className="how-ln" /></p>
        <h2>From Quarry to <em>Container</em></h2>
        <span className="how-rule" aria-hidden="true" />
      </Reveal>
      <div className="how-grid" onPointerDown={e => { sx.current = e.clientX }} onPointerUp={e => { if (sx.current === null) return; const dx = e.clientX - sx.current; sx.current = null; if (Math.abs(dx) > 45) go(cur + (dx < 0 ? 1 : -1)) }}>
        {items.map(([n, t, d, img, icon, pos], i) => (
          <Reveal key={n} d={i * 140} className={'how-cell pos' + ((i - cur + N) % N) + (i === prev ? ' leave' : '') + (i === snap ? ' snap' : '')}>
            <article className="how-card">
              <span className="how-ic"><svg viewBox="0 0 60 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg></span>
              <span className="how-no">{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
              <div className="how-img"><img src={img} alt={t} loading="lazy" style={{ objectPosition: pos }} /></div>
            </article>
          </Reveal>
        ))}
      </div>
      <div className="how-dots">{items.map(([n, t], i) => <button key={n} className={i === cur ? 'on' : ''} onClick={() => go(i)} aria-label={t} />)}</div>
    </section>
  )
}

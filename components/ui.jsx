'use client'
import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { markets, faqs } from '../lib/data'
import { Icon, I } from './icons'

export function A({ href = '', children, ...p }) {
  const internal = href.startsWith('/') || (href.startsWith('#') && href.length > 1)
  return internal ? <Link href={href} {...p}>{children}</Link> : <a href={href} {...p}>{children}</a>
}
export function useInView(ref, { on = .3, off = .04, wait = 0 } = {}) {
  const [v, setV] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    let t, vis = false
    const apply = s => { clearTimeout(t); t = setTimeout(() => setV(s), s ? Math.max(0, wait - performance.now()) : 0) }
    const io = new IntersectionObserver(([e]) => {
      const seen = e.intersectionRatio >= on || e.intersectionRect.height > innerHeight * .4
      if (seen && !vis) { vis = true; apply(true) } else if (!seen && e.intersectionRatio < off && vis) { vis = false; apply(false) }
    }, { threshold: [0, .04, .1, .2, .3, .5, .75, 1] })
    io.observe(el); return () => { io.disconnect(); clearTimeout(t) }
  }, [])
  return v
}
export function Reveal({ children, d = 0, className = '' }) {
  const r = useRef(null); const [on, setOn] = useState(false)
  useEffect(() => { const o = new IntersectionObserver(([e]) => { if (e.intersectionRatio >= .15 || (e.isIntersecting && e.intersectionRect.height > innerHeight * .25)) setOn(true); else if (!e.isIntersecting) setOn(false) }, { threshold: [0, .15, .3] }); o.observe(r.current); return () => o.disconnect() }, [])
  return <div ref={r} className={'rv ' + (on ? 'in ' : '') + className} style={{ transitionDelay: d + 'ms' }}>{children}</div>
}
export function Count({ to, suf }) {
  const r = useRef(null); const [n, setN] = useState(0)
  useEffect(() => { const o = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; o.disconnect(); const t0 = performance.now(); const f = t => { const p = Math.min((t - t0) / 1600, 1); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(f) }; requestAnimationFrame(f) }); o.observe(r.current); return () => o.disconnect() }, [to])
  return <b ref={r}>{n}{suf}</b>
}
export function Coverflow({ items, onPick }) {
  const n = items.length
  const [i, setI] = useState(0)
  const act = useRef(0), hov = useRef(false), dr = useRef(null)
  const go = d => { act.current = Date.now(); setI(x => (x + d + n) % n) }
  useEffect(() => { if (n < 2) return; const t = setInterval(() => { if (!hov.current && Date.now() - act.current > 5000) setI(x => (x + 1) % n) }, 3200); return () => clearInterval(t) }, [n])
  const down = e => { dr.current = { x: e.clientX, y: e.clientY } ; act.current = Date.now() }
  const up = e => { const d = dr.current; dr.current = null; if (!d) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - d.y)) { go(dx < 0 ? 1 : -1); d.swiped = true; dr.current = null; swiped.current = true; setTimeout(() => { swiped.current = false }, 60) } }
  const swiped = useRef(false)
  return (<div className="cfw">
    <div className="cf" onPointerDown={down} onPointerUp={up} onPointerCancel={() => { dr.current = null }} onMouseEnter={() => { hov.current = true }} onMouseLeave={() => { hov.current = false }}>
      {items.map((s, k) => { let o = k - i; if (o > n / 2) o -= n; if (o < -n / 2) o += n; const a = Math.abs(o)
        return (<article key={s.name} className={'cf-card' + (o === 0 ? ' on' : '')} onClick={() => { if (swiped.current) return; o === 0 ? onPick(s) : go(o) }}
          style={{ transform: `translateX(calc(var(--cw) * ${(o * .62).toFixed(3)})) translateZ(${-a * 120}px) rotateY(${-Math.sign(o) * Math.min(a, 2) * 36}deg) scale(${(1 - .1 * a).toFixed(2)})`, opacity: a > 2 ? 0 : 1 - .3 * a, zIndex: 20 - a, pointerEvents: a > 2 ? 'none' : 'auto' }}>
          <div className="cf-img"><img src={s.img} alt={s.name + ' Granite'} loading="lazy" draggable="false" /><em>View</em></div>
          <div className="cf-meta"><small>{s.col} Granite</small><h3>{s.name}</h3><p>{s.note}</p></div>
        </article>) })}
      <button className="cf-btn prev" onClick={() => go(-1)} aria-label="previous">‹</button>
      <button className="cf-btn next" onClick={() => go(1)} aria-label="next">›</button>
    </div>
    <div className="cf-dots">{items.map((s, k) => <button key={s.name} className={k === i ? 'on' : ''} onClick={() => go(k - i)} aria-label={s.name} />)}</div>
  </div>)
}

export function Slider({ items, variant = 'flat' }) {
  const [i, setI] = useState(0)
  const [per, setPer] = useState(3)
  const act = useRef(0), hov = useRef(false), dr = useRef(null)
  useEffect(() => { const f = () => setPer(innerWidth < 640 ? 1 : innerWidth < 1000 ? 2 : 3); f(); addEventListener('resize', f); return () => removeEventListener('resize', f) }, [])
  const max = Math.max(items.length - per, 0)
  const go = d => { act.current = Date.now(); setI(x => (x + d > max ? 0 : x + d < 0 ? max : x + d)) }
  useEffect(() => { const t = setInterval(() => { if (!hov.current && Date.now() - act.current > 5000) setI(x => (x >= max ? 0 : x + 1)) }, 3300); return () => clearInterval(t) }, [max])
  useEffect(() => { setI(x => Math.min(x, max)) }, [max])
  const down = e => { dr.current = { x: e.clientX, y: e.clientY }; act.current = Date.now() }
  const up = e => { const d = dr.current; dr.current = null; if (!d) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - d.y)) go(dx < 0 ? 1 : -1) }
  const cur = i + Math.floor(per / 2)
  return (<div className="slw">
    <div className={'sl ' + variant} style={{ '--per': per }} onPointerDown={down} onPointerUp={up} onPointerCancel={() => { dr.current = null }} onMouseEnter={() => { hov.current = true }} onMouseLeave={() => { hov.current = false }}>
      <div className="sl-track" style={{ transform: `translateX(calc(${-i} * 100% / ${per}))` }}>
        {items.map((s, k) => <div key={s.t} className={'sl-slide' + (k === cur ? ' cur' : '')}>{s.node || <Tilt className="sl-tile" max={5} glare={false}><img src={s.src} alt={s.t} loading="lazy" draggable="false" /><span>{s.t}</span></Tilt>}</div>)}
      </div>
    </div>
    {max > 0 && <><button className="cf-btn prev" onClick={() => go(-1)} aria-label="previous">‹</button><button className="cf-btn next" onClick={() => go(1)} aria-label="next">›</button>
    <div className="cf-dots">{Array.from({ length: max + 1 }, (_, k) => <button key={k} className={k === i ? 'on' : ''} onClick={() => go(k - i)} aria-label={'slide ' + (k + 1)} />)}</div></>}
  </div>)
}

export function Tilt({ children, className = '', max = 9, glare = true, as: T = 'div', ...rest }) {
  const r = useRef(null)
  const mv = e => {
    const el = r.current; if (!el) return
    const b = el.getBoundingClientRect(); const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height
    el.style.setProperty('--rx', ((.5 - y) * max).toFixed(2) + 'deg'); el.style.setProperty('--ry', ((x - .5) * max).toFixed(2) + 'deg')
    el.style.setProperty('--gx', (x * 100).toFixed(1) + '%'); el.style.setProperty('--gy', (y * 100).toFixed(1) + '%')
  }
  const lv = () => { const el = r.current; if (!el) return; ['--rx', '--ry'].forEach(k => el.style.setProperty(k, '0deg')) }
  return <T ref={r} className={'tilt ' + className} onPointerMove={mv} onPointerLeave={lv} {...rest}>{children}{glare && <i className="glare" />}</T>
}

export function Ring({ items, onPick }) {
  const [rot, setRot] = useState(0); const drag = useRef(null); const hover = useRef(false)
  const n = items.length, step = 360 / n
  useEffect(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; let id; const f = () => { if (!hover.current && !drag.current) setRot(r => r - .12); id = requestAnimationFrame(f) }; id = requestAnimationFrame(f); return () => cancelAnimationFrame(id) }, [])
  const down = e => { drag.current = { x: e.clientX, r: rot, moved: 0 }; e.currentTarget.setPointerCapture?.(e.pointerId) }
  const move = e => { if (!drag.current) return; const dx = e.clientX - drag.current.x; drag.current.moved = Math.abs(dx); setRot(drag.current.r + dx * .35) }
  const up = () => { setTimeout(() => { drag.current = null }, 0) }
  return (
    <div className="ring-wrap" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onMouseEnter={() => hover.current = true} onMouseLeave={() => hover.current = false}>
      <div className="ring" style={{ transform: `translateZ(-360px) rotateY(${rot}deg)` }}>
        {items.map((s, i) => (
          <figure key={s.name} className="rcard" style={{ transform: `rotateY(${i * step}deg) translateZ(360px)` }} onClick={() => { if (!drag.current || drag.current.moved < 6) onPick(s) }}>
            <img src={s.img} alt={s.name + ' Granite'} draggable="false" /><figcaption><small>{s.col}</small>{s.name}</figcaption>
          </figure>))}
      </div>
      <p className="hint">Drag to rotate · Click a slab to view</p>
    </div>)
}

export function GraniteBg() {
  return (<><div className="gbg" /><svg className="veins" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M-20 620 C 260 540, 420 700, 700 520 S 1150 380, 1460 470" /><path d="M200 -10 C 330 180, 250 330, 520 430 S 900 560, 1010 820" /><path d="M900 -10 C 1000 150, 1250 160, 1300 330 S 1380 600, 1460 640" /></svg><div className="sheen" /></>)
}
export function Reach() {
  return (<section className="sec dark reach">
    <Reveal className="head"><p className="eyebrow">Global Reach</p><h2>Exporting Indian granite worldwide</h2></Reveal>
    <div className="reach-in"><div className="globe"><div className="g3">{[0, 1, 2, 3, 4, 5].map(i => <i key={i} style={{ transform: `rotateY(${i * 30}deg)` }} />)}<i className="eq" /><i className="eq" style={{ transform: 'rotateX(90deg) scale(.82) translateZ(78px)' }} /><i className="eq" style={{ transform: 'rotateX(90deg) scale(.82) translateZ(-78px)' }} /></div></div>
      <div><p>From block yard to container, we ship granite to builders, dealers and designers across continents &mdash; with export documentation, secure packing and port-ready loading handled for you.</p>
        <div className="chips">{markets.map((m, i) => <span key={m} style={{ animationDelay: i * 70 + 'ms' }}>{m}</span>)}</div></div></div>
  </section>)
}
export function Faq() {
  const [o, setO] = useState(0)
  return (<section className="sec faq"><Reveal className="head"><p className="eyebrow">FAQ</p><h2>Questions, answered</h2></Reveal>
    <div className="faqs">{faqs.map(([q, a], i) => <Reveal key={q} d={i * 80}><div className={'fq ' + (o === i ? 'open' : '')}><button onClick={() => setO(o === i ? -1 : i)}><span>{q}</span><i /></button><div className="fa"><p>{a}</p></div></div></Reveal>)}</div></section>)
}
export function CtaBand() {
  return (
    <section className="sec ctaband"><Reveal><Tilt className="fcta-in" max={3} glare={false}><div><p className="eyebrow">Work with us</p><h2>Let’s build something lasting together.</h2></div><div className="row"><A href="/contact" className="btn">Contact Us</A><A href="/#collection" className="btn ghost">View Collection</A></div></Tilt></Reveal></section>
  )
}
export function PageHero({ eyebrow, title, em, lead, crumb }) {
  const ref = useRef(null); const on = useInView(ref, { wait: 1900 })
  return (<section ref={ref} className={'phero' + (on ? ' on' : '')}><GraniteBg /><div className="phero-c"><p className="eyebrow fade1">{eyebrow}</p><h1 className="fade2">{title} <em>{em}</em></h1><p className="lead fade3">{lead}</p><p className="crumb fade4"><A href="/#home">Home</A> / {crumb}</p></div></section>)
}
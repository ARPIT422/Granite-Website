'use client'
import { useRef, useState, useEffect } from 'react'
import { A, useInView } from './ui'

const dust = Array.from({ length: 46 }, (_, i) => ({ l: ((i * 37) % 96) + 2, s: 2 + ((i * 7) % 8), d: 8 + ((i * 5) % 9), dl: -((i * 3) % 11), x: (((i * 13) % 9) - 4) * 24 }))

// Background motion (depth push-in, glint, haze, dust) is switched off for now. Set to true to bring it back.
const MOTION = false

export default function Hero() {
  const ref = useRef(null)
  const on = useInView(ref, { wait: 1900 })
  const [go, setGo] = useState(false)
  // Always start on the original photo. The other photos are fetched AND decoded first, so the cross-fades never hitch.
  useEffect(() => {
    let dead = false
    const load = u => new Promise(res => { const im = new Image(); im.src = u; (im.decode ? im.decode() : Promise.resolve()).then(res, res) })
    Promise.all(['/hero-1.jpg', '/hero-2.jpg'].map(load)).then(() => { if (!dead) requestAnimationFrame(() => setGo(true)) })
    return () => { dead = true }
  }, [])
  return (
    <section id="home" ref={ref} className={'hx' + (on ? ' on' : '') + (go ? ' go' : '')}>
      <div className="hx-cam" aria-hidden="true"><div className="hx-zoom"><div className="hx-bg" /><div className="hx-slide s1" /><div className="hx-slide s2" /></div>{MOTION && <div className="hx-fg"><div className="hx-fgimg" /><div className="hx-glint"><i /></div></div>}</div>
      {MOTION && <div className="hx-haze" aria-hidden="true" />}
      {MOTION && <div className="hx-sheen" aria-hidden="true" />}
      {MOTION && <div className="hx-dust" aria-hidden="true">{dust.map((d, i) => <i key={i} style={{ '--l': d.l + '%', '--s': d.s + 'px', '--d': d.d + 's', '--dl': d.dl + 's', '--x': d.x + 'px' }} />)}</div>}
      <div className="hx-card">
        <p className="hx-eyebrow fade1">Granite Manufacturer <i /> Exporter</p>
        <h1 className="fade2">Premium <em>Lakha Red</em> Granite</h1>
        <p className="hx-sub fade3">Strength. Durability. Timeless Elegance.</p>
        <span className="hx-rule fade3" aria-hidden="true" />
        <p className="hx-text fade3">Sourced directly from our own quarries and processed with precision, Lakha Red Granite is renowned for its rich red tone, uniform texture and long-lasting performance.</p>
        <div className="hx-row fade4">
          <A href="/#collection" className="hx-btn solid">View Collection <b aria-hidden="true">›</b></A>
          <A href="/infrastructure" className="hx-btn line">Our Infrastructure <b aria-hidden="true">›</b></A>
        </div>
      </div>
    </section>
  )
}

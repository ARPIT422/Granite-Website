'use client'
import { A } from './ui'

const dust = Array.from({ length: 46 }, (_, i) => ({ l: ((i * 37) % 96) + 2, s: 2 + ((i * 7) % 8), d: 8 + ((i * 5) % 9), dl: -((i * 3) % 11), x: (((i * 13) % 9) - 4) * 24 }))

export default function Hero() {
  return (
    <section id="home" className="hx">
      <div className="hx-cam" aria-hidden="true"><div className="hx-bg" /></div>
      <div className="hx-haze" aria-hidden="true" />
      <div className="hx-sheen" aria-hidden="true" />
      <div className="hx-dust" aria-hidden="true">{dust.map((d, i) => <i key={i} style={{ '--l': d.l + '%', '--s': d.s + 'px', '--d': d.d + 's', '--dl': d.dl + 's', '--x': d.x + 'px' }} />)}</div>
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

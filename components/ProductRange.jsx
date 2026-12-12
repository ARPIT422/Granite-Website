'use client'
import './ProductRange.css'
import { useEffect, useRef, useState } from 'react'
import { A } from './ui'
import bg from './range/bg.jpg'
import slab from './range/slab.webp'
import imgSlabs from './range/slabs.jpg'
import imgBlocks from './range/blocks.jpg'
import imgTiles from './range/tiles.jpg'
import imgCustom from './range/custom.jpg'

const I = {
  layers: <><path d="m12 3 9 5-9 5-9-5z" /><path d="m3 12.5 9 5 9-5" /><path d="m3 17 9 5 9-5" /></>,
  cube: <><path d="m12 2.8 8.2 4.4v9.6L12 21.2l-8.2-4.4V7.2z" /><path d="m3.8 7.2 8.2 4.4 8.2-4.4M12 11.6v9.6" /></>,
  expand: <><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /><path d="m4 4 5 5M20 4l-5 5M4 20l5-5M20 20l-5-5" /></>,
  arrow: <path d="M4 12h15M13 6l6 6-6 6" />,
}
const Ic = ({ n, size = 26, sw = 1.6 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{I[n]}</svg>
)

const items = [
  { t: 'Granite Slabs', d: 'Large, flawless slabs with rich colour and uniform texture.', img: imgSlabs.src, ic: 'layers' },
  { t: 'Granite Blocks', d: 'Quarry-fresh blocks ideal for cutting and large projects.', img: imgBlocks.src, ic: 'cube' },
  { t: 'Granite Tiles', d: 'Precisely cut tiles for elegant flooring and wall applications.', img: imgTiles.src, ic: 'layers' },
  { t: 'Custom Sizes', d: 'Tailored dimensions and finishes to suit your project.', img: imgCustom.src, ic: 'expand' },
]

export default function ProductRange() {
  const ref = useRef(null)
  const [on, setOn] = useState(false)

  // Replays the entrance animation every time the section scrolls back into view.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      const seen = e.intersectionRect.height
      if (e.intersectionRatio >= 0.35 || seen > innerHeight * 0.4) setOn(true)
      else if (e.intersectionRatio < 0.05) setOn(false)
    }, { threshold: [0, 0.05, 0.15, 0.25, 0.35, 0.5, 0.75, 1] })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const d = n => ({ '--d': n + 'ms' })
  return (
    <section id="collection" ref={ref} className={'prx' + (on ? ' on' : '')}>
      <i id="range" className="prx-anchor" aria-hidden="true" />
      <div className="prx-stage" style={{ backgroundImage: `url(${bg.src})` }}>
        <img className="prx-slab prx-a" style={d(0)} src={slab.src} alt="Polished Lakha Red granite slabs on a lit stone plinth" />
        <div className="prx-body">
          <div className="prx-head">
            <h2>
              <span className="ln"><span className="in" style={d(150)}>Explore Our <em>Lakha Red</em></span></span>
              <span className="ln"><span className="in" style={d(300)}>Granite Products</span></span>
            </h2>
            <p className="prx-lead prx-a" style={d(480)}>A complete range of Lakha Red Granite, processed with precision and available in multiple forms, sizes and finishes to suit diverse architectural needs.</p>
          </div>
          <div className="prx-grid">
            {items.map((x, k) => (
              <div key={x.t} className="prx-cell prx-a" style={d(620 + k * 120)}>
                <A href="/range" className="prx-card">
                  <span className="prx-img"><img src={x.img} alt={x.t} loading="lazy" /></span>
                  <span className="prx-txt">
                    <span className="prx-ic"><Ic n={x.ic} /></span>
                    <h3>{x.t}</h3>
                    <p>{x.d}</p>
                    <span className="prx-go" aria-hidden="true"><Ic n="arrow" size={20} sw={2} /></span>
                  </span>
                </A>
              </div>
            ))}
          </div>
          <div className="prx-cta prx-a" style={d(1150)}>
            <i className="l" /><A href="/range" className="prx-btn"><span>View More</span><Ic n="arrow" size={20} sw={2} /></A><i className="r" />
          </div>
        </div>
      </div>
    </section>
  )
}

import { useState, useEffect, useRef } from 'react'

const ADDRESS = 'Plot No. 00, Industrial Area, Your City, State, India' // TODO: replace with client's office address
const MAPQ = encodeURIComponent(ADDRESS)
const slides = [
  'https://www.regattagranitesindia.com/wp-content/uploads/2026/10/Kashmir-Gold-Granite-Countertop.webp',
  'https://www.regattagranitesindia.com/wp-content/uploads/2026/02/Projects.jpg',
  'https://indiagranite.com/images/gallery/exterior.jpg',
  'https://www.regattagranitesindia.com/wp-content/uploads/2026/01/Projects-3.jpg',
]
const RGU = 'https://www.regattagranitesindia.com/wp-content/uploads/'
const projects = [
  ['Project in Canada', RGU + '2026/02/Sustainability-in-Stone-Why-Indian-Granite-Tiles-Are-Gaining-Ground-in-the-U.S.-Green-Building-Sector-1.webp'],
  ['Project in UAE', RGU + '2026/02/Projects.jpg'], ['Project in Spain', RGU + '2026/01/Projects-3.jpg'], ['Project in India', RGU + '2026/01/Projects-2.jpg'],
  ['Kashmir Gold Countertop', RGU + '2026/10/Kashmir-Gold-Granite-Countertop.webp'], ['Elegant Green Quartzite', RGU + '2026/11/Elegant-Green-Quartzite-Desktop-Banner.webp'],
  ['Fusion Gold Granite', RGU + '2026/06/Fusion-Gold-Granite-Feature-image.webp'], ['Custom Tailored Projects', RGU + '2026/02/Tailored-Projects.webp'],
]
const hr = l => ({ About: '#/about', Infrastructure: '#/infrastructure', Contact: '#/contact', 'Product Range': '#range' }[l] || '#' + l.toLowerCase())
const values = [['gem', 'Our Mission', 'To deliver consistent, export-grade Indian granite — on time, on spec and at honest prices — so every project we touch stands for decades.'], ['check', 'Our Vision', 'To be the most trusted granite partner for builders, designers and importers around the world.'], ['ship', 'Our Values', 'Trust, transparency, superior quality and a hands-on approach from quarry to container.']]
const journey = [['01', 'Quarry Sourcing', 'Blocks hand-picked for colour, grain and soundness.'], ['02', 'Cutting', 'Gangsaw, multi-wire and bridge cutters shape every slab.'], ['03', 'Finishing', 'Polished, honed, leathered or flamed to specification.'], ['04', 'Quality Control', 'Thickness, flatness and shade checked batch by batch.'], ['05', 'Export', 'Crated, containerised and shipped to your port.']]
const markets = ['USA', 'Canada', 'United Kingdom', 'Europe', 'UAE', 'Australia', 'Russia', 'China', 'Latin America', 'Africa']
const faqs = [['What is your minimum order quantity?', 'Export orders typically ship as a full container load. Tell us your quantity and destination and we will advise the best option.'], ['How do you pack slabs for sea freight?', 'Slabs are bundled in sturdy wooden A-frames or crates with protective sheets between polished faces, strapped and wedged inside the container.'], ['Can I get samples before ordering?', 'Yes — we can courier physical samples and share photographs or a live video inspection of the exact slabs before dispatch.'], ['Do you offer custom sizes and finishes?', 'Yes. Custom dimensions, edge profiles and finishes — polished, honed, leathered, flamed — are available across the colour range.']]
const steps = [['01','Selection','Choose colour, finish and size from our catalogue.'],['02','Inspection','Blocks and slabs checked at the yard and after polishing.'],['03','Packing','Crates, A-frames and euro pallets for safe transit.'],['04','Delivery','Container loading and dispatch to your site or port.']]
const counts = [[25,'+','Years of Legacy'],[100,'+','Granite Varieties'],[60,'+','Countries Served'],[500,'+','Projects Delivered']]
const interests = ['Granite','Marble','Sandstone','Quartzite Slabs','Dealer / Distribution Inquiry','Export / Import Partnership']

const quick = ['Home', 'About', 'Collection', 'Product Range', 'Infrastructure', 'Projects', 'Contact']
const trust = [['gem', 'Premium Indian Granite', '100+ varieties, hand-picked blocks'], ['check', 'Quality Inspected', 'Checked at yard & after polishing'], ['box', 'Export-Grade Packing', 'Crates, A-frames & euro pallets'], ['ship', 'Container Loading', 'Dispatch to your site or port']]
const socials = [['fb', 'Facebook'], ['ig', 'Instagram'], ['li', 'LinkedIn'], ['yt', 'YouTube']]
const finishes = ['Polished', 'Honed', 'Leathered', 'Flamed']

function Reveal({ children, d = 0, className = '' }) {
  const r = useRef(null); const [on, setOn] = useState(false)
  useEffect(() => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); o.disconnect() } }, { threshold: .15 }); o.observe(r.current); return () => o.disconnect() }, [])
  return <div ref={r} className={'rv ' + (on ? 'in ' : '') + className} style={{ transitionDelay: d + 'ms' }}>{children}</div>
}
function Count({ to, suf }) {
  const r = useRef(null); const [n, setN] = useState(0)
  useEffect(() => { const o = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; o.disconnect(); const t0 = performance.now(); const f = t => { const p = Math.min((t - t0) / 1600, 1); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(f) }; requestAnimationFrame(f) }); o.observe(r.current); return () => o.disconnect() }, [to])
  return <b ref={r}>{n}{suf}</b>
}

const SG = 'https://www.stonegalleria.in/admin/images/product/'
const IG = 'https://indiagranite.com/images/gallery/'
const RG = 'https://www.regattagranitesindia.com/wp-content/uploads/'

const stones = [
  { name: 'Black Galaxy', col: 'Black', note: 'Deep black with golden-copper sparkle', img: SG + 'black-galaxy-granite.webp' },
  { name: 'Absolute Black', col: 'Black', note: 'Uniform, jet-black solid surface', img: SG + 'absolute-black-granite-thumbnail-350-350-20260926172518.webp' },
  { name: 'Pearl Black', col: 'Black', note: 'Black base with pearl-grey flecks', img: SG + 'pearl-black-granite.webp' },
  { name: 'P White', col: 'White', note: 'Clean white with fine grey grain', img: SG + 'p-white-granite.jpg' },
  { name: 'Jirawal White', col: 'White', note: 'Bright white, soft mineral veining', img: SG + 'jirawal-white-granite.webp' },
  { name: 'Royal Cream', col: 'Cream', note: 'Warm cream with gentle movement', img: SG + 'royal-cream-granite.jpeg' },
  { name: 'Chima Pink', col: 'Pink', note: 'Rosy tones with dark speckle', img: SG + 'chima-pink-granite.webp' },
  { name: 'Apple Green', col: 'Green', note: 'Distinct green base, bold pattern', img: SG + 'apple-green-granite.webp' },
]
const cols = ['All', 'Black', 'White', 'Cream', 'Pink', 'Green']

const range = [
  ['Rough Blocks', 'blockyard.jpg'], ['Slabs', 'slabyard.png'], ['Tiles', 'tiless.webp'],
  ['Monuments', 'monumentss.webp'], ['Kerb Stones', 'kerbs.jpg'], ['Gangsaw Slabs', 'gangsaw.png'],
]
const machines = [
  ['Mono-Wire Machine', 'monowire.jpg'], ['Bridge Cutting Machine', 'bridge.jpg'], ['Multi-Wire Machine', 'multiwire.png'],
  ['Gangsaw Machine', 'gangsaw.png'], ['Resin Line', 'resin.jpg'], ['Polishing Line', 'polishing.png'],
]
const facilities = [
  ['Block Yard', 'blockyard.jpg'], ['Slab Processing Unit', 'slabunitt.webp'], ['Quality Inspection', 'qualityy.webp'],
  ['Tile Packing & Container Loading', 'tiless.webp'], ['Slab Yard', 'slabyard.png'], ['Factory Exterior', 'exterior.jpg'],
]
const strengths = [
  ['01', 'Granite Production', 'Advanced machinery, strict quality control and custom finishes.'],
  ['02', 'Global Export', 'International shipping, export documentation and market presence.'],
  ['03', 'Innovation', 'Modern cutting technology and a wide variety of granite.'],
  ['04', 'Customer Care', 'Timely delivery, quality assurance and personal service.'],
]

function Coverflow({ items, onPick }) {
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

function useMedia(w) {
  const [m, setM] = useState(typeof innerWidth !== 'undefined' && innerWidth <= w)
  useEffect(() => { const f = () => setM(innerWidth <= w); f(); addEventListener('resize', f); return () => removeEventListener('resize', f) }, [w])
  return m
}
function Slider({ items, variant = 'flat' }) {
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

function Tilt({ children, className = '', max = 9, glare = true, as: T = 'div', ...rest }) {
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

function Ring({ items, onPick }) {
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

const Icon = ({ d, ...p }) => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>{d}</svg>
const I = {
  pin: <><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.6" /></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  ship: <><path d="M3 17l2 3h14l2-3" /><path d="M5 17V11h14v6M9 11V7h6v4M12 3v4" /></>,
  gem: <><path d="M6 3h12l4 6-10 12L2 9z" /><path d="M2 9h20M9 3l3 18 3-18" /></>,
  box: <><path d="M21 8l-9-5-9 5v8l9 5 9-5z" /><path d="M3 8l9 5 9-5M12 13v8" /></>,
  check: <><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></>,
  fb: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />,
  ig: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" /></>,
  li: <><path d="M6 9v10M6 5v.01M11 19V9m0 4a4 4 0 0 1 8 0v6" /></>,
  yt: <><rect x="2.5" y="5" width="19" height="14" rx="4" /><path d="m10 9 5 3-5 3z" /></>,
  wa: <><path d="M3 21l1.6-5A8.5 8.5 0 1 1 8 19.4z" /><path d="M9 9c0 3 3 6 6 6l1-2-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z" /></>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
}

function GraniteBg() {
  return (<><div className="gbg" /><svg className="veins" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M-20 620 C 260 540, 420 700, 700 520 S 1150 380, 1460 470" /><path d="M200 -10 C 330 180, 250 330, 520 430 S 900 560, 1010 820" /><path d="M900 -10 C 1000 150, 1250 160, 1300 330 S 1380 600, 1460 640" /></svg><div className="sheen" /></>)
}
function Reach() {
  return (<section className="sec dark reach">
    <Reveal className="head"><p className="eyebrow">Global Reach</p><h2>Exporting Indian granite worldwide</h2></Reveal>
    <div className="reach-in"><div className="globe"><div className="g3">{[0, 1, 2, 3, 4, 5].map(i => <i key={i} style={{ transform: `rotateY(${i * 30}deg)` }} />)}<i className="eq" /><i className="eq" style={{ transform: 'rotateX(90deg) scale(.82) translateZ(78px)' }} /><i className="eq" style={{ transform: 'rotateX(90deg) scale(.82) translateZ(-78px)' }} /></div></div>
      <div><p>From block yard to container, we ship granite to builders, dealers and designers across continents &mdash; with export documentation, secure packing and port-ready loading handled for you.</p>
        <div className="chips">{markets.map((m, i) => <span key={m} style={{ animationDelay: i * 70 + 'ms' }}>{m}</span>)}</div></div></div>
  </section>)
}
function Faq() {
  const [o, setO] = useState(0)
  return (<section className="sec faq"><Reveal className="head"><p className="eyebrow">FAQ</p><h2>Questions, answered</h2></Reveal>
    <div className="faqs">{faqs.map(([q, a], i) => <Reveal key={q} d={i * 80}><div className={'fq ' + (o === i ? 'open' : '')}><button onClick={() => setO(o === i ? -1 : i)}><span>{q}</span><i /></button><div className="fa"><p>{a}</p></div></div></Reveal>)}</div></section>)
}
const MD = 'https://indiagranite.com/images/media/'
const units = {
  processing: { heading: 'Precision from raw block to finished slab', nav: 'Processing Unit', title: 'Processing Unit', em: 'cut with precision.', img: IG + 'slabunitt.webp',
    lead: 'From raw block to finished slab — modern wire, bridge and gangsaw cutting backed by resin and polishing lines.',
    intro: ['Our processing unit turns quarried blocks into slabs, tiles, kerbs and cut-to-size products. A well-stocked block yard lets us match colour and grain across large orders, while advanced machines keep thickness and finish consistent from the first slab to the last.', 'Every stage — cutting, resin treatment, polishing and slab handling — is planned to give you flawless finishes and minimum wastage.'],
    points: [['gem', 'Block Yard', 'A large stock of blocks to choose from, matched for colour and pattern.'], ['check', 'Wire & Gangsaw Cutting', 'Mono-wire, multi-wire, multicutter and gangsaw machines for slabs of every thickness.'], ['box', 'Resin & Polishing Lines', 'Resin treatment and polishing deliver a mirror finish, honed or leathered as required.'], ['ship', 'Bridge Cutting', 'Precise cut-to-size tiles, kerb stones and project-specific articles.']],
    gallery: [['Mono-Wire Machine', 'monowire.jpg'], ['Bridge Cutting Machine', 'bridge.jpg'], ['Multi-Wire Machine', 'multiwire.png'], ['Gangsaw Machine', 'gangsaw.png'], ['Multicutter Processing Machine', 'multicutter.png'], ['Multiwire Close-up', 'closeup.png'], ['Resin Line Machine', 'resin.jpg'], ['Polishing Machine', 'polishing.png'], ['Kerb Stone Production', 'kerbs.jpg']] },
  packing: { heading: 'Packed to arrive in perfect condition', nav: 'Packing Unit', title: 'Packing Unit', em: 'safe to the last mile.', img: MD + 'img_75.webp',
    process: [['Crate Setup', 'Seaworthy wooden crates are built from solid eucalyptus wood — strong, flexible and safe for the stone packed inside.', 'Crate-Setup-Thumbnail.webp'], ['Crate Preparation', 'The inside of the crate is lined on every side with polythene and foam sheets to protect the edges of the stone.', 'Crate-Preparation-for-stone-packaging-Thumbnail.webp'], ['Placing the Stone', 'Tiles and slabs are placed systematically so the available space in the crate is used to the full.', 'Placing-the-natural-stone-products-in-the-crate-Thumbnail.webp'], ['Filling the Crate', 'Once the pattern is fixed, pieces are packed tightly. Any gaps are filled with foam sheets to protect the surfaces.', 'Filling-the-crate-with-natural-stone-tiles-Thumbnail.webp'], ['Securing the Crate', 'A foam sheet and a polythene sheet go over the top. Crates are treated and fumigated before dispatch.', 'Securing-the-crate-Thumbnail.webp'], ['Sealing the Crate', 'The lid is nailed down, wrapped in an outer polythene layer against sun, water and cold, and strapped on all sides.', 'Sealing-the-crate-Thumbnail.webp']],
    types: [['Wooden Crate Packaging', ['Ideal for slabs and tiles.', 'Heavy-duty, fumigated crates with export-grade wood.', 'Reinforced for shock absorption during shipping.']], ['Palletized Packaging', ['Common for cut-to-size tiles and small slabs.', 'Packed in cartons, placed on pallets, shrink-wrapped.', 'Forklift-friendly for easy movement.']], ['Bundle Packaging (A-Frame / L-Frame)', ['Slabs bundled vertically using steel/wooden frames.', 'Perfect for full-container loads (FCL).']], ['Customized Project Packing', ['Tailored packing for CNC cutouts, countertops, or fragile pieces.', 'Includes foam inserts, edge protectors, and dual-layer crates.']]],
    lead: 'Robust export packing engineered to protect every slab, tile and monument until it reaches your site.',
    intro: ['Reliable packing for a safe transit. Granite is hard, but it can still be damaged during loading, unloading and long road and sea journeys. Every piece is inspected for defects, cracks or chips, then packed to survive rough routes and arrive untouched.', 'We pack to your instructions — crates, A-frames, bundles or pallets — and manage container loading so your shipment arrives in perfect condition.'],
    points: [['box', 'Slabs', 'Bundled in sturdy wooden A-frames or crates, with protective sheets between polished faces.'], ['gem', 'Tiles', 'Bundled and wrapped to avoid scratches, then packed in strong crates or pallets.'], ['check', 'Monuments', 'Packed on euro pallets with edge protection and strapping.'], ['ship', 'Container Loading', 'Steel strapping and wooden wedges hold every pack steady inside the container.']],
    gallery: [['Tiles Packing & Container Loading', 'tiless.webp'], ['Monuments on Euro Pallets', 'monumentss.webp'], ['Slab Yard', 'slabyard.png'], ['Robust Packaging', null, MD + 'img_75.webp']] },
  quality: { heading: 'Quality you can verify at every stage', nav: 'Quality Control', title: 'Quality Control', em: 'checked at every step.', img: IG + 'qualityy.webp',
    lead: 'Inspection at the block, the slab and the pack — so what you approve is exactly what you receive.',
    intro: ['Quality is checked at every stage: blocks are selected for soundness and colour, slabs are inspected after polishing, and finished packs are verified before loading.', 'On request we share batch photographs and live video inspections of your exact slabs before dispatch, so there are no surprises on arrival.'],
    points: [['gem', 'Block Selection', 'Blocks screened for colour, grain, cracks and soundness before cutting.'], ['check', 'Slab Inspection', 'Thickness, flatness, polish and shade checked on every slab.'], ['box', 'Pre-Packing Check', 'Each piece inspected for defects, cracks or chips before it is packed.'], ['ship', 'Pre-Dispatch Proof', 'Batch photos and live video inspection before the container leaves.']],
    gallery: [['Quality Inspection', 'qualityy.webp'], ['Multiwire Close-up', 'closeup.png'], ['Slab Processing Unit', 'slabunitt.webp'], ['World Class Machinery', null, MD + 'img_73.webp']] },
}
const routeOf = h => { h = h || ''; if (h === '#/about') return 'about'; if (h === '#/infrastructure') return 'infrastructure'; if (h === '#/projects') return 'projects'; if (h === '#/range') return 'range'; if (h === '#/contact') return 'contact'; if (h.startsWith('#/infrastructure/') && units[h.slice(17)]) return h.slice(17); return 'home' }

function InfraPage({ k }) {
  const mob = useMedia(820)
  const u = units[k]
  const others = Object.keys(units).filter(x => x !== k)
  return (<>
    <section className="phero"><GraniteBg /><div className="phero-c"><p className="eyebrow fade1">Infrastructure</p><h1 className="fade2">{u.title}, <em>{u.em}</em></h1><p className="lead fade3">{u.lead}</p><p className="crumb fade4"><a href="#home">Home</a> / <a href="#/infrastructure">Infrastructure</a> / {u.nav}</p></div></section>
    <section className="sec story">
      <Reveal><Tilt className="story-img" max={7}><img src={u.img} alt={u.title} /></Tilt></Reveal>
      <div><Reveal><p className="eyebrow">{u.nav}</p><h2>{u.heading}</h2></Reveal>
        {u.intro.map((t, i) => <Reveal key={i} d={120 + i * 100}><p>{t}</p></Reveal>)}
        <Reveal d={340}><a href="#/contact" className="btn">Contact Us</a></Reveal></div>
    </section>
    {u.process && <section className="sec dark vals"><Reveal className="head"><p className="eyebrow">Our Process</p><h2>Our 6-step stone packaging process</h2></Reveal>
      <div className="pgrid">{u.process.map(([t, d, f], n) => <Reveal key={t} d={(n % 3) * 120}><Tilt className="pcard" max={8}><div className="pimg"><img src={'https://www.regattaexports.com/wp-content/uploads/2024/10/' + f} alt={t} loading="lazy" /><span>0{n + 1}</span></div><div className="pbody"><h3>{t}</h3><p>{d}</p></div></Tilt></Reveal>)}</div></section>}
    {u.types && <section className="sec types"><Reveal className="head"><p className="eyebrow">Packing Options</p><h2>Types Of Granite Packaging</h2><p className="sub2">We offer various packaging solutions tailored to each order — ensuring damage-free delivery and ease of handling.</p></Reveal>
      <div className="tgrid">{u.types.map(([t, b], n) => <Reveal key={t} d={(n % 2) * 140}><Tilt className="tcard" max={6}><span>0{n + 1}</span><h3>{t}</h3><ul>{b.map(x => <li key={x}>{x}</li>)}</ul></Tilt></Reveal>)}</div></section>}
    <section className="sec dark vals"><Reveal className="head"><p className="eyebrow">Key Highlights</p><h2>What sets our {u.nav.toLowerCase()} apart</h2></Reveal>
      <div className="vgrid four">{u.points.map(([i, t, d], n) => <Reveal key={t} d={n * 120}><Tilt className="vcard" max={10}><span className="ico"><Icon d={I[i]} width="26" height="26" /></span><h3>{t}</h3><p>{d}</p></Tilt></Reveal>)}</div></section>
    <section className="sec"><Reveal className="head"><p className="eyebrow">Gallery</p><h2>Inside our {u.nav.toLowerCase()}</h2></Reveal>
      {mob ? <Slider variant="flat" items={u.gallery.map(([t, f, full]) => ({ t, src: full || IG + f }))} /> : <div className="gal">{u.gallery.map(([t, f, full], i) => <Reveal key={t} d={(i % 3) * 120}><Tilt as="figure"><img src={full || IG + f} alt={t} loading="lazy" /><figcaption>{t}</figcaption></Tilt></Reveal>)}</div>}</section>
    <section className="sec dark vals"><Reveal className="head"><p className="eyebrow">Explore More</p><h2>Our other facilities</h2></Reveal>
      <div className="vgrid two">{others.map((x, n) => <Reveal key={x} d={n * 140}><a href={'#/infrastructure/' + x}><Tilt className="vcard link" max={8}><h3>{units[x].nav}</h3><p>{units[x].lead}</p><b>Explore →</b></Tilt></a></Reveal>)}</div></section>
  </>)
}

function CtaBand() {
  return (
    <section className="sec ctaband"><Reveal><Tilt className="fcta-in" max={3} glare={false}><div><p className="eyebrow">Work with us</p><h2>Let’s build something lasting together.</h2></div><div className="row"><a href="#/contact" className="btn">Contact Us</a><a href="#collection" className="btn ghost">View Collection</a></div></Tilt></Reveal></section>
  )
}
function PageHero({ eyebrow, title, em, lead, crumb }) {
  return (<section className="phero"><GraniteBg /><div className="phero-c"><p className="eyebrow fade1">{eyebrow}</p><h1 className="fade2">{title} <em>{em}</em></h1><p className="lead fade3">{lead}</p><p className="crumb fade4"><a href="#home">Home</a> / {crumb}</p></div></section>)
}
function InfraOverview() {
  return (<>
    <PageHero eyebrow="Infrastructure" title="Where precision" em="is made." lead="Modern cutting, polishing and packing lines, backed by a well-stocked block and slab yard." crumb="Infrastructure" />
    <section className="sec dark infra">
      <div className="unitlinks">{Object.keys(units).map((x, n) => <Reveal key={x} d={n * 120}><a href={'#/infrastructure/' + x}><Tilt className="ulink" max={9}><span>0{n + 1}</span><h3>{units[x].nav}</h3><p>{units[x].lead}</p><b>Explore →</b></Tilt></a></Reveal>)}</div>
      <h4 className="group">Machinery</h4>
      <div className="gal">{machines.map(([t, f], i) => <Reveal key={t} d={(i % 3) * 120}><Tilt as="figure"><img src={IG + f} alt={t} loading="lazy" /><figcaption>{t}</figcaption></Tilt></Reveal>)}</div>
      <h4 className="group">Operations &amp; Facilities</h4>
      <div className="gal">{facilities.map(([t, f], i) => <Reveal key={t} d={(i % 3) * 120}><Tilt as="figure"><img src={IG + f} alt={t} loading="lazy" /><figcaption>{t}</figcaption></Tilt></Reveal>)}</div>
    </section>
  </>)
}
function ProjectsPage() {
  return (<>
    <PageHero eyebrow="Our Work" title="Featured" em="projects." lead="A selection of granite and stone projects delivered across the world." crumb="Projects" />
    <section className="sec"><div className="mosaic p8">{projects.map(([t, src], i) => <Reveal key={t} d={(i % 4) * 120}><Tilt className="tile"><img src={src} alt={t} loading="lazy" /><span>{t}</span></Tilt></Reveal>)}</div></section>
  </>)
}
function ContactPage() {
  const [sent, setSent] = useState(false)
  return (<>
    <PageHero eyebrow="Contact Us" title="Get in touch," em="we’re here to help." lead="Share your requirement and our team will get back to you." crumb="Contact Us" />
    <section className="sec contact">
      <Reveal className="head"><p className="eyebrow">Contact Us</p><h2>Tell Us What You Need</h2><p className="sub2">We are here to assist you with every detail &mdash; big or small.</p></Reveal>
      <div className="cwrap">
        <Reveal><Tilt className="formtilt" max={2.5} glare={false}>{sent ? <div className="thanks"><h3>Thank you!</h3><p>Your message has been received. Our team will contact you shortly.</p></div> :
        <form onSubmit={e => { e.preventDefault(); setSent(true) }}>
          <label>Full Name *<input required placeholder="Your Full Name" /></label>
          <div className="f2"><label>Email Address *<input required type="email" placeholder="you@example.com" /></label>
          <label>Contact Number *<span className="ph91"><b>+91</b><input required placeholder="81234 56789" /></span></label></div>
          <label>Location: Country / City *<input required placeholder="Country / City" /></label>
          <fieldset><legend>I’m Interested In *</legend><div className="chk">{interests.map(x => <label key={x}><input type="checkbox" /> {x}</label>)}</div></fieldset>
          <label>Message / Requirements *<textarea required rows="4" /></label>
          <label className="agree"><input type="checkbox" required /> I agree to be contacted by MM Enterprises regarding my inquiry.</label>
          <button className="btn">Submit Request</button>
        </form>}</Tilt></Reveal>
        <Reveal d={150}><Tilt as="aside" max={4} className="asd">
          <div className="ai"><span className="ico"><Icon d={I.pin} /></span><div><small>Office Address</small><p>MM Enterprises<br />{ADDRESS}</p></div></div>
          <div className="ai"><span className="ico"><Icon d={I.phone} /></span><div><small>Phone</small><p><a href="tel:+910000000000">+91 00000 00000</a></p></div></div>
          <div className="ai"><span className="ico"><Icon d={I.mail} /></span><div><small>Email</small><p><a href="mailto:info@mmenterprises.in">info@mmenterprises.in</a></p></div></div>
          <div className="ai"><span className="ico"><Icon d={I.clock} /></span><div><small>Hours</small><p>Mon – Sat, 9:30 AM – 6:30 PM</p></div></div>
          <div className="ab"><span>Export enquiries answered within 24 hours</span><a className="btn small" target="_blank" rel="noreferrer" href={'https://www.google.com/maps/search/?api=1&query=' + MAPQ}>Open in Google Maps</a></div>
        </Tilt></Reveal>
      </div>
      <Reveal><div className="map"><iframe title="MM Enterprises location" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={'https://www.google.com/maps?q=' + MAPQ + '&output=embed'} /></div></Reveal>
    </section>
  </>)
}

function RangePage() {
  return (<>
    <PageHero eyebrow="What We Supply" title="Our Product" em="Range." lead="Blocks, slabs, tiles, monuments and kerb stones — cut, finished and packed to your specification." crumb="Product Range" />
    <section className="sec"><div className="mosaic">{range.map(([t, f], i) => <Reveal key={t} d={(i % 3) * 120}><Tilt className="tile"><img src={IG + f} alt={t} loading="lazy" /><span>{t}</span></Tilt></Reveal>)}</div></section>
  </>)
}
function AboutPage() {
  return (<>
    <section className="phero"><GraniteBg /><div className="phero-c"><p className="eyebrow fade1">About Us</p><h1 className="fade2">Our story, <em>set in stone.</em></h1><p className="lead fade3">MM Enterprises is a granite manufacturer and exporter built on quality, trust and long-term partnerships.</p><p className="crumb fade4"><a href="#home">Home</a> / About Us</p></div></section>
    <section className="sec story">
      <Reveal><Tilt className="story-img" max={7}><img src={RGU + '2026/02/Tailored-Projects.webp'} alt="Granite project" /></Tilt></Reveal>
      <div><Reveal><p className="eyebrow">Who We Are</p><h2>Crafting Indian granite for the world</h2></Reveal>
        <Reveal d={120}><p>MM Enterprises supplies natural granite for flooring, façades, kitchens, staircases and memorial work. From quarry selection to final loading, every stage is managed with care so that what leaves our yard is exactly what you approved.</p></Reveal>
        <Reveal d={220}><p>We work closely with each client &mdash; offering custom dimensions, edge profiles, finishes and combined product requirements &mdash; and back every shipment with careful inspection and export-grade packing.</p></Reveal>
        <Reveal d={320}><ul className="ticks"><li>100+ granite colours across South and North India</li><li>Blocks, gangsaw &amp; cutter slabs, tiles, countertops, monuments</li><li>In-house cutting, polishing and quality inspection</li><li>Secure packing and container loading</li></ul></Reveal></div>
    </section>
    <section className="sec dark vals"><Reveal className="head"><p className="eyebrow">What Drives Us</p><h2>Mission, vision &amp; values</h2></Reveal>
      <div className="vgrid">{values.map(([i, t, d], k) => <Reveal key={t} d={k * 140}><Tilt className="vcard" max={10}><span className="ico"><Icon d={I[i]} width="26" height="26" /></span><h3>{t}</h3><p>{d}</p></Tilt></Reveal>)}</div></section>
    <section className="sec"><Reveal className="head"><p className="eyebrow">Our Journey</p><h2>From quarry to your project</h2></Reveal>
      <div className="stp five">{journey.map(([n, t, d], i) => <Reveal key={n} d={i * 120}><div><span>{n}</span><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div></section>
    <div className="counts wide">{counts.map(([n, s, l], i) => <Reveal key={l} d={i * 120}><Tilt max={14} className="cnt"><Count to={n} suf={s} /><span>{l}</span></Tilt></Reveal>)}</div>
  </>)
}

export default function App() {
  const [c, setC] = useState('All')
  const mob = useMedia(820)
  const [open, setOpen] = useState(false)
  const [sel, setSel] = useState(null)
  const [slide, setSlide] = useState(0)
  const [ready, setReady] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [prog, setProg] = useState(0)
  const [sent, setSent] = useState(false)
  const [news, setNews] = useState(false)
  const [page, setPage] = useState(routeOf(location.hash))
  const pageRef = useRef(page); pageRef.current = page
  useEffect(() => {
    const click = e => { const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return; const h = a.getAttribute('href'); if (!h || h === '#') return
      if (h.startsWith('#/')) { e.preventDefault(); history.pushState(null, '', h); setPage(routeOf(h)); scrollTo({ top: 0, left: 0, behavior: 'instant' }); return }
      if (pageRef.current !== 'home') { e.preventDefault(); history.pushState(null, '', h); setPage('home'); setTimeout(() => document.getElementById(h.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 160) } }
    const pop = () => { setPage(routeOf(location.hash)); scrollTo({ top: 0, left: 0, behavior: 'instant' }) }
    document.addEventListener('click', click); addEventListener('popstate', pop)
    return () => { document.removeEventListener('click', click); removeEventListener('popstate', pop) }
  }, [])
  const heroRef = useRef(null)
  const list = stones.filter(s => c === 'All' || s.col === c)
  const go = () => setOpen(false)
  const heroMove = e => { const el = heroRef.current; if (!el) return; const b = el.getBoundingClientRect(); el.style.setProperty('--mx', ((e.clientX - b.left) / b.width - .5).toFixed(3)); el.style.setProperty('--my', ((e.clientY - b.top) / b.height - .5).toFixed(3)) }
  const pickFilter = x => { setC(x) }
  useEffect(() => { const t = setTimeout(() => setReady(true), 1500); const iv = 0
    const sc = () => { setScrolled(scrollY > 60); heroRef.current?.style.setProperty('--sy', Math.min(scrollY, 900))
      ; setProg(scrollY / (document.body.scrollHeight - innerHeight) * 100) }
    addEventListener('scroll', sc); return () => { clearTimeout(t); clearInterval(iv); removeEventListener('scroll', sc) } }, [])

  return (<>
    <div className={'loader ' + (ready ? 'done' : '')}><img src="/logo.png" alt="" /><i /></div>
    <div className="progress" style={{ width: prog + '%' }} />
    <header className={'nav ' + (scrolled ? 'sm' : '')}>
      <a href="#home"><img src="/logo.png" alt="MM Enterprises" className="logo" /></a>
      <nav className={open ? 'open' : ''}>
        {['Home', 'About', 'Collection', 'Product Range', 'Infrastructure', 'Projects'].map(l => l === 'Infrastructure'
          ? <div key={l} className="dd"><a onClick={go} href="#/infrastructure">{l}<i /></a><div className="ddm">{Object.keys(units).map(x => <a key={x} onClick={go} href={'#/infrastructure/' + x}>{units[x].nav}</a>)}</div></div>
          : <a key={l} onClick={go} href={hr(l)}>{l}</a>)}
        <a onClick={go} href="#/contact" className="btn small">Contact Us</a>
      </nav>
      <button className={'burger ' + (open ? 'on' : '')} onClick={() => setOpen(!open)} aria-label="menu"><span /><span /><span /></button>
    </header>

    <div key={page} className="page">{page === 'about' ? <AboutPage /> : page === 'infrastructure' ? <InfraOverview /> : page === 'range' ? <RangePage /> : page === 'projects' ? <ProjectsPage /> : page === 'contact' ? <ContactPage /> : units[page] ? <InfraPage k={page} /> : <>
    <section id="home" className="hero" ref={heroRef} onPointerMove={heroMove}>
      <GraniteBg />
      <div className="shade" />
      <div className="slabs" aria-hidden="true">
        <div className="slab s1"><b className="f front" style={{ backgroundImage: `url(${stones[0].img})` }} /><b className="f back" style={{ backgroundImage: `url(${stones[3].img})` }} /><b className="f left" /><b className="f right" /><b className="f top" /><b className="f bottom" /></div>
        <div className="slab s2"><b className="f front" style={{ backgroundImage: `url(${stones[5].img})` }} /><b className="f back" style={{ backgroundImage: `url(${stones[6].img})` }} /><b className="f left" /><b className="f right" /><b className="f top" /><b className="f bottom" /></div>
        <div className="slab s3"><b className="f front" style={{ backgroundImage: `url(${stones[7].img})` }} /><b className="f back" style={{ backgroundImage: `url(${stones[1].img})` }} /><b className="f left" /><b className="f right" /><b className="f top" /><b className="f bottom" /></div>
      </div>
      <div className="hero-c">
        <p className="eyebrow fade1">Granite Manufacturer · Exporter</p>
        <h1 className="fade2">Stone with <em>character.</em><br />Finished with precision.</h1>
        <p className="lead fade3">From quarry blocks to polished slabs, tiles and monuments &mdash; MM Enterprises brings Indian granite to projects across the world.</p>
        <div className="row fade4"><a href="#collection" className="btn">View Collection</a><a href="#/infrastructure" className="btn ghost">Our Infrastructure</a></div>
      </div>
      <span className="scroll" aria-hidden="true" />
    </section>

    <div className="marquee"><div>{[...stones, ...stones, ...stones].map((s, i) => <span key={i}>{s.name} Granite <u>◆</u></span>)}</div></div>

    <section id="about" className="sec about">
      <Reveal className="head"><p className="eyebrow">About Us</p><h2>Built on stone, trusted for quality</h2></Reveal>
      <div className="two"><Reveal><p>MM Enterprises supplies natural granite for flooring, façades, kitchens, staircases and memorial work. Every block is inspected at the yard, every slab is checked after polishing, and every container is packed to arrive in perfect condition.</p></Reveal>
      <Reveal d={150}><p>We offer Indian granite in a wide range of colours, with custom sizes, edge profiles and finishes &mdash; polished, honed, leathered, flamed &mdash; to match what your project needs.</p></Reveal></div>
      <Reveal><div className="more"><a href="#/about" className="btn">Read Our Full Story</a></div></Reveal>
      <div className="counts">{counts.map(([n, s, l], i) => <Reveal key={l} d={i * 120}><Tilt max={14} className="cnt"><Count to={n} suf={s} /><span>{l}</span></Tilt></Reveal>)}</div>
      <div className="strengths">{strengths.map(([n, t, d], i) => <Reveal key={n} d={i * 120}><Tilt className="card3d" max={12}><span>{n}</span><h3>{t}</h3><p>{d}</p></Tilt></Reveal>)}</div>
    </section>

    <section id="collection" className="sec dark">
      <Reveal className="head"><p className="eyebrow">The Collection</p><h2>Granite Catalogue</h2></Reveal>
      <p className="sub">Slabs · Tiles · Cut-to-size &nbsp;|&nbsp; Polished · Honed · Leathered · Flamed</p>
      <div className="ring-stage"><Ring items={stones} onPick={setSel} /></div>
      <div className="tabs">{cols.map(x => <button key={x} className={x === c ? 'on' : ''} onClick={() => setC(x)}>{x}</button>)}</div>
      <Coverflow key={c} items={list} onPick={setSel} />
    </section>

    <section id="range" className="sec">
      <Reveal className="head"><p className="eyebrow">What We Supply</p><h2>Our Product Range</h2></Reveal>
      {mob ? <Slider variant="lift" items={range.map(([t, f]) => ({ t, src: IG + f }))} />
        : <div className="mosaic">{range.map(([t, f], i) => <Reveal key={t} d={(i % 3) * 120}><Tilt className="tile"><img src={IG + f} alt={t} loading="lazy" /><span>{t}</span></Tilt></Reveal>)}</div>}
    </section>

    <section className="sec steps">
      <Reveal className="head"><p className="eyebrow">How We Work</p><h2>From Quarry to Container</h2></Reveal>
      {mob ? <Slider variant="flat" items={steps.map(([n, t, d]) => ({ t, node: <div className="stcard"><span>{n}</span><h3>{t}</h3><p>{d}</p></div> }))} />
        : <div className="stp">{steps.map(([n, t, d], i) => <Reveal key={n} d={i * 140}><div><span>{n}</span><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div>}
    </section>


    <Reach />

    <section id="projects" className="sec">
      <Reveal className="head"><p className="eyebrow">Our Work</p><h2>Featured Projects</h2></Reveal>
      <Slider variant="flat" items={projects.slice(0, 4).map(([t, src]) => ({ t, src }))} />
      <Reveal><div className="sl-more"><a href="#/projects" className="btn">View More Projects</a></div></Reveal>
    </section>

    <Faq />


    </>}</div>

    <footer className="foot">

      <div className="ftrust">{trust.map(([i, t, d]) => <div key={t}><span className="ico"><Icon d={I[i]} width="22" height="22" /></span><div><b>{t}</b><small>{d}</small></div></div>)}</div>

      <div className="fgrid">
        <div className="fbrand">
          <a href="#home" className="flogo"><img src="/logo.png" alt="MM Enterprises" /></a>
          <p>MM Enterprises is a granite manufacturer and exporter &mdash; supplying blocks, slabs, tiles, monuments and kerb stones to builders, dealers and designers worldwide.</p>
          <div className="soc">{socials.map(([i, n]) => <a key={n} href="#" aria-label={n} onClick={e => e.preventDefault()}><Icon d={I[i]} /></a>)}</div>
        </div>
        <div><h4>Quick Links</h4><ul>{quick.map(l => <li key={l}><a href={hr(l)}>{l}</a></li>)}</ul></div>
        <div><h4>Granite Colours</h4><ul>{cols.filter(x => x !== 'All').map(x => <li key={x}><a href="#collection" onClick={() => pickFilter(x)}>{x} Granite</a></li>)}</ul></div>
        <div><h4>Product Range</h4><ul>{range.map(([t]) => <li key={t}><a href="#range">{t}</a></li>)}</ul></div>
        <div className="fcontact"><h4>Get in Touch</h4>
          <ul>
            <li><Icon d={I.pin} /><span>{ADDRESS}</span></li>
            <li><Icon d={I.phone} /><a href="tel:+910000000000">+91 00000 00000</a></li>
            <li><Icon d={I.mail} /><a href="mailto:info@mmenterprises.in">info@mmenterprises.in</a></li>
            <li><Icon d={I.clock} /><span>Mon – Sat, 9:30 AM – 6:30 PM</span></li>
          </ul>
          <a href="#/contact" className="btn small fquote">Get a Quote</a>
          {news ? <p className="nok">Thank you &mdash; the catalogue will be sent shortly.</p> :
            <form className="nl" onSubmit={e => { e.preventDefault(); setNews(true) }}><label>Get our catalogue</label><div><input required type="email" placeholder="Your email address" aria-label="Email" /><button aria-label="Subscribe"><Icon d={I.arrow} /></button></div></form>}
        </div>
      </div>

      <div className="ffin"><span>Finishes</span>{finishes.map(f => <em key={f}>{f}</em>)}<span className="sep" /><span>Formats</span><em>Slabs</em><em>Tiles</em><em>Cut-to-size</em></div>

      <div className="fbar"><p>© {new Date().getFullYear()} MM Enterprises. All rights reserved.</p><p><a href="#" onClick={e => e.preventDefault()}>Privacy Policy</a><a href="#" onClick={e => e.preventDefault()}>Terms of Use</a><a href="#home">Back to top ↑</a></p></div>
    </footer>

    {sel && <div className="lb" onClick={() => setSel(null)}><div onClick={e => e.stopPropagation()}><img src={sel.img} alt={sel.name} /><div><small>{sel.col} Granite</small><h3>{sel.name}</h3><p>{sel.note}</p><p>Formats: Slabs · Tiles · Cut-to-size<br />Finishes: Polished · Honed · Leathered · Flamed</p><a href="#/contact" className="btn small" onClick={() => setSel(null)}>Enquire</a></div><button onClick={() => setSel(null)} aria-label="close">×</button></div></div>}
    <a className="wa" href="https://wa.me/910000000000" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24" width="30" height="30" fill="#fff" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg></a>
    <a className={'top ' + (scrolled ? 'on' : '')} href="#home" aria-label="top">↑</a>
  </>)
}

import { Reveal, Count, Tilt, GraniteBg, PageHero, Slider, A } from '../../components/ui'
import { Icon, I } from '../../components/icons'
import { IG, RGU, units, projects, machines, facilities, range, values, journey, counts } from '../../lib/data'
export const metadata = { title: 'MM Enterprises | About Us', description: 'A granite manufacturer and exporter built on quality, trust and long-term partnerships.' }

export default function Page() {
  return (<>
    <section className="phero"><GraniteBg /><div className="phero-c"><p className="eyebrow fade1">About Us</p><h1 className="fade2">Our story, <em>set in stone.</em></h1><p className="lead fade3">MM Enterprises is a granite manufacturer and exporter built on quality, trust and long-term partnerships.</p><p className="crumb fade4"><A href="/#home">Home</A> / About Us</p></div></section>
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

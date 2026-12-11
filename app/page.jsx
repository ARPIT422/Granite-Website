import Hero from '../components/Hero'
import Collection from '../components/Collection'
import { Reveal, Tilt, Count, Slider, Reach, Faq, A } from '../components/ui'
import { IG, stones, range, steps, counts, strengths, projects } from '../lib/data'

export default function Home() {
  return (<>
    <Hero />

    <div className="marquee"><div>{[...stones, ...stones, ...stones].map((s, i) => <span key={i}>{s.name} Granite <u>◆</u></span>)}</div></div>

    <section id="about" className="sec about">
      <Reveal className="head"><p className="eyebrow">About Us</p><h2>Built on stone, trusted for quality</h2></Reveal>
      <div className="two"><Reveal><p>MM Enterprises supplies natural granite for flooring, façades, kitchens, staircases and memorial work. Every block is inspected at the yard, every slab is checked after polishing, and every container is packed to arrive in perfect condition.</p></Reveal>
      <Reveal d={150}><p>We offer Indian granite in a wide range of colours, with custom sizes, edge profiles and finishes &mdash; polished, honed, leathered, flamed &mdash; to match what your project needs.</p></Reveal></div>
      <Reveal><div className="more"><A href="/about" className="btn">Read Our Full Story</A></div></Reveal>
      <div className="counts">{counts.map(([n, s, l], i) => <Reveal key={l} d={i * 120}><Tilt max={14} className="cnt"><Count to={n} suf={s} /><span>{l}</span></Tilt></Reveal>)}</div>
      <div className="strengths">{strengths.map(([n, t, d], i) => <Reveal key={n} d={i * 120}><Tilt className="card3d" max={12}><span>{n}</span><h3>{t}</h3><p>{d}</p></Tilt></Reveal>)}</div>
    </section>

    <Collection />

    <section id="range" className="sec">
      <Reveal className="head"><p className="eyebrow">What We Supply</p><h2>Our Product Range</h2></Reveal>
      <div className="only-mob"><Slider variant="lift" items={range.map(([t, f]) => ({ t, src: IG + f }))} /></div>
        <div className="mosaic only-desk">{range.map(([t, f], i) => <Reveal key={t} d={(i % 3) * 120}><Tilt className="tile"><img src={IG + f} alt={t} loading="lazy" /><span>{t}</span></Tilt></Reveal>)}</div>
    </section>

    <section className="sec steps">
      <Reveal className="head"><p className="eyebrow">How We Work</p><h2>From Quarry to Container</h2></Reveal>
      <div className="only-mob"><Slider variant="flat" items={steps.map(([n, t, d]) => ({ t, node: <div className="stcard"><span>{n}</span><h3>{t}</h3><p>{d}</p></div> }))} /></div>
        <div className="stp only-desk">{steps.map(([n, t, d], i) => <Reveal key={n} d={i * 140}><div><span>{n}</span><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div>
    </section>


    <Reach />

    <section id="projects" className="sec">
      <Reveal className="head"><p className="eyebrow">Our Work</p><h2>Featured Projects</h2></Reveal>
      <Slider variant="flat" items={projects.slice(0, 4).map(([t, src]) => ({ t, src }))} />
      <Reveal><div className="sl-more"><A href="/projects" className="btn">View More Projects</A></div></Reveal>
    </section>

    <Faq />
  </>)
}

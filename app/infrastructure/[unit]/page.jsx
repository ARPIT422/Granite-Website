import { notFound } from 'next/navigation'
import { Reveal, Count, Tilt, GraniteBg, PageHero, Slider, A } from '../../../components/ui'
import { Icon, I } from '../../../components/icons'
import { IG, RGU, units, projects, machines, facilities, range, values, journey, counts } from '../../../lib/data'

export function generateStaticParams() { return Object.keys(units).map(unit => ({ unit })) }
export function generateMetadata({ params }) { const u = units[params.unit]; return u ? { title: `MM Enterprises | ${u.nav}`, description: u.lead } : {} }
export default function InfraPage({ params }) {
  const k = params.unit
  if (!units[k]) notFound()
  const u = units[k]
  const others = Object.keys(units).filter(x => x !== k)
  return (<>
    <section className="phero"><GraniteBg /><div className="phero-c"><p className="eyebrow fade1">Infrastructure</p><h1 className="fade2">{u.title}, <em>{u.em}</em></h1><p className="lead fade3">{u.lead}</p><p className="crumb fade4"><A href="/#home">Home</A> / <A href="/infrastructure">Infrastructure</A> / {u.nav}</p></div></section>
    <section className="sec story">
      <Reveal><Tilt className="story-img" max={7}><img src={u.img} alt={u.title} /></Tilt></Reveal>
      <div><Reveal><p className="eyebrow">{u.nav}</p><h2>{u.heading}</h2></Reveal>
        {u.intro.map((t, i) => <Reveal key={i} d={120 + i * 100}><p>{t}</p></Reveal>)}
        <Reveal d={340}><A href="/contact" className="btn">Contact Us</A></Reveal></div>
    </section>
    {u.process && <section className="sec dark vals"><Reveal className="head"><p className="eyebrow">Our Process</p><h2>Our 6-step stone packaging process</h2></Reveal>
      <div className="pgrid">{u.process.map(([t, d, f], n) => <Reveal key={t} d={(n % 3) * 120}><Tilt className="pcard" max={8}><div className="pimg"><img src={'https://www.regattaexports.com/wp-content/uploads/2024/10/' + f} alt={t} loading="lazy" /><span>0{n + 1}</span></div><div className="pbody"><h3>{t}</h3><p>{d}</p></div></Tilt></Reveal>)}</div></section>}
    {u.types && <section className="sec types"><Reveal className="head"><p className="eyebrow">Packing Options</p><h2>Types Of Granite Packaging</h2><p className="sub2">We offer various packaging solutions tailored to each order — ensuring damage-free delivery and ease of handling.</p></Reveal>
      <div className="tgrid">{u.types.map(([t, b], n) => <Reveal key={t} d={(n % 2) * 140}><Tilt className="tcard" max={6}><span>0{n + 1}</span><h3>{t}</h3><ul>{b.map(x => <li key={x}>{x}</li>)}</ul></Tilt></Reveal>)}</div></section>}
    <section className="sec dark vals"><Reveal className="head"><p className="eyebrow">Key Highlights</p><h2>What sets our {u.nav.toLowerCase()} apart</h2></Reveal>
      <div className="vgrid four">{u.points.map(([i, t, d], n) => <Reveal key={t} d={n * 120}><Tilt className="vcard" max={10}><span className="ico"><Icon d={I[i]} width="26" height="26" /></span><h3>{t}</h3><p>{d}</p></Tilt></Reveal>)}</div></section>
    <section className="sec"><Reveal className="head"><p className="eyebrow">Gallery</p><h2>Inside our {u.nav.toLowerCase()}</h2></Reveal>
      <div className="only-mob"><Slider variant="flat" items={u.gallery.map(([t, f, full]) => ({ t, src: full || IG + f }))} /></div><div className="gal only-desk">{u.gallery.map(([t, f, full], i) => <Reveal key={t} d={(i % 3) * 120}><Tilt as="figure"><img src={full || IG + f} alt={t} loading="lazy" /><figcaption>{t}</figcaption></Tilt></Reveal>)}</div></section>
    <section className="sec dark vals"><Reveal className="head"><p className="eyebrow">Explore More</p><h2>Our other facilities</h2></Reveal>
      <div className="vgrid two">{others.map((x, n) => <Reveal key={x} d={n * 140}><A href={'/infrastructure/' + x}><Tilt className="vcard link" max={8}><h3>{units[x].nav}</h3><p>{units[x].lead}</p><b>Explore →</b></Tilt></A></Reveal>)}</div></section>
  </>)
}

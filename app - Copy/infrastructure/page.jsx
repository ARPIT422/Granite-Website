import { Reveal, Count, Tilt, Icon, I, GraniteBg, PageHero, Slider, A } from '../../components/ui'
import { IG, RGU, units, projects, machines, facilities, range, values, journey, counts } from '../../lib/data'
export const metadata = { title: 'MM Enterprises | Infrastructure', description: 'Modern cutting, polishing and packing lines backed by a well-stocked block and slab yard.' }

export default function Page() {
  return (<>
    <PageHero eyebrow="Infrastructure" title="Where precision" em="is made." lead="Modern cutting, polishing and packing lines, backed by a well-stocked block and slab yard." crumb="Infrastructure" />
    <section className="sec dark infra">
      <div className="unitlinks">{Object.keys(units).map((x, n) => <Reveal key={x} d={n * 120}><A href={'/infrastructure/' + x}><Tilt className="ulink" max={9}><span>0{n + 1}</span><h3>{units[x].nav}</h3><p>{units[x].lead}</p><b>Explore →</b></Tilt></A></Reveal>)}</div>
      <h4 className="group">Machinery</h4>
      <div className="gal">{machines.map(([t, f], i) => <Reveal key={t} d={(i % 3) * 120}><Tilt as="figure"><img src={IG + f} alt={t} loading="lazy" /><figcaption>{t}</figcaption></Tilt></Reveal>)}</div>
      <h4 className="group">Operations &amp; Facilities</h4>
      <div className="gal">{facilities.map(([t, f], i) => <Reveal key={t} d={(i % 3) * 120}><Tilt as="figure"><img src={IG + f} alt={t} loading="lazy" /><figcaption>{t}</figcaption></Tilt></Reveal>)}</div>
    </section>
  </>)
}
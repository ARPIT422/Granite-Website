import { Reveal, Count, Tilt, Icon, I, GraniteBg, PageHero, Slider, A } from '../../components/ui'
import { IG, RGU, units, projects, machines, facilities, range, values, journey, counts } from '../../lib/data'
export const metadata = { title: 'MM Enterprises | Projects', description: 'Granite and stone projects delivered across the world.' }

export default function Page() {
  return (<>
    <PageHero eyebrow="Our Work" title="Featured" em="projects." lead="A selection of granite and stone projects delivered across the world." crumb="Projects" />
    <section className="sec"><div className="mosaic p8">{projects.map(([t, src], i) => <Reveal key={t} d={(i % 4) * 120}><Tilt className="tile"><img src={src} alt={t} loading="lazy" /><span>{t}</span></Tilt></Reveal>)}</div></section>
  </>)
}
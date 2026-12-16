import { Reveal, Count, Tilt, Icon, I, GraniteBg, PageHero, Slider, A } from '../../components/ui'
import { IG, RGU, units, projects, machines, facilities, range, values, journey, counts } from '../../lib/data'
export const metadata = { title: 'MM Enterprises | Product Range', description: 'Blocks, slabs, tiles, monuments and kerb stones.' }

export default function Page() {
  return (<>
    <PageHero eyebrow="What We Supply" title="Our Product" em="Range." lead="Blocks, slabs, tiles, monuments and kerb stones — cut, finished and packed to your specification." crumb="Product Range" />
    <section className="sec"><div className="mosaic">{range.map(([t, f], i) => <Reveal key={t} d={(i % 3) * 120}><Tilt className="tile"><img src={IG + f} alt={t} loading="lazy" /><span>{t}</span></Tilt></Reveal>)}</div></section>
  </>)
}
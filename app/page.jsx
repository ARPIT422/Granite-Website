import Hero from '../components/Hero'
import ProductRange from '../components/ProductRange'
import AboutShowcase from '../components/AboutShowcase'
import ProjectsShowcase from '../components/ProjectsShowcase'
import { Reveal, Slider, Reach, A } from '../components/ui'
import { steps } from '../lib/data'

export default function Home() {
  return (<>
    <Hero />

    <AboutShowcase />

    <ProductRange />

    <section className="sec steps">
      <Reveal className="head"><p className="eyebrow">How We Work</p><h2>From Quarry to Container</h2></Reveal>
      <div className="only-mob"><Slider variant="flat" items={steps.map(([n, t, d]) => ({ t, node: <div className="stcard"><span>{n}</span><h3>{t}</h3><p>{d}</p></div> }))} /></div>
        <div className="stp only-desk">{steps.map(([n, t, d], i) => <Reveal key={n} d={i * 140}><div><span>{n}</span><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div>
    </section>


    <Reach />

    <ProjectsShowcase />
  </>)
}

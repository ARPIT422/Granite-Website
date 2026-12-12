import { A, Reveal } from './ui'

const items = [
  { t: 'India Gate Road', img: '/projects/india-gate-road.jpg', big: true },
  { t: 'India Parliament', img: '/projects/india-parliament.jpg' },
  { t: 'War Memorial', img: '/projects/war-memorial.jpg' },
  { t: 'Ram Mandir', img: '/projects/ram-mandir.jpg' },
  { t: 'Oman King House', img: '/projects/oman-king-house.jpg' },
]

export default function ProjectsShowcase() {
  return (
    <section id="projects" className="pj">
      <Reveal className="pj-head">
        <p className="pj-eye"><i />Our Work<i /></p>
        <h2>Landmarks Crafted in <em>Lakha Red</em></h2>
        <p className="pj-sub">Iconic projects finished with the strength, durability and timeless beauty of Lakha Red Granite.</p>
        <span className="pj-rule" aria-hidden="true" />
      </Reveal>
      <div className="pj-grid">
        {items.map((p, i) => (
          <Reveal key={p.t} d={i * 90} className={'pj-cell' + (p.big ? ' big' : '')}>
            <A href="/projects" className="pj-tile">
              <img src={p.img} alt={p.t + ' – Lakha Red Granite project'} loading="lazy" />
              <span className="pj-cap"><b>{p.t}</b><i aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></i></span>
            </A>
          </Reveal>
        ))}
      </div>
      <Reveal><div className="pj-more"><A href="/projects" className="pj-btn">View All Projects <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></A></div></Reveal>
    </section>
  )
}

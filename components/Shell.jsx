'use client'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { A } from './ui'
import Brand from './Brand'
import ScrollFx from './ScrollFx'
import { Icon, I } from './icons'
import { units, quick, socials, cols, range, ADDRESS } from '../lib/data'

const hr = l => ({ About: '/about', Infrastructure: '/infrastructure', Contact: '/contact', 'Product Range': '/#range' }[l] || '/#' + l.toLowerCase())

export default function Shell({ children }) {
  const [open, setOpen] = useState(false)
  const [ready, setReady] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [prog, setProg] = useState(0)
  const go = () => setOpen(false)
  const home = usePathname() === '/'
  useEffect(() => { document.body.classList.toggle('is-home', home); return () => document.body.classList.remove('is-home') }, [home])
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1500)
    const sc = () => { setScrolled(scrollY > 60); setProg(scrollY / Math.max(document.body.scrollHeight - innerHeight, 1) * 100) }
    sc(); addEventListener('scroll', sc, { passive: true }); return () => { clearTimeout(t); removeEventListener('scroll', sc) }
  }, [])
  return (<>
    <ScrollFx />
    <div className={'loader ' + (ready ? 'done' : '')}><Brand className="big" /><i /></div>
    <div className="progress" style={{ width: prog + '%' }} />
    <header className={'nav ' + (scrolled ? 'sm ' : '') + (home ? 'home' : '')}>
      <A href="/#home" className="navbrand"><Brand /></A>
      <nav className={open ? 'open' : ''}>
        {['Home', 'About', 'Collection', 'Product Range', 'Infrastructure', 'Projects'].map(l => l === 'Infrastructure'
          ? <div key={l} className="dd"><A onClick={go} href="/infrastructure">{l}<i /></A><div className="ddm">{Object.keys(units).map(x => <A key={x} onClick={go} href={'/infrastructure/' + x}>{units[x].nav}</A>)}</div></div>
          : <A key={l} onClick={go} href={hr(l)}>{l}</A>)}
        <A onClick={go} href="/contact" className="btn small">Contact Us</A>
      </nav>
      <button className={'burger ' + (open ? 'on' : '')} onClick={() => setOpen(!open)} aria-label="menu"><span /><span /><span /></button>
    </header>
    {children}
    <footer className="foot">
      <div className="fgrid">
        <div className="fbrand">
          <A href="/#home" className="flogo" aria-label="MM Enterprises – Lakha Red Granite"><i className="fdot" /><span><b>MM ENTERPRISES</b><em>LAKHA RED GRANITE</em></span></A>
          <p>A leading manufacturer and exporter of premium Lakha Red Granite, offering blocks, slabs, tiles, monuments and custom stone solutions to clients worldwide.</p>
          <div className="soc">{socials.map(([i, n]) => <A key={n} href="#" aria-label={n} onClick={e => e.preventDefault()}><Icon d={I[i]} /></A>)}</div>
        </div>
        <div><h4>Quick Links</h4><ul>{quick.map(l => <li key={l}><A href={l === 'Contact' ? '/contact' : hr(l)}>{l === 'About' ? 'About Us' : l}</A></li>)}</ul></div>
        <div><h4>Granite Colours</h4><ul>{cols.filter(x => x !== 'All').map(x => <li key={x}><A href={`/?col=${x}#collection`} onClick={() => dispatchEvent(new CustomEvent('setcol', { detail: x }))}>{x} Granite</A></li>)}</ul></div>
        <div><h4>Product Range</h4><ul>{range.map(([t]) => <li key={t}><A href="/#range">{t}</A></li>)}</ul></div>
        <div className="fcontact"><h4>Get in Touch</h4>
          <ul className="fbox">
            <li><span className="fi"><Icon d={I.pin} /></span><span>{ADDRESS}</span></li>
            <li><span className="fi"><Icon d={I.phone} /></span><A href="tel:+919929417407">+91 99294 17407</A></li>
            <li><span className="fi"><Icon d={I.mail} /></span><A href="mailto:info@mmenterprisesexport.com">info@mmenterprisesexport.com</A></li>
            <li><span className="fi"><Icon d={I.globe} /></span><A href="https://www.mmenterprisesexport.com" target="_blank" rel="noreferrer">www.mmenterprisesexport.com</A></li>
          </ul>
        </div>
      </div>
      <div className="fbar"><p>© {new Date().getFullYear()} MM Enterprises. All rights reserved.</p><p><A href="#" onClick={e => e.preventDefault()}>Privacy Policy</A><A href="#" onClick={e => e.preventDefault()}>Terms of Use</A><A href="/#home">Back to top ↑</A></p></div>
    </footer>
    <A className="wa" href="https://wa.me/919929417407" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24" width="30" height="30" fill="#fff" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg></A>
    <A className={'top ' + (scrolled ? 'on' : '')} href="/#home" aria-label="top">↑</A>
  </>)
}

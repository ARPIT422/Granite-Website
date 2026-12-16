'use client'
import { useState } from 'react'
import { Reveal, Tilt, PageHero, A } from './ui'
import { Icon, I } from './icons'
import { ADDRESS, MAPQ, interests } from '../lib/data'

export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const [err, setErr] = useState('')
  const submit = async e => {
    e.preventDefault(); setErr('')
    const fd = new FormData(e.currentTarget), body = {}
    fd.forEach((v, k) => { body[k] = k in body ? [].concat(body[k], v) : v })
    try { const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); const j = await r.json(); if (!r.ok || !j.ok) throw new Error(j.error || 'Something went wrong'); setSent(true) } catch (x) { setErr(x.message) }
  }
  return (<>
    <PageHero eyebrow="Contact Us" title="Get in touch," em="we’re here to help." lead="Share your requirement and our team will get back to you." crumb="Contact Us" />
    <section className="sec contact">
      <Reveal className="head"><p className="eyebrow">Contact Us</p><h2>Tell Us What You Need</h2><p className="sub2">We are here to assist you with every detail &mdash; big or small.</p></Reveal>
      <div className="cwrap">
        <Reveal><Tilt className="formtilt" max={2.5} glare={false}>{sent ? <div className="thanks"><h3>Thank you!</h3><p>Your message has been received. Our team will contact you shortly.</p></div> :
        <form onSubmit={submit}>
          <label>Full Name *<input name="name" required placeholder="Your Full Name" /></label>
          <div className="f2"><label>Email Address *<input name="email" required type="email" placeholder="you@example.com" /></label>
          <label>Contact Number *<span className="ph91"><b>+91</b><input name="phone" required placeholder="81234 56789" /></span></label></div>
          <label>Location: Country / City *<input name="location" required placeholder="Country / City" /></label>
          <fieldset><legend>I’m Interested In *</legend><div className="chk">{interests.map(x => <label key={x}><input type="checkbox" name="interests" value={x} /> {x}</label>)}</div></fieldset>
          <label>Message / Requirements *<textarea name="message" required rows="4" /></label>
          <label className="agree"><input type="checkbox" name="agree" value="yes" required /> I agree to be contacted by MM Enterprises regarding my inquiry.</label>
          {err && <p className="nok" role="alert">{err}</p>}
          <button className="btn">Submit Request</button>
        </form>}</Tilt></Reveal>
        <Reveal d={150}><Tilt as="aside" max={4} className="asd">
          <div className="ai"><span className="ico"><Icon d={I.pin} /></span><div><small>Office Address</small><p>MM Enterprises<br />{ADDRESS}</p></div></div>
          <div className="ai"><span className="ico"><Icon d={I.phone} /></span><div><small>Phone</small><p><A href="tel:+919929417407">+91 99294 17407</A></p></div></div>
          <div className="ai"><span className="ico"><Icon d={I.mail} /></span><div><small>Email</small><p><A href="mailto:info@mmenterprisesexport.com">info@mmenterprisesexport.com</A></p></div></div>
          <div className="ai"><span className="ico"><Icon d={I.clock} /></span><div><small>Hours</small><p>Mon – Sat, 9:30 AM – 6:30 PM</p></div></div>
          <div className="ab"><span>Export enquiries answered within 24 hours</span><A className="btn small" target="_blank" rel="noreferrer" href={'https://www.google.com/maps/search/?api=1&query=' + MAPQ}>Open in Google Maps</A></div>
        </Tilt></Reveal>
      </div>
      <Reveal><div className="map"><iframe title="MM Enterprises location" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={'https://www.google.com/maps?q=' + MAPQ + '&output=embed'} /></div></Reveal>
    </section>
  </>)
}

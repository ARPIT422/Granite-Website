'use client'
import { useState, useEffect } from 'react'
import { Reveal, Ring, Coverflow, A } from './ui'
import { stones, cols } from '../lib/data'

export default function Collection() {
  const [c, setC] = useState('All')
  const [sel, setSel] = useState(null)
  const list = stones.filter(s => c === 'All' || s.col === c)
  useEffect(() => {
    const q = new URLSearchParams(location.search).get('col'); if (q && cols.includes(q)) setC(q)
    const h = e => setC(e.detail); addEventListener('setcol', h); return () => removeEventListener('setcol', h)
  }, [])
  return (<>
    <section id="collection" className="sec dark">
      <Reveal className="head"><p className="eyebrow">The Collection</p><h2>Granite Catalogue</h2></Reveal>
      <p className="sub">Slabs · Tiles · Cut-to-size &nbsp;|&nbsp; Polished · Honed · Leathered · Flamed</p>
      <div className="ring-stage"><Ring items={stones} onPick={setSel} /></div>
      <div className="tabs">{cols.map(x => <button key={x} className={x === c ? 'on' : ''} onClick={() => setC(x)}>{x}</button>)}</div>
      <Coverflow key={c} items={list} onPick={setSel} />
    </section>
    {sel && <div className="lb" onClick={() => setSel(null)}><div onClick={e => e.stopPropagation()}><img src={sel.img} alt={sel.name} /><div><small>{sel.col} Granite</small><h3>{sel.name}</h3><p>{sel.note}</p><p>Formats: Slabs · Tiles · Cut-to-size<br />Finishes: Polished · Honed · Leathered · Flamed</p><A href="/contact" className="btn small" onClick={() => setSel(null)}>Enquire</A></div><button onClick={() => setSel(null)} aria-label="close">×</button></div></div>}
  </>)
}

'use client'
import './ScrollFx.css'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Text animation for every section that has no animation of its own:
// each time a section scrolls into view its text lines rise in one after another (and it replays on the next visit).
const TEXT = 'h1,h2,h3,h4,p,li,.btn,.eyebrow,figcaption'
const OWN = '.prx,.abx,.hx,.phero'            // sections with their own animation
const SKIP = '.rv,.slw,.cfw,.sl,.chips,.loader,.fx-skip' // already animated / sliders

export default function ScrollFx() {
  const path = usePathname()
  useEffect(() => {
    let io, timers = []
    const t0 = setTimeout(() => {
      const secs = [...document.querySelectorAll('.page section')].filter(s => !s.matches(OWN) && !s.closest(OWN))
      const state = new Map()
      secs.forEach(sec => {
        const els = [...sec.querySelectorAll(TEXT)].filter(el => !el.closest(SKIP))
        if (!els.length) return
        els.forEach((el, i) => { el.style.setProperty('--fxd', Math.min(i, 9) * 80 + 'ms'); el.classList.add('fx') })
        state.set(sec, { els, timer: 0 })
      })
      io = new IntersectionObserver(entries => entries.forEach(e => {
        const st = state.get(e.target); if (!st) return
        const seen = e.intersectionRatio >= 0.2 || e.intersectionRect.height > innerHeight * 0.3
        if (seen && !e.target.classList.contains('fx-in')) {
          e.target.classList.add('fx-in')
          clearTimeout(st.timer)
          st.timer = setTimeout(() => st.els.forEach(x => x.classList.remove('fx')), 1900) // release so hover styles work normally
        } else if (!seen && e.intersectionRatio < 0.03 && e.target.classList.contains('fx-in')) {
          clearTimeout(st.timer)
          st.els.forEach(x => x.classList.add('fx'))
          e.target.classList.remove('fx-in')
        }
      }), { threshold: [0, 0.03, 0.1, 0.2, 0.3, 0.5] })
      state.forEach((_, sec) => io.observe(sec))
    }, 60)
    return () => { clearTimeout(t0); io && io.disconnect(); timers.forEach(clearTimeout) }
  }, [path])
  return null
}

import fs from 'fs'
import path from 'path'

// Appends a JSON line to data/<file>. Works on a Node server (next start / VPS / Docker).
// On serverless hosts (e.g. Vercel) the filesystem is read-only: swap this for a database or email service.
export function save(file, rec) {
  const dir = path.join(process.cwd(), 'data')
  fs.mkdirSync(dir, { recursive: true })
  fs.appendFileSync(path.join(dir, file), JSON.stringify({ at: new Date().toISOString(), ...rec }) + '\n')
}

const hits = new Map() // simple in-memory rate limit: 8 posts / 10 min / IP
export function limited(ip) {
  const now = Date.now(), arr = (hits.get(ip) || []).filter(t => now - t < 600000)
  arr.push(now); hits.set(ip, arr); return arr.length > 8
}
export const clean = (v, n) => String(v == null ? '' : Array.isArray(v) ? v.join(', ') : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n)
export const okEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)

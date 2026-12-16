import { NextResponse } from 'next/server'
import { save, limited, clean, okEmail } from '../../../lib/store'

export async function POST(req) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'local'
  if (limited(ip)) return NextResponse.json({ ok: false, error: 'Too many requests' }, { status: 429 })
  let b; try { b = await req.json() } catch { b = {} }
  const r = { name: clean(b.name, 120), email: clean(b.email, 160), phone: clean(b.phone, 30), location: clean(b.location, 160), interests: clean(b.interests, 300), message: clean(b.message, 3000) }
  if (!(r.name && okEmail(r.email) && r.phone && r.location && r.message && b.agree)) return NextResponse.json({ ok: false, error: 'Please fill in all required fields.' }, { status: 400 })
  try { save('enquiries.jsonl', r) } catch (e) { console.error(e); return NextResponse.json({ ok: false, error: 'Could not save your request.' }, { status: 500 }) }
  return NextResponse.json({ ok: true })
}

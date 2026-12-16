import { NextResponse } from 'next/server'
import { save, limited, clean, okEmail } from '../../../lib/store'

export async function POST(req) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'local'
  if (limited(ip)) return NextResponse.json({ ok: false, error: 'Too many requests' }, { status: 429 })
  let b; try { b = await req.json() } catch { b = {} }
  const email = clean(b.email, 160)
  if (!okEmail(email)) return NextResponse.json({ ok: false, error: 'Invalid email' }, { status: 400 })
  try { save('catalogue-requests.jsonl', { email }) } catch (e) { console.error(e); return NextResponse.json({ ok: false }, { status: 500 }) }
  return NextResponse.json({ ok: true })
}

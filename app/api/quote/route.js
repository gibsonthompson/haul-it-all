// app/api/quote/route.js
// Public quote form endpoint. Saves the lead to haul_leads, uploads any photos
// to the public haul-lead-photos bucket, then texts the owner an alert.
// The lead is saved first; photo or SMS failures never lose the lead.

import { NextResponse } from 'next/server'
import { getAdmin } from '@/lib/supabase'
import { sendSMS, toE164US } from '@/lib/sms'
import { site } from '@/lib/site'
import { SERVICE_OPTIONS } from '@/lib/pipeline'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const BUCKET = 'haul-lead-photos'
const MAX_PHOTOS = 6
const MAX_BYTES = 8 * 1024 * 1024

// +16789942331 -> (678) 994-2331
const formatPhone = (e164) => {
  const d = String(e164 || '').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '')
  return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : e164
}

const clean = (v, max = 500) => String(v ?? '').trim().slice(0, max)

async function resolveOrgId(db) {
  if (process.env.HAUL_ORG_ID) return process.env.HAUL_ORG_ID
  const { data } = await db.from('haul_orgs').select('id').eq('name', site.name).limit(1).maybeSingle()
  if (data?.id) return data.id
  const { data: any } = await db.from('haul_orgs').select('id').order('created_at', { ascending: true }).limit(1).maybeSingle()
  return any?.id || null
}

export async function POST(req) {
  let fd
  try {
    fd = await req.formData()
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  }

  // Honeypot: real people never fill this hidden field. Pretend success.
  if (clean(fd.get('company'))) return NextResponse.json({ success: true })

  const name = clean(fd.get('name'), 120)
  const phoneRaw = clean(fd.get('phone'), 40)
  const location = clean(fd.get('location'), 120)
  const details = clean(fd.get('details'), 2000)
  const page = clean(fd.get('page'), 200)
  const serviceIn = clean(fd.get('service'), 60)
  const service_type = SERVICE_OPTIONS.includes(serviceIn) ? serviceIn : 'Not Sure'

  if (!name) return NextResponse.json({ error: 'Please add your name.' }, { status: 400 })
  if (phoneRaw.replace(/\D/g, '').length < 10) {
    return NextResponse.json({ error: 'Please add a valid phone number.' }, { status: 400 })
  }
  const phone = toE164US(phoneRaw) || phoneRaw

  let db
  try {
    db = getAdmin()
  } catch {
    return NextResponse.json({ error: 'Server not configured.' }, { status: 500 })
  }

  const org_id = await resolveOrgId(db)
  const zip = /^\d{5}$/.test(location) ? location : null

  const { data: lead, error } = await db
    .from('haul_leads')
    .insert({
      name,
      phone,
      city: location || null,
      address: zip,
      service_type,
      details: [details, page ? `Sent from ${page}` : ''].filter(Boolean).join('\n\n') || null,
      source: 'website',
      status: 'new',
      org_id,
    })
    .select('id')
    .single()

  if (error || !lead) {
    console.error('quote insert failed', error?.message)
    return NextResponse.json({ error: 'Sorry, we could not save your request.' }, { status: 500 })
  }

  // Photos (best effort)
  const files = fd.getAll('photos').filter((f) => f && typeof f === 'object' && f.size > 0).slice(0, MAX_PHOTOS)
  const urls = []
  for (const [i, f] of files.entries()) {
    if (f.size > MAX_BYTES || !String(f.type).startsWith('image/')) continue
    const ext = (f.name?.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 5) || 'jpg'
    const path = `${org_id || 'no-org'}/${lead.id}/${i + 1}.${ext}`
    const { error: upErr } = await db.storage
      .from(BUCKET)
      .upload(path, Buffer.from(await f.arrayBuffer()), { contentType: f.type, upsert: true })
    if (upErr) { console.error('photo upload failed', upErr.message); continue }
    urls.push(db.storage.from(BUCKET).getPublicUrl(path).data.publicUrl)
  }
  if (urls.length) await db.from('haul_leads').update({ photo_urls: urls }).eq('id', lead.id)

  // Owner alert (best effort)
  try {
    let to = []
    let q = db.from('haul_notification_recipients').select('phone').eq('enabled', true)
    if (org_id) q = q.eq('org_id', org_id)
    const { data: recips } = await q
    to = (recips || []).map((r) => r.phone).filter(Boolean)
    if (!to.length && process.env.HAUL_ALERT_TO) to = [process.env.HAUL_ALERT_TO]
    // Haul It All branded alert. Photo links open the photos directly.
    const lines = [`Haul It All: New ${service_type} Lead`, '', name, formatPhone(phone)]
    if (location) lines.push(`Area: ${location}`)
    if (details) lines.push(`"${details.slice(0, 160)}"`)
    // Branded links (served by app/p/[lead]/[n]) so the text shows choosehaulitall.com
    const photoLinks = urls.map((_, i) => `${site.url}/p/${lead.id}/${i + 1}`)
    if (photoLinks.length) lines.push('', photoLinks.length > 1 ? 'Photos:' : 'Photo:', ...photoLinks)
    const text = lines.join('\n')
    await Promise.all(to.map((n) => sendSMS(n, text)))
  } catch (e) {
    console.error('alert failed', e?.message)
  }

  return NextResponse.json({ success: true, id: lead.id })
}

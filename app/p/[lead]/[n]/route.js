// app/p/[lead]/[n]/route.js
// Branded photo links for lead texts: https://choosehaulitall.com/p/<lead id>/<photo #>
// Streams the photo from storage so the link (and the address bar) stays on
// the Haul It All domain. Never indexed.

import { getAdmin } from '@/lib/supabase'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const notFound = () => new Response('Photo not found', { status: 404, headers: { 'X-Robots-Tag': 'noindex' } })

export async function GET(_req, { params }) {
  const { lead, n } = await params
  const index = Number(n) - 1
  if (!UUID.test(lead) || !Number.isInteger(index) || index < 0 || index > 20) return notFound()

  let db
  try { db = getAdmin() } catch { return notFound() }

  const { data } = await db.from('haul_leads').select('photo_urls').eq('id', lead).maybeSingle()
  const src = data?.photo_urls?.[index]
  if (!src) return notFound()

  const res = await fetch(src)
  if (!res.ok || !res.body) return notFound()

  return new Response(res.body, {
    headers: {
      'Content-Type': res.headers.get('content-type') || 'image/jpeg',
      'Cache-Control': 'private, max-age=86400',
      'X-Robots-Tag': 'noindex',
    },
  })
}

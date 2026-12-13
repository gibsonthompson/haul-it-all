// lib/sms.js
// Server-only Telnyx SMS helper. Never throws: a missing key or a failed send
// returns { ok: false } so a lead is never lost because a text failed.

export function toE164US(raw) {
  const d = String(raw || '').replace(/\D/g, '')
  if (d.length === 10) return `+1${d}`
  if (d.length === 11 && d.startsWith('1')) return `+${d}`
  return null
}

export async function sendSMS(to, text) {
  const key = process.env.TELNYX_API_KEY
  const from = toE164US(process.env.HAUL_TELNYX_FROM)
  const dest = toE164US(to)
  if (!key || !from || !dest) return { ok: false, reason: 'not-configured' }
  try {
    const res = await fetch('https://api.telnyx.com/v2/messages', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: dest, text }),
    })
    if (!res.ok) return { ok: false, reason: `telnyx-${res.status}` }
    return { ok: true }
  } catch (e) {
    return { ok: false, reason: 'network' }
  }
}

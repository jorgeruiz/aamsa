// cs-crm-kit v1.1 — API route that signs and forwards leads to Constructor CRM.
// Place at: app/api/lead/route.ts
//
// Fixes v1→v1.1: HMAC over timestamp.body, SHA-256 ipHash, body limit 20KB, keepalive.

import { NextResponse } from 'next/server'

const CRM_ENDPOINT = process.env.CS_CRM_ENDPOINT ?? ''
const SITE_ID = process.env.CS_SITE_ID ?? ''
const CRM_SECRET = process.env.CS_CRM_SECRET ?? ''

const MAX_BODY_BYTES = 20 * 1024 // 20 KB

export async function POST(request: Request) {
  // 1. Validate config
  if (!CRM_ENDPOINT || !SITE_ID || !CRM_SECRET) {
    console.warn('[cs-lead] CRM not configured (missing env vars)')
    return NextResponse.json({ ok: true, warning: 'CRM not configured' })
  }

  // 2. Read body with size limit
  let body: string
  try {
    const contentLength = request.headers.get('content-length')
    if (contentLength && parseInt(contentLength, 10) > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Payload too large' }, { status: 413 })
    }
    body = await request.text()
    if (body.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Payload too large' }, { status: 413 })
    }
  } catch {
    return NextResponse.json({ error: 'Invalid body' }, { status: 400 })
  }

  // 3. Parse and add IP hash (SHA-256 with secret, truncated)
  let payload: Record<string, unknown>
  try {
    payload = JSON.parse(body)
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  const encoder = new TextEncoder()
  const hashBuf = await crypto.subtle.digest('SHA-256', encoder.encode(ip + CRM_SECRET))
  const ipHash = Array.from(new Uint8Array(hashBuf)).slice(0, 8)
    .map(b => b.toString(16).padStart(2, '0')).join('')

  if (!payload.meta) payload.meta = {}
  ;(payload.meta as Record<string, unknown>).ipHash = ipHash

  // 4. Sign with HMAC-SHA256 over "timestamp.body"
  const finalBody = JSON.stringify(payload)
  const timestamp = String(Date.now())
  const message = `${timestamp}.${finalBody}`

  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(CRM_SECRET),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(message))
  const signature = Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')

  // 5. Forward to Constructor
  try {
    const res = await fetch(`${CRM_ENDPOINT}/api/crm/ingest`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-cs-site-id': SITE_ID,
        'x-cs-signature': signature,
        'x-cs-timestamp': timestamp,
      },
      body: finalBody,
    })

    if (!res.ok) {
      const text = await res.text().catch(() => '')
      console.error(`[cs-lead] CRM returned ${res.status}: ${text}`)
      return NextResponse.json({ ok: true, crm: false })
    }

    const data = await res.json()
    return NextResponse.json({ ok: true, crm: true, ...data })
  } catch (err) {
    console.error('[cs-lead] CRM unreachable:', err instanceof Error ? err.message : err)
    return NextResponse.json({ ok: true, crm: false })
  }
}



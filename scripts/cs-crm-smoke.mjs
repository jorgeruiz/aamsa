#!/usr/bin/env node
// cs-crm-kit v1.1 — Smoke test: sends a test lead to Constructor CRM.
// Usage: CS_CRM_ENDPOINT=... CS_SITE_ID=... CS_CRM_SECRET=... node scripts/cs-crm-smoke.mjs
// Fixes v1→v1.1: HMAC over timestamp.body

const CRM_ENDPOINT = process.env.CS_CRM_ENDPOINT
const SITE_ID = process.env.CS_SITE_ID
const CRM_SECRET = process.env.CS_CRM_SECRET

if (!CRM_ENDPOINT || !SITE_ID || !CRM_SECRET) {
  console.error('Missing env vars: CS_CRM_ENDPOINT, CS_SITE_ID, CS_CRM_SECRET')
  process.exit(1)
}

const payload = JSON.stringify({
  channel: 'form',
  formId: 'smoke-test',
  contact: {
    name: 'Prueba CRM',
    email: 'test@smoke.local',
    phone: '8112345678',
  },
  message: 'Lead de prueba — ignorar',
  fields: { servicio: 'Test' },
  attribution: {
    firstTouch: { utm_source: 'smoke-test', landing: '/' },
    lastTouch: { utm_source: 'smoke-test', landing: '/' },
    page: '/',
  },
  meta: {
    userAgent: 'cs-crm-smoke/1.1',
    elapsedMs: 5000,
    test: true,
  },
})

const timestamp = String(Date.now())

async function sign(body, secret) {
  const encoder = new TextEncoder()
  const message = `${timestamp}.${body}`
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(message))
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

async function main() {
  console.log(`Sending smoke test to ${CRM_ENDPOINT}/api/crm/ingest`)
  console.log(`Site ID: ${SITE_ID}`)

  const signature = await sign(payload, CRM_SECRET)

  const res = await fetch(`${CRM_ENDPOINT}/api/crm/ingest`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-cs-site-id': SITE_ID,
      'x-cs-signature': signature,
      'x-cs-timestamp': timestamp,
    },
    body: payload,
  })

  const text = await res.text()
  console.log(`Status: ${res.status}`)

  try {
    const data = JSON.parse(text)
    console.log('Response:', JSON.stringify(data, null, 2))

    if (res.status === 201) {
      console.log('\n✅ Smoke test passed!')
      console.log(`   LeadEvent: ${data.leadEventId}`)
      console.log(`   Contact:   ${data.contactId ?? '(none — spam or click)'}`)
      console.log(`   Deal:      ${data.dealId ?? '(none)'}`)
      console.log(`   Is new:    ${data.isNew}`)
    } else {
      console.log('\n❌ Smoke test failed!')
    }
  } catch {
    console.log('Raw response:', text)
    console.log('\n❌ Smoke test failed!')
  }
}

main().catch((err) => {
  console.error('Fatal:', err.message)
  process.exit(1)
})



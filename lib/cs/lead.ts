// cs-crm-kit v1.1 — Send leads to Constructor CRM
// Fire-and-forget: if this fails, the form still works.
// Fixes v1→v1.1: honeypot param, keepalive: true, markFormStart.

import { getAttribution } from './attribution'

interface SendLeadInput {
  name?: string
  email?: string
  phone?: string
  company?: string
  message?: string
  formId?: string
  /** Value of the hidden honeypot input. If filled → spam. */
  honeypot?: string
  fields?: Record<string, string>
}

/**
 * Send a form submission to Constructor CRM.
 * Call this in your form's onSubmit handler AFTER your existing logic.
 * Fire-and-forget — it won't break the form if it fails.
 */
export function sendLead(input: SendLeadInput): void {
  try {
    const attribution = getAttribution()
    const startTime = (window as any).__cs_form_start

    const payload = {
      channel: 'form' as const,
      formId: input.formId,
      contact: {
        name: input.name,
        email: input.email,
        phone: input.phone,
        company: input.company,
      },
      message: input.message,
      fields: input.fields,
      attribution,
      meta: {
        userAgent: navigator.userAgent,
        elapsedMs: startTime ? Date.now() - startTime : undefined,
        honeypot: input.honeypot || undefined,
      },
    }

    // keepalive: true ensures the request completes even if the page navigates away
    fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {})

    // Push to dataLayer for GTM/GA4
    try {
      const dl = (window as any).dataLayer
      if (dl) {
        dl.push({
          event: 'cs_lead',
          cs_form_id: input.formId,
          cs_channel: 'form',
        })
      }
    } catch {}
  } catch {
    // Never break the form
  }
}

/**
 * Track a WhatsApp or phone click.
 * Call this in the onClick of wa.me or tel: links.
 */
export function trackClick(channel: 'whatsapp' | 'phone_click'): void {
  try {
    const attribution = getAttribution()

    fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        channel,
        contact: {},
        attribution,
      }),
      keepalive: true,
    }).catch(() => {})

    try {
      const dl = (window as any).dataLayer
      if (dl) dl.push({ event: 'cs_click', cs_channel: channel })
    } catch {}
  } catch {}
}

/**
 * Call this when a form mounts to track elapsed time (anti-spam).
 * Bots fill forms instantly; humans take at least 3 seconds.
 */
export function markFormStart(): void {
  try {
    (window as any).__cs_form_start = Date.now()
  } catch {}
}



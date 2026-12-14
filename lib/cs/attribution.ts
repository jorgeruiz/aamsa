// cs-crm-kit v1.1 — Attribution tracking (UTM, gclid, fbclid)
// Stores first touch (90-day cookie) and last touch (session cookie).
// Fixes v1→v1.1: ignores same-host referrer, only updates lastTouch on external traffic.

const FIRST_TOUCH_KEY = 'cs_ft'
const LAST_TOUCH_KEY = 'cs_lt'
const FIRST_TOUCH_DAYS = 90

export interface TouchPoint {
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_term?: string
  gclid?: string
  fbclid?: string
  landing?: string
  referrer?: string
  ts?: string
}

function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))
  return match ? decodeURIComponent(match[1]) : null
}

function setCookie(name: string, value: string, days?: number) {
  let cookie = `${name}=${encodeURIComponent(value)}; path=/; SameSite=Lax`
  if (days) {
    const expires = new Date(Date.now() + days * 86400000).toUTCString()
    cookie += `; expires=${expires}`
  }
  document.cookie = cookie
}

function isExternalReferrer(): boolean {
  if (!document.referrer) return false
  try {
    return new URL(document.referrer).host !== location.host
  } catch {
    return false
  }
}

function extractTouch(): TouchPoint | null {
  if (typeof window === 'undefined') return null
  const params = new URLSearchParams(window.location.search)
  const touch: TouchPoint = {}

  const utm_source = params.get('utm_source')
  const utm_medium = params.get('utm_medium')
  const utm_campaign = params.get('utm_campaign')
  const utm_term = params.get('utm_term')
  const gclid = params.get('gclid')
  const fbclid = params.get('fbclid')

  if (utm_source) touch.utm_source = utm_source
  if (utm_medium) touch.utm_medium = utm_medium
  if (utm_campaign) touch.utm_campaign = utm_campaign
  if (utm_term) touch.utm_term = utm_term
  if (gclid) touch.gclid = gclid
  if (fbclid) touch.fbclid = fbclid

  const hasAttribution = Object.keys(touch).length > 0
  const hasExternalRef = isExternalReferrer()

  // Only save if there's attribution OR external referrer
  if (!hasAttribution && !hasExternalRef) return null

  touch.landing = window.location.pathname
  if (hasExternalRef) touch.referrer = document.referrer
  touch.ts = new Date().toISOString()

  return touch
}

/** Call once on page load to capture attribution. */
export function captureAttribution() {
  const touch = extractTouch()
  if (!touch) return

  // First touch: only set if not exists
  if (!getCookie(FIRST_TOUCH_KEY)) {
    setCookie(FIRST_TOUCH_KEY, JSON.stringify(touch), FIRST_TOUCH_DAYS)
  }

  // Last touch: always overwrite (session cookie)
  setCookie(LAST_TOUCH_KEY, JSON.stringify(touch))
}

/** Read current attribution for sendLead(). */
export function getAttribution(): {
  firstTouch: TouchPoint
  lastTouch: TouchPoint
  page: string
  ga_client_id?: string
} {
  let firstTouch: TouchPoint = {}
  let lastTouch: TouchPoint = {}

  try {
    const ft = getCookie(FIRST_TOUCH_KEY)
    if (ft) firstTouch = JSON.parse(ft)
  } catch {}

  try {
    const lt = getCookie(LAST_TOUCH_KEY)
    if (lt) lastTouch = JSON.parse(lt)
  } catch {}

  let ga_client_id: string | undefined
  try {
    const gaCookie = getCookie('_ga')
    if (gaCookie) ga_client_id = gaCookie.split('.').slice(2).join('.')
  } catch {}

  return {
    firstTouch,
    lastTouch,
    page: typeof window !== 'undefined' ? window.location.pathname : '',
    ga_client_id,
  }
}



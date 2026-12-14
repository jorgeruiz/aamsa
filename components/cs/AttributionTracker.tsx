// cs-crm-kit v1 — Drop this in your layout to capture attribution on every page load.
'use client'

import { useEffect } from 'react'
import { captureAttribution } from '@/lib/cs/attribution'

export function AttributionTracker() {
  useEffect(() => {
    captureAttribution()
  }, [])
  return null
}



'use client'
import { usePromotedListingsEnabled } from './usePromotedListingsEnabled'

/**
 * Wraps a "buy promoted position" CTA block so it can be pulled from view
 * across the seller panel (dashboard, listings, subscription) from a single
 * PostHog flag, without touching each page's markup beyond this wrapper.
 */
export default function PromotedListingsGate({ children }: { children: React.ReactNode }) {
  const enabled = usePromotedListingsEnabled()
  if (!enabled) return null
  return <>{children}</>
}

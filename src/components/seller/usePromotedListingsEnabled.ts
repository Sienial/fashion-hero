'use client'
import { useFeatureFlagEnabled } from 'posthog-js/react'

export const PROMOTED_LISTINGS_FLAG_KEY = 'promoted-listings-enabled'

/**
 * Kill-switch for the "buy a promoted listing position" upsell CTAs across
 * the seller panel. Defaults to false (hidden) — no PostHog setup required
 * to keep it off; create and enable this flag in PostHog to bring it back.
 */
export function usePromotedListingsEnabled(): boolean {
  return useFeatureFlagEnabled(PROMOTED_LISTINGS_FLAG_KEY, false)
}

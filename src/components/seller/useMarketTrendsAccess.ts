'use client'
import { useFeatureFlagVariantKey } from 'posthog-js/react'

export const MARKET_TRENDS_FLAG_KEY = 'market-trends'
const ACCESS_VARIANT = 'test'

/**
 * Gates the "Trendy rynkowe" feature behind the `market-trends` PostHog
 * experiment flag (variants: control / test). `loading` is true until the
 * flag has been fetched — callers should render nothing/a neutral state
 * then, rather than flashing the blocked screen for test-group sellers.
 */
export function useMarketTrendsAccess() {
  const variant = useFeatureFlagVariantKey(MARKET_TRENDS_FLAG_KEY)
  return {
    loading: variant === undefined,
    hasAccess: variant === ACCESS_VARIANT,
  }
}

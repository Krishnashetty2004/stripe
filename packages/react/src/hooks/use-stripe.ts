'use client'

import { useStripeKitContext } from '../provider.js'

export interface UseStripeResult {
  /**
   * Stripe publishable key
   */
  publishableKey: string

  /**
   * Whether Stripe.js is loading
   */
  isLoading: boolean

  /**
   * API base URL for server actions
   */
  apiBaseUrl: string | undefined
}

/**
 * Hook to access Stripe Kit context
 */
export function useStripe(): UseStripeResult {
  const { publishableKey, isLoading, apiBaseUrl } = useStripeKitContext()

  return {
    publishableKey,
    isLoading,
    apiBaseUrl,
  }
}

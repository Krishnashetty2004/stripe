'use client'

import { useCallback, useState } from 'react'
import {
  type CheckoutResult,
  type CreateCheckoutOptions,
  useStripeKitContext,
} from '../provider.js'

export interface UseCheckoutResult {
  /**
   * Create a checkout session and redirect
   */
  checkout: (options: CreateCheckoutOptions) => Promise<void>

  /**
   * Create a checkout session without redirecting
   */
  createSession: (options: CreateCheckoutOptions) => Promise<CheckoutResult>

  /**
   * Whether a checkout is in progress
   */
  isLoading: boolean

  /**
   * Error if checkout failed
   */
  error: Error | null

  /**
   * Clear the error state
   */
  clearError: () => void
}

/**
 * Hook for creating Stripe checkout sessions
 */
export function useCheckout(): UseCheckoutResult {
  const { createCheckoutSession, stripe } = useStripeKitContext()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const createSession = useCallback(
    async (options: CreateCheckoutOptions): Promise<CheckoutResult> => {
      setIsLoading(true)
      setError(null)

      try {
        const result = await createCheckoutSession(options)
        return result
      } catch (err) {
        const error = err instanceof Error ? err : new Error('Checkout failed')
        setError(error)
        throw error
      } finally {
        setIsLoading(false)
      }
    },
    [createCheckoutSession]
  )

  const checkout = useCallback(
    async (options: CreateCheckoutOptions): Promise<void> => {
      const result = await createSession(options)

      // Redirect to checkout
      if (result.url) {
        window.location.href = result.url
      } else if (stripe && result.sessionId) {
        // Use Stripe.js redirect if available
        const { error } = await stripe.redirectToCheckout({
          sessionId: result.sessionId,
        })
        if (error) {
          throw new Error(error.message)
        }
      }
    },
    [createSession, stripe]
  )

  const clearError = useCallback(() => {
    setError(null)
  }, [])

  return {
    checkout,
    createSession,
    isLoading,
    error,
    clearError,
  }
}

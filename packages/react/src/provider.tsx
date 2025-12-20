'use client'

import type { Stripe } from '@stripe/stripe-js'
import { type ReactNode, createContext, useCallback, useContext, useMemo } from 'react'

export interface StripeKitContextValue {
  /**
   * Stripe publishable key
   */
  publishableKey: string

  /**
   * Stripe.js instance (if loaded)
   */
  stripe: Stripe | null

  /**
   * Whether Stripe.js is loading
   */
  isLoading: boolean

  /**
   * API base URL for server actions
   */
  apiBaseUrl?: string

  /**
   * Create a checkout session
   */
  createCheckoutSession: (options: CreateCheckoutOptions) => Promise<CheckoutResult>

  /**
   * Redirect to customer portal
   */
  redirectToPortal: (options?: PortalOptions) => Promise<void>
}

export interface CreateCheckoutOptions {
  priceId?: string
  priceIds?: string[]
  mode?: 'payment' | 'subscription' | 'setup'
  successUrl?: string
  cancelUrl?: string
  customerId?: string
  customerEmail?: string
  metadata?: Record<string, string>
}

export interface CheckoutResult {
  sessionId: string
  url: string
}

export interface PortalOptions {
  returnUrl?: string
  customerId?: string
}

export interface StripeKitProviderProps {
  /**
   * Stripe publishable key
   */
  publishableKey: string

  /**
   * Children to render
   */
  children: ReactNode

  /**
   * API base URL for server actions
   * @default '/api/stripe'
   */
  apiBaseUrl?: string

  /**
   * Stripe.js instance (optional, will be loaded if not provided)
   */
  stripe?: Stripe | null

  /**
   * Callback when checkout is successful
   */
  onCheckoutSuccess?: (sessionId: string) => void

  /**
   * Callback when checkout fails
   */
  onCheckoutError?: (error: Error) => void
}

const StripeKitContext = createContext<StripeKitContextValue | null>(null)

export function useStripeKitContext(): StripeKitContextValue {
  const context = useContext(StripeKitContext)
  if (!context) {
    throw new Error('useStripeKitContext must be used within a StripeKitProvider')
  }
  return context
}

export function StripeKitProvider({
  publishableKey,
  children,
  apiBaseUrl = '/api/stripe',
  stripe = null,
  onCheckoutSuccess,
  onCheckoutError,
}: StripeKitProviderProps) {
  const createCheckoutSession = useCallback(
    async (options: CreateCheckoutOptions): Promise<CheckoutResult> => {
      try {
        const response = await fetch(`${apiBaseUrl}/checkout`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            priceId: options.priceId,
            priceIds: options.priceIds,
            mode: options.mode ?? 'subscription',
            successUrl: options.successUrl ?? `${window.location.origin}/success`,
            cancelUrl: options.cancelUrl ?? window.location.href,
            customerId: options.customerId,
            customerEmail: options.customerEmail,
            metadata: options.metadata,
          }),
        })

        if (!response.ok) {
          const error = await response.json()
          throw new Error(error.message ?? 'Failed to create checkout session')
        }

        const result = await response.json()
        onCheckoutSuccess?.(result.sessionId)
        return result
      } catch (error) {
        const err = error instanceof Error ? error : new Error('Unknown error')
        onCheckoutError?.(err)
        throw err
      }
    },
    [apiBaseUrl, onCheckoutSuccess, onCheckoutError]
  )

  const redirectToPortal = useCallback(
    async (options?: PortalOptions): Promise<void> => {
      const response = await fetch(`${apiBaseUrl}/portal`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          returnUrl: options?.returnUrl ?? window.location.href,
          customerId: options?.customerId,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message ?? 'Failed to create portal session')
      }

      const { url } = await response.json()
      window.location.href = url
    },
    [apiBaseUrl]
  )

  const value = useMemo<StripeKitContextValue>(
    () => ({
      publishableKey,
      stripe,
      isLoading: false,
      apiBaseUrl,
      createCheckoutSession,
      redirectToPortal,
    }),
    [publishableKey, stripe, apiBaseUrl, createCheckoutSession, redirectToPortal]
  )

  return <StripeKitContext.Provider value={value}>{children}</StripeKitContext.Provider>
}

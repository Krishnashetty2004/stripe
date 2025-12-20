'use client'

import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { useCheckout } from '../hooks/use-checkout.js'

export interface CheckoutButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> {
  /**
   * Price ID to checkout
   */
  priceId: string

  /**
   * Checkout mode
   * @default 'subscription'
   */
  mode?: 'payment' | 'subscription' | 'setup'

  /**
   * Success URL after checkout
   */
  successUrl?: string

  /**
   * Cancel URL if checkout is abandoned
   */
  cancelUrl?: string

  /**
   * Customer ID (if known)
   */
  customerId?: string

  /**
   * Customer email (for new customers)
   */
  customerEmail?: string

  /**
   * Metadata to attach to the checkout session
   */
  metadata?: Record<string, string>

  /**
   * Button content
   */
  children?: ReactNode

  /**
   * Loading state content
   * @default 'Loading...'
   */
  loadingText?: ReactNode

  /**
   * Callback when checkout starts
   */
  onCheckoutStart?: () => void

  /**
   * Callback when checkout completes
   */
  onCheckoutComplete?: (sessionId: string) => void

  /**
   * Callback when checkout fails
   */
  onCheckoutError?: (error: Error) => void
}

/**
 * Button component that initiates a Stripe checkout session
 */
export function CheckoutButton({
  priceId,
  mode = 'subscription',
  successUrl,
  cancelUrl,
  customerId,
  customerEmail,
  metadata,
  children = 'Subscribe',
  loadingText = 'Loading...',
  disabled,
  onCheckoutStart,
  onCheckoutComplete,
  onCheckoutError,
  ...props
}: CheckoutButtonProps) {
  const { checkout, isLoading } = useCheckout()

  const handleClick = async () => {
    onCheckoutStart?.()

    try {
      await checkout({
        priceId,
        mode,
        successUrl,
        cancelUrl,
        customerId,
        customerEmail,
        metadata,
      })
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Checkout failed')
      onCheckoutError?.(error)
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      {...props}
    >
      {isLoading ? loadingText : children}
    </button>
  )
}

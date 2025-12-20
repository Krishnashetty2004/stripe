import type { StripeKit } from '@plutaslabs/stripe-kit'
import type { CheckoutSessionOptions } from '@plutaslabs/stripe-kit-types'
/// <reference types="next" />
import { redirect } from 'next/navigation'

/**
 * Create a server action for checkout
 */
export function createCheckoutAction(stripe: StripeKit) {
  return async function checkoutAction(options: CheckoutSessionOptions) {
    'use server'

    const session = await stripe.checkout.createSession(options)

    if (session.url) {
      redirect(session.url)
    }

    return session
  }
}

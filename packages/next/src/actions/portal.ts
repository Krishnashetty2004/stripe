import type { StripeKit } from '@plutaslabs/stripe-kit'
import type { PortalSessionOptions } from '@plutaslabs/stripe-kit-types'
/// <reference types="next" />
import { redirect } from 'next/navigation'

/**
 * Create a server action for billing portal
 */
export function createPortalAction(stripe: StripeKit) {
  return async function portalAction(options: PortalSessionOptions) {
    'use server'

    const url = await stripe.portal.createSession(options)
    redirect(url)
  }
}

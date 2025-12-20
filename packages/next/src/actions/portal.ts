import type { StripeKit } from '@anthropic-stripe/core'
import type { PortalSessionOptions } from '@anthropic-stripe/types'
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

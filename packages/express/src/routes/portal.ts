import type { StripeKit } from '@plutaslabs/stripe-kit'
import { type IRouter, Router } from 'express'

export interface PortalRoutesOptions {
  /**
   * Function to get the customer ID from the request
   */
  getCustomerId: (req: Express.Request) => Promise<string>

  /**
   * Default return URL
   */
  returnUrl: string
}

/**
 * Create Express routes for Stripe Billing Portal
 */
export function createPortalRoutes(stripe: StripeKit, options: PortalRoutesOptions): IRouter {
  const router = Router()

  router.post('/session', async (req, res) => {
    try {
      const customerId = await options.getCustomerId(req)
      const returnUrl = (req.body as { returnUrl?: string }).returnUrl ?? options.returnUrl

      const url = await stripe.portal.createSession({
        customerId,
        returnUrl,
      })

      res.json({ url })
    } catch (error) {
      console.error('Portal error:', error)
      const message = error instanceof Error ? error.message : 'Portal session failed'
      res.status(400).json({ error: message })
    }
  })

  return router
}

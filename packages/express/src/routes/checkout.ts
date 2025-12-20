import type { StripeKit } from '@plutaslabs/stripe-kit'
import type { CheckoutSessionOptions } from '@plutaslabs/stripe-kit-types'
import { type IRouter, Router } from 'express'

export interface CheckoutRoutesOptions {
  /**
   * Base path for checkout routes
   * @default '/checkout'
   */
  basePath?: string

  /**
   * Function to get the customer ID from the request
   */
  getCustomerId?: (req: Express.Request) => Promise<string | undefined>
}

/**
 * Create Express routes for Stripe Checkout
 */
export function createCheckoutRoutes(stripe: StripeKit, options?: CheckoutRoutesOptions): IRouter {
  const router = Router()

  router.post('/session', async (req, res) => {
    try {
      const sessionOptions = req.body as CheckoutSessionOptions

      // Get customer ID if function provided
      if (options?.getCustomerId && !sessionOptions.customerId) {
        sessionOptions.customerId = await options.getCustomerId(req)
      }

      const session = await stripe.checkout.createSession(sessionOptions)
      res.json({ url: session.url, sessionId: session.id })
    } catch (error) {
      console.error('Checkout error:', error)
      const message = error instanceof Error ? error.message : 'Checkout failed'
      res.status(400).json({ error: message })
    }
  })

  return router
}

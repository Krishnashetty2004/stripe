import type { StripeKit } from '@plutaslabs/stripe-kit'
import type { WebhookHandlerOptions, WebhookHandlers } from '@plutaslabs/stripe-kit-types'
import type { NextFunction, Request, Response } from 'express'

declare module 'express' {
  interface Request {
    rawBody?: string
  }
}

/**
 * Create Express middleware for handling Stripe webhooks
 */
export function createWebhookMiddleware(
  stripe: StripeKit,
  handlers: WebhookHandlers,
  options?: WebhookHandlerOptions
) {
  const handler = stripe.webhooks.handler(handlers, options)

  return async function webhookMiddleware(req: Request, res: Response, _next: NextFunction) {
    const signature = req.headers['stripe-signature']

    if (!signature || typeof signature !== 'string') {
      return res.status(400).json({ error: 'Missing stripe-signature header' })
    }

    // Get raw body
    const body = req.rawBody ?? ''

    if (!body) {
      return res.status(400).json({ error: 'Missing request body' })
    }

    try {
      const result = await handler(body, signature)
      return res.status(200).json(result)
    } catch (error) {
      console.error('Webhook error:', error)
      const message = error instanceof Error ? error.message : 'Webhook handler failed'
      return res.status(400).json({ error: message })
    }
  }
}

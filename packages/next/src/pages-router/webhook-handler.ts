import type { StripeKit } from '@plutaslabs/stripe-kit'
import type { WebhookHandlerOptions, WebhookHandlers } from '@plutaslabs/stripe-kit-types'
/// <reference types="next" />
import type { NextApiRequest, NextApiResponse } from 'next'

/**
 * Create a webhook handler for Next.js Pages Router
 */
export function createWebhookHandler(
  stripe: StripeKit,
  handlers: WebhookHandlers,
  options?: WebhookHandlerOptions
) {
  const handler = stripe.webhooks.handler(handlers, options)

  return async function webhookHandler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST')
      return res.status(405).end('Method Not Allowed')
    }

    const signature = req.headers['stripe-signature']

    if (!signature || typeof signature !== 'string') {
      return res.status(400).json({ error: 'Missing stripe-signature header' })
    }

    // Get raw body
    const chunks: Buffer[] = []
    for await (const chunk of req) {
      chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk)
    }
    const body = Buffer.concat(chunks).toString('utf8')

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

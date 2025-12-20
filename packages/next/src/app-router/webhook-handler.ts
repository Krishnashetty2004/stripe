import type { StripeKit } from '@plutaslabs/stripe-kit'
import type { WebhookHandlerOptions, WebhookHandlers } from '@plutaslabs/stripe-kit-types'
/// <reference types="next" />
import type { NextRequest } from 'next/server'

/**
 * Create a webhook handler for Next.js App Router
 */
export function createWebhookHandler(
  stripe: StripeKit,
  handlers: WebhookHandlers,
  options?: WebhookHandlerOptions
): (request: NextRequest) => Promise<Response> {
  const handler = stripe.webhooks.handler(handlers, options)

  return async function POST(request: NextRequest) {
    const body = await request.text()
    const signature = request.headers.get('stripe-signature')

    if (!signature) {
      return new Response('Missing stripe-signature header', { status: 400 })
    }

    try {
      const result = await handler(body, signature)
      return Response.json(result)
    } catch (error) {
      console.error('Webhook error:', error)
      const message = error instanceof Error ? error.message : 'Webhook handler failed'
      return new Response(message, { status: 400 })
    }
  }
}

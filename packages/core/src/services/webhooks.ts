import type {
  StripeKitContext,
  WebhookHandlerOptions,
  WebhookHandlers,
} from '@plutaslabs/stripe-kit-types'
import type Stripe from 'stripe'
import { WebhookVerificationError } from '../errors.js'
import type { Logger } from '../utils/logger.js'

export class WebhookService {
  constructor(
    private readonly ctx: StripeKitContext,
    private readonly logger: Logger
  ) {}

  /**
   * Verify and construct a Stripe event from webhook payload
   */
  constructEvent(payload: string | Buffer, signature: string, secret?: string): Stripe.Event {
    const webhookSecret = secret ?? this.ctx.config.webhookSecret

    if (!webhookSecret) {
      throw new WebhookVerificationError('Webhook secret is not configured')
    }

    try {
      return this.ctx.stripe.webhooks.constructEvent(payload, signature, webhookSecret)
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err))
      throw new WebhookVerificationError(`Webhook verification failed: ${error.message}`, error)
    }
  }

  /**
   * Create a webhook handler function
   */
  handler(handlers: WebhookHandlers, options?: WebhookHandlerOptions) {
    const self = this

    return async function handleWebhook(
      payload: string | Buffer,
      signature: string
    ): Promise<{ received: boolean; type: string }> {
      let event: Stripe.Event

      try {
        event = self.constructEvent(payload, signature, options?.secret)
      } catch (error) {
        if (options?.onError && error instanceof Error) {
          options.onError(error)
        }
        throw error
      }

      if (options?.logEvents !== false) {
        self.logger.info('Webhook received', { type: event.type, id: event.id })
      }

      try {
        // Find and execute the specific handler
        const eventType = event.type as keyof WebhookHandlers
        const handler = handlers[eventType] as
          | ((event: Stripe.Event) => Promise<void> | void)
          | undefined

        if (handler) {
          await handler(event)
        } else if (handlers['*']) {
          await handlers['*'](event)
        } else if (options?.onUnhandledEvent) {
          options.onUnhandledEvent(event)
        } else {
          self.logger.debug('Unhandled webhook event', { type: event.type })
        }

        return { received: true, type: event.type }
      } catch (error) {
        self.logger.error('Webhook handler error', { type: event.type, error })
        if (options?.onError && error instanceof Error) {
          options.onError(error, event)
        }
        throw error
      }
    }
  }
}

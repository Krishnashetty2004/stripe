import type Stripe from 'stripe'

/**
 * All Stripe webhook event types
 */
export type StripeEventType = Stripe.Event['type']

/**
 * Stripe event object
 */
export type StripeEvent<T extends StripeEventType = StripeEventType> = Stripe.Event & {
  type: T
}

/**
 * Webhook handler function
 */
export type WebhookHandler<T extends StripeEventType> = (
  event: StripeEvent<T>
) => Promise<void> | void

/**
 * Webhook handlers map
 */
export type WebhookHandlers = {
  [K in StripeEventType]?: WebhookHandler<K>
} & {
  /**
   * Catch-all handler for unhandled events
   */
  '*'?: (event: Stripe.Event) => Promise<void> | void
}

/**
 * Webhook handler options
 */
export interface WebhookHandlerOptions {
  /**
   * Custom webhook signing secret (overrides config)
   */
  secret?: string

  /**
   * Tolerance in seconds for timestamp validation
   * @default 300
   */
  tolerance?: number

  /**
   * Enable logging of received events
   * @default true
   */
  logEvents?: boolean

  /**
   * Custom error handler
   */
  onError?: (error: Error, event?: Stripe.Event) => void

  /**
   * Handler for unhandled event types (alternative to '*')
   */
  onUnhandledEvent?: (event: Stripe.Event) => void
}

/**
 * Webhook verification result
 */
export interface WebhookVerificationResult {
  success: boolean
  event?: Stripe.Event
  error?: Error
}

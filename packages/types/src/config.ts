import type Stripe from 'stripe'

export interface StripeKitConfig {
  /**
   * Stripe secret key (starts with sk_test_ or sk_live_)
   */
  secretKey: string

  /**
   * Stripe webhook signing secret (starts with whsec_)
   */
  webhookSecret?: string

  /**
   * Default currency for charges (ISO 4217 code)
   * @default 'usd'
   */
  defaultCurrency?: string

  /**
   * Enable automatic retries for failed requests
   * @default true
   */
  autoRetry?: boolean

  /**
   * Maximum number of retries for failed requests
   * @default 3
   */
  maxRetries?: number

  /**
   * Logging level
   * @default 'info'
   */
  logging?: 'debug' | 'info' | 'warn' | 'error' | 'none'

  /**
   * Custom Stripe API version
   */
  apiVersion?: Stripe.LatestApiVersion

  /**
   * App info for Stripe API requests
   */
  appInfo?: Stripe.AppInfo

  /**
   * Timeout for API requests in milliseconds
   * @default 80000
   */
  timeout?: number
}

export interface StripeKitContext {
  stripe: Stripe
  config: Required<StripeKitConfig>
}

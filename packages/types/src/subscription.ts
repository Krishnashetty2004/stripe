import type Stripe from 'stripe'

export interface CreateSubscriptionOptions {
  /**
   * Customer ID
   */
  customerId: string

  /**
   * Price ID or array of price IDs
   */
  priceId: string | string[]

  /**
   * Quantity for each price
   */
  quantity?: number

  /**
   * Trial configuration
   */
  trial?: {
    /**
     * Number of trial days
     */
    days?: number

    /**
     * Trial end date (Unix timestamp)
     */
    endDate?: number

    /**
     * End trial immediately if customer has had a trial before
     */
    endIfHadTrial?: boolean
  }

  /**
   * Default payment method
   */
  defaultPaymentMethod?: string

  /**
   * Metadata
   */
  metadata?: Record<string, string>

  /**
   * Proration behavior
   * @default 'create_prorations'
   */
  prorationBehavior?: 'create_prorations' | 'none' | 'always_invoice'

  /**
   * Billing cycle anchor (Unix timestamp)
   */
  billingCycleAnchor?: number

  /**
   * Cancel at period end
   */
  cancelAtPeriodEnd?: boolean

  /**
   * Collection method
   * @default 'charge_automatically'
   */
  collectionMethod?: 'charge_automatically' | 'send_invoice'

  /**
   * Days until due (for send_invoice)
   */
  daysUntilDue?: number

  /**
   * Coupon code
   */
  coupon?: string

  /**
   * Promotion code
   */
  promotionCode?: string

  /**
   * Automatic tax
   */
  automaticTax?: {
    enabled: boolean
  }

  /**
   * Backdate start date
   */
  backdateStartDate?: number

  /**
   * Off session (for usage without customer present)
   */
  offSession?: boolean

  /**
   * Payment behavior
   */
  paymentBehavior?:
    | 'allow_incomplete'
    | 'default_incomplete'
    | 'error_if_incomplete'
    | 'pending_if_incomplete'

  /**
   * Payment settings
   */
  paymentSettings?: Stripe.SubscriptionCreateParams.PaymentSettings
}

export interface UpdateSubscriptionOptions {
  /**
   * New price ID
   */
  priceId?: string

  /**
   * New quantity
   */
  quantity?: number

  /**
   * Proration behavior
   */
  prorationBehavior?: 'create_prorations' | 'none' | 'always_invoice'

  /**
   * Proration date
   */
  prorationDate?: number

  /**
   * Cancel at period end
   */
  cancelAtPeriodEnd?: boolean

  /**
   * Cancel at specific date
   */
  cancelAt?: number

  /**
   * Metadata
   */
  metadata?: Record<string, string>

  /**
   * Default payment method
   */
  defaultPaymentMethod?: string

  /**
   * Coupon
   */
  coupon?: string

  /**
   * Promotion code
   */
  promotionCode?: string

  /**
   * Trial end
   */
  trialEnd?: number | 'now'

  /**
   * Pause collection
   */
  pauseCollection?: {
    behavior: 'keep_as_draft' | 'mark_uncollectible' | 'void'
    resumesAt?: number
  } | null

  /**
   * Collection method
   */
  collectionMethod?: 'charge_automatically' | 'send_invoice'

  /**
   * Days until due
   */
  daysUntilDue?: number

  /**
   * Payment behavior
   */
  paymentBehavior?:
    | 'allow_incomplete'
    | 'default_incomplete'
    | 'error_if_incomplete'
    | 'pending_if_incomplete'

  /**
   * Items to add/update/remove
   */
  items?: Array<{
    id?: string
    priceId?: string
    quantity?: number
    deleted?: boolean
    metadata?: Record<string, string>
  }>
}

export interface CancelSubscriptionOptions {
  /**
   * Cancel immediately or at period end
   * @default 'immediately'
   */
  at?: 'immediately' | 'period_end'

  /**
   * Cancellation details
   */
  cancellationDetails?: {
    comment?: string
    feedback?:
      | 'customer_service'
      | 'low_quality'
      | 'missing_features'
      | 'other'
      | 'switched_service'
      | 'too_complex'
      | 'too_expensive'
      | 'unused'
  }

  /**
   * Invoice immediately on cancel
   */
  invoiceNow?: boolean

  /**
   * Prorate on cancel
   */
  prorate?: boolean
}

export interface PauseSubscriptionOptions {
  /**
   * Behavior during pause
   * @default 'void'
   */
  behavior?: 'keep_as_draft' | 'mark_uncollectible' | 'void'

  /**
   * When to resume (Unix timestamp)
   */
  resumeAt?: number
}

export interface ProrationOptions {
  /**
   * Proration behavior
   */
  behavior?: 'create_prorations' | 'none' | 'always_invoice'

  /**
   * Proration date
   */
  date?: number
}

export type Subscription = Stripe.Subscription
export type SubscriptionItem = Stripe.SubscriptionItem
export type SubscriptionSchedule = Stripe.SubscriptionSchedule

import type Stripe from 'stripe'

export interface CheckoutLineItem {
  /**
   * Existing Stripe price ID
   */
  priceId?: string

  /**
   * Create price on the fly
   */
  name?: string

  /**
   * Amount in cents (required if name is provided)
   */
  amount?: number

  /**
   * Currency (required if name is provided)
   */
  currency?: string

  /**
   * Quantity of items
   * @default 1
   */
  quantity?: number

  /**
   * Optional description
   */
  description?: string

  /**
   * Optional images
   */
  images?: string[]
}

export interface CheckoutSessionOptions {
  /**
   * Line items to checkout
   */
  items?: CheckoutLineItem[]

  /**
   * Existing Stripe price IDs (shorthand)
   */
  priceIds?: string[]

  /**
   * Payment mode
   * @default 'payment'
   */
  mode?: 'payment' | 'subscription' | 'setup'

  /**
   * Success redirect URL
   */
  successUrl: string

  /**
   * Cancel redirect URL
   */
  cancelUrl: string

  /**
   * Existing customer ID
   */
  customerId?: string

  /**
   * Customer email (for new customers)
   */
  customerEmail?: string

  /**
   * Allow promotion codes
   * @default false
   */
  allowPromotionCodes?: boolean

  /**
   * Collect billing address
   * @default 'auto'
   */
  billingAddressCollection?: 'auto' | 'required'

  /**
   * Collect shipping address
   */
  shippingAddressCollection?: {
    allowedCountries: string[]
  }

  /**
   * Trial period in days (subscription mode only)
   */
  trialDays?: number

  /**
   * Metadata
   */
  metadata?: Record<string, string>

  /**
   * Client reference ID
   */
  clientReferenceId?: string

  /**
   * Custom text
   */
  customText?: Stripe.Checkout.SessionCreateParams.CustomText

  /**
   * Consent collection
   */
  consentCollection?: Stripe.Checkout.SessionCreateParams.ConsentCollection

  /**
   * Phone number collection
   */
  phoneNumberCollection?: {
    enabled: boolean
  }

  /**
   * Tax ID collection
   */
  taxIdCollection?: {
    enabled: boolean
  }

  /**
   * Automatic tax calculation
   */
  automaticTax?: {
    enabled: boolean
  }

  /**
   * Invoice creation for one-time payments
   */
  invoiceCreation?: {
    enabled: boolean
    invoiceData?: Stripe.Checkout.SessionCreateParams.InvoiceCreation.InvoiceData
  }

  /**
   * Payment intent data
   */
  paymentIntentData?: Stripe.Checkout.SessionCreateParams.PaymentIntentData

  /**
   * Subscription data
   */
  subscriptionData?: Stripe.Checkout.SessionCreateParams.SubscriptionData

  /**
   * Expires at (Unix timestamp)
   */
  expiresAt?: number
}

export interface PaymentIntentOptions {
  amount: number
  currency?: string
  customerId?: string
  description?: string
  metadata?: Record<string, string>
  receiptEmail?: string
  setupFutureUsage?: 'on_session' | 'off_session'
  paymentMethod?: string
  confirm?: boolean
  returnUrl?: string
  automaticPaymentMethods?: {
    enabled: boolean
    allowRedirects?: 'always' | 'never'
  }
}

export interface PaymentLinkOptions {
  priceId: string
  quantity?: number
  metadata?: Record<string, string>
  afterCompletion?: Stripe.PaymentLinkCreateParams.AfterCompletion
  allowPromotionCodes?: boolean
  applicationFeeAmount?: number
  applicationFeePercent?: number
  automaticTax?: { enabled: boolean }
  billingAddressCollection?: 'auto' | 'required'
  customText?: Stripe.PaymentLinkCreateParams.CustomText
  customerCreation?: 'always' | 'if_required'
  invoiceCreation?: Stripe.PaymentLinkCreateParams.InvoiceCreation
  onBehalfOf?: string
  paymentIntentData?: Stripe.PaymentLinkCreateParams.PaymentIntentData
  paymentMethodCollection?: 'always' | 'if_required'
  paymentMethodTypes?: Stripe.PaymentLinkCreateParams.PaymentMethodType[]
  phoneNumberCollection?: { enabled: boolean }
  shippingAddressCollection?: {
    allowedCountries: Stripe.PaymentLinkCreateParams.ShippingAddressCollection.AllowedCountry[]
  }
  submitType?: 'auto' | 'book' | 'donate' | 'pay'
  subscriptionData?: Stripe.PaymentLinkCreateParams.SubscriptionData
  taxIdCollection?: { enabled: boolean }
  transferData?: Stripe.PaymentLinkCreateParams.TransferData
}

export type CheckoutSession = Stripe.Checkout.Session
export type PaymentIntent = Stripe.PaymentIntent
export type PaymentLink = Stripe.PaymentLink

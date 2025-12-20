import type Stripe from 'stripe'

export interface CreateInvoiceOptions {
  /**
   * Customer ID
   */
  customerId: string

  /**
   * Auto advance (finalize and send)
   * @default true
   */
  autoAdvance?: boolean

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
   * Description
   */
  description?: string

  /**
   * Footer
   */
  footer?: string

  /**
   * Metadata
   */
  metadata?: Record<string, string>

  /**
   * Statement descriptor
   */
  statementDescriptor?: string

  /**
   * Custom fields
   */
  customFields?: Array<{
    name: string
    value: string
  }>

  /**
   * Automatic tax
   */
  automaticTax?: {
    enabled: boolean
  }

  /**
   * Pending invoice items behavior
   */
  pendingInvoiceItemsBehavior?: 'exclude' | 'include' | 'include_and_require'

  /**
   * Default payment method
   */
  defaultPaymentMethod?: string

  /**
   * Default source
   */
  defaultSource?: string

  /**
   * Discounts
   */
  discounts?: Array<{
    coupon?: string
    discount?: string
  }>
}

export interface InvoiceItemOptions {
  /**
   * Customer ID
   */
  customerId: string

  /**
   * Amount in cents
   */
  amount?: number

  /**
   * Currency
   */
  currency?: string

  /**
   * Description
   */
  description?: string

  /**
   * Invoice ID (add to specific invoice)
   */
  invoiceId?: string

  /**
   * Subscription ID
   */
  subscriptionId?: string

  /**
   * Price ID
   */
  priceId?: string

  /**
   * Quantity
   */
  quantity?: number

  /**
   * Metadata
   */
  metadata?: Record<string, string>

  /**
   * Tax rates
   */
  taxRates?: string[]

  /**
   * Discountable
   */
  discountable?: boolean

  /**
   * Period
   */
  period?: {
    start: number
    end: number
  }
}

export type Invoice = Stripe.Invoice
export type InvoiceItem = Stripe.InvoiceItem
export type InvoiceLineItem = Stripe.InvoiceLineItem

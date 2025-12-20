import type Stripe from 'stripe'

export interface CreateMeterOptions {
  /**
   * Display name for the meter
   */
  displayName: string

  /**
   * Event name to track
   */
  eventName: string

  /**
   * Default aggregation formula
   * @default 'sum'
   */
  aggregation?: 'sum' | 'count' | 'max' | 'last'

  /**
   * Customer mapping configuration
   */
  customerMapping?: {
    type: 'by_id'
    eventPayloadKey: string
  }

  /**
   * Value settings
   */
  valueSettings?: {
    eventPayloadKey: string
  }
}

export interface UsageRecordOptions {
  /**
   * Subscription item ID
   */
  subscriptionItemId: string

  /**
   * Usage quantity
   */
  quantity: number

  /**
   * Timestamp (defaults to now)
   */
  timestamp?: number

  /**
   * Action for the usage record
   * @default 'increment'
   */
  action?: 'increment' | 'set'
}

export interface MeterEventOptions {
  /**
   * Event name
   */
  eventName: string

  /**
   * Event payload
   */
  payload: Record<string, string | number>

  /**
   * Customer ID (if not in payload)
   */
  customerId?: string

  /**
   * Timestamp (defaults to now)
   */
  timestamp?: number

  /**
   * Idempotency key
   */
  identifier?: string
}

export interface GetUsageOptions {
  /**
   * Subscription item ID
   */
  subscriptionItemId: string

  /**
   * Start time (Unix timestamp)
   */
  startTime?: number

  /**
   * End time (Unix timestamp)
   */
  endTime?: number
}

export interface UsageSummary {
  subscriptionItemId: string
  totalUsage: number
  period: {
    start: number
    end: number
  }
  invoiceId?: string
}

export type Meter = Stripe.Billing.Meter
export type MeterEvent = Stripe.Billing.MeterEvent
export type UsageRecord = Stripe.UsageRecord
export type UsageRecordSummary = Stripe.UsageRecordSummary

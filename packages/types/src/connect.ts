import type Stripe from 'stripe'

export interface CreateConnectAccountOptions {
  /**
   * Account type
   * @default 'express'
   */
  type?: 'express' | 'standard' | 'custom'

  /**
   * Account holder email
   */
  email?: string

  /**
   * Country (ISO 3166-1 alpha-2)
   */
  country?: string

  /**
   * Capabilities to request
   */
  capabilities?: {
    cardPayments?: { requested: boolean }
    transfers?: { requested: boolean }
    bankTransferPayments?: { requested: boolean }
    linkPayments?: { requested: boolean }
  }

  /**
   * Business type
   */
  businessType?: 'individual' | 'company' | 'government_entity' | 'non_profit'

  /**
   * Business profile
   */
  businessProfile?: {
    mcc?: string
    name?: string
    productDescription?: string
    supportAddress?: Stripe.AddressParam
    supportEmail?: string
    supportPhone?: string
    supportUrl?: string
    url?: string
  }

  /**
   * Settings
   */
  settings?: {
    payouts?: {
      schedule?: {
        interval: 'daily' | 'weekly' | 'monthly' | 'manual'
        weeklyAnchor?: string
        monthlyAnchor?: number
        delayDays?: number | 'minimum'
      }
      statementDescriptor?: string
    }
  }

  /**
   * Terms of service acceptance
   */
  tosAcceptance?: {
    date: number
    ip: string
    userAgent?: string
    serviceAgreement?: 'full' | 'recipient'
  }

  /**
   * Metadata
   */
  metadata?: Record<string, string>
}

export interface AccountLinkOptions {
  /**
   * Account ID
   */
  accountId: string

  /**
   * Refresh URL (if link expires)
   */
  refreshUrl: string

  /**
   * Return URL after onboarding
   */
  returnUrl: string

  /**
   * Link type
   * @default 'account_onboarding'
   */
  type?: 'account_onboarding' | 'account_update'

  /**
   * Collect additional information
   */
  collect?: 'currently_due' | 'eventually_due'
}

export interface ConnectChargeOptions {
  /**
   * Amount in cents
   */
  amount: number

  /**
   * Currency
   */
  currency?: string

  /**
   * Destination account ID
   */
  destination: string

  /**
   * Application fee in cents
   */
  applicationFeeAmount?: number

  /**
   * Customer ID (on platform)
   */
  customerId?: string

  /**
   * Payment method ID
   */
  paymentMethod?: string

  /**
   * Source ID (deprecated, use paymentMethod)
   */
  source?: string

  /**
   * Description
   */
  description?: string

  /**
   * Metadata
   */
  metadata?: Record<string, string>

  /**
   * Transfer data
   */
  transferData?: {
    amount?: number
  }

  /**
   * On behalf of connected account
   */
  onBehalfOf?: string

  /**
   * Receipt email
   */
  receiptEmail?: string

  /**
   * Statement descriptor
   */
  statementDescriptor?: string
}

export interface TransferOptions {
  /**
   * Amount in cents
   */
  amount: number

  /**
   * Currency
   */
  currency?: string

  /**
   * Destination account ID
   */
  destination: string

  /**
   * Source transaction (charge/payment_intent)
   */
  sourceTransaction?: string

  /**
   * Description
   */
  description?: string

  /**
   * Metadata
   */
  metadata?: Record<string, string>

  /**
   * Transfer group
   */
  transferGroup?: string
}

export interface PayoutOptions {
  /**
   * Amount in cents
   */
  amount: number

  /**
   * Currency
   */
  currency?: string

  /**
   * Payout method
   * @default 'standard'
   */
  method?: 'standard' | 'instant'

  /**
   * Destination (external account ID)
   */
  destination?: string

  /**
   * Description
   */
  description?: string

  /**
   * Metadata
   */
  metadata?: Record<string, string>

  /**
   * Statement descriptor
   */
  statementDescriptor?: string

  /**
   * Source type
   */
  sourceType?: 'bank_account' | 'card' | 'fpx'
}

export type ConnectAccount = Stripe.Account
export type AccountLink = Stripe.AccountLink
export type Transfer = Stripe.Transfer
export type Payout = Stripe.Payout

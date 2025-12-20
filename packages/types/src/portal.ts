import type Stripe from 'stripe'

export interface PortalSessionOptions {
  /**
   * Customer ID
   */
  customerId: string

  /**
   * Return URL after portal session
   */
  returnUrl: string

  /**
   * Portal configuration ID
   */
  configuration?: string

  /**
   * Locale for the portal
   */
  locale?: string

  /**
   * Flow data for specific portal flows
   */
  flowData?: Stripe.BillingPortal.SessionCreateParams.FlowData

  /**
   * On behalf of connected account
   */
  onBehalfOf?: string
}

export interface PortalConfigurationOptions {
  /**
   * Business profile
   */
  businessProfile: {
    headline?: string
    privacyPolicyUrl?: string
    termsOfServiceUrl?: string
  }

  /**
   * Features configuration
   */
  features?: {
    customerUpdate?: {
      enabled: boolean
      allowedUpdates?: Array<'address' | 'email' | 'name' | 'phone' | 'shipping' | 'tax_id'>
    }
    invoiceHistory?: {
      enabled: boolean
    }
    paymentMethodUpdate?: {
      enabled: boolean
    }
    subscriptionCancel?: {
      enabled: boolean
      mode?: 'at_period_end' | 'immediately'
      prorationBehavior?: 'always_invoice' | 'create_prorations' | 'none'
      cancellationReason?: {
        enabled: boolean
        options?: Array<
          | 'customer_service'
          | 'low_quality'
          | 'missing_features'
          | 'other'
          | 'switched_service'
          | 'too_complex'
          | 'too_expensive'
          | 'unused'
        >
      }
    }
    subscriptionUpdate?: {
      enabled: boolean
      defaultAllowedUpdates?: Array<'price' | 'promotion_code' | 'quantity'>
      products?: Array<{
        product: string
        prices: string[]
      }>
      prorationBehavior?: 'always_invoice' | 'create_prorations' | 'none'
    }
  }

  /**
   * Default return URL
   */
  defaultReturnUrl?: string

  /**
   * Metadata
   */
  metadata?: Record<string, string>
}

export type PortalSession = Stripe.BillingPortal.Session
export type PortalConfiguration = Stripe.BillingPortal.Configuration

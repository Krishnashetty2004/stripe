import type {
  CheckoutSession,
  CheckoutSessionOptions,
  PaymentIntent,
  PaymentIntentOptions,
  PaymentLink,
  PaymentLinkOptions,
  StripeKitContext,
} from '@plutaslabs/stripe-kit-types'
import type Stripe from 'stripe'
import { handleStripeError } from '../errors.js'
import type { Logger } from '../utils/logger.js'

export class CheckoutService {
  constructor(
    private readonly ctx: StripeKitContext,
    private readonly logger: Logger
  ) {}

  async createSession(options: CheckoutSessionOptions): Promise<CheckoutSession> {
    this.logger.debug('Creating checkout session', { mode: options.mode })

    try {
      // Build line items
      const lineItems = this.buildLineItems(options)

      const params: Stripe.Checkout.SessionCreateParams = {
        mode: options.mode ?? 'payment',
        line_items: lineItems,
        success_url: options.successUrl,
        cancel_url: options.cancelUrl,
        customer: options.customerId,
        customer_email: options.customerId ? undefined : options.customerEmail,
        allow_promotion_codes: options.allowPromotionCodes,
        billing_address_collection: options.billingAddressCollection,
        shipping_address_collection: options.shippingAddressCollection
          ? {
              allowed_countries: options.shippingAddressCollection
                .allowedCountries as Stripe.Checkout.SessionCreateParams.ShippingAddressCollection.AllowedCountry[],
            }
          : undefined,
        metadata: options.metadata,
        client_reference_id: options.clientReferenceId,
        custom_text: options.customText,
        consent_collection: options.consentCollection,
        phone_number_collection: options.phoneNumberCollection,
        tax_id_collection: options.taxIdCollection,
        automatic_tax: options.automaticTax,
        invoice_creation: options.invoiceCreation,
        payment_intent_data: options.paymentIntentData,
        subscription_data: options.trialDays
          ? { trial_period_days: options.trialDays, ...options.subscriptionData }
          : options.subscriptionData,
        expires_at: options.expiresAt,
      }

      const session = await this.ctx.stripe.checkout.sessions.create(params)

      this.logger.info('Checkout session created', { id: session.id })
      return session
    } catch (error) {
      handleStripeError(error)
    }
  }

  async createPaymentIntent(options: PaymentIntentOptions): Promise<PaymentIntent> {
    this.logger.debug('Creating payment intent', { amount: options.amount })

    try {
      const intent = await this.ctx.stripe.paymentIntents.create({
        amount: options.amount,
        currency: options.currency ?? this.ctx.config.defaultCurrency,
        customer: options.customerId,
        description: options.description,
        metadata: options.metadata,
        receipt_email: options.receiptEmail,
        setup_future_usage: options.setupFutureUsage,
        payment_method: options.paymentMethod,
        confirm: options.confirm,
        return_url: options.returnUrl,
        automatic_payment_methods: options.automaticPaymentMethods ?? {
          enabled: true,
        },
      })

      this.logger.info('Payment intent created', { id: intent.id })
      return intent
    } catch (error) {
      handleStripeError(error)
    }
  }

  async createPaymentLink(options: PaymentLinkOptions): Promise<PaymentLink> {
    this.logger.debug('Creating payment link', { priceId: options.priceId })

    try {
      const link = await this.ctx.stripe.paymentLinks.create({
        line_items: [
          {
            price: options.priceId,
            quantity: options.quantity ?? 1,
          },
        ],
        metadata: options.metadata,
        after_completion: options.afterCompletion,
        allow_promotion_codes: options.allowPromotionCodes,
        application_fee_amount: options.applicationFeeAmount,
        application_fee_percent: options.applicationFeePercent,
        automatic_tax: options.automaticTax,
        billing_address_collection: options.billingAddressCollection,
        custom_text: options.customText,
        customer_creation: options.customerCreation,
        invoice_creation: options.invoiceCreation,
        on_behalf_of: options.onBehalfOf,
        payment_intent_data: options.paymentIntentData,
        payment_method_collection: options.paymentMethodCollection,
        payment_method_types: options.paymentMethodTypes,
        phone_number_collection: options.phoneNumberCollection,
        shipping_address_collection: options.shippingAddressCollection
          ? {
              allowed_countries: options.shippingAddressCollection
                .allowedCountries as Stripe.PaymentLinkCreateParams.ShippingAddressCollection.AllowedCountry[],
            }
          : undefined,
        submit_type: options.submitType,
        subscription_data: options.subscriptionData,
        tax_id_collection: options.taxIdCollection,
        transfer_data: options.transferData,
      })

      this.logger.info('Payment link created', { id: link.id, url: link.url })
      return link
    } catch (error) {
      handleStripeError(error)
    }
  }

  async getSession(id: string): Promise<CheckoutSession> {
    try {
      return await this.ctx.stripe.checkout.sessions.retrieve(id, {
        expand: ['line_items', 'customer', 'subscription'],
      })
    } catch (error) {
      handleStripeError(error)
    }
  }

  private buildLineItems(
    options: CheckoutSessionOptions
  ): Stripe.Checkout.SessionCreateParams.LineItem[] {
    const items: Stripe.Checkout.SessionCreateParams.LineItem[] = []

    // Handle priceIds shorthand
    if (options.priceIds) {
      for (const priceId of options.priceIds) {
        items.push({ price: priceId, quantity: 1 })
      }
    }

    // Handle full items
    if (options.items) {
      for (const item of options.items) {
        if (item.priceId) {
          items.push({ price: item.priceId, quantity: item.quantity ?? 1 })
        } else if (item.name && item.amount) {
          items.push({
            price_data: {
              currency: item.currency ?? this.ctx.config.defaultCurrency,
              product_data: {
                name: item.name,
                description: item.description,
                images: item.images,
              },
              unit_amount: item.amount,
            },
            quantity: item.quantity ?? 1,
          })
        }
      }
    }

    return items
  }
}

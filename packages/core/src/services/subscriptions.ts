import type {
  CancelSubscriptionOptions,
  CreateSubscriptionOptions,
  PauseSubscriptionOptions,
  StripeKitContext,
  Subscription,
  UpdateSubscriptionOptions,
} from '@plutaslabs/stripe-kit-types'
import { handleStripeError } from '../errors.js'
import type { Logger } from '../utils/logger.js'

export class SubscriptionService {
  constructor(
    private readonly ctx: StripeKitContext,
    private readonly logger: Logger
  ) {}

  async create(options: CreateSubscriptionOptions): Promise<Subscription> {
    this.logger.debug('Creating subscription', { customerId: options.customerId })

    try {
      const priceIds = Array.isArray(options.priceId) ? options.priceId : [options.priceId]

      const subscription = await this.ctx.stripe.subscriptions.create({
        customer: options.customerId,
        items: priceIds.map((price) => ({
          price,
          quantity: options.quantity,
        })),
        default_payment_method: options.defaultPaymentMethod,
        metadata: options.metadata,
        proration_behavior: options.prorationBehavior,
        billing_cycle_anchor: options.billingCycleAnchor,
        cancel_at_period_end: options.cancelAtPeriodEnd,
        collection_method: options.collectionMethod,
        days_until_due: options.daysUntilDue,
        coupon: options.coupon,
        promotion_code: options.promotionCode,
        automatic_tax: options.automaticTax,
        backdate_start_date: options.backdateStartDate,
        off_session: options.offSession,
        payment_behavior: options.paymentBehavior,
        payment_settings: options.paymentSettings,
        trial_period_days: options.trial?.days,
        trial_end: options.trial?.endDate,
        trial_settings: options.trial?.endIfHadTrial
          ? { end_behavior: { missing_payment_method: 'cancel' } }
          : undefined,
      })

      this.logger.info('Subscription created', { id: subscription.id })
      return subscription
    } catch (error) {
      handleStripeError(error)
    }
  }

  async get(id: string): Promise<Subscription> {
    try {
      return await this.ctx.stripe.subscriptions.retrieve(id, {
        expand: ['customer', 'default_payment_method', 'latest_invoice'],
      })
    } catch (error) {
      handleStripeError(error)
    }
  }

  async update(id: string, options: UpdateSubscriptionOptions): Promise<Subscription> {
    this.logger.debug('Updating subscription', { id })

    try {
      const subscription = await this.ctx.stripe.subscriptions.update(id, {
        proration_behavior: options.prorationBehavior,
        proration_date: options.prorationDate,
        cancel_at_period_end: options.cancelAtPeriodEnd,
        cancel_at: options.cancelAt,
        metadata: options.metadata,
        default_payment_method: options.defaultPaymentMethod,
        coupon: options.coupon,
        promotion_code: options.promotionCode,
        trial_end: options.trialEnd,
        pause_collection: options.pauseCollection,
        collection_method: options.collectionMethod,
        days_until_due: options.daysUntilDue,
        payment_behavior: options.paymentBehavior,
        items: options.items?.map((item) => ({
          id: item.id,
          price: item.priceId,
          quantity: item.quantity,
          deleted: item.deleted,
          metadata: item.metadata,
        })),
      })

      this.logger.info('Subscription updated', { id })
      return subscription
    } catch (error) {
      handleStripeError(error)
    }
  }

  async cancel(id: string, options?: CancelSubscriptionOptions): Promise<Subscription> {
    this.logger.debug('Canceling subscription', { id })

    try {
      if (options?.at === 'period_end') {
        return await this.update(id, { cancelAtPeriodEnd: true })
      }

      const subscription = await this.ctx.stripe.subscriptions.cancel(id, {
        cancellation_details: options?.cancellationDetails,
        invoice_now: options?.invoiceNow,
        prorate: options?.prorate,
      })

      this.logger.info('Subscription canceled', { id })
      return subscription
    } catch (error) {
      handleStripeError(error)
    }
  }

  async pause(id: string, options?: PauseSubscriptionOptions): Promise<Subscription> {
    this.logger.debug('Pausing subscription', { id })

    return this.update(id, {
      pauseCollection: {
        behavior: options?.behavior ?? 'void',
        resumesAt: options?.resumeAt,
      },
    })
  }

  async resume(id: string): Promise<Subscription> {
    this.logger.debug('Resuming subscription', { id })

    return this.update(id, {
      pauseCollection: null,
    })
  }

  async changePlan(
    id: string,
    newPriceId: string,
    options?: { proration?: 'create_prorations' | 'none' | 'always_invoice' }
  ): Promise<Subscription> {
    this.logger.debug('Changing subscription plan', { id, newPriceId })

    try {
      // Get current subscription to find the item to update
      const current = await this.get(id)
      const item = current.items.data[0]

      if (!item) {
        throw new Error('Subscription has no items')
      }

      return await this.update(id, {
        items: [
          {
            id: item.id,
            priceId: newPriceId,
          },
        ],
        prorationBehavior: options?.proration ?? 'create_prorations',
      })
    } catch (error) {
      handleStripeError(error)
    }
  }

  async list(customerId: string): Promise<Subscription[]> {
    try {
      const response = await this.ctx.stripe.subscriptions.list({
        customer: customerId,
        expand: ['data.default_payment_method'],
      })
      return response.data
    } catch (error) {
      handleStripeError(error)
    }
  }
}

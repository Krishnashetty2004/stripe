import type {
  CreateMeterOptions,
  GetUsageOptions,
  Meter,
  MeterEventOptions,
  StripeKitContext,
  UsageRecord,
  UsageRecordOptions,
  UsageSummary,
} from '@plutaslabs/stripe-kit-types'
import type Stripe from 'stripe'
import { handleStripeError } from '../errors.js'
import type { Logger } from '../utils/logger.js'

export class UsageService {
  constructor(
    private readonly ctx: StripeKitContext,
    private readonly logger: Logger
  ) {}

  async createMeter(options: CreateMeterOptions): Promise<Meter> {
    this.logger.debug('Creating meter', { eventName: options.eventName })

    try {
      const meter = await this.ctx.stripe.billing.meters.create({
        display_name: options.displayName,
        event_name: options.eventName,
        default_aggregation: {
          formula: (options.aggregation ??
            'sum') as Stripe.Billing.MeterCreateParams.DefaultAggregation.Formula,
        },
        customer_mapping: options.customerMapping
          ? {
              type: options.customerMapping.type,
              event_payload_key: options.customerMapping.eventPayloadKey,
            }
          : undefined,
        value_settings: options.valueSettings
          ? {
              event_payload_key: options.valueSettings.eventPayloadKey,
            }
          : undefined,
      })

      this.logger.info('Meter created', { id: meter.id })
      return meter
    } catch (error) {
      handleStripeError(error)
    }
  }

  async record(options: UsageRecordOptions): Promise<UsageRecord> {
    this.logger.debug('Recording usage', { subscriptionItemId: options.subscriptionItemId })

    try {
      const record = await this.ctx.stripe.subscriptionItems.createUsageRecord(
        options.subscriptionItemId,
        {
          quantity: options.quantity,
          timestamp: options.timestamp ?? Math.floor(Date.now() / 1000),
          action: options.action ?? 'increment',
        }
      )

      this.logger.debug('Usage recorded', { id: record.id })
      return record
    } catch (error) {
      handleStripeError(error)
    }
  }

  async recordBatch(records: UsageRecordOptions[]): Promise<UsageRecord[]> {
    this.logger.debug('Recording batch usage', { count: records.length })
    return Promise.all(records.map((record) => this.record(record)))
  }

  async recordMeterEvent(options: MeterEventOptions): Promise<void> {
    this.logger.debug('Recording meter event', { eventName: options.eventName })

    try {
      // Convert payload values to strings as required by Stripe API
      const payload: { [key: string]: string } = {}
      for (const [key, value] of Object.entries(options.payload)) {
        payload[key] = String(value)
      }

      await this.ctx.stripe.billing.meterEvents.create({
        event_name: options.eventName,
        payload,
        timestamp: options.timestamp ?? Math.floor(Date.now() / 1000),
        identifier: options.identifier,
      })

      this.logger.debug('Meter event recorded')
    } catch (error) {
      handleStripeError(error)
    }
  }

  async get(options: GetUsageOptions): Promise<UsageSummary[]> {
    this.logger.debug('Getting usage', { subscriptionItemId: options.subscriptionItemId })

    try {
      const summaries = await this.ctx.stripe.subscriptionItems.listUsageRecordSummaries(
        options.subscriptionItemId,
        {
          // Note: Stripe's API doesn't support start_time/end_time directly on this endpoint
          // This is a simplified implementation
        }
      )

      return summaries.data.map((summary) => ({
        subscriptionItemId: summary.subscription_item,
        totalUsage: summary.total_usage,
        period: {
          start: summary.period.start ?? 0,
          end: summary.period.end ?? 0,
        },
        invoiceId: summary.invoice ?? undefined,
      }))
    } catch (error) {
      handleStripeError(error)
    }
  }
}

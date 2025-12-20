import type { StripeKitConfig, StripeKitContext } from '@plutaslabs/stripe-kit-types'
import Stripe from 'stripe'
import { CheckoutService } from './services/checkout.js'
import { ConnectService } from './services/connect.js'
import { CustomerService } from './services/customers.js'
import { InvoiceService } from './services/invoices.js'
import { PortalService } from './services/portal.js'
import { SubscriptionService } from './services/subscriptions.js'
import { UsageService } from './services/usage.js'
import { WebhookService } from './services/webhooks.js'
import { type Logger, createLogger } from './utils/logger.js'

const DEFAULT_CONFIG: Partial<StripeKitConfig> = {
  defaultCurrency: 'usd',
  autoRetry: true,
  maxRetries: 3,
  logging: 'info',
  timeout: 80000,
}

export class StripeKit {
  private readonly stripe: Stripe
  private readonly config: Required<StripeKitConfig>
  private readonly logger: Logger
  private readonly context: StripeKitContext

  // Services
  public readonly customers: CustomerService
  public readonly checkout: CheckoutService
  public readonly subscriptions: SubscriptionService
  public readonly webhooks: WebhookService
  public readonly portal: PortalService
  public readonly usage: UsageService
  public readonly connect: ConnectService
  public readonly invoices: InvoiceService

  constructor(config: StripeKitConfig) {
    // Validate required config
    if (!config.secretKey) {
      throw new Error('StripeKit: secretKey is required')
    }

    // Merge with defaults
    this.config = {
      ...DEFAULT_CONFIG,
      ...config,
      webhookSecret: config.webhookSecret ?? '',
    } as Required<StripeKitConfig>

    // Initialize logger
    this.logger = createLogger(this.config.logging)

    // Initialize Stripe client
    this.stripe = new Stripe(this.config.secretKey, {
      apiVersion: '2025-02-24.acacia',
      typescript: true,
      maxNetworkRetries: this.config.autoRetry ? this.config.maxRetries : 0,
      timeout: this.config.timeout,
      appInfo: this.config.appInfo ?? {
        name: 'stripe-kit',
        version: '0.0.1',
        url: 'https://github.com/plutaslabs/stripe-kit',
      },
    })

    // Create context
    this.context = {
      stripe: this.stripe,
      config: this.config,
    }

    // Initialize services
    this.customers = new CustomerService(this.context, this.logger)
    this.checkout = new CheckoutService(this.context, this.logger)
    this.subscriptions = new SubscriptionService(this.context, this.logger)
    this.webhooks = new WebhookService(this.context, this.logger)
    this.portal = new PortalService(this.context, this.logger)
    this.usage = new UsageService(this.context, this.logger)
    this.connect = new ConnectService(this.context, this.logger)
    this.invoices = new InvoiceService(this.context, this.logger)

    this.logger.debug('StripeKit initialized')
  }

  /**
   * Get the underlying Stripe instance for advanced usage
   */
  get raw(): Stripe {
    return this.stripe
  }

  /**
   * Check if running in test mode
   */
  get isTestMode(): boolean {
    return this.config.secretKey.startsWith('sk_test_')
  }

  /**
   * Check if running in live mode
   */
  get isLiveMode(): boolean {
    return this.config.secretKey.startsWith('sk_live_')
  }
}

import type {
  PortalConfiguration,
  PortalConfigurationOptions,
  PortalSessionOptions,
  StripeKitContext,
} from '@plutaslabs/stripe-kit-types'
import type Stripe from 'stripe'
import { handleStripeError } from '../errors.js'
import type { Logger } from '../utils/logger.js'

export class PortalService {
  constructor(
    private readonly ctx: StripeKitContext,
    private readonly logger: Logger
  ) {}

  async createSession(options: PortalSessionOptions): Promise<string> {
    this.logger.debug('Creating portal session', { customerId: options.customerId })

    try {
      const session = await this.ctx.stripe.billingPortal.sessions.create({
        customer: options.customerId,
        return_url: options.returnUrl,
        configuration: options.configuration,
        locale: options.locale as Stripe.BillingPortal.SessionCreateParams.Locale,
        flow_data: options.flowData,
        on_behalf_of: options.onBehalfOf,
      })

      this.logger.info('Portal session created', { id: session.id })
      return session.url
    } catch (error) {
      handleStripeError(error)
    }
  }

  async createConfiguration(options: PortalConfigurationOptions): Promise<PortalConfiguration> {
    this.logger.debug('Creating portal configuration')

    try {
      const config = await this.ctx.stripe.billingPortal.configurations.create({
        business_profile: options.businessProfile,
        features: options.features as Stripe.BillingPortal.ConfigurationCreateParams.Features,
        default_return_url: options.defaultReturnUrl,
        metadata: options.metadata,
      })

      this.logger.info('Portal configuration created', { id: config.id })
      return config
    } catch (error) {
      handleStripeError(error)
    }
  }

  async getConfiguration(id: string): Promise<PortalConfiguration> {
    try {
      return await this.ctx.stripe.billingPortal.configurations.retrieve(id)
    } catch (error) {
      handleStripeError(error)
    }
  }

  async updateConfiguration(
    id: string,
    options: Partial<PortalConfigurationOptions>
  ): Promise<PortalConfiguration> {
    this.logger.debug('Updating portal configuration', { id })

    try {
      const config = await this.ctx.stripe.billingPortal.configurations.update(id, {
        business_profile: options.businessProfile,
        features: options.features as Stripe.BillingPortal.ConfigurationUpdateParams.Features,
        default_return_url: options.defaultReturnUrl,
        metadata: options.metadata,
      })

      this.logger.info('Portal configuration updated', { id })
      return config
    } catch (error) {
      handleStripeError(error)
    }
  }
}

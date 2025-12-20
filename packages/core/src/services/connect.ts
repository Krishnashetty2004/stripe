import type {
  AccountLinkOptions,
  ConnectAccount,
  ConnectChargeOptions,
  CreateConnectAccountOptions,
  Payout,
  PayoutOptions,
  StripeKitContext,
  Transfer,
  TransferOptions,
} from '@plutaslabs/stripe-kit-types'
import { handleStripeError } from '../errors.js'
import type { Logger } from '../utils/logger.js'

export class ConnectService {
  public readonly accounts: ConnectAccountsService
  public readonly charges: ConnectChargesService
  public readonly transfers: ConnectTransfersService
  public readonly payouts: ConnectPayoutsService

  constructor(ctx: StripeKitContext, logger: Logger) {
    this.accounts = new ConnectAccountsService(ctx, logger)
    this.charges = new ConnectChargesService(ctx, logger)
    this.transfers = new ConnectTransfersService(ctx, logger)
    this.payouts = new ConnectPayoutsService(ctx, logger)
  }
}

class ConnectAccountsService {
  constructor(
    private readonly ctx: StripeKitContext,
    private readonly logger: Logger
  ) {}

  async create(options: CreateConnectAccountOptions): Promise<ConnectAccount> {
    this.logger.debug('Creating connect account', { type: options.type })

    try {
      const account = await this.ctx.stripe.accounts.create({
        type: options.type ?? 'express',
        email: options.email,
        country: options.country,
        capabilities: options.capabilities,
        business_type: options.businessType,
        business_profile: options.businessProfile,
        settings: options.settings,
        tos_acceptance: options.tosAcceptance,
        metadata: options.metadata,
      })

      this.logger.info('Connect account created', { id: account.id })
      return account
    } catch (error) {
      handleStripeError(error)
    }
  }

  async get(id: string): Promise<ConnectAccount> {
    try {
      return await this.ctx.stripe.accounts.retrieve(id)
    } catch (error) {
      handleStripeError(error)
    }
  }

  async createLink(options: AccountLinkOptions): Promise<string> {
    this.logger.debug('Creating account link', { accountId: options.accountId })

    try {
      const link = await this.ctx.stripe.accountLinks.create({
        account: options.accountId,
        refresh_url: options.refreshUrl,
        return_url: options.returnUrl,
        type: options.type ?? 'account_onboarding',
        collect: options.collect,
      })

      return link.url
    } catch (error) {
      handleStripeError(error)
    }
  }

  async createLoginLink(accountId: string): Promise<string> {
    try {
      const link = await this.ctx.stripe.accounts.createLoginLink(accountId)
      return link.url
    } catch (error) {
      handleStripeError(error)
    }
  }
}

class ConnectChargesService {
  constructor(
    private readonly ctx: StripeKitContext,
    private readonly logger: Logger
  ) {}

  async create(options: ConnectChargeOptions) {
    this.logger.debug('Creating connect charge', { destination: options.destination })

    try {
      const paymentIntent = await this.ctx.stripe.paymentIntents.create({
        amount: options.amount,
        currency: options.currency ?? this.ctx.config.defaultCurrency,
        customer: options.customerId,
        payment_method: options.paymentMethod,
        description: options.description,
        metadata: options.metadata,
        receipt_email: options.receiptEmail,
        statement_descriptor: options.statementDescriptor,
        application_fee_amount: options.applicationFeeAmount,
        transfer_data: {
          destination: options.destination,
          amount: options.transferData?.amount,
        },
        on_behalf_of: options.onBehalfOf,
        confirm: true,
        automatic_payment_methods: {
          enabled: true,
          allow_redirects: 'never',
        },
      })

      this.logger.info('Connect charge created', { id: paymentIntent.id })
      return paymentIntent
    } catch (error) {
      handleStripeError(error)
    }
  }
}

class ConnectTransfersService {
  constructor(
    private readonly ctx: StripeKitContext,
    private readonly logger: Logger
  ) {}

  async create(options: TransferOptions): Promise<Transfer> {
    this.logger.debug('Creating transfer', { destination: options.destination })

    try {
      const transfer = await this.ctx.stripe.transfers.create({
        amount: options.amount,
        currency: options.currency ?? this.ctx.config.defaultCurrency,
        destination: options.destination,
        source_transaction: options.sourceTransaction,
        description: options.description,
        metadata: options.metadata,
        transfer_group: options.transferGroup,
      })

      this.logger.info('Transfer created', { id: transfer.id })
      return transfer
    } catch (error) {
      handleStripeError(error)
    }
  }
}

class ConnectPayoutsService {
  constructor(
    private readonly ctx: StripeKitContext,
    private readonly logger: Logger
  ) {}

  async create(accountId: string, options: PayoutOptions): Promise<Payout> {
    this.logger.debug('Creating payout', { accountId })

    try {
      const payout = await this.ctx.stripe.payouts.create(
        {
          amount: options.amount,
          currency: options.currency ?? this.ctx.config.defaultCurrency,
          method: options.method ?? 'standard',
          destination: options.destination,
          description: options.description,
          metadata: options.metadata,
          statement_descriptor: options.statementDescriptor,
          source_type: options.sourceType,
        },
        {
          stripeAccount: accountId,
        }
      )

      this.logger.info('Payout created', { id: payout.id })
      return payout
    } catch (error) {
      handleStripeError(error)
    }
  }
}

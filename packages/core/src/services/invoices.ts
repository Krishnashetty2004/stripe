import type {
  CreateInvoiceOptions,
  Invoice,
  InvoiceItem,
  InvoiceItemOptions,
  StripeKitContext,
} from '@plutaslabs/stripe-kit-types'
import type Stripe from 'stripe'
import { handleStripeError } from '../errors.js'
import type { Logger } from '../utils/logger.js'

export class InvoiceService {
  constructor(
    private readonly ctx: StripeKitContext,
    private readonly logger: Logger
  ) {}

  async create(options: CreateInvoiceOptions): Promise<Invoice> {
    this.logger.debug('Creating invoice', { customerId: options.customerId })

    try {
      const invoice = await this.ctx.stripe.invoices.create({
        customer: options.customerId,
        auto_advance: options.autoAdvance,
        collection_method: options.collectionMethod,
        days_until_due: options.daysUntilDue,
        description: options.description,
        footer: options.footer,
        metadata: options.metadata,
        statement_descriptor: options.statementDescriptor,
        custom_fields: options.customFields,
        automatic_tax: options.automaticTax,
        pending_invoice_items_behavior:
          options.pendingInvoiceItemsBehavior as Stripe.InvoiceCreateParams.PendingInvoiceItemsBehavior,
        default_payment_method: options.defaultPaymentMethod,
        default_source: options.defaultSource,
        discounts: options.discounts,
      })

      this.logger.info('Invoice created', { id: invoice.id })
      return invoice
    } catch (error) {
      handleStripeError(error)
    }
  }

  async get(id: string): Promise<Invoice> {
    try {
      return await this.ctx.stripe.invoices.retrieve(id, {
        expand: ['customer', 'subscription', 'payment_intent'],
      })
    } catch (error) {
      handleStripeError(error)
    }
  }

  async finalize(id: string): Promise<Invoice> {
    this.logger.debug('Finalizing invoice', { id })

    try {
      const invoice = await this.ctx.stripe.invoices.finalizeInvoice(id)
      this.logger.info('Invoice finalized', { id })
      return invoice
    } catch (error) {
      handleStripeError(error)
    }
  }

  async send(id: string): Promise<Invoice> {
    this.logger.debug('Sending invoice', { id })

    try {
      const invoice = await this.ctx.stripe.invoices.sendInvoice(id)
      this.logger.info('Invoice sent', { id })
      return invoice
    } catch (error) {
      handleStripeError(error)
    }
  }

  async void(id: string): Promise<Invoice> {
    this.logger.debug('Voiding invoice', { id })

    try {
      const invoice = await this.ctx.stripe.invoices.voidInvoice(id)
      this.logger.info('Invoice voided', { id })
      return invoice
    } catch (error) {
      handleStripeError(error)
    }
  }

  async markUncollectible(id: string): Promise<Invoice> {
    this.logger.debug('Marking invoice uncollectible', { id })

    try {
      const invoice = await this.ctx.stripe.invoices.markUncollectible(id)
      this.logger.info('Invoice marked uncollectible', { id })
      return invoice
    } catch (error) {
      handleStripeError(error)
    }
  }

  async pay(id: string): Promise<Invoice> {
    this.logger.debug('Paying invoice', { id })

    try {
      const invoice = await this.ctx.stripe.invoices.pay(id)
      this.logger.info('Invoice paid', { id })
      return invoice
    } catch (error) {
      handleStripeError(error)
    }
  }

  async addItem(options: InvoiceItemOptions): Promise<InvoiceItem> {
    this.logger.debug('Adding invoice item', { customerId: options.customerId })

    try {
      const item = await this.ctx.stripe.invoiceItems.create({
        customer: options.customerId,
        amount: options.amount,
        currency: options.currency ?? this.ctx.config.defaultCurrency,
        description: options.description,
        invoice: options.invoiceId,
        subscription: options.subscriptionId,
        price: options.priceId,
        quantity: options.quantity,
        metadata: options.metadata,
        tax_rates: options.taxRates,
        discountable: options.discountable,
        period: options.period,
      })

      this.logger.debug('Invoice item added', { id: item.id })
      return item
    } catch (error) {
      handleStripeError(error)
    }
  }

  async list(customerId: string): Promise<Invoice[]> {
    try {
      const response = await this.ctx.stripe.invoices.list({
        customer: customerId,
        expand: ['data.subscription'],
      })
      return response.data
    } catch (error) {
      handleStripeError(error)
    }
  }
}

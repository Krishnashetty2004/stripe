import type {
  CreateCustomerInput,
  Customer,
  ListCustomersParams,
  StripeKitContext,
  UpdateCustomerInput,
} from '@plutaslabs/stripe-kit-types'
import { handleStripeError } from '../errors.js'
import type { Logger } from '../utils/logger.js'

export class CustomerService {
  constructor(
    private readonly ctx: StripeKitContext,
    private readonly logger: Logger
  ) {}

  async create(input: CreateCustomerInput): Promise<Customer> {
    this.logger.debug('Creating customer', { email: input.email })
    try {
      const customer = await this.ctx.stripe.customers.create({
        email: input.email,
        name: input.name,
        phone: input.phone,
        description: input.description,
        metadata: input.metadata,
        address: input.address,
        shipping: input.shipping,
        payment_method: input.paymentMethod,
        invoice_settings: input.invoiceSettings,
      })
      this.logger.info('Customer created', { id: customer.id })
      return customer
    } catch (error) {
      handleStripeError(error)
    }
  }

  async get(id: string): Promise<Customer> {
    this.logger.debug('Getting customer', { id })
    try {
      return (await this.ctx.stripe.customers.retrieve(id)) as Customer
    } catch (error) {
      handleStripeError(error)
    }
  }

  async update(id: string, input: UpdateCustomerInput): Promise<Customer> {
    this.logger.debug('Updating customer', { id })
    try {
      const customer = await this.ctx.stripe.customers.update(id, {
        email: input.email,
        name: input.name,
        phone: input.phone,
        description: input.description,
        metadata: input.metadata,
        address: input.address,
        shipping: input.shipping,
        default_source: input.defaultPaymentMethod,
        invoice_settings: input.invoiceSettings,
      })
      this.logger.info('Customer updated', { id })
      return customer
    } catch (error) {
      handleStripeError(error)
    }
  }

  async delete(id: string): Promise<void> {
    this.logger.debug('Deleting customer', { id })
    try {
      await this.ctx.stripe.customers.del(id)
      this.logger.info('Customer deleted', { id })
    } catch (error) {
      handleStripeError(error)
    }
  }

  async list(params?: ListCustomersParams): Promise<Customer[]> {
    this.logger.debug('Listing customers', { ...params })
    try {
      const response = await this.ctx.stripe.customers.list({
        limit: params?.limit,
        starting_after: params?.startingAfter,
        ending_before: params?.endingBefore,
        email: params?.email,
        created: params?.created,
      })
      return response.data
    } catch (error) {
      handleStripeError(error)
    }
  }

  async search(query: string): Promise<Customer[]> {
    this.logger.debug('Searching customers', { query })
    try {
      const response = await this.ctx.stripe.customers.search({
        query,
      })
      return response.data
    } catch (error) {
      handleStripeError(error)
    }
  }

  async getOrCreate(email: string, data?: Omit<CreateCustomerInput, 'email'>): Promise<Customer> {
    this.logger.debug('Get or create customer', { email })
    const existing = await this.list({ email, limit: 1 })
    if (existing.length > 0 && existing[0]) {
      return existing[0]
    }
    return this.create({ email, ...data })
  }
}

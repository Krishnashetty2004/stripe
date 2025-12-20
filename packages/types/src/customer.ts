import type Stripe from 'stripe'

export interface CreateCustomerInput {
  email: string
  name?: string
  phone?: string
  description?: string
  metadata?: Record<string, string>
  address?: Stripe.AddressParam
  shipping?: Stripe.CustomerCreateParams.Shipping
  paymentMethod?: string
  invoiceSettings?: Stripe.CustomerCreateParams.InvoiceSettings
}

export interface UpdateCustomerInput {
  email?: string
  name?: string
  phone?: string
  description?: string
  metadata?: Record<string, string>
  address?: Stripe.AddressParam
  shipping?: Stripe.CustomerUpdateParams.Shipping
  defaultPaymentMethod?: string
  invoiceSettings?: Stripe.CustomerUpdateParams.InvoiceSettings
}

export interface ListCustomersParams {
  limit?: number
  startingAfter?: string
  endingBefore?: string
  email?: string
  created?: Stripe.RangeQueryParam
}

export type Customer = Stripe.Customer
export type CustomerDeleted = Stripe.DeletedCustomer

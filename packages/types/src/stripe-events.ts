import type Stripe from 'stripe'

// Common event types with their data
export type CheckoutSessionCompletedEvent = Stripe.Event & {
  type: 'checkout.session.completed'
  data: { object: Stripe.Checkout.Session }
}

export type CheckoutSessionExpiredEvent = Stripe.Event & {
  type: 'checkout.session.expired'
  data: { object: Stripe.Checkout.Session }
}

export type CustomerCreatedEvent = Stripe.Event & {
  type: 'customer.created'
  data: { object: Stripe.Customer }
}

export type CustomerUpdatedEvent = Stripe.Event & {
  type: 'customer.updated'
  data: { object: Stripe.Customer; previous_attributes?: Partial<Stripe.Customer> }
}

export type CustomerDeletedEvent = Stripe.Event & {
  type: 'customer.deleted'
  data: { object: Stripe.Customer }
}

export type CustomerSubscriptionCreatedEvent = Stripe.Event & {
  type: 'customer.subscription.created'
  data: { object: Stripe.Subscription }
}

export type CustomerSubscriptionUpdatedEvent = Stripe.Event & {
  type: 'customer.subscription.updated'
  data: { object: Stripe.Subscription; previous_attributes?: Partial<Stripe.Subscription> }
}

export type CustomerSubscriptionDeletedEvent = Stripe.Event & {
  type: 'customer.subscription.deleted'
  data: { object: Stripe.Subscription }
}

export type CustomerSubscriptionPausedEvent = Stripe.Event & {
  type: 'customer.subscription.paused'
  data: { object: Stripe.Subscription }
}

export type CustomerSubscriptionResumedEvent = Stripe.Event & {
  type: 'customer.subscription.resumed'
  data: { object: Stripe.Subscription }
}

export type CustomerSubscriptionTrialWillEndEvent = Stripe.Event & {
  type: 'customer.subscription.trial_will_end'
  data: { object: Stripe.Subscription }
}

export type InvoiceCreatedEvent = Stripe.Event & {
  type: 'invoice.created'
  data: { object: Stripe.Invoice }
}

export type InvoiceFinalizedEvent = Stripe.Event & {
  type: 'invoice.finalized'
  data: { object: Stripe.Invoice }
}

export type InvoicePaidEvent = Stripe.Event & {
  type: 'invoice.paid'
  data: { object: Stripe.Invoice }
}

export type InvoicePaymentFailedEvent = Stripe.Event & {
  type: 'invoice.payment_failed'
  data: { object: Stripe.Invoice }
}

export type InvoicePaymentSucceededEvent = Stripe.Event & {
  type: 'invoice.payment_succeeded'
  data: { object: Stripe.Invoice }
}

export type InvoiceUpcomingEvent = Stripe.Event & {
  type: 'invoice.upcoming'
  data: { object: Stripe.Invoice }
}

export type PaymentIntentCreatedEvent = Stripe.Event & {
  type: 'payment_intent.created'
  data: { object: Stripe.PaymentIntent }
}

export type PaymentIntentSucceededEvent = Stripe.Event & {
  type: 'payment_intent.succeeded'
  data: { object: Stripe.PaymentIntent }
}

export type PaymentIntentPaymentFailedEvent = Stripe.Event & {
  type: 'payment_intent.payment_failed'
  data: { object: Stripe.PaymentIntent }
}

export type PaymentIntentCanceledEvent = Stripe.Event & {
  type: 'payment_intent.canceled'
  data: { object: Stripe.PaymentIntent }
}

export type PaymentMethodAttachedEvent = Stripe.Event & {
  type: 'payment_method.attached'
  data: { object: Stripe.PaymentMethod }
}

export type PaymentMethodDetachedEvent = Stripe.Event & {
  type: 'payment_method.detached'
  data: { object: Stripe.PaymentMethod }
}

export type ChargeSucceededEvent = Stripe.Event & {
  type: 'charge.succeeded'
  data: { object: Stripe.Charge }
}

export type ChargeFailedEvent = Stripe.Event & {
  type: 'charge.failed'
  data: { object: Stripe.Charge }
}

export type ChargeRefundedEvent = Stripe.Event & {
  type: 'charge.refunded'
  data: { object: Stripe.Charge }
}

export type ChargeDisputeCreatedEvent = Stripe.Event & {
  type: 'charge.dispute.created'
  data: { object: Stripe.Dispute }
}

export type ChargeDisputeClosedEvent = Stripe.Event & {
  type: 'charge.dispute.closed'
  data: { object: Stripe.Dispute }
}

// Connect events
export type AccountUpdatedEvent = Stripe.Event & {
  type: 'account.updated'
  data: { object: Stripe.Account }
}

export type AccountApplicationAuthorizedEvent = Stripe.Event & {
  type: 'account.application.authorized'
  data: { object: Stripe.Application }
}

export type AccountApplicationDeauthorizedEvent = Stripe.Event & {
  type: 'account.application.deauthorized'
  data: { object: Stripe.Application }
}

export type TransferCreatedEvent = Stripe.Event & {
  type: 'transfer.created'
  data: { object: Stripe.Transfer }
}

export type PayoutCreatedEvent = Stripe.Event & {
  type: 'payout.created'
  data: { object: Stripe.Payout }
}

export type PayoutPaidEvent = Stripe.Event & {
  type: 'payout.paid'
  data: { object: Stripe.Payout }
}

export type PayoutFailedEvent = Stripe.Event & {
  type: 'payout.failed'
  data: { object: Stripe.Payout }
}

// Billing Portal events
export type BillingPortalSessionCreatedEvent = Stripe.Event & {
  type: 'billing_portal.session.created'
  data: { object: Stripe.BillingPortal.Session }
}

// Product/Price events
export type ProductCreatedEvent = Stripe.Event & {
  type: 'product.created'
  data: { object: Stripe.Product }
}

export type ProductUpdatedEvent = Stripe.Event & {
  type: 'product.updated'
  data: { object: Stripe.Product }
}

export type PriceCreatedEvent = Stripe.Event & {
  type: 'price.created'
  data: { object: Stripe.Price }
}

export type PriceUpdatedEvent = Stripe.Event & {
  type: 'price.updated'
  data: { object: Stripe.Price }
}

// Union of all typed events
export type TypedStripeEvent =
  | CheckoutSessionCompletedEvent
  | CheckoutSessionExpiredEvent
  | CustomerCreatedEvent
  | CustomerUpdatedEvent
  | CustomerDeletedEvent
  | CustomerSubscriptionCreatedEvent
  | CustomerSubscriptionUpdatedEvent
  | CustomerSubscriptionDeletedEvent
  | CustomerSubscriptionPausedEvent
  | CustomerSubscriptionResumedEvent
  | CustomerSubscriptionTrialWillEndEvent
  | InvoiceCreatedEvent
  | InvoiceFinalizedEvent
  | InvoicePaidEvent
  | InvoicePaymentFailedEvent
  | InvoicePaymentSucceededEvent
  | InvoiceUpcomingEvent
  | PaymentIntentCreatedEvent
  | PaymentIntentSucceededEvent
  | PaymentIntentPaymentFailedEvent
  | PaymentIntentCanceledEvent
  | PaymentMethodAttachedEvent
  | PaymentMethodDetachedEvent
  | ChargeSucceededEvent
  | ChargeFailedEvent
  | ChargeRefundedEvent
  | ChargeDisputeCreatedEvent
  | ChargeDisputeClosedEvent
  | AccountUpdatedEvent
  | AccountApplicationAuthorizedEvent
  | AccountApplicationDeauthorizedEvent
  | TransferCreatedEvent
  | PayoutCreatedEvent
  | PayoutPaidEvent
  | PayoutFailedEvent
  | BillingPortalSessionCreatedEvent
  | ProductCreatedEvent
  | ProductUpdatedEvent
  | PriceCreatedEvent
  | PriceUpdatedEvent

import type Stripe from 'stripe'

export class StripeKitError extends Error {
  public readonly code?: string

  constructor(message: string, code?: string, cause?: Error) {
    super(message, { cause })
    this.name = 'StripeKitError'
    this.code = code
    Error.captureStackTrace?.(this, this.constructor)
  }
}

export class ConfigurationError extends StripeKitError {
  constructor(message: string) {
    super(message, 'CONFIGURATION_ERROR')
    this.name = 'ConfigurationError'
  }
}

export class WebhookVerificationError extends StripeKitError {
  constructor(message: string, cause?: Error) {
    super(message, 'WEBHOOK_VERIFICATION_ERROR', cause)
    this.name = 'WebhookVerificationError'
  }
}

export class PaymentError extends StripeKitError {
  constructor(
    message: string,
    public readonly stripeError?: Stripe.errors.StripeError
  ) {
    super(message, stripeError?.code, stripeError as unknown as Error)
    this.name = 'PaymentError'
  }
}

export class SubscriptionError extends StripeKitError {
  constructor(
    message: string,
    public readonly stripeError?: Stripe.errors.StripeError
  ) {
    super(message, stripeError?.code, stripeError as unknown as Error)
    this.name = 'SubscriptionError'
  }
}

export class CustomerError extends StripeKitError {
  constructor(
    message: string,
    public readonly stripeError?: Stripe.errors.StripeError
  ) {
    super(message, stripeError?.code, stripeError as unknown as Error)
    this.name = 'CustomerError'
  }
}

export function isStripeError(error: unknown): error is Stripe.errors.StripeError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'type' in error &&
    typeof (error as Stripe.errors.StripeError).type === 'string'
  )
}

export function handleStripeError(error: unknown): never {
  if (isStripeError(error)) {
    switch (error.type) {
      case 'StripeCardError':
        throw new PaymentError(`Card error: ${error.message}`, error)
      case 'StripeInvalidRequestError':
        throw new StripeKitError(`Invalid request: ${error.message}`, error.code, error as Error)
      case 'StripeAPIError':
        throw new StripeKitError(`Stripe API error: ${error.message}`, error.code, error as Error)
      case 'StripeConnectionError':
        throw new StripeKitError(`Connection error: ${error.message}`, error.code, error as Error)
      case 'StripeAuthenticationError':
        throw new ConfigurationError(`Authentication failed: ${error.message}`)
      case 'StripeRateLimitError':
        throw new StripeKitError(
          `Rate limit exceeded: ${error.message}`,
          'RATE_LIMIT',
          error as Error
        )
      default:
        throw new StripeKitError(`Stripe error: ${error.message}`, error.code, error as Error)
    }
  }

  if (error instanceof Error) {
    throw new StripeKitError(error.message, undefined, error)
  }

  throw new StripeKitError('An unknown error occurred')
}

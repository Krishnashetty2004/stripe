import { beforeEach, describe, expect, it, vi } from 'vitest'
import { StripeKit } from '../../src/stripe-kit'

const mockEvent = {
  id: 'evt_test123',
  type: 'checkout.session.completed',
  data: {
    object: {
      id: 'cs_test123',
      customer: 'cus_test123',
      customer_email: 'test@example.com',
    },
  },
}

vi.mock('stripe', () => ({
  default: vi.fn().mockImplementation(() => ({
    webhooks: {
      constructEvent: vi.fn().mockImplementation((payload, signature, _secret) => {
        if (signature === 'invalid_signature') {
          throw new Error('Invalid signature')
        }
        return JSON.parse(payload.toString())
      }),
    },
  })),
}))

describe('WebhookService', () => {
  let stripe: StripeKit

  beforeEach(() => {
    vi.clearAllMocks()
    stripe = new StripeKit({
      secretKey: 'sk_test_123',
      webhookSecret: 'whsec_test123',
    })
  })

  describe('constructEvent', () => {
    it('should construct event from valid payload', () => {
      const event = stripe.webhooks.constructEvent(
        JSON.stringify(mockEvent),
        'valid_signature',
        'whsec_test123'
      )

      expect(event).toBeDefined()
      expect(event.type).toBe('checkout.session.completed')
    })

    it('should throw on invalid signature', () => {
      expect(() =>
        stripe.webhooks.constructEvent(
          JSON.stringify(mockEvent),
          'invalid_signature',
          'whsec_test123'
        )
      ).toThrow()
    })
  })

  describe('handler', () => {
    it('should call correct handler for event type', async () => {
      const checkoutHandler = vi.fn()

      const handler = stripe.webhooks.handler({
        'checkout.session.completed': checkoutHandler,
      })

      await handler(JSON.stringify(mockEvent), 'valid_signature')

      expect(checkoutHandler).toHaveBeenCalledTimes(1)
    })

    it('should call catch-all handler for unhandled events', async () => {
      const catchAllHandler = vi.fn()

      const handler = stripe.webhooks.handler({
        '*': catchAllHandler,
      })

      await handler(JSON.stringify(mockEvent), 'valid_signature')

      expect(catchAllHandler).toHaveBeenCalledTimes(1)
    })

    it('should return result with received flag', async () => {
      const handler = stripe.webhooks.handler({
        'checkout.session.completed': vi.fn(),
      })

      const result = await handler(JSON.stringify(mockEvent), 'valid_signature')

      expect(result).toEqual({
        received: true,
        type: 'checkout.session.completed',
      })
    })

    it('should handle multiple event types', async () => {
      const checkoutHandler = vi.fn()
      const subscriptionHandler = vi.fn()

      const handler = stripe.webhooks.handler({
        'checkout.session.completed': checkoutHandler,
        'customer.subscription.created': subscriptionHandler,
      })

      await handler(JSON.stringify(mockEvent), 'valid_signature')

      expect(checkoutHandler).toHaveBeenCalled()
      expect(subscriptionHandler).not.toHaveBeenCalled()
    })
  })
})

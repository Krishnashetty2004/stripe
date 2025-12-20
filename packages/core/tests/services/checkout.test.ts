import { beforeEach, describe, expect, it, vi } from 'vitest'
import { StripeKit } from '../../src/stripe-kit'

const mockStripeCheckout = {
  sessions: {
    create: vi.fn().mockResolvedValue({
      id: 'cs_test123',
      url: 'https://checkout.stripe.com/pay/cs_test123',
      customer_email: 'test@example.com',
    }),
    retrieve: vi.fn().mockResolvedValue({
      id: 'cs_test123',
      payment_status: 'paid',
      customer_email: 'test@example.com',
      subscription: 'sub_123',
    }),
  },
}

const mockStripePaymentIntents = {
  create: vi.fn().mockResolvedValue({
    id: 'pi_test123',
    client_secret: 'pi_test123_secret',
    amount: 2000,
    currency: 'usd',
  }),
}

vi.mock('stripe', () => ({
  default: vi.fn().mockImplementation(() => ({
    checkout: mockStripeCheckout,
    paymentIntents: mockStripePaymentIntents,
  })),
}))

describe('CheckoutService', () => {
  let stripe: StripeKit

  beforeEach(() => {
    vi.clearAllMocks()
    stripe = new StripeKit({ secretKey: 'sk_test_123' })
  })

  describe('createSession', () => {
    it('should create a subscription checkout session', async () => {
      const session = await stripe.checkout.createSession({
        mode: 'subscription',
        priceIds: ['price_123'],
        successUrl: '/success',
        cancelUrl: '/cancel',
      })

      expect(session).toBeDefined()
      expect(session.id).toBe('cs_test123')
      expect(session.url).toContain('checkout.stripe.com')
    })

    it('should create a payment checkout session', async () => {
      await stripe.checkout.createSession({
        mode: 'payment',
        lineItems: [{ priceId: 'price_123', quantity: 2 }],
        successUrl: '/success',
        cancelUrl: '/cancel',
      })

      expect(mockStripeCheckout.sessions.create).toHaveBeenCalled()
    })

    it('should include customer email', async () => {
      await stripe.checkout.createSession({
        mode: 'subscription',
        priceIds: ['price_123'],
        customerEmail: 'test@example.com',
        successUrl: '/success',
        cancelUrl: '/cancel',
      })

      expect(mockStripeCheckout.sessions.create).toHaveBeenCalled()
    })

    it('should include trial days', async () => {
      await stripe.checkout.createSession({
        mode: 'subscription',
        priceIds: ['price_123'],
        trialDays: 14,
        successUrl: '/success',
        cancelUrl: '/cancel',
      })

      expect(mockStripeCheckout.sessions.create).toHaveBeenCalled()
    })

    it('should allow promotion codes', async () => {
      await stripe.checkout.createSession({
        mode: 'subscription',
        priceIds: ['price_123'],
        allowPromotionCodes: true,
        successUrl: '/success',
        cancelUrl: '/cancel',
      })

      expect(mockStripeCheckout.sessions.create).toHaveBeenCalled()
    })
  })

  describe('getSession', () => {
    it('should retrieve a checkout session', async () => {
      const session = await stripe.checkout.getSession('cs_test123')

      expect(session).toBeDefined()
      expect(session.id).toBe('cs_test123')
      expect(session.payment_status).toBe('paid')
    })
  })

  describe('createPaymentIntent', () => {
    it('should create a payment intent', async () => {
      const paymentIntent = await stripe.checkout.createPaymentIntent({
        amount: 2000,
        currency: 'usd',
      })

      expect(paymentIntent).toBeDefined()
      expect(paymentIntent.id).toBe('pi_test123')
      expect(paymentIntent.client_secret).toBeDefined()
    })

    it('should include customer ID', async () => {
      await stripe.checkout.createPaymentIntent({
        amount: 2000,
        currency: 'usd',
        customerId: 'cus_123',
      })

      expect(mockStripePaymentIntents.create).toHaveBeenCalled()
    })

    it('should include metadata', async () => {
      await stripe.checkout.createPaymentIntent({
        amount: 2000,
        currency: 'usd',
        metadata: { orderId: 'order_123' },
      })

      expect(mockStripePaymentIntents.create).toHaveBeenCalled()
    })
  })
})

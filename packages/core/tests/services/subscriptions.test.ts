import { beforeEach, describe, expect, it, vi } from 'vitest'
import { StripeKit } from '../../src/stripe-kit'

const mockStripeSubscriptions = {
  create: vi.fn().mockResolvedValue({
    id: 'sub_test123',
    customer: 'cus_test123',
    status: 'active',
    items: {
      data: [{ id: 'si_123', price: { id: 'price_123' } }],
    },
  }),
  retrieve: vi.fn().mockResolvedValue({
    id: 'sub_test123',
    status: 'active',
    items: {
      data: [{ id: 'si_123', price: { id: 'price_123' } }],
    },
  }),
  update: vi.fn().mockResolvedValue({
    id: 'sub_test123',
    status: 'active',
  }),
  cancel: vi.fn().mockResolvedValue({
    id: 'sub_test123',
    status: 'canceled',
  }),
  list: vi.fn().mockResolvedValue({
    data: [{ id: 'sub_1' }, { id: 'sub_2' }],
  }),
  resume: vi.fn().mockResolvedValue({
    id: 'sub_test123',
    status: 'active',
  }),
}

vi.mock('stripe', () => ({
  default: vi.fn().mockImplementation(() => ({
    subscriptions: mockStripeSubscriptions,
  })),
}))

describe('SubscriptionService', () => {
  let stripe: StripeKit

  beforeEach(() => {
    vi.clearAllMocks()
    stripe = new StripeKit({ secretKey: 'sk_test_123' })
  })

  describe('create', () => {
    it('should create a subscription', async () => {
      const subscription = await stripe.subscriptions.create({
        customerId: 'cus_test123',
        priceId: 'price_123',
      })

      expect(subscription).toBeDefined()
      expect(subscription.id).toBe('sub_test123')
      expect(subscription.status).toBe('active')
    })

    it('should create a subscription with trial', async () => {
      await stripe.subscriptions.create({
        customerId: 'cus_test123',
        priceId: 'price_123',
        trial: { days: 14 },
      })

      expect(mockStripeSubscriptions.create).toHaveBeenCalled()
    })

    it('should create a subscription with metadata', async () => {
      await stripe.subscriptions.create({
        customerId: 'cus_test123',
        priceId: 'price_123',
        metadata: { userId: 'user_123' },
      })

      expect(mockStripeSubscriptions.create).toHaveBeenCalled()
    })
  })

  describe('get', () => {
    it('should retrieve a subscription', async () => {
      const subscription = await stripe.subscriptions.get('sub_test123')

      expect(subscription.id).toBe('sub_test123')
      expect(mockStripeSubscriptions.retrieve).toHaveBeenCalledWith('sub_test123', {
        expand: ['customer', 'default_payment_method', 'latest_invoice'],
      })
    })
  })

  describe('update', () => {
    it('should update a subscription', async () => {
      const subscription = await stripe.subscriptions.update('sub_test123', {
        metadata: { key: 'value' },
      })

      expect(subscription).toBeDefined()
      expect(mockStripeSubscriptions.update).toHaveBeenCalled()
    })
  })

  describe('cancel', () => {
    it('should cancel a subscription immediately', async () => {
      const subscription = await stripe.subscriptions.cancel('sub_test123')

      expect(subscription.status).toBe('canceled')
    })

    it('should cancel at period end', async () => {
      await stripe.subscriptions.cancel('sub_test123', { at: 'period_end' })

      expect(mockStripeSubscriptions.update).toHaveBeenCalledWith('sub_test123', {
        cancel_at_period_end: true,
      })
    })
  })

  describe('pause', () => {
    it('should pause a subscription', async () => {
      await stripe.subscriptions.pause('sub_test123')

      expect(mockStripeSubscriptions.update).toHaveBeenCalled()
    })
  })

  describe('resume', () => {
    it('should resume a subscription', async () => {
      const subscription = await stripe.subscriptions.resume('sub_test123')

      expect(subscription).toBeDefined()
    })
  })

  describe('list', () => {
    it('should list subscriptions for a customer', async () => {
      const subscriptions = await stripe.subscriptions.list('cus_test123')

      expect(subscriptions).toHaveLength(2)
    })
  })

  describe('changePlan', () => {
    it('should change subscription plan', async () => {
      await stripe.subscriptions.changePlan('sub_test123', 'price_new')

      expect(mockStripeSubscriptions.update).toHaveBeenCalled()
    })
  })
})

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { StripeKit } from '../../src/stripe-kit'

const mockStripeCustomers = {
  create: vi.fn().mockResolvedValue({
    id: 'cus_test123',
    email: 'test@example.com',
    name: 'Test User',
    metadata: {},
  }),
  retrieve: vi.fn().mockResolvedValue({
    id: 'cus_test123',
    email: 'test@example.com',
    name: 'Test User',
  }),
  update: vi.fn().mockResolvedValue({
    id: 'cus_test123',
    email: 'updated@example.com',
    name: 'Updated User',
  }),
  del: vi.fn().mockResolvedValue({
    id: 'cus_test123',
    deleted: true,
  }),
  list: vi.fn().mockResolvedValue({
    data: [
      { id: 'cus_1', email: 'user1@example.com' },
      { id: 'cus_2', email: 'user2@example.com' },
    ],
  }),
  search: vi.fn().mockResolvedValue({
    data: [{ id: 'cus_1', email: 'user1@example.com' }],
  }),
}

vi.mock('stripe', () => ({
  default: vi.fn().mockImplementation(() => ({
    customers: mockStripeCustomers,
  })),
}))

describe('CustomerService', () => {
  let stripe: StripeKit

  beforeEach(() => {
    vi.clearAllMocks()
    stripe = new StripeKit({ secretKey: 'sk_test_123' })
  })

  describe('create', () => {
    it('should create a customer with email', async () => {
      const customer = await stripe.customers.create({
        email: 'test@example.com',
      })

      expect(customer).toBeDefined()
      expect(customer.id).toBe('cus_test123')
      expect(customer.email).toBe('test@example.com')
      expect(mockStripeCustomers.create).toHaveBeenCalledWith({
        email: 'test@example.com',
      })
    })

    it('should create a customer with name and metadata', async () => {
      await stripe.customers.create({
        email: 'test@example.com',
        name: 'Test User',
        metadata: { userId: '123' },
      })

      expect(mockStripeCustomers.create).toHaveBeenCalledWith({
        email: 'test@example.com',
        name: 'Test User',
        metadata: { userId: '123' },
      })
    })
  })

  describe('get', () => {
    it('should retrieve a customer by ID', async () => {
      const customer = await stripe.customers.get('cus_test123')

      expect(customer).toBeDefined()
      expect(customer.id).toBe('cus_test123')
      expect(mockStripeCustomers.retrieve).toHaveBeenCalledWith('cus_test123')
    })
  })

  describe('update', () => {
    it('should update customer properties', async () => {
      const customer = await stripe.customers.update('cus_test123', {
        email: 'updated@example.com',
        name: 'Updated User',
      })

      expect(customer.email).toBe('updated@example.com')
      expect(mockStripeCustomers.update).toHaveBeenCalledWith('cus_test123', {
        email: 'updated@example.com',
        name: 'Updated User',
      })
    })
  })

  describe('delete', () => {
    it('should delete a customer', async () => {
      await expect(stripe.customers.delete('cus_test123')).resolves.not.toThrow()
      expect(mockStripeCustomers.del).toHaveBeenCalledWith('cus_test123')
    })
  })

  describe('list', () => {
    it('should list customers', async () => {
      const customers = await stripe.customers.list()

      expect(customers).toHaveLength(2)
      expect(customers[0]?.email).toBe('user1@example.com')
    })

    it('should filter customers by email', async () => {
      await stripe.customers.list({ email: 'user1@example.com' })

      expect(mockStripeCustomers.list).toHaveBeenCalled()
    })
  })

  describe('search', () => {
    it('should search customers by query', async () => {
      const customers = await stripe.customers.search('email:"user1@example.com"')

      expect(customers).toHaveLength(1)
      expect(mockStripeCustomers.search).toHaveBeenCalledWith({
        query: 'email:"user1@example.com"',
      })
    })
  })
})

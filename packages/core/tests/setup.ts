import { afterAll, beforeAll, vi } from 'vitest'

// Mock Stripe
vi.mock('stripe', () => {
  return {
    default: vi.fn().mockImplementation(() => ({
      customers: {
        create: vi.fn(),
        retrieve: vi.fn(),
        update: vi.fn(),
        del: vi.fn(),
        list: vi.fn(),
        search: vi.fn(),
      },
      checkout: {
        sessions: {
          create: vi.fn(),
          retrieve: vi.fn(),
        },
      },
      subscriptions: {
        create: vi.fn(),
        retrieve: vi.fn(),
        update: vi.fn(),
        cancel: vi.fn(),
        list: vi.fn(),
      },
      paymentIntents: {
        create: vi.fn(),
      },
      paymentLinks: {
        create: vi.fn(),
      },
      billingPortal: {
        sessions: {
          create: vi.fn(),
        },
        configurations: {
          create: vi.fn(),
          retrieve: vi.fn(),
          update: vi.fn(),
        },
      },
      webhooks: {
        constructEvent: vi.fn(),
      },
      billing: {
        meters: {
          create: vi.fn(),
        },
        meterEvents: {
          create: vi.fn(),
        },
      },
      subscriptionItems: {
        createUsageRecord: vi.fn(),
        listUsageRecordSummaries: vi.fn(),
      },
      accounts: {
        create: vi.fn(),
        retrieve: vi.fn(),
        createLoginLink: vi.fn(),
      },
      accountLinks: {
        create: vi.fn(),
      },
      transfers: {
        create: vi.fn(),
      },
      payouts: {
        create: vi.fn(),
      },
      invoices: {
        create: vi.fn(),
        retrieve: vi.fn(),
        finalizeInvoice: vi.fn(),
        sendInvoice: vi.fn(),
        voidInvoice: vi.fn(),
        markUncollectible: vi.fn(),
        pay: vi.fn(),
        list: vi.fn(),
      },
      invoiceItems: {
        create: vi.fn(),
      },
    })),
  }
})

beforeAll(() => {
  // Setup
})

afterAll(() => {
  // Cleanup
})

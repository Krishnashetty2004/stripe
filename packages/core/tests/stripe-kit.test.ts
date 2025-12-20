import { describe, expect, it } from 'vitest'
import { StripeKit } from '../src/stripe-kit.js'

describe('StripeKit', () => {
  it('should initialize with valid config', () => {
    const kit = new StripeKit({
      secretKey: 'sk_test_123',
    })

    expect(kit).toBeDefined()
    expect(kit.customers).toBeDefined()
    expect(kit.checkout).toBeDefined()
    expect(kit.subscriptions).toBeDefined()
    expect(kit.webhooks).toBeDefined()
    expect(kit.portal).toBeDefined()
    expect(kit.usage).toBeDefined()
    expect(kit.connect).toBeDefined()
    expect(kit.invoices).toBeDefined()
  })

  it('should throw error without secret key', () => {
    expect(() => new StripeKit({} as never)).toThrow('secretKey is required')
  })

  it('should detect test mode', () => {
    const kit = new StripeKit({
      secretKey: 'sk_test_123',
    })

    expect(kit.isTestMode).toBe(true)
    expect(kit.isLiveMode).toBe(false)
  })

  it('should detect live mode', () => {
    const kit = new StripeKit({
      secretKey: 'sk_live_123',
    })

    expect(kit.isTestMode).toBe(false)
    expect(kit.isLiveMode).toBe(true)
  })

  it('should expose raw Stripe instance', () => {
    const kit = new StripeKit({
      secretKey: 'sk_test_123',
    })

    expect(kit.raw).toBeDefined()
  })
})

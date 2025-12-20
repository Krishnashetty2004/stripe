import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { CheckoutButton, PricingTable, StripeKitProvider } from '../src'

// Mock fetch
const mockFetch = vi.fn()
global.fetch = mockFetch

describe('StripeKitProvider', () => {
  beforeEach(() => {
    mockFetch.mockReset()
  })

  it('renders children', () => {
    render(
      <StripeKitProvider publishableKey="pk_test_123">
        <div data-testid="child">Hello</div>
      </StripeKitProvider>
    )

    expect(screen.getByTestId('child')).toBeDefined()
  })

  it('throws error when context is used outside provider', () => {
    // This would normally throw, but we need to catch it
    expect(() => {
      render(<CheckoutButton priceId="price_123" />)
    }).toThrow('useStripeKitContext must be used within a StripeKitProvider')
  })
})

describe('CheckoutButton', () => {
  beforeEach(() => {
    mockFetch.mockReset()
  })

  it('renders with default text', () => {
    render(
      <StripeKitProvider publishableKey="pk_test_123">
        <CheckoutButton priceId="price_123" />
      </StripeKitProvider>
    )

    expect(screen.getByText('Subscribe')).toBeDefined()
  })

  it('renders with custom text', () => {
    render(
      <StripeKitProvider publishableKey="pk_test_123">
        <CheckoutButton priceId="price_123">Buy Now</CheckoutButton>
      </StripeKitProvider>
    )

    expect(screen.getByText('Buy Now')).toBeDefined()
  })

  it('shows loading state when clicked', async () => {
    mockFetch.mockImplementation(
      () =>
        new Promise((resolve) =>
          setTimeout(
            () =>
              resolve({
                ok: true,
                json: () =>
                  Promise.resolve({ sessionId: 'cs_123', url: 'https://checkout.stripe.com' }),
              }),
            100
          )
        )
    )

    render(
      <StripeKitProvider publishableKey="pk_test_123">
        <CheckoutButton priceId="price_123" loadingText="Please wait..." />
      </StripeKitProvider>
    )

    const button = screen.getByRole('button')
    fireEvent.click(button)

    expect(screen.getByText('Please wait...')).toBeDefined()
  })

  it('can be disabled', () => {
    render(
      <StripeKitProvider publishableKey="pk_test_123">
        <CheckoutButton priceId="price_123" disabled />
      </StripeKitProvider>
    )

    const button = screen.getByRole('button')
    expect(button).toHaveProperty('disabled', true)
  })
})

describe('PricingTable', () => {
  const plans = [
    {
      id: 'basic',
      priceId: 'price_basic',
      name: 'Basic',
      description: 'For individuals',
      price: 999,
      interval: 'month' as const,
      features: ['Feature 1', 'Feature 2'],
    },
    {
      id: 'pro',
      priceId: 'price_pro',
      name: 'Pro',
      description: 'For teams',
      price: 2999,
      interval: 'month' as const,
      features: ['Feature 1', 'Feature 2', 'Feature 3'],
      highlighted: true,
      badge: 'Most Popular',
    },
  ]

  beforeEach(() => {
    mockFetch.mockReset()
  })

  it('renders all plans', () => {
    render(
      <StripeKitProvider publishableKey="pk_test_123">
        <PricingTable plans={plans} />
      </StripeKitProvider>
    )

    expect(screen.getByText('Basic')).toBeDefined()
    expect(screen.getByText('Pro')).toBeDefined()
  })

  it('renders plan features', () => {
    render(
      <StripeKitProvider publishableKey="pk_test_123">
        <PricingTable plans={plans} />
      </StripeKitProvider>
    )

    expect(screen.getAllByText('Feature 1').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Feature 3').length).toBeGreaterThan(0)
  })

  it('renders badges', () => {
    render(
      <StripeKitProvider publishableKey="pk_test_123">
        <PricingTable plans={plans} />
      </StripeKitProvider>
    )

    expect(screen.getByText('Most Popular')).toBeDefined()
  })

  it('shows current plan', () => {
    render(
      <StripeKitProvider publishableKey="pk_test_123">
        <PricingTable plans={plans} currentPlanId="basic" />
      </StripeKitProvider>
    )

    expect(screen.getByText('Current Plan')).toBeDefined()
  })

  it('formats prices correctly', () => {
    render(
      <StripeKitProvider publishableKey="pk_test_123">
        <PricingTable plans={plans} />
      </StripeKitProvider>
    )

    expect(screen.getByText('$9.99')).toBeDefined()
    expect(screen.getByText('$29.99')).toBeDefined()
  })
})

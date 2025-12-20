# React Components

Use pre-built React components for common Stripe patterns.

## Installation

```bash
npm install @plutaslabs/stripe-kit-react
```

## Provider

Wrap your app with the provider:

```tsx
import { StripeKitProvider } from '@plutaslabs/stripe-kit-react'

function App() {
  return (
    <StripeKitProvider
      publishableKey={process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!}
      apiBaseUrl="/api/stripe"
    >
      {children}
    </StripeKitProvider>
  )
}
```

## Components

### CheckoutButton

```tsx
import { CheckoutButton } from '@plutaslabs/stripe-kit-react'

<CheckoutButton
  priceId="price_xxx"
  mode="subscription"
  successUrl="/success"
  cancelUrl="/pricing"
>
  Subscribe Now
</CheckoutButton>
```

### PricingTable

```tsx
import { PricingTable } from '@plutaslabs/stripe-kit-react'

const plans = [
  {
    id: 'starter',
    priceId: 'price_xxx',
    name: 'Starter',
    price: 900,
    currency: 'usd',
    interval: 'month',
    features: ['Feature 1', 'Feature 2'],
  },
  {
    id: 'pro',
    priceId: 'price_yyy',
    name: 'Pro',
    price: 2900,
    currency: 'usd',
    interval: 'month',
    features: ['All Starter features', 'Feature 3'],
    highlighted: true,
    badge: 'Most Popular',
  },
]

<PricingTable
  plans={plans}
  currentPlanId={user.planId}
  successUrl="/success"
  cancelUrl="/pricing"
/>
```

### SubscriptionStatus

```tsx
import { SubscriptionStatus } from '@plutaslabs/stripe-kit-react'

<SubscriptionStatus
  customerId={user.stripeCustomerId}
  showActions={true}
  onCancel={() => console.log('Canceled')}
/>
```

## Hooks

### useCheckout

```tsx
import { useCheckout } from '@plutaslabs/stripe-kit-react'

function MyComponent() {
  const { checkout, isLoading } = useCheckout()

  const handleClick = () => {
    checkout({
      priceId: 'price_xxx',
      mode: 'subscription',
    })
  }

  return (
    <button onClick={handleClick} disabled={isLoading}>
      {isLoading ? 'Loading...' : 'Subscribe'}
    </button>
  )
}
```

### useSubscription

```tsx
import { useSubscription } from '@plutaslabs/stripe-kit-react'

function MyComponent() {
  const { subscription, isLoading, cancel, resume } = useSubscription({
    customerId: 'cus_xxx',
  })

  if (isLoading) return <div>Loading...</div>
  if (!subscription) return <div>No subscription</div>

  return (
    <div>
      <p>Status: {subscription.status}</p>
      <button onClick={() => cancel()}>Cancel</button>
    </div>
  )
}
```

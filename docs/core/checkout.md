# Checkout

Create payment sessions with Stripe Checkout.

## Checkout Sessions

### Subscription Checkout

```typescript
const session = await stripe.checkout.createSession({
  mode: 'subscription',
  priceIds: ['price_xxx'],
  successUrl: '/success?session_id={CHECKOUT_SESSION_ID}',
  cancelUrl: '/pricing',
  customerId: 'cus_xxx', // Optional: existing customer
  customerEmail: 'user@example.com', // Or create new customer
  allowPromotionCodes: true,
  trialDays: 14,
})

// Redirect to session.url
```

### One-Time Payment

```typescript
const session = await stripe.checkout.createSession({
  mode: 'payment',
  lineItems: [
    { priceId: 'price_xxx', quantity: 1 },
    { priceId: 'price_yyy', quantity: 2 },
  ],
  successUrl: '/success',
  cancelUrl: '/cart',
})
```

### Setup Mode (Save Card)

```typescript
const session = await stripe.checkout.createSession({
  mode: 'setup',
  customerId: 'cus_xxx',
  successUrl: '/settings',
  cancelUrl: '/settings',
})
```

## Retrieve Session

```typescript
const session = await stripe.checkout.getSession('cs_xxx')

console.log(session.customer_email)
console.log(session.subscription)
console.log(session.payment_status)
```

## Payment Intents

For custom checkout flows:

```typescript
const paymentIntent = await stripe.checkout.createPaymentIntent({
  amount: 2000, // $20.00
  currency: 'usd',
  customerId: 'cus_xxx',
  metadata: { orderId: 'order_123' },
})

// Use paymentIntent.client_secret with Stripe.js
```

## Options

| Option | Description |
|--------|-------------|
| `mode` | `payment`, `subscription`, or `setup` |
| `priceIds` | Array of price IDs |
| `lineItems` | Custom line items with quantity |
| `successUrl` | Redirect URL after payment |
| `cancelUrl` | Redirect URL if canceled |
| `customerId` | Existing customer ID |
| `customerEmail` | Email for new customer |
| `trialDays` | Trial period for subscriptions |
| `allowPromotionCodes` | Enable promo codes |
| `metadata` | Custom metadata |

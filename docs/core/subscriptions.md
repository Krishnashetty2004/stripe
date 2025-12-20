# Subscriptions

Manage recurring billing with Stripe Kit.

## Creating Subscriptions

### Via Checkout (Recommended)

```typescript
const session = await stripe.checkout.createSession({
  mode: 'subscription',
  priceIds: ['price_monthly_pro'],
  customerId: 'cus_xxx',
  successUrl: '/success',
  cancelUrl: '/pricing',
  trialDays: 14,
})
```

### Directly via API

```typescript
const subscription = await stripe.subscriptions.create({
  customerId: 'cus_xxx',
  priceId: 'price_monthly_pro',
  trial: { days: 14 },
  metadata: { userId: 'user_123' },
})
```

## Updating Subscriptions

### Change Plan

```typescript
await stripe.subscriptions.changePlan(
  'sub_xxx',
  'price_monthly_enterprise',
  { proration: 'create_prorations' }
)
```

### Update Quantity

```typescript
await stripe.subscriptions.update('sub_xxx', {
  quantity: 10,
})
```

## Canceling Subscriptions

### At Period End

```typescript
await stripe.subscriptions.cancel('sub_xxx', {
  at: 'period_end',
})
```

### Immediately

```typescript
await stripe.subscriptions.cancel('sub_xxx', {
  at: 'immediately',
})
```

## Pausing & Resuming

```typescript
// Pause
await stripe.subscriptions.pause('sub_xxx')

// Resume
await stripe.subscriptions.resume('sub_xxx')
```

## Subscription Statuses

| Status | Description |
|--------|-------------|
| `active` | Currently active and paid |
| `trialing` | In trial period |
| `past_due` | Payment failed, retrying |
| `canceled` | Subscription ended |
| `unpaid` | Payment failed, not retrying |
| `paused` | Temporarily paused |

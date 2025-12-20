# API Reference

Complete API reference for Stripe Kit.

## StripeKit

The main entry point for all Stripe operations.

```typescript
import { StripeKit } from '@anthropic-stripe/core'

const stripe = new StripeKit({
  secretKey: string,
  webhookSecret?: string,
  apiVersion?: string,
  logging?: 'debug' | 'info' | 'warn' | 'error' | 'none',
})
```

### Properties

| Property | Type | Description |
|----------|------|-------------|
| `isTestMode` | `boolean` | Whether using test keys |
| `customers` | `CustomerService` | Customer operations |
| `checkout` | `CheckoutService` | Checkout operations |
| `subscriptions` | `SubscriptionService` | Subscription operations |
| `webhooks` | `WebhookService` | Webhook handling |
| `portal` | `PortalService` | Customer portal |
| `invoices` | `InvoiceService` | Invoice operations |
| `usage` | `UsageService` | Usage-based billing |
| `connect` | `ConnectService` | Connect/marketplace |

---

## CustomerService

### `create(options)`

```typescript
const customer = await stripe.customers.create({
  email: string,
  name?: string,
  metadata?: Record<string, string>,
})
```

### `get(customerId)`

```typescript
const customer = await stripe.customers.get('cus_xxx')
```

### `update(customerId, options)`

```typescript
const customer = await stripe.customers.update('cus_xxx', {
  name?: string,
  email?: string,
  metadata?: Record<string, string>,
})
```

### `delete(customerId)`

```typescript
await stripe.customers.delete('cus_xxx')
```

### `list(options?)`

```typescript
const customers = await stripe.customers.list({
  email?: string,
  limit?: number,
})
```

### `search(query)`

```typescript
const customers = await stripe.customers.search('email:"user@example.com"')
```

### `getOrCreate(email, options?)`

```typescript
const customer = await stripe.customers.getOrCreate('user@example.com', {
  name?: string,
})
```

---

## CheckoutService

### `createSession(options)`

```typescript
const session = await stripe.checkout.createSession({
  mode: 'payment' | 'subscription' | 'setup',
  priceIds?: string[],
  lineItems?: Array<{ priceId: string, quantity: number }>,
  successUrl: string,
  cancelUrl: string,
  customerId?: string,
  customerEmail?: string,
  trialDays?: number,
  allowPromotionCodes?: boolean,
  metadata?: Record<string, string>,
})
```

### `getSession(sessionId)`

```typescript
const session = await stripe.checkout.getSession('cs_xxx')
```

### `createPaymentIntent(options)`

```typescript
const paymentIntent = await stripe.checkout.createPaymentIntent({
  amount: number,
  currency: string,
  customerId?: string,
  metadata?: Record<string, string>,
})
```

---

## SubscriptionService

### `create(options)`

```typescript
const subscription = await stripe.subscriptions.create({
  customerId: string,
  priceId: string,
  quantity?: number,
  trial?: { days: number },
  metadata?: Record<string, string>,
})
```

### `get(subscriptionId)`

```typescript
const subscription = await stripe.subscriptions.get('sub_xxx')
```

### `update(subscriptionId, options)`

```typescript
const subscription = await stripe.subscriptions.update('sub_xxx', {
  quantity?: number,
  metadata?: Record<string, string>,
})
```

### `cancel(subscriptionId, options?)`

```typescript
const subscription = await stripe.subscriptions.cancel('sub_xxx', {
  at?: 'immediately' | 'period_end',
})
```

### `pause(subscriptionId)`

```typescript
const subscription = await stripe.subscriptions.pause('sub_xxx')
```

### `resume(subscriptionId)`

```typescript
const subscription = await stripe.subscriptions.resume('sub_xxx')
```

### `changePlan(subscriptionId, newPriceId, options?)`

```typescript
const subscription = await stripe.subscriptions.changePlan(
  'sub_xxx',
  'price_new',
  { proration?: 'create_prorations' | 'none' }
)
```

### `list(customerId)`

```typescript
const subscriptions = await stripe.subscriptions.list('cus_xxx')
```

---

## WebhookService

### `handler(handlers)`

```typescript
const handler = stripe.webhooks.handler({
  'event.type': async (event) => {
    // Handle event
  },
  '*': async (event) => {
    // Catch-all handler
  },
})

// Use handler
const result = await handler(body, signature)
```

### `constructEvent(payload, signature, secret?)`

```typescript
const event = stripe.webhooks.constructEvent(
  rawBody,
  signature,
  webhookSecret
)
```

---

## PortalService

### `createSession(options)`

```typescript
const url = await stripe.portal.createSession({
  customerId: string,
  returnUrl: string,
})
```

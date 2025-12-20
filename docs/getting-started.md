# Getting Started

Get up and running with Stripe Kit in minutes.

## Quick Start with CLI

The fastest way to start is using our CLI:

```bash
npx create-stripe-app my-app
```

This will:
1. Ask you which template (Next.js or Express)
2. Set up the project structure
3. Install dependencies
4. Create example components

## Manual Installation

### 1. Install packages

```bash
npm install @anthropic-stripe/core stripe
```

For framework-specific adapters:

```bash
# Next.js
npm install @anthropic-stripe/next

# Express
npm install @anthropic-stripe/express

# React components
npm install @anthropic-stripe/react
```

### 2. Initialize Stripe Kit

```typescript
// lib/stripe.ts
import { StripeKit } from '@anthropic-stripe/core'

export const stripe = new StripeKit({
  secretKey: process.env.STRIPE_SECRET_KEY!,
  webhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
})
```

### 3. Set up environment variables

```bash
# .env.local (Next.js) or .env (Node.js)
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### 4. Create your first checkout

```typescript
const session = await stripe.checkout.createSession({
  priceIds: ['price_xxx'],
  successUrl: '/success',
  cancelUrl: '/pricing',
})

// Redirect to session.url
```

## Next Steps

- [Configure webhooks](./core/webhooks.md)
- [Set up subscriptions](./core/subscriptions.md)
- [Add customer portal](./core/portal.md)

# Installation

## Requirements

- Node.js 18+
- TypeScript 5.0+ (recommended)
- Stripe API v17+

## Install

```bash
npm install @anthropic-stripe/core stripe
# or
pnpm add @anthropic-stripe/core stripe
# or
yarn add @anthropic-stripe/core stripe
```

## Configuration

Create a Stripe Kit instance:

```typescript
import { StripeKit } from '@anthropic-stripe/core'

export const stripe = new StripeKit({
  // Required: Your Stripe secret key
  secretKey: process.env.STRIPE_SECRET_KEY!,

  // Optional: Webhook secret for signature verification
  webhookSecret: process.env.STRIPE_WEBHOOK_SECRET,

  // Optional: API version (defaults to latest)
  apiVersion: '2024-12-18.acacia',

  // Optional: Logging level
  logging: 'info', // 'debug' | 'info' | 'warn' | 'error' | 'none'
})
```

## Environment Variables

```bash
# Required
STRIPE_SECRET_KEY=sk_test_... # or sk_live_... for production

# Required for webhooks
STRIPE_WEBHOOK_SECRET=whsec_...

# Optional
STRIPE_PUBLISHABLE_KEY=pk_test_...
```

## Test vs Live Mode

Stripe Kit automatically detects test mode based on your secret key:

```typescript
if (stripe.isTestMode) {
  console.log('Running in test mode')
}
```

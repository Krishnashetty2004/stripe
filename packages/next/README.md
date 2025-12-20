# @plutaslabs/stripe-kit-next

Next.js adapter for Stripe Kit - seamless Stripe integration for Next.js applications.

## Installation

```bash
npm install @plutaslabs/stripe-kit-next @plutaslabs/stripe-kit stripe
```

## Quick Start

### App Router

```typescript
// app/api/webhooks/stripe/route.ts
import { createWebhookHandler } from '@plutaslabs/stripe-kit-next/app'
import { stripe } from '@/lib/stripe'

export const POST = createWebhookHandler(stripe, {
  'checkout.session.completed': async (event) => {
    // Handle successful checkout
  },
})
```

### Pages Router

```typescript
// pages/api/webhooks/stripe.ts
import { createWebhookHandler } from '@plutaslabs/stripe-kit-next/pages'
import { stripe } from '@/lib/stripe'

export default createWebhookHandler(stripe, {
  'checkout.session.completed': async (event) => {
    // Handle successful checkout
  },
})

export const config = {
  api: { bodyParser: false },
}
```

## Features

- App Router webhook handlers
- Pages Router webhook handlers
- Server Actions for checkout and portal
- Middleware for subscription guards

## License

MIT

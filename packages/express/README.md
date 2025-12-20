# @plutaslabs/stripe-kit-express

Express middleware for Stripe Kit - seamless Stripe integration for Express applications.

## Installation

```bash
npm install @plutaslabs/stripe-kit-express @plutaslabs/stripe-kit stripe
```

## Quick Start

```typescript
import express from 'express'
import { StripeKit } from '@plutaslabs/stripe-kit'
import { createWebhookMiddleware, rawBodyMiddleware } from '@plutaslabs/stripe-kit-express'

const app = express()
const stripe = new StripeKit({
  secretKey: process.env.STRIPE_SECRET_KEY!,
  webhookSecret: process.env.STRIPE_WEBHOOK_SECRET!,
})

// Use raw body middleware for webhooks
app.post(
  '/webhooks/stripe',
  rawBodyMiddleware(),
  createWebhookMiddleware(stripe, {
    'checkout.session.completed': async (event) => {
      console.log('Checkout completed!', event.data.object)
    },
  })
)

// Use JSON for other routes
app.use(express.json())

app.listen(3000)
```

## Features

- Webhook middleware with automatic signature verification
- Raw body middleware for webhook routes
- Pre-built routes for checkout and portal

## License

MIT

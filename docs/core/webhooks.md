# Webhooks

Handle Stripe events with type-safe webhook handlers.

## Setup

### Next.js App Router

```typescript
// app/api/webhooks/stripe/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')!

  const handler = stripe.webhooks.handler({
    'checkout.session.completed': async (event) => {
      const session = event.data.object
      // Handle successful checkout
    },

    'customer.subscription.created': async (event) => {
      const subscription = event.data.object
      // Handle new subscription
    },

    'customer.subscription.deleted': async (event) => {
      const subscription = event.data.object
      // Handle cancellation
    },

    'invoice.payment_failed': async (event) => {
      const invoice = event.data.object
      // Handle failed payment
    },
  })

  try {
    const result = await handler(body, signature)
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: 'Webhook failed' }, { status: 400 })
  }
}
```

### Express

```typescript
import express from 'express'
import { stripe } from './lib/stripe'

const app = express()

app.post(
  '/webhooks/stripe',
  express.raw({ type: 'application/json' }),
  async (req, res) => {
    const signature = req.headers['stripe-signature']!

    const handler = stripe.webhooks.handler({
      'checkout.session.completed': async (event) => {
        // Handle checkout
      },
    })

    try {
      const result = await handler(req.body, signature)
      res.json(result)
    } catch (error) {
      res.status(400).json({ error: 'Webhook failed' })
    }
  }
)
```

## Event Types

Stripe Kit provides full TypeScript support for all webhook events:

```typescript
stripe.webhooks.handler({
  // Checkout
  'checkout.session.completed': (event) => {},
  'checkout.session.expired': (event) => {},

  // Subscriptions
  'customer.subscription.created': (event) => {},
  'customer.subscription.updated': (event) => {},
  'customer.subscription.deleted': (event) => {},

  // Invoices
  'invoice.created': (event) => {},
  'invoice.paid': (event) => {},
  'invoice.payment_failed': (event) => {},

  // Catch-all
  '*': (event) => {},
})
```

## Testing Locally

Use the Stripe CLI to forward webhooks:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

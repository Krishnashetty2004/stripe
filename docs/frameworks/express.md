# Express Integration

Use Stripe Kit with Express.js.

## Installation

```bash
npm install @plutaslabs/stripe-kit @plutaslabs/stripe-kit-express stripe
```

## Setup

```typescript
// src/lib/stripe.ts
import { StripeKit } from '@plutaslabs/stripe-kit'

export const stripe = new StripeKit({
  secretKey: process.env.STRIPE_SECRET_KEY!,
  webhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
})
```

## Routes

### Checkout

```typescript
import { Router } from 'express'
import { stripe } from '../lib/stripe'

const router = Router()

router.post('/checkout', async (req, res) => {
  const { priceId } = req.body

  const session = await stripe.checkout.createSession({
    mode: 'subscription',
    priceIds: [priceId],
    successUrl: `${process.env.FRONTEND_URL}/success`,
    cancelUrl: `${process.env.FRONTEND_URL}/pricing`,
  })

  res.json({ url: session.url })
})

export { router as checkoutRouter }
```

### Webhooks

Webhooks need the raw body for signature verification:

```typescript
import express, { Router, raw } from 'express'
import { stripe } from '../lib/stripe'

const router = Router()

// Important: Use raw body parser
router.post(
  '/stripe',
  raw({ type: 'application/json' }),
  async (req, res) => {
    const signature = req.headers['stripe-signature'] as string

    const handler = stripe.webhooks.handler({
      'checkout.session.completed': async (event) => {
        // Handle checkout
      },
    })

    const result = await handler(req.body, signature)
    res.json(result)
  }
)

export { router as webhooksRouter }
```

### Main App

```typescript
import express from 'express'
import cors from 'cors'
import { checkoutRouter } from './routes/checkout'
import { webhooksRouter } from './routes/webhooks'

const app = express()

app.use(cors())

// Webhooks BEFORE json middleware
app.use('/webhooks', webhooksRouter)

// JSON for other routes
app.use(express.json())
app.use('/checkout', checkoutRouter)

app.listen(3001)
```

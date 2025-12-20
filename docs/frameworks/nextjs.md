# Next.js Integration

Use Stripe Kit with Next.js App Router and Pages Router.

## Installation

```bash
npm install @plutaslabs/stripe-kit @plutaslabs/stripe-kit-next stripe
```

## Setup

### Create Stripe Instance

```typescript
// lib/stripe.ts
import { StripeKit } from '@plutaslabs/stripe-kit'

export const stripe = new StripeKit({
  secretKey: process.env.STRIPE_SECRET_KEY!,
  webhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
})
```

### Environment Variables

```bash
# .env.local
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## App Router

### Checkout API Route

```typescript
// app/api/checkout/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'

export async function POST(request: NextRequest) {
  const { priceId } = await request.json()

  const session = await stripe.checkout.createSession({
    mode: 'subscription',
    priceIds: [priceId],
    successUrl: `${process.env.NEXT_PUBLIC_APP_URL}/success`,
    cancelUrl: `${process.env.NEXT_PUBLIC_APP_URL}/pricing`,
  })

  return NextResponse.json({ url: session.url })
}
```

### Webhook Handler

```typescript
// app/api/webhooks/stripe/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')!

  const handler = stripe.webhooks.handler({
    'checkout.session.completed': async (event) => {
      // Handle checkout
    },
  })

  const result = await handler(body, signature)
  return NextResponse.json(result)
}
```

## Pages Router

### API Route

```typescript
// pages/api/checkout.ts
import type { NextApiRequest, NextApiResponse } from 'next'
import { stripe } from '@/lib/stripe'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { priceId } = req.body

  const session = await stripe.checkout.createSession({
    mode: 'subscription',
    priceIds: [priceId],
    successUrl: '/success',
    cancelUrl: '/pricing',
  })

  res.json({ url: session.url })
}
```

## Client Components

```tsx
'use client'

export function CheckoutButton({ priceId }: { priceId: string }) {
  const handleClick = async () => {
    const res = await fetch('/api/checkout', {
      method: 'POST',
      body: JSON.stringify({ priceId }),
    })
    const { url } = await res.json()
    window.location.href = url
  }

  return <button onClick={handleClick}>Subscribe</button>
}
```

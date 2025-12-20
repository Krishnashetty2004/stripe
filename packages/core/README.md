# @plutaslab/stripe-kit

The complete Stripe integration toolkit for modern applications.

## Installation

```bash
npm install @plutaslab/stripe-kit stripe
# or
pnpm add @plutaslab/stripe-kit stripe
# or
yarn add @plutaslab/stripe-kit stripe
```

## Quick Start

```typescript
import { StripeKit } from '@plutaslab/stripe-kit'

const stripe = new StripeKit({
  secretKey: process.env.STRIPE_SECRET_KEY!,
  webhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
})

// Create a customer
const customer = await stripe.customers.create({
  email: 'user@example.com',
  name: 'John Doe',
})

// Create a checkout session
const session = await stripe.checkout.createSession({
  items: [{ priceId: 'price_xxx' }],
  successUrl: '/success',
  cancelUrl: '/cancel',
})

// Handle webhooks
const handler = stripe.webhooks.handler({
  'checkout.session.completed': async (event) => {
    console.log('Payment completed!', event.data.object)
  },
  'customer.subscription.created': async (event) => {
    console.log('New subscription!', event.data.object)
  },
})
```

## Features

- **Type-safe** - Full TypeScript support with typed webhook events
- **Simple API** - Intuitive methods that hide Stripe complexity
- **Subscriptions** - Create, update, pause, resume, cancel
- **Checkout** - Sessions, Payment Intents, Payment Links
- **Webhooks** - Type-safe handlers with automatic verification
- **Customers** - Full CRUD with search
- **Usage Billing** - Meters and usage records
- **Connect** - Marketplace payments and payouts
- **Invoicing** - Create, send, finalize invoices
- **Portal** - Customer billing portal

## Documentation

See the [full documentation](https://github.com/plutaslab/stripe-kit#readme).

## License

MIT

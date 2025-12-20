# Stripe Kit

The complete Stripe integration toolkit for modern applications.

[![npm version](https://badge.fury.io/js/@anthropic-stripe%2Fcore.svg)](https://www.npmjs.com/package/@anthropic-stripe/core)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Features

- **Type-safe** - Full TypeScript support with 150+ typed webhook events
- **Simple API** - Intuitive methods that hide Stripe complexity
- **Subscriptions** - Create, update, pause, resume, cancel with one line
- **Checkout** - Sessions, Payment Intents, Payment Links
- **Webhooks** - Type-safe handlers with automatic signature verification
- **Customers** - Full CRUD with search and get-or-create
- **Usage Billing** - Meters and usage records for metered billing
- **Connect** - Marketplace payments, transfers, and payouts
- **Invoicing** - Create, send, finalize, void invoices
- **Portal** - Customer billing portal sessions
- **Framework Adapters** - Next.js, Express, React components
- **CLI** - Scaffold new projects with `npx create-stripe-app`

## Packages

| Package | Description |
|---------|-------------|
| [`@anthropic-stripe/core`](./packages/core) | Core SDK - works with any framework |
| [`@anthropic-stripe/next`](./packages/next) | Next.js App Router & Pages Router |
| [`@anthropic-stripe/express`](./packages/express) | Express middleware |
| [`@anthropic-stripe/react`](./packages/react) | React hooks & components |
| [`create-stripe-app`](./packages/cli) | CLI project scaffolder |

## Quick Start

```bash
npm install @anthropic-stripe/core stripe
```

```typescript
import { StripeKit } from '@anthropic-stripe/core'

const stripe = new StripeKit({
  secretKey: process.env.STRIPE_SECRET_KEY!,
})

// Create a checkout session
const session = await stripe.checkout.createSession({
  items: [{ name: 'Pro Plan', amount: 4900 }],
  successUrl: '/success',
  cancelUrl: '/pricing',
})

// Redirect to session.url
```

## Documentation

- [Getting Started](./docs/getting-started.md)
- [Core SDK](./packages/core/README.md)
- [Next.js Integration](./packages/next/README.md)
- [Express Integration](./packages/express/README.md)
- [React Components](./packages/react/README.md)
- [Webhooks Guide](./docs/webhooks.md)
- [Subscriptions Guide](./docs/subscriptions.md)
- [Connect Guide](./docs/connect.md)

## Examples

See the [examples](./examples) directory for complete working examples:

- [Next.js App Router](./examples/nextjs-app-router)
- [Next.js Pages Router](./examples/nextjs-pages)
- [Express API](./examples/express-api)

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for details.

## License

MIT © [Stripe Kit Contributors](https://github.com/anthropics/stripe-kit)

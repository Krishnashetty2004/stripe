# Stripe Kit

The complete Stripe integration toolkit for modern applications.

[![CI](https://github.com/Krishnashetty2004/stripe/actions/workflows/ci.yml/badge.svg)](https://github.com/Krishnashetty2004/stripe/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/@plutaslab/stripe-kit.svg)](https://www.npmjs.com/package/@plutaslab/stripe-kit)
[![npm downloads](https://img.shields.io/npm/dm/@plutaslab/stripe-kit.svg)](https://www.npmjs.com/package/@plutaslab/stripe-kit)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/Krishnashetty2004/stripe/pulls)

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
- **CLI** - Scaffold new projects with `npx create-stripe-kit`

## Packages

| Package | Description |
|---------|-------------|
| [`@plutaslab/stripe-kit`](./packages/core) | Core SDK - works with any framework |
| [`@plutaslab/stripe-kit-next`](./packages/next) | Next.js App Router & Pages Router |
| [`@plutaslab/stripe-kit-express`](./packages/express) | Express middleware |
| [`@plutaslab/stripe-kit-react`](./packages/react) | React hooks & components |
| [`create-stripe-kit`](./packages/cli) | CLI project scaffolder |

## Quick Start

```bash
npm install @plutaslab/stripe-kit stripe
```

```typescript
import { StripeKit } from '@plutaslab/stripe-kit'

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

## Support

- [GitHub Issues](https://github.com/Krishnashetty2004/stripe/issues) - Bug reports and feature requests
- [GitHub Discussions](https://github.com/Krishnashetty2004/stripe/discussions) - Questions and community support
- Email: founders@plutas.in

## Security

For security vulnerabilities, please email founders@plutas.in. See [SECURITY.md](./SECURITY.md) for details.

## License

MIT © [Plutas Labs](https://github.com/Krishnashetty2004/stripe)

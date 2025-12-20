# @plutaslabs/stripe-kit

## 0.1.1

### Patch Changes

- 035d3e5: Critical bug fixes:

  - Fixed idempotency key hash algorithm (djb2) - was using incorrect bitwise operation
  - Added config validation call in StripeKit constructor
  - Fixed CI workflow pnpm version conflict

## 0.1.0

### Minor Changes

- Initial release - Complete Stripe integration toolkit for modern applications

  Features:

  - Core SDK with 8 services (customers, checkout, subscriptions, webhooks, portal, usage, connect, invoices)
  - Full TypeScript support with 150+ typed webhook events
  - Next.js adapter (App Router + Pages Router)
  - Express middleware for webhooks
  - React hooks and components
  - CLI scaffolder (create-stripe-kit)
  - 52 passing tests
  - Complete documentation

### Patch Changes

- Updated dependencies
  - @plutaslabs/stripe-kit-types@0.1.0

# Stripe Kit Next.js Example

A complete SaaS application with Stripe payments using [Stripe Kit](https://github.com/plutaslabs/stripe-kit).

## Getting Started

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```

3. Add your Stripe keys to `.env.local`

4. Create products in Stripe Dashboard and add price IDs to `.env.local`

5. Start the webhook listener:
   ```bash
   pnpm stripe:listen
   ```

6. Run the development server:
   ```bash
   pnpm dev
   ```

## Features

- Subscription checkout with Stripe Checkout
- Customer billing portal
- Webhook handling
- Pricing page with multiple tiers
- Subscription status display
- Tailwind CSS styling

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── checkout/     # Create checkout sessions
│   │   ├── portal/       # Customer billing portal
│   │   └── webhooks/     # Stripe webhook handler
│   ├── pricing/          # Pricing page
│   ├── checkout/success/ # Post-checkout success page
│   └── account/          # Customer account page
├── components/
│   ├── pricing-card.tsx
│   └── subscription-status.tsx
└── lib/
    └── stripe.ts         # Stripe Kit instance
```

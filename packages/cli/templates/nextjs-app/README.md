# {{projectName}}

A SaaS application with Stripe payments, built with [Stripe Kit](https://github.com/anthropics/stripe-kit).

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy the example environment file:

```bash
cp .env.example .env.local
```

Then fill in your Stripe keys from the [Stripe Dashboard](https://dashboard.stripe.com/apikeys).

### 3. Create Products in Stripe

Create your subscription products and prices in the Stripe Dashboard, then add the price IDs to your environment:

```bash
STRIPE_STARTER_PRICE_ID=price_xxx
STRIPE_PRO_PRICE_ID=price_xxx
STRIPE_ENTERPRISE_PRICE_ID=price_xxx
```

### 4. Start the Webhook Listener (Development)

In a separate terminal, run:

```bash
npm run stripe:listen
```

This forwards Stripe webhooks to your local server.

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app.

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
│   ├── checkout-button.tsx
│   └── subscription-status.tsx
└── lib/
    └── stripe.ts         # Stripe Kit instance
```

## Features

- Subscription checkout with Stripe Checkout
- Customer billing portal
- Webhook handling
- Pricing page with multiple tiers
- Subscription status display
- Tailwind CSS styling

## Deployment

Deploy to Vercel:

1. Push your code to GitHub
2. Connect the repo to Vercel
3. Set your environment variables in Vercel
4. Update your webhook endpoint in Stripe Dashboard to your production URL

## Learn More

- [Stripe Kit Documentation](https://github.com/anthropics/stripe-kit)
- [Stripe Documentation](https://stripe.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)

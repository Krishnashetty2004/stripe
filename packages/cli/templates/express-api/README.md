# {{projectName}} API

A Stripe-powered API backend built with [Stripe Kit](https://github.com/plutaslabs/stripe-kit).

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

```bash
cp .env.example .env
```

Fill in your Stripe keys from the [Stripe Dashboard](https://dashboard.stripe.com/apikeys).

### 3. Start the Webhook Listener

```bash
npm run stripe:listen
```

### 4. Start the Server

```bash
npm run dev
```

## API Endpoints

### Checkout

```bash
# Create checkout session
POST /checkout/session
{
  "priceId": "price_xxx",
  "customerEmail": "user@example.com"
}

# Get session details
GET /checkout/session/:id

# Create payment intent
POST /checkout/payment-intent
{
  "amount": 2000,
  "currency": "usd"
}
```

### Portal

```bash
# Create portal session
POST /portal/session
{
  "customerId": "cus_xxx",
  "returnUrl": "http://localhost:3000/account"
}
```

### Webhooks

```bash
# Stripe webhook endpoint
POST /webhooks/stripe
```

### Health Check

```bash
GET /health
```

## Deployment

1. Set environment variables in your hosting platform
2. Update webhook endpoint in Stripe Dashboard
3. Deploy using your preferred method

```bash
npm run build
npm start
```

## Learn More

- [Stripe Kit Documentation](https://github.com/plutaslabs/stripe-kit)
- [Stripe Documentation](https://stripe.com/docs)

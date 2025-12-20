# Stripe Kit Express Example

A Stripe-powered API backend using [Stripe Kit](https://github.com/plutaslabs/stripe-kit).

## Getting Started

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Copy environment variables:
   ```bash
   cp .env.example .env
   ```

3. Add your Stripe keys to `.env`

4. Start the webhook listener:
   ```bash
   pnpm stripe:listen
   ```

5. Start the server:
   ```bash
   pnpm dev
   ```

## API Endpoints

### Checkout
```bash
POST /checkout/session
{ "priceId": "price_xxx", "customerEmail": "user@example.com" }

GET /checkout/session/:id
```

### Portal
```bash
POST /portal/session
{ "customerId": "cus_xxx", "returnUrl": "http://localhost:3000/account" }
```

### Webhooks
```bash
POST /webhooks/stripe
```

### Health Check
```bash
GET /health
```

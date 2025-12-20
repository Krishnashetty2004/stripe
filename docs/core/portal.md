# Customer Portal

Let customers manage their subscriptions and billing.

## Create Portal Session

```typescript
const url = await stripe.portal.createSession({
  customerId: 'cus_xxx',
  returnUrl: '/account',
})

// Redirect to url
```

## Portal Options

```typescript
const url = await stripe.portal.createSession({
  customerId: 'cus_xxx',
  returnUrl: '/account',

  // Optional: Restrict to specific flow
  flowData: {
    type: 'subscription_cancel',
    subscriptionId: 'sub_xxx',
  },
})
```

## Portal Features

The portal allows customers to:

- Update payment methods
- View invoices and billing history
- Cancel or pause subscriptions
- Update subscription plans
- Manage billing information

## Configuration

Configure portal features in the [Stripe Dashboard](https://dashboard.stripe.com/settings/billing/portal).

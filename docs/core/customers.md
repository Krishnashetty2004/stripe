# Customers

Manage Stripe customers with Stripe Kit.

## Create Customer

```typescript
const customer = await stripe.customers.create({
  email: 'user@example.com',
  name: 'John Doe',
  metadata: { userId: 'user_123' },
})
```

## Get Customer

```typescript
const customer = await stripe.customers.get('cus_xxx')
```

## Update Customer

```typescript
const customer = await stripe.customers.update('cus_xxx', {
  name: 'Jane Doe',
  metadata: { plan: 'pro' },
})
```

## Delete Customer

```typescript
await stripe.customers.delete('cus_xxx')
```

## List Customers

```typescript
const customers = await stripe.customers.list({
  email: 'user@example.com',
  limit: 10,
})
```

## Search Customers

```typescript
const customers = await stripe.customers.search(
  'email:"user@example.com"'
)
```

## Get or Create

Find existing customer or create new one:

```typescript
const customer = await stripe.customers.getOrCreate(
  'user@example.com',
  { name: 'John Doe' }
)
```

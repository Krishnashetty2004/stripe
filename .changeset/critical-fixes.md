---
"@plutaslab/stripe-kit": patch
---

Critical bug fixes:

- Fixed idempotency key hash algorithm (djb2) - was using incorrect bitwise operation
- Added config validation call in StripeKit constructor
- Fixed CI workflow pnpm version conflict

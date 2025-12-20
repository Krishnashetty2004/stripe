# create-stripe-kit

CLI to scaffold Stripe Kit projects.

## Usage

```bash
npx create-stripe-kit
# or
pnpm create stripe-app
# or
yarn create stripe-app
```

## Options

```bash
npx create-stripe-kit [project-name] [options]

Options:
  -t, --template <template>  Template to use (nextjs, express) [default: nextjs]
  --typescript               Use TypeScript (default)
  --no-typescript            Use JavaScript
  --pnpm                     Use pnpm (default)
  --npm                      Use npm
  --yarn                     Use yarn
  --skip-install             Skip installing dependencies
  --skip-git                 Skip git initialization
  -V, --version              Output version number
  -h, --help                 Display help
```

## Examples

Create a Next.js project with TypeScript:

```bash
npx create-stripe-kit my-app
```

Create an Express API:

```bash
npx create-stripe-kit my-api --template express
```

Skip dependency installation:

```bash
npx create-stripe-kit my-app --skip-install
```

## Templates

### Next.js (default)

A full-stack Next.js application with:
- App Router
- React Server Components
- @plutaslabs/stripe-kit for server-side Stripe operations
- @plutaslabs/stripe-kit-react for client-side components
- Pre-configured webhook handling
- Checkout and portal integration

### Express

A backend API server with:
- Express 5
- @plutaslabs/stripe-kit for Stripe operations
- Pre-configured webhook handling
- Checkout and portal endpoints
- CORS for frontend integration

## After Creation

1. Navigate to your project:
   ```bash
   cd my-app
   ```

2. Copy the environment file:
   ```bash
   cp .env.example .env.local
   ```

3. Add your Stripe keys to `.env.local`:
   - Get your API keys from [Stripe Dashboard](https://dashboard.stripe.com/apikeys)

4. Start the development server:
   ```bash
   pnpm dev
   ```

5. Start the Stripe CLI for webhooks:
   ```bash
   stripe listen --forward-to localhost:3000/api/stripe/webhooks
   ```

## License

MIT

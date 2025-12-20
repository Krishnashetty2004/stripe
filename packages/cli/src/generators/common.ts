import path from 'node:path'
import fs from 'fs-extra'

export interface ProjectOptions {
  name: string
  typescript: boolean
}

export function writeFile(projectPath: string, filePath: string, content: string): void {
  const fullPath = path.join(projectPath, filePath)
  fs.ensureDirSync(path.dirname(fullPath))
  fs.writeFileSync(fullPath, content)
}

export function generateGitignore(): string {
  return `# Dependencies
node_modules/
.pnpm-store/

# Build outputs
dist/
.next/
out/

# Environment
.env
.env.local
.env.*.local

# IDE
.idea/
.vscode/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*

# Testing
coverage/

# TypeScript
*.tsbuildinfo
`
}

export function generateEnvExample(): string {
  return `# Stripe API Keys
# Get your keys from https://dashboard.stripe.com/apikeys
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...

# Stripe Webhook Secret
# Get this from the Stripe CLI or Dashboard
STRIPE_WEBHOOK_SECRET=whsec_...

# Your app URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
`
}

export function generateEnvExampleExpress(): string {
  return `# Stripe API Keys
# Get your keys from https://dashboard.stripe.com/apikeys
STRIPE_SECRET_KEY=sk_test_...

# Stripe Webhook Secret
# Get this from the Stripe CLI or Dashboard
STRIPE_WEBHOOK_SECRET=whsec_...

# Server Configuration
PORT=3001
FRONTEND_URL=http://localhost:3000
`
}

export function generateReadme(name: string, template: string): string {
  return `# ${name}

A Stripe-powered application built with [Stripe Kit](https://github.com/plutaslabs/stripe-kit).

## Getting Started

1. Install dependencies:
   \`\`\`bash
   pnpm install
   \`\`\`

2. Copy the environment file:
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`

3. Add your Stripe keys to \`.env.local\`:
   - Get your API keys from [Stripe Dashboard](https://dashboard.stripe.com/apikeys)
   - Get your webhook secret from the Stripe CLI or Dashboard

4. Start the development server:
   \`\`\`bash
   pnpm dev
   \`\`\`

5. Start the Stripe CLI to forward webhooks:
   \`\`\`bash
   stripe listen --forward-to localhost:${template === 'nextjs' ? '3000' : '3001'}/api/stripe/webhooks
   \`\`\`

## Features

- ✅ Checkout Sessions
- ✅ Subscriptions
- ✅ Customer Portal
- ✅ Webhook handling

## Documentation

- [Stripe Kit Documentation](https://github.com/plutaslabs/stripe-kit)
- [Stripe Documentation](https://stripe.com/docs)

## License

MIT
`
}

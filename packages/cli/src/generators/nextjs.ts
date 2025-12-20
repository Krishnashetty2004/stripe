import {
  type ProjectOptions,
  generateEnvExample,
  generateGitignore,
  generateReadme,
  writeFile,
} from './common.js'

export async function generateNextjsProject(
  projectPath: string,
  options: ProjectOptions
): Promise<void> {
  const { name, typescript } = options
  const ext = typescript ? 'ts' : 'js'
  const tsx = typescript ? 'tsx' : 'jsx'

  // package.json
  writeFile(
    projectPath,
    'package.json',
    JSON.stringify(
      {
        name,
        version: '0.0.1',
        private: true,
        scripts: {
          dev: 'next dev',
          build: 'next build',
          start: 'next start',
          lint: 'next lint',
        },
        dependencies: {
          '@plutaslabs/stripe-kit': '^0.0.1',
          '@plutaslabs/stripe-kit-next': '^0.0.1',
          '@plutaslabs/stripe-kit-react': '^0.0.1',
          '@stripe/stripe-js': '^5.5.0',
          next: '^15.0.0',
          react: '^19.0.0',
          'react-dom': '^19.0.0',
          stripe: '^17.4.0',
        },
        devDependencies: typescript
          ? {
              '@types/node': '^22.10.2',
              '@types/react': '^19.0.1',
              '@types/react-dom': '^19.0.2',
              typescript: '^5.7.2',
            }
          : {},
      },
      null,
      2
    )
  )

  // TypeScript config
  if (typescript) {
    writeFile(
      projectPath,
      'tsconfig.json',
      JSON.stringify(
        {
          compilerOptions: {
            target: 'ES2022',
            lib: ['dom', 'dom.iterable', 'ES2022'],
            allowJs: true,
            skipLibCheck: true,
            strict: true,
            noEmit: true,
            esModuleInterop: true,
            module: 'esnext',
            moduleResolution: 'bundler',
            resolveJsonModule: true,
            isolatedModules: true,
            jsx: 'preserve',
            incremental: true,
            plugins: [{ name: 'next' }],
            paths: {
              '@/*': ['./*'],
            },
          },
          include: ['next-env.d.ts', '**/*.ts', '**/*.tsx', '.next/types/**/*.ts'],
          exclude: ['node_modules'],
        },
        null,
        2
      )
    )
  }

  // next.config
  writeFile(
    projectPath,
    `next.config.${ext}`,
    `/** @type {import('next').NextConfig} */
const nextConfig = {}

export default nextConfig
`
  )

  // Stripe lib
  writeFile(
    projectPath,
    `lib/stripe.${ext}`,
    `import { StripeKit } from '@plutaslabs/stripe-kit'

export const stripe = new StripeKit({
  secretKey: process.env.STRIPE_SECRET_KEY!,
  webhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
})
`
  )

  // App layout
  writeFile(
    projectPath,
    `app/layout.${tsx}`,
    `import type { Metadata } from 'next'
import { StripeKitProvider } from '@plutaslabs/stripe-kit-react'
import './globals.css'

export const metadata${typescript ? ': Metadata' : ''} = {
  title: '${name}',
  description: 'A Stripe-powered application',
}

export default function RootLayout({
  children,
}${typescript ? ': { children: React.ReactNode }' : ''}) {
  return (
    <html lang="en">
      <body>
        <StripeKitProvider
          publishableKey={process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!}
          apiBaseUrl="/api/stripe"
        >
          {children}
        </StripeKitProvider>
      </body>
    </html>
  )
}
`
  )

  // App page
  writeFile(
    projectPath,
    `app/page.${tsx}`,
    `import { CheckoutButton } from '@plutaslabs/stripe-kit-react'

export default function Home() {
  return (
    <main className="container">
      <h1>Welcome to ${name}</h1>
      <p>Get started by editing <code>app/page.${tsx}</code></p>

      <div className="pricing">
        <h2>Pricing</h2>
        <div className="plan">
          <h3>Pro Plan</h3>
          <p className="price">$9.99/month</p>
          <CheckoutButton
            priceId="price_xxx" // Replace with your price ID
            mode="subscription"
            successUrl="/success"
            cancelUrl="/"
          >
            Subscribe Now
          </CheckoutButton>
        </div>
      </div>
    </main>
  )
}
`
  )

  // Success page
  writeFile(
    projectPath,
    `app/success/page.${tsx}`,
    `export default function SuccessPage() {
  return (
    <main className="container">
      <h1>Thank you!</h1>
      <p>Your payment was successful.</p>
      <a href="/">Return home</a>
    </main>
  )
}
`
  )

  // Global CSS
  writeFile(
    projectPath,
    'app/globals.css',
    `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
  line-height: 1.6;
  color: #333;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

h1 {
  margin-bottom: 1rem;
}

.pricing {
  margin-top: 3rem;
}

.plan {
  border: 1px solid #e5e7eb;
  border-radius: 0.75rem;
  padding: 2rem;
  max-width: 300px;
}

.plan h3 {
  margin-bottom: 0.5rem;
}

.price {
  font-size: 1.5rem;
  font-weight: bold;
  color: #6366f1;
  margin-bottom: 1rem;
}

button {
  background-color: #6366f1;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.2s;
}

button:hover {
  background-color: #4f46e5;
}

button:disabled {
  background-color: #9ca3af;
  cursor: not-allowed;
}

a {
  color: #6366f1;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}
`
  )

  // API: Checkout
  writeFile(
    projectPath,
    `app/api/stripe/checkout/route.${ext}`,
    `import { NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'

export async function POST(request${typescript ? ': Request' : ''}) {
  try {
    const body = await request.json()

    const session = await stripe.checkout.createSession({
      priceIds: body.priceIds ?? (body.priceId ? [body.priceId] : []),
      mode: body.mode ?? 'subscription',
      successUrl: body.successUrl ?? \`\${process.env.NEXT_PUBLIC_APP_URL}/success\`,
      cancelUrl: body.cancelUrl ?? process.env.NEXT_PUBLIC_APP_URL!,
      customerId: body.customerId,
      customerEmail: body.customerEmail,
      metadata: body.metadata,
    })

    return NextResponse.json({
      sessionId: session.id,
      url: session.url,
    })
  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Checkout failed' },
      { status: 500 }
    )
  }
}
`
  )

  // API: Portal
  writeFile(
    projectPath,
    `app/api/stripe/portal/route.${ext}`,
    `import { NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'

export async function POST(request${typescript ? ': Request' : ''}) {
  try {
    const body = await request.json()

    if (!body.customerId) {
      return NextResponse.json(
        { message: 'Customer ID is required' },
        { status: 400 }
      )
    }

    const url = await stripe.portal.createSession({
      customerId: body.customerId,
      returnUrl: body.returnUrl ?? process.env.NEXT_PUBLIC_APP_URL!,
    })

    return NextResponse.json({ url })
  } catch (error) {
    console.error('Portal error:', error)
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Portal session failed' },
      { status: 500 }
    )
  }
}
`
  )

  // API: Webhooks
  writeFile(
    projectPath,
    `app/api/stripe/webhooks/route.${ext}`,
    `import { NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'

const handler = stripe.webhooks.handler({
  'checkout.session.completed': async (event) => {
    const session = event.data.object
    console.log('Checkout completed:', session.id)
    // TODO: Provision access to your product
  },

  'customer.subscription.created': async (event) => {
    const subscription = event.data.object
    console.log('Subscription created:', subscription.id)
    // TODO: Update user's subscription status
  },

  'customer.subscription.updated': async (event) => {
    const subscription = event.data.object
    console.log('Subscription updated:', subscription.id)
    // TODO: Handle subscription changes
  },

  'customer.subscription.deleted': async (event) => {
    const subscription = event.data.object
    console.log('Subscription deleted:', subscription.id)
    // TODO: Revoke access to your product
  },

  'invoice.paid': async (event) => {
    const invoice = event.data.object
    console.log('Invoice paid:', invoice.id)
    // TODO: Record payment in your database
  },

  'invoice.payment_failed': async (event) => {
    const invoice = event.data.object
    console.log('Invoice payment failed:', invoice.id)
    // TODO: Notify customer of failed payment
  },
})

export async function POST(request${typescript ? ': Request' : ''}) {
  try {
    const body = await request.text()
    const signature = request.headers.get('stripe-signature')!

    const result = await handler(body, signature)

    return NextResponse.json(result)
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Webhook failed' },
      { status: 400 }
    )
  }
}
`
  )

  // Gitignore
  writeFile(projectPath, '.gitignore', generateGitignore())

  // Env example
  writeFile(projectPath, '.env.example', generateEnvExample())

  // README
  writeFile(projectPath, 'README.md', generateReadme(name, 'nextjs'))
}

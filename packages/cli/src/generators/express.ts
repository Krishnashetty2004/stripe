import {
  type ProjectOptions,
  generateEnvExampleExpress,
  generateGitignore,
  generateReadme,
  writeFile,
} from './common.js'

export async function generateExpressProject(
  projectPath: string,
  options: ProjectOptions
): Promise<void> {
  const { name, typescript } = options
  const ext = typescript ? 'ts' : 'js'

  // package.json
  writeFile(
    projectPath,
    'package.json',
    JSON.stringify(
      {
        name,
        version: '0.0.1',
        private: true,
        type: 'module',
        scripts: {
          dev: typescript ? 'tsx watch src/index.ts' : 'node --watch src/index.js',
          build: typescript ? 'tsc' : 'echo "No build step"',
          start: typescript ? 'node dist/index.js' : 'node src/index.js',
        },
        dependencies: {
          '@plutaslabs/stripe-kit': '^0.0.1',
          '@plutaslabs/stripe-kit-express': '^0.0.1',
          cors: '^2.8.5',
          dotenv: '^16.4.7',
          express: '^5.0.0',
          stripe: '^17.4.0',
        },
        devDependencies: typescript
          ? {
              '@types/cors': '^2.8.17',
              '@types/express': '^5.0.0',
              '@types/node': '^22.10.2',
              tsx: '^4.19.2',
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
            module: 'NodeNext',
            moduleResolution: 'NodeNext',
            lib: ['ES2022'],
            strict: true,
            esModuleInterop: true,
            skipLibCheck: true,
            forceConsistentCasingInFileNames: true,
            outDir: './dist',
            rootDir: './src',
            declaration: true,
            sourceMap: true,
          },
          include: ['src/**/*'],
          exclude: ['node_modules', 'dist'],
        },
        null,
        2
      )
    )
  }

  // Main entry
  writeFile(
    projectPath,
    `src/index.${ext}`,
    `${typescript ? '' : '// @ts-check\n'}import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { stripeRouter } from './routes/stripe.${ext}'

const app = express()
const port = process.env.PORT ?? 3001

// CORS for frontend
app.use(cors({
  origin: process.env.FRONTEND_URL ?? 'http://localhost:3000',
  credentials: true,
}))

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

// Stripe routes
app.use('/api/stripe', stripeRouter)

app.listen(port, () => {
  console.log(\`Server running on http://localhost:\${port}\`)
})
`
  )

  // Stripe lib
  writeFile(
    projectPath,
    `src/lib/stripe.${ext}`,
    `import { StripeKit } from '@plutaslabs/stripe-kit'

export const stripe = new StripeKit({
  secretKey: process.env.STRIPE_SECRET_KEY!,
  webhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
})
`
  )

  // Stripe routes
  writeFile(
    projectPath,
    `src/routes/stripe.${ext}`,
    `import { Router } from 'express'
import express from 'express'
import { stripe } from '../lib/stripe.${ext}'

export const stripeRouter = Router()

// JSON parsing for most routes
stripeRouter.use((req, res, next) => {
  if (req.path === '/webhooks') {
    next()
  } else {
    express.json()(req, res, next)
  }
})

// Create checkout session
stripeRouter.post('/checkout', async (req, res) => {
  try {
    const { priceId, priceIds, mode, successUrl, cancelUrl, customerId, customerEmail, metadata } = req.body

    const session = await stripe.checkout.createSession({
      priceIds: priceIds ?? (priceId ? [priceId] : []),
      mode: mode ?? 'subscription',
      successUrl: successUrl ?? \`\${process.env.FRONTEND_URL}/success\`,
      cancelUrl: cancelUrl ?? process.env.FRONTEND_URL!,
      customerId,
      customerEmail,
      metadata,
    })

    res.json({
      sessionId: session.id,
      url: session.url,
    })
  } catch (error) {
    console.error('Checkout error:', error)
    res.status(500).json({
      message: error instanceof Error ? error.message : 'Checkout failed',
    })
  }
})

// Create portal session
stripeRouter.post('/portal', async (req, res) => {
  try {
    const { customerId, returnUrl } = req.body

    if (!customerId) {
      return res.status(400).json({ message: 'Customer ID is required' })
    }

    const url = await stripe.portal.createSession({
      customerId,
      returnUrl: returnUrl ?? process.env.FRONTEND_URL!,
    })

    res.json({ url })
  } catch (error) {
    console.error('Portal error:', error)
    res.status(500).json({
      message: error instanceof Error ? error.message : 'Portal session failed',
    })
  }
})

// Webhook handler
const webhookHandler = stripe.webhooks.handler({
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

// Webhooks endpoint (needs raw body)
stripeRouter.post('/webhooks', express.raw({ type: 'application/json' }), async (req, res) => {
  try {
    const signature = req.headers['stripe-signature']${typescript ? ' as string' : ''}

    const result = await webhookHandler(req.body, signature)

    res.json(result)
  } catch (error) {
    console.error('Webhook error:', error)
    res.status(400).json({
      message: error instanceof Error ? error.message : 'Webhook failed',
    })
  }
})
`
  )

  // Create customers route
  writeFile(
    projectPath,
    `src/routes/customers.${ext}`,
    `import { Router } from 'express'
import express from 'express'
import { stripe } from '../lib/stripe.${ext}'

export const customersRouter = Router()
customersRouter.use(express.json())

// Create customer
customersRouter.post('/', async (req, res) => {
  try {
    const { email, name, metadata } = req.body

    if (!email) {
      return res.status(400).json({ message: 'Email is required' })
    }

    const customer = await stripe.customers.create({
      email,
      name,
      metadata,
    })

    res.json(customer)
  } catch (error) {
    console.error('Create customer error:', error)
    res.status(500).json({
      message: error instanceof Error ? error.message : 'Failed to create customer',
    })
  }
})

// Get customer
customersRouter.get('/:id', async (req, res) => {
  try {
    const customer = await stripe.customers.get(req.params.id)
    res.json(customer)
  } catch (error) {
    console.error('Get customer error:', error)
    res.status(500).json({
      message: error instanceof Error ? error.message : 'Failed to get customer',
    })
  }
})

// Get customer subscriptions
customersRouter.get('/:id/subscriptions', async (req, res) => {
  try {
    const subscriptions = await stripe.subscriptions.list(req.params.id)
    res.json({ subscriptions })
  } catch (error) {
    console.error('Get subscriptions error:', error)
    res.status(500).json({
      message: error instanceof Error ? error.message : 'Failed to get subscriptions',
    })
  }
})
`
  )

  // Gitignore
  writeFile(projectPath, '.gitignore', generateGitignore())

  // Env example
  writeFile(projectPath, '.env.example', generateEnvExampleExpress())

  // README
  writeFile(projectPath, 'README.md', generateReadme(name, 'express'))
}

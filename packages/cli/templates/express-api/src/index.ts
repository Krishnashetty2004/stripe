import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import { stripe } from './lib/stripe.js'
import { checkoutRouter } from './routes/checkout.js'
import { portalRouter } from './routes/portal.js'
import { webhooksRouter } from './routes/webhooks.js'

const app = express()
const PORT = process.env.PORT || 3001

// CORS
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  })
)

// Webhooks route needs raw body - must be before express.json()
app.use('/webhooks', webhooksRouter)

// JSON parsing for other routes
app.use(express.json())

// Routes
app.use('/checkout', checkoutRouter)
app.use('/portal', portalRouter)

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', mode: stripe.isTestMode ? 'test' : 'live' })
})

// Error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Error:', err)
  res.status(500).json({ error: err.message || 'Internal server error' })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
  console.log(`Stripe mode: ${stripe.isTestMode ? 'TEST' : 'LIVE'}`)
})

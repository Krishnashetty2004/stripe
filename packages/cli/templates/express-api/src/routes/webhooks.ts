import { Router, raw } from 'express'
import { stripe } from '../lib/stripe.js'

export const webhooksRouter = Router()

// Stripe webhook handler
webhooksRouter.post('/stripe', raw({ type: 'application/json' }), async (req, res) => {
  const signature = req.headers['stripe-signature']

  if (!signature || typeof signature !== 'string') {
    res.status(400).json({ error: 'Missing stripe-signature header' })
    return
  }

  const handler = stripe.webhooks.handler({
    'checkout.session.completed': async (event) => {
      const session = event.data.object
      console.log('Checkout completed:', session.id)
      console.log('   Customer:', session.customer)
      console.log('   Email:', session.customer_email)

      // TODO: Provision access for the customer
    },

    'customer.subscription.created': async (event) => {
      const subscription = event.data.object
      console.log('Subscription created:', subscription.id)
      console.log('   Status:', subscription.status)
      console.log('   Customer:', subscription.customer)

      // TODO: Update user's subscription status
    },

    'customer.subscription.updated': async (event) => {
      const subscription = event.data.object
      console.log('Subscription updated:', subscription.id)
      console.log('   Status:', subscription.status)

      // TODO: Handle plan changes
    },

    'customer.subscription.deleted': async (event) => {
      const subscription = event.data.object
      console.log('Subscription canceled:', subscription.id)

      // TODO: Revoke access
    },

    'invoice.paid': async (event) => {
      const invoice = event.data.object
      console.log('Invoice paid:', invoice.id)
      console.log('   Amount:', invoice.amount_paid)

      // TODO: Update billing records
    },

    'invoice.payment_failed': async (event) => {
      const invoice = event.data.object
      console.log('Payment failed:', invoice.id)

      // TODO: Notify customer
    },

    '*': async (event) => {
      console.log(`Unhandled event: ${event.type}`)
    },
  })

  try {
    const result = await handler(req.body, signature)
    res.json(result)
  } catch (error) {
    console.error('Webhook error:', error)
    res.status(400).json({ error: 'Webhook handler failed' })
  }
})

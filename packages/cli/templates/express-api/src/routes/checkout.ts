import { Router } from 'express'
import { stripe } from '../lib/stripe.js'

export const checkoutRouter = Router()

// Create a checkout session
checkoutRouter.post('/session', async (req, res) => {
  try {
    const { priceId, customerId, customerEmail, successUrl, cancelUrl } = req.body

    if (!priceId) {
      res.status(400).json({ error: 'priceId is required' })
      return
    }

    const session = await stripe.checkout.createSession({
      mode: 'subscription',
      priceIds: [priceId],
      customerId,
      customerEmail: customerId ? undefined : customerEmail,
      successUrl:
        successUrl ||
        `${process.env.FRONTEND_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: cancelUrl || `${process.env.FRONTEND_URL}/pricing`,
      allowPromotionCodes: true,
    })

    res.json({ url: session.url, sessionId: session.id })
  } catch (error) {
    console.error('Checkout error:', error)
    res.status(500).json({ error: 'Failed to create checkout session' })
  }
})

// Get checkout session details
checkoutRouter.get('/session/:id', async (req, res) => {
  try {
    const session = await stripe.checkout.getSession(req.params.id)
    res.json(session)
  } catch (error) {
    console.error('Get session error:', error)
    res.status(500).json({ error: 'Failed to get session' })
  }
})

// Create a payment intent for custom checkout
checkoutRouter.post('/payment-intent', async (req, res) => {
  try {
    const { amount, currency, customerId, metadata } = req.body

    if (!amount) {
      res.status(400).json({ error: 'amount is required' })
      return
    }

    const paymentIntent = await stripe.checkout.createPaymentIntent({
      amount,
      currency: currency || 'usd',
      customerId,
      metadata,
    })

    res.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    })
  } catch (error) {
    console.error('Payment intent error:', error)
    res.status(500).json({ error: 'Failed to create payment intent' })
  }
})

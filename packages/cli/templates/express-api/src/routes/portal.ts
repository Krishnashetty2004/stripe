import { Router } from 'express'
import { stripe } from '../lib/stripe.js'

export const portalRouter = Router()

// Create a billing portal session
portalRouter.post('/session', async (req, res) => {
  try {
    const { customerId, returnUrl } = req.body

    if (!customerId) {
      res.status(400).json({ error: 'customerId is required' })
      return
    }

    const url = await stripe.portal.createSession({
      customerId,
      returnUrl: returnUrl || `${process.env.FRONTEND_URL}/account`,
    })

    res.json({ url })
  } catch (error) {
    console.error('Portal error:', error)
    res.status(500).json({ error: 'Failed to create portal session' })
  }
})

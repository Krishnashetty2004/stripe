import { stripe } from '@/lib/stripe'
import { type NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json({ error: 'Missing stripe-signature header' }, { status: 400 })
  }

  const handler = stripe.webhooks.handler({
    'checkout.session.completed': async (event) => {
      const session = event.data.object
      console.log('Checkout completed:', session.id)

      // TODO: Provision access for the customer
      // - Create user in database
      // - Send welcome email
      // - Grant access to paid features
    },

    'customer.subscription.created': async (event) => {
      const subscription = event.data.object
      console.log('Subscription created:', subscription.id)

      // TODO: Update user's subscription status in database
    },

    'customer.subscription.updated': async (event) => {
      const subscription = event.data.object
      console.log('Subscription updated:', subscription.id)

      // TODO: Handle plan changes, upgrades/downgrades
    },

    'customer.subscription.deleted': async (event) => {
      const subscription = event.data.object
      console.log('Subscription canceled:', subscription.id)

      // TODO: Revoke access, send cancellation email
    },

    'invoice.paid': async (event) => {
      const invoice = event.data.object
      console.log('Invoice paid:', invoice.id)

      // TODO: Update billing records
    },

    'invoice.payment_failed': async (event) => {
      const invoice = event.data.object
      console.log('Payment failed:', invoice.id)

      // TODO: Notify customer, update status
    },

    '*': async (event) => {
      console.log(`Received event: ${event.type}`)
    },
  })

  try {
    const result = await handler(body, signature)
    return NextResponse.json(result)
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json({ error: 'Webhook handler failed' }, { status: 400 })
  }
}

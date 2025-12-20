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
    },
    'customer.subscription.created': async (event) => {
      const subscription = event.data.object
      console.log('Subscription created:', subscription.id)
    },
    'customer.subscription.updated': async (event) => {
      const subscription = event.data.object
      console.log('Subscription updated:', subscription.id)
    },
    'customer.subscription.deleted': async (event) => {
      const subscription = event.data.object
      console.log('Subscription canceled:', subscription.id)
    },
    'invoice.paid': async (event) => {
      const invoice = event.data.object
      console.log('Invoice paid:', invoice.id)
    },
    'invoice.payment_failed': async (event) => {
      const invoice = event.data.object
      console.log('Payment failed:', invoice.id)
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

import { stripe } from '@/lib/stripe'
import Link from 'next/link'

interface Props {
  searchParams: Promise<{ session_id?: string }>
}

export default async function CheckoutSuccessPage({ searchParams }: Props) {
  const params = await searchParams
  const sessionId = params.session_id

  if (!sessionId) {
    return (
      <div className="max-w-lg mx-auto py-16 px-4 text-center">
        <h1 className="text-2xl font-bold text-red-600">Invalid Session</h1>
        <p className="mt-4 text-gray-600">No checkout session found.</p>
        <Link href="/pricing" className="mt-8 inline-block text-indigo-600 hover:underline">
          Return to pricing
        </Link>
      </div>
    )
  }

  const session = await stripe.checkout.getSession(sessionId)

  return (
    <div className="max-w-lg mx-auto py-16 px-4 text-center">
      <div className="rounded-full bg-green-100 p-3 w-16 h-16 mx-auto flex items-center justify-center">
        <svg
          className="w-8 h-8 text-green-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h1 className="mt-6 text-3xl font-bold text-gray-900">Payment Successful!</h1>

      <p className="mt-4 text-gray-600">
        Thank you for your purchase. Your subscription is now active.
      </p>

      {session.customer_email && (
        <p className="mt-2 text-sm text-gray-500">
          A confirmation email has been sent to {session.customer_email}
        </p>
      )}

      <div className="mt-8 space-x-4">
        <Link
          href="/account"
          className="inline-block rounded-md bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
        >
          Go to Account
        </Link>
        <Link
          href="/"
          className="inline-block text-sm font-semibold text-gray-600 hover:text-gray-900"
        >
          Return Home
        </Link>
      </div>
    </div>
  )
}

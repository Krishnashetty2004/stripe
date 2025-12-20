'use client'

import { useState } from 'react'

interface Tier {
  name: string
  priceId?: string
  price: string
  period: string
  description: string
  features: string[]
  popular?: boolean
}

interface PricingCardProps {
  tier: Tier
}

export function PricingCard({ tier }: PricingCardProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleCheckout = async () => {
    if (!tier.priceId) {
      alert('Please configure the price ID in your environment variables')
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId: tier.priceId }),
      })
      const { url, error } = await response.json()

      if (error) {
        throw new Error(error)
      }

      window.location.href = url
    } catch (error) {
      console.error('Checkout error:', error)
      alert('Failed to start checkout. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div
      className={`relative rounded-2xl bg-white p-8 shadow-lg ring-1 ${
        tier.popular ? 'ring-2 ring-indigo-600' : 'ring-gray-200'
      }`}
    >
      {tier.popular && (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-4 py-1 text-sm font-semibold text-white">
          Most Popular
        </span>
      )}

      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-900">{tier.name}</h3>
        <p className="mt-2 text-sm text-gray-500">{tier.description}</p>
        <p className="mt-6">
          <span className="text-4xl font-bold tracking-tight text-gray-900">{tier.price}</span>
          <span className="text-sm text-gray-500">{tier.period}</span>
        </p>
      </div>

      <ul className="mt-8 space-y-3">
        {tier.features.map((feature) => (
          <li key={feature} className="flex items-center gap-3">
            <svg
              className="h-5 w-5 text-indigo-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="text-sm text-gray-600">{feature}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={handleCheckout}
        disabled={isLoading}
        className={`mt-8 w-full rounded-md px-4 py-3 text-sm font-semibold shadow-sm disabled:opacity-50 ${
          tier.popular
            ? 'bg-indigo-600 text-white hover:bg-indigo-500'
            : 'bg-gray-50 text-gray-900 hover:bg-gray-100 ring-1 ring-gray-200'
        }`}
      >
        {isLoading ? 'Loading...' : 'Get Started'}
      </button>
    </div>
  )
}

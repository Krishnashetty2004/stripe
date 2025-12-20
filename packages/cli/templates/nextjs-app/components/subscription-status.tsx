'use client'

import { useEffect, useState } from 'react'

interface Subscription {
  id: string
  status: string
  plan: string
  currentPeriodEnd: string
}

export function SubscriptionStatus() {
  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // In production, fetch the actual subscription status
    // For demo, we'll simulate it
    setIsLoading(false)
    setSubscription({
      id: 'sub_demo',
      status: 'active',
      plan: 'Pro',
      currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    })
  }, [])

  if (isLoading) {
    return (
      <div className="animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-1/4 mb-2" />
        <div className="h-4 bg-gray-200 rounded w-1/2" />
      </div>
    )
  }

  if (!subscription) {
    return (
      <div className="text-gray-600">
        <p>No active subscription</p>
        <a href="/pricing" className="text-indigo-600 hover:underline">
          View plans
        </a>
      </div>
    )
  }

  const statusColors: Record<string, string> = {
    active: 'bg-green-100 text-green-800',
    trialing: 'bg-blue-100 text-blue-800',
    past_due: 'bg-yellow-100 text-yellow-800',
    canceled: 'bg-red-100 text-red-800',
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <span className="font-medium text-gray-900">{subscription.plan} Plan</span>
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            statusColors[subscription.status] || 'bg-gray-100 text-gray-800'
          }`}
        >
          {subscription.status}
        </span>
      </div>
      <p className="text-sm text-gray-500">
        {subscription.status === 'active'
          ? `Renews on ${new Date(subscription.currentPeriodEnd).toLocaleDateString()}`
          : `Ends on ${new Date(subscription.currentPeriodEnd).toLocaleDateString()}`}
      </p>
    </div>
  )
}

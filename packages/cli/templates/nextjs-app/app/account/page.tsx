'use client'

import { SubscriptionStatus } from '@/components/subscription-status'
import { useState } from 'react'

export default function AccountPage() {
  const [isLoading, setIsLoading] = useState(false)

  const handlePortal = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/portal', {
        method: 'POST',
      })
      const { url } = await response.json()
      window.location.href = url
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900">Account</h1>

      <div className="mt-8 bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900">Subscription</h2>

        <div className="mt-4">
          <SubscriptionStatus />
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={handlePortal}
            disabled={isLoading}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
          >
            {isLoading ? 'Loading...' : 'Manage Billing'}
          </button>
        </div>
      </div>

      <div className="mt-8 bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900">Usage</h2>
        <p className="mt-2 text-gray-600">Track your API usage and billing here.</p>
      </div>
    </div>
  )
}

'use client'

import { useCallback, useEffect, useState } from 'react'
import { useStripeKitContext } from '../provider.js'

export interface Subscription {
  id: string
  status:
    | 'active'
    | 'canceled'
    | 'incomplete'
    | 'incomplete_expired'
    | 'past_due'
    | 'paused'
    | 'trialing'
    | 'unpaid'
  currentPeriodStart: Date
  currentPeriodEnd: Date
  cancelAtPeriodEnd: boolean
  canceledAt: Date | null
  trialStart: Date | null
  trialEnd: Date | null
  priceId: string
  productId: string
  productName?: string
  interval: 'day' | 'week' | 'month' | 'year'
  intervalCount: number
  amount: number
  currency: string
}

export interface UseSubscriptionOptions {
  /**
   * Customer ID to fetch subscription for
   */
  customerId?: string

  /**
   * Whether to fetch subscription on mount
   * @default true
   */
  fetchOnMount?: boolean

  /**
   * Polling interval in milliseconds (0 to disable)
   * @default 0
   */
  pollingInterval?: number
}

export interface UseSubscriptionResult {
  /**
   * Current subscription
   */
  subscription: Subscription | null

  /**
   * All subscriptions for the customer
   */
  subscriptions: Subscription[]

  /**
   * Whether subscription data is loading
   */
  isLoading: boolean

  /**
   * Error if fetching failed
   */
  error: Error | null

  /**
   * Refetch subscription data
   */
  refetch: () => Promise<void>

  /**
   * Whether user has an active subscription
   */
  isActive: boolean

  /**
   * Whether user is in trial period
   */
  isTrialing: boolean

  /**
   * Whether subscription will cancel at period end
   */
  willCancel: boolean

  /**
   * Cancel the current subscription
   */
  cancel: (options?: { atPeriodEnd?: boolean }) => Promise<void>

  /**
   * Resume a canceled subscription
   */
  resume: () => Promise<void>

  /**
   * Change subscription plan
   */
  changePlan: (newPriceId: string) => Promise<void>
}

/**
 * Hook for managing subscriptions
 */
export function useSubscription(options: UseSubscriptionOptions = {}): UseSubscriptionResult {
  const { fetchOnMount = true, pollingInterval = 0, customerId } = options
  const { apiBaseUrl } = useStripeKitContext()

  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const fetchSubscription = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const params = new URLSearchParams()
      if (customerId) {
        params.set('customerId', customerId)
      }

      const response = await fetch(`${apiBaseUrl}/subscription?${params}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      if (!response.ok) {
        if (response.status === 404) {
          setSubscription(null)
          setSubscriptions([])
          return
        }
        const data = await response.json()
        throw new Error(data.message ?? 'Failed to fetch subscription')
      }

      const data = await response.json()

      if (data.subscriptions) {
        const subs = data.subscriptions.map(mapSubscription)
        setSubscriptions(subs)
        setSubscription(subs[0] ?? null)
      } else if (data.subscription) {
        const sub = mapSubscription(data.subscription)
        setSubscription(sub)
        setSubscriptions([sub])
      }
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'))
    } finally {
      setIsLoading(false)
    }
  }, [apiBaseUrl, customerId])

  const cancel = useCallback(
    async (opts?: { atPeriodEnd?: boolean }) => {
      if (!subscription) return

      const response = await fetch(`${apiBaseUrl}/subscription/${subscription.id}/cancel`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          atPeriodEnd: opts?.atPeriodEnd ?? true,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message ?? 'Failed to cancel subscription')
      }

      await fetchSubscription()
    },
    [subscription, apiBaseUrl, fetchSubscription]
  )

  const resume = useCallback(async () => {
    if (!subscription) return

    const response = await fetch(`${apiBaseUrl}/subscription/${subscription.id}/resume`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      const data = await response.json()
      throw new Error(data.message ?? 'Failed to resume subscription')
    }

    await fetchSubscription()
  }, [subscription, apiBaseUrl, fetchSubscription])

  const changePlan = useCallback(
    async (newPriceId: string) => {
      if (!subscription) return

      const response = await fetch(`${apiBaseUrl}/subscription/${subscription.id}/change`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          priceId: newPriceId,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message ?? 'Failed to change plan')
      }

      await fetchSubscription()
    },
    [subscription, apiBaseUrl, fetchSubscription]
  )

  // Fetch on mount
  useEffect(() => {
    if (fetchOnMount) {
      fetchSubscription()
    }
  }, [fetchOnMount, fetchSubscription])

  // Polling
  useEffect(() => {
    if (pollingInterval > 0) {
      const interval = setInterval(fetchSubscription, pollingInterval)
      return () => clearInterval(interval)
    }
  }, [pollingInterval, fetchSubscription])

  const isActive = subscription?.status === 'active' || subscription?.status === 'trialing'
  const isTrialing = subscription?.status === 'trialing'
  const willCancel = subscription?.cancelAtPeriodEnd ?? false

  return {
    subscription,
    subscriptions,
    isLoading,
    error,
    refetch: fetchSubscription,
    isActive,
    isTrialing,
    willCancel,
    cancel,
    resume,
    changePlan,
  }
}

function mapSubscription(data: Record<string, unknown>): Subscription {
  return {
    id: data.id as string,
    status: data.status as Subscription['status'],
    currentPeriodStart: new Date((data.current_period_start as number) * 1000),
    currentPeriodEnd: new Date((data.current_period_end as number) * 1000),
    cancelAtPeriodEnd: data.cancel_at_period_end as boolean,
    canceledAt: data.canceled_at ? new Date((data.canceled_at as number) * 1000) : null,
    trialStart: data.trial_start ? new Date((data.trial_start as number) * 1000) : null,
    trialEnd: data.trial_end ? new Date((data.trial_end as number) * 1000) : null,
    priceId: (data.items as { data: Array<{ price: { id: string } }> })?.data?.[0]?.price?.id ?? '',
    productId:
      ((data.items as { data: Array<{ price: { product: string } }> })?.data?.[0]?.price
        ?.product as string) ?? '',
    productName: data.product_name as string | undefined,
    interval:
      ((data.items as { data: Array<{ price: { recurring: { interval: string } } }> })?.data?.[0]
        ?.price?.recurring?.interval as Subscription['interval']) ?? 'month',
    intervalCount:
      (data.items as { data: Array<{ price: { recurring: { interval_count: number } } }> })
        ?.data?.[0]?.price?.recurring?.interval_count ?? 1,
    amount:
      (data.items as { data: Array<{ price: { unit_amount: number } }> })?.data?.[0]?.price
        ?.unit_amount ?? 0,
    currency:
      (data.items as { data: Array<{ price: { currency: string } }> })?.data?.[0]?.price
        ?.currency ?? 'usd',
  }
}

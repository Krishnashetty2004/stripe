'use client'

import type { CSSProperties, ReactNode } from 'react'
import { type Subscription, useSubscription } from '../hooks/use-subscription.js'

export interface SubscriptionStatusProps {
  /**
   * Customer ID to fetch subscription for
   */
  customerId?: string

  /**
   * Polling interval in milliseconds (0 to disable)
   * @default 0
   */
  pollingInterval?: number

  /**
   * Custom class name
   */
  className?: string

  /**
   * Custom styles
   */
  style?: CSSProperties

  /**
   * Content to show when loading
   */
  loadingContent?: ReactNode

  /**
   * Content to show when no subscription
   */
  noSubscriptionContent?: ReactNode

  /**
   * Custom renderer for subscription status
   */
  render?: (subscription: Subscription, actions: SubscriptionActions) => ReactNode

  /**
   * Callback when subscription is canceled
   */
  onCancel?: () => void

  /**
   * Callback when subscription is resumed
   */
  onResume?: () => void

  /**
   * Whether to show cancel/resume actions
   * @default true
   */
  showActions?: boolean

  /**
   * Whether to show plan details
   * @default true
   */
  showPlanDetails?: boolean
}

export interface SubscriptionActions {
  cancel: () => Promise<void>
  resume: () => Promise<void>
  isLoading: boolean
}

const defaultStyles: Record<string, CSSProperties> = {
  container: {
    padding: '1.5rem',
    border: '1px solid #e5e7eb',
    borderRadius: '0.75rem',
    backgroundColor: '#fff',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '1rem',
  },
  planName: {
    fontSize: '1.25rem',
    fontWeight: 600,
    color: '#111827',
    margin: 0,
  },
  statusBadge: {
    padding: '0.25rem 0.75rem',
    borderRadius: '9999px',
    fontSize: '0.75rem',
    fontWeight: 500,
    textTransform: 'capitalize',
  },
  statusActive: {
    backgroundColor: '#d1fae5',
    color: '#065f46',
  },
  statusTrialing: {
    backgroundColor: '#dbeafe',
    color: '#1e40af',
  },
  statusCanceled: {
    backgroundColor: '#fee2e2',
    color: '#991b1b',
  },
  statusPastDue: {
    backgroundColor: '#fef3c7',
    color: '#92400e',
  },
  details: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    marginBottom: '1rem',
  },
  detailRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.875rem',
  },
  detailLabel: {
    color: '#6b7280',
  },
  detailValue: {
    color: '#111827',
    fontWeight: 500,
  },
  actions: {
    display: 'flex',
    gap: '0.75rem',
    marginTop: '1rem',
    paddingTop: '1rem',
    borderTop: '1px solid #e5e7eb',
  },
  button: {
    padding: '0.5rem 1rem',
    borderRadius: '0.5rem',
    fontSize: '0.875rem',
    fontWeight: 500,
    cursor: 'pointer',
    border: 'none',
  },
  cancelButton: {
    backgroundColor: '#fee2e2',
    color: '#991b1b',
  },
  resumeButton: {
    backgroundColor: '#d1fae5',
    color: '#065f46',
  },
  loading: {
    padding: '2rem',
    textAlign: 'center',
    color: '#6b7280',
  },
  warning: {
    backgroundColor: '#fef3c7',
    border: '1px solid #fcd34d',
    borderRadius: '0.5rem',
    padding: '0.75rem',
    marginTop: '1rem',
    fontSize: '0.875rem',
    color: '#92400e',
  },
}

function getStatusStyle(status: Subscription['status']): CSSProperties {
  switch (status) {
    case 'active':
      return defaultStyles.statusActive ?? {}
    case 'trialing':
      return defaultStyles.statusTrialing ?? {}
    case 'canceled':
    case 'unpaid':
      return defaultStyles.statusCanceled ?? {}
    case 'past_due':
    case 'incomplete':
      return defaultStyles.statusPastDue ?? {}
    default:
      return {}
  }
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function formatPrice(amount: number, currency: string): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.toUpperCase(),
  }).format(amount / 100)
}

/**
 * Component to display subscription status and management actions
 */
export function SubscriptionStatus({
  customerId,
  pollingInterval = 0,
  className,
  style,
  loadingContent,
  noSubscriptionContent,
  render,
  onCancel,
  onResume,
  showActions = true,
  showPlanDetails = true,
}: SubscriptionStatusProps) {
  const { subscription, isLoading, cancel, resume, willCancel } = useSubscription({
    customerId,
    pollingInterval,
  })

  const handleCancel = async () => {
    await cancel({ atPeriodEnd: true })
    onCancel?.()
  }

  const handleResume = async () => {
    await resume()
    onResume?.()
  }

  if (isLoading) {
    return (
      <div className={className} style={{ ...defaultStyles.container, ...style }}>
        {loadingContent ?? (
          <div style={defaultStyles.loading as CSSProperties}>Loading subscription...</div>
        )}
      </div>
    )
  }

  if (!subscription) {
    return (
      <div className={className} style={{ ...defaultStyles.container, ...style }}>
        {noSubscriptionContent ?? (
          <div style={defaultStyles.loading as CSSProperties}>No active subscription</div>
        )}
      </div>
    )
  }

  if (render) {
    return (
      <div className={className} style={style}>
        {render(subscription, { cancel: handleCancel, resume: handleResume, isLoading })}
      </div>
    )
  }

  return (
    <div className={className} style={{ ...defaultStyles.container, ...style }}>
      <div style={defaultStyles.header}>
        <h3 style={defaultStyles.planName}>{subscription.productName ?? 'Subscription'}</h3>
        <span
          style={{
            ...defaultStyles.statusBadge,
            ...getStatusStyle(subscription.status),
          }}
        >
          {subscription.status}
        </span>
      </div>

      {showPlanDetails && (
        <div style={defaultStyles.details as CSSProperties}>
          <div style={defaultStyles.detailRow}>
            <span style={defaultStyles.detailLabel}>Price</span>
            <span style={defaultStyles.detailValue}>
              {formatPrice(subscription.amount, subscription.currency)}/{subscription.interval}
            </span>
          </div>

          <div style={defaultStyles.detailRow}>
            <span style={defaultStyles.detailLabel}>Current Period</span>
            <span style={defaultStyles.detailValue}>
              {formatDate(subscription.currentPeriodStart)} -{' '}
              {formatDate(subscription.currentPeriodEnd)}
            </span>
          </div>

          {subscription.trialEnd && subscription.status === 'trialing' && (
            <div style={defaultStyles.detailRow}>
              <span style={defaultStyles.detailLabel}>Trial Ends</span>
              <span style={defaultStyles.detailValue}>{formatDate(subscription.trialEnd)}</span>
            </div>
          )}
        </div>
      )}

      {willCancel && (
        <div style={defaultStyles.warning as CSSProperties}>
          Your subscription will end on {formatDate(subscription.currentPeriodEnd)}
        </div>
      )}

      {showActions && (
        <div style={defaultStyles.actions as CSSProperties}>
          {willCancel ? (
            <button
              type="button"
              onClick={handleResume}
              disabled={isLoading}
              style={{ ...defaultStyles.button, ...defaultStyles.resumeButton }}
            >
              Resume Subscription
            </button>
          ) : (
            subscription.status === 'active' && (
              <button
                type="button"
                onClick={handleCancel}
                disabled={isLoading}
                style={{ ...defaultStyles.button, ...defaultStyles.cancelButton }}
              >
                Cancel Subscription
              </button>
            )
          )}
        </div>
      )}
    </div>
  )
}

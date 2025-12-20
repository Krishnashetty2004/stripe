'use client'

import type { CSSProperties, ReactNode } from 'react'
import { CheckoutButton } from './checkout-button.js'

export interface PricingPlan {
  /**
   * Unique identifier for the plan
   */
  id: string

  /**
   * Stripe price ID
   */
  priceId: string

  /**
   * Plan name
   */
  name: string

  /**
   * Plan description
   */
  description?: string

  /**
   * Price amount in smallest currency unit (e.g., cents)
   */
  price: number

  /**
   * Currency code
   * @default 'usd'
   */
  currency?: string

  /**
   * Billing interval
   */
  interval: 'month' | 'year'

  /**
   * Features included in the plan
   */
  features: string[]

  /**
   * Whether this is the recommended/highlighted plan
   */
  highlighted?: boolean

  /**
   * Custom badge text (e.g., "Most Popular")
   */
  badge?: string

  /**
   * Button text
   * @default 'Get Started'
   */
  buttonText?: string

  /**
   * Whether the plan is disabled
   */
  disabled?: boolean
}

export interface PricingTableProps {
  /**
   * Pricing plans to display
   */
  plans: PricingPlan[]

  /**
   * Currently active plan ID (for existing subscribers)
   */
  currentPlanId?: string

  /**
   * Customer ID (if known)
   */
  customerId?: string

  /**
   * Customer email (for new customers)
   */
  customerEmail?: string

  /**
   * Success URL after checkout
   */
  successUrl?: string

  /**
   * Cancel URL if checkout is abandoned
   */
  cancelUrl?: string

  /**
   * Callback when a plan is selected
   */
  onPlanSelect?: (plan: PricingPlan) => void

  /**
   * Callback when checkout starts
   */
  onCheckoutStart?: (plan: PricingPlan) => void

  /**
   * Callback when checkout fails
   */
  onCheckoutError?: (error: Error, plan: PricingPlan) => void

  /**
   * Custom class name for the container
   */
  className?: string

  /**
   * Custom styles for the container
   */
  style?: CSSProperties

  /**
   * Custom renderer for plan cards
   */
  renderPlan?: (plan: PricingPlan, button: ReactNode) => ReactNode
}

const defaultStyles: Record<string, CSSProperties> = {
  container: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem',
    padding: '1rem',
  },
  card: {
    border: '1px solid #e5e7eb',
    borderRadius: '0.75rem',
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#fff',
  },
  cardHighlighted: {
    border: '2px solid #6366f1',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  },
  badge: {
    backgroundColor: '#6366f1',
    color: '#fff',
    padding: '0.25rem 0.75rem',
    borderRadius: '9999px',
    fontSize: '0.75rem',
    fontWeight: 600,
    alignSelf: 'flex-start',
    marginBottom: '0.75rem',
  },
  name: {
    fontSize: '1.25rem',
    fontWeight: 600,
    color: '#111827',
    marginBottom: '0.5rem',
  },
  description: {
    fontSize: '0.875rem',
    color: '#6b7280',
    marginBottom: '1rem',
  },
  price: {
    fontSize: '2.5rem',
    fontWeight: 700,
    color: '#111827',
    marginBottom: '0.25rem',
  },
  interval: {
    fontSize: '0.875rem',
    color: '#6b7280',
    marginBottom: '1.5rem',
  },
  features: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    marginBottom: '1.5rem',
    flex: 1,
  },
  feature: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.875rem',
    color: '#374151',
    marginBottom: '0.5rem',
  },
  button: {
    width: '100%',
    padding: '0.75rem 1rem',
    borderRadius: '0.5rem',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.15s',
    border: 'none',
  },
  buttonDefault: {
    backgroundColor: '#f3f4f6',
    color: '#374151',
  },
  buttonHighlighted: {
    backgroundColor: '#6366f1',
    color: '#fff',
  },
  buttonDisabled: {
    backgroundColor: '#e5e7eb',
    color: '#9ca3af',
    cursor: 'not-allowed',
  },
  buttonCurrent: {
    backgroundColor: '#10b981',
    color: '#fff',
  },
}

function formatPrice(amount: number, currency = 'usd'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.toUpperCase(),
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount / 100)
}

/**
 * Pricing table component displaying multiple subscription plans
 */
export function PricingTable({
  plans,
  currentPlanId,
  customerId,
  customerEmail,
  successUrl,
  cancelUrl,
  onPlanSelect,
  onCheckoutStart,
  onCheckoutError,
  className,
  style,
  renderPlan,
}: PricingTableProps) {
  return (
    <div className={className} style={{ ...defaultStyles.container, ...style }}>
      {plans.map((plan) => {
        const isCurrent = currentPlanId === plan.id
        const isDisabled = plan.disabled || isCurrent

        const button = (
          <CheckoutButton
            priceId={plan.priceId}
            mode="subscription"
            customerId={customerId}
            customerEmail={customerEmail}
            successUrl={successUrl}
            cancelUrl={cancelUrl}
            disabled={isDisabled}
            onCheckoutStart={() => {
              onPlanSelect?.(plan)
              onCheckoutStart?.(plan)
            }}
            onCheckoutError={(error) => onCheckoutError?.(error, plan)}
            style={{
              ...defaultStyles.button,
              ...(isCurrent
                ? defaultStyles.buttonCurrent
                : isDisabled
                  ? defaultStyles.buttonDisabled
                  : plan.highlighted
                    ? defaultStyles.buttonHighlighted
                    : defaultStyles.buttonDefault),
            }}
          >
            {isCurrent ? 'Current Plan' : (plan.buttonText ?? 'Get Started')}
          </CheckoutButton>
        )

        if (renderPlan) {
          return <div key={plan.id}>{renderPlan(plan, button)}</div>
        }

        return (
          <div
            key={plan.id}
            style={{
              ...defaultStyles.card,
              ...(plan.highlighted ? defaultStyles.cardHighlighted : {}),
            }}
          >
            {plan.badge && <span style={defaultStyles.badge}>{plan.badge}</span>}

            <h3 style={defaultStyles.name}>{plan.name}</h3>

            {plan.description && <p style={defaultStyles.description}>{plan.description}</p>}

            <div style={defaultStyles.price}>{formatPrice(plan.price, plan.currency)}</div>

            <div style={defaultStyles.interval}>per {plan.interval}</div>

            <ul style={defaultStyles.features}>
              {plan.features.map((feature, index) => (
                <li key={`${plan.id}-feature-${index}`} style={defaultStyles.feature}>
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13.5 4.5L6 12L2.5 8.5"
                      stroke="#10b981"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>

            {button}
          </div>
        )
      })}
    </div>
  )
}

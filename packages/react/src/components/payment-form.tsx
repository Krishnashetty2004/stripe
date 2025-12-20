'use client'

import { type CSSProperties, type FormEvent, useState } from 'react'

export interface PaymentFormProps {
  /**
   * Client secret for the PaymentIntent or SetupIntent
   */
  clientSecret: string

  /**
   * Form submission handler
   */
  onSubmit: (paymentMethodId: string) => Promise<void>

  /**
   * Callback when payment succeeds
   */
  onSuccess?: () => void

  /**
   * Callback when payment fails
   */
  onError?: (error: Error) => void

  /**
   * Submit button text
   * @default 'Pay'
   */
  submitText?: string

  /**
   * Loading text
   * @default 'Processing...'
   */
  loadingText?: string

  /**
   * Custom class name
   */
  className?: string

  /**
   * Custom styles
   */
  style?: CSSProperties

  /**
   * Whether to show card holder name field
   * @default false
   */
  showNameField?: boolean

  /**
   * Whether to show postal code field
   * @default true
   */
  showPostalCode?: boolean
}

const defaultStyles: Record<string, CSSProperties> = {
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    maxWidth: '400px',
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  label: {
    fontSize: '0.875rem',
    fontWeight: 500,
    color: '#374151',
  },
  input: {
    padding: '0.75rem',
    border: '1px solid #d1d5db',
    borderRadius: '0.5rem',
    fontSize: '1rem',
    width: '100%',
    boxSizing: 'border-box',
  },
  cardRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
  },
  button: {
    padding: '0.875rem 1.5rem',
    backgroundColor: '#6366f1',
    color: '#fff',
    border: 'none',
    borderRadius: '0.5rem',
    fontSize: '1rem',
    fontWeight: 500,
    cursor: 'pointer',
    marginTop: '0.5rem',
  },
  buttonDisabled: {
    backgroundColor: '#9ca3af',
    cursor: 'not-allowed',
  },
  error: {
    padding: '0.75rem',
    backgroundColor: '#fef2f2',
    border: '1px solid #fecaca',
    borderRadius: '0.5rem',
    color: '#dc2626',
    fontSize: '0.875rem',
  },
  note: {
    fontSize: '0.75rem',
    color: '#6b7280',
    textAlign: 'center',
  },
}

/**
 * Basic payment form component
 *
 * Note: For production use, you should use @stripe/react-stripe-js with the
 * PaymentElement or CardElement for proper PCI compliance. This component
 * is a simplified example that demonstrates the integration pattern.
 */
export function PaymentForm({
  clientSecret: _clientSecret,
  onSubmit: _onSubmit,
  onSuccess: _onSuccess,
  onError,
  submitText = 'Pay',
  loadingText = 'Processing...',
  className,
  style,
  showNameField = false,
  showPostalCode: _showPostalCode = true,
}: PaymentFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [cardholderName, setCardholderName] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      // In a real implementation, you would use Stripe.js to create a PaymentMethod
      // and then call onSubmit with the PaymentMethod ID.
      // This is a placeholder that shows the expected flow.

      // Example with @stripe/react-stripe-js:
      // const stripe = useStripe();
      // const elements = useElements();
      // const { error, paymentMethod } = await stripe.createPaymentMethod({
      //   type: 'card',
      //   card: elements.getElement(CardElement),
      //   billing_details: { name: cardholderName },
      // });
      // if (error) throw new Error(error.message);
      // await onSubmit(paymentMethod.id);

      // For now, we'll show an error message indicating proper setup is needed
      throw new Error(
        'PaymentForm requires @stripe/react-stripe-js for proper PCI compliance. ' +
          'Please wrap this component with Elements and use CardElement or PaymentElement.'
      )
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Payment failed')
      setError(error.message)
      onError?.(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className={className} style={{ ...defaultStyles.form, ...style }}>
      {showNameField && (
        <div style={defaultStyles.fieldGroup}>
          <label htmlFor="cardholder-name" style={defaultStyles.label}>
            Cardholder Name
          </label>
          <input
            id="cardholder-name"
            type="text"
            value={cardholderName}
            onChange={(e) => setCardholderName(e.target.value)}
            placeholder="John Doe"
            style={defaultStyles.input}
            required
          />
        </div>
      )}

      <div style={defaultStyles.fieldGroup}>
        <label htmlFor="card-element" style={defaultStyles.label}>
          Card Information
        </label>
        {/*
          In production, replace this with:
          <CardElement options={{ ... }} />
          or
          <PaymentElement />
          from @stripe/react-stripe-js
        */}
        <div
          id="card-element"
          style={{
            ...defaultStyles.input,
            backgroundColor: '#f9fafb',
            color: '#9ca3af',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          Use CardElement from @stripe/react-stripe-js
        </div>
      </div>

      {error && <div style={defaultStyles.error}>{error}</div>}

      <button
        type="submit"
        disabled={isLoading}
        style={{
          ...defaultStyles.button,
          ...(isLoading ? defaultStyles.buttonDisabled : {}),
        }}
      >
        {isLoading ? loadingText : submitText}
      </button>

      <p style={defaultStyles.note as CSSProperties}>
        Powered by Stripe. Your payment info is secure.
      </p>
    </form>
  )
}

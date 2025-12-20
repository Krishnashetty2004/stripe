import { PricingCard } from '@/components/pricing-card'

const tiers = [
  {
    name: 'Starter',
    priceId: process.env.STRIPE_STARTER_PRICE_ID,
    price: '$9',
    period: '/month',
    description: 'Perfect for getting started',
    features: ['1,000 API calls/month', 'Basic analytics', 'Email support'],
  },
  {
    name: 'Pro',
    priceId: process.env.STRIPE_PRO_PRICE_ID,
    price: '$29',
    period: '/month',
    description: 'For growing businesses',
    features: [
      '10,000 API calls/month',
      'Advanced analytics',
      'Priority support',
      'Custom integrations',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    priceId: process.env.STRIPE_ENTERPRISE_PRICE_ID,
    price: '$99',
    period: '/month',
    description: 'For large scale operations',
    features: [
      'Unlimited API calls',
      'Real-time analytics',
      '24/7 phone support',
      'Custom integrations',
      'SLA guarantee',
    ],
  },
]

export default function PricingPage() {
  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">
          Simple, transparent pricing
        </h1>
        <p className="mt-4 text-lg text-gray-600">Choose the plan that&apos;s right for you</p>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-3 lg:gap-6 max-w-7xl mx-auto">
        {tiers.map((tier) => (
          <PricingCard key={tier.name} tier={tier} />
        ))}
      </div>
    </div>
  )
}

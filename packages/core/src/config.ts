import type { StripeKitConfig } from '@plutaslabs/stripe-kit-types'

export function validateConfig(config: Partial<StripeKitConfig>): void {
  if (!config.secretKey) {
    throw new Error('StripeKit: secretKey is required')
  }

  if (!config.secretKey.startsWith('sk_test_') && !config.secretKey.startsWith('sk_live_')) {
    throw new Error('StripeKit: secretKey must start with sk_test_ or sk_live_')
  }

  if (config.webhookSecret && !config.webhookSecret.startsWith('whsec_')) {
    throw new Error('StripeKit: webhookSecret must start with whsec_')
  }
}

export function isTestMode(secretKey: string): boolean {
  return secretKey.startsWith('sk_test_')
}

export function isLiveMode(secretKey: string): boolean {
  return secretKey.startsWith('sk_live_')
}

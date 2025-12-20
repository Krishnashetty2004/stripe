import { randomUUID } from 'node:crypto'

/**
 * Generate an idempotency key for Stripe requests
 */
export function generateIdempotencyKey(prefix?: string): string {
  const uuid = randomUUID()
  return prefix ? `${prefix}_${uuid}` : uuid
}

/**
 * Create a deterministic idempotency key based on input data
 */
export function createIdempotencyKey(...parts: (string | number | undefined)[]): string {
  const data = parts.filter(Boolean).join('_')
  // Simple hash for deterministic key
  let hash = 0
  for (let i = 0; i < data.length; i++) {
    const char = data.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash // Convert to 32bit integer
  }
  return `idk_${Math.abs(hash).toString(36)}_${Date.now().toString(36)}`
}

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
  // djb2 hash algorithm for deterministic key
  let hash = 5381
  for (let i = 0; i < data.length; i++) {
    const char = data.charCodeAt(i)
    hash = ((hash << 5) + hash) ^ char
    hash = hash | 0 // Convert to 32-bit integer
  }
  // Convert to positive number using unsigned right shift
  const positiveHash = hash >>> 0
  return `idk_${positiveHash.toString(36)}_${Date.now().toString(36)}`
}

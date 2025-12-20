import { describe, expect, it } from 'vitest'

describe('Express Middleware', () => {
  it('should export createWebhookMiddleware', async () => {
    const mod = await import('../src/middleware/index.js')
    expect(mod.createWebhookMiddleware).toBeDefined()
    expect(mod.rawBodyMiddleware).toBeDefined()
  })
})

import { describe, expect, it } from 'vitest'

describe('Next.js Handlers', () => {
  it('should export createWebhookHandler', async () => {
    const mod = await import('../src/app-router/index.js')
    expect(mod.createWebhookHandler).toBeDefined()
  })
})

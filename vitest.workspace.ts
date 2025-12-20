import { defineWorkspace } from 'vitest/config'

export default defineWorkspace([
  {
    test: {
      name: 'node',
      include: [
        'packages/core/tests/**/*.test.ts',
        'packages/next/tests/**/*.test.ts',
        'packages/express/tests/**/*.test.ts',
      ],
      environment: 'node',
      globals: true,
    },
  },
  {
    test: {
      name: 'react',
      include: ['packages/react/tests/**/*.test.tsx'],
      environment: 'jsdom',
      globals: true,
    },
  },
])

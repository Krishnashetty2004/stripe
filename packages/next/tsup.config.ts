import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts', 'src/app-router/index.ts', 'src/pages-router/index.ts'],
  format: ['esm', 'cjs'],
  dts: false,
  splitting: false,
  sourcemap: true,
  clean: true,
  treeshake: true,
  minify: false,
  external: ['next', 'react', 'react-dom', 'stripe'],
})

# Contributing to Stripe Kit

Thank you for your interest in contributing to Stripe Kit! This document provides guidelines and instructions for contributing.

## Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Krishnashetty2004/stripe.git
   cd stripe-kit
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Build all packages**
   ```bash
   pnpm build
   ```

4. **Run tests**
   ```bash
   pnpm test
   ```

## Project Structure

```
stripe-kit/
├── packages/
│   ├── core/          # Core SDK
│   ├── next/          # Next.js adapter
│   ├── express/       # Express middleware
│   ├── react/         # React components
│   ├── cli/           # CLI scaffolder
│   └── types/         # Shared TypeScript types
├── examples/          # Example applications
└── docs/              # Documentation
```

## Development Workflow

1. Create a new branch for your feature or fix
2. Make your changes
3. Add tests for new functionality
4. Run `pnpm lint` and `pnpm test` to ensure everything passes
5. Create a changeset with `pnpm changeset`
6. Submit a pull request

## Creating Changesets

We use [Changesets](https://github.com/changesets/changesets) for version management:

```bash
pnpm changeset
```

This will prompt you to:
1. Select which packages have changed
2. Choose the semver bump type
3. Write a summary of the changes

## Code Style

- We use [Biome](https://biomejs.dev/) for linting and formatting
- Run `pnpm lint:fix` to auto-fix issues
- Run `pnpm format` to format code

## Testing

- Write tests for all new functionality
- Tests are located in `packages/*/tests/`
- Run `pnpm test` to run all tests
- Run `pnpm test:coverage` for coverage report

## Pull Request Guidelines

- Keep PRs focused on a single feature or fix
- Include tests for new functionality
- Update documentation as needed
- Add a changeset for version bumping

## Questions?

- Open a [GitHub Discussion](https://github.com/Krishnashetty2004/stripe/discussions) for questions
- Email us at founders@plutas.in for private inquiries
- Check existing [issues](https://github.com/Krishnashetty2004/stripe/issues) for solutions

## Code of Conduct

Please read our [Code of Conduct](./CODE_OF_CONDUCT.md) before contributing.

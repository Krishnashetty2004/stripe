# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 0.1.x   | :white_check_mark: |

## Reporting a Vulnerability

We take security vulnerabilities seriously. If you discover a security issue, please report it responsibly.

**Please DO NOT create a public GitHub issue for security vulnerabilities.**

### How to Report

Email us at: **founders@plutas.in**

Include the following information:
- Description of the vulnerability
- Steps to reproduce the issue
- Potential impact
- Any suggested fixes (optional)

### What to Expect

- **Acknowledgment**: We will acknowledge receipt within 48 hours
- **Assessment**: We will assess the vulnerability and determine its severity
- **Updates**: We will keep you informed of our progress
- **Resolution**: We aim to resolve critical issues within 7 days
- **Credit**: We will credit you in our security advisories (unless you prefer to remain anonymous)

### Scope

This security policy applies to:
- `@plutaslab/stripe-kit`
- `@plutaslab/stripe-kit-next`
- `@plutaslab/stripe-kit-express`
- `@plutaslab/stripe-kit-react`
- `@plutaslab/stripe-kit-types`
- `create-stripe-kit`

### Out of Scope

- Vulnerabilities in dependencies (please report to the respective maintainers)
- Issues in example applications that don't affect the core packages
- Social engineering attacks

## Security Best Practices

When using Stripe Kit:

1. **Never expose your Stripe secret key** - Use environment variables
2. **Always verify webhook signatures** - Use the built-in webhook verification
3. **Use HTTPS in production** - Never transmit sensitive data over HTTP
4. **Keep dependencies updated** - Run `npm audit` regularly
5. **Validate user input** - Never trust client-side data

## Contact

For security concerns: founders@plutas.in

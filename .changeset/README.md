# Changesets

This project uses [Changesets](https://github.com/changesets/changesets) for version management and changelog generation.

## Adding a changeset

When you make changes that need to be released, run:

```bash
pnpm changeset
```

This will prompt you to:
1. Select which packages have changed
2. Choose the semver bump type (major/minor/patch)
3. Write a summary of the changes

## Releasing

To create a release:

```bash
pnpm version-packages  # Updates versions based on changesets
pnpm release           # Builds and publishes to npm
```

import pc from 'picocolors'
import prompts from 'prompts'
import validatePackageName from 'validate-npm-package-name'

export async function askProjectName(): Promise<string> {
  const response = await prompts({
    type: 'text',
    name: 'projectName',
    message: 'What is your project named?',
    initial: 'my-stripe-app',
    validate: (value: string) => {
      const result = validatePackageName(value)
      if (!result.validForNewPackages) {
        const errors = [...(result.errors ?? []), ...(result.warnings ?? [])]
        return errors[0] ?? 'Invalid package name'
      }
      return true
    },
  })

  if (!response.projectName) {
    console.log(pc.yellow('Aborted.'))
    process.exit(0)
  }

  return response.projectName
}

export async function askTemplate(): Promise<'nextjs' | 'express'> {
  const response = await prompts({
    type: 'select',
    name: 'template',
    message: 'Which template would you like to use?',
    choices: [
      {
        title: 'Next.js App Router',
        description: 'Full-stack with React Server Components',
        value: 'nextjs',
      },
      {
        title: 'Express API',
        description: 'Backend API server',
        value: 'express',
      },
    ],
    initial: 0,
  })

  if (!response.template) {
    console.log(pc.yellow('Aborted.'))
    process.exit(0)
  }

  return response.template
}

export async function askPackageManager(): Promise<'npm' | 'yarn' | 'pnpm'> {
  const response = await prompts({
    type: 'select',
    name: 'packageManager',
    message: 'Which package manager would you like to use?',
    choices: [
      { title: 'pnpm', value: 'pnpm' },
      { title: 'npm', value: 'npm' },
      { title: 'yarn', value: 'yarn' },
    ],
    initial: 0,
  })

  if (!response.packageManager) {
    console.log(pc.yellow('Aborted.'))
    process.exit(0)
  }

  return response.packageManager
}

export async function confirmOverwrite(projectName: string): Promise<boolean> {
  const response = await prompts({
    type: 'confirm',
    name: 'overwrite',
    message: `Directory ${pc.cyan(projectName)} is not empty. Remove existing files and continue?`,
    initial: false,
  })

  return response.overwrite ?? false
}

export async function askFeatures(): Promise<string[]> {
  const response = await prompts({
    type: 'multiselect',
    name: 'features',
    message: 'Which features would you like to include?',
    choices: [
      { title: 'Checkout Sessions', value: 'checkout', selected: true },
      { title: 'Subscriptions', value: 'subscriptions', selected: true },
      { title: 'Customer Portal', value: 'portal', selected: true },
      { title: 'Webhooks', value: 'webhooks', selected: true },
      { title: 'Usage-based Billing', value: 'usage' },
      { title: 'Connect (Marketplace)', value: 'connect' },
      { title: 'Invoicing', value: 'invoicing' },
    ],
    hint: '- Space to select. Return to submit',
  })

  return response.features ?? ['checkout', 'subscriptions', 'portal', 'webhooks']
}

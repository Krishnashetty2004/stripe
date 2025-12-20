import { Command } from 'commander'
import pc from 'picocolors'
import { create } from './create.js'

const program = new Command()

program
  .name('create-stripe-app')
  .description('CLI to scaffold Stripe Kit projects')
  .version('0.0.1')

program
  .argument('[project-name]', 'Name of the project')
  .option('-t, --template <template>', 'Template to use (nextjs, express)', 'nextjs')
  .option('--typescript', 'Use TypeScript (default)', true)
  .option('--no-typescript', 'Use JavaScript')
  .option('--pnpm', 'Use pnpm (default)')
  .option('--npm', 'Use npm')
  .option('--yarn', 'Use yarn')
  .option('--skip-install', 'Skip installing dependencies')
  .option('--skip-git', 'Skip git initialization')
  .action(async (projectName, options) => {
    console.log()
    console.log(pc.bold(pc.cyan('  create-stripe-app')))
    console.log()

    try {
      await create({
        projectName,
        template: options.template,
        typescript: options.typescript,
        packageManager: options.npm ? 'npm' : options.yarn ? 'yarn' : 'pnpm',
        skipInstall: options.skipInstall,
        skipGit: options.skipGit,
      })
    } catch (error) {
      console.error(pc.red('Error:'), error instanceof Error ? error.message : error)
      process.exit(1)
    }
  })

program.parse()

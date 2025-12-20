import { execSync } from 'node:child_process'
import path from 'node:path'
import fs from 'fs-extra'
import pc from 'picocolors'
import { generateExpressProject } from './generators/express.js'
import { generateNextjsProject } from './generators/nextjs.js'
import { askPackageManager, askProjectName, askTemplate, confirmOverwrite } from './prompts.js'

export interface CreateOptions {
  projectName?: string
  template?: 'nextjs' | 'express'
  typescript?: boolean
  packageManager?: 'npm' | 'yarn' | 'pnpm'
  skipInstall?: boolean
  skipGit?: boolean
}

export async function create(options: CreateOptions): Promise<void> {
  // Get project name
  const projectName = options.projectName ?? (await askProjectName())
  const projectPath = path.resolve(process.cwd(), projectName)

  // Check if directory exists
  if (fs.existsSync(projectPath)) {
    const files = fs.readdirSync(projectPath)
    if (files.length > 0) {
      const shouldOverwrite = await confirmOverwrite(projectName)
      if (!shouldOverwrite) {
        console.log(pc.yellow('Aborted.'))
        process.exit(0)
      }
      // Clean directory
      fs.emptyDirSync(projectPath)
    }
  }

  // Get template
  const template = options.template ?? (await askTemplate())

  // Get package manager
  const packageManager = options.packageManager ?? (await askPackageManager())

  console.log()
  console.log(`Creating ${pc.cyan(projectName)} with ${pc.green(template)} template...`)
  console.log()

  // Create project directory
  fs.ensureDirSync(projectPath)

  // Generate project based on template
  if (template === 'nextjs') {
    await generateNextjsProject(projectPath, {
      name: projectName,
      typescript: options.typescript ?? true,
    })
  } else if (template === 'express') {
    await generateExpressProject(projectPath, {
      name: projectName,
      typescript: options.typescript ?? true,
    })
  }

  // Initialize git
  if (!options.skipGit) {
    console.log(pc.dim('Initializing git repository...'))
    try {
      execSync('git init', { cwd: projectPath, stdio: 'ignore' })
      execSync('git add -A', { cwd: projectPath, stdio: 'ignore' })
      execSync('git commit -m "Initial commit from create-stripe-app"', {
        cwd: projectPath,
        stdio: 'ignore',
      })
    } catch {
      console.log(pc.yellow('Warning: Failed to initialize git repository'))
    }
  }

  // Install dependencies
  if (!options.skipInstall) {
    console.log(pc.dim(`Installing dependencies with ${packageManager}...`))
    console.log()

    const installCmd = packageManager === 'yarn' ? 'yarn' : `${packageManager} install`

    try {
      execSync(installCmd, { cwd: projectPath, stdio: 'inherit' })
    } catch {
      console.log(pc.yellow('Warning: Failed to install dependencies'))
      console.log(pc.dim(`Run "${installCmd}" manually in ${projectName}`))
    }
  }

  // Print success message
  console.log()
  console.log(pc.green('✓'), 'Project created successfully!')
  console.log()
  console.log('Next steps:')
  console.log()
  console.log(pc.cyan(`  cd ${projectName}`))

  if (options.skipInstall) {
    const installCmd = packageManager === 'yarn' ? 'yarn' : `${packageManager} install`
    console.log(pc.cyan(`  ${installCmd}`))
  }

  console.log(pc.cyan('  cp .env.example .env.local'))
  console.log(pc.dim('  # Add your Stripe keys to .env.local'))
  console.log()

  const devCmd = packageManager === 'npm' ? 'npm run dev' : `${packageManager} dev`
  console.log(pc.cyan(`  ${devCmd}`))
  console.log()

  console.log(pc.dim('Documentation: https://github.com/anthropics/stripe-kit'))
  console.log()
}

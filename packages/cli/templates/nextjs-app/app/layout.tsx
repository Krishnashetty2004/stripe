import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '{{projectName}} - Powered by Stripe Kit',
  description: 'A SaaS application with Stripe payments',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="border-b bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <a href="/" className="text-xl font-bold">
                {{ projectName }}
              </a>
              <div className="flex gap-4">
                <a href="/pricing" className="text-gray-600 hover:text-gray-900">
                  Pricing
                </a>
                <a href="/account" className="text-gray-600 hover:text-gray-900">
                  Account
                </a>
              </div>
            </div>
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  )
}

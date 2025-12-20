/// <reference types="next" />
import { type NextRequest, NextResponse } from 'next/server'

export interface SubscriptionGuardOptions {
  /**
   * Function to get the customer ID from the request
   */
  getCustomerId: (request: NextRequest) => Promise<string | null>

  /**
   * Function to check if the customer has an active subscription
   */
  hasActiveSubscription: (customerId: string) => Promise<boolean>

  /**
   * URL to redirect to if no subscription is found
   */
  redirectUrl: string

  /**
   * Paths that should be protected
   */
  protectedPaths?: string[]

  /**
   * Paths that should be excluded from protection
   */
  excludedPaths?: string[]
}

/**
 * Create a middleware for subscription guards
 */
export function createSubscriptionGuard(options: SubscriptionGuardOptions) {
  return async function subscriptionGuard(request: NextRequest) {
    const { pathname } = request.nextUrl

    // Check if path should be protected
    if (options.protectedPaths) {
      const isProtected = options.protectedPaths.some((path) => pathname.startsWith(path))
      if (!isProtected) {
        return NextResponse.next()
      }
    }

    // Check if path is excluded
    if (options.excludedPaths) {
      const isExcluded = options.excludedPaths.some((path) => pathname.startsWith(path))
      if (isExcluded) {
        return NextResponse.next()
      }
    }

    // Get customer ID
    const customerId = await options.getCustomerId(request)
    if (!customerId) {
      return NextResponse.redirect(new URL(options.redirectUrl, request.url))
    }

    // Check subscription status
    const hasSubscription = await options.hasActiveSubscription(customerId)
    if (!hasSubscription) {
      return NextResponse.redirect(new URL(options.redirectUrl, request.url))
    }

    return NextResponse.next()
  }
}

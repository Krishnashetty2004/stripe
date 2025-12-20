import type { NextFunction, Request, Response } from 'express'

declare module 'express' {
  interface Request {
    rawBody?: string
  }
}

/**
 * Middleware to capture raw body for Stripe webhook signature verification
 */
export function rawBodyMiddleware() {
  return function rawBody(req: Request, _res: Response, next: NextFunction) {
    const chunks: Buffer[] = []

    req.on('data', (chunk: Buffer) => {
      chunks.push(chunk)
    })

    req.on('end', () => {
      req.rawBody = Buffer.concat(chunks).toString('utf8')
      next()
    })

    req.on('error', (error) => {
      next(error)
    })
  }
}

export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'none'

export interface Logger {
  debug(message: string, data?: Record<string, unknown>): void
  info(message: string, data?: Record<string, unknown>): void
  warn(message: string, data?: Record<string, unknown>): void
  error(message: string, data?: Record<string, unknown>): void
}

const LOG_LEVELS: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
  none: 4,
}

export function createLogger(level: LogLevel): Logger {
  const shouldLog = (targetLevel: LogLevel): boolean => {
    return LOG_LEVELS[targetLevel] >= LOG_LEVELS[level]
  }

  const formatMessage = (
    logLevel: string,
    message: string,
    data?: Record<string, unknown>
  ): string => {
    const timestamp = new Date().toISOString()
    const prefix = `[${timestamp}] [stripe-kit] [${logLevel.toUpperCase()}]`

    if (data && Object.keys(data).length > 0) {
      return `${prefix} ${message} ${JSON.stringify(data)}`
    }
    return `${prefix} ${message}`
  }

  return {
    debug(message: string, data?: Record<string, unknown>) {
      if (shouldLog('debug')) {
        console.debug(formatMessage('debug', message, data))
      }
    },
    info(message: string, data?: Record<string, unknown>) {
      if (shouldLog('info')) {
        console.info(formatMessage('info', message, data))
      }
    },
    warn(message: string, data?: Record<string, unknown>) {
      if (shouldLog('warn')) {
        console.warn(formatMessage('warn', message, data))
      }
    },
    error(message: string, data?: Record<string, unknown>) {
      if (shouldLog('error')) {
        console.error(formatMessage('error', message, data))
      }
    },
  }
}

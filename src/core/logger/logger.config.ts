// src/utils/logger.ts
import { createLogger, format, transports } from 'winston';

// Define custom log levels (you can tweak this if needed)
const logLevels = {
  error: 0,
  warn: 1,
  info: 2,
  http: 3,
  debug: 4,
  verbose: 5,
};

// Choose default log level based on environment
const isDev = process.env.NODE_ENV !== 'production';
const level = isDev ? 'debug' : 'info';

// Define log format
const logFormat = format.combine(
  format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  format.colorize({ all: true }),
  format.printf(({ level, message, timestamp, stack }) => {
    return stack
      ? `app:: [${timestamp as string}] ${level}: ${stack as string}`
      : `app:: [${timestamp as string}] ${level}: ${message as string}`;
  }),
);

// Winston logger instance
export const logger = createLogger({
  level,
  levels: logLevels,
  format: logFormat,
  transports: [
    new transports.Console({
      handleExceptions: true,
    })
  ],
  exitOnError: false,
});

// Helper functions (optional shortcut usage)
export const log = {
  error: (msg: string, err?: unknown) =>
    logger.error(
      err instanceof Error ? { message: msg, stack: err.stack } : msg,
    ),
  warn: (msg: string) => logger.warn(msg),
  info: (msg: string) => logger.info(msg),
  http: (msg: string) => logger.log('http', msg),
  debug: (msg: string) => logger.debug(msg),
  verbose: (msg: string) => logger.verbose(msg),
};

import { Injectable } from '@nestjs/common';
import { logger } from './logger.config';

@Injectable()
export class LoggerService {
  private readonly logger = logger;

  log(message: string, context?: string) {
    this.logger.info(`${message}`, { context });
  }

  error(message: string, context?: string) {
    this.logger.error(`${message}`, { context });
  }

  warn(message: string, context?: string) {
    this.logger.warn(`${message}`, { context });
  }

  debug(message: string, context?: string) {
    this.logger.debug(`${message}`, { context });
  }

  verbose(message: string, context?: string) {
    this.logger.verbose(`${message}`, { context });
  }

  http(message: string, context?: string) {
    this.logger.http(`${message}`, { context });
  }
}

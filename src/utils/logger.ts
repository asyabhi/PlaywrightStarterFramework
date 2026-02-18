import * as winston from 'winston';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Logger utility for structured logging throughout the framework
 * Supports console and file logging
 */
export class Logger {
  private logger: winston.Logger;

  constructor(context: string = 'Framework') {
    const logsDir = './logs';
    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir, { recursive: true });
    }

    this.logger = winston.createLogger({
      level: process.env.LOG_LEVEL || 'info',
      format: winston.format.combine(
        winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        winston.format.errors({ stack: true }),
        winston.format.printf(({ level, message, timestamp, stack }) => {
          const log = `${timestamp} [${level.toUpperCase()}] [${context}] ${message}`;
          return stack ? `${log}\n${stack}` : log;
        })
      ),
      transports: [
        // Console transport
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.colorize(),
            winston.format.printf(({ level, message }) => {
              return `${level}: ${message}`;
            })
          ),
        }),
        // File transport
        new winston.transports.File({
          filename: path.join(logsDir, 'test.log'),
          maxsize: 5242880, // 5MB
          maxFiles: 5,
        }),
        // Error file transport
        new winston.transports.File({
          filename: path.join(logsDir, 'error.log'),
          level: 'error',
          maxsize: 5242880,
          maxFiles: 5,
        }),
      ],
    });
  }

  info(message: string): void {
    this.logger.info(message);
  }

  warn(message: string): void {
    this.logger.warn(message);
  }

  error(message: string, error?: Error): void {
    this.logger.error(message, { stack: error?.stack });
  }

  debug(message: string): void {
    this.logger.debug(message);
  }
}

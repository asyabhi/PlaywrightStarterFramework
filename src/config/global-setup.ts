import { Logger } from '@utils/logger';
import { EnvConfig } from '@utils/env';

/**
 * Global setup that runs once before all tests
 */
async function globalSetup() {
  const logger = new Logger('GlobalSetup');

  logger.info('='.repeat(50));
  logger.info('Starting Test Execution');
  logger.info('='.repeat(50));

  // Validate environment
  try {
    EnvConfig.validate();
    logger.info('Environment validation passed');
  } catch (error) {
    logger.error(`Environment validation failed: ${error}`);
    process.exit(1);
  }

  // Print configuration
  logger.info(`Environment: ${EnvConfig.NODE_ENV}`);
  logger.info(`Base URL: ${EnvConfig.BASE_URL}`);
  logger.info(`Browser: ${EnvConfig.BROWSER}`);
  logger.info(`Headless: ${EnvConfig.HEADLESS}`);
  logger.info(`Log Level: ${EnvConfig.LOG_LEVEL}`);

  logger.info('Global setup completed successfully');
}

export default globalSetup;

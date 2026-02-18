import { Logger } from '@utils/logger';

/**
 * Global teardown that runs once after all tests complete
 */
async function globalTeardown() {
  const logger = new Logger('GlobalTeardown');

  logger.info('='.repeat(50));
  logger.info('Test Execution Completed');
  logger.info('='.repeat(50));

  // Additional cleanup or reporting can be added here
  logger.info('Generating test reports...');
  logger.info('Global teardown completed');
}

export default globalTeardown;

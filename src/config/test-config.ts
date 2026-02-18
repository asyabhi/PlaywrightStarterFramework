import { EnvConfig } from '@utils/env';
import { Logger } from '@utils/logger';

/**
 * Test configuration
 * Centralized configuration for all tests
 */
export class TestConfig {
  private logger: Logger = new Logger('TestConfig');

  /**
   * Get all configuration
   */
  getConfig() {
    return {
      baseURL: EnvConfig.BASE_URL,
      apiURL: EnvConfig.API_BASE_URL,
      timeouts: {
        navigation: EnvConfig.NAVIGATION_TIMEOUT,
        action: EnvConfig.ACTION_TIMEOUT,
        wait: EnvConfig.WAIT_TIMEOUT,
      },
      browser: {
        headless: EnvConfig.HEADLESS,
        slowMo: EnvConfig.SLOW_MO,
        type: EnvConfig.BROWSER,
      },
      logging: {
        level: EnvConfig.LOG_LEVEL,
      },
      environment: EnvConfig.NODE_ENV,
      ci: EnvConfig.CI,
    };
  }

  /**
   * Print configuration
   */
  printConfig(): void {
    this.logger.info('Test Configuration:');
    const config = this.getConfig();
    this.logger.info(JSON.stringify(config, null, 2));
  }
}

export const testConfig = new TestConfig();

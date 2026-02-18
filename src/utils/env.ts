import * as dotenv from 'dotenv';

dotenv.config();

/**
 * Environment configuration utility
 * Provides typed access to environment variables
 */
export class EnvConfig {
  static readonly NODE_ENV: string = process.env.NODE_ENV || 'development';
  static readonly CI: boolean = process.env.CI === 'true';

  // Application URLs
  static readonly BASE_URL: string = process.env.BASE_URL || 'https://example.com';
  static readonly API_BASE_URL: string = process.env.API_BASE_URL || 'https://api.example.com';

  // Browser Configuration
  static readonly BROWSER: string = process.env.BROWSER || 'chromium';
  static readonly HEADLESS: boolean = process.env.HEADLESS !== 'false';
  static readonly SLOW_MO: number = parseInt(process.env.SLOW_MO || '0', 10);

  // Test User Credentials
  static readonly TEST_USERNAME: string = process.env.TEST_USERNAME || 'testuser@example.com';
  static readonly TEST_PASSWORD: string = process.env.TEST_PASSWORD || 'TestPassword123!';

  // Logging
  static readonly LOG_LEVEL: string = process.env.LOG_LEVEL || 'info';
  static readonly LOG_FILE: string = process.env.LOG_FILE || './logs/test.log';

  // Paths
  static readonly SCREENSHOT_PATH: string = process.env.SCREENSHOT_PATH || './results/screenshots';
  static readonly VIDEO_PATH: string = process.env.VIDEO_PATH || './results/videos';
  static readonly TRACE_PATH: string = process.env.TRACE_PATH || './results/traces';

  // Timeouts (in milliseconds)
  static readonly NAVIGATION_TIMEOUT: number = parseInt(
    process.env.NAVIGATION_TIMEOUT || '30000',
    10
  );
  static readonly ACTION_TIMEOUT: number = parseInt(process.env.ACTION_TIMEOUT || '30000', 10);
  static readonly WAIT_TIMEOUT: number = parseInt(process.env.WAIT_TIMEOUT || '10000', 10);

  // Server
  static readonly START_SERVER_COMMAND: string =
    process.env.START_SERVER_COMMAND || 'npm run start';

  /**
   * Get all environment variables as an object
   */
  static getAll(): Record<string, string | number | boolean> {
    return {
      NODE_ENV: this.NODE_ENV,
      CI: this.CI,
      BASE_URL: this.BASE_URL,
      API_BASE_URL: this.API_BASE_URL,
      BROWSER: this.BROWSER,
      HEADLESS: this.HEADLESS,
      SLOW_MO: this.SLOW_MO,
      LOG_LEVEL: this.LOG_LEVEL,
      NAVIGATION_TIMEOUT: this.NAVIGATION_TIMEOUT,
      ACTION_TIMEOUT: this.ACTION_TIMEOUT,
      WAIT_TIMEOUT: this.WAIT_TIMEOUT,
    };
  }

  /**
   * Validate that required environment variables are set
   */
  static validate(): void {
    const required = ['BASE_URL'];
    const missing = required.filter((key) => !process.env[key]);

    if (missing.length > 0) {
      throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
    }
  }
}

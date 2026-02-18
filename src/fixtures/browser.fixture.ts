import { test as base } from '@playwright/test';
import { Logger } from '@utils/logger';
import { EnvConfig } from '@utils/env';

/**
 * Browser fixture with custom setup and teardown
 */
const browserFixture = base.extend({
  screenshot: async ({}, use) => {
    const logger = new Logger('BrowserFixture');
    logger.info(`Browser: ${EnvConfig.BROWSER}`);
    logger.info(`Headless: ${EnvConfig.HEADLESS}`);
    logger.info(`Base URL: ${EnvConfig.BASE_URL}`);

    await use(null);

    logger.info('Browser fixture teardown completed');
  },
});

export { browserFixture };

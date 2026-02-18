import { test as base, Browser, BrowserContext, Page } from '@playwright/test';
import { Logger } from '@utils/logger';

/**
 * Custom fixture types
 */
type CustomFixtures = {
  authenticatedPage: typeof authenticatedPage;
};

/**
 * Authenticated page fixture
 * Creates a page with user already logged in
 */
interface AuthenticatedPageFixture {
    authenticatedPage: Page;
}

const authenticatedPage = base.extend<AuthenticatedPageFixture>({
    authenticatedPage: async ({ page }: { page: Page }, use: (page: Page) => Promise<void>) => {
        const logger = new Logger('AuthenticatedPageFixture');
        logger.info('Setting up authenticated page');

        // Navigate to login page
        await page.goto('/login');

        // Perform login
        await page.locator('input[name="username"]').fill(process.env.TEST_USERNAME || 'testuser');
        await page.locator('input[name="password"]').fill(process.env.TEST_PASSWORD || 'password');
        await page.locator('button:has-text("Login")').click();

        // Wait for navigation to dashboard
        await page.waitForURL('**/dashboard');
        logger.info('Authenticated page setup completed');

        // Use the page in tests
        await use(page);

        // Cleanup if needed
        logger.info('Cleaning up authenticated page');
    },
});

export { authenticatedPage };

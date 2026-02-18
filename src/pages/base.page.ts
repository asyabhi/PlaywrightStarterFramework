import { Page, expect } from '@playwright/test';
import { Logger } from '@utils/logger';

/**
 * BasePage class that serves as the parent class for all page objects
 * Provides common functionality like navigation, waits, and logging
 */
export class BasePage {
  protected logger: Logger;

  constructor(protected page: Page) {
    this.logger = new Logger(this.constructor.name);
  }

  /**
   * Navigate to a specific URL or path
   */
  async goto(path: string): Promise<void> {
    this.logger.info(`Navigating to: ${path}`);
    await this.page.goto(path);
  }

  /**
   * Wait for a specific URL
   */
  async waitForURL(urlPattern: string | RegExp): Promise<void> {
    this.logger.info(`Waiting for URL: ${urlPattern}`);
    await this.page.waitForURL(urlPattern);
  }

  /**
   * Wait for page to load completely
   */
  async waitForPageLoad(): Promise<void> {
    this.logger.info('Waiting for page to load');
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get page title
   */
  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  /**
   * Get current URL
   */
  async getCurrentURL(): Promise<string> {
    return this.page.url();
  }

  /**
   * Take a screenshot
   */
  async takeScreenshot(fileName: string): Promise<void> {
    this.logger.info(`Taking screenshot: ${fileName}`);
    await this.page.screenshot({ path: `./results/screenshots/${fileName}.png` });
  }

  /**
   * Wait for element visibility
   */
  async waitForElement(selector: string, timeout: number = 30000): Promise<void> {
    this.logger.info(`Waiting for element: ${selector}`);
    await this.page.locator(selector).waitFor({ state: 'visible', timeout });
  }

  /**
   * Wait for element to be hidden
   */
  async waitForElementHidden(selector: string, timeout: number = 30000): Promise<void> {
    this.logger.info(`Waiting for element to be hidden: ${selector}`);
    await this.page.locator(selector).waitFor({ state: 'hidden', timeout });
  }

  /**
   * Verify element is visible
   */
  async verifyElementVisible(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeVisible();
  }

  /**
   * Verify element is not visible
   */
  async verifyElementNotVisible(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).not.toBeVisible();
  }

  /**
   * Reload page
   */
  async reload(): Promise<void> {
    this.logger.info('Reloading page');
    await this.page.reload();
  }

  /**
   * Go back
   */
  async goBack(): Promise<void> {
    this.logger.info('Going back');
    await this.page.goBack();
  }

  /**
   * Close page
   */
  async close(): Promise<void> {
    this.logger.info('Closing page');
    await this.page.close();
  }
}

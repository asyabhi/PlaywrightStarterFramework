import { Page, expect } from '@playwright/test';
import { Logger } from './logger';

/**
 * Custom assertions for common test validations
 */
export class CustomAssertions {
  private logger: Logger = new Logger('CustomAssertions');

  /**
   * Assert element contains text
   */
  async assertElementContainsText(
    page: Page,
    selector: string,
    expectedText: string
  ): Promise<void> {
    this.logger.info(`Asserting element ${selector} contains text: ${expectedText}`);
    await expect(page.locator(selector)).toContainText(expectedText);
  }

  /**
   * Assert element has exact text
   */
  async assertElementHasText(page: Page, selector: string, expectedText: string): Promise<void> {
    this.logger.info(`Asserting element ${selector} has text: ${expectedText}`);
    await expect(page.locator(selector)).toHaveText(expectedText);
  }

  /**
   * Assert element is enabled
   */
  async assertElementIsEnabled(page: Page, selector: string): Promise<void> {
    this.logger.info(`Asserting element ${selector} is enabled`);
    await expect(page.locator(selector)).toBeEnabled();
  }

  /**
   * Assert element is disabled
   */
  async assertElementIsDisabled(page: Page, selector: string): Promise<void> {
    this.logger.info(`Asserting element ${selector} is disabled`);
    await expect(page.locator(selector)).toBeDisabled();
  }

  /**
   * Assert element is checked
   */
  async assertElementIsChecked(page: Page, selector: string): Promise<void> {
    this.logger.info(`Asserting element ${selector} is checked`);
    await expect(page.locator(selector)).toBeChecked();
  }

  /**
   * Assert element is not checked
   */
  async assertElementIsNotChecked(page: Page, selector: string): Promise<void> {
    this.logger.info(`Asserting element ${selector} is not checked`);
    await expect(page.locator(selector)).not.toBeChecked();
  }

  /**
   * Assert page title
   */
  async assertPageTitle(page: Page, expectedTitle: string): Promise<void> {
    this.logger.info(`Asserting page title: ${expectedTitle}`);
    await expect(page).toHaveTitle(expectedTitle);
  }

  /**
   * Assert page URL
   */
  async assertPageURL(page: Page, urlPattern: string | RegExp): Promise<void> {
    this.logger.info(`Asserting page URL matches: ${urlPattern}`);
    await expect(page).toHaveURL(urlPattern);
  }

  /**
   * Assert element has attribute
   */
  async assertElementHasAttribute(
    page: Page,
    selector: string,
    attribute: string,
    value: string
  ): Promise<void> {
    this.logger.info(`Asserting element ${selector} has attribute ${attribute}=${value}`);
    await expect(page.locator(selector)).toHaveAttribute(attribute, value);
  }

  /**
   * Assert element count
   */
  async assertElementCount(page: Page, selector: string, expectedCount: number): Promise<void> {
    this.logger.info(`Asserting element count for ${selector}: ${expectedCount}`);
    await expect(page.locator(selector)).toHaveCount(expectedCount);
  }

  /**
   * Assert element has CSS class
   */
  async assertElementHasClass(page: Page, selector: string, className: string): Promise<void> {
    this.logger.info(`Asserting element ${selector} has class: ${className}`);
    await expect(page.locator(selector)).toHaveClass(new RegExp(className));
  }

  /**
   * Assert element is hidden
   */
  async assertElementIsHidden(page: Page, selector: string): Promise<void> {
    this.logger.info(`Asserting element ${selector} is hidden`);
    await expect(page.locator(selector)).toBeHidden();
  }

  /**
   * Assert element is editable
   */
  async assertElementIsEditable(page: Page, selector: string): Promise<void> {
    this.logger.info(`Asserting element ${selector} is editable`);
    await expect(page.locator(selector)).toBeEditable();
  }
}

export const customAssertions = new CustomAssertions();

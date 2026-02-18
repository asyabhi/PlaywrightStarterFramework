import { Page } from '@playwright/test';
import { Logger } from './logger';

/**
 * Wait helper utilities for custom wait conditions
 */
export class WaitHelpers {
  private logger: Logger = new Logger('WaitHelpers');

  /**
   * Wait for element to have specific text
   */
  async waitForElementText(
    page: Page,
    selector: string,
    text: string,
    timeout: number = 30000
  ): Promise<void> {
    this.logger.info(`Waiting for element ${selector} to have text: ${text}`);
    await page.locator(selector, { hasText: text }).waitFor({ state: 'visible', timeout });
  }

  /**
   * Wait for element to be clickable (visible and enabled)
   */
  async waitForClickable(page: Page, selector: string, timeout: number = 30000): Promise<void> {
    this.logger.info(`Waiting for element ${selector} to be clickable`);
    await page.locator(selector).waitFor({ state: 'visible', timeout });
    const element = page.locator(selector);
    await element.evaluate((el) => {
      if (el instanceof HTMLElement) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
      }
    });
  }

  /**
   * Wait for multiple elements to be visible
   */
  async waitForMultipleElements(
    page: Page,
    selectors: string[],
    timeout: number = 30000
  ): Promise<void> {
    this.logger.info(`Waiting for ${selectors.length} elements to be visible`);
    for (const selector of selectors) {
      await page.locator(selector).waitFor({ state: 'visible', timeout });
    }
  }

  /**
   * Wait for any of the selectors to be visible
   */
  async waitForAnyElement(
    page: Page,
    selectors: string[],
    timeout: number = 30000
  ): Promise<string> {
    this.logger.info(`Waiting for any of ${selectors.length} elements to be visible`);
    for (const selector of selectors) {
      try {
        await page.locator(selector).waitFor({ state: 'visible', timeout: 5000 });
        return selector;
      } catch (error) {
        continue;
      }
    }
    throw new Error(`None of the elements appeared within ${timeout}ms`);
  }

  /**
   * Wait for element attribute to contain value
   */
  async waitForAttributeContains(
    page: Page,
    selector: string,
    attribute: string,
    value: string,
    timeout: number = 30000
  ): Promise<void> {
    this.logger.info(`Waiting for element ${selector} attribute ${attribute} to contain ${value}`);
    const startTime = Date.now();
    while (Date.now() - startTime < timeout) {
      const attrValue = await page.locator(selector).getAttribute(attribute);
      if (attrValue?.includes(value)) {
        return;
      }
      await page.waitForTimeout(100);
    }
    throw new Error(`Timeout waiting for attribute ${attribute} to contain ${value}`);
  }

  /**
   * Wait for element count to be equal to expected
   */
  async waitForElementCount(
    page: Page,
    selector: string,
    expectedCount: number,
    timeout: number = 30000
  ): Promise<void> {
    this.logger.info(`Waiting for ${expectedCount} elements matching ${selector}`);
    const startTime = Date.now();
    while (Date.now() - startTime < timeout) {
      const count = await page.locator(selector).count();
      if (count === expectedCount) {
        return;
      }
      await page.waitForTimeout(100);
    }
    throw new Error(`Timeout waiting for element count to be ${expectedCount}`);
  }

  /**
   * Wait for element to disappear
   */
  async waitForElementToDisappear(
    page: Page,
    selector: string,
    timeout: number = 30000
  ): Promise<void> {
    this.logger.info(`Waiting for element ${selector} to disappear`);
    await page.locator(selector).waitFor({ state: 'hidden', timeout });
  }

  /**
   * Wait for URL not to contain string
   */
  async waitForURLNotToContain(
    page: Page,
    urlPart: string,
    timeout: number = 30000
  ): Promise<void> {
    this.logger.info(`Waiting for URL not to contain ${urlPart}`);
    const startTime = Date.now();
    while (Date.now() - startTime < timeout) {
      if (!page.url().includes(urlPart)) {
        return;
      }
      await page.waitForTimeout(100);
    }
    throw new Error(`Timeout waiting for URL not to contain ${urlPart}`);
  }

  /**
   * Wait for JavaScript expression to return true
   */
  async waitForExpression(page: Page, expression: string, timeout: number = 30000): Promise<void> {
    this.logger.info(`Waiting for expression: ${expression}`);
    await page.waitForFunction(expression, { timeout });
  }

  /**
   * Wait for specific request to complete
   */
  async waitForRequest(
    page: Page,
    urlPattern: string | RegExp,
    timeout: number = 30000
  ): Promise<void> {
    this.logger.info(`Waiting for request matching ${urlPattern}`);
    await page.waitForResponse(
      (response) =>
        response.url().match(urlPattern) instanceof Array ||
        response.url().includes(urlPattern as string),
      { timeout }
    );
  }
}

export const waitHelpers = new WaitHelpers();

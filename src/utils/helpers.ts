import { Page, expect } from '@playwright/test';
import { Logger } from './logger';

/**
 * Helper functions for common test operations
 */
export class TestHelpers {
  private logger: Logger = new Logger('TestHelpers');

  /**
   * Wait for an element and click it
   */
  async waitAndClick(page: Page, selector: string, timeout: number = 30000): Promise<void> {
    this.logger.info(`Waiting and clicking on: ${selector}`);
    await page.locator(selector).waitFor({ state: 'visible', timeout });
    await page.locator(selector).click();
  }

  /**
   * Fill input field with text
   */
  async fillInput(
    page: Page,
    selector: string,
    text: string,
    timeout: number = 30000
  ): Promise<void> {
    this.logger.info(`Filling input: ${selector}`);
    await page.locator(selector).waitFor({ state: 'visible', timeout });
    await page.locator(selector).fill(text);
  }

  /**
   * Get text content from element
   */
  async getText(page: Page, selector: string): Promise<string> {
    return (await page.locator(selector).textContent()) || '';
  }

  /**
   * Check if element is visible
   */
  async isElementVisible(page: Page, selector: string): Promise<boolean> {
    try {
      return await page.locator(selector).isVisible();
    } catch {
      return false;
    }
  }

  /**
   * Wait for text to appear on page
   */
  async waitForText(page: Page, text: string, timeout: number = 30000): Promise<void> {
    this.logger.info(`Waiting for text: ${text}`);
    await page.getByText(text).waitFor({ state: 'visible', timeout });
  }

  /**
   * Select option from dropdown
   */
  async selectDropdownOption(
    page: Page,
    dropdownSelector: string,
    optionText: string
  ): Promise<void> {
    this.logger.info(`Selecting dropdown option: ${optionText}`);
    await page.locator(dropdownSelector).selectOption({ label: optionText });
  }

  /**
   * Check checkbox
   */
  async checkCheckbox(page: Page, selector: string): Promise<void> {
    this.logger.info(`Checking checkbox: ${selector}`);
    await page.locator(selector).check();
  }

  /**
   * Uncheck checkbox
   */
  async uncheckCheckbox(page: Page, selector: string): Promise<void> {
    this.logger.info(`Unchecking checkbox: ${selector}`);
    await page.locator(selector).uncheck();
  }

  /**
   * Press keyboard key
   */
  async pressKey(page: Page, key: string): Promise<void> {
    this.logger.info(`Pressing key: ${key}`);
    await page.keyboard.press(key);
  }

  /**
   * Wait for network idle
   */
  async waitForNetworkIdle(page: Page, timeout: number = 30000): Promise<void> {
    this.logger.info('Waiting for network idle');
    await page.waitForLoadState('networkidle', { timeout });
  }

  /**
   * Wait for DOM content loaded
   */
  async waitForDOMContentLoaded(page: Page, timeout: number = 30000): Promise<void> {
    this.logger.info('Waiting for DOM content loaded');
    await page.waitForLoadState('domcontentloaded', { timeout });
  }

  /**
   * Get all text from multiple elements
   */
  async getAllText(page: Page, selector: string): Promise<string[]> {
    return await page.locator(selector).allTextContents();
  }

  /**
   * Scroll to element
   */
  async scrollToElement(page: Page, selector: string): Promise<void> {
    this.logger.info(`Scrolling to element: ${selector}`);
    await page.locator(selector).scrollIntoViewIfNeeded();
  }

  /**
   * Get element count
   */
  async getElementCount(page: Page, selector: string): Promise<number> {
    return await page.locator(selector).count();
  }

  /**
   * Clear input field
   */
  async clearInput(page: Page, selector: string): Promise<void> {
    this.logger.info(`Clearing input: ${selector}`);
    await page.locator(selector).clear();
  }

  /**
   * Hover over element
   */
  async hoverElement(page: Page, selector: string): Promise<void> {
    this.logger.info(`Hovering over element: ${selector}`);
    await page.locator(selector).hover();
  }

  /**
   * Right click on element
   */
  async rightClickElement(page: Page, selector: string): Promise<void> {
    this.logger.info(`Right clicking on element: ${selector}`);
    await page.locator(selector).click({ button: 'right' });
  }

  /**
   * Double click on element
   */
  async doubleClickElement(page: Page, selector: string): Promise<void> {
    this.logger.info(`Double clicking on element: ${selector}`);
    await page.locator(selector).dblclick();
  }

  /**
   * Handle alert dialog
   */
  async handleAlert(page: Page, action: 'accept' | 'dismiss' = 'accept'): Promise<string> {
    let alertText = '';
    page.once('dialog', async (dialog) => {
      alertText = dialog.message();
      if (action === 'accept') {
        await dialog.accept();
      } else {
        await dialog.dismiss();
      }
    });
    return alertText;
  }
}

// Export singleton instance
export const testHelpers = new TestHelpers();

import { Page, Locator } from '@playwright/test';
import { Logger } from './logger';

/**
 * Element interaction utilities for common DOM actions
 * Covers clicks, typing, selections, and complex interactions
 */
export class ElementInteractions {
  private logger: Logger = new Logger('ElementInteractions');

  /**
   * Click element with optional force and delay
   */
  async click(
    page: Page,
    selector: string,
    options?: { force?: boolean; delay?: number }
  ): Promise<void> {
    this.logger.info(`Clicking element: ${selector}`);
    await page.locator(selector).click(options);
  }

  /**
   * Click by exact text
   */
  async clickByText(page: Page, text: string, options?: { force?: boolean }): Promise<void> {
    this.logger.info(`Clicking element with text: ${text}`);
    await page.getByText(text, { exact: true }).click(options);
  }

  /**
   * Click by role
   */
  async clickByRole(
    page: Page,
    role: string,
    name: string,
    options?: { force?: boolean }
  ): Promise<void> {
    this.logger.info(`Clicking element with role: ${role}, name: ${name}`);
    await page.getByRole(role as any, { name }).click(options);
  }

  /**
   * Type text into element with optional delay between characters
   */
  async typeText(
    page: Page,
    selector: string,
    text: string,
    options?: { delay?: number; clearFirst?: boolean }
  ): Promise<void> {
    this.logger.info(`Typing into ${selector}: ${text}`);
    const locator = page.locator(selector);

    if (options?.clearFirst) {
      await locator.clear();
    }

    await locator.type(text, { delay: options?.delay || 50 });
  }

  /**
   * Fill input field (instant, no character delay)
   */
  async fill(page: Page, selector: string, text: string): Promise<void> {
    this.logger.info(`Filling input: ${selector}`);
    await page.locator(selector).fill(text);
  }

  /**
   * Fill multiple fields at once
   */
  async fillMultiple(page: Page, fieldMap: Record<string, string>): Promise<void> {
    this.logger.info(`Filling ${Object.keys(fieldMap).length} fields`);
    for (const [selector, value] of Object.entries(fieldMap)) {
      await this.fill(page, selector, value);
    }
  }

  /**
   * Append text to element (preserves existing content)
   */
  async appendText(page: Page, selector: string, text: string): Promise<void> {
    this.logger.info(`Appending text to ${selector}`);
    await page.locator(selector).press('End');
    await page.locator(selector).type(text);
  }

  /**
   * Press key or key combination
   */
  async pressKey(page: Page, key: string, count: number = 1): Promise<void> {
    this.logger.info(`Pressing key: ${key} (${count}x)`);
    for (let i = 0; i < count; i++) {
      await page.keyboard.press(key);
    }
  }

  /**
   * Press key combination
   */
  async pressKeyboardShortcut(page: Page, modifiers: string[], key: string): Promise<void> {
    const keys = [...modifiers, key];
    this.logger.info(`Pressing shortcut: ${keys.join('+')}`);
    await page.keyboard.press(keys.join('+'));
  }

  /**
   * Select option from dropdown by label
   */
  async selectOption(page: Page, selector: string, optionLabel: string): Promise<void> {
    this.logger.info(`Selecting option: ${optionLabel}`);
    await page.locator(selector).selectOption({ label: optionLabel });
  }

  /**
   * Select option from dropdown by value
   */
  async selectOptionByValue(page: Page, selector: string, optionValue: string): Promise<void> {
    this.logger.info(`Selecting option by value: ${optionValue}`);
    await page.locator(selector).selectOption(optionValue);
  }

  /**
   * Select multiple options from multiselect dropdown
   */
  async selectMultipleOptions(page: Page, selector: string, optionLabels: string[]): Promise<void> {
    this.logger.info(`Selecting multiple options: ${optionLabels.join(', ')}`);
    for (const label of optionLabels) {
      await page.locator(selector).selectOption({ label });
    }
  }

  /**
   * Get selected option text
   */
  async getSelectedOption(page: Page, selector: string): Promise<string> {
    const selected = await page.locator(`${selector} option[selected]`).textContent();
    this.logger.info(`Selected option: ${selected}`);
    return selected || '';
  }

  /**
   * Check checkbox
   */
  async check(page: Page, selector: string): Promise<void> {
    this.logger.info(`Checking checkbox: ${selector}`);
    await page.locator(selector).check();
  }

  /**
   * Uncheck checkbox
   */
  async uncheck(page: Page, selector: string): Promise<void> {
    this.logger.info(`Unchecking checkbox: ${selector}`);
    await page.locator(selector).uncheck();
  }

  /**
   * Toggle checkbox state
   */
  async toggleCheckbox(page: Page, selector: string): Promise<boolean> {
    this.logger.info(`Toggling checkbox: ${selector}`);
    const isChecked = await page.locator(selector).isChecked();
    if (isChecked) {
      await this.uncheck(page, selector);
    } else {
      await this.check(page, selector);
    }
    return !isChecked;
  }

  /**
   * Set checkbox to specific state
   */
  async setCheckboxState(page: Page, selector: string, checked: boolean): Promise<void> {
    const isChecked = await page.locator(selector).isChecked();
    if (isChecked !== checked) {
      if (checked) {
        await this.check(page, selector);
      } else {
        await this.uncheck(page, selector);
      }
    }
  }

  /**
   * Click and wait for navigation
   */
  async clickAndWaitForNavigation(page: Page, selector: string): Promise<void> {
    this.logger.info(`Clicking and waiting for navigation: ${selector}`);
    await Promise.all([page.waitForNavigation(), page.locator(selector).click()]);
  }

  /**
   * Hover over element
   */
  async hover(page: Page, selector: string): Promise<void> {
    this.logger.info(`Hovering over: ${selector}`);
    await page.locator(selector).hover();
  }

  /**
   * Hover and then interact with appeared element
   */
  async hoverAndClick(page: Page, hoverSelector: string, clickSelector: string): Promise<void> {
    this.logger.info(`Hovering ${hoverSelector} and clicking ${clickSelector}`);
    await page.locator(hoverSelector).hover();
    await page.locator(clickSelector).click();
  }

  /**
   * Double click element
   */
  async doubleClick(page: Page, selector: string): Promise<void> {
    this.logger.info(`Double clicking: ${selector}`);
    await page.locator(selector).dblclick();
  }

  /**
   * Right click (context menu)
   */
  async rightClick(page: Page, selector: string): Promise<void> {
    this.logger.info(`Right clicking: ${selector}`);
    await page.locator(selector).click({ button: 'right' });
  }

  /**
   * Drag element to another element
   */
  async dragAndDrop(page: Page, sourceSelector: string, targetSelector: string): Promise<void> {
    this.logger.info(`Dragging ${sourceSelector} to ${targetSelector}`);
    await page.locator(sourceSelector).dragTo(page.locator(targetSelector));
  }

  /**
   * Drag by coordinates
   */
  async dragByCoordinates(
    page: Page,
    selector: string,
    fromX: number,
    fromY: number,
    toX: number,
    toY: number
  ): Promise<void> {
    this.logger.info(`Dragging ${selector} from (${fromX},${fromY}) to (${toX},${toY})`);
    await page.locator(selector).dragTo(page.locator('body'), {
      sourcePosition: { x: fromX, y: fromY },
      targetPosition: { x: toX, y: toY },
    });
  }

  /**
   * Focus element
   */
  async focus(page: Page, selector: string): Promise<void> {
    this.logger.info(`Focusing element: ${selector}`);
    await page.locator(selector).focus();
  }

  /**
   * Blur element (remove focus)
   */
  async blur(page: Page, selector: string): Promise<void> {
    this.logger.info(`Blurring element: ${selector}`);
    await page.locator(selector).blur();
  }

  /**
   * Clear input field
   */
  async clear(page: Page, selector: string): Promise<void> {
    this.logger.info(`Clearing input: ${selector}`);
    await page.locator(selector).clear();
  }

  /**
   * Clear and fill (common pattern)
   */
  async clearAndFill(page: Page, selector: string, text: string): Promise<void> {
    this.logger.info(`Clearing and filling: ${selector}`);
    await this.clear(page, selector);
    await this.fill(page, selector, text);
  }

  /**
   * Get element value
   */
  async getValue(page: Page, selector: string): Promise<string> {
    const value = await page.locator(selector).inputValue();
    this.logger.info(`Got value from ${selector}: ${value}`);
    return value;
  }

  /**
   * Get text content
   */
  async getText(page: Page, selector: string): Promise<string> {
    const text = await page.locator(selector).textContent();
    this.logger.info(`Got text from ${selector}: ${text}`);
    return text || '';
  }

  /**
   * Get all text from matching elements
   */
  async getAllText(page: Page, selector: string): Promise<string[]> {
    const texts = await page.locator(selector).allTextContents();
    this.logger.info(`Got ${texts.length} text contents from ${selector}`);
    return texts;
  }

  /**
   * Get attribute value
   */
  async getAttribute(page: Page, selector: string, attribute: string): Promise<string | null> {
    const value = await page.locator(selector).getAttribute(attribute);
    this.logger.info(`Got attribute ${attribute} from ${selector}: ${value}`);
    return value;
  }

  /**
   * Get all attribute values from matching elements
   */
  async getAllAttributes(
    page: Page,
    selector: string,
    attribute: string
  ): Promise<(string | null)[]> {
    const count = await page.locator(selector).count();
    const values = [];
    for (let i = 0; i < count; i++) {
      const value = await page.locator(selector).nth(i).getAttribute(attribute);
      values.push(value);
    }
    return values;
  }

  /**
   * Check if element is enabled
   */
  async isEnabled(page: Page, selector: string): Promise<boolean> {
    const enabled = await page.locator(selector).isEnabled();
    this.logger.info(`Element ${selector} enabled: ${enabled}`);
    return enabled;
  }

  /**
   * Check if element is disabled
   */
  async isDisabled(page: Page, selector: string): Promise<boolean> {
    const disabled = await page.locator(selector).isDisabled();
    this.logger.info(`Element ${selector} disabled: ${disabled}`);
    return disabled;
  }

  /**
   * Check if element is checked
   */
  async isChecked(page: Page, selector: string): Promise<boolean> {
    const checked = await page.locator(selector).isChecked();
    this.logger.info(`Element ${selector} checked: ${checked}`);
    return checked;
  }

  /**
   * Check if element is visible
   */
  async isVisible(page: Page, selector: string): Promise<boolean> {
    try {
      const visible = await page.locator(selector).isVisible();
      this.logger.info(`Element ${selector} visible: ${visible}`);
      return visible;
    } catch {
      return false;
    }
  }

  /**
   * Check if element is hidden
   */
  async isHidden(page: Page, selector: string): Promise<boolean> {
    const hidden = await page.locator(selector).isHidden();
    this.logger.info(`Element ${selector} hidden: ${hidden}`);
    return hidden;
  }

  /**
   * Check if element exists
   */
  async exists(page: Page, selector: string): Promise<boolean> {
    try {
      const count = await page.locator(selector).count();
      this.logger.info(`Element ${selector} exists: ${count > 0}`);
      return count > 0;
    } catch {
      return false;
    }
  }

  /**
   * Get element count
   */
  async getCount(page: Page, selector: string): Promise<number> {
    const count = await page.locator(selector).count();
    this.logger.info(`Element count for ${selector}: ${count}`);
    return count;
  }

  /**
   * Get matching elements as locator array
   */
  async getElements(page: Page, selector: string): Promise<Locator[]> {
    const count = await page.locator(selector).count();
    const locators: Locator[] = [];
    for (let i = 0; i < count; i++) {
      locators.push(page.locator(selector).nth(i));
    }
    this.logger.info(`Retrieved ${locators.length} elements matching ${selector}`);
    return locators;
  }

  /**
   * Click nth matching element
   */
  async clickNth(page: Page, selector: string, index: number): Promise<void> {
    this.logger.info(`Clicking element ${index} of ${selector}`);
    await page.locator(selector).nth(index).click();
  }

  /**
   * Get text from nth matching element
   */
  async getTextNth(page: Page, selector: string, index: number): Promise<string> {
    const text = await page.locator(selector).nth(index).textContent();
    this.logger.info(`Got text from element ${index} of ${selector}: ${text}`);
    return text || '';
  }
}

// Export singleton instance
export const elementInteractions = new ElementInteractions();

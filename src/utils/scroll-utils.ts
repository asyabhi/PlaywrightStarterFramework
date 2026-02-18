import { Page } from '@playwright/test';
import { Logger } from './logger';

/**
 * Scroll and viewport utilities for page navigation and element positioning
 */
export class ScrollUtils {
  private logger: Logger = new Logger('ScrollUtils');

  /**
   * Scroll to element (smooth scroll)
   */
  async scrollToElement(page: Page, selector: string): Promise<void> {
    this.logger.info(`Scrolling to element: ${selector}`);
    await page.locator(selector).scrollIntoViewIfNeeded();
  }

  /**
   * Scroll to element with position (start, center, end)
   */
  async scrollToElementWithPosition(
    page: Page,
    selector: string,
    position: 'start' | 'center' | 'end' = 'center'
  ): Promise<void> {
    this.logger.info(`Scrolling to element ${selector} at ${position}`);
    await page.locator(selector).evaluate((el, pos) => {
      el.scrollIntoView({
        behavior: 'smooth',
        block: pos as ScrollLogicalPosition,
      });
    }, position);
  }

  /**
   * Scroll to top of page
   */
  async scrollToTop(page: Page): Promise<void> {
    this.logger.info('Scrolling to top of page');
    await page.evaluate(() => window.scrollTo(0, 0));
  }

  /**
   * Scroll to bottom of page
   */
  async scrollToBottom(page: Page): Promise<void> {
    this.logger.info('Scrolling to bottom of page');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  /**
   * Scroll by pixel amount
   */
  async scrollBy(page: Page, x: number, y: number): Promise<void> {
    this.logger.info(`Scrolling by (${x}, ${y})`);
    await page.evaluate(([dx, dy]) => window.scrollBy(dx, dy), [x, y]);
  }

  /**
   * Scroll down by pixels
   */
  async scrollDown(page: Page, pixels: number = 500): Promise<void> {
    this.logger.info(`Scrolling down by ${pixels}px`);
    await this.scrollBy(page, 0, pixels);
  }

  /**
   * Scroll up by pixels
   */
  async scrollUp(page: Page, pixels: number = 500): Promise<void> {
    this.logger.info(`Scrolling up by ${pixels}px`);
    await this.scrollBy(page, 0, -pixels);
  }

  /**
   * Scroll right by pixels
   */
  async scrollRight(page: Page, pixels: number = 500): Promise<void> {
    this.logger.info(`Scrolling right by ${pixels}px`);
    await this.scrollBy(page, pixels, 0);
  }

  /**
   * Scroll left by pixels
   */
  async scrollLeft(page: Page, pixels: number = 500): Promise<void> {
    this.logger.info(`Scrolling left by ${pixels}px`);
    await this.scrollBy(page, -pixels, 0);
  }

  /**
   * Scroll to specific coordinates
   */
  async scrollTo(page: Page, x: number, y: number): Promise<void> {
    this.logger.info(`Scrolling to (${x}, ${y})`);
    await page.evaluate(([coordX, coordY]) => window.scrollTo(coordX, coordY), [x, y]);
  }

  /**
   * Get current scroll position
   */
  async getScrollPosition(page: Page): Promise<{ x: number; y: number }> {
    const position = await page.evaluate(() => ({
      x: window.scrollX,
      y: window.scrollY,
    }));
    this.logger.info(`Current scroll position: (${position.x}, ${position.y})`);
    return position;
  }

  /**
   * Get scroll height
   */
  async getScrollHeight(page: Page): Promise<number> {
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    this.logger.info(`Page scroll height: ${height}px`);
    return height;
  }

  /**
   * Get viewport height
   */
  async getViewportHeight(page: Page): Promise<number | null> {
    const size = page.viewportSize();
    this.logger.info(`Viewport height: ${size?.height}px`);
    return size?.height || null;
  }

  /**
   * Check if element is in viewport
   */
  async isElementInViewport(page: Page, selector: string): Promise<boolean> {
    const isVisible = await page.evaluate((sel) => {
      const element = document.querySelector(sel);
      if (!element) return false;

      const rect = element.getBoundingClientRect();
      return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= window.innerHeight &&
        rect.right <= window.innerWidth
      );
    }, selector);

    this.logger.info(`Element ${selector} in viewport: ${isVisible}`);
    return isVisible;
  }

  /**
   * Scroll until element is in viewport
   */
  async scrollUntilElementInViewport(page: Page, selector: string): Promise<void> {
    this.logger.info(`Scrolling until ${selector} is in viewport`);
    let inViewport = await this.isElementInViewport(page, selector);
    let attempts = 0;
    const maxAttempts = 10;

    while (!inViewport && attempts < maxAttempts) {
      await this.scrollDown(page, 300);
      inViewport = await this.isElementInViewport(page, selector);
      attempts++;
    }

    if (!inViewport) {
      this.logger.warn(`Element ${selector} could not be scrolled into viewport`);
    }
  }

  /**
   * Get element position relative to viewport
   */
  async getElementViewportPosition(
    page: Page,
    selector: string
  ): Promise<{ top: number; left: number; bottom: number; right: number } | null> {
    const position = await page.evaluate((sel) => {
      const element = document.querySelector(sel);
      if (!element) return null;

      const rect = element.getBoundingClientRect();
      return {
        top: rect.top,
        left: rect.left,
        bottom: rect.bottom,
        right: rect.right,
      };
    }, selector);

    this.logger.info(`Element ${selector} viewport position:`, position);
    return position;
  }

  /**
   * Check if user has scrolled
   */
  async hasScrolled(page: Page): Promise<boolean> {
    const scrolled = await page.evaluate(() => window.scrollY > 0);
    this.logger.info(`Page scrolled: ${scrolled}`);
    return scrolled;
  }

  /**
   * Scroll within specific container
   */
  async scrollContainer(page: Page, containerSelector: string, pixels: number): Promise<void> {
    this.logger.info(`Scrolling container ${containerSelector} by ${pixels}px`);
    await page.evaluate(
      ([sel, px]) => {
        const container = document.querySelector(sel);
        if (container) {
          container.scrollTop += px;
        }
      },
      [containerSelector, pixels]
    );
  }

  /**
   * Get container scroll position
   */
  async getContainerScrollPosition(page: Page, containerSelector: string): Promise<number> {
    const position = await page.evaluate((sel) => {
      const container = document.querySelector(sel);
      return container ? container.scrollTop : 0;
    }, containerSelector);

    this.logger.info(`Container ${containerSelector} scroll position: ${position}`);
    return position;
  }

  /**
   * Scroll to reveal element below another element
   */
  async scrollToRevealBelow(page: Page, belowSelector: string): Promise<void> {
    this.logger.info(`Scrolling to reveal element below ${belowSelector}`);
    const position = await page.evaluate((sel) => {
      const element = document.querySelector(sel);
      if (!element) return null;
      const rect = element.getBoundingClientRect();
      return window.scrollY + rect.bottom;
    }, belowSelector);

    if (position !== null) {
      await this.scrollTo(page, 0, position + 100);
    }
  }

  /**
   * Smooth scroll with custom duration
   */
  async smoothScroll(page: Page, x: number, y: number, durationMs: number = 1000): Promise<void> {
    this.logger.info(`Smooth scrolling to (${x}, ${y}) over ${durationMs}ms`);
    await page.evaluate(
      ([coordX, coordY, duration]) => {
        const start = {
          x: window.scrollX,
          y: window.scrollY,
        };
        const startTime = performance.now();

        const animate = (currentTime: number) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);

          window.scrollTo(
            start.x + (coordX - start.x) * progress,
            start.y + (coordY - start.y) * progress
          );

          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        };

        requestAnimationFrame(animate);
      },
      [x, y, durationMs]
    );

    await page.waitForTimeout(durationMs + 100);
  }
}

// Export singleton instance
export const scrollUtils = new ScrollUtils();

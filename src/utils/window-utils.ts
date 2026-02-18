import { Page, BrowserContext, Browser } from '@playwright/test';
import { Logger } from './logger';

/**
 * Window and tab management utilities for handling multiple browser windows/tabs
 */
export class WindowUtils {
  private logger: Logger = new Logger('WindowUtils');

  /**
   * Get current page URL
   */
  async getCurrentUrl(page: Page): Promise<string> {
    const url = page.url();
    this.logger.info(`Current URL: ${url}`);
    return url;
  }

  /**
   * Get page title
   */
  async getPageTitle(page: Page): Promise<string> {
    const title = await page.title();
    this.logger.info(`Page title: ${title}`);
    return title;
  }

  /**
   * Open new tab/page in same browser context
   */
  async openNewTab(context: BrowserContext): Promise<Page> {
    this.logger.info('Opening new tab');
    const newPage = await context.newPage();
    return newPage;
  }

  /**
   * Get all pages in context
   */
  async getAllPages(context: BrowserContext): Promise<Page[]> {
    const pages = context.pages();
    this.logger.info(`Found ${pages.length} pages in context`);
    return pages;
  }

  /**
   * Get page count
   */
  async getPageCount(context: BrowserContext): Promise<number> {
    const count = context.pages().length;
    this.logger.info(`Page count: ${count}`);
    return count;
  }

  /**
   * Switch to page by index
   */
  async switchToPageByIndex(context: BrowserContext, index: number): Promise<Page> {
    const pages = context.pages();
    if (index >= pages.length) {
      throw new Error(`Page index ${index} out of range. Total pages: ${pages.length}`);
    }
    this.logger.info(`Switching to page at index: ${index}`);
    return pages[index];
  }

  /**
   * Switch to page by URL pattern
   */
  async switchToPageByUrl(context: BrowserContext, urlPattern: string): Promise<Page | null> {
    const pages = context.pages();
    for (const page of pages) {
      if (page.url().includes(urlPattern)) {
        this.logger.info(`Switched to page with URL: ${page.url()}`);
        return page;
      }
    }
    this.logger.warn(`No page found with URL pattern: ${urlPattern}`);
    return null;
  }

  /**
   * Switch to page by title pattern
   */
  async switchToPageByTitle(context: BrowserContext, titlePattern: string): Promise<Page | null> {
    const pages = context.pages();
    for (const page of pages) {
      const title = await page.title();
      if (title.includes(titlePattern)) {
        this.logger.info(`Switched to page with title: ${title}`);
        return page;
      }
    }
    this.logger.warn(`No page found with title pattern: ${titlePattern}`);
    return null;
  }

  /**
   * Close specific page/tab
   */
  async closePage(page: Page): Promise<void> {
    this.logger.info(`Closing page: ${page.url()}`);
    await page.close();
  }

  /**
   * Close all pages except one
   */
  async closeAllButOne(context: BrowserContext, keepPage: Page): Promise<void> {
    const pages = context.pages();
    this.logger.info(`Closing ${pages.length - 1} pages, keeping one`);

    for (const page of pages) {
      if (page !== keepPage) {
        await page.close();
      }
    }
  }

  /**
   * Close all other pages
   */
  async closeOtherPages(currentPage: Page): Promise<void> {
    const context = currentPage.context();
    const pages = context.pages();
    this.logger.info(`Closing ${pages.length - 1} other pages`);

    for (const page of pages) {
      if (page !== currentPage) {
        await page.close();
      }
    }
  }

  /**
   * Wait for new page/tab to open
   */
  async waitForNewPage(context: BrowserContext, timeoutMs: number = 30000): Promise<Page> {
    this.logger.info('Waiting for new page to open');
    const newPagePromise = context.waitForEvent('page');
    const newPage = await newPagePromise;
    return newPage;
  }

  /**
   * Open new page and wait for it
   */
  async openNewPageAndWait(
    context: BrowserContext,
    actionPage: Page,
    action: () => Promise<void>
  ): Promise<Page> {
    this.logger.info('Opening new page and waiting for it');
    const newPagePromise = context.waitForEvent('page');
    await action();
    const newPage = await newPagePromise;
    return newPage;
  }

  /**
   * Switch between pages by array index
   */
  async switchBetweenPages(context: BrowserContext, index1: number, index2: number): Promise<void> {
    const pages = context.pages();
    if (index1 >= pages.length || index2 >= pages.length) {
      throw new Error(`Page indices out of range. Total pages: ${pages.length}`);
    }
    this.logger.info(`Switching between page ${index1} and page ${index2}`);
    // Pages are already available, just use them as needed
  }

  /**
   * Get all page URLs
   */
  async getAllPageUrls(context: BrowserContext): Promise<string[]> {
    const pages = context.pages();
    const urls = pages.map((p) => p.url());
    this.logger.info(`Page URLs: ${urls.join(', ')}`);
    return urls;
  }

  /**
   * Get all page titles
   */
  async getAllPageTitles(context: BrowserContext): Promise<string[]> {
    const pages = context.pages();
    const titles = await Promise.all(pages.map((p) => p.title()));
    this.logger.info(`Page titles: ${titles.join(', ')}`);
    return titles;
  }

  /**
   * Check if page URL matches pattern
   */
  async isPageUrl(page: Page, urlPattern: string): Promise<boolean> {
    const matches = page.url().includes(urlPattern);
    this.logger.info(`Page URL matches ${urlPattern}: ${matches}`);
    return matches;
  }

  /**
   * Resize window
   */
  async resizeWindow(page: Page, width: number, height: number): Promise<void> {
    this.logger.info(`Resizing window to ${width}x${height}`);
    await page.setViewportSize({ width, height });
  }

  /**
   * Get window size
   */
  async getWindowSize(page: Page): Promise<{ width: number; height: number } | null> {
    const size = page.viewportSize();
    this.logger.info(`Window size: ${size?.width}x${size?.height}`);
    return size;
  }

  /**
   * Maximize window (approximate)
   */
  async maximizeWindow(page: Page): Promise<void> {
    this.logger.info('Maximizing window');
    // Playwright doesn't have native maximize, but we can set to a large size
    await page.setViewportSize({ width: 1920, height: 1080 });
  }

  /**
   * Set mobile viewport
   */
  async setMobileViewport(page: Page): Promise<void> {
    this.logger.info('Setting mobile viewport');
    await page.setViewportSize({ width: 375, height: 812 });
  }

  /**
   * Set tablet viewport
   */
  async setTabletViewport(page: Page): Promise<void> {
    this.logger.info('Setting tablet viewport');
    await page.setViewportSize({ width: 768, height: 1024 });
  }

  /**
   * Set desktop viewport
   */
  async setDesktopViewport(page: Page): Promise<void> {
    this.logger.info('Setting desktop viewport');
    await page.setViewportSize({ width: 1920, height: 1080 });
  }
}

// Export singleton instance
export const windowUtils = new WindowUtils();

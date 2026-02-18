import { Page, BrowserContext } from '@playwright/test';
import { Logger } from './logger';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Screenshot and visual utilities for capturing and managing screenshots
 */
export class ScreenshotUtils {
  private logger: Logger = new Logger('ScreenshotUtils');
  private screenshotDir: string = './results/screenshots';

  constructor(screenshotDirectory?: string) {
    if (screenshotDirectory) {
      this.screenshotDir = screenshotDirectory;
    }
    this.ensureDirectory();
  }

  /**
   * Ensure screenshot directory exists
   */
  private ensureDirectory(): void {
    if (!fs.existsSync(this.screenshotDir)) {
      fs.mkdirSync(this.screenshotDir, { recursive: true });
      this.logger.info(`Created screenshot directory: ${this.screenshotDir}`);
    }
  }

  /**
   * Take screenshot of entire page
   */
  async takePageScreenshot(page: Page, fileName: string): Promise<string> {
    this.ensureDirectory();
    const filePath = path.join(this.screenshotDir, `${fileName}.png`);
    this.logger.info(`Taking full page screenshot: ${filePath}`);
    await page.screenshot({ path: filePath, fullPage: true });
    return filePath;
  }

  /**
   * Take screenshot of viewport only
   */
  async takeViewportScreenshot(page: Page, fileName: string): Promise<string> {
    this.ensureDirectory();
    const filePath = path.join(this.screenshotDir, `${fileName}.png`);
    this.logger.info(`Taking viewport screenshot: ${filePath}`);
    await page.screenshot({ path: filePath, fullPage: false });
    return filePath;
  }

  /**
   * Take screenshot of specific element
   */
  async takeElementScreenshot(page: Page, selector: string, fileName: string): Promise<string> {
    this.ensureDirectory();
    const filePath = path.join(this.screenshotDir, `${fileName}.png`);
    this.logger.info(`Taking element screenshot: ${filePath}`);
    await page.locator(selector).screenshot({ path: filePath });
    return filePath;
  }

  /**
   * Take screenshot with timestamp
   */
  async takeTimestampedScreenshot(page: Page, prefix: string = 'screenshot'): Promise<string> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const fileName = `${prefix}_${timestamp}`;
    this.logger.info(`Taking timestamped screenshot: ${fileName}`);
    return this.takePageScreenshot(page, fileName);
  }

  /**
   * Take screenshot on failure (auto-prefixed with 'failed_')
   */
  async takeFailureScreenshot(page: Page, testName: string): Promise<string> {
    const fileName = `failed_${testName}_${Date.now()}`;
    this.logger.error(`Taking failure screenshot: ${fileName}`);
    return this.takePageScreenshot(page, fileName);
  }

  /**
   * Take screenshot with description
   */
  async takeDescriptiveScreenshot(page: Page, description: string): Promise<string> {
    const sanitized = description.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    this.logger.info(`Taking screenshot: ${description}`);
    return this.takePageScreenshot(page, sanitized);
  }

  /**
   * Compare screenshot with baseline (requires image comparison library)
   * This is a placeholder for integration with image comparison tools
   */
  async compareWithBaseline(
    page: Page,
    fileName: string,
    sensitivity: number = 0.5
  ): Promise<{ pass: boolean; diff: number }> {
    this.logger.info(`Comparing screenshot ${fileName} with sensitivity ${sensitivity}`);
    const screenshotPath = await this.takePageScreenshot(page, `${fileName}_current`);
    const baselinePath = path.join(this.screenshotDir, `${fileName}_baseline.png`);

    if (!fs.existsSync(baselinePath)) {
      this.logger.warn(`Baseline not found: ${baselinePath}`);
      return { pass: false, diff: 100 };
    }

    // Placeholder logic - integrate with actual image comparison library
    return { pass: true, diff: 0 };
  }

  /**
   * Save baseline screenshot
   */
  async saveBaseline(page: Page, fileName: string): Promise<string> {
    this.ensureDirectory();
    const filePath = path.join(this.screenshotDir, `${fileName}_baseline.png`);
    this.logger.info(`Saving baseline screenshot: ${filePath}`);
    await page.screenshot({ path: filePath, fullPage: true });
    return filePath;
  }

  /**
   * Get all screenshots in directory
   */
  getScreenshots(): string[] {
    if (!fs.existsSync(this.screenshotDir)) {
      return [];
    }
    const files = fs.readdirSync(this.screenshotDir).filter((file) => file.endsWith('.png'));
    this.logger.info(`Found ${files.length} screenshots`);
    return files;
  }

  /**
   * Delete screenshot
   */
  deleteScreenshot(fileName: string): boolean {
    const filePath = path.join(this.screenshotDir, fileName);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      this.logger.info(`Deleted screenshot: ${fileName}`);
      return true;
    }
    return false;
  }

  /**
   * Clear all screenshots
   */
  clearScreenshots(): void {
    if (fs.existsSync(this.screenshotDir)) {
      const files = fs.readdirSync(this.screenshotDir);
      for (const file of files) {
        fs.unlinkSync(path.join(this.screenshotDir, file));
      }
      this.logger.info('Cleared all screenshots');
    }
  }

  /**
   * Take screenshot of multiple elements
   */
  async takeMultipleElementScreenshots(
    page: Page,
    selectors: Record<string, string>
  ): Promise<Record<string, string>> {
    const results: Record<string, string> = {};
    this.logger.info(`Taking screenshots of ${Object.keys(selectors).length} elements`);

    for (const [name, selector] of Object.entries(selectors)) {
      try {
        results[name] = await this.takeElementScreenshot(page, selector, name);
      } catch (error) {
        this.logger.error(`Failed to screenshot ${name}`, error as Error);
        results[name] = '';
      }
    }

    return results;
  }

  /**
   * Take sequential screenshots during animation/transition
   */
  async captureSequence(
    page: Page,
    prefix: string,
    frames: number = 5,
    delayMs: number = 200
  ): Promise<string[]> {
    const filePaths: string[] = [];
    this.logger.info(`Capturing ${frames} frames with ${delayMs}ms delay`);

    for (let i = 0; i < frames; i++) {
      const fileName = `${prefix}_frame_${i + 1}`;
      const filePath = await this.takePageScreenshot(page, fileName);
      filePaths.push(filePath);

      if (i < frames - 1) {
        await page.waitForTimeout(delayMs);
      }
    }

    return filePaths;
  }
}

// Export singleton instance
export const screenshotUtils = new ScreenshotUtils();

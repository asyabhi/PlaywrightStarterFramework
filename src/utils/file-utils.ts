import { Page } from '@playwright/test';
import { Logger } from './logger';
import * as fs from 'fs';
import * as path from 'path';

/**
 * File upload and download utilities
 */
export class FileUtils {
  private logger: Logger = new Logger('FileUtils');
  private downloadDir: string = './results/downloads';

  constructor(downloadDirectory?: string) {
    if (downloadDirectory) {
      this.downloadDir = downloadDirectory;
    }
    this.ensureDirectory();
  }

  /**
   * Ensure download directory exists
   */
  private ensureDirectory(): void {
    if (!fs.existsSync(this.downloadDir)) {
      fs.mkdirSync(this.downloadDir, { recursive: true });
      this.logger.info(`Created download directory: ${this.downloadDir}`);
    }
  }

  /**
   * Upload file via file input
   */
  async uploadFile(page: Page, inputSelector: string, filePath: string): Promise<void> {
    if (!fs.existsSync(filePath)) {
      throw new Error(`File not found: ${filePath}`);
    }

    this.logger.info(`Uploading file: ${filePath}`);
    await page.locator(inputSelector).setInputFiles(filePath);
  }

  /**
   * Upload multiple files
   */
  async uploadMultipleFiles(page: Page, inputSelector: string, filePaths: string[]): Promise<void> {
    this.logger.info(`Uploading ${filePaths.length} files`);

    // Validate all files exist
    for (const filePath of filePaths) {
      if (!fs.existsSync(filePath)) {
        throw new Error(`File not found: ${filePath}`);
      }
    }

    await page.locator(inputSelector).setInputFiles(filePaths);
  }

  /**
   * Upload file and trigger change
   */
  async uploadFileWithTrigger(page: Page, inputSelector: string, filePath: string): Promise<void> {
    this.logger.info(`Uploading file with trigger: ${filePath}`);
    await page.locator(inputSelector).setInputFiles(filePath);
    await page.locator(inputSelector).dispatchEvent('change');
  }

  /**
   * Wait for download and save
   */
  async waitForDownload(page: Page, action: () => Promise<void>): Promise<string> {
    this.logger.info('Waiting for download');
    this.ensureDirectory();

    const downloadPromise = page.context().waitForEvent('download');
    await action();
    const download = await downloadPromise;

    const fileName = download.suggestedFilename();
    const savePath = path.join(this.downloadDir, fileName);

    await download.saveAs(savePath);
    this.logger.info(`Download saved: ${savePath}`);

    return savePath;
  }

  /**
   * Download file by clicking link
   */
  async downloadByClickingLink(page: Page, linkSelector: string): Promise<string> {
    this.logger.info(`Downloading by clicking link: ${linkSelector}`);

    return this.waitForDownload(page, async () => {
      await page.locator(linkSelector).click();
    });
  }

  /**
   * Download file by URL
   */
  async downloadByUrl(page: Page, url: string): Promise<string> {
    this.logger.info(`Downloading from URL: ${url}`);

    return this.waitForDownload(page, async () => {
      await page.goto(url);
    });
  }

  /**
   * Get downloaded files from directory
   */
  async getDownloadedFiles(): Promise<string[]> {
    if (!fs.existsSync(this.downloadDir)) {
      return [];
    }

    const files = fs.readdirSync(this.downloadDir);
    this.logger.info(`Found ${files.length} downloaded files`);
    return files;
  }

  /**
   * Get latest downloaded file
   */
  async getLatestDownloadedFile(): Promise<string | null> {
    const files = this.getDownloadedFiles();
    if (files.length === 0) {
      return null;
    }

    const fileStats = files.map((file) => {
      const filePath = path.join(this.downloadDir, file);
      return {
        name: file,
        time: fs.statSync(filePath).mtime.getTime(),
      };
    });

    const latest = fileStats.sort((a, b) => b.time - a.time)[0];
    this.logger.info(`Latest downloaded file: ${latest.name}`);
    return latest.name;
  }

  /**
   * Clear downloaded files
   */
  async clearDownloadedFiles(): Promise<void> {
    if (!fs.existsSync(this.downloadDir)) {
      return;
    }

    const files = fs.readdirSync(this.downloadDir);
    for (const file of files) {
      const filePath = path.join(this.downloadDir, file);
      fs.unlinkSync(filePath);
    }

    this.logger.info(`Cleared ${files.length} downloaded files`);
  }

  /**
   * Delete downloaded file
   */
  async deleteDownloadedFile(fileName: string): Promise<boolean> {
    const filePath = path.join(this.downloadDir, fileName);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      this.logger.info(`Deleted downloaded file: ${fileName}`);
      return true;
    }

    return false;
  }

  /**
   * Check if file was downloaded
   */
  async isFileDownloaded(fileName: string): Promise<boolean> {
    const filePath = path.join(this.downloadDir, fileName);
    const exists = fs.existsSync(filePath);
    this.logger.info(`File ${fileName} downloaded: ${exists}`);
    return exists;
  }

  /**
   * Wait for file to be downloaded
   */
  async waitForFileDownload(fileName: string, timeoutMs: number = 30000): Promise<boolean> {
    this.logger.info(`Waiting for file download: ${fileName}`);

    const startTime = Date.now();
    while (Date.now() - startTime < timeoutMs) {
      if (await this.isFileDownloaded(fileName)) {
        return true;
      }
      await new Promise((resolve) => setTimeout(resolve, 500));
    }

    return false;
  }

  /**
   * Get file size
   */
  async getFileSize(fileName: string): Promise<number> {
    const filePath = path.join(this.downloadDir, fileName);

    if (!fs.existsSync(filePath)) {
      throw new Error(`File not found: ${filePath}`);
    }

    const size = fs.statSync(filePath).size;
    this.logger.info(`File ${fileName} size: ${size} bytes`);
    return size;
  }

  /**
   * Read file content as text
   */
  async readFileAsText(fileName: string): Promise<string> {
    const filePath = path.join(this.downloadDir, fileName);

    if (!fs.existsSync(filePath)) {
      throw new Error(`File not found: ${filePath}`);
    }

    const content = fs.readFileSync(filePath, 'utf-8');
    this.logger.info(`Read file content: ${fileName}`);
    return content;
  }

  /**
   * Read file content as JSON
   */
  async readFileAsJson(fileName: string): Promise<any> {
    const content = await this.readFileAsText(fileName);
    const json = JSON.parse(content);
    this.logger.info(`Read JSON file: ${fileName}`);
    return json;
  }

  /**
   * Create test file
   */
  async createTestFile(fileName: string, content: string, directory?: string): Promise<string> {
    const saveDir = directory || this.downloadDir;

    if (!fs.existsSync(saveDir)) {
      fs.mkdirSync(saveDir, { recursive: true });
    }

    const filePath = path.join(saveDir, fileName);
    fs.writeFileSync(filePath, content);
    this.logger.info(`Created test file: ${filePath}`);
    return filePath;
  }

  /**
   * Create test CSV file
   */
  async createTestCsvFile(fileName: string, rows: string[][], directory?: string): Promise<string> {
    const content = rows.map((row) => row.join(',')).join('\n');
    return this.createTestFile(fileName, content, directory);
  }

  /**
   * Verify file content contains text
   */
  async verifyFileContains(fileName: string, text: string): Promise<boolean> {
    const content = await this.readFileAsText(fileName);
    const contains = content.includes(text);
    this.logger.info(`File ${fileName} contains "${text}": ${contains}`);
    return contains;
  }

  /**
   * Get all files with extension
   */
  async getFilesWithExtension(extension: string): Promise<string[]> {
    const files = this.getDownloadedFiles();
    const filtered = files.filter((f) => f.endsWith(extension));
    this.logger.info(`Found ${filtered.length} files with extension ${extension}`);
    return filtered;
  }
}

// Export singleton instance
export const fileUtils = new FileUtils();

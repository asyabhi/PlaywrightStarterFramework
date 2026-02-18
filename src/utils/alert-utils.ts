import { Page, Dialog } from '@playwright/test';
import { Logger } from './logger';

/**
 * Alert and dialog handling utilities
 */
export class AlertUtils {
  private logger: Logger = new Logger('AlertUtils');

  /**
   * Wait for and accept alert
   */
  async acceptAlert(page: Page): Promise<string> {
    this.logger.info('Waiting for alert and accepting');
    let alertMessage = '';

    page.once('dialog', async (dialog: Dialog) => {
      alertMessage = dialog.message();
      this.logger.info(`Alert message: ${alertMessage}`);
      await dialog.accept();
    });

    return alertMessage;
  }

  /**
   * Wait for and dismiss alert
   */
  async dismissAlert(page: Page): Promise<string> {
    this.logger.info('Waiting for alert and dismissing');
    let alertMessage = '';

    page.once('dialog', async (dialog: Dialog) => {
      alertMessage = dialog.message();
      this.logger.info(`Alert message: ${alertMessage}`);
      await dialog.dismiss();
    });

    return alertMessage;
  }

  /**
   * Handle alert with custom action
   */
  async handleAlert(page: Page, action: 'accept' | 'dismiss' = 'accept'): Promise<string> {
    this.logger.info(`Handling alert with action: ${action}`);

    if (action === 'accept') {
      return this.acceptAlert(page);
    } else {
      return this.dismissAlert(page);
    }
  }

  /**
   * Type text in prompt dialog
   */
  async handlePrompt(page: Page, inputText: string): Promise<void> {
    this.logger.info(`Handling prompt with input: ${inputText}`);

    page.once('dialog', async (dialog: Dialog) => {
      if (dialog.type() === 'prompt') {
        await dialog.accept(inputText);
      } else {
        await dialog.accept();
      }
    });
  }

  /**
   * Handle alert and get message
   */
  async getAlertMessage(page: Page): Promise<string> {
    return new Promise((resolve) => {
      page.once('dialog', async (dialog: Dialog) => {
        const message = dialog.message();
        this.logger.info(`Got alert message: ${message}`);
        await dialog.accept();
        resolve(message);
      });
    });
  }

  /**
   * Check if alert is present
   */
  async isAlertPresent(page: Page, timeoutMs: number = 3000): Promise<boolean> {
    let alertPresent = false;
    let timeoutHandle: NodeJS.Timeout | null = null;

    const dialogHandler = async (dialog: Dialog) => {
      alertPresent = true;
      await dialog.accept();
    };

    page.once('dialog', dialogHandler);

    timeoutHandle = setTimeout(() => {
      page.removeListener('dialog', dialogHandler);
    }, timeoutMs);

    await page.waitForTimeout(timeoutMs);
    if (timeoutHandle) clearTimeout(timeoutHandle);

    this.logger.info(`Alert present: ${alertPresent}`);
    return alertPresent;
  }

  /**
   * Handle multiple alerts in sequence
   */
  async handleMultipleAlerts(
    page: Page,
    count: number = 2,
    action: 'accept' | 'dismiss' = 'accept'
  ): Promise<string[]> {
    this.logger.info(`Handling ${count} alerts with action: ${action}`);
    const messages: string[] = [];

    for (let i = 0; i < count; i++) {
      const message = await new Promise<string>((resolve) => {
        page.once('dialog', async (dialog: Dialog) => {
          const msg = dialog.message();
          messages.push(msg);
          this.logger.info(`Alert ${i + 1} message: ${msg}`);

          if (action === 'accept') {
            await dialog.accept();
          } else {
            await dialog.dismiss();
          }

          resolve(msg);
        });
      });
    }

    return messages;
  }

  /**
   * Get and dismiss alert
   */
  async dismissAlertGetMessage(page: Page): Promise<string> {
    this.logger.info('Getting alert message and dismissing');
    let message = '';

    page.once('dialog', async (dialog: Dialog) => {
      message = dialog.message();
      await dialog.dismiss();
    });

    await page.waitForTimeout(500);
    return message;
  }

  /**
   * Check if dialog type is alert
   */
  async isAlertType(page: Page): Promise<boolean> {
    let isAlert = false;

    page.once('dialog', async (dialog: Dialog) => {
      isAlert = dialog.type() === 'alert';
      await dialog.accept();
    });

    try {
      await page.waitForTimeout(2000);
    } catch {
      // Timeout is expected if no dialog appears
    }

    return isAlert;
  }

  /**
   * Check if dialog type is confirm
   */
  async isConfirmType(page: Page): Promise<boolean> {
    let isConfirm = false;

    page.once('dialog', async (dialog: Dialog) => {
      isConfirm = dialog.type() === 'confirm';
      await dialog.accept();
    });

    try {
      await page.waitForTimeout(2000);
    } catch {
      // Timeout is expected if no dialog appears
    }

    return isConfirm;
  }

  /**
   * Check if dialog type is prompt
   */
  async isPromptType(page: Page): Promise<boolean> {
    let isPrompt = false;

    page.once('dialog', async (dialog: Dialog) => {
      isPrompt = dialog.type() === 'prompt';
      await dialog.accept();
    });

    try {
      await page.waitForTimeout(2000);
    } catch {
      // Timeout is expected if no dialog appears
    }

    return isPrompt;
  }
}

// Export singleton instance
export const alertUtils = new AlertUtils();

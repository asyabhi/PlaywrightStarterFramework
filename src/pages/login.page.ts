import { BasePage } from './base.page';

/**
 * Login Page Object
 * Contains selectors and methods specific to the login page
 */
export class LoginPage extends BasePage {
  // Locators
  private readonly usernameInput = this.page.locator('input[name="username"]');
  private readonly passwordInput = this.page.locator('input[name="password"]');
  private readonly loginButton = this.page.locator('button:has-text("Login")');
  private readonly rememberMeCheckbox = this.page.locator('input[type="checkbox"]');
  private readonly forgotPasswordLink = this.page.locator('a:has-text("Forgot Password")');
  private readonly errorMessage = this.page.locator('[role="alert"]');

  /**
   * Fill username field
   */
  async enterUsername(username: string): Promise<void> {
    this.logger.info(`Entering username: ${username}`);
    await this.usernameInput.fill(username);
  }

  /**
   * Fill password field
   */
  async enterPassword(password: string): Promise<void> {
    this.logger.info('Entering password');
    await this.passwordInput.fill(password);
  }

  /**
   * Click login button
   */
  async clickLogin(): Promise<void> {
    this.logger.info('Clicking login button');
    await this.loginButton.click();
  }

  /**
   * Perform complete login
   */
  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  /**
   * Check remember me checkbox
   */
  async checkRememberMe(): Promise<void> {
    this.logger.info('Checking remember me');
    await this.rememberMeCheckbox.check();
  }

  /**
   * Click forgot password link
   */
  async clickForgotPassword(): Promise<void> {
    this.logger.info('Clicking forgot password link');
    await this.forgotPasswordLink.click();
  }

  /**
   * Get error message
   */
  async getErrorMessage(): Promise<string> {
    return (await this.errorMessage.textContent()) || '';
  }

  /**
   * Verify login page is loaded
   */
  async verifyLoginPageIsLoaded(): Promise<void> {
    this.logger.info('Verifying login page is loaded');
    await this.usernameInput.waitFor({ state: 'visible' });
  }
}

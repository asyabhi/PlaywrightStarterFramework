import { BasePage } from './base.page';

/**
 * Home/Dashboard Page Object
 */
export class HomePage extends BasePage {
  // Locators
  private readonly welcomeMessage = this.page.locator('h1:has-text("Welcome")');
  private readonly userProfileDropdown = this.page.locator('[data-testid="user-profile"]');
  private readonly logoutButton = this.page.locator('button:has-text("Logout")');
  private readonly userMenu = this.page.locator('[role="menu"]');

  /**
   * Verify home page is loaded
   */
  async verifyHomePageIsLoaded(): Promise<void> {
    this.logger.info('Verifying home page is loaded');
    await this.welcomeMessage.waitFor({ state: 'visible' });
  }

  /**
   * Get welcome message text
   */
  async getWelcomeMessage(): Promise<string> {
    return (await this.welcomeMessage.textContent()) || '';
  }

  /**
   * Click user profile dropdown
   */
  async clickUserProfile(): Promise<void> {
    this.logger.info('Clicking user profile dropdown');
    await this.userProfileDropdown.click();
  }

  /**
   * Click logout
   */
  async logout(): Promise<void> {
    this.logger.info('Logging out');
    await this.clickUserProfile();
    await this.logoutButton.click();
  }

  /**
   * Verify user menu is visible
   */
  async verifyUserMenuIsVisible(): Promise<void> {
    await this.userMenu.waitFor({ state: 'visible' });
  }
}

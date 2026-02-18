import { test, expect } from '@playwright/test';
import { HomePage } from '@pages/home.page';
import { LoginPage } from '@pages/login.page';
import { testUsers } from '@data/test-users';

test.describe('@smoke @e2e Home Page Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate and login before each test
    await page.goto('/login');
    const loginPage = new LoginPage(page);
    await loginPage.login(testUsers.standardUser.username, testUsers.standardUser.password);

    // Wait for home page to load
    const homePage = new HomePage(page);
    await homePage.verifyHomePageIsLoaded();
  });

  test('@smoke Verify home page is loaded', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.verifyHomePageIsLoaded();
    const welcomeMessage = await homePage.getWelcomeMessage();

    expect(welcomeMessage).toBeTruthy();
    expect(welcomeMessage.length).toBeGreaterThan(0);
  });

  test('@smoke Logout functionality', async ({ page }) => {
    const homePage = new HomePage(page);

    // Perform logout
    await homePage.logout();

    // Verify redirect to login page
    await page.waitForURL('**/login');
  });

  test('@regression Verify user profile dropdown', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.clickUserProfile();
    await homePage.verifyUserMenuIsVisible();
  });

  test('@e2e Complete user session', async ({ page }) => {
    const homePage = new HomePage(page);

    // Verify user is on home page
    expect(await page.url()).toContain('/dashboard');

    // Click profile to expand menu
    await homePage.clickUserProfile();
    await homePage.verifyUserMenuIsVisible();

    // Get current URL for verification
    const currentURL = await homePage.getCurrentURL();
    expect(currentURL).toBeTruthy();
  });
});

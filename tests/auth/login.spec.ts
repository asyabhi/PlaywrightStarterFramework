import { test, expect } from '@playwright/test';
import { LoginPage } from '@pages/login.page';
import { HomePage } from '@pages/home.page';
import { testUsers, invalidCredentials } from '@data/test-users';

test.describe('@auth Login Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to login page before each test
    await page.goto('/login');
  });

  test('@smoke @e2e Login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    // Perform login
    await loginPage.verifyLoginPageIsLoaded();
    await loginPage.login(testUsers.standardUser.username, testUsers.standardUser.password);

    // Verify redirect to home page
    await homePage.verifyHomePageIsLoaded();
    const welcomeMessage = await homePage.getWelcomeMessage();
    expect(welcomeMessage).toContain('Welcome');
  });

  test('@smoke Login with admin credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    await loginPage.login(testUsers.admin.username, testUsers.admin.password);
    await homePage.verifyHomePageIsLoaded();
  });

  test('@regression Verify login page elements', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Verify all elements are present
    await loginPage.verifyLoginPageIsLoaded();
    await loginPage.verifyElementVisible('input[name="username"]');
    await loginPage.verifyElementVisible('input[name="password"]');
    await loginPage.verifyElementVisible('button:has-text("Login")');
  });

  test('@regression Login with empty username', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login('', testUsers.standardUser.password);
    await page.waitForTimeout(2000);

    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage.length).toBeGreaterThan(0);
  });

  test('@regression Login with empty password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(testUsers.standardUser.username, '');
    await page.waitForTimeout(2000);

    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage.length).toBeGreaterThan(0);
  });

  test('@regression Login with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(
      invalidCredentials.wrongPassword.username,
      invalidCredentials.wrongPassword.password
    );
    await page.waitForTimeout(2000);

    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Invalid');
  });

  test('@regression Remember me functionality', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.enterUsername(testUsers.standardUser.username);
    await loginPage.checkRememberMe();
    await loginPage.enterPassword(testUsers.standardUser.password);
    await loginPage.clickLogin();

    // Verify successful login
    await page.waitForURL('**/dashboard');
  });

  test('@e2e Forgot password link navigation', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.clickForgotPassword();
    await page.waitForURL('**/forgot-password');
  });
});

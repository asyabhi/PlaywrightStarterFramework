import { test, expect } from '@playwright/test';

test.describe('@smoke Dashboard Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to dashboard
    await page.goto('/dashboard');
  });

  test('Dashboard page loads successfully', async ({ page }) => {
    const dashboardTitle = page.locator('h1:has-text("Dashboard")');
    await expect(dashboardTitle).toBeVisible();
  });

  test('Verify dashboard widgets are displayed', async ({ page }) => {
    // Add dashboard-specific widget tests
    const widgets = page.locator('[role="region"]');
    const count = await widgets.count();
    expect(count).toBeGreaterThan(0);
  });
});

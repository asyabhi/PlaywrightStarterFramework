# Testing Guide

## 📋 Getting Started with Testing

### Prerequisites

- Node.js v18+
- npm or yarn
- Playwright browsers installed (`npx playwright install`)

### Initial Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

# Setup environment
cp .env.example .env
# Edit .env with your configuration
```

## 🚀 Running Tests

### All Tests

```bash
npm test
```

### Specific Test Suite

```bash
npm run test:auth        # Authentication tests
npm run test:user        # User tests
npm run test:dashboard   # Dashboard tests
```

### By Tag

```bash
npm run test:smoke       # Smoke tests
npm run test:regression  # Regression tests
npm run test:e2e         # End-to-end tests
```

### By Browser

```bash
npm run test:chrome      # Chromium only
npm run test:firefox     # Firefox only
npm run test:safari      # WebKit only
```

### Specific File

```bash
npx playwright test tests/auth/login.spec.ts
npx playwright test tests/auth/login.spec.ts -g "Login with valid"
```

### Debug Mode

```bash
npm run test:debug
# or
npx playwright test --debug
```

### UI Mode

```bash
npm run test:ui
```

### Headed Mode (Show Browser)

```bash
npm run test:headed
```

## 📝 Writing Tests

### Test Template

```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from '@pages/login.page';
import { testUsers } from '@data/test-users';

test.describe('@module Feature Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Setup before each test
    await page.goto('/login');
  });

  test('@smoke @feature Test description', async ({ page }) => {
    // Arrange
    const loginPage = new LoginPage(page);

    // Act
    await loginPage.login(testUsers.admin.username, testUsers.admin.password);

    // Assert
    await expect(page).toHaveURL('/dashboard');
  });

  test.afterEach(async ({ page }) => {
    // Cleanup after each test
  });
});
```

### Test Tagging

- `@smoke`: Quick smoke tests
- `@regression`: Full regression suite
- `@e2e`: End-to-end workflows
- `@ui`: UI-specific tests
- `@api`: API integration tests
- `@critical`: Critical path tests
- `@slow`: Tests that take longer

## 🔍 Debugging Tests

### Inspector Mode

```bash
npx playwright test --debug
# Step through execution in inspector
```

### Headed Mode with Slow Motion

```bash
npx playwright test --headed --headed-browser --slow-mo=5000
```

### Single Test File

```bash
npx playwright test tests/auth/login.spec.ts --debug
```

### Specific Test Case

```bash
npx playwright test -g "Login with valid credentials" --debug
```

### View Traces

Playwright automatically records traces on failure which can be viewed:

```bash
npx playwright show-trace results/traces/trace.zip
```

## 📊 Reports

### View HTML Report

```bash
npm run report
# Opens reports/html/index.html
```

### Report Types Generated

- **HTML Report**: Detailed UI report with screenshots/videos
- **JSON Report**: Machine-readable test results
- **JUnit Report**: CI/CD integration format
- **Console**: Terminal output

### Report Artifacts

- Screenshots: `results/screenshots/`
- Videos: `results/videos/`
- Traces: `results/traces/`
- Logs: `logs/test.log`

## 🏗️ Page Object Model (POM)

### Creating a New Page Object

```typescript
import { BasePage } from './base.page';

export class UserPage extends BasePage {
  // Private locators
  private readonly usernameField = this.page.locator('#username');
  private readonly saveButton = this.page.locator('button[type="submit"]');

  // Public actions
  async fillUsername(username: string): Promise<void> {
    await this.usernameField.fill(username);
  }

  async clickSave(): Promise<void> {
    await this.saveButton.click();
  }

  // Public assertions
  async verifyPageLoaded(): Promise<void> {
    await this.usernameField.waitFor({ state: 'visible' });
  }
}
```

### Using Page Objects in Tests

```typescript
import { test } from '@playwright/test';
import { UserPage } from '@pages/user.page';
import { testUsers } from '@data/test-users';

test('Update user profile', async ({ page }) => {
  const userPage = new UserPage(page);

  await page.goto('/profile');
  await userPage.verifyPageLoaded();
  await userPage.fillUsername(testUsers.admin.username);
  await userPage.clickSave();
});
```

## 🧪 Test Data Management

### Using Test Data

```typescript
import { testUsers, invalidCredentials } from '@data/test-users';

test('Valid credentials', async ({ page }) => {
  await login(testUsers.admin.username, testUsers.admin.password);
});

test('Invalid credentials', async ({ page }) => {
  await login(invalidCredentials.wrongPassword.username, invalidCredentials.wrongPassword.password);
});
```

### Adding New Test Data

```typescript
// src/data/test-users.ts
export const testUsers = {
  newRole: {
    username: 'user@example.com',
    password: 'Password123!',
    role: 'newrole',
  },
};
```

## 🛠️ Utilities & Helpers

### Test Helpers

```typescript
import { testHelpers } from '@utils/helpers';

// Click and wait
await testHelpers.waitAndClick(page, '#button');

// Fill input
await testHelpers.fillInput(page, '#username', 'user@example.com');

// Get text
const text = await testHelpers.getText(page, '#message');

// Select dropdown
await testHelpers.selectDropdownOption(page, '#country', 'USA');
```

### Custom Assertions

```typescript
import { customAssertions } from '@utils/assertions';

// Assert text contains
await customAssertions.assertElementContainsText(page, '#message', 'Success');

// Assert element is enabled
await customAssertions.assertElementIsEnabled(page, '#button');

// Assert page URL
await customAssertions.assertPageURL(page, /\/dashboard/);
```

### Wait Helpers

```typescript
import { waitHelpers } from '@utils/wait-helpers';

// Wait for element with specific text
await waitHelpers.waitForElementText(page, '.message', 'Loaded');

// Wait for multiple elements
await waitHelpers.waitForMultipleElements(page, ['#header', '#main']);

// Wait for element to disappear
await waitHelpers.waitForElementToDisappear(page, '.loader');
```

### API Testing

```typescript
import { apiClient } from '@utils/api-client';

// GET request
const response = await apiClient.get('/api/users');

// POST request
const result = await apiClient.post('/api/users', { name: 'John' });

// Set auth header
apiClient.setAuthHeader('Bearer token123');
```

## 📈 Continuous Integration

### GitHub Actions Example

```yaml
name: Tests
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npx playwright install
      - run: npm test
```

## ⚙️ Configuration

### Playwright Config

Edit `playwright.config.ts` to:

- Set timeout durations
- Configure reporters
- Add/remove browsers
- Set base URL
- Configure retries

### Environment Variables

Edit `.env` file:

```env
BASE_URL=https://example.com
TEST_USERNAME=user@example.com
TEST_PASSWORD=password123
HEADLESS=true
LOG_LEVEL=info
```

## 📋 Test Organization Best Practices

### File Structure

```
tests/
├── feature-area/
│   ├── happy-path.spec.ts
│   ├── error-handling.spec.ts
│   └── edge-cases.spec.ts
```

### Test Naming

```typescript
// Use descriptive names
test('User can login with valid credentials', async ({ page }) => {});
test('Error message appears on invalid login', async ({ page }) => {});
test('Remember me checkbox persists login', async ({ page }) => {});
```

### Group Related Tests

```typescript
test.describe('Login Page', () => {
  test.describe('Happy Path', () => {
    test('Valid login', async ({}) => {});
  });

  test.describe('Error Cases', () => {
    test('Invalid credentials', async ({}) => {});
  });
});
```

## 🔒 Security & Sensitive Data

### Never Commit Secrets

```bash
# Add to .gitignore
.env
*.log
results/
reports/
```

### Secure Test Credentials

- Use environment variables
- Use CI/CD secret management
- Never hardcode passwords
- Use test user accounts only

## 🎯 Common Testing Patterns

### Login Test

```typescript
test('Login flow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await page.goto('/login');
  await loginPage.login(testUsers.admin.username, testUsers.admin.password);
  await expect(page).toHaveURL('/dashboard');
});
```

### Form Submission

```typescript
test('Submit form', async ({ page }) => {
  await testHelpers.fillInput(page, '#name', 'John Doe');
  await testHelpers.waitAndClick(page, '#submit');
  await customAssertions.assertElementContainsText(page, '.success', 'Saved');
});
```

### Table Validation

```typescript
test('Verify table data', async ({ page }) => {
  const rows = page.locator('table tbody tr');
  const count = await testHelpers.getElementCount(page, 'table tbody tr');
  expect(count).toBeGreaterThan(0);
});
```

## 🐛 Troubleshooting

### Tests Timeout

- Increase `navigationTimeout` in `playwright.config.ts`
- Check if page is working manually
- Look at traces in `results/traces/`

### Flaky Tests

- Add proper waits instead of sleeps
- Use `waitForNavigation` for redirects
- Wait for network idle when needed

### Selector Issues

- Use `@id`, `@name`, `[data-testid]` for selectors
- Avoid xpath if possible
- Use relative selectors from page objects

### Installation Issues

```bash
# Reinstall Playwright browsers
npx playwright install

# Clear cache
rm -rf node_modules/.cache
npm install
```

## 📚 Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)
- [Debugging Guide](https://playwright.dev/docs/debug)

## ✅ Test Checklist

- [ ] Test has descriptive name
- [ ] Test includes tag (@smoke, @regression, etc.)
- [ ] Test is independent
- [ ] No hardcoded values (use test data)
- [ ] Proper setup/teardown
- [ ] Uses page objects
- [ ] Includes assertions
- [ ] Handles errors gracefully
- [ ] No unnecessary waits
- [ ] Screenshots on failure
- [ ] Comments for complex logic

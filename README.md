# Playwright Test Automation Framework

A comprehensive, large-scale test automation framework built with **Playwright** and **TypeScript**, implementing the **Page Object Model (POM)** design pattern.

## 📁 Project Structure

```
copilot_framework/
├── src/
│   ├── pages/                      # Page Object Model classes
│   │   ├── base.page.ts           # Base page with common functionality
│   │   ├── home.page.ts
│   │   ├── login.page.ts
│   │   └── [other-pages]
│   ├── fixtures/                   # Playwright fixtures and test setup
│   │   ├── browser.fixture.ts
│   │   ├── page.fixture.ts
│   │   └── auth.fixture.ts
│   ├── utils/                      # Utilities and helper functions
│   │   ├── logger.ts              # Logging utility
│   │   ├── env.ts                 # Environment configuration
│   │   ├── helpers.ts             # Common helper functions
│   │   ├── api-client.ts          # API client for backend calls
│   │   ├── assertions.ts          # Custom assertions
│   │   └── wait-helpers.ts        # Wait utilities
│   ├── config/                     # Configuration files
│   │   ├── environments.ts         # Environment-specific config
│   │   ├── test-config.ts         # Test configuration
│   │   ├── global-setup.ts        # Global setup
│   │   └── global-teardown.ts     # Global teardown
│   └── data/                       # Test data
│       ├── test-users.ts          # User data
│       ├── test-credentials.json   # Credentials
│       └── fixtures/               # Test data fixtures (JSON/CSV)
├── tests/                          # Test files organized by feature
│   ├── auth/
│   │   ├── login.spec.ts
│   │   ├── logout.spec.ts
│   │   └── password-reset.spec.ts
│   ├── user/
│   │   ├── profile.spec.ts
│   │   └── settings.spec.ts
│   └── dashboard/
│       └── dashboard.spec.ts
├── reports/                        # Generated test reports
│   ├── html/                       # HTML report
│   └── json/                       # JSON report
├── results/                        # Test execution artifacts
│   ├── videos/                     # Screen recordings
│   └── traces/                     # Playwright traces
├── playwright.config.ts            # Playwright configuration
├── tsconfig.json                   # TypeScript configuration
├── package.json                    # Dependencies and scripts
├── .env.example                    # Environment variables template
└── README.md                       # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd copilot_framework
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Install Playwright browsers**

   ```bash
   npx playwright install
   ```

4. **Setup environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

## 📝 Running Tests

### Basic Commands

```bash
# Run all tests
npm test

# Run tests in UI mode
npm run test:ui

# Run specific test suite
npm run test:auth
npm run test:user
npm run test:dashboard

# Run with specific browser
npm run test:chrome
npm run test:firefox
npm run test:safari

# Run tests by tag
npm run test:smoke
npm run test:regression
npm run test:e2e

# Debug tests
npm run test:debug

# Run tests in headed mode
npm run test:headed
```

## 📊 Reports

### Viewing Reports

```bash
# Open HTML report
npm run report
```

Reports are generated in:

- **HTML Report**: `reports/html/index.html`
- **JSON Report**: `reports/json/results.json`
- **JUnit Report**: `reports/junit.xml`

## 🏗️ Architecture

### Page Object Model (POM)

Each page is represented as a class with:

- Selectors/Locators
- Actions (methods that interact with the page)
- Assertions specific to that page

### Example Page Structure

```typescript
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
  constructor(page) {
    super(page);
  }

  // Locators
  private readonly usernameInput = this.page.locator('#username');
  private readonly passwordInput = this.page.locator('#password');
  private readonly loginButton = this.page.locator('button:has-text("Login")');

  // Actions
  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  // Assertions
  async verifyLoginSuccess() {
    await this.page.waitForURL('**/dashboard');
  }
}
```

### Test Example

```typescript
import { test } from '@playwright/test';
import { LoginPage } from '../src/pages/login.page';

test('@smoke @auth Login with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto('/login');
  await loginPage.login('user@example.com', 'password123');
  await loginPage.verifyLoginSuccess();
});
```

## �️ Built-in Utilities

### Comprehensive Utility Methods (100+ Methods)

The framework includes 6 specialized utility modules covering all common test automation needs:

1. **Element Interactions** (45+ methods)
   - Click operations (click, clickByText, clickByRole, clickNth, etc.)
   - Text input (fill, typeText, fillMultiple, appendText, etc.)
   - Element selection (selectOption, check, uncheck, toggle, etc.)
   - Mouse operations (hover, drag, rightClick, doubleClick, etc.)
   - State checks (isVisible, isEnabled, isChecked, exists, etc.)

2. **Screenshots** (12+ methods)
   - Page and viewport captures
   - Element-specific screenshots
   - Timestamped and failure screenshots
   - Baseline comparison support
   - Animation frame capture

3. **Scroll Operations** (18+ methods)
   - Element scrolling with alignment
   - Viewport checks and positioning
   - Container-specific scrolling
   - Smooth scroll support

4. **Alert & Dialog Handling** (10+ methods)
   - Alert/confirm/prompt dialogs
   - Dialog detection and message retrieval
   - Multiple alert sequences

5. **Window & Tab Management** (20+ methods)
   - Tab switching by index, URL, or title
   - New tab opening and detection
   - Viewport presets (mobile, tablet, desktop)
   - Window resizing

6. **File Operations** (16+ methods)
   - File upload/download
   - Content reading (text, JSON)
   - Test file creation
   - File verification

### Quick Reference

```typescript
import {
  elementInteractions,
  screenshotUtils,
  scrollUtils,
  alertUtils,
  windowUtils,
  fileUtils,
  waitHelpers,
} from '@utils/index';

// Element interaction
await elementInteractions.click(page, '#button');
await elementInteractions.fill(page, '#input', 'text');
await elementInteractions.selectOption(page, '#dropdown', 'Option');

// Wait for readiness
await waitHelpers.waitForClickable(page, '#button');
await waitHelpers.waitForElementText(page, '.status', 'Complete');

// Take screenshot
await screenshotUtils.takePageScreenshot(page, 'my_screenshot');

// Scroll operations
await scrollUtils.scrollToElement(page, '#section');
const inViewport = await scrollUtils.isElementInViewport(page, '#item');

// File operations
await fileUtils.uploadFile(page, '#upload', '/path/to/file');
const path = await fileUtils.downloadByClickingLink(page, '#export');
```

### Documentation

- **[Utilities Quick Reference](./UTILITIES_QUICK_REFERENCE.md)** - Cheat sheet with all methods
- **[Comprehensive Utilities Guide](./UTILITIES.md)** - Detailed documentation with full examples
- **[Integration Patterns](./UTILITIES_INTEGRATION.md)** - Advanced patterns combining multiple utilities
- **[Example Tests](./tests/examples/utilities-examples.spec.ts)** - 15+ real-world test examples
- **[Advanced Page Object](./src/pages/product-list.page.ts)** - Production-ready page object example

## �🔧 Development

### TypeScript Compilation

```bash
npm run type-check
```

### Code Linting

```bash
npm run lint
```

### Code Formatting

```bash
npm run format
```

## 📚 Best Practices

1. **Page Objects**
   - Create one page class per page
   - Keep selectors private
   - Expose actions as public methods
   - Implement custom assertions

2. **Tests**
   - One test per spec file
   - Use descriptive test names
   - Tag tests appropriately (@smoke, @regression, etc.)
   - Keep tests independent

3. **Test Data**
   - Centralize test data in `src/data/`
   - Use fixtures for API setup
   - Parameterize tests when possible

4. **Utilities**
   - Create reusable helper functions
   - Use the logger for debugging
   - Implement custom wait conditions

## 🐛 Debugging

### Playwright Inspector

```bash
npm run test:debug
```

### Screenshots and Videos

- Screenshots on failure: Automatically captured
- Videos on failure: Automatically recorded
- Traces: For detailed debugging

### View in VS Code

```typescript
// Add breakpoint and run:
npx playwright test --debug
```

## 📋 Test Organization

### Test Tags

- `@smoke` - Quick smoke tests
- `@regression` - Full regression suite
- `@e2e` - End-to-end tests
- `@ui` - UI-specific tests
- `@api` - API integration tests

### Running Tagged Tests

```bash
# Run smoke tests only
npx playwright test -g @smoke

# Run all except smoke
npx playwright test -g "(?!.*@smoke)"
```

## 🔌 Fixtures

Custom fixtures are provided for:

- Browser setup
- Page initialization
- Authentication
- API client setup

## 📦 Dependencies

- **playwright**: Browser automation
- **typescript**: Type safety
- **dotenv**: Environment variables
- **winston**: Logging
- **axios**: HTTP client

## 📖 Resources

- [Playwright Documentation](https://playwright.dev)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 📄 License

MIT

## 👥 Contributing

Please follow the project structure and naming conventions when adding new tests or pages.

## 🤝 Support

For issues or questions, please create an issue in the repository.

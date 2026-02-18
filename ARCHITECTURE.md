# Framework Architecture

## 🏛️ Overall Architecture

This is a large-scale test automation framework built with **Playwright** and **TypeScript**, implementing the **Page Object Model (POM)** design pattern for maintainable and scalable test automation.

```
┌─────────────────────────────────────────────────┐
│      Test Layer (tests/)                        │
│  - Feature organized tests                      │
│  - Test scenarios with tags                     │
│  - CI/CD ready                                  │
└────────────────┬────────────────────────────────┘
                 │
┌─────────────────┴────────────────────────────────┐
│      Page Object Layer (src/pages/)             │
│  - Page-specific selectors                      │
│  - Page actions & interactions                  │
│  - Page assertions                              │
└────────────────┬────────────────────────────────┘
                 │
┌─────────────────┴────────────────────────────────┐
│      Service Layer (src/utils/)                 │
│  - Test helpers & utilities                     │
│  - API client for backend testing               │
│  - Custom assertions                            │
│  - Wait helpers & condition checks              │
│  - Logging & reporting                          │
└────────────────┬────────────────────────────────┘
                 │
┌─────────────────┴────────────────────────────────┐
│      Data Layer (src/data/)                     │
│  - Test data fixtures                           │
│  - User credentials                             │
│  - API test data                                │
│  - Environment-specific data                    │
└────────────────┬────────────────────────────────┘
                 │
┌─────────────────┴────────────────────────────────┐
│      Configuration Layer (src/config/)          │
│  - Environment configuration                    │
│  - Global setup/teardown                        │
│  - Test configurations                          │
└────────────────┬────────────────────────────────┘
                 │
┌─────────────────┴────────────────────────────────┐
│      Playwright API                             │
│  - Browser automation                           │
│  - API testing                                  │
│  - Event handling                               │
└─────────────────────────────────────────────────┘
```

## 📐 Design Patterns

### 1. Page Object Model (POM)

Each page/screen in the application is represented as a class:

```typescript
// src/pages/login.page.ts
export class LoginPage extends BasePage {
  // Private selectors
  private readonly usernameInput = this.page.locator('input[name="username"]');
  private readonly passwordInput = this.page.locator('input[name="password"]');

  // Public actions
  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
  }

  // Public assertions
  async verifyLoginSuccess() {
    await this.page.waitForURL('/dashboard');
  }
}
```

**Benefits:**

- Centralized selector management
- Easy to maintain when UI changes
- Reusable across multiple tests
- Clear separation of concerns

### 2. Repository Pattern

Test data is centralized in data files:

```typescript
// src/data/test-users.ts
export const testUsers = {
  admin: { username: 'admin@example.com', password: '...' },
  user: { username: 'user@example.com', password: '...' },
};
```

**Benefits:**

- Single source of truth for test data
- Easy to maintain and update
- Support for parameterized tests
- Environment-specific data management

### 3. Singleton Pattern

Utilities are exposed as singletons:

```typescript
// src/utils/logger.ts
export const logger = new Logger('Framework');

// Usage in tests
import { logger } from '@utils/logger';
logger.info('Test started');
```

**Benefits:**

- Consistent logging throughout
- Single instance in memory
- Easy configuration

### 4. Fixture Pattern

Playwright fixtures for test setup:

```typescript
// src/fixtures/auth.fixture.ts
test.extend({
  authenticatedPage: async ({ page }, use) => {
    // Setup: login user
    // use(page) -> pass to test
    // Teardown: logout
  },
});
```

**Benefits:**

- Reusable test setup
- Automatic cleanup
- DRY principle

## 🗂️ Layer Descriptions

### Test Layer (tests/)

- **Responsibility**: Define test scenarios
- **Organization**: By feature/module
- **Files**: `*.spec.ts`
- **Imports**: Page Objects, Test Data, Fixtures

```typescript
// tests/auth/login.spec.ts
test('@smoke Login flow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login(testUsers.admin.username, testUsers.admin.password);
});
```

### Page Object Layer (src/pages/)

- **Responsibility**: Encapsulate page interactions
- **Files**: `*.page.ts`
- **Contents**:
  - Selectors (private)
  - Actions (public methods)
  - Assertions (public methods)

```typescript
export class BasePage {
  constructor(protected page: Page) {}

  protected readonly logger = new Logger(this.constructor.name);

  // Common functionality
  async goto(path: string);
  async waitForElement(selector: string);
  async takeScreenshot(fileName: string);
}
```

### Service Layer (src/utils/)

- **Responsibility**: Provide reusable utilities
- **Organization**: By concern
- **Types of Utilities**:
  - **logger.ts**: Structured logging
  - **helpers.ts**: Common test actions
  - **assertions.ts**: Custom assertions
  - **wait-helpers.ts**: Custom wait conditions
  - **api-client.ts**: HTTP client

```typescript
// Usage
import { testHelpers } from '@utils/helpers';
await testHelpers.waitAndClick(page, '#button');
```

### Data Layer (src/data/)

- **Responsibility**: Centralize test data
- **Organization**: By type
- **Supports**:
  - User fixtures
  - API credentials
  - JSON/CSV fixtures
  - Environment-specific data

```typescript
export const testUsers = {
  admin: { email: 'admin@example.com', role: 'admin' },
};
```

### Configuration Layer (src/config/)

- **Responsibility**: Manage framework configuration
- **Files**:
  - **environments.ts**: Environment configs
  - **test-config.ts**: Test settings
  - **global-setup.ts**: Pre-test setup
  - **global-teardown.ts**: Post-test teardown

## 🔄 Test Execution Lifecycle

```
1. Global Setup (global-setup.ts)
   └─ Validate environment
   └─ Initialize resources
   └─ Log configuration

2. Before All Hook
   └─ Setup shared resources

3. For Each Test:
   ├─ Before Each Hook
   │  └─ Setup test prerequisites
   ├─ Test Execution
   │  ├─ Create page objects
   │  ├─ Perform actions
   │  └─ Assert results
   ├─ After Each Hook
   │  └─ Cleanup & capture artifacts
   └─ Error Handling
      └─ Capture screenshot/video
      └─ Save trace

4. After All Hook
   └─ Cleanup shared resources

5. Global Teardown (global-teardown.ts)
   └─ Generate reports
   └─ Archive artifacts
   └─ Cleanup resources
```

## 🧩 Component Interactions

### Test Execution Flow

```typescript
// Test File
test('User login', async ({ page }) => {
  // 1. Page object instantiation
  const loginPage = new LoginPage(page);

  // 2. Page object uses base functionality
  await loginPage.goto('/login');

  // 3. Page object uses test data
  await loginPage.login(testUsers.admin.username, testUsers.admin.password);

  // 4. Uses helpers for custom actions
  await testHelpers.waitForElement(page, '#dashboard');

  // 5. Uses custom assertions
  await customAssertions.assertElementVisible(page, '#welcome');

  // 6. Logging through logger
  logger.info('Test completed successfully');
});
```

### Dependency Chain

```
Test (*.spec.ts)
  ├─ Page Objects (*.page.ts)
  │  └─ Base Page (base.page.ts)
  │     └─ Playwright Page
  ├─ Test Data (src/data/*.ts)
  ├─ Test Helpers (src/utils/helpers.ts)
  ├─ Custom Assertions (src/utils/assertions.ts)
  ├─ API Client (src/utils/api-client.ts)
  └─ Logger (src/utils/logger.ts)
```

## 🔐 Configuration Management

### Hierarchy (Highest to Lowest Priority)

1. **CLI Arguments**

   ```bash
   npx playwright test --headed
   ```

2. **Environment Variables**

   ```bash
   export BROWSER=firefox
   npm test
   ```

3. **.env File**

   ```env
   BASE_URL=https://example.com
   ```

4. **Default Values**
   ```typescript
   static readonly BASE_URL = process.env.BASE_URL || 'https://example.com';
   ```

### Environment-Specific Config

```typescript
const environmentConfig = {
  development: { baseURL: 'https://dev.example.com' },
  staging: { baseURL: 'https://staging.example.com' },
  production: { baseURL: 'https://example.com' },
};
```

## 📊 Reporting Architecture

```
Playwright Test Execution
        │
        ├─ HTML Reporter
        │  └─ reports/html/index.html
        │
        ├─ JSON Reporter
        │  └─ reports/json/results.json
        │
        ├─ JUnit Reporter
        │  └─ reports/junit.xml
        │
        ├─ Console Reporter
        │  └─ Terminal output
        │
        └─ Artifacts
           ├─ Screenshots (failure)
           ├─ Videos (failure)
           ├─ Traces
           └─ Logs
```

## 🔍 Error Handling Strategy

### Test Failure Handling

```typescript
// Automatic capture on failure
├─ Screenshot captured
├─ Video recording retained
├─ Trace file saved
├─ Log written
└─ Report generated
```

### Custom Error Handling

```typescript
try {
  await page.locator(selector).click();
} catch (error) {
  logger.error('Click failed', error);
  await page.screenshot({ path: 'error-screenshot.png' });
  throw error;
}
```

## 🚀 Scalability Considerations

### For Growing Test Suites

1. **Parallel Execution**
   - Tests run in parallel by browser
   - Configure workers in `playwright.config.ts`

2. **Modular Organization**
   - Tests grouped by feature
   - Each feature is independent

3. **Reusable Components**
   - Page objects are reusable
   - Utilities are centralized
   - Test data is shared

4. **Performance Optimization**
   - Fixture caching
   - Parallel setup/teardown
   - Efficient selectors

### For Large Teams

1. **Clear Structure**
   - Consistent naming conventions
   - Well-organized directories
   - Documentation

2. **Shared Libraries**
   - Common utilities in `src/utils/`
   - Custom assertions
   - Wait helpers

3. **CI/CD Integration**
   - Automated test runs
   - Report generation
   - Failure notifications

## 📈 Metrics & Monitoring

### Tracked Metrics

- Test pass/fail rate
- Test execution time
- Coverage by feature
- Failure trends
- Flaky test detection

### Available from Reports

```json
{
  "duration": 12345,
  "stats": {
    "expected": 100,
    "failed": 2,
    "flaky": 1,
    "skipped": 0
  },
  "results": [...]
}
```

## 🔧 Extension Points

### Adding New Features

1. **New Page Object**

   ```typescript
   export class NewPage extends BasePage {}
   ```

2. **New Utility**

   ```typescript
   export class NewHelper {}
   export const newHelper = new NewHelper();
   ```

3. **New Fixture**

   ```typescript
   const newFixture = test.extend({ ... });
   ```

4. **New Test Data**
   ```typescript
   export const newData = { ... };
   ```

## 🎯 Key Architectural Principles

✓ **Separation of Concerns**: Each layer has single responsibility
✓ **DRY (Don't Repeat Yourself)**: Reusable components
✓ **SOLID Principles**: Clean, maintainable code
✓ **Type Safety**: TypeScript for compile-time checking
✓ **Scalability**: Easily extend without modifying existing code
✓ **Logging**: Comprehensive logging for debugging
✓ **Configuration**: Externalized, environment-specific
✓ **Modularity**: Independent, composable components

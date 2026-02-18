# Framework Quick Start Guide

## ✅ Framework Setup Complete!

Your **Playwright TypeScript Test Automation Framework** with **Page Object Model** pattern has been successfully created!

## 📦 What's Included

### ✨ Core Framework Structure

```
copilot_framework/
├── 📁 src/                          # Source code organization
│   ├── pages/                       # Page Object Model classes
│   │   ├── base.page.ts            # Base page with common functionality
│   │   ├── login.page.ts           # Login page object example
│   │   └── home.page.ts            # Home page object example
│   │
│   ├── utils/                       # Utility libraries
│   │   ├── logger.ts               # Winston logging with file support
│   │   ├── env.ts                  # Environment configuration management
│   │   ├── helpers.ts              # Common test helper functions
│   │   ├── api-client.ts           # Axios API client for backend testing
│   │   ├── assertions.ts           # Custom test assertions
│   │   └── wait-helpers.ts         # Custom wait conditions
│   │
│   ├── fixtures/                    # Playwright test fixtures
│   │   ├── browser.fixture.ts      # Browser setup fixture
│   │   └── auth.fixture.ts         # Authentication fixture for pre-logged tests
│   │
│   ├── config/                      # Configuration management
│   │   ├── environments.ts         # Dev/staging/production configs
│   │   ├── test-config.ts          # Centralized test configuration
│   │   ├── global-setup.ts         # Runs once before all tests
│   │   └── global-teardown.ts      # Runs once after all tests
│   │
│   └── data/                        # Test data repository
│       ├── test-users.ts           # User fixtures for different roles
│       ├── test-credentials.json   # API credentials storage
│       └── fixtures/               # Additional test data files
│
├── 📁 tests/                        # Test files (organized by feature)
│   ├── auth/                        # Authentication tests
│   │   ├── login.spec.ts           # Login test scenarios
│   │   └── logout.spec.ts          # Logout test scenarios
│   ├── user/                        # User functionality tests
│   │   └── profile.spec.ts         # User profile tests
│   └── dashboard/                   # Dashboard tests
│       └── dashboard.spec.ts       # Dashboard functionality tests
│
├── 📁 reports/                      # Test reports (auto-generated)
│   ├── html/                        # HTML Report
│   └── json/                        # JSON Report
│
├── 📁 results/                      # Test execution artifacts
│   ├── videos/                      # Screen videos on failure
│   └── traces/                      # Playwright trace files
│
├── 📁 logs/                         # Application logs
│   ├── test.log                     # General test logs
│   └── error.log                    # Error logs
│
├── ⚙️ Configuration Files
│   ├── playwright.config.ts         # Playwright configuration
│   ├── tsconfig.json                # TypeScript compiler options
│   ├── package.json                 # Dependencies and scripts
│   ├── .env                         # Local environment variables
│   ├── .env.example                 # Environment variables template
│   ├── .eslintrc.json               # ESLint code quality rules
│   ├── .prettierrc                  # Code formatting rules
│   ├── .editorconfig                # Editor consistency rules
│   └── .gitignore                   # Git ignore rules
│
└── 📖 Documentation
    ├── README.md                    # Main project documentation
    ├── TESTING.md                   # Comprehensive testing guide
    ├── ARCHITECTURE.md              # Framework architecture details
    ├── STRUCTURE.md                 # Detailed folder structure
    ├── CONTRIBUTING.md              # Contribution guidelines
    └── QUICK_START.md               # This file!
```

## 🚀 Getting Started (5 Minutes)

### 1. Install Dependencies

```bash
cd c:\TestAutomation\WIP\copilot_framework
npm install
```

### 2. Install Playwright Browsers

```bash
npx playwright install
```

### 3. Configure Environment

```bash
# Edit .env with your application URL and test credentials
```

### 4. Run Your First Test

```bash
npm test
```

## 📋 Core Components at a Glance

### Page Objects (src/pages/)

**Purpose**: Encapsulate page interactions and selectors

```typescript
// ✅ Each page is a reusable class
export class LoginPage extends BasePage {
  private readonly usernameInput = this.page.locator('input[name="username"]');

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
  }
}
```

### Test Files (tests/)

**Purpose**: Define test scenarios

```typescript
// ✅ Clean, readable tests using page objects
test('@smoke Login with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login('user@example.com', 'password');
});
```

### Utilities (src/utils/)

**Purpose**: Provide reusable helper functions

| Utility           | Purpose            | Example                                                           |
| ----------------- | ------------------ | ----------------------------------------------------------------- |
| `logger.ts`       | Structured logging | `logger.info('Test started')`                                     |
| `helpers.ts`      | Common actions     | `await testHelpers.fillInput(page, '#name', 'John')`              |
| `assertions.ts`   | Custom assertions  | `await customAssertions.assertElementVisible(page, '#message')`   |
| `api-client.ts`   | API testing        | `await apiClient.post('/api/users', {...})`                       |
| `wait-helpers.ts` | Custom waits       | `await waitHelpers.waitForElementText(page, '.message', 'Ready')` |

### Test Data (src/data/)

**Purpose**: Centralize test data

```typescript
// ✅ Reusable test data used across tests
export const testUsers = {
  admin: { username: 'admin@example.com', password: '...' },
  user: { username: 'user@example.com', password: '...' },
};
```

## 🎯 Running Tests - Common Commands

```bash
# Run all tests
npm test

# Run specific feature tests
npm run test:auth
npm run test:user
npm run test:dashboard

# Run by tag
npm run test:smoke         # Quick sanity tests
npm run test:regression    # Full regression suite

# Run specific browser
npm run test:chrome        # Chromium only
npm run test:firefox       # Firefox only
npm run test:safari        # WebKit only

# Debug mode
npm run test:debug

# UI mode (interactive)
npm run test:ui

# View reports
npm run report
```

## 📊 Test Organization

### By Tags (Recommended)

```typescript
test('@smoke @e2e Login with valid credentials', async ({ page }) => {});
test('@regression Login with empty username', async ({ page }) => {});
test('@api Backend integration', async ({ page }) => {});
```

### By Module

```
tests/
├── auth/                # All authentication tests
├── user/                # All user-related tests
└── dashboard/           # All dashboard tests
```

## 📈 Project Growth Path

### Start (Week 1)

- ✅ Basic auth tests
- ✅ Dashboard smoke tests
- ✅ Core page objects

### Expand (Week 2-3)

- ✅ Feature-specific tests
- ✅ API integration tests
- ✅ Data-driven tests

### Scale (Month 2+)

- ✅ Full regression suite
- ✅ CI/CD pipeline integration
- ✅ Performance tests
- ✅ Multiple environment configs

## 📚 Documentation Guide

| Document          | Purpose                  | When to Read         |
| ----------------- | ------------------------ | -------------------- |
| `README.md`       | Project overview & setup | First-time setup     |
| `QUICK_START.md`  | This file!               | Getting started      |
| `TESTING.md`      | How to write tests       | Writing new tests    |
| `ARCHITECTURE.md` | Design & patterns        | Understanding system |
| `CONTRIBUTING.md` | Code standards           | Contributing code    |
| `STRUCTURE.md`    | Detailed structure       | Deep folder insights |

## 🔑 Key Features Implemented

✅ **Page Object Model (POM)**

- Reusable page classes
- Centralized selectors
- Clean test code

✅ **TypeScript Support**

- Type-safe code
- IDE intellisense
- Compile-time checking

✅ **Comprehensive Logging**

- File and console logging
- Structured format
- Debug traces

✅ **Test Reporting**

- HTML reports
- JSON reports
- JUnit reports
- Screenshots & videos

✅ **Multiple Browsers**

- Chromium
- Firefox
- WebKit (Safari)

✅ **Environment Management**

- Dev/staging/production configs
- Environment variables
- Secure credentials

✅ **Reusable Utilities**

- Test helpers
- Custom assertions
- Wait helpers
- API client

✅ **Test Organization**

- Feature-based structure
- Tag-based filtering
- Parallel execution

✅ **CI/CD Ready**

- Global setup/teardown
- Environment detection
- Report generation

## 🛠️ Next Steps

### 1. Update Configuration

```bash
# Edit .env with your application details
BASE_URL=https://your-app.com
TEST_USERNAME=your-test-user
TEST_PASSWORD=your-password
```

### 2. Explore Example Tests

```bash
# Run example login tests
npm run test:auth
```

### 3. Create Your First Test

```bash
# Copy and modify example tests
# Follow the structure: arrange, act, assert
```

### 4. Read Documentation

- Start with [TESTING.md](./TESTING.md) for test writing guide
- Read [ARCHITECTURE.md](./ARCHITECTURE.md) for design patterns

## 💡 Best Practices

✅ **Use Page Objects**
Don't interact with selectors directly in tests

✅ **Centralize Test Data**
Keep test data in `src/data/` directory

✅ **Tag Your Tests**
Use `@smoke`, `@regression`, `@e2e` tags

✅ **Keep Tests Independent**
Each test should run in any order

✅ **Use Descriptive Names**
Test names should explain what's tested

✅ **Avoid Sleeps**
Use proper waits instead of `waitForTimeout()`

✅ **Log Important Actions**
Use `logger.info()` for debugging

✅ **Take Screenshots**
On failure, automatic screenshots are captured

## 📞 Common Issues

### Issue: Tests timeout

**Solution**: Increase timeout in `playwright.config.ts`

### Issue: Selectors not found

**Solution**: Use `@testid` or `data-testid` attributes

### Issue: Tests are flaky

**Solution**: Use proper waits, avoid hard sleeps

### Issue: Can't find page object methods

**Solution**: Check `src/pages/base.page.ts` for common methods

## 🎓 Learning Resources

- [Playwright Documentation](https://playwright.dev)
- [Page Object Model Guide](https://playwright.dev/docs/pom)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [Debugging Guide](https://playwright.dev/docs/debug)

## 🚦 Quick Command Reference

```bash
npm i                      # Install dependencies
npm test                   # Run all tests
npm run test:ui            # View tests with UI
npm run test:debug         # Debug mode
npm run report             # View HTML report
npm run lint               # Check code quality
npm run format             # Format code
npm run type-check         # Type checking
npx playwright install     # Install browsers
```

## 📁 Where to Add Things

| What             | Where            | Example                      |
| ---------------- | ---------------- | ---------------------------- |
| New page object  | `src/pages/`     | `product.page.ts`            |
| New test         | `tests/feature/` | `tests/product/list.spec.ts` |
| Test data        | `src/data/`      | `test-products.ts`           |
| Utility function | `src/utils/`     | `validation-helper.ts`       |
| Config           | `src/config/`    | `retry-config.ts`            |

## 🎯 3-Phase Setup Checklist

### ☑️ Phase 1: Installation (Done ✓)

- [x] Folder structure created
- [x] Configuration files added
- [x] Example tests added
- [x] Documentation provided

### ☑️ Phase 2: Configuration (Next Step)

- [ ] Run `npm install`
- [ ] Run `npx playwright install`
- [ ] Update `.env` with your app details
- [ ] Run `npm test` to verify setup

### ☑️ Phase 3: Development (Your Turn)

- [ ] Modify example tests
- [ ] Create page objects for your app
- [ ] Add test data
- [ ] Build your test suite

## 🎉 You're Ready!

Your test automation framework is fully set up and ready to use!

Start with:

```bash
npm install
npx playwright install
npm test
```

For detailed guidance, see:

- 📖 [TESTING.md](./TESTING.md) - How to write tests
- 🏗️ [ARCHITECTURE.md](./ARCHITECTURE.md) - System design
- 📋 [README.md](./README.md) - Full documentation

Happy Testing! 🚀

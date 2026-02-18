# Playwright Test Automation Framework Structure

## 📁 Complete Folder Structure

```
copilot_framework/
│
├── src/                                    # Source code
│   ├── pages/                             # Page Object Model classes
│   │   ├── base.page.ts                   # Base class with common functionality
│   │   ├── login.page.ts                  # Login page object
│   │   ├── home.page.ts                   # Home/Dashboard page object
│   │   ├── product-list.page.ts           # Advanced example: Product list page (25+ methods)
│   │   └── [other-pages].page.ts
│   │
│   ├── fixtures/                          # Playwright fixtures
│   │   ├── browser.fixture.ts             # Browser setup fixture
│   │   └── auth.fixture.ts                # Authentication fixture
│   │
│   ├── utils/                             # Utility and helper functions
│   │   ├── logger.ts                      # Winston logging utility
│   │   ├── env.ts                         # Environment configuration
│   │   ├── helpers.ts                     # Common test helpers
│   │   ├── api-client.ts                  # Axios API client
│   │   ├── assertions.ts                  # Custom assertions
│   │   ├── wait-helpers.ts                # Custom wait utilities
│   │   ├── element-interactions.ts        # 45+ element interaction methods
│   │   ├── screenshot-utils.ts            # 12+ screenshot capture methods
│   │   ├── scroll-utils.ts                # 18+ scroll operation methods
│   │   ├── alert-utils.ts                 # 10+ alert handling methods
│   │   ├── window-utils.ts                # 20+ window/tab management methods
│   │   ├── file-utils.ts                  # 16+ file operation methods
│   │   └── index.ts                       # Centralized utility exports
│   │
│   ├── config/                            # Configuration files
│   │   ├── environments.ts                # Environment-specific config
│   │   ├── test-config.ts                 # Global test configuration
│   │   ├── global-setup.ts                # Global test setup
│   │   └── global-teardown.ts             # Global test teardown
│   │
│   └── data/                              # Test data
│       ├── test-users.ts                  # User fixtures
│       ├── test-credentials.json          # API credentials
│       └── fixtures/                      # Additional data fixtures
│
├── tests/                                 # Test files organized by module
│   ├── auth/                              # Authentication tests
│   │   ├── login.spec.ts                  # Login tests
│   │   ├── logout.spec.ts                 # Logout tests
│   │   └── password-reset.spec.ts
│   │
│   ├── user/                              # User functionality tests
│   │   ├── profile.spec.ts
│   │   └── settings.spec.ts
│   │
│   ├── dashboard/                         # Dashboard tests
│   │   └── dashboard.spec.ts
│   │
│   ├── examples/                          # Comprehensive utility examples
│   │   └── utilities-examples.spec.ts     # 15+ real-world test scenarios using all utilities
│   │
│   └── [feature-module]/                  # Additional feature modules
│
├── reports/                               # Test reports (generated)
│   ├── html/                              # HTML report
│   ├── json/                              # JSON report
│   └── screenshots/                       # Failed test screenshots
│
├── results/                               # Test execution artifacts
│   ├── videos/                            # Screen recordings on failure
│   ├── traces/                            # Playwright traces for debugging
│   └── screenshots/                       # Captured screenshots
│
├── logs/                                  # Application logs (generated)
│   ├── test.log                           # General test log
│   └── error.log                          # Error log
│
├── node_modules/                          # Dependencies (generated)
│
├── .vscode/                               # VS Code settings (optional)
│   └── settings.json
│
├── Configuration Files
│   ├── playwright.config.ts               # Playwright configuration
│   ├── tsconfig.json                      # TypeScript configuration
│   ├── .eslintrc.json                     # ESLint configuration
│   ├── .prettierrc                        # Prettier formatter config
│   ├── package.json                       # Project dependencies
│   ├── package-lock.json                  # Dependency lock file
│   │
│   ├── Environment Files
│   ├── .env                               # Local environment variables
│   ├── .env.example                       # Example env file
│   ├── .env.staging                       # Staging environment
│   ├── .env.production                    # Production environment
│   │
│   ├── Source Control
│   ├── .git/                              # Git repository
│   ├── .gitignore                         # Git ignore rules
│   │
│   ├── Documentation
│   ├── README.md                          # Project documentation
│   ├── CONTRIBUTING.md                    # Contribution guidelines
│   ├── TESTING.md                         # Testing guide
│   └── ARCHITECTURE.md                    # Architecture documentation
```

## 🎯 Key Directories

### src/pages/

Contains Page Object Model classes representing different UI pages/screens.

- Base class for common functionality
- Locators and actions specific to each page
- Custom assertions related to page state

### src/utils/

Comprehensive reusable utilities (100+ methods):

**Core Utilities:**

- **logger.ts**: HTTP request/response logging and file logging
- **env.ts**: Environment variable management
- **helpers.ts**: Common test actions
- **api-client.ts**: API request utilities
- **assertions.ts**: Custom assertions
- **wait-helpers.ts**: Custom wait conditions

**Specialized Utilities (New):**

- **element-interactions.ts**: 45+ methods for element manipulation (click, type, select, state checks)
- **screenshot-utils.ts**: 12+ methods for screenshot capture and comparison
- **scroll-utils.ts**: 18+ methods for scroll and viewport operations
- **alert-utils.ts**: 10+ methods for dialog and alert handling
- **window-utils.ts**: 20+ methods for tab and window management
- **file-utils.ts**: 16+ methods for file upload/download operations
- **index.ts**: Centralized exports with quick reference guide

See [Utilities Quick Reference](./UTILITIES_QUICK_REFERENCE.md) for complete method list.

### src/config/

Configuration management:

- Environment configurations (dev, staging, prod)
- Test configuration constants
- Global setup and teardown

### src/data/

Test data organization:

- User fixtures for different roles
- Test credentials
- API test data
- Test data in JSON/CSV format

### src/fixtures/

Playwright fixtures for test setup:

- Browser fixtures
- Authentication fixtures
- Custom test context

### tests/

Test files organized by feature:

- One module per directory
- Descriptive test names
- Proper test tagging

### reports/

Generated test reports and artifacts:

- HTML report
- JSON report
- Failed screenshots
- Videos on failure
- Trace files for debugging

## 📝 File Naming Conventions

| Item         | Convention         | Example          |
| ------------ | ------------------ | ---------------- |
| Page Objects | `[name].page.ts`   | `login.page.ts`  |
| Test Files   | `[name].spec.ts`   | `login.spec.ts`  |
| Utilities    | `[name].ts`        | `logger.ts`      |
| Config       | `[name].ts`        | `test-config.ts` |
| Test Data    | `[type]-[name].ts` | `test-users.ts`  |

## 🏗️ Architecture Patterns

### Page Object Model (POM)

- Each page/screen has a corresponding class
- Selectors are private
- Actions are public methods
- Assertions are page-specific

### Repository Pattern

- Test data centralized in `src/data/`
- Easy to update and maintain

### Configuration Management

- Environment-specific configs
- CLI overridable settings
- Secure credential handling

## 📚 Test Organization & Tags

### Tag Convention

- `@smoke`: Quick sanity tests
- `@regression`: Full test suite
- `@e2e`: End-to-end workflows
- `@ui`: UI-specific tests
- `@api`: API integration tests

### Running Tests by Tag

```bash
npm test -- -g "@smoke"          # Run smoke tests
npm test -- -g "@regression"     # Run regression tests
npm test -- -g "(?!.*@smoke)"    # Exclude smoke tests
```

## 🔄 CI/CD Integration

The framework supports:

- GitHub Actions
- GitLab CI
- Jenkins
- Azure DevOps
- Any CI/CD platform supporting Node.js

## 🚀 Quick Start Commands

```bash
npm install                  # Install dependencies
npm run test                # Run all tests
npm run test:ui             # Run in UI mode
npm run test:debug          # Debug mode
npm run test:smoke          # Smoke tests only
npm run report              # View HTML report
npm run lint                # Run linter
npm run format              # Format code
npm run type-check          # TypeScript validation
```

## 📊 Reports Location

- **HTML**: `reports/html/index.html`
- **JSON**: `reports/json/results.json`
- **JUnit**: `reports/junit.xml`
- **Screenshots**: `results/screenshots/`
- **Videos**: `results/videos/`
- **Traces**: `results/traces/`
- **Logs**: `logs/test.log`

## 🔐 Credentials Management

Sensitive data is managed via:

- Environment variables (`.env`)
- Secure vaults for CI/CD
- Never committed to repository
- Separate files per environment

## ✅ Best Practices Implemented

✓ Page Object Model pattern
✓ Centralized test data
✓ Environment-specific configs
✓ Comprehensive logging
✓ 100+ Reusable utility methods
✓ Extensive documentation with examples

## 📚 Documentation Files

- **[README.md](./README.md)** - Project overview and getting started
- **[QUICK_START.md](./QUICK_START.md)** - Quick start guide
- **[TESTING.md](./TESTING.md)** - Testing guidelines and best practices
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Framework architecture
- **[UTILITIES_QUICK_REFERENCE.md](./UTILITIES_QUICK_REFERENCE.md)** - Cheat sheet for all 100+ utility methods
- **[UTILITIES.md](./UTILITIES.md)** - Comprehensive utilities documentation with examples
- **[UTILITIES_INTEGRATION.md](./UTILITIES_INTEGRATION.md)** - Advanced integration patterns with 7 examples
- **[FILE_TREE.md](./FILE_TREE.md)** - Complete file hierarchy
  ✓ Custom wait helpers
  ✓ API testing support
  ✓ Screenshot on failure
  ✓ Video recording on failure
  ✓ Playwright tracing
  ✓ Test tagging for organization
  ✓ TypeScript for type safety
  ✓ ESLint for code quality
  ✓ Prettier for formatting

This structure supports a large-scale test automation project with proper organization, maintainability, and scalability.

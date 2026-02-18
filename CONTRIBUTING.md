# Contributing Guidelines

## 🤝 How to Contribute

### Before You Start

1. Familiarize yourself with the [framework structure](./STRUCTURE.md)
2. Read the [architecture documentation](./ARCHITECTURE.md)
3. Review the [testing guide](./TESTING.md)
4. Set up your development environment

### Development Setup

```bash
# Clone repository
git clone <repository-url>
cd copilot_framework

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

# Setup environment
cp .env.example .env
```

## 📝 Code Standards

### TypeScript Guidelines

- Use strict mode
- Add type annotations for function parameters and returns
- Avoid `any` types - use proper typing
- Use interfaces for complex objects

```typescript
// ✅ Good
async function login(username: string, password: string): Promise<void> {
  await this.usernameInput.fill(username);
}

// ❌ Bad
async function login(username: any, password: any) {
  // ...
}
```

### Naming Conventions

| Item       | Convention              | Example                          |
| ---------- | ----------------------- | -------------------------------- |
| Classes    | PascalCase              | `LoginPage`, `TestConfig`        |
| Methods    | camelCase               | `login()`, `fillUsername()`      |
| Variables  | camelCase               | `username`, `loginPage`          |
| Constants  | UPPER_SNAKE_CASE        | `MAX_TIMEOUT`, `DEFAULT_URL`     |
| Files      | kebab-case or camelCase | `login.page.ts`, `test-users.ts` |
| Test Files | .spec.ts suffix         | `login.spec.ts`                  |

### Code Style

```typescript
// Use consistent formatting
// - 2 spaces for indentation
// - Single quotes for strings
// - Semicolons required
// - Max line length: 100 characters

// Access modifiers (explicit)
private readonly selector = '...';
protected logger: Logger;
public async method(): Promise<void> {}
```

### Comments

```typescript
// Use JSDoc for public methods
/**
 * Performs login with provided credentials
 * @param username - User email
 * @param password - User password
 * @throws Error if login fails
 */
async login(username: string, password: string): Promise<void> {
  // Implementation
}

// Use inline comments for complex logic
// Retry logic for flaky network
await this.page.waitForTimeout(1000);
```

## 📂 Creating New Tests

### 1. Create Test File

```bash
# File: tests/feature-name/test-name.spec.ts
```

### 2. Use Template

```typescript
import { test, expect } from '@playwright/test';
import { PageName } from '@pages/page-name.page';
import { testData } from '@data/test-data';

test.describe('@tag Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    // Setup
  });

  test('@tag Test description', async ({ page }) => {
    // Arrange
    const page = new PageName(page);

    // Act
    // Assert
  });
});
```

### 3. Key Requirements

- ✅ Descriptive test name
- ✅ Proper tagging (@smoke, @regression, etc.)
- ✅ Arrange-Act-Assert pattern
- ✅ Use page objects
- ✅ Use test data from centralized location
- ✅ Independent of other tests
- ✅ Proper error handling

## 📄 Creating New Page Objects

### 1. Create Page File

```bash
# File: src/pages/page-name.page.ts
```

### 2. Use Template

```typescript
import { BasePage } from './base.page';

/**
 * Page Name - Brief description
 */
export class PageNamePage extends BasePage {
  // Locators (private)
  private readonly element1 = this.page.locator('[selector]');
  private readonly element2 = this.page.locator('[selector]');

  // Actions (public)
  async performAction(param: string): Promise<void> {
    this.logger.info(`Taking action with ${param}`);
    await this.element1.fill(param);
    await this.element2.click();
  }

  // Assertions (public)
  async verifyPageLoaded(): Promise<void> {
    await this.element1.waitFor({ state: 'visible' });
  }
}
```

### Key Guidelines

- ✅ Inherit from `BasePage`
- ✅ Private selectors with descriptive names
- ✅ Public methods for user interactions
- ✅ Use logger for debugging
- ✅ Include JSDoc comments
- ✅ Group related actions
- ✅ Keep assertions simple

## 🛠️ Adding New Utilities

### 1. Create Utility File

```bash
# File: src/utils/utility-name.ts
```

### 2. Use Template

```typescript
import { Logger } from './logger';

/**
 * Brief description of utility
 */
export class UtilityName {
  private logger: Logger = new Logger('UtilityName');

  /**
   * Method description
   * @param param - Parameter description
   * @returns Return value description
   */
  async methodName(param: string): Promise<string> {
    this.logger.info(`Performing action with ${param}`);
    // Implementation
    return result;
  }
}

// Export singleton instance
export const utilityInstance = new UtilityName();
```

## 📊 Test Data Organization

### When Adding Test Data

1. **Add to existing file** if related

   ```typescript
   // src/data/test-users.ts
   export const testUsers = {
     newRoleUser: {
       /* ... */
     },
   };
   ```

2. **Create new file** if distinct
   ```typescript
   // src/data/test-products.ts
   export const testProducts = {
     /* ... */
   };
   ```

### Data Guidelines

- ✅ Use realistic test data
- ✅ Avoid hardcoding in tests
- ✅ Support parameterized tests
- ✅ Include comments explaining data purpose
- ✅ Use environment-specific values where needed

## 🔄 Git Workflow

### Branch Naming

```bash
# Feature
feature/add-new-test-suite

# Fix
fix/flaky-test-in-auth

# Document
docs/add-architecture-guide

# Refactor
refactor/improve-page-object-structure
```

### Commit Messages

```bash
# Good commit messages
git commit -m "feat: add login page tests"
git commit -m "fix: resolve flaky wait condition in dashboard"
git commit -m "refactor: extract common assertions to custom assertions class"
git commit -m "docs: add new testing guidelines"

# Format: [type]: [description]
# Types: feat, fix, refactor, docs, test, chore
```

### Pull Request Template

```markdown
## Description

Brief description of changes

## Type of Change

- [ ] New test suite
- [ ] Bug fix
- [ ] Refactoring
- [ ] Documentation

## Related Issues

Fixes #123

## Testing

- [ ] Ran locally
- [ ] All tests pass
- [ ] No new linting errors

## Checklist

- [ ] Code follows style guide
- [ ] Self-review completed
- [ ] Comments/docs added
- [ ] No breaking changes
```

## 🧪 Testing Your Changes

### Before Submitting PR

```bash
# Run all tests
npm test

# Run specific suite
npm run test:auth

# Check for linting issues
npm run lint

# Format code
npm run format

# Type check
npm run type-check
```

### Continuous Integration

All changes must pass:

- ✅ ESLint checks
- ✅ TypeScript compilation
- ✅ Playwright tests
- ✅ Code coverage thresholds

## 📋 Code Review Process

### What Reviewers Look For

1. **Code Quality**
   - Follows style guide
   - Proper typing
   - Clear naming
   - Comments where needed

2. **Test Quality**
   - Tests are independent
   - Using page objects correctly
   - Data centralized
   - Proper assertions

3. **Architecture**
   - No violations of patterns
   - Proper layering
   - Reusable components
   - Maintainability

4. **Documentation**
   - Comments added
   - JSDoc where needed
   - Related docs updated

## 🐛 Reporting Issues

### Create Issue with Template

```markdown
## Description

What's the issue?

## Steps to Reproduce

1. Step 1
2. Step 2
3. Step 3

## Expected Behavior

What should happen?

## Actual Behavior

What actually happens?

## Environment

- Node version: v18.x
- Framework version: 1.0.0
- OS: Windows/Mac/Linux

## Logs/Screenshots

Attach relevant logs or screenshots
```

## 📚 Documentation

When adding features, update:

- ✅ `README.md` - Usage instructions
- ✅ `TESTING.md` - Testing guide
- ✅ `ARCHITECTURE.md` - Architecture details
- ✅ Code comments - For complex logic
- ✅ JSDoc comments - For public methods

## 🎯 Best Practices

1. **Keep Changes Focused**
   - One feature per PR
   - Related changes only

2. **Write Tests First**
   - Think about edge cases
   - Consider maintenance

3. **Reuse Before Creating**
   - Check existing page objects
   - Check existing utilities
   - Check existing test data

4. **Document Your Code**
   - JSDoc for public APIs
   - Comments for complex logic
   - Keep README updated

5. **Follow DRY Principle**
   - Extract common logic
   - Reuse components
   - Avoid duplication

## 🚀 Release Process

1. **Version Bump**

   ```bash
   npm version minor
   ```

2. **Update CHANGELOG**
   - List new features
   - List bug fixes
   - Reference related issues

3. **Create Release Tag**

   ```bash
   git tag -a v1.1.0 -m "Release 1.1.0"
   ```

4. **Publish Release**
   ```bash
   git push origin main --tags
   ```

## ❓ Questions?

- Check documentation first
- Review existing code for patterns
- Ask in team discussions
- Create discussion issue for questions

## 🙏 Thank You!

Your contributions help make this framework better for everyone!

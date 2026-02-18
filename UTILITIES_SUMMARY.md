# Test Automation Framework - Complete Utilities Summary

## 📊 Overview

This comprehensive Playwright + TypeScript test automation framework includes **100+ reusable utility methods** organized into 6 specialized modules, enabling developers to write efficient, maintainable test automation at enterprise scale.

---

## 🏆 What's Included

### Framework Foundation

- ✅ Complete folder structure for large-scale projects
- ✅ Page Object Model (POM) pattern implementation
- ✅ TypeScript strict mode throughout
- ✅ Comprehensive logging and error handling
- ✅ Environment-specific configuration
- ✅ Global setup/teardown hooks
- ✅ Test data centralization

### 6 Specialized Utility Modules

| Module                   | Methods | Key Features                                                                |
| ------------------------ | ------- | --------------------------------------------------------------------------- |
| **Element Interactions** | 45+     | Click, type, select, state checks, drag/drop, attribute reading             |
| **Screenshots**          | 12+     | Full page, viewport, element capture, baseline comparison, animation frames |
| **Scroll Operations**    | 18+     | Element scrolling, viewport checks, container scrolling, smooth scroll      |
| **Alert Handling**       | 10+     | Alert/confirm/prompt dialogs, message retrieval, type detection             |
| **Window Management**    | 20+     | Tab switching, new tab detection, viewport presets, page listing            |
| **File Operations**      | 16+     | Upload, download, file reading, test file creation, verification            |

**Total: 121 Methods across 6 modules**

---

## 📚 Documentation Provided

### For Quick Learning (5-10 mins)

- [QUICK_START.md](./QUICK_START.md) - Get up and running fast

### For Reference & Lookup (Always available)

- [UTILITIES_QUICK_REFERENCE.md](./UTILITIES_QUICK_REFERENCE.md) - Quick reference guide with 100+ methods organized by category
- Includes common patterns, snippets, and usage examples

### For Deep Learning (30+ mins)

- [UTILITIES.md](./UTILITIES.md) - Comprehensive guide with detailed documentation and 50+ code examples
- [UTILITIES_INTEGRATION.md](./UTILITIES_INTEGRATION.md) - 7 advanced patterns combining utilities (multi-step workflows, data-driven testing, etc.)

### For Example Code

- [tests/examples/utilities-examples.spec.ts](./tests/examples/utilities-examples.spec.ts) - 15+ complete test scenarios showing real-world usage
- [src/pages/product-list.page.ts](./src/pages/product-list.page.ts) - Advanced page object (25+ methods) demonstrating best practices

---

## 🚀 Key Capabilities

### Element Manipulation

```typescript
// Click operations
await elementInteractions.click(page, '#button');
await elementInteractions.clickByText(page, 'Submit');
await elementInteractions.clickByRole(page, 'button', 'Login');

// Text input
await elementInteractions.fill(page, '#email', 'user@test.com');
await elementInteractions.fillMultiple(page, { '#name': 'John', '#age': '30' });

// Selections
await elementInteractions.selectOption(page, '#country', 'USA');
await elementInteractions.selectMultipleOptions(page, '#colors', ['Red', 'Blue']);

// Checkboxes
await elementInteractions.check(page, '#terms');
await elementInteractions.setCheckboxState(page, '#newsletter', true);

// Mouse operations
await elementInteractions.hover(page, '#tooltip');
await elementInteractions.dragAndDrop(page, '#source', '#target');

// Reading data
const text = await elementInteractions.getText(page, '.title');
const value = await elementInteractions.getValue(page, '#input');
const attr = await elementInteractions.getAttribute(page, 'a', 'href');

// State checks
if (await elementInteractions.isVisible(page, '.alert')) { ... }
if (await elementInteractions.isEnabled(page, '#submit')) { ... }
const count = await elementInteractions.getCount(page, '.item');
```

### Screenshot Management

```typescript
// Basic screenshots
await screenshotUtils.takePageScreenshot(page, 'home_page');
await screenshotUtils.takeViewportScreenshot(page, 'viewport_only');
await screenshotUtils.takeElementScreenshot(page, '.dialog', 'modal');

// Advanced screenshots
await screenshotUtils.takeTimestampedScreenshot(page, 'state');
await screenshotUtils.takeFailureScreenshot(page, 'error');
await screenshotUtils.captureSequence(page, 'animation', 5, 200);

// Comparison
const match = await screenshotUtils.compareWithBaseline(page, '.content', 'main');
await screenshotUtils.saveBaseline(page, '.content', 'main');
```

### Scroll Operations

```typescript
// Element scrolling
await scrollUtils.scrollToElement(page, '#target');
await scrollUtils.scrollToElementWithPosition(page, '#item', 'center');

// Relative scrolling
await scrollUtils.scrollDown(page, 300);
await scrollUtils.scrollUp(page, 100);
await scrollUtils.scrollLeft(page, 50);

// Absolute scrolling
await scrollUtils.scrollToTop(page);
await scrollUtils.scrollToBottom(page);
await scrollUtils.scrollTo(page, 100, 200);

// Queries
const inViewport = await scrollUtils.isElementInViewport(page, '#item');
const pos = await scrollUtils.getScrollPosition(page);
const height = await scrollUtils.getScrollHeight(page);

// Container scrolling
await scrollUtils.scrollContainer(page, '.list-container', 300);
```

### Alert & Dialog Handling

```typescript
// Basic dialogs
await alertUtils.acceptAlert(page);
await alertUtils.dismissAlert(page);

// Prompt dialog
await alertUtils.handlePrompt(page, 'user input');

// Detection
if (await alertUtils.isAlertPresent(page)) {
  const msg = await alertUtils.getAlertMessage(page);
}

// Type detection
if (await alertUtils.isConfirmType(page)) { ... }
if (await alertUtils.isPromptType(page)) { ... }
```

### Window & Tab Management

```typescript
// Tab operations
const newPage = await windowUtils.openNewTab(context);
const page2 = await windowUtils.switchToPageByIndex(context, 1);
const page3 = await windowUtils.switchToPageByUrl(context, 'example.com');

// Tab information
const pages = await windowUtils.getAllPages(context);
const count = await windowUtils.getPageCount(context);
const urls = await windowUtils.getAllPageUrls(context);
const titles = await windowUtils.getAllPageTitles(context);

// Viewport presets
await windowUtils.setMobileViewport(page); // 375x812
await windowUtils.setTabletViewport(page); // 768x1024
await windowUtils.setDesktopViewport(page); // 1920x1080
await windowUtils.resizeWindow(page, 1280, 720);
```

### File Operations

```typescript
// Upload files
await fileUtils.uploadFile(page, '#file-input', '/path/to/file.pdf');
await fileUtils.uploadMultipleFiles(page, '#upload', ['/file1', '/file2']);

// Download files
const path = await fileUtils.downloadByClickingLink(page, '#download');
const path2 = await fileUtils.downloadByUrl(page, 'https://example.com/file.csv');
const path3 = await fileUtils.waitForDownload(page, async () => {
  await elementInteractions.click(page, '#export');
});

// File management
const exists = await fileUtils.isFileDownloaded('report.pdf');
const size = await fileUtils.getFileSize('report.pdf');
const files = await fileUtils.getDownloadedFiles();
const latest = await fileUtils.getLatestDownloadedFile();

// Read files
const content = await fileUtils.readFileAsText('data.txt');
const data = await fileUtils.readFileAsJson('config.json');

// Create test files
await fileUtils.createTestFile('test.txt', 'content');
await fileUtils.createTestCsvFile('data.csv', csvData);

// Verification
const hasData = await fileUtils.verifyFileContains('export.csv', 'Expected');
```

### Smart Waiting

```typescript
// Element-specific waits
await waitHelpers.waitForClickable(page, '#button');
await waitHelpers.waitForElementText(page, '.status', 'Complete');
await waitHelpers.waitForElementToDisappear(page, '.spinner');
await waitHelpers.waitForMultipleElements(page, ['.header', '.content']);

// Custom conditions
await waitHelpers.waitForCustomCondition(page, () => page.evaluate(() => window.appReady === true));

// Navigation waits
await waitHelpers.waitForNavigation(page, async () => {
  await elementInteractions.click(page, '#link');
});
```

---

## 💻 Real-World Examples

### Complete User Registration Flow

```typescript
async function registerUser(page, userData) {
  // Navigate and fill form
  await page.goto('/register');
  await elementInteractions.fillMultiple(page, {
    '#firstName': userData.firstName,
    '#lastName': userData.lastName,
    '#email': userData.email,
    '#password': userData.password,
  });

  // Select country
  await elementInteractions.selectOption(page, '#country', userData.country);

  // Check terms
  await elementInteractions.check(page, '#terms');

  // Take screenshot before submit
  await screenshotUtils.takePageScreenshot(page, 'form_filled');

  // Submit
  await elementInteractions.clickAndWaitForNavigation(page, '#submit');

  // Verify success
  await waitHelpers.waitForElementText(page, '.success', 'Success');
}
```

### Complex Search with Filters

```typescript
async function searchWithFilters(page, query, filters) {
  // Search
  await elementInteractions.fill(page, '#search', query);
  await elementInteractions.click(page, '#search-btn');

  // Apply filters
  for (const [selector, value] of Object.entries(filters)) {
    await elementInteractions.selectOption(page, selector, value);
  }

  // Sort
  await elementInteractions.selectOption(page, '#sort', 'Price Low to High');

  // Wait for results
  await waitHelpers.waitForClickable(page, '.result-item');

  // Scroll through results
  await scrollUtils.scrollToElement(page, '.result-item');

  // Get count
  const count = await elementInteractions.getCount(page, '.result-item');
  return count;
}
```

### Multi-Tab Purchase Workflow

```typescript
async function purchaseFlow(page, context, items) {
  // Login
  await page.goto('/login');
  await elementInteractions.fillMultiple(page, {
    '#email': 'user@test.com',
    '#password': 'password123',
  });
  await elementInteractions.clickAndWaitForNavigation(page, '#login-btn');

  // Add items to cart
  for (const item of items) {
    await elementInteractions.fill(page, '#search', item);
    await elementInteractions.click(page, '#search-btn');
    await waitHelpers.waitForClickable(page, '.add-to-cart');
    await elementInteractions.click(page, '.add-to-cart');
  }

  // Checkout
  await scrollUtils.scrollToElement(page, '#checkout-btn');
  await elementInteractions.click(page, '#checkout-btn');

  // Handle payment dialog
  await alertUtils.handlePrompt(page, 'payment-method-id');

  // Verify order
  await waitHelpers.waitForElementText(page, '.confirmation', 'Order Confirmed');
  await screenshotUtils.takePageScreenshot(page, 'order_confirmation');
}
```

### Responsive Design Testing

```typescript
async function testResponsiveDesign(page) {
  const viewports = [
    { name: 'mobile', width: 375, height: 812 },
    { name: 'tablet', width: 768, height: 1024 },
    { name: 'desktop', width: 1920, height: 1080 },
  ];

  for (const viewport of viewports) {
    await windowUtils.resizeWindow(page, viewport.width, viewport.height);
    await screenshotUtils.takePageScreenshot(page, `${viewport.name}_view`);

    // Verify layout
    const mobileMenu = await elementInteractions.isVisible(page, '.mobile-menu');
    const desktopNav = await elementInteractions.isVisible(page, '.desktop-nav');

    if (viewport.name === 'mobile') {
      expect(mobileMenu).toBeTruthy();
      expect(desktopNav).toBeFalsy();
    }
  }
}
```

---

## 🎓 Learning Path

### Phase 1: Basics (30 mins)

1. Read [QUICK_START.md](./QUICK_START.md)
2. Run example tests: `npm test tests/examples/utilities-examples.spec.ts`
3. Review [UTILITIES_QUICK_REFERENCE.md](./UTILITIES_QUICK_REFERENCE.md)

### Phase 2: Common Usage (1-2 hours)

1. Study 5-6 examples from [utilities-examples.spec.ts](./tests/examples/utilities-examples.spec.ts)
2. Review [product-list.page.ts](./src/pages/product-list.page.ts)
3. Write simple test using 2-3 utilities

### Phase 3: Advanced Patterns (2-4 hours)

1. Study [UTILITIES_INTEGRATION.md](./UTILITIES_INTEGRATION.md)
2. Review [UTILITIES.md](./UTILITIES.md) for deep understanding
3. Review advanced page object patterns
4. Write complex multi-step test

### Phase 4: Mastery (Ongoing)

1. Write production tests
2. Create custom page objects
3. Build helper functions for your domain
4. Contribute improvements

---

## ✅ Checklist for Using Utilities

Before running tests:

- [ ] Read [QUICK_START.md](./QUICK_START.md)
- [ ] Run `npm install`
- [ ] Review [UTILITIES_QUICK_REFERENCE.md](./UTILITIES_QUICK_REFERENCE.md)
- [ ] Run example tests to verify setup

When writing tests:

- [ ] Use `waitHelpers` before every interaction
- [ ] Take screenshots at critical points
- [ ] Add meaningful test names with tags
- [ ] Handle errors gracefully
- [ ] Use data-testid or role-based selectors

When debugging:

- [ ] Check generated screenshots
- [ ] Review logs in console
- [ ] Use Playwright Inspector (`npm run test:debug`)
- [ ] Check [UTILITIES_QUICK_REFERENCE.md](./UTILITIES_QUICK_REFERENCE.md) for correct method usage

---

## 📞 Quick Reference Commands

```bash
# Installation
npm install
npx playwright install

# Running Tests
npm test                          # Run all
npm run test:ui                   # UI mode
npm run test:debug                # Debug mode
npm test tests/examples/utilities-examples.spec.ts  # Examples

# Documentation
npm run docs                      # Open docs

# Code Quality
npm run lint                      # Lint
npm run format                    # Format
npm run type-check                # TypeScript check

# Reports
npm run report                    # View HTML report
```

---

## 🎯 Common Utility Selection

**Need to click something?** → `elementInteractions.click()`
**Need to wait for text?** → `waitHelpers.waitForElementText()`
**Need to verify visibility?** → `elementInteractions.isVisible()`
**Need scrolling?** → `scrollUtils.scrollToElement()`
**Need screenshots?** → `screenshotUtils.takePageScreenshot()`
**Need to handle dialogs?** → `alertUtils.acceptAlert()`
**Need tab management?** → `windowUtils.switchToPageByIndex()`
**Need file operations?** → `fileUtils.uploadFile()` or `fileUtils.downloadByClickingLink()`

---

## 📝 Summary Stats

| Metric                       | Count                         |
| ---------------------------- | ----------------------------- |
| Total Utility Methods        | 121                           |
| Test Examples                | 15+                           |
| Documentation Files          | 8                             |
| Code Examples                | 50+                           |
| Lines of Documentation       | 1500+                         |
| Reusable Page Object Methods | 25+                           |
| Module Categories            | 6                             |
| Supported Selectors          | Data-testid, Role, CSS, XPath |
| Viewport Presets             | 3 (mobile, tablet, desktop)   |
| File Operation Types         | 2 (upload, download)          |

---

## 🚀 Start Using Today

1. **Clone or download the framework**
2. **Run `npm install`**
3. **Read [QUICK_START.md](./QUICK_START.md)**
4. **Review [UTILITIES_QUICK_REFERENCE.md](./UTILITIES_QUICK_REFERENCE.md)**
5. **Run example tests**: `npm test tests/examples/`
6. **Start writing your own tests!**

All utilities are ready to use immediately. No configuration needed beyond basic setup.

Happy testing! 🎉

# Comprehensive Utility Methods Guide

## 📚 Overview

The framework provides **6 specialized utility modules** with **100+ reusable methods** covering all common test automation scenarios.

---

## 🎯 Quick Navigation

| Utility                 | Purpose                         | File                      | Methods |
| ----------------------- | ------------------------------- | ------------------------- | ------- |
| **ElementInteractions** | Element manipulation & queries  | `element-interactions.ts` | 45+     |
| **WaitHelpers**         | Custom wait conditions          | `wait-helpers.ts`         | 10+     |
| **ScreenshotUtils**     | Screenshot capture & management | `screenshot-utils.ts`     | 12+     |
| **ScrollUtils**         | Scroll operations & viewport    | `scroll-utils.ts`         | 18+     |
| **AlertUtils**          | Dialog & alert handling         | `alert-utils.ts`          | 10+     |
| **WindowUtils**         | Tab/window management           | `window-utils.ts`         | 20+     |
| **FileUtils**           | File upload/download operations | `file-utils.ts`           | 16+     |

---

## 📦 Element Interactions (45+ Methods)

Comprehensive element manipulation and state checking.

### Clicking

```typescript
import { elementInteractions } from '@utils/element-interactions';

// Basic click
await elementInteractions.click(page, '#button');

// Click with options
await elementInteractions.click(page, '#button', { force: true, delay: 500 });

// Click by text
await elementInteractions.clickByText(page, 'Submit');

// Click by role
await elementInteractions.clickByRole(page, 'button', 'Login');

// Click and wait for navigation
await elementInteractions.clickAndWaitForNavigation(page, '#link');

// Click nth element
await elementInteractions.clickNth(page, '.item', 2);
```

### Typing & Text Input

```typescript
// Type with character delay
await elementInteractions.typeText(page, '#input', 'Hello', { delay: 50 });

// Instant fill
await elementInteractions.fill(page, '#input', 'Test Data');

// Fill multiple fields at once
await elementInteractions.fillMultiple(page, {
  '#email': 'user@example.com',
  '#password': 'password123',
  '#name': 'John Doe',
});

// Append text (preserve existing)
await elementInteractions.appendText(page, '#textarea', ' appended');

// Clear and fill
await elementInteractions.clearAndFill(page, '#input', 'New Value');
```

### Keyboard Operations

```typescript
// Press single key
await elementInteractions.pressKey(page, 'Enter');
await elementInteractions.pressKey(page, 'Tab', 3); // 3 times

// Keyboard shortcuts
await elementInteractions.pressKeyboardShortcut(page, ['Control', 'Shift'], 'S');
```

### Dropdowns & Selection

```typescript
// Select by label
await elementInteractions.selectOption(page, '#country', 'United States');

// Select by value
await elementInteractions.selectOptionByValue(page, '#status', 'active');

// Select multiple options
await elementInteractions.selectMultipleOptions(page, '#tags', ['Sales', 'Support']);

// Get selected option
const selected = await elementInteractions.getSelectedOption(page, '#country');
```

### Checkboxes

```typescript
// Check
await elementInteractions.check(page, '#agree');

// Uncheck
await elementInteractions.uncheck(page, '#newsletter');

// Toggle
const newState = await elementInteractions.toggleCheckbox(page, '#option');

// Set specific state
await elementInteractions.setCheckboxState(page, '#agree', true);

// Check state
const isChecked = await elementInteractions.isChecked(page, '#remember');
```

### Mouse Interactions

```typescript
// Hover
await elementInteractions.hover(page, '#menu');

// Hover and click appeared element
await elementInteractions.hoverAndClick(page, '#menu', '#submenu-item');

// Double click
await elementInteractions.doubleClick(page, '#text');

// Right click (context menu)
await elementInteractions.rightClick(page, '#item');

// Drag and drop
await elementInteractions.dragAndDrop(page, '#source', '#target');

// Drag by coordinates
await elementInteractions.dragByCoordinates(page, '#item', 0, 0, 100, 100);
```

### Focus & Blur

```typescript
// Focus element
await elementInteractions.focus(page, '#input');

// Blur (remove focus)
await elementInteractions.blur(page, '#input');
```

### Reading Data

```typescript
// Get input value
const value = await elementInteractions.getValue(page, '#email');

// Get text content
const text = await elementInteractions.getText(page, '#message');

// Get all text from matching elements
const items = await elementInteractions.getAllText(page, '.list-item');

// Get attribute
const href = await elementInteractions.getAttribute(page, 'a', 'href');

// Get all attributes
const hrefs = await elementInteractions.getAllAttributes(page, 'a', 'href');

// Get text from nth element
const thirdItem = await elementInteractions.getTextNth(page, '.item', 2);
```

### Element State Checking

```typescript
// Check visibility
const visible = await elementInteractions.isVisible(page, '#modal');

// Check if hidden
const hidden = await elementInteractions.isHidden(page, '#spinner');

// Check enabled/disabled
const enabled = await elementInteractions.isEnabled(page, '#button');
const disabled = await elementInteractions.isDisabled(page, '#button');

// Check if exists
const exists = await elementInteractions.exists(page, '#element');

// Get element count
const count = await elementInteractions.getCount(page, '.items');

// Get matching elements
const elements = await elementInteractions.getElements(page, 'li');
```

---

## ⏱️ Wait Utilities (10+ Methods)

Custom wait conditions beyond Playwright's built-in waits.

```typescript
import { waitHelpers } from '@utils/wait-helpers';

// Wait for element with specific text
await waitHelpers.waitForElementText(page, '.message', 'Success');

// Wait for element to be clickable
await waitHelpers.waitForClickable(page, '#button');

// Wait for multiple elements
await waitHelpers.waitForMultipleElements(page, ['#header', '#main', '#footer']);

// Wait for any of multiple elements
const selector = await waitHelpers.waitForAnyElement(page, ['#success', '#error']);

// Wait for attribute to contain value
await waitHelpers.waitForAttributeContains(page, '#status', 'data-status', 'ready');

// Wait for element count
await waitHelpers.waitForElementCount(page, '.item', 5);

// Wait for element to disappear
await waitHelpers.waitForElementToDisappear(page, '.loading');

// Wait for URL change
await waitHelpers.waitForURLNotToContain(page, 'login');

// Wait for JavaScript expression
await waitHelpers.waitForExpression(page, 'document.readyState === "complete"');

// Wait for specific API request
await waitHelpers.waitForRequest(page, '/api/data');
```

---

## 📸 Screenshot Utilities (12+ Methods)

Capture, manage, and compare screenshots.

```typescript
import { screenshotUtils } from '@utils/screenshot-utils';

// Full page screenshot
await screenshotUtils.takePageScreenshot(page, 'homepage');

// Viewport only
await screenshotUtils.takeViewportScreenshot(page, 'current-view');

// Specific element
await screenshotUtils.takeElementScreenshot(page, '#dialog', 'dialog');

// With timestamp
const path = await screenshotUtils.takeTimestampedScreenshot(page, 'test');

// On failure
await screenshotUtils.takeFailureScreenshot(page, 'login_test');

// With description
await screenshotUtils.takeDescriptiveScreenshot(page, 'User confirming email');

// Multiple elements at once
const shots = await screenshotUtils.takeMultipleElementScreenshots(page, {
  header: '#header',
  footer: '#footer',
  content: '#main',
});

// Capture sequence (for animations)
const frames = await screenshotUtils.captureSequence(page, 'animation', 5, 200);

// Baseline comparison
const result = await screenshotUtils.compareWithBaseline(page, 'login', 0.5);

// Manage screenshots
const screenshots = screenshotUtils.getScreenshots();
screenshotUtils.deleteScreenshot('test.png');
screenshotUtils.clearScreenshots();

// Save baseline
await screenshotUtils.saveBaseline(page, 'login_baseline');
```

---

## 📜 Scroll Utilities (18+ Methods)

Handle all scroll and viewport operations.

```typescript
import { scrollUtils } from '@utils/scroll-utils';

// Basic scrolling
await scrollUtils.scrollToElement(page, '#section');
await scrollUtils.scrollToTop(page);
await scrollUtils.scrollToBottom(page);

// Scroll by pixels
await scrollUtils.scrollDown(page, 500);
await scrollUtils.scrollUp(page, 300);
await scrollUtils.scrollRight(page, 200);
await scrollUtils.scrollLeft(page, 100);

// Scroll to coordinates
await scrollUtils.scrollTo(page, 0, 1000);
await scrollUtils.scrollBy(page, 100, 200);

// Smooth scroll
await scrollUtils.smoothScroll(page, 0, 2000, 1000); // 1 second duration

// Element positioning
await scrollUtils.scrollToElementWithPosition(page, '#target', 'center');
await scrollUtils.scrollToRevealBelow(page, '#current');

// Viewport checks
const inViewport = await scrollUtils.isElementInViewport(page, '#element');
const position = await scrollUtils.getElementViewportPosition(page, '#element');

// Scroll info
const scrollPos = await scrollUtils.getScrollPosition(page);
const height = await scrollUtils.getScrollHeight(page);
const viewHeight = await scrollUtils.getViewportHeight(page);
const hasScrolled = await scrollUtils.hasScrolled(page);

// Container scrolling
await scrollUtils.scrollContainer(page, '#scrollable', 500);
const containerPos = await scrollUtils.getContainerScrollPosition(page, '#scrollable');

// Auto-scroll to element
await scrollUtils.scrollUntilElementInViewport(page, '#target');
```

---

## 🚨 Alert Utilities (10+ Methods)

Handle browser dialogs and alerts.

```typescript
import { alertUtils } from '@utils/alert-utils';

// Accept alert
const message = await alertUtils.acceptAlert(page);

// Dismiss alert
const dismissMsg = await alertUtils.dismissAlert(page);

// Generic handler
await alertUtils.handleAlert(page, 'accept');
await alertUtils.handleAlert(page, 'dismiss');

// Prompt dialog
await alertUtils.handlePrompt(page, 'User Input');

// Get message only
const msg = await alertUtils.getAlertMessage(page);

// Check if alert exists
const isPresent = await alertUtils.isAlertPresent(page, 3000);

// Handle multiple alerts
const messages = await alertUtils.handleMultipleAlerts(page, 2, 'accept');

// Dialog type checking
const isAlert = await alertUtils.isAlertType(page);
const isConfirm = await alertUtils.isConfirmType(page);
const isPrompt = await alertUtils.isPromptType(page);
```

---

## 🪟 Window Utilities (20+ Methods)

Manage tabs, windows, and viewports.

```typescript
import { windowUtils } from '@utils/window-utils';

// Page information
const url = await windowUtils.getCurrentUrl(page);
const title = await windowUtils.getPageTitle(page);

// Tab management
const newPage = await windowUtils.openNewTab(context);
const pages = await windowUtils.getAllPages(context);
const count = await windowUtils.getPageCount(context);

// Switch between pages
const page1 = await windowUtils.switchToPageByIndex(context, 0);
const dashPage = await windowUtils.switchToPageByUrl(context, '/dashboard');
const settingsPage = await windowUtils.switchToPageByTitle(context, 'Settings');

// Close pages
await windowUtils.closePage(page);
await windowUtils.closeOtherPages(currentPage);
await windowUtils.closeAllButOne(context, keepPage);

// Wait for new page
const newPage = await windowUtils.waitForNewPage(context, 30000);

// Page listing
const urls = await windowUtils.getAllPageUrls(context);
const titles = await windowUtils.getAllPageTitles(context);

// Viewport management
await windowUtils.resizeWindow(page, 1280, 720);
const size = await windowUtils.getWindowSize(page);
await windowUtils.maximizeWindow(page);

// Preset viewports
await windowUtils.setMobileViewport(page); // 375x812
await windowUtils.setTabletViewport(page); // 768x1024
await windowUtils.setDesktopViewport(page); // 1920x1080
```

---

## 📁 File Utilities (16+ Methods)

Handle file uploads and downloads.

```typescript
import { fileUtils } from '@utils/file-utils';

// File upload
await fileUtils.uploadFile(page, '#upload', './file.pdf');
await fileUtils.uploadMultipleFiles(page, '#upload', ['file1.pdf', 'file2.pdf']);

// Download handling
const path = await fileUtils.waitForDownload(page, async () => {
  await page.locator('#download').click();
});

// Download shortcuts
const downloadPath = await fileUtils.downloadByClickingLink(page, '#download');
const filePath = await fileUtils.downloadByUrl(page, 'https://example.com/file.pdf');

// Downloaded files
const files = await fileUtils.getDownloadedFiles();
const latest = await fileUtils.getLatestDownloadedFile();
const exists = await fileUtils.isFileDownloaded('report.pdf');
const downloaded = await fileUtils.waitForFileDownload('report.pdf', 10000);

// File management
const size = await fileUtils.getFileSize('file.pdf');
await fileUtils.deleteDownloadedFile('file.pdf');
await fileUtils.clearDownloadedFiles();

// File content
const text = await fileUtils.readFileAsText('data.txt');
const json = await fileUtils.readFileAsJson('data.json');
const contains = await fileUtils.verifyFileContains('report.txt', 'completed');

// Create test files
const path = await fileUtils.createTestFile('test.txt', 'content');
const csvPath = await fileUtils.createTestCsvFile('data.csv', [
  ['Name', 'Email'],
  ['John', 'john@example.com'],
]);

// Filter files
const csvFiles = await fileUtils.getFilesWithExtension('.csv');
```

---

## 🔗 Complete Test Example

```typescript
import { test } from '@playwright/test';
import { elementInteractions } from '@utils/element-interactions';
import { screenshotUtils } from '@utils/screenshot-utils';
import { scrollUtils } from '@utils/scroll-utils';
import { alertUtils } from '@utils/alert-utils';
import { windowUtils } from '@utils/window-utils';
import { fileUtils } from '@utils/file-utils';
import { waitHelpers } from '@utils/wait-helpers';

test('Complex workflow with all utilities', async ({ page, context }) => {
  // Page interactions
  await page.goto('/login');
  await elementInteractions.fill(page, '#email', 'user@example.com');
  await elementInteractions.fill(page, '#password', 'password123');
  await elementInteractions.click(page, '#login-btn');

  // Wait for navigation
  await waitHelpers.waitForElementText(page, '.welcome', 'Welcome');

  // Navigation
  await scrollUtils.scrollToElement(page, '#profile-section');
  await elementInteractions.click(page, '#profile-link');

  // Handle alert
  await alertUtils.acceptAlert(page);

  // File operations
  await elementInteractions.click(page, '#upload-btn');
  await fileUtils.uploadFile(page, '#file-input', './test-data.csv');

  // Screenshots
  await screenshotUtils.takePageScreenshot(page, 'profile-page');

  // Download
  const downloadPath = await fileUtils.downloadByClickingLink(page, '#export-btn');

  // New tab
  const newPage = await windowUtils.waitForNewPage(context);
  await elementInteractions.click(page, '#help-link'); // Opens new tab

  // Switch back
  await windowUtils.switchToPageByIndex(context, 0);

  // Viewport
  await windowUtils.setMobileViewport(page);
  await screenshotUtils.takeViewportScreenshot(page, 'mobile-view');
});
```

---

## 📋 Utility Selection Guide

Choose the right utility for your task:

| Task              | Utility             | Method                     |
| ----------------- | ------------------- | -------------------------- |
| Click element     | ElementInteractions | `click()`                  |
| Fill form         | ElementInteractions | `fillMultiple()`           |
| Wait for element  | WaitHelpers         | `waitForClickable()`       |
| Take screenshot   | ScreenshotUtils     | `takePageScreenshot()`     |
| Scroll to element | ScrollUtils         | `scrollToElement()`        |
| Handle alert      | AlertUtils          | `acceptAlert()`            |
| Switch tab        | WindowUtils         | `switchToPageByIndex()`    |
| Upload file       | FileUtils           | `uploadFile()`             |
| Download file     | FileUtils           | `downloadByClickingLink()` |

---

## 💡 Best Practices

✅ **Use specific selectors** - Prefer data-testid over class names
✅ **Explicit waits** - Always wait for elements before interaction
✅ **Error handling** - Wrap operations in try-catch
✅ **Logging** - All utilities log their actions automatically
✅ **Reusability** - Extract common flows into helper methods
✅ **Screenshots** - Capture on important steps
✅ **Cleanup** - Clear downloads/screenshots after tests

---

## 🔄 Integration with Tests

```typescript
// Full integration example
import { test } from '@playwright/test';
import {
  elementInteractions,
  screenshotUtils,
  scrollUtils,
  waitHelpers,
  customAssertions,
} from '@utils/index';

test('End-to-end workflow', async ({ page }) => {
  await page.goto('/app');

  // Fill and submit
  await elementInteractions.fillMultiple(page, {
    '#name': 'John Doe',
    '#email': 'john@example.com',
  });

  // Wait for server
  await elementInteractions.click(page, '#submit');
  await waitHelpers.waitForNetworkIdle(page);

  // Verify
  await customAssertions.assertPageURL(page, /\/success/);

  // Document
  await screenshotUtils.takePageScreenshot(page, 'success');
});
```

---

## 📚 Related Documentation

- [README.md](./README.md) - Main documentation
- [TESTING.md](./TESTING.md) - Test writing guide
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Framework design

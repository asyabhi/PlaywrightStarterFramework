# Test Automation Utilities - Quick Reference Guide

## 🚀 Quick Start

```typescript
import { page } from '@playwright/test';
import {
  elementInteractions,
  screenshotUtils,
  scrollUtils,
  alertUtils,
  windowUtils,
  fileUtils,
  waitHelpers,
} from '@utils/index';

// Element operations
await elementInteractions.click(page, '#button');
await elementInteractions.fill(page, '#input', 'text');

// Wait for readiness
await waitHelpers.waitForClickable(page, '#button');

// Take screenshot
await screenshotUtils.takePageScreenshot(page, 'state');
```

---

## 📋 Element Interactions

### Clicking

| Method                        | Use Case                     | Example                                                              |
| ----------------------------- | ---------------------------- | -------------------------------------------------------------------- |
| `click(selector)`             | Click element                | `await elementInteractions.click(page, '#btn')`                      |
| `clickByText(text)`           | Click by visible text        | `await elementInteractions.clickByText(page, 'Submit')`              |
| `clickByRole(role, name)`     | Click by aria role           | `await elementInteractions.clickByRole(page, 'button', 'Login')`     |
| `clickAndWaitForNavigation()` | Click and wait for page load | `await elementInteractions.clickAndWaitForNavigation(page, '#link')` |
| `clickNth(selector, index)`   | Click nth element            | `await elementInteractions.clickNth(page, '.btn', 2)`                |
| `doubleClick(selector)`       | Double click                 | `await elementInteractions.doubleClick(page, '#canvas')`             |
| `rightClick(selector)`        | Right click                  | `await elementInteractions.rightClick(page, '#menu')`                |

### Text Input

| Method                         | Use Case                         | Example                                                                                      |
| ------------------------------ | -------------------------------- | -------------------------------------------------------------------------------------------- |
| `fill(selector, text)`         | Clear and fill input             | `await elementInteractions.fill(page, '#email', 'user@test.com')`                            |
| `typeText(selector, text)`     | Type text character by character | `await elementInteractions.typeText(page, '#search', 'query')`                               |
| `fillMultiple(fields)`         | Fill multiple fields at once     | `await elementInteractions.fillMultiple(page, {'#name': 'John', '#email': 'john@test.com'})` |
| `appendText(selector, text)`   | Append text to existing          | `await elementInteractions.appendText(page, '#notes', ' - Updated')`                         |
| `clearAndFill(selector, text)` | Clear field completely and fill  | `await elementInteractions.clearAndFill(page, '#search', 'new')`                             |
| `clear(selector)`              | Clear field without filling      | `await elementInteractions.clear(page, '#input')`                                            |

### Selections & Dropdowns

| Method                                    | Use Case                        | Example                                                                            |
| ----------------------------------------- | ------------------------------- | ---------------------------------------------------------------------------------- |
| `selectOption(selector, label)`           | Select by visible label         | `await elementInteractions.selectOption(page, '#country', 'USA')`                  |
| `selectOptionByValue(selector, value)`    | Select by option value          | `await elementInteractions.selectOptionByValue(page, '#status', 'active')`         |
| `selectMultipleOptions(selector, labels)` | Select multiple in multi-select | `await elementInteractions.selectMultipleOptions(page, '#tags', ['Tag1', 'Tag2'])` |
| `getSelectedOption(selector)`             | Get currently selected option   | `const selected = await elementInteractions.getSelectedOption(page, '#dropdown')`  |

### Checkboxes & Toggles

| Method                                | Use Case              | Example                                                               |
| ------------------------------------- | --------------------- | --------------------------------------------------------------------- |
| `check(selector)`                     | Check checkbox        | `await elementInteractions.check(page, '#agree')`                     |
| `uncheck(selector)`                   | Uncheck checkbox      | `await elementInteractions.uncheck(page, '#newsletter')`              |
| `toggleCheckbox(selector)`            | Toggle checkbox state | `await elementInteractions.toggleCheckbox(page, '#option')`           |
| `setCheckboxState(selector, checked)` | Set to specific state | `await elementInteractions.setCheckboxState(page, '#cb', true)`       |
| `isChecked(selector)`                 | Get checkbox state    | `const checked = await elementInteractions.isChecked(page, '#agree')` |

### Mouse Operations

| Method                              | Use Case            | Example                                                                   |
| ----------------------------------- | ------------------- | ------------------------------------------------------------------------- |
| `hover(selector)`                   | Hover over element  | `await elementInteractions.hover(page, '#tooltip')`                       |
| `hoverAndClick(selector)`           | Hover then click    | `await elementInteractions.hoverAndClick(page, '#menu-item')`             |
| `dragAndDrop(source, target)`       | Drag and drop       | `await elementInteractions.dragAndDrop(page, '#source', '#target')`       |
| `dragByCoordinates(selector, x, y)` | Drag by coordinates | `await elementInteractions.dragByCoordinates(page, '#element', 100, 200)` |

### Reading Element Data

| Method                             | Use Case                         | Example                                                                               |
| ---------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------- |
| `getText(selector)`                | Get element text                 | `const text = await elementInteractions.getText(page, '.title')`                      |
| `getTextNth(selector, index)`      | Get text of nth element          | `const text = await elementInteractions.getTextNth(page, 'p', 0)`                     |
| `getAllText(selector)`             | Get all matching elements' text  | `const texts = await elementInteractions.getAllText(page, '.item')`                   |
| `getValue(selector)`               | Get input value                  | `const value = await elementInteractions.getValue(page, '#input')`                    |
| `getAttribute(selector, attr)`     | Get element attribute            | `const href = await elementInteractions.getAttribute(page, 'a', 'href')`              |
| `getAllAttributes(selector, attr)` | Get attributes from all matching | `const classes = await elementInteractions.getAllAttributes(page, 'button', 'class')` |

### Element State

| Method                 | Use Case                | Example                                                            |
| ---------------------- | ----------------------- | ------------------------------------------------------------------ |
| `isVisible(selector)`  | Check if visible        | `if (await elementInteractions.isVisible(page, '.alert')) {...}`   |
| `isHidden(selector)`   | Check if hidden         | `if (await elementInteractions.isHidden(page, '.spinner')) {...}`  |
| `isEnabled(selector)`  | Check if enabled        | `if (await elementInteractions.isEnabled(page, '#submit')) {...}`  |
| `isDisabled(selector)` | Check if disabled       | `if (await elementInteractions.isDisabled(page, '#oldBtn')) {...}` |
| `exists(selector)`     | Check if element exists | `if (await elementInteractions.exists(page, '#notFound')) {...}`   |
| `getCount(selector)`   | Count matching elements | `const count = await elementInteractions.getCount(page, '.item')`  |

---

## ⏱️ Wait Helpers

| Method                                | Use Case                         | Example                                                                                      |
| ------------------------------------- | -------------------------------- | -------------------------------------------------------------------------------------------- |
| `waitForClickable(selector, timeout)` | Wait for element to be clickable | `await waitHelpers.waitForClickable(page, '#btn', 5000)`                                     |
| `waitForElementText(selector, text)`  | Wait for text to appear          | `await waitHelpers.waitForElementText(page, '.status', 'Complete')`                          |
| `waitForElementToDisappear(selector)` | Wait for element to be hidden    | `await waitHelpers.waitForElementToDisappear(page, '.spinner')`                              |
| `waitForMultipleElements(selectors)`  | Wait for all elements            | `await waitHelpers.waitForMultipleElements(page, ['.header', '.content'])`                   |
| `waitForNavigation(callback)`         | Wait for navigation after action | `await waitHelpers.waitForNavigation(page, ()=> click('.link'))`                             |
| `waitForCustomCondition(condition)`   | Wait for custom condition        | `await waitHelpers.waitForCustomCondition(page, () => page.evaluate(() => window.appReady))` |

---

## 📸 Screenshots

| Method                                      | Use Case                      | Example                                                                 |
| ------------------------------------------- | ----------------------------- | ----------------------------------------------------------------------- |
| `takePageScreenshot(filename)`              | Full page screenshot          | `await screenshotUtils.takePageScreenshot(page, 'home_page')`           |
| `takeViewportScreenshot(filename)`          | Viewport only screenshot      | `await screenshotUtils.takeViewportScreenshot(page, 'viewport')`        |
| `takeElementScreenshot(selector, filename)` | Element-only screenshot       | `await screenshotUtils.takeElementScreenshot(page, '.dialog', 'modal')` |
| `takeTimestampedScreenshot(filename)`       | Auto-timestamped filename     | `await screenshotUtils.takeTimestampedScreenshot(page, 'state')`        |
| `takeFailureScreenshot(filename)`           | Screenshot on test failure    | `await screenshotUtils.takeFailureScreenshot(page, 'error_state')`      |
| `captureSequence(filename, frames, delay)`  | Multiple frames for animation | `await screenshotUtils.captureSequence(page, 'animation', 5, 200)`      |

---

## 📜 Scroll Operations

| Method                                       | Use Case                     | Example                                                                  |
| -------------------------------------------- | ---------------------------- | ------------------------------------------------------------------------ |
| `scrollToElement(selector)`                  | Scroll element into view     | `await scrollUtils.scrollToElement(page, '#section')`                    |
| `scrollToElementWithPosition(selector, pos)` | Scroll with alignment        | `await scrollUtils.scrollToElementWithPosition(page, '#item', 'center')` |
| `scrollToTop()`                              | Scroll to top of page        | `await scrollUtils.scrollToTop(page)`                                    |
| `scrollToBottom()`                           | Scroll to bottom of page     | `await scrollUtils.scrollToBottom(page)`                                 |
| `scrollBy(x, y)`                             | Scroll by pixels             | `await scrollUtils.scrollBy(page, 0, 300)`                               |
| `scrollDown(amount)`                         | Scroll down                  | `await scrollUtils.scrollDown(page, 500)`                                |
| `scrollUp(amount)`                           | Scroll up                    | `await scrollUtils.scrollUp(page, 500)`                                  |
| `getScrollPosition()`                        | Get current scroll position  | `const pos = await scrollUtils.getScrollPosition(page)`                  |
| `isElementInViewport(selector)`              | Check if visible in viewport | `if (await scrollUtils.isElementInViewport(page, '#item')) {...}`        |

---

## 🚨 Alert & Dialog Handling

| Method               | Use Case                    | Example                                              |
| -------------------- | --------------------------- | ---------------------------------------------------- |
| `acceptAlert()`      | Click OK on alert           | `await alertUtils.acceptAlert(page)`                 |
| `dismissAlert()`     | Cancel/close alert          | `await alertUtils.dismissAlert(page)`                |
| `handleAlert()`      | Accept alert automatically  | `await alertUtils.handleAlert(page)`                 |
| `handlePrompt(text)` | Enter text in prompt dialog | `await alertUtils.handlePrompt(page, 'user input')`  |
| `getAlertMessage()`  | Get alert message text      | `const msg = await alertUtils.getAlertMessage(page)` |
| `isAlertPresent()`   | Check if alert is showing   | `if (await alertUtils.isAlertPresent(page)) {...}`   |

---

## 🪟 Window & Tab Management

| Method                                | Use Case                 | Example                                                                    |
| ------------------------------------- | ------------------------ | -------------------------------------------------------------------------- |
| `getCurrentUrl()`                     | Get current page URL     | `const url = await windowUtils.getCurrentUrl(page)`                        |
| `getPageTitle()`                      | Get page title           | `const title = await windowUtils.getPageTitle(page)`                       |
| `openNewTab(context)`                 | Open new browser tab     | `const newPage = await windowUtils.openNewTab(context)`                    |
| `switchToPageByIndex(context, index)` | Switch to tab by index   | `const page = await windowUtils.switchToPageByIndex(context, 1)`           |
| `switchToPageByUrl(context, url)`     | Switch to tab by URL     | `const page = await windowUtils.switchToPageByUrl(context, 'example.com')` |
| `waitForNewPage(context)`             | Wait for new tab to open | `const newPage = await windowUtils.waitForNewPage(context)`                |
| `getPageCount(context)`               | Count open tabs          | `const count = await windowUtils.getPageCount(context)`                    |
| `closePage(page)`                     | Close specific tab/page  | `await windowUtils.closePage(page)`                                        |
| `setMobileViewport(page)`             | Set mobile screen size   | `await windowUtils.setMobileViewport(page)`                                |
| `setTabletViewport(page)`             | Set tablet screen size   | `await windowUtils.setTabletViewport(page)`                                |
| `setDesktopViewport(page)`            | Set desktop screen size  | `await windowUtils.setDesktopViewport(page)`                               |

---

## 📁 File Operations

| Method                                     | Use Case                  | Example                                                                      |
| ------------------------------------------ | ------------------------- | ---------------------------------------------------------------------------- |
| `uploadFile(selector, filePath)`           | Upload single file        | `await fileUtils.uploadFile(page, '#upload', '/path/to/file.pdf')`           |
| `uploadMultipleFiles(selector, filePaths)` | Upload multiple files     | `await fileUtils.uploadMultipleFiles(page, '#upload', ['/file1', '/file2'])` |
| `downloadByClickingLink(selector)`         | Download by clicking link | `const path = await fileUtils.downloadByClickingLink(page, '#download')`     |
| `waitForDownload(callback)`                | Wait for file download    | `const path = await fileUtils.waitForDownload(page, () => click('#btn'))`    |
| `isFileDownloaded(filename)`               | Check if file downloaded  | `if (await fileUtils.isFileDownloaded('report.pdf')) {...}`                  |
| `readFileAsText(filename)`                 | Read file as text         | `const content = await fileUtils.readFileAsText('data.txt')`                 |
| `readFileAsJson(filename)`                 | Read file as JSON         | `const data = await fileUtils.readFileAsJson('config.json')`                 |
| `createTestFile(filename, content)`        | Create test file          | `await fileUtils.createTestFile('test.txt', 'content')`                      |
| `createTestCsvFile(filename, data)`        | Create CSV file           | `await fileUtils.createTestCsvFile('data.csv', csvData)`                     |

---

## 🎯 Common Patterns

### Fill and Submit Form

```typescript
await elementInteractions.fillMultiple(page, {
  '#name': 'John',
  '#email': 'john@test.com',
});
await elementInteractions.click(page, '#submit');
await waitHelpers.waitForElementText(page, '.success', 'Success');
```

### Handle Modal/Dialog

```typescript
await elementInteractions.click(page, '#open-modal');
await waitHelpers.waitForClickable(page, '.modal-content');
// ... interact with modal ...
await elementInteractions.click(page, '.modal #close');
await waitHelpers.waitForElementToDisappear(page, '.modal-overlay');
```

### Search and Filter

```typescript
await elementInteractions.fill(page, '#search', 'laptop');
await elementInteractions.selectOption(page, '#category', 'Electronics');
await elementInteractions.click(page, '#search-btn');
await waitHelpers.waitForClickable(page, '.result-item');
const results = await elementInteractions.getCount(page, '.result-item');
```

### Scroll and Click

```typescript
await scrollUtils.scrollToElement(page, '#target-section');
const inView = await scrollUtils.isElementInViewport(page, '#button');
if (inView) {
  await elementInteractions.click(page, '#button');
}
```

### Multi-Tab Operations

```typescript
const newPage = await windowUtils.openNewTab(context);
await newPage.goto('https://example.com');
const originalPage = await windowUtils.switchToPageByIndex(context, 0);
await windowUtils.closePage(newPage);
```

### File Upload & Download

```typescript
// Upload
await fileUtils.uploadFile(page, '#file-input', '/path/to/file.pdf');

// Download
const path = await fileUtils.downloadByClickingLink(page, '#export');
const exists = await fileUtils.isFileDownloaded('export.csv');
const content = await fileUtils.readFileAsText('export.csv');
```

---

## 🎨 Frequently Used Snippets

### Wait for Page Load

```typescript
async function waitForPageLoad(page: Page, timeout = 10000): Promise<void> {
  await page.waitForLoadState('networkidle', { timeout });
}
```

### Responsive Testing

```typescript
const viewports = [
  { name: 'mobile', width: 375, height: 812 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1920, height: 1080 },
];

for (const viewport of viewports) {
  await windowUtils.resizeWindow(page, viewport.width, viewport.height);
  await screenshotUtils.takePageScreenshot(page, `${viewport.name}_view`);
}
```

### Error Handling with Retry

```typescript
async function clickWithRetry(
  page: Page,
  selector: string,
  maxAttempts = 3,
  delay = 500
): Promise<void> {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      await waitHelpers.waitForClickable(page, selector);
      await elementInteractions.click(page, selector);
      return;
    } catch (error) {
      if (i === maxAttempts - 1) throw error;
      await page.waitForTimeout(delay);
    }
  }
}
```

### Assert Multiple Conditions

```typescript
async function verifyProductCard(page: Page, index: number): Promise<void> {
  const selector = `.product-card:nth-child(${index})`;

  // Visible
  await customAssertions.assertElementVisible(page, selector);

  // Has price
  const price = await elementInteractions.getText(page, `${selector} .price`);
  expect(price).toBeTruthy();

  // Has rating
  const rating = await elementInteractions.getAttribute(page, `${selector} .rating`, 'data-value');
  expect(rating).toMatch(/^\d+\.?\d*$/);
}
```

---

## ⚡ Performance Tips

1. **Minimize waits**: Don't wait longer than needed

   ```typescript
   // ✅ GOOD - Exact wait
   await waitHelpers.waitForElementText(page, '.result', 'Complete');

   // ❌ BAD - Arbitrary wait
   await page.waitForTimeout(5000);
   ```

2. **Batch operations**: Group related actions

   ```typescript
   await elementInteractions.fillMultiple(page, { ...fields });
   ```

3. **Take screenshots strategically**: Only at key points
4. **Use efficient selectors**: Prefer data-testid or role-based
5. **Parallelize independent operations** when using multiple pages

---

## 📚 Additional Resources

- [Full Utilities Documentation](./UTILITIES.md)
- [Integration Patterns](./UTILITIES_INTEGRATION.md)
- [Example Tests](./tests/examples/utilities-examples.spec.ts)
- [Product List Page Example](./src/pages/product-list.page.ts)

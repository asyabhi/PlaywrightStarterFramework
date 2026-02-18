# Troubleshooting & FAQ Guide

Quick solutions to common issues and questions.

---

## 🚨 Common Issues

### Installation & Setup

#### Issue: `npm install` fails with node-gyp errors

**Solution:**

```bash
# Windows
npm install --build-from-source

# macOS/Linux
python3 --version  # Ensure Python 3 is installed
npm install
```

#### Issue: `npx playwright install` fails

**Solution:**

```bash
# Clear cache and reinstall
rm -rf ~/.cache/ms-playwright
npx playwright install

# Or provide required dependencies (Linux)
npx playwright install-deps
```

#### Issue: TypeScript compilation errors

**Solution:**

```bash
# Check TypeScript version
npm run type-check

# Rebuild
npm install
npm run build
```

---

### Running Tests

#### Issue: Tests timeout on first run

**Solution:**

```typescript
// Increase timeout in playwright.config.ts
timeout: (60000, // 60 seconds
  // Or for specific test
  test.setTimeout(120000)); // 120 seconds
```

#### Issue: Tests fail with "Element not found"

**Solution:**

```typescript
// Add wait before interaction
await waitHelpers.waitForClickable(page, '#element');
await elementInteractions.click(page, '#element');

// Or check if element exists first
const exists = await elementInteractions.exists(page, '#element');
if (!exists) console.log('Element not found');
```

#### Issue: Tests pass locally but fail in CI/CD

**Solution:**

```bash
# Run with extra diagnostics
npm test -- --verbose

# Collect screenshots
npm test -- --workers=1  # Run serially

# Check reports/
npm run report
```

---

### Element Interactions

#### Issue: `elementInteractions.click()` fails with "Element not clickable"

**Solution:**

```typescript
// Wait for element to be clickable
await waitHelpers.waitForClickable(page, '#button');
await elementInteractions.click(page, '#button');

// Or scroll into view first
await scrollUtils.scrollToElement(page, '#button');
await elementInteractions.click(page, '#button');

// Or use alternative click method
await elementInteractions.clickByText(page, 'ButtonText');
```

#### Issue: `fill()` doesn't fill the input

**Solution:**

```typescript
// Clear first, then fill
await elementInteractions.clearAndFill(page, '#input', 'value');

// Or use typeText for special characters
await elementInteractions.typeText(page, '#input', 'special@char');

// Or check if input is disabled
const disabled = await elementInteractions.isDisabled(page, '#input');
if (disabled) console.log('Input is disabled');
```

#### Issue: `selectOption()` doesn't work

**Solution:**

```typescript
// Verify dropdown is visible
const visible = await elementInteractions.isVisible(page, '#dropdown');

// Try getting current selected value first
const current = await elementInteractions.getSelectedOption(page, '#dropdown');

// If dropdown, use selectOptionByValue instead
await elementInteractions.selectOptionByValue(page, '#dropdown', 'value123');

// Or try clicking and selecting manually
await elementInteractions.click(page, '#dropdown');
await elementInteractions.click(page, 'text=OptionText');
```

---

### Waits & Synchronization

#### Issue: `waitForClickable()` times out

**Solution:**

```typescript
// Check timeout value
await waitHelpers.waitForClickable(page, '#element', 10000); // 10 seconds

// Or wait for visibility first
await waitHelpers.waitForClickable(page, '#element', 5000);
const visible = await elementInteractions.isVisible(page, '#element');
console.log('Visible?', visible);

// Or use custom condition
await waitHelpers.waitForCustomCondition(page, async () => {
  return await elementInteractions.isClickable(page, '#element');
});
```

#### Issue: "Page did not reach navigation URL"

**Solution:**

```typescript
// Don't wait for navigation on all clicks
// Only on clicks that navigate
await waitHelpers.waitForNavigation(page, async () => {
  await elementInteractions.click(page, '#link');
});

// Or use clickAndWaitForNavigation
await elementInteractions.clickAndWaitForNavigation(page, '#link');

// Check URL changed
const url = await windowUtils.getCurrentUrl(page);
console.log('New URL:', url);
```

#### Issue: Tests are flaky, passing/failing randomly

**Solution:**

```typescript
// Add proper waits
await waitHelpers.waitForClickable(page, selector);  // Before click

// Add explicit waits for loading
await waitHelpers.waitForElementToDisappear(page, '.spinner');
await waitHelpers.waitForElementText(page, '.status', 'Complete');

// Increase timeout
timeout: 60000  // in playwright.config.ts

// Run with one worker
npx playwright test --workers=1

// Add retry logic
test.describe('', () => {
  test.describe.configure({ retries: 2 });
  test('my test', () => { ... });
});
```

---

### Screenshots

#### Issue: Screenshots are blurry or cut off

**Solution:**

```typescript
// Use correct screenshot method for your needs
await screenshotUtils.takePageScreenshot(page, 'fullpage'); // Full page
await screenshotUtils.takeViewportScreenshot(page, 'viewport'); // Visible area
await screenshotUtils.takeElementScreenshot(page, '#element', 'element');

// Or ensure element is in viewport
await scrollUtils.scrollToElement(page, '#element');
await screenshotUtils.takeElementScreenshot(page, '#element', 'name');
```

#### Issue: Screenshot directory not created

**Solution:**

```typescript
// Create screenshots directory
import fs from 'fs';
const dir = './screenshots';
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

// Or use fileUtils to create test files
await fileUtils.createTestFile('test.txt', 'content');
```

---

### Scrolling

#### Issue: `scrollToElement()` doesn't work

**Solution:**

```typescript
// Check if element exists first
const exists = await elementInteractions.exists(page, '#element');
console.log('Element exists?', exists);

// Use scrollToElementWithPosition for better control
await scrollUtils.scrollToElementWithPosition(page, '#element', 'center');

// Or scroll manually
await scrollUtils.scrollDown(page, 500);
const inView = await scrollUtils.isElementInViewport(page, '#element');
console.log('In viewport?', inView);
```

#### Issue: Infinite scrolling not working

**Solution:**

```typescript
// Keep scrolling until element appears
let found = false;
let scrolls = 0;
while (!found && scrolls < 10) {
  await scrollUtils.scrollDown(page, 500);
  found = await elementInteractions.isVisible(page, '#target');
  scrolls++;
}
```

---

### Alerts & Dialogs

#### Issue: Alert not dismissed

**Solution:**

```typescript
// Setup listener before action
page.once('dialog', async (dialog) => {
  console.log('Dialog message:', dialog.message());
  await dialog.accept();
});

// Or use utility
await alertUtils.acceptAlert(page);
```

#### Issue: Prompt not getting text input

**Solution:**

```typescript
// Use handlePrompt with text
await alertUtils.handlePrompt(page, 'user input');

// Verify text was entered
const msg = await alertUtils.getAlertMessage(page);
console.log('Alert message:', msg);
```

---

### File Operations

#### Issue: Upload doesn't work

**Solution:**

```typescript
// Check file exists
import fs from 'fs';
const exists = fs.existsSync('/path/to/file');
console.log('File exists?', exists);

// Use absolute path
await fileUtils.uploadFile(page, '#upload', path.resolve('/path/to/file'));

// Or use fileUtils to create test file first
const testFile = await fileUtils.createTestFile('test.txt', 'content');
await fileUtils.uploadFile(page, '#upload', testFile);
```

#### Issue: Download doesn't complete

**Solution:**

```typescript
// Use waitForDownload to properly handle async download
const downloadPath = await fileUtils.waitForDownload(page, async () => {
  await elementInteractions.click(page, '#download-btn');
});

// Or click link directly
const path = await fileUtils.downloadByClickingLink(page, '#download-link');

// Verify file exists
const exists = await fileUtils.isFileDownloaded('expected-name.pdf');
console.log('Download exists?', exists);
```

#### Issue: File content reading fails

**Solution:**

```typescript
// Check file exists first
const size = await fileUtils.getFileSize('file.txt');
console.log('File size:', size);

// Use correct method for file type
const text = await fileUtils.readFileAsText('data.txt');
const json = await fileUtils.readFileAsJson('config.json');

// Handle errors
try {
  const content = await fileUtils.readFileAsText('file.txt');
} catch (error) {
  console.log('Error reading file:', error);
}
```

---

### Multi-Page/Tab Operations

#### Issue: Tab not switching

**Solution:**

```typescript
// Get all pages first
const pages = await windowUtils.getAllPages(context);
console.log('Total pages:', pages.length);

// Switch by index
const page2 = await windowUtils.switchToPageByIndex(context, 1);

// Or switch by URL
const page3 = await windowUtils.switchToPageByUrl(context, 'example.com');

// Verify page switched
const url = await windowUtils.getCurrentUrl(page2);
console.log('Current URL:', url);
```

#### Issue: New tab not detected

**Solution:**

```typescript
// Increase timeout for new page
const newPage = await windowUtils.waitForNewPage(context, 10000);

// Or use alternative method
const pages_before = context.pages().length;
await elementInteractions.click(page, '[target="_blank"]');
await page.waitForTimeout(1000);
const pages_after = context.pages().length;
console.log('Pages increased?', pages_after > pages_before);
```

---

## ❓ FAQ

### General

**Q: How do I know what methods are available?**
A: Check [UTILITIES_QUICK_REFERENCE.md](./UTILITIES_QUICK_REFERENCE.md) for complete list.

**Q: Why is my test slow?**
A: Check for unnecessary waits (`page.waitForTimeout`). Use specific waits instead.

**Q: How do I debug a failing test?**
A: Run `npm run test:debug` to open Playwright Inspector.

**Q: Can I run tests in parallel?**
A: Yes, by default they run in parallel. Use `--workers=1` for serial execution.

**Q: How do I see test output?**
A: Check console logs or run `npm run report` for HTML report.

---

### Selectors

**Q: Which selector should I use?**
A: Best to worst: `data-testid` > `role` > `CSS` > `XPath`

**Q: Why doesn't CSS selector work?**
A: CSS selectors are case-sensitive. Use `[data-testid="button"]` format.

**Q: How do I select by text?**
A: Use `clickByText()` or `text=Text` selector.

**Q: What if selector is dynamic?**
A: Create a function that generates selector dynamically.

---

### Page Objects

**Q: When should I create a page object?**
A: For any page/screen you interact with more than once.

**Q: How do I structure page objects?**
A: See [src/pages/product-list.page.ts](./src/pages/product-list.page.ts) for example.

**Q: Should I put assertions in page objects?**
A: Keep assertions separate, or put them as `verify*` methods in page objects.

**Q: How do I reuse page objects across tests?**
A: Create instance and call methods: `const page = new LoginPage(page);`

---

### Utilities

**Q: Which utility should I use?**
A: Use appropriate utility for the task (elementInteractions for clicks, etc.).

**Q: Can I extend utilities?**
A: Yes, add methods to utility classes in `src/utils/`.

**Q: Do I need to initialize utilities?**
A: No, they're singleton instances. Just import and use.

---

### Troubleshooting

**Q: Tests work locally but fail in CI?**
A: Common issues: timing, environment variables, missing dependencies. Add `--verbose` flag.

**Q: Screenshots not being taken?**
A: Ensure `screenshots/` directory exists or use `screenshotUtils`.

**Q: Logs not showing?**
A: Check log level or redirect to file using logger utility.

---

### Performance

**Q: How do I make tests faster?**
A: Use proper waits (not timeouts), run in parallel, minimize screenshots.

**Q: What's reasonable test duration?**
A: Smoke tests: <30s, Regression: <5 min each, E2E: <10 min per scenario.

**Q: How do I reduce test flakiness?**
A: Add proper waits, increase timeout, use `--workers=1` for debugging.

---

## 🔧 Debugging Tips

### Enable Detailed Logging

```bash
npm test -- --verbose
```

### Screenshot on Failure

```typescript
test.afterEach(async ({ page }) => {
  if (test.info().status !== 'passed') {
    await screenshotUtils.takeFailureScreenshot(page, 'failure');
  }
});
```

### Interactive debugging

```bash
npm run test:debug
```

### Check Element State

```typescript
const visible = await elementInteractions.isVisible(page, '#element');
const enabled = await elementInteractions.isEnabled(page, '#element');
const text = await elementInteractions.getText(page, '#element');
console.log({ visible, enabled, text });
```

### Verify Selector Works

```typescript
const elements = await page.locator('#selector').count();
console.log('Found', elements, 'elements');
```

---

## 📚 Additional Resources

- [UTILITIES_QUICK_REFERENCE.md](./UTILITIES_QUICK_REFERENCE.md) - All methods
- [UTILITIES.md](./UTILITIES.md) - Detailed documentation
- [tests/examples/utilities-examples.spec.ts](./tests/examples/utilities-examples.spec.ts) - Working examples
- [Playwright Docs](https://playwright.dev) - Official documentation

---

**Still stuck?** Review the example tests or check Playwright documentation for specific issues.

# Test Automation Utilities Integration Guide

## Overview

This guide demonstrates advanced patterns for combining utilities to handle complex test scenarios in Playwright + TypeScript test automation.

---

## Table of Contents

1. [Pattern 1: Form Workflows](#pattern-1-form-workflows)
2. [Pattern 2: Multi-Step User Journeys](#pattern-2-multi-step-user-journeys)
3. [Pattern 3: Data-Driven Testing](#pattern-3-data-driven-testing)
4. [Pattern 4: Cross-Page Workflows](#pattern-4-cross-page-workflows)
5. [Pattern 5: Visual Verification](#pattern-5-visual-verification)
6. [Pattern 6: Performance Testing](#pattern-6-performance-testing)
7. [Pattern 7: Error Recovery](#pattern-7-error-recovery)
8. [Best Practices](#best-practices)

---

## Pattern 1: Form Workflows

### Complete Registration Flow with Validation

```typescript
async function registerNewUser(
  page: Page,
  user: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    country: string;
  }
): Promise<void> {
  // Navigate to registration
  await page.goto('/register');

  // Fill all fields at once
  await elementInteractions.fillMultiple(page, {
    '#firstName': user.firstName,
    '#lastName': user.lastName,
    '#email': user.email,
    '#password': user.password,
  });

  // Select dropdown
  await elementInteractions.selectOption(page, '#country', user.country);

  // Check terms
  await elementInteractions.check(page, '#agreeTerms');

  // Take pre-submission screenshot
  await screenshotUtils.takePageScreenshot(page, 'registration_form_filled');

  // Submit
  await elementInteractions.clickAndWaitForNavigation(page, '#submit');

  // Verify success
  await customAssertions.assertElementVisible(page, '.success-message');
}
```

### Multi-Step Form with Navigation Between Steps

```typescript
async function completeMultiStepForm(
  page: Page,
  data: Record<string, Record<string, string>>
): Promise<Map<string, string>> {
  const results = new Map<string, string>();

  for (const [stepName, stepData] of Object.entries(data)) {
    // Fill step fields
    await elementInteractions.fillMultiple(page, stepData);

    // Take step screenshot
    await screenshotUtils.takePageScreenshot(page, `step_${stepName}_completed`);

    // Get step result
    const result = await elementInteractions.getText(page, '.step-result');
    results.set(stepName, result);

    // Click next if not last step
    if (!(await elementInteractions.isHidden(page, '.next-button'))) {
      await elementInteractions.click(page, '.next-button');
      await waitHelpers.waitForClickable(page, '.form-step');
    }
  }

  return results;
}
```

---

## Pattern 2: Multi-Step User Journeys

### Complete Purchase Flow

```typescript
async function completePurchaseJourney(
  page: Page,
  context: BrowserContext,
  items: string[],
  credentials: { email: string; password: string }
): Promise<{ orderId: string; total: number }> {
  // Step 1: Login
  await page.goto('/login');
  await elementInteractions.fillMultiple(page, {
    '#email': credentials.email,
    '#password': credentials.password,
  });
  await elementInteractions.clickAndWaitForNavigation(page, '#login-btn');

  // Step 2: Add items to cart
  for (const item of items) {
    // Navigate to item
    await elementInteractions.fill(page, '#search', item);
    await elementInteractions.click(page, '#search-btn');

    // Wait for results
    await waitHelpers.waitForClickable(page, '.product-item');

    // Click first result
    await elementInteractions.click(page, '.product-item');

    // Add to cart
    await elementInteractions.click(page, '#add-to-cart');

    // Wait for notification
    await waitHelpers.waitForElementText(page, '.notification', 'Added to cart');

    // Take screenshot
    await screenshotUtils.takePageScreenshot(page, `item_added_${item}`);

    // Go back
    await page.goBack();
  }

  // Step 3: Checkout
  await elementInteractions.click(page, '#cart-icon');
  await waitHelpers.waitForClickable(page, '.checkout-btn');

  // Scroll to checkout button
  await scrollUtils.scrollToElement(page, '.checkout-btn');
  await elementInteractions.click(page, '.checkout-btn');

  // Step 4: Shipping
  await page.waitForURL('/checkout/shipping');
  await elementInteractions.selectOption(page, '#shipping-method', 'Standard (5-7 days)');
  await elementInteractions.click(page, '#continue-payment');

  // Step 5: Payment
  await page.waitForURL('/checkout/payment');
  await elementInteractions.fillMultiple(page, {
    '#cardNumber': '4532015112830366',
    '#expiry': '12/25',
    '#cvv': '123',
  });

  // Handle payment dialog
  const orderPage = await waitHelpers.waitForNavigation(page, async () => {
    await elementInteractions.click(page, '#place-order');
  });

  // Step 6: Confirmation
  await waitHelpers.waitForElementText(page, '.order-confirmation', 'Order Confirmed');

  // Extract order details
  const orderId = await elementInteractions.getText(page, '.order-id');
  const totalText = await elementInteractions.getText(page, '.order-total');
  const total = parseFloat(totalText.replace(/[^\d.]/g, ''));

  // Take final screenshot
  await screenshotUtils.takePageScreenshot(page, 'order_confirmation');

  return { orderId, total };
}
```

---

## Pattern 3: Data-Driven Testing

### Parameterized Form Testing

```typescript
async function testFormWithMultipleDataSets(
  page: Page,
  testData: Array<{
    input: Record<string, string>;
    expectedError?: string;
    shouldSucceed?: boolean;
  }>
): Promise<void> {
  for (const testCase of testData) {
    // Navigate to fresh form
    await page.goto('/form');
    await page.reload();

    // Fill form
    await elementInteractions.fillMultiple(page, testCase.input);

    // Take before screenshot
    await screenshotUtils.takeDescriptiveScreenshot(
      page,
      `form_${JSON.stringify(testCase.input).slice(0, 20)}`
    );

    // Submit
    await elementInteractions.click(page, '#submit');

    // Verify result
    if (testCase.shouldSucceed === false && testCase.expectedError) {
      // Expect error
      await waitHelpers.waitForElementText(page, '.error-message', testCase.expectedError);
      const errorVisible = await elementInteractions.isVisible(page, '.error-message');
      expect(errorVisible).toBeTruthy();
    } else {
      // Expect success
      await waitHelpers.waitForElementText(page, '.success-message', 'Success');
      const successVisible = await elementInteractions.isVisible(page, '.success-message');
      expect(successVisible).toBeTruthy();
    }
  }
}
```

---

## Pattern 4: Cross-Page Workflows

### Multi-Tab Document Verification

```typescript
async function verifyDocumentAcrossPages(
  page: Page,
  context: BrowserContext,
  documentKey: string
): Promise<void> {
  // Get initial page count
  const initialPageCount = await windowUtils.getPageCount(context);

  // Open document preview
  await elementInteractions.click(page, `[data-doc-key="${documentKey}"]`);

  // Wait for new tab
  const previewPage = await windowUtils.waitForNewPage(context);

  // Verify pages open
  const pageCount = await windowUtils.getPageCount(context);
  expect(pageCount).toBe(initialPageCount + 1);

  // Get original and new page data
  const originalUrl = await windowUtils.getCurrentUrl(page);
  const previewUrl = await windowUtils.getCurrentUrl(previewPage);
  expect(previewUrl).toContain('/preview');

  // Verify document content on preview page
  await scrollUtils.scrollToElement(previewPage, '.document-content');
  const documentTitle = await elementInteractions.getText(previewPage, '.document-title');
  expect(documentTitle).toContain(documentKey);

  // Take screenshots from both pages
  await screenshotUtils.takePageScreenshot(page, `document_list`);
  await screenshotUtils.takePageScreenshot(previewPage, `document_preview`);

  // Close preview page
  await windowUtils.closePage(previewPage);

  // Verify back to one page
  const finalPageCount = await windowUtils.getPageCount(context);
  expect(finalPageCount).toBe(initialPageCount);
}
```

---

## Pattern 5: Visual Verification

### Screenshot Comparison in Page Object

```typescript
async function captureAndComparePageStates(page: Page): Promise<void> {
  // Initial state
  await page.goto('/dashboard');
  await withoutAnimation(page, async () => {
    await screenshotUtils.takePageScreenshot(page, 'dashboard_initial');
  });

  // After interaction 1
  await elementInteractions.click(page, '#expand-section');
  await waitHelpers.waitForClickable(page, '.section-expanded');
  await withoutAnimation(page, async () => {
    await screenshotUtils.takePageScreenshot(page, 'dashboard_expanded');
  });

  // Take element-specific screenshots
  const widgets = await elementInteractions.getElements(page, '.widget');
  for (let i = 0; i < widgets.length; i++) {
    await screenshotUtils.takeElementScreenshot(page, `.widget:nth-child(${i + 1})`, `widget_${i}`);
  }

  // Compare with baseline
  const baselineExists = await fileUtils.getFileSize('baselines/dashboard_initial.png');
  if (baselineExists) {
    const comparison = await screenshotUtils.compareWithBaseline(
      page,
      '.dashboard-content',
      'dashboard_initial'
    );
    expect(comparison.matchPercentage).toBeGreaterThan(95);
  }
}

async function withoutAnimation(page: Page, callback: () => Promise<void>): Promise<void> {
  // Disable animations
  await page.addStyleTag({
    content: '*{animation: none !important; transition: none !important;}',
  });

  await callback();

  // Re-enable animations
  await page.addStyleTag({
    content: '*{animation: auto; transition: auto;}',
  });
}
```

---

## Pattern 6: Performance Testing

### Measure Interaction Performance

```typescript
async function measureInteractionPerformance(page: Page): Promise<{
  pageLoadTime: number;
  interactionTime: number;
  renderTime: number;
}> {
  // Measure page load
  const navigationTiming = await page.evaluate(() => {
    const perf = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    return {
      loadTime: perf.loadEventEnd - perf.loadEventStart,
      domContentLoaded: perf.domContentLoadedEventEnd - perf.domContentLoadedEventStart,
    };
  });

  // Measure interaction
  const startTime = Date.now();
  await elementInteractions.click(page, '#slow-button');
  await waitHelpers.waitForElementText(page, '.result-indicator', 'Complete');
  const interactionTime = Date.now() - startTime;

  // Measure render
  const renderStart = Date.now();
  await page.evaluate(() => {
    return new Promise<void>((resolve) => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => resolve());
      });
    });
  });
  const renderTime = Date.now() - renderStart;

  console.log(`Page Load: ${navigationTiming.loadTime}ms`);
  console.log(`Interaction: ${interactionTime}ms`);
  console.log(`Render: ${renderTime}ms`);

  return {
    pageLoadTime: navigationTiming.loadTime,
    interactionTime,
    renderTime,
  };
}
```

---

## Pattern 7: Error Recovery

### Resilient Test with Retry Logic

```typescript
async function clickWithRetry(
  page: Page,
  selector: string,
  maxAttempts: number = 3
): Promise<void> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      // Wait for element to be clickable
      await waitHelpers.waitForClickable(page, selector);

      // Click element
      await elementInteractions.click(page, selector);

      return; // Success
    } catch (error) {
      lastError = error as Error;
      console.log(`Attempt ${attempt} failed: ${lastError.message}`);

      // Take failure screenshot
      await screenshotUtils.takeFailureScreenshot(page, `click_retry_attempt_${attempt}`);

      // Wait before retry
      if (attempt < maxAttempts) {
        await page.waitForTimeout(500 * attempt); // Exponential backoff
      }
    }
  }

  throw new Error(
    `Failed to click ${selector} after ${maxAttempts} attempts: ${lastError?.message}`
  );
}

async function robustFormFill(
  page: Page,
  fields: Record<string, string>,
  maxAttempts: number = 3
): Promise<void> {
  for (const [selector, value] of Object.entries(fields)) {
    let success = false;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        // Wait for field
        await waitHelpers.waitForClickable(page, selector);

        // Clear existing value
        await elementInteractions.clear(page, selector);

        // Fill with text
        await elementInteractions.typeText(page, selector, value);

        // Verify value
        const filledValue = await elementInteractions.getValue(page, selector);
        expect(filledValue).toBe(value);

        success = true;
        break;
      } catch (error) {
        console.log(`Attempt ${attempt} to fill ${selector} failed`);

        if (attempt === maxAttempts) {
          throw error;
        }

        await page.waitForTimeout(300);
      }
    }

    if (!success) {
      throw new Error(`Failed to fill field ${selector}`);
    }
  }
}
```

---

## Best Practices

### 1. Use `waitHelpers` Before Every Interaction

```typescript
// ❌ AVOID
await elementInteractions.click(page, '#button');

// ✅ GOOD
await waitHelpers.waitForClickable(page, '#button');
await elementInteractions.click(page, '#button');
```

### 2. Take Screenshots at Key Points

```typescript
// ✅ GOOD - Track state changes
await screenshotUtils.takePageScreenshot(page, 'before_action');
await elementInteractions.click(page, '#action');
await screenshotUtils.takePageScreenshot(page, 'after_action');
```

### 3. Use Comprehensive Assertions

```typescript
// ❌ AVOID - Generic assertions
const text = await page.textContent('.element');
expect(text).toBeDefined();

// ✅ GOOD - Custom comprehensive assertions
await customAssertions.assertElementVisible(page, '.element');
await customAssertions.assertElementContainsText(page, '.element', 'Expected Text');
```

### 4. Clean Up Resources

```typescript
test.afterEach(async ({ page, context }) => {
  // Clear downloads
  await fileUtils.clearDownloadedFiles();

  // Delete screenshots
  await screenshotUtils.clearScreenshots();

  // Close extra pages
  const pages = context.pages();
  for (const p of pages.slice(1)) {
    await windowUtils.closePage(p);
  }
});
```

### 5. Use Descriptive Selector Strategy

```typescript
// ✅ BEST - Use data-testid or accessible selectors
await elementInteractions.click(page, '[data-testid="submit-button"]');

// ✅ GOOD - Use role-based selectors
await elementInteractions.click(page, 'button[type="submit"]');

// ❌ AVOID - Overly complex CSS
await elementInteractions.click(page, 'div.container > div:nth-child(3) > button');
```

### 6. Extract Common Workflows into Helper Functions

```typescript
// ✅ GOOD - Reusable helper
async function login(page: Page, email: string, password: string): Promise<void> {
  await page.goto('/login');
  await elementInteractions.fillMultiple(page, { '#email': email, '#password': password });
  await elementInteractions.clickAndWaitForNavigation(page, '#login-btn');
}

// Use in multiple tests
test('User can update profile after login', async ({ page }) => {
  await login(page, 'user@example.com', 'password123');
  // Continue with test...
});
```

---

## Integration Checklist

- [ ] Import all needed utilities at test file top
- [ ] Initialize page/context in `beforeEach` hook
- [ ] Add wait helpers before every interaction
- [ ] Take screenshots at critical points
- [ ] Use data-driven approach for multiple scenarios
- [ ] Implement error recovery with retry logic
- [ ] Clean up resources in `afterEach` hook
- [ ] Use meaningful test names with `@tags` for categorization
- [ ] Log important steps with Logger utility
- [ ] Verify both visual and functional aspects

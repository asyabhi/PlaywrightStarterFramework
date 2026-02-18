import { test, expect } from '@playwright/test';
import { elementInteractions } from '@utils/element-interactions';
import { screenshotUtils } from '@utils/screenshot-utils';
import { scrollUtils } from '@utils/scroll-utils';
import { alertUtils } from '@utils/alert-utils';
import { windowUtils } from '@utils/window-utils';
import { fileUtils } from '@utils/file-utils';
import { waitHelpers } from '@utils/wait-helpers';
import { customAssertions } from '@utils/assertions';

/**
 * Practical Examples Using Comprehensive Utility Methods
 *
 * Real-world test scenarios demonstrating all utility capabilities
 */

test.describe('Complete Utility Examples', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // ═══════════════════════════════════════════════════════════════
  // EXAMPLE 1: Form Filling & Submission
  // ═══════════════════════════════════════════════════════════════

  test('@example Form submission with multiple fields', async ({ page }) => {
    // Fill all fields at once
    await elementInteractions.fillMultiple(page, {
      '#firstName': 'John',
      '#lastName': 'Doe',
      '#email': 'john@example.com',
      '#phone': '555-0123',
    });

    // Select country
    await elementInteractions.selectOption(page, '#country', 'United States');

    // Check terms agreement
    await elementInteractions.check(page, '#terms');

    // Submit
    await elementInteractions.click(page, '#submit');

    // Wait for success message
    await waitHelpers.waitForElementText(page, '.success', 'Form submitted');

    // Verify
    await customAssertions.assertElementVisible(page, '.success');
  });

  // ═══════════════════════════════════════════════════════════════
  // EXAMPLE 2: Complex Table Interaction
  // ═══════════════════════════════════════════════════════════════

  test('@example Interact with table rows and verify data', async ({ page }) => {
    // Click edit button on second row
    await elementInteractions.clickNth(page, '.table-row .edit-btn', 1);

    // Wait for edit form
    await waitHelpers.waitForClickable(page, '#edit-form');

    // Get and verify row data
    const name = await elementInteractions.getTextNth(page, '.table-row', 1);
    expect(name).toContain('Expected Name');

    // Update form
    await elementInteractions.clearAndFill(page, '#name', 'Updated Name');

    // Submit changes
    await elementInteractions.clickAndWaitForNavigation(page, '#save');
  });

  // ═══════════════════════════════════════════════════════════════
  // EXAMPLE 3: Dynamic Element Waiting
  // ═══════════════════════════════════════════════════════════════

  test('@example Wait for dynamically loaded content', async ({ page }) => {
    // Click to load data
    await elementInteractions.click(page, '#load-data');

    // Wait for multiple elements to appear
    await waitHelpers.waitForMultipleElements(page, ['.data-item', '.data-header', '.data-footer']);

    // Wait for specific element text
    await waitHelpers.waitForElementText(page, '.status', 'Loaded');

    // Get count
    const itemCount = await elementInteractions.getCount(page, '.data-item');
    expect(itemCount).toBeGreaterThan(0);
  });

  // ═══════════════════════════════════════════════════════════════
  // EXAMPLE 4: Dialog & Alert Handling
  // ═══════════════════════════════════════════════════════════════

  test('@example Handle alerts and dialogs', async ({ page, context }) => {
    // Delete action triggers confirmation
    await elementInteractions.click(page, '#delete-btn');

    // Handle confirm dialog
    const message = await alertUtils.dismissAlert(page);
    expect(message).toContain('Are you sure');

    // Click delete again
    await elementInteractions.click(page, '#delete-btn');

    // Accept this time
    await alertUtils.acceptAlert(page);

    // Verify deletion
    await customAssertions.assertElementHidden(page, '#item');
  });

  // ═══════════════════════════════════════════════════════════════
  // EXAMPLE 5: File Upload with Verification
  // ═══════════════════════════════════════════════════════════════

  test('@example Upload file and verify success', async ({ page }) => {
    // Create test file
    const testFile = await fileUtils.createTestFile('test-upload.txt', 'Test content for upload');

    // Upload file
    await fileUtils.uploadFile(page, '#file-input', testFile);

    // Wait for upload to complete
    await waitHelpers.waitForElementText(page, '.upload-status', 'Uploaded');

    // Take screenshot of success state
    await screenshotUtils.takeElementScreenshot(page, '.upload-success', 'file_uploaded');

    // Verify file in list
    const files = await elementInteractions.getAllText(page, '.file-list-item');
    expect(files.some((f) => f.includes('test-upload'))).toBeTruthy();
  });

  // ═══════════════════════════════════════════════════════════════
  // EXAMPLE 6: Download & Verification
  // ═══════════════════════════════════════════════════════════════

  test('@example Download file and verify content', async ({ page }) => {
    // Download export
    const downloadPath = await fileUtils.downloadByClickingLink(page, '#export-csv');

    // Verify file exists
    const exists = await fileUtils.isFileDownloaded('export.csv');
    expect(exists).toBeTruthy();

    // Verify file contains expected data
    const hasData = await fileUtils.verifyFileContains('export.csv', 'ExpectedHeader');
    expect(hasData).toBeTruthy();

    // Get file size
    const size = await fileUtils.getFileSize('export.csv');
    expect(size).toBeGreaterThan(100);
  });

  // ═══════════════════════════════════════════════════════════════
  // EXAMPLE 7: Scroll-Heavy Page Interaction
  // ═══════════════════════════════════════════════════════════════

  test('@example Scroll through long page and interact', async ({ page }) => {
    // Scroll to section
    await scrollUtils.scrollToElement(page, '#reviews-section');

    // Check if in viewport
    const inViewport = await scrollUtils.isElementInViewport(page, '#reviews-section');
    expect(inViewport).toBeTruthy();

    // Scroll down more
    await scrollUtils.scrollDown(page, 300);

    // Find and click review button
    await elementInteractions.click(page, '.review-button');

    // Scroll back to top
    await scrollUtils.scrollToTop(page);

    // Verify position
    const pos = await scrollUtils.getScrollPosition(page);
    expect(pos.y).toBeLessThan(100);
  });

  // ═══════════════════════════════════════════════════════════════
  // EXAMPLE 8: Multi-Tab Navigation
  // ═══════════════════════════════════════════════════════════════

  test('@example Handle multiple tabs and windows', async ({ page, context }) => {
    // Get initial page count
    const initialCount = await windowUtils.getPageCount(context);

    // Click link that opens in new tab
    await elementInteractions.click(page, 'a[target="_blank"]');

    // Wait for new tab
    const newPage = await windowUtils.waitForNewPage(context);

    // Verify new page opened
    const newCount = await windowUtils.getPageCount(context);
    expect(newCount).toBe(initialCount + 1);

    // Get all URLs
    const urls = await windowUtils.getAllPageUrls(context);
    expect(urls.length).toBeGreaterThan(1);

    // Switch back to original
    const originalPage = await windowUtils.switchToPageByIndex(context, 0);
    expect(originalPage).toBe(page);

    // Close new page
    await windowUtils.closePage(newPage);
  });

  // ═══════════════════════════════════════════════════════════════
  // EXAMPLE 9: Responsive Design Testing
  // ═══════════════════════════════════════════════════════════════

  test('@example Test responsive layout', async ({ page }) => {
    // Get original size
    const desktopSize = await windowUtils.getWindowSize(page);
    await screenshotUtils.takeViewportScreenshot(page, 'desktop_view');

    // Switch to tablet
    await windowUtils.setTabletViewport(page);
    await screenshotUtils.takeViewportScreenshot(page, 'tablet_view');

    // Verify tablet-specific elements
    const mobileMenu = await elementInteractions.isVisible(page, '.mobile-menu');
    expect(mobileMenu).toBeTruthy();

    // Switch to mobile
    await windowUtils.setMobileViewport(page);
    await screenshotUtils.takeViewportScreenshot(page, 'mobile_view');

    // Back to desktop
    await windowUtils.resizeWindow(page, desktopSize!.width, desktopSize!.height);
  });

  // ═══════════════════════════════════════════════════════════════
  // EXAMPLE 10: Drag & Drop with Screenshots
  // ═══════════════════════════════════════════════════════════════

  test('@example Drag and drop operation', async ({ page }) => {
    // Take before screenshot
    await screenshotUtils.takePageScreenshot(page, 'before_drag');

    // Drag element
    await elementInteractions.dragAndDrop(page, '#draggable', '#drop-zone');

    // Wait for drop to complete
    await waitHelpers.waitForElementText(page, '.drop-notification', 'Accepted');

    // Take after screenshot
    await screenshotUtils.takePageScreenshot(page, 'after_drag');

    // Verify success
    const items = await elementInteractions.getAllText(page, '#drop-zone .item');
    expect(items.length).toBeGreaterThan(0);
  });

  // ═══════════════════════════════════════════════════════════════
  // EXAMPLE 11: Modal/Dialog Interaction
  // ═══════════════════════════════════════════════════════════════

  test('@example Interact with modal dialog', async ({ page }) => {
    // Open modal
    await elementInteractions.click(page, '#open-modal');

    // Wait for modal to appear
    await waitHelpers.waitForClickable(page, '.modal-content');

    // Fill form in modal
    await elementInteractions.fill(page, '.modal #email', 'test@example.com');
    await elementInteractions.selectOption(page, '.modal #reason', 'Feedback');

    // Scroll within modal
    await scrollUtils.scrollToElement(page, '.modal #submit');

    // Submit
    await elementInteractions.click(page, '.modal #submit');

    // Wait for modal to close
    await waitHelpers.waitForElementToDisappear(page, '.modal-overlay');

    // Verify success
    await customAssertions.assertElementVisible(page, '.success-message');
  });

  // ═══════════════════════════════════════════════════════════════
  // EXAMPLE 12: Complex Form with Conditional Fields
  // ═══════════════════════════════════════════════════════════════

  test('@example Conditional form fields', async ({ page }) => {
    // Select option that shows additional fields
    await elementInteractions.selectOption(page, '#type', 'Business');

    // Wait for conditional fields
    await waitHelpers.waitForClickable(page, '#company-field');

    // Fill conditional fields
    await elementInteractions.fillMultiple(page, {
      '#company': 'Acme Corp',
      '#tax-id': '12-3456789',
    });

    // Handle nested checkboxes
    const checkboxes = await elementInteractions.getCount(page, '.option input[type="checkbox"]');
    for (let i = 0; i < checkboxes; i++) {
      const isChecked = await elementInteractions.isChecked(
        page,
        `.option:nth-child(${i + 1}) input`
      );
      if (!isChecked) {
        await elementInteractions.checkNth(page, '.option input', i);
      }
    }

    // Submit
    await elementInteractions.click(page, '#submit');
    await waitHelpers.waitForElementText(page, '.result', 'Success');
  });

  // ═══════════════════════════════════════════════════════════════
  // EXAMPLE 13: Data Table Pagination
  // ═══════════════════════════════════════════════════════════════

  test('@example Navigate paginated table', async ({ page }) => {
    // Get initial row count
    let rowCount = await elementInteractions.getCount(page, '.table tbody tr');
    expect(rowCount).toBe(10);

    // Go to next page
    await elementInteractions.click(page, '.pagination .next');

    // Wait for new data
    await waitHelpers.waitForElementToDisappear(page, '.loading');

    // Verify different data
    const firstRow = await elementInteractions.getTextNth(page, 'tbody tr', 0);
    expect(firstRow).not.toEqual('Row 1');

    // Take screenshots of each page
    for (let i = 0; i < 3; i++) {
      await screenshotUtils.takePageScreenshot(page, `table_page_${i + 1}`);
      if (await elementInteractions.isEnabled(page, '.pagination .next')) {
        await elementInteractions.click(page, '.pagination .next');
        await page.waitForTimeout(500);
      }
    }
  });

  // ═══════════════════════════════════════════════════════════════
  // EXAMPLE 14: Animation & Transition Testing
  // ═══════════════════════════════════════════════════════════════

  test('@example Capture animation frames', async ({ page }) => {
    // Click to start animation
    await elementInteractions.click(page, '#animate-button');

    // Capture sequence during animation
    const frames = await screenshotUtils.captureSequence(page, 'animation_sequence', 8, 250);

    expect(frames.length).toBe(8);
    expect(frames[0]).toBeTruthy();
  });

  // ═══════════════════════════════════════════════════════════════
  // EXAMPLE 15: Complex Search with Filters
  // ═══════════════════════════════════════════════════════════════

  test('@example Search with advanced filters', async ({ page }) => {
    // Fill search
    await elementInteractions.fill(page, '#search', 'laptop');

    // Apply filters
    await elementInteractions.checkMultiple(page, ['#filter-price-500', '#filter-brand-dell']);

    // Select sorting
    await elementInteractions.selectOption(page, '#sort', 'Price Low to High');

    // Search
    await elementInteractions.click(page, '#search-btn');

    // Wait for results
    await waitHelpers.waitForMultipleElements(page, ['.result-item', '.result-count']);

    // Get results
    const results = await elementInteractions.getCount(page, '.result-item');
    expect(results).toBeGreaterThan(0);

    // Scroll through results
    await scrollUtils.scrollToElement(page, '.result-item');
    await screenshotUtils.takePageScreenshot(page, 'search_results');
  });
});

// ═══════════════════════════════════════════════════════════════
// HELPER EXTENSION METHODS (Add to element-interactions.ts)
// ═══════════════════════════════════════════════════════════════

// Useful extensions not shown above:
export async function checkMultiple(page: Page, selectors: string[]): Promise<void> {
  for (const selector of selectors) {
    await elementInteractions.check(page, selector);
  }
}

export async function fillAndSubmit(
  page: Page,
  fields: Record<string, string>,
  submitSelector: string = 'button[type="submit"]'
): Promise<void> {
  await elementInteractions.fillMultiple(page, fields);
  await elementInteractions.click(page, submitSelector);
}

/**
 * Centralized exports for all utility classes
 * Import commonly used utilities from this file for convenience
 */

// Existing utilities
export { Logger } from './logger';
export { EnvConfig } from './env';
export { TestHelpers, testHelpers } from './helpers';
export { APIClient, apiClient } from './api-client';
export { CustomAssertions, customAssertions } from './assertions';
export { WaitHelpers, waitHelpers } from './wait-helpers';

// New specialized utilities
export { ElementInteractions, elementInteractions } from './element-interactions';
export { ScreenshotUtils, screenshotUtils } from './screenshot-utils';
export { ScrollUtils, scrollUtils } from './scroll-utils';
export { AlertUtils, alertUtils } from './alert-utils';
export { WindowUtils, windowUtils } from './window-utils';
export { FileUtils, fileUtils } from './file-utils';

/**
 * Quick reference for all available utilities:
 *
 * ═══════════════════════════════════════════════════════════════
 * ELEMENT INTERACTIONS (elementInteractions)
 * ═══════════════════════════════════════════════════════════════
 * - click, clickByText, clickByRole
 * - typeText, fill, fillMultiple, appendText
 * - pressKey, pressKeyboardShortcut
 * - selectOption, selectOptionByValue, selectMultipleOptions
 * - check, uncheck, toggleCheckbox, setCheckboxState
 * - hover, hoverAndClick, doubleClick, rightClick
 * - dragAndDrop, dragByCoordinates
 * - focus, blur, clear, clearAndFill
 * - getValue, getText, getAllText, getAttribute, getAllAttributes
 * - isEnabled, isDisabled, isChecked, isVisible, isHidden, exists
 * - getCount, getElements, clickNth, getTextNth
 *
 * ═══════════════════════════════════════════════════════════════
 * WAIT UTILITIES (waitHelpers)
 * ═══════════════════════════════════════════════════════════════
 * - waitForElementText
 * - waitForClickable
 * - waitForMultipleElements
 * - waitForAnyElement
 * - waitForAttributeContains
 * - waitForElementCount
 * - waitForElementToDisappear
 * - waitForURLNotToContain
 * - waitForExpression
 * - waitForRequest
 *
 * ═══════════════════════════════════════════════════════════════
 * SCREENSHOT UTILITIES (screenshotUtils)
 * ═══════════════════════════════════════════════════════════════
 * - takePageScreenshot
 * - takeViewportScreenshot
 * - takeElementScreenshot
 * - takeTimestampedScreenshot
 * - takeFailureScreenshot
 * - takeDescriptiveScreenshot
 * - compareWithBaseline
 * - saveBaseline
 * - getScreenshots, deleteScreenshot, clearScreenshots
 * - takeMultipleElementScreenshots
 * - captureSequence
 *
 * ═══════════════════════════════════════════════════════════════
 * SCROLL UTILITIES (scrollUtils)
 * ═══════════════════════════════════════════════════════════════
 * - scrollToElement
 * - scrollToElementWithPosition (start, center, end)
 * - scrollToTop, scrollToBottom
 * - scrollBy, scrollDown, scrollUp, scrollRight, scrollLeft
 * - scrollTo
 * - getScrollPosition, getScrollHeight, getViewportHeight
 * - isElementInViewport
 * - scrollUntilElementInViewport
 * - getElementViewportPosition
 * - hasScrolled
 * - scrollContainer, getContainerScrollPosition
 * - scrollToRevealBelow
 * - smoothScroll
 *
 * ═══════════════════════════════════════════════════════════════
 * ALERT UTILITIES (alertUtils)
 * ═══════════════════════════════════════════════════════════════
 * - acceptAlert, dismissAlert
 * - handleAlert
 * - handlePrompt
 * - getAlertMessage
 * - isAlertPresent
 * - handleMultipleAlerts
 * - dismissAlertGetMessage
 * - isAlertType, isConfirmType, isPromptType
 *
 * ═══════════════════════════════════════════════════════════════
 * WINDOW UTILITIES (windowUtils)
 * ═══════════════════════════════════════════════════════════════
 * - getCurrentUrl, getPageTitle
 * - openNewTab, getAllPages, getPageCount
 * - switchToPageByIndex, switchToPageByUrl, switchToPageByTitle
 * - closePage, closeAllButOne, closeOtherPages
 * - waitForNewPage, openNewPageAndWait
 * - switchBetweenPages
 * - getAllPageUrls, getAllPageTitles
 * - isPageUrl
 * - resizeWindow, getWindowSize
 * - maximizeWindow
 * - setMobileViewport, setTabletViewport, setDesktopViewport
 *
 * ═══════════════════════════════════════════════════════════════
 * FILE UTILITIES (fileUtils)
 * ═══════════════════════════════════════════════════════════════
 * - uploadFile, uploadMultipleFiles, uploadFileWithTrigger
 * - waitForDownload, downloadByClickingLink, downloadByUrl
 * - getDownloadedFiles, getLatestDownloadedFile
 * - clearDownloadedFiles, deleteDownloadedFile
 * - isFileDownloaded, waitForFileDownload
 * - getFileSize
 * - readFileAsText, readFileAsJson
 * - createTestFile, createTestCsvFile
 * - verifyFileContains
 * - getFilesWithExtension
 *
 * ═══════════════════════════════════════════════════════════════
 * TEST HELPERS (testHelpers) - Existing
 * ═══════════════════════════════════════════════════════════════
 * - waitAndClick, fillInput, getText, isElementVisible
 * - waitForText, selectDropdownOption
 * - checkCheckbox, uncheckCheckbox, pressKey
 * - waitForNetworkIdle, waitForDOMContentLoaded
 * - getAllText, scrollToElement, getElementCount
 * - clearInput, hoverElement, rightClickElement, doubleClickElement
 * - handleAlert
 *
 * ═══════════════════════════════════════════════════════════════
 * CUSTOM ASSERTIONS (customAssertions) - Existing
 * ═══════════════════════════════════════════════════════════════
 * - assertElementContainsText, assertElementHasText
 * - assertElementIsEnabled, assertElementIsDisabled
 * - assertElementIsChecked, assertElementIsNotChecked
 * - assertPageTitle, assertPageURL
 * - assertElementHasAttribute, assertElementCount
 * - assertElementHasClass, assertElementIsHidden
 * - assertElementIsEditable
 *
 * ═══════════════════════════════════════════════════════════════
 */

/**
 * Usage Examples:
 *
 * // Import specific utilities
 * import { elementInteractions, screenshotUtils } from '@utils/index';
 *
 * // Or import from individual files
 * import { elementInteractions } from '@utils/element-interactions';
 * import { screenshotUtils } from '@utils/screenshot-utils';
 *
 * // Using utilities in tests
 * test('Complete test example', async ({ page, context }) => {
 *   // Element interactions
 *   await elementInteractions.fill(page, '#username', 'testuser');
 *   await elementInteractions.click(page, '#login-btn');
 *
 *   // Wait utilities
 *   await waitHelpers.waitForElementText(page, '.message', 'Welcome');
 *
 *   // Screenshots
 *   await screenshotUtils.takePageScreenshot(page, 'login_success');
 *
 *   // Scroll
 *   await scrollUtils.scrollToElement(page, '#content');
 *
 *   // Window management
 *   const newPage = await windowUtils.waitForNewPage(context);
 *   await windowUtils.switchToPageByUrl(context, '/dashboard');
 *
 *   // File operations
 *   await fileUtils.uploadFile(page, '#upload', './test-file.pdf');
 *   const downloadPath = await fileUtils.downloadByClickingLink(page, '#download');
 *
 *   // Alerts
 *   await alertUtils.acceptAlert(page);
 *
 *   // Assertions
 *   await customAssertions.assertPageURL(page, /\/dashboard/);
 * });
 */

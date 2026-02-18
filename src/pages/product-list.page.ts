import { Page, BrowserContext } from '@playwright/test';
import { BasePage } from './base.page';
import { elementInteractions } from '@utils/element-interactions';
import { scrollUtils } from '@utils/scroll-utils';
import { waitHelpers } from '@utils/wait-helpers';
import { screenshotUtils } from '@utils/screenshot-utils';
import { customAssertions } from '@utils/assertions';

/**
 * Example: Advanced E-commerce Page Object
 *
 * Demonstrates comprehensive utility usage within Page Object Model
 * Shows real-world patterns for complex interactions
 */

export class ProductListPage extends BasePage {
  // Selectors
  private readonly SEARCH_INPUT = '#search-products';
  private readonly SEARCH_BUTTON = '#search-btn';
  private readonly FILTER_TOGGLE = '.filters-toggle';
  private readonly PRICE_FILTER_MIN = '#price-min';
  private readonly PRICE_FILTER_MAX = '#price-max';
  private readonly CATEGORY_FILTER = '[data-filter="category"]';
  private readonly SORT_DROPDOWN = '#sort-by';
  private readonly PRODUCT_ITEM = '.product-card';
  private readonly PRODUCT_PRICE = '.product-price';
  private readonly PRODUCT_TITLE = '.product-title';
  private readonly ADD_TO_CART_BTN = '.add-to-cart';
  private readonly APPLY_FILTERS = '#apply-filters';
  private readonly RESULTS_COUNT = '.results-count';
  private readonly LOADING_INDICATOR = '.loading-spinner';
  private readonly PAGINATION_NEXT = '.pagination .next';
  private readonly PRODUCT_RATING = '.product-rating';

  constructor(page: Page) {
    super(page);
  }

  // ═══════════════════════════════════════════════════════════════
  // NAVIGATION
  // ═══════════════════════════════════════════════════════════════

  async navigateToProductList(): Promise<void> {
    await this.page.goto('/products');
    await this.waitForPageLoad();
  }

  async waitForPageLoad(): Promise<void> {
    await waitHelpers.waitForClickable(this.page, this.SEARCH_INPUT);
    // await customAssertions.assertElementVisible(this.page, this.PRODUCT_ITEM);
  }

  // ═══════════════════════════════════════════════════════════════
  // SEARCH OPERATIONS
  // ═══════════════════════════════════════════════════════════════

  /**
   * Search for products by keyword
   * Handles loading states and result verification
   */
  async searchProducts(query: string): Promise<number> {
    this.logger.info(`Searching for products: "${query}"`);

    // Fill search
    await elementInteractions.fill(this.page, this.SEARCH_INPUT, query);

    // Take screenshot before search
    await screenshotUtils.takePageScreenshot(this.page, 'search_query_entered');

    // Click search
    await elementInteractions.click(this.page, this.SEARCH_BUTTON);

    // Wait for results to load
    await waitHelpers.waitForElementToDisappear(this.page, this.LOADING_INDICATOR);
    await waitHelpers.waitForClickable(this.page, this.PRODUCT_ITEM);

    // Get result count
    const countText = await elementInteractions.getText(this.page, this.RESULTS_COUNT);
    const count = parseInt(countText.match(/\d+/)?.[0] || '0');

    this.logger.info(`Found ${count} products`);

    return count;
  }

  // ═══════════════════════════════════════════════════════════════
  // FILTERING OPERATIONS
  // ═══════════════════════════════════════════════════════════════

  /**
   * Apply comprehensive filters
   * Includes price range, category, and other filters
   */
  async applyFilters(filters: {
    category?: string;
    priceMin?: number;
    priceMax?: number;
    inStock?: boolean;
  }): Promise<void> {
    this.logger.info(`Applying filters: ${JSON.stringify(filters)}`);

    // Open filters panel if needed
    const isFiltersVisible = await elementInteractions.isVisible(this.page, this.FILTER_TOGGLE);
    if (!isFiltersVisible) {
      await elementInteractions.click(this.page, this.FILTER_TOGGLE);
      await waitHelpers.waitForClickable(this.page, this.CATEGORY_FILTER);
    }

    // Apply category filter
    if (filters.category) {
      await elementInteractions.selectOption(this.page, this.CATEGORY_FILTER, filters.category);
    }

    // Apply price filter
    if (filters.priceMin !== undefined) {
      await elementInteractions.fill(this.page, this.PRICE_FILTER_MIN, filters.priceMin.toString());
    }

    if (filters.priceMax !== undefined) {
      await elementInteractions.fill(this.page, this.PRICE_FILTER_MAX, filters.priceMax.toString());
    }

    // Apply in-stock filter
    if (filters.inStock) {
      const stockCheckbox = `input[data-filter="in-stock"]`;
      const isChecked = await elementInteractions.isChecked(this.page, stockCheckbox);
      if (!isChecked) {
        await elementInteractions.check(this.page, stockCheckbox);
      }
    }

    // Take screenshot before applying
    await screenshotUtils.takePageScreenshot(this.page, 'filters_configured');

    // Apply filters
    await elementInteractions.click(this.page, this.APPLY_FILTERS);

    // Wait for results to update
    await waitHelpers.waitForElementToDisappear(this.page, this.LOADING_INDICATOR);
    await this.page.waitForTimeout(500); // Allow animations to complete

    this.logger.info('Filters applied successfully');
  }

  // ═══════════════════════════════════════════════════════════════
  // SORTING OPERATIONS
  // ═══════════════════════════════════════════════════════════════

  /**
   * Sort products by various criteria
   */
  async sortProducts(sortBy: 'price-asc' | 'price-desc' | 'rating' | 'newest'): Promise<void> {
    this.logger.info(`Sorting products by: ${sortBy}`);

    const sortLabels: Record<string, string> = {
      'price-asc': 'Price: Low to High',
      'price-desc': 'Price: High to Low',
      rating: 'Highest Rated',
      newest: 'Newest',
    };

    await elementInteractions.selectOption(this.page, this.SORT_DROPDOWN, sortLabels[sortBy]);

    // Wait for re-sort
    await waitHelpers.waitForElementToDisappear(this.page, this.LOADING_INDICATOR);
    await this.page.waitForTimeout(300);
  }

  // ═══════════════════════════════════════════════════════════════
  // PRODUCT INTERACTION
  // ═══════════════════════════════════════════════════════════════

  /**
   * Get all visible products with their details
   */
  async getVisibleProducts(): Promise<
    Array<{
      title: string;
      price: string;
      rating: number;
      index: number;
    }>
  > {
    this.logger.info('Fetching visible products');

    const products = await this.page.locator(this.PRODUCT_ITEM).count();
    const result = [];

    for (let i = 0; i < products; i++) {
      const title = await elementInteractions.getTextNth(this.page, this.PRODUCT_TITLE, i);
      const price = await elementInteractions.getTextNth(this.page, this.PRODUCT_PRICE, i);
      const ratingText = await elementInteractions.getTextNth(this.page, this.PRODUCT_RATING, i);
      const rating = parseFloat(ratingText.match(/\d+\.?\d*/)?.[0] || '0');

      result.push({ title, price, rating, index: i });
    }

    this.logger.info(`Found ${result.length} visible products`);
    return result;
  }

  /**
   * Add product to cart with verification
   */
  async addProductToCart(productIndex: number): Promise<void> {
    this.logger.info(`Adding product at index ${productIndex} to cart`);

    // Scroll product into view
    await scrollUtils.scrollToElementWithPosition(
      this.page,
      `${this.PRODUCT_ITEM}:nth-child(${productIndex + 1})`,
      'center'
    );

    // Verify in viewport
    const inViewport = await scrollUtils.isElementInViewport(
      this.page,
      `${this.PRODUCT_ITEM}:nth-child(${productIndex + 1})`
    );
    customAssertions.assertTrue(inViewport, 'Product should be in viewport');

    // Get product title for logging
    const title = await elementInteractions.getTextNth(this.page, this.PRODUCT_TITLE, productIndex);

    // Click add to cart button
    await elementInteractions.clickNth(this.page, this.ADD_TO_CART_BTN, productIndex);

    // Wait for cart notification
    await waitHelpers.waitForElementText(this.page, '.notification', 'Added to cart');

    // Take success screenshot
    await screenshotUtils.takePageScreenshot(this.page, `product_added_${productIndex}`);

    this.logger.info(`Added "${title}" to cart`);
  }

  /**
   * Add multiple products to cart
   */
  async addMultipleProductsToCart(indices: number[]): Promise<void> {
    this.logger.info(`Adding ${indices.length} products to cart`);

    for (const index of indices) {
      await this.addProductToCart(index);
      await this.page.waitForTimeout(300); // Small delay between additions
    }
  }

  // ═══════════════════════════════════════════════════════════════
  // PAGINATION
  // ═══════════════════════════════════════════════════════════════

  /**
   * Navigate to next page
   */
  async goToNextPage(): Promise<boolean> {
    this.logger.info('Navigating to next page');

    const isNextEnabled = await elementInteractions.isEnabled(this.page, this.PAGINATION_NEXT);

    if (!isNextEnabled) {
      this.logger.warn('Next button is disabled - already on last page');
      return false;
    }

    // Scroll to pagination
    await scrollUtils.scrollToElement(this.page, '.pagination');

    // Click next
    await elementInteractions.click(this.page, this.PAGINATION_NEXT);

    // Wait for new products
    await waitHelpers.waitForElementToDisappear(this.page, this.LOADING_INDICATOR);
    await waitHelpers.waitForClickable(this.page, this.PRODUCT_ITEM);

    // Scroll to top for next set
    await scrollUtils.scrollToTop(this.page);

    this.logger.info('Successfully navigated to next page');
    return true;
  }

  /**
   * Iterate through all pages and collect products
   */
  async getAllProductsAcrossPages(maxPages: number = 5): Promise<
    Array<{
      title: string;
      price: string;
      page: number;
    }>
  > {
    this.logger.info(`Collecting products across up to ${maxPages} pages`);

    const allProducts = [];
    let currentPage = 1;

    while (currentPage <= maxPages) {
      const products = await this.getVisibleProducts();

      for (const product of products) {
        allProducts.push({
          title: product.title,
          price: product.price,
          page: currentPage,
        });
      }

      this.logger.info(`Page ${currentPage}: Collected ${products.length} products`);

      // Try to go to next page
      const hasNext = await this.goToNextPage();
      if (!hasNext) {
        this.logger.info('Reached last page');
        break;
      }

      currentPage++;
    }

    this.logger.info(`Total products collected: ${allProducts.length}`);
    return allProducts;
  }

  // ═══════════════════════════════════════════════════════════════
  // ADVANCED INTERACTIONS
  // ═══════════════════════════════════════════════════════════════

  /**
   * Complete product search workflow
   * Combines search, filter, sort, and product viewing
   */
  async performCompleteProductSearch(options: {
    query: string;
    category?: string;
    priceMin?: number;
    priceMax?: number;
    sortBy?: string;
    takeCover?: boolean;
  }): Promise<Array<{ title: string; price: string; rating: number }>> {
    this.logger.info(`Performing complete product search: ${JSON.stringify(options)}`);

    // Search
    await this.searchProducts(options.query);

    // Apply filters
    if (options.category || options.priceMin || options.priceMax) {
      await this.applyFilters({
        category: options.category,
        priceMin: options.priceMin,
        priceMax: options.priceMax,
      });
    }

    // Sort
    if (options.sortBy) {
      await this.sortProducts(options.sortBy as any);
    }

    // Take cover screenshot if requested
    if (options.takeCover) {
      await screenshotUtils.takePageScreenshot(
        this.page,
        `search_results_${options.query.replace(/\s+/g, '_')}`
      );
    }

    // Get results
    const products = await this.getVisibleProducts();

    return products.map((p) => ({
      title: p.title,
      price: p.price,
      rating: p.rating,
    }));
  }

  /**
   * Verify product list display integrity
   */
  async verifyProductListIntegrity(): Promise<{
    isValid: boolean;
    errors: string[];
  }> {
    this.logger.info('Verifying product list integrity');

    const errors: string[] = [];

    try {
      // Check if products are visible
      const productCount = await elementInteractions.getCount(this.page, this.PRODUCT_ITEM);
      if (productCount === 0) {
        errors.push('No products visible on page');
      }

      // Check if all products have prices
      for (let i = 0; i < productCount; i++) {
        const price = await elementInteractions.getTextNth(this.page, this.PRODUCT_PRICE, i);
        if (!price || price.trim() === '') {
          errors.push(`Product ${i} missing price`);
        }
      }

      // Check if pagination is functional
      const paginationVisible = await elementInteractions.isVisible(this.page, '.pagination');
      if (!paginationVisible) {
        errors.push('Pagination controls not visible');
      }

      // Check if filters are available
      const filtersVisible = await elementInteractions.isVisible(this.page, this.CATEGORY_FILTER);
      if (!filtersVisible) {
        errors.push('Filters not available');
      }

      return {
        isValid: errors.length === 0,
        errors,
      };
    } catch (error) {
      this.logger.error(`Integrity check failed: ${error}`);
      return {
        isValid: false,
        errors: [String(error)],
      };
    }
  }
}

// ═══════════════════════════════════════════════════════════════
// USAGE EXAMPLES
// ═══════════════════════════════════════════════════════════════

/**
 * Example test using ProductListPage
 */
export async function exampleProductListTest(page: Page): Promise<void> {
  const productList = new ProductListPage(page);

  // Navigate
  await productList.navigateToProductList();

  // Search for specific product
  const resultCount = await productList.searchProducts('laptop');
  expect(resultCount).toBeGreaterThan(0);

  // Apply filters
  await productList.applyFilters({
    priceMin: 500,
    priceMax: 1500,
    inStock: true,
  });

  // Sort by price
  await productList.sortProducts('price-asc');

  // Get all products
  const products = await productList.getVisibleProducts();
  console.log(`Found ${products.length} products`);

  // Add first three to cart
  if (products.length >= 3) {
    await productList.addMultipleProductsToCart([0, 1, 2]);
  }

  // Verify integrity
  const integrity = await productList.verifyProductListIntegrity();
  expect(integrity.isValid).toBeTruthy();
}

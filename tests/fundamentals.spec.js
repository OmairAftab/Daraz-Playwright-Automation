
const { test, expect } = require('@playwright/test');

// Group related Daraz fundamental tests
test.describe('Daraz Fundamental Tests', { tag: '@smoke' }, () => {

  // Hook: runs before every test in this group
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // TEST 1: Locate search box using CSS selector
  test('Locate search box using CSS selector', async ({ page }) => {

    const searchBox = page.locator(
      'input[placeholder="Search in Daraz"]'
    );

    await expect(searchBox).toBeVisible();
    await expect(searchBox).toBeEnabled();

  });

  // TEST 2: Locate search box using XPath
  test('Locate search box using XPath', async ({ page }) => {

    const searchBox = page.locator(
      '//input[@placeholder="Search in Daraz"]'
    );

    await expect(searchBox).toBeVisible();

  });

  // TEST 3: Search for a product
  test('Search for wireless mouse', async ({ page }) => {

    const searchBox = page.locator(
      'input[placeholder="Search in Daraz"]'
    );

    await searchBox.fill('wireless mouse');

    // Wait for search navigation while pressing Enter
    await Promise.all([
      page.waitForURL(/catalog/),
      searchBox.press('Enter')
    ]);

    await expect(page).toHaveURL(/catalog/);
    await expect(page.locator('body')).toBeVisible();

  });

  // TEST 4: Verify page title and navigation
  test('Verify homepage title and browser navigation', async ({ page }) => {

    await expect(page).toHaveTitle(/Daraz/i);

    await page.goto('/catalog/?q=wireless+mouse');

    await expect(page).toHaveURL(/catalog/);

    await page.goBack();

    await expect(page).toHaveURL(/daraz\.pk/);
    await expect(page.locator('body')).toBeVisible();

  });

});

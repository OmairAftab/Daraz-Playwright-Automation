
const { test, expect } = require('@playwright/test');

const { HomePage } = require('../pages/HomePage');
const { products } = require('../test-data/products');

test.describe('Daraz Data-Driven Search Tests', () => {

  // Generate one test for each product
  for (const product of products) {

    test(`Search for ${product}`, async ({ page }) => {

      const homePage = new HomePage(page);

      await homePage.open();

      await homePage.searchProduct(product);

      // Verify navigation to the search results page
      await expect(page).toHaveURL(/catalog/);

      // Verify that the results page is displayed
      await expect(page.locator('body')).toBeVisible();

      console.log(`Successfully searched for: ${product}`);

    });

  }

});

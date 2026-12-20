
const { test, expect } = require('@playwright/test');

const { HomePage } = require('../pages/HomePage');
const { SearchResultsPage } = require('../pages/SearchResultsPage');

test.describe('Daraz POM Tests', () => {

  test('Verify Daraz homepage using HomePage class', async ({ page }) => {

    const homePage = new HomePage(page);

    await homePage.open();
    await homePage.verifySearchBox();

    await expect(homePage.searchBox).toBeVisible();
    await expect(page).toHaveTitle(/Daraz/i);

  });

  test('Search for a product using POM', async ({ page }) => {

    const homePage = new HomePage(page);
    const searchResultsPage = new SearchResultsPage(page);

    await homePage.open();

    await homePage.searchProduct('wireless mouse');

    await searchResultsPage.waitForResultsPage();
    await searchResultsPage.verifyPageLoaded();

    await expect(page).toHaveURL(/catalog/);
    await expect(page.locator('body')).toBeVisible();

  });

});

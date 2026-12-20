
const { test, expect } = require('../fixtures/test-fixtures');

test.describe('Daraz Custom Fixture Tests', () => {

  test('Verify homepage using custom HomePage fixture', async ({ homePage, page }) => {

    await homePage.open();

    await homePage.verifySearchBox();

    await expect(homePage.searchBox).toBeVisible();

    await expect(page).toHaveTitle(/Daraz/i);

  });

  test('Search using custom HomePage fixture', async ({ homePage, page }) => {

    await homePage.open();

    await homePage.searchProduct('keyboard');

    await expect(page).toHaveURL(/catalog/);

  });

});


const { test, expect } = require('@playwright/test');

test.describe('Daraz Visual Regression Tests', () => {

  test('Daraz homepage should match its visual baseline', async ({ page }) => {

    await page.goto('/');

    // Wait for the page to finish loading
    await expect(page.locator('body')).toBeVisible();

    // Allow the page layout to settle
    await page.waitForLoadState('domcontentloaded');

    // Compare the current screenshot with the saved baseline
    await expect(page).toHaveScreenshot('daraz-homepage.png', {
      fullPage: false,
      animations: 'disabled',
      maxDiffPixelRatio: 0.03
    });

  });

});

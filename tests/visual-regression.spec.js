
const { test, expect } = require('@playwright/test');

test.describe('Daraz Visual Regression Tests', { tag: '@visual' }, () => {

  test('Daraz homepage should match its visual baseline', async ({ page }) => {

    await page.goto('/');

    await expect(page.locator('body')).toBeVisible();

    await expect(page).toHaveScreenshot('daraz-homepage.png', {
      fullPage: false,
      animations: 'disabled',
      maxDiffPixelRatio: 0.03
    });

  });

});

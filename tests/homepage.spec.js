const { test, expect } = require('@playwright/test');


test('Daraz homepage should load successfully', async ({ page }) => {

// Navigate to Daraz homepage
await page.goto('/');

// Verify that the page body is visible
await expect(page.locator('body')).toBeVisible();

// Get the page title
const title = await page.title();

// Verify that title is not empty
expect(title.length).toBeGreaterThan(0);

console.log('Daraz Homepage Title:', title);

});
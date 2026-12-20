
const { test, expect } = require('@playwright/test');

test('Open Daraz using saved browser session', {tag : '@auth'}, async ({ browser }) => {

  // Create a browser context using saved authentication state
  const context = await browser.newContext({
    storageState: 'playwright/.auth/daraz-user.json'
  });

  const page = await context.newPage();

  await page.goto('/');

  // Verify that Daraz opens using the saved session
  await expect(page.locator('body')).toBeVisible();

  await expect(page).toHaveTitle(/Daraz/i);

  console.log('Saved browser session loaded successfully');

  await context.close();

});

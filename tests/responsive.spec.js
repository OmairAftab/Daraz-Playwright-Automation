
const { test, expect } = require('@playwright/test');

const viewports = [
  { name: 'Desktop', width: 1366, height: 768 },
  { name: 'Tablet', width: 768, height: 1024 },
  { name: 'Mobile', width: 390, height: 844 }
];

for (const viewport of viewports) {

  test(`Daraz should display on ${viewport.name}`, async ({ page }) => {

    // Set the screen size
    await page.setViewportSize({
      width: viewport.width,
      height: viewport.height
    });

    // Open Daraz
    await page.goto('/');

    // Verify page is visible
    await expect(page.locator('body')).toBeVisible();

    // Verify Daraz page title
    await expect(page).toHaveTitle(/Daraz/i);

    // Read actual viewport and document dimensions
    const dimensions = await page.evaluate(() => ({
      viewportWidth: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth
    }));

    console.log(`${viewport.name} dimensions:`, dimensions);

    // Verify the configured viewport width
    expect(dimensions.viewportWidth).toBe(viewport.width);

    // Check for unexpected horizontal overflow
    if (dimensions.documentWidth > dimensions.viewportWidth + 2) {
      console.warn(
        `RESPONSIVE ISSUE: ${viewport.name} has horizontal overflow. ` +
        `Viewport: ${dimensions.viewportWidth}px, ` +
        `Document: ${dimensions.documentWidth}px`
      );
    }

  });

}

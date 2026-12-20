
const { test, expect } = require('@playwright/test');

test.describe('Daraz Network Interception and Mocking', () => {

  test('Mock a product API response', async ({ page }) => {

    // Intercept the mock API request
    await page.route('**/api/mock-products', async (route) => {

      // Return a custom response
      await route.fulfill({
        status: 200,
        contentType: 'application/json',

        body: JSON.stringify({
          products: [
            {
              id: 1,
              title: 'Mock Wireless Mouse',
              price: 1500
            },
            {
              id: 2,
              title: 'Mock Gaming Keyboard',
              price: 3500
            }
          ]
        })

      });

    });

    // Open Daraz
    await page.goto('/');

    // Trigger the mocked request from the browser
    const result = await page.evaluate(async () => {

      const response = await fetch('/api/mock-products');

      return await response.json();

    });

    // Verify mocked response
    expect(result.products.length).toBe(2);

    expect(result.products[0].title)
      .toBe('Mock Wireless Mouse');

    expect(result.products[1].price)
      .toBe(3500);

    console.log('Mocked API Response:', result);

  });

});

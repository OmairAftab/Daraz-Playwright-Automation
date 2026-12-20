
const { test, expect } = require('@playwright/test');

const API_URL = 'https://dummyjson.com';

test.describe('API Testing - HTTP Methods', () => {

  // TEST 1: GET
  test('GET - Retrieve product information', async ({ request }) => {

    const response = await request.get(`${API_URL}/products/1`);

    expect(response.status()).toBe(200);

    const product = await response.json();

    expect(product.id).toBe(1);
    expect(product.title).toBeTruthy();
    expect(product.price).toBeGreaterThan(0);

    console.log('GET Product:', product.title);

  });

  // TEST 2: POST
  test('POST - Create a new product', async ({ request }) => {

    const response = await request.post(`${API_URL}/products/add`, {
      data: {
        title: 'Playwright Test Laptop',
        price: 1200,
        description: 'Product created for API testing',
        category: 'laptops'
      }
    });

    expect(response.status()).toBe(201);

    const product = await response.json();

    expect(product.title).toBe('Playwright Test Laptop');
    expect(product.price).toBe(1200);
    expect(product.id).toBeTruthy();

    console.log('Created Product ID:', product.id);

  });

  // TEST 3: PUT
  test('PUT - Replace product information', async ({ request }) => {

    const response = await request.put(`${API_URL}/products/1`, {
      data: {
        title: 'Updated Playwright Laptop',
        price: 1500,
        description: 'Updated product information',
        category: 'laptops'
      }
    });

    expect(response.status()).toBe(200);

    const product = await response.json();

    expect(product.title).toBe('Updated Playwright Laptop');
    expect(product.price).toBe(1500);

  });

  // TEST 4: PATCH
  test('PATCH - Partially update product information', async ({ request }) => {

    const response = await request.patch(`${API_URL}/products/1`, {
      data: {
        price: 999
      }
    });

    expect(response.status()).toBe(200);

    const product = await response.json();

    expect(product.price).toBe(999);

  });

  // TEST 5: DELETE
  test('DELETE - Delete a product', async ({ request }) => {

    const response = await request.delete(`${API_URL}/products/1`);

    expect(response.status()).toBe(200);

    const product = await response.json();

    expect(product.isDeleted).toBe(true);

  });

});

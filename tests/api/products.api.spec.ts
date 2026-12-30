import { test, expect } from '@playwright/test';

// API tests use the built-in `request` fixture — no browser is launched.
// The site returns JSON with a text/html content-type, so parse the text manually.

test.describe('API 1: User should be able to fetch all the product lists by GET request', () => {

    test('GET /api/productsList system should returns all products', async ({ request }) => {
        const response = await request.get('/api/productsList');
        expect(response.status()).toBe(200);

        const body = JSON.parse(await response.text());
        expect(body.responseCode).toBe(200);
        expect(Array.isArray(body.products)).toBeTruthy();
        expect(body.products.length).toBeGreaterThan(0);
        console.log(`GET response code = ${response.status()},productsList → ${body.products.length} products`);
    });
});

test.describe('API 2: System should not allow POST requests to the products list', () => {

    test('POST /api/productsList should return method-not-supported error', async ({ request }) => {
        const response = await request.post('/api/productsList');

        const body = JSON.parse(await response.text());
        expect(body.responseCode).toBe(405);
        expect(body.message).toBe('This request method is not supported.');
        console.log(`POST response code = ${body.responseCode}, Error message: ${body.message}`);
    });
});

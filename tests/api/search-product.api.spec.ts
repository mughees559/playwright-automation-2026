import { test, expect } from '@playwright/test';

test.describe('API 5: User should be able to search products by POST request', () => {

    test('POST /api/searchProduct should return searched products list', async ({ request }) => {
        const response = await request.post('/api/searchProduct', {
            form: { search_product: 'top' },
        });
        expect(response.status()).toBe(200);

        const body = JSON.parse(await response.text());
        expect(body.responseCode).toBe(200);
        expect(body.products.length).toBeGreaterThan(0);
        console.log(`POST response code = ${body.responseCode}, searchProduct → ${body.products.length} products`);
    });
});

test.describe('API 6: System should not search products without search_product parameter', () => {

    test('POST /api/searchProduct without parameter should return bad request error', async ({ request }) => {
        const response = await request.post('/api/searchProduct');

        const body = JSON.parse(await response.text());
        expect(body.responseCode).toBe(400);
        expect(body.message).toBe('Bad request, search_product parameter is missing in POST request.');
        console.log(`POST response code = ${body.responseCode}, Error message: ${body.message}`);
    });
});

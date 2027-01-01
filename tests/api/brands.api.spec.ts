import { test, expect } from '@playwright/test';

// API tests use the built-in `request` fixture — no browser is launched.
// The site returns JSON with a text/html content-type, so parse the text manually.

test.describe('API 3: User should be able to fetch all the brands list by GET request', () => {

    test('GET /api/brandsList should return all brands', async ({ request }) => {
        const response = await request.get('/api/brandsList');
        expect(response.status()).toBe(200);

        const body = JSON.parse(await response.text());
        expect(body.responseCode).toBe(200);
        expect(Array.isArray(body.brands)).toBeTruthy();
        expect(body.brands.length).toBeGreaterThan(0);

        // Every brand should have a numeric id and a non-empty name
        for (const brand of body.brands) {
            expect(typeof brand.id).toBe('number');
            expect(brand.brand).toBeTruthy();
        }
        console.log(`GET response code = ${response.status()}, brandsList → ${body.brands.length} brands`);
    });
});

test.describe('API 4: System should not allow PUT requests to the brands list', () => {

    test('PUT /api/brandsList should return method-not-supported error', async ({ request }) => {
        const response = await request.put('/api/brandsList');

        const body = JSON.parse(await response.text());
        expect(body.responseCode).toBe(405);
        expect(body.message).toBe('This request method is not supported.');
        console.log(`PUT response code = ${body.responseCode}, Error message: ${body.message}`);
    });
});

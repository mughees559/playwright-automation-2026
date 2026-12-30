import { test, expect } from '@playwright/test';

test.describe('API 11: POST To Create/Register User Account', () => {

    test('POST /api/createAccount should create a user', async ({ request }) => {
        const email = `api-user-${Date.now()}@example.com`;

        const response = await request.post('/api/createAccount', {
            form: {
                name: 'API Test User1',
                email,
                password: 'Password123!',
                title: 'Mr',
                birth_date: '1',
                birth_month: 'January',
                birth_year: '2000',
                firstname: 'API',
                lastname: 'Test',
                company: 'Test Company',
                address1: '123 Test Street',
                address2: '',
                country: 'United States',
                state: 'California',
                city: 'Los Angeles',
                zipcode: '90210',
                mobile_number: '5555555555',
            },
        });
        expect(response.status()).toBe(200);

        const body = JSON.parse(await response.text());
        expect(body.responseCode).toBe(201);
        expect(body.message).toBe('User created!');
        console.log(`POST response code = ${body.responseCode}, Message: ${body.message}`);
    });
});

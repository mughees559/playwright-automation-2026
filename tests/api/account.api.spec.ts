import { test, expect } from '@playwright/test';
import { password, user, dynamicEmail } from '../signup/test-data';

test.describe('Account API tests', () => {

    test('POST /api/createAccount should create a new account', async ({ request }) => {
        const response = await request.post('/api/createAccount', {
            form: {
                name: user.nameForStep1,
                email: dynamicEmail,
                password: password,
                title: 'Mr',
                birth_date: user.day,
                birth_month: user.month,
                birth_year: user.year,
                firstname: user.firstName,
                lastname: user.lastName,
                company: user.company,
                address1: user.address1,
                address2: user.address2,
                country: user.country,
                zipcode: user.zip,
                state: user.state,
                city: user.city,
                mobile_number: user.mobile,
            },
        });
        // Validate the response status code and body and store the account ID for further tests
        const body = await response.json();
        console.log(`HTTP status = ${response.status()}, responseCode = ${body.responseCode}, message = ${body.message}`);
        expect(response.status()).toBe(200);
        expect(body.responseCode).toBe(201);
        expect(body.message).toBe('User created!');
    });

    test.afterEach(async ({ request }) => {
    await request.delete('/api/deleteAccount', { form: { email: dynamicEmail, password } });
});

});
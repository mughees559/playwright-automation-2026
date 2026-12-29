import { test, expect, APIRequestContext } from '@playwright/test';
import { password, user, dynamicEmail } from '../signup/test-data';

// The form fields for an account, shared by the create and update requests
const accountData = {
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
};

// Sends the create-account request and returns the response, so any test can reuse it
async function createAccount(request: APIRequestContext) {
    return await request.post('/api/createAccount', { form: accountData });
}

test.describe('Account API tests', () => {

    test('POST /api/createAccount should create a new account', async ({ request }) => {
        const response = await createAccount(request);

        // Check the HTTP status first, then read the body and check its contents
        expect(response.status()).toBe(200);
        const body = await response.json();
        console.log(`HTTP status = ${response.status()}, responseCode = ${body.responseCode}, message = ${body.message}`);
        expect(body.responseCode).toBe(201);
        expect(body.message).toBe('User created!');
    });

    test('GET /api/getUserDetailByEmail should return the user details', async ({ request }) => {
        await createAccount(request);

        const response = await request.get('/api/getUserDetailByEmail', {
            params: { email: dynamicEmail },
        });

        expect(response.status()).toBe(200);
        const body = await response.json();
        console.log(body);
        expect(body.responseCode).toBe(200);
        expect(body.user.email).toBe(dynamicEmail);
        expect(body.user.first_name).toBe(user.firstName);
    });

    test('PUT /api/updateAccount should update the user', async ({ request }) => {
        await createAccount(request);

        // Send all the same fields, but with a different city
        const response = await request.put('/api/updateAccount', {
            form: { ...accountData, city: 'San Diego' },
        });

        expect(response.status()).toBe(200);
        const body = await response.json();
        console.log(body);
        expect(body.responseCode).toBe(200);
        expect(body.message).toBe('User updated!');

        // Get the user again to check that the new city was really saved
        const getResponse = await request.get('/api/getUserDetailByEmail', {
            params: { email: dynamicEmail },
        });

        expect(getResponse.status()).toBe(200);
        const getBody = await getResponse.json();
        console.log(`City after update = ${getBody.user.city}`);
        expect(getBody.user.city).toBe('San Diego');
    });

    test('DELETE /api/deleteAccount should delete the user', async ({ request }) => {
        await createAccount(request);

        const response = await request.delete('/api/deleteAccount', {
            form: { email: dynamicEmail, password },
        });

        expect(response.status()).toBe(200);
        const body = await response.json();
        console.log(body);
        expect(body.responseCode).toBe(200);
        expect(body.message).toBe('Account deleted!');

        // Look up the deleted user to check that it no longer exists
        const getResponse = await request.get('/api/getUserDetailByEmail', {
            params: { email: dynamicEmail },
        });

        // The HTTP status is still 200 here; the "not found" code (404) is inside the body
        expect(getResponse.status()).toBe(200);
        const getBody = await getResponse.json();
        console.log(`After delete: HTTP status = ${getResponse.status()}, body =`, getBody);
        expect(getBody.responseCode).toBe(404);
        expect(getBody.message).toBe('Account not found with this email, try another email!');
    });

    // Delete the account after each test so no test data is left behind
    test.afterEach(async ({ request }) => {
        await request.delete('/api/deleteAccount', { form: { email: dynamicEmail, password } });
    });

});
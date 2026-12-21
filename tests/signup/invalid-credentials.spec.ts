import { test, expect } from '@playwright/test';
import { InvalidCredentialsPage } from '../../pages/InvalidCredentialsPage';

test.describe('Login with incorrect email and password', () => {
    let loginPage: InvalidCredentialsPage;

    const invalidEmail = `invalid_${Date.now()}@example.com`;
    const invalidPassword = `wrong_${Date.now()}`;

    test.beforeEach(async ({ page }) => {
        loginPage = new InvalidCredentialsPage(page);
        await loginPage.navigate();
        await loginPage.waitForLoad();
    });

    test('shows an error for incorrect credentials', async ({ page }) => {
        // Home page is visible
        await expect(loginPage.logo).toBeVisible();

        // Open the login page
        await loginPage.clickSignupLogin();
        await expect(page).toHaveURL(/\/login/);
        await expect(loginPage.loginHeading).toHaveText('Login to your account');

        // Submit incorrect credentials
        await loginPage.login(invalidEmail, invalidPassword);

        // Error is shown and the user stays on the login page
        await expect(loginPage.loginErrorMessage).toHaveText('Your email or password is incorrect!');
        await expect(page).toHaveURL(/\/login/);
    });
});
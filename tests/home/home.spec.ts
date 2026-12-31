import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Home Page', () => {
    let homePage: HomePage;
    let loginPage: LoginPage;

    const invalidEmail = `invalid_${Date.now()}@example.com`;
    const invalidPassword = `wrong_${Date.now()}`;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        loginPage = new LoginPage(page);

        await homePage.navigate();
        await homePage.waitForLoad();
    });

    test('loads with correct URL', async ({ page }) => {
        await expect(page).toHaveURL(/automationexercise\.com/);
    });

    // test('displays the site logo', async () => {
    //     await expect(homePage.logo).toBeVisible();
    // });

    test('shows an error for incorrect credentials', async ({ page }) => {
        // Home page is visible
        await expect(homePage.logo).toBeVisible();

        // Open the login page
        await homePage.clickSignupLogin();
        await expect(page).toHaveURL(/login/);
        await expect(loginPage.loginHeading).toHaveText('Login to your account');

        // Submit incorrect credentials
        await loginPage.login(invalidEmail, invalidPassword);

        // Error is shown and the user stays on the login page
        await expect(loginPage.loginErrorMessage).toHaveText('Your email or password is incorrect!');
    });

    // test('navigation bar is visible with all key links', async () => {
    //     await expect(homePage.navbar).toBeVisible();
    //     await expect(homePage.homeLink).toBeVisible();
    //     await expect(homePage.productsLink).toBeVisible();
    //     await expect(homePage.cartLink).toBeVisible();
    //     await expect(homePage.signupLoginLink).toBeVisible();
    //     await expect(homePage.contactUsLink).toBeVisible();
    // });

    // test('displays featured products section', async () => {
    //     await expect(homePage.featuredProductsHeading).toBeVisible();
    //     await expect(homePage.featuredProductsSection).toBeVisible();
    // });

    // test('displays subscription section in footer', async () => {
    //     await homePage.subscriptionHeading.scrollIntoViewIfNeeded();
    //     await expect(homePage.subscriptionHeading).toBeVisible();
    // });

    // test('clicking Products navigates to products page', async ({ page }) => {
    //     await homePage.clickProducts();
    //     await expect(page).toHaveURL(/products/);
    // });

    test('clicking Signup/Login navigates to login page', async ({ page }) => {
        await homePage.clickSignupLogin();
        await expect(page).toHaveURL(/login/);
    });
});

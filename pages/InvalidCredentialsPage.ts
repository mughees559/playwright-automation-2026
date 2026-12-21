import { Locator, Page } from '@playwright/test';

export class InvalidCredentialsPage {

    readonly page: Page;

    // Nav
    readonly navbar: Locator;
    readonly homeLink: Locator;
    readonly productsLink: Locator;
    readonly cartLink: Locator;
    readonly signupLoginLink: Locator;
    readonly logo: Locator;

    // Login form (on /login)
    readonly loginHeading: Locator;
    readonly loginEmailInput: Locator;
    readonly loginPasswordInput: Locator;
    readonly loginButton: Locator;
    readonly loginErrorMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        this.navbar = page.locator('.navbar-nav');

        const nav = this.navbar;
        this.homeLink = nav.getByRole('link', { name: /Home/i });
        this.productsLink = nav.getByRole('link', { name: /Products/i });
        this.cartLink = nav.getByRole('link', { name: /Cart/i });
        this.signupLoginLink = nav.getByRole('link', { name: /Signup/i });

        this.logo = page.locator('#header .logo img');

        this.loginHeading = page.locator('.login-form h2');
        this.loginEmailInput = page.locator('[data-qa="login-email"]');
        this.loginPasswordInput = page.locator('[data-qa="login-password"]');
        this.loginButton = page.locator('[data-qa="login-button"]');
        this.loginErrorMessage = page.locator('.login-form p');
    }

    async navigate(): Promise<void> {
        await this.page.goto('/');
    }

    async waitForLoad(): Promise<void> {
        await this.navbar.waitFor({ state: 'visible' });
    }

    async clickProducts(): Promise<void> {
        await this.productsLink.click();
    }

    async clickCart(): Promise<void> {
        await this.cartLink.click();
    }

    async clickSignupLogin(): Promise<void> {
        await this.signupLoginLink.click();
    }

    async login(email: string, password: string): Promise<void> {
        await this.loginEmailInput.fill(email);
        await this.loginPasswordInput.fill(password);
        await this.loginButton.click();
    }
}
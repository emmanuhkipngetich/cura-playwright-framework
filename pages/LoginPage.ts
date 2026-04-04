import { Page, expect } from '@playwright/test';

export class LoginPage {
    constructor(private page: Page) {}

    bookAppointmentButton = () => this.page.locator('#btn-make-appointment');
    usernameInput = () => this.page.locator('#txt-username');
    passwordInput = () => this.page.locator('#txt-password');
    loginButton = () => this.page.locator('#btn-login');
    pageTitle = () => this.page.locator('h2');
    menuToggle = () => this.page.locator('#menu-toggle');

    async openHome() {
        await this.page.goto('/');
    }

    async clickMakeAppointment() {
        await this.bookAppointmentButton().click();
    }

    async login(username: string, password: string) {
        await this.usernameInput().fill(username);
        await this.passwordInput().fill(password);
        await this.loginButton().click();
    }

    async assertLoginPageVisible() {
        await expect(this.pageTitle()).toHaveText('Login');
    }
}
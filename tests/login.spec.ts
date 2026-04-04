import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { validUser, invalidUsers } from '../utils/testData';

test.describe('Login Tests', () => {
    test('TC01 - Home page loads successfully', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.openHome();
        await expect(page).toHaveTitle(/CURA Healthcare Service/);
        await expect(loginPage.bookAppointmentButton()).toBeVisible();
    });

    test('TC02 - Navigate to login page from home', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.openHome();
        await loginPage.clickMakeAppointment();
        await loginPage.assertLoginPageVisible();
    });

    test('TC03 - Successful login with valid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.openHome();
        await loginPage.clickMakeAppointment();
        await loginPage.login(validUser.username, validUser.password);
        await expect(page.locator('h2')).toHaveText('Make Appointment');
    });

    test('TC04 - Login fails with invalid username', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.openHome();
        await loginPage.clickMakeAppointment();
        await loginPage.login(invalidUsers.invalidUsername, validUser.password);
        await expect(page).toHaveURL(/profile\.php#login/);
    });

    test('TC05 - Login fails with invalid password', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.openHome();
        await loginPage.clickMakeAppointment();
        await loginPage.login(validUser.username, invalidUsers.invalidPassword);
        await expect(page).toHaveURL(/profile\.php#login/);
    });

    test('TC06 - Login fails with blank username and password', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.openHome();
        await loginPage.clickMakeAppointment();
        await loginPage.login('', '');
        await expect(page).toHaveURL(/profile\.php#login/);
    });
});
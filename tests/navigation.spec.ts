import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SidebarPage } from '../pages/SidebarPage';
import { validUser } from '../utils/testData';

test.describe('Navigation and Session Tests', () => {
    test('TC19 - Logout works successfully', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const sidebar = new SidebarPage(page);

        await loginPage.openHome();
        await loginPage.clickMakeAppointment();
        await loginPage.login(validUser.username, validUser.password);

        await sidebar.logout();
        await expect(page.locator('#btn-make-appointment')).toBeVisible();
    });

    test('TC20 - Unauthorized user is redirected to login when opening appointment page directly', async ({ page }) => {
        await page.goto('/#appointment');
        await expect(page).toHaveURL(/profile\.php#login/);
    });
});
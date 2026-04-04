import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SidebarPage } from '../pages/SidebarPage';
import { validUser } from '../utils/testData';

test.describe('Profile Tests', () => {
    test('TC17 - User can open profile page', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const sidebar = new SidebarPage(page);

        await loginPage.openHome();
        await loginPage.clickMakeAppointment();
        await loginPage.login(validUser.username, validUser.password);

        await sidebar.goToProfile();
        await expect(page.locator('h2')).toHaveText('Profile');
    });

    test('TC18 - Home navigation from sidebar works', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const sidebar = new SidebarPage(page);

        await loginPage.openHome();
        await sidebar.goHome();
        await expect(page).toHaveURL(/#\//);
    });
});
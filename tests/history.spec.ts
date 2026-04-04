import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SidebarPage } from '../pages/SidebarPage';
import { AppointmentPage } from '../pages/AppointmentPage';
import { validUser, appointmentData } from '../utils/testData';

test.describe('History Tests', () => {
    test('TC14 - User can open history page', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const sidebar = new SidebarPage(page);

        await loginPage.openHome();
        await loginPage.clickMakeAppointment();
        await loginPage.login(validUser.username, validUser.password);

        await sidebar.goToHistory();
        await expect(page.locator('h2')).toHaveText('History');
    });

    test('TC15 - Booked appointment appears in history', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const sidebar = new SidebarPage(page);
        const appointmentPage = new AppointmentPage(page);

        await loginPage.openHome();
        await loginPage.clickMakeAppointment();
        await loginPage.login(validUser.username, validUser.password);

        await appointmentPage.bookAppointment({
            facility: appointmentData.facilityTokyo,
            applyReadmission: true,
            program: 'Medicaid',
            visitDate: appointmentData.visitDate,
            comment: 'History verification booking',
        });

        await sidebar.goToHistory();
        await expect(page.locator('body')).toContainText('Tokyo CURA Healthcare Center');
        await expect(page.locator('body')).toContainText('History verification booking');
    });

    test('TC16 - History page shows no appointment message when none is present', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const sidebar = new SidebarPage(page);

        await loginPage.openHome();
        await loginPage.clickMakeAppointment();
        await loginPage.login(validUser.username, validUser.password);

        await sidebar.goToHistory();
        await expect(page.locator('body')).toContainText('No appointment');
    });
});
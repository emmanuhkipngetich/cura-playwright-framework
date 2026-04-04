import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AppointmentPage } from '../pages/AppointmentPage';
import { validUser, appointmentData } from '../utils/testData';

test.describe('Appointment Tests', () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.openHome();
        await loginPage.clickMakeAppointment();
        await loginPage.login(validUser.username, validUser.password);
    });

    test('TC07 - Book appointment with Tokyo facility and Medicaid', async ({ page }) => {
        const appointmentPage = new AppointmentPage(page);
        await appointmentPage.bookAppointment({
            facility: appointmentData.facilityTokyo,
            applyReadmission: true,
            program: 'Medicaid',
            visitDate: appointmentData.visitDate,
            comment: appointmentData.comment,
        });

        await appointmentPage.assertAppointmentConfirmation({
            facility: appointmentData.facilityTokyo,
            readmission: 'Yes',
            program: 'Medicaid',
            visitDate: appointmentData.visitDate,
            comment: appointmentData.comment,
        });
    });

    test('TC08 - Book appointment with Hongkong facility and Medicare', async ({ page }) => {
        const appointmentPage = new AppointmentPage(page);
        await appointmentPage.bookAppointment({
            facility: appointmentData.facilityHongkong,
            applyReadmission: false,
            program: 'Medicare',
            visitDate: appointmentData.visitDate,
            comment: 'Hongkong booking',
        });

        await appointmentPage.assertAppointmentConfirmation({
            facility: appointmentData.facilityHongkong,
            readmission: 'No',
            program: 'Medicare',
            visitDate: appointmentData.visitDate,
            comment: 'Hongkong booking',
        });
    });

    test('TC09 - Book appointment with Seoul facility and None program', async ({ page }) => {
        const appointmentPage = new AppointmentPage(page);
        await appointmentPage.bookAppointment({
            facility: appointmentData.facilitySeoul,
            applyReadmission: false,
            program: 'None',
            visitDate: appointmentData.visitDate,
            comment: 'Seoul booking',
        });

        await appointmentPage.assertAppointmentConfirmation({
            facility: appointmentData.facilitySeoul,
            readmission: 'No',
            program: 'None',
            visitDate: appointmentData.visitDate,
            comment: 'Seoul booking',
        });
    });

    test('TC10 - Appointment page is displayed after login', async ({ page }) => {
        const appointmentPage = new AppointmentPage(page);
        await appointmentPage.assertAppointmentPageVisible();
    });

    test('TC11 - Facility dropdown can select Tokyo', async ({ page }) => {
        const appointmentPage = new AppointmentPage(page);
        await appointmentPage.facilitySelect().selectOption({ label: appointmentData.facilityTokyo });
    });

    test('TC12 - Visit date field accepts valid date', async ({ page }) => {
        const appointmentPage = new AppointmentPage(page);
        await appointmentPage.visitDateInput().fill(appointmentData.visitDate);
    });

    test('TC13 - Comment field accepts text', async ({ page }) => {
        const appointmentPage = new AppointmentPage(page);
        await appointmentPage.commentTextarea().fill(appointmentData.comment);
    });
});
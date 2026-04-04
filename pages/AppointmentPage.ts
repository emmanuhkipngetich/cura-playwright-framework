import { Page, expect } from '@playwright/test';

export class AppointmentPage {
    constructor(private page: Page) {}

    header = () => this.page.locator('h2');
    facilitySelect = () => this.page.locator('#combo_facility');
    hospitalReadmissionCheckbox = () => this.page.locator('#chk_hospotal_readmission');
    medicaidRadio = () => this.page.locator('#radio_program_medicaid');
    medicareRadio = () => this.page.locator('#radio_program_medicare');
    noneRadio = () => this.page.locator('#radio_program_none');
    visitDateInput = () => this.page.locator('#txt_visit_date');
    commentTextarea = () => this.page.locator('#txt_comment');
    bookButton = () => this.page.locator('#btn-book-appointment');

    confirmationHeader = () => this.page.locator('h2');
    facilityValue = () => this.page.locator('#facility');
    readmissionValue = () => this.page.locator('#hospital_readmission');
    programValue = () => this.page.locator('#program');
    dateValue = () => this.page.locator('#visit_date');
    commentValue = () => this.page.locator('#comment');

    async assertAppointmentPageVisible() {
        await expect(this.header()).toHaveText('Make Appointment');
    }

    async bookAppointment(data: {
        facility: string;
        applyReadmission: boolean;
        program: 'Medicare' | 'Medicaid' | 'None';
        visitDate: string;
        comment: string;
    }) {
        await this.facilitySelect().selectOption({ label: data.facility });

        if (data.applyReadmission) {
            await this.hospitalReadmissionCheckbox().check();
        }

        if (data.program === 'Medicare') {
            await this.medicareRadio().check();
        } else if (data.program === 'Medicaid') {
            await this.medicaidRadio().check();
        } else {
            await this.noneRadio().check();
        }

        await this.visitDateInput().fill(data.visitDate);
        await this.commentTextarea().fill(data.comment);
        await this.bookButton().click();
    }

    async assertAppointmentConfirmation(data: {
        facility: string;
        readmission: string;
        program: string;
        visitDate: string;
        comment: string;
    }) {
        await expect(this.confirmationHeader()).toHaveText('Appointment Confirmation');
        await expect(this.facilityValue()).toHaveText(data.facility);
        await expect(this.readmissionValue()).toHaveText(data.readmission);
        await expect(this.programValue()).toHaveText(data.program);
        await expect(this.dateValue()).toHaveText(data.visitDate);
        await expect(this.commentValue()).toHaveText(data.comment);
    }
}
import { Page, expect } from '@playwright/test';

export class SidebarPage {
    constructor(private page: Page) {}

    menuToggle = () => this.page.locator('#menu-toggle');
    homeLink = () => this.page.locator('a[href="./"]');
    historyLink = () => this.page.locator('a[href="history.php#history"]');
    profileLink = () => this.page.locator('a[href="profile.php#profile"]');
    logoutLink = () => this.page.locator('a[href="authenticate.php?logout"]');

    async openMenu() {
        await this.menuToggle().click();
    }

    async goToHistory() {
        await this.openMenu();
        await this.historyLink().click();
    }

    async goToProfile() {
        await this.openMenu();
        await this.profileLink().click();
    }

    async logout() {
        await this.openMenu();
        await this.logoutLink().click();
    }

    async goHome() {
        await this.openMenu();
        await this.homeLink().click();
    }

    async assertUrlContains(value: string) {
        await expect(this.page).toHaveURL(new RegExp(value));
    }
}
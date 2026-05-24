import { Page } from '@playwright/test';

export class HomePage {
    constructor(private page: Page) { }

    async clickTransferFunds() {
        await this.page.getByRole('link', { name: 'Transfer Funds' }).click();
    }

    async clickBillPay() {
        await this.page.getByRole('link', { name: 'Bill Pay' }).click();
    }

    async clickRequestLoan() {
        await this.page.getByRole('link', { name: 'Request Loan' }).click();
    }

    async clickOpenNewAccount() {
        await this.page.getByRole('link', { name: 'Open New Account' }).click();
    }

    async clickLogout() {
        await this.page.getByRole('link', { name: 'Log Out' }).click();
    }
}
import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';

test('Request Loan Denied Test', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login('john', 'demo');

    await homePage.clickRequestLoan();

    await expect(
        page.getByRole('heading', { name: 'Apply for a Loan' })
    ).toBeVisible();

    await page.fill('#amount', '1000');

    await page.fill('#downPayment', '100');

    await page.getByRole('button', { name: 'Apply Now' }).click();

    await expect(
        page.getByRole('heading', { name: 'Loan Request Processed' })
    ).toBeVisible();

    await expect(
        page.locator('#loanRequestDenied')
    ).toContainText('You do not have sufficient funds');

});
import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';

test('Transfer Funds Test', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login('john', 'demo');

    await homePage.clickTransferFunds();

    await expect(
        page.getByRole('heading', { name: 'Transfer Funds' })
    ).toBeVisible();

    await page.locator('#amount').fill('100');

    await page.getByRole('button', { name: 'Transfer' }).click();

    await expect(
        page.locator('#showResult')
    ).toContainText('Transfer Complete');

});
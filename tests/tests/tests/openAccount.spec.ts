import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';

test('Open New Account Test', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login('john', 'demo');

    await homePage.clickOpenNewAccount();

    await expect(
        page.getByRole('heading', { name: 'Open New Account' })
    ).toBeVisible();

    await page.selectOption('#type', '1');

    await page.getByRole('button', { name: 'Open New Account' }).click();

    await expect(
        page.locator('#openAccountResult')
    ).toContainText('Account Opened');

});
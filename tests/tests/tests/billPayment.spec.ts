import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';

test('Bill Payment Test', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    await loginPage.navigateToLoginPage();
    await loginPage.login('john', 'demo');

    await homePage.clickBillPay();

    await expect(page.getByRole('heading', { name: 'Bill Payment Service' })).toBeVisible();

    await page.fill('input[name="payee.name"]', 'Electricity Board');
    await page.fill('input[name="payee.address.street"]', 'MG Road');
    await page.fill('input[name="payee.address.city"]', 'Pune');
    await page.fill('input[name="payee.address.state"]', 'MH');
    await page.fill('input[name="payee.address.zipCode"]', '411001');
    await page.fill('input[name="payee.phoneNumber"]', '9876543210');
    await page.fill('input[name="payee.accountNumber"]', '12345');
    await page.fill('input[name="verifyAccount"]', '12345');
    await page.fill('input[name="amount"]', '500');

    await page.getByRole('button', { name: 'Send Payment' }).click();

    await expect(page.locator('#billpayResult')).toContainText('Bill Payment Complete');
    await expect(page.locator('#billpayResult')).toContainText('Electricity Board');
    await expect(page.locator('#billpayResult')).toContainText('$500.00');
});
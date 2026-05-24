import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Bank Logout Test', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();
    await loginPage.login('john', 'demo');

    await expect(page.getByRole('heading', { name: 'Accounts Overview' })).toBeVisible();

    await page.getByRole('link', { name: 'Log Out' }).click();

    await expect(page.locator('input[name="username"]')).toBeVisible();
});
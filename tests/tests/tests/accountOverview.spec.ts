import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';

test('Account Overview Test', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login('john', 'demo');

    await expect(
        page.getByRole('heading', { name: 'Accounts Overview' })
    ).toBeVisible();

    await expect(
        page.getByRole('columnheader', { name: 'Account' })
    ).toBeVisible();

    await expect(
        page.getByRole('columnheader', { name: 'Balance*' })
    ).toBeVisible();

});
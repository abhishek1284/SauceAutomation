const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test.describe('Login with valid credentials', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.openWebsite();
  });

  test('standard user can log in successfully', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('.title')).toHaveText('Products');
    await expect(page.locator('.inventory_list')).toBeVisible();
    await expect(page.locator('.inventory_item')).toHaveCount(6);
    await expect(loginPage.errorMessage).toHaveCount(0);
  });

  const validUsers = ['standard_user', 'problem_user', 'visual_user'];

  for (const user of validUsers) {
    test(`valid user "${user}" reaches the inventory page`, async ({ page }) => {
      await loginPage.login(user, 'secret_sauce');

      await expect(page).toHaveURL(/inventory\.html/);
      await expect(page.locator('.inventory_list')).toBeVisible();
    });
  }
});
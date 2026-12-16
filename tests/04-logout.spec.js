const { test, expect } = require('@playwright/test');

test('user can log out successfully', async ({ page }) => {
  // Login
  await page.goto('/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await expect(page).toHaveURL(/inventory\.html/);

  // Logout
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.getByRole('button', { name: 'Logout' }).click();

  // Verify back on the login page
  await expect(page).toHaveURL('/');
  await expect(page.locator('[data-test="login-button"]')).toBeVisible();
});
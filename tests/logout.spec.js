
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test('Verify user can logout successfully', async ({ page }) => {

    const loginPage = new LoginPage(page);

    // Open SauceDemo website
    await loginPage.openWebsite();

    await page.waitForTimeout(2000);

    // Login with valid credentials
    await loginPage.login('standard_user', 'secret_sauce');

    // Wait to see Products page
    await page.waitForTimeout(3000);

    // Verify successful login
    await expect(page).toHaveURL(/inventory.html/);
    await expect(loginPage.productsTitle).toHaveText('Products');

    // Click menu and logout
    await loginPage.logout();

    // Wait to see login page
    await page.waitForTimeout(3000);

    // Verify successful logout
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.loginButton).toBeVisible();

    // Keep login screen visible
    await page.waitForTimeout(5000);

});

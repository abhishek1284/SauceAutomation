
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test('Verify login with valid credentials', async ({ page }) => {

    const loginPage = new LoginPage(page);

    // Open SauceDemo website
    await loginPage.openWebsite();

    // Wait 3 seconds to see the login page
    await page.waitForTimeout(3000);

    // Enter username and password
    await loginPage.login('standard_user', 'secret_sauce');

    // Wait 3 seconds after clicking login
    await page.waitForTimeout(3000);

    // Verify successful login
    await expect(page).toHaveURL(/inventory.html/);

    // Verify Products heading
    await expect(loginPage.productsTitle).toHaveText('Products');

    // Wait 5 seconds to see the Products page
    await page.waitForTimeout(3000);

});

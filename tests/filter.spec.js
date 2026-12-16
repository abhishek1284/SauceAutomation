
const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');

test.describe('SauceDemo Product Filtering Tests', () => {

    let inventoryPage;

    test.beforeEach(async ({ page }) => {

        const loginPage = new LoginPage(page);

        // Open SauceDemo
        await loginPage.openWebsite();

        await page.waitForTimeout(2000);

        // Login with valid credentials
        await loginPage.login('standard_user', 'secret_sauce');

        // Wait for Products page
        await page.waitForTimeout(3000);

        inventoryPage = new InventoryPage(page);

        await expect(page).toHaveURL(/inventory.html/);

    });

    // Test Case 1: Name A to Z
    test('Verify products sorting by Name A to Z', async ({ page }) => {

        await inventoryPage.sortProducts('az');

        await page.waitForTimeout(2000);

        const actualNames = await inventoryPage.getProductNames();

        const expectedNames = [...actualNames].sort();

        expect(actualNames).toEqual(expectedNames);

        await page.waitForTimeout(3000);

    });

    // Test Case 2: Name Z to A
    test('Verify products sorting by Name Z to A', async ({ page }) => {

        await inventoryPage.sortProducts('za');

        await page.waitForTimeout(2000);

        const actualNames = await inventoryPage.getProductNames();

        const expectedNames = [...actualNames].sort().reverse();

        expect(actualNames).toEqual(expectedNames);

        await page.waitForTimeout(3000);

    });

    // Test Case 3: Price Low to High
    test('Verify products sorting by Price Low to High', async ({ page }) => {

        await inventoryPage.sortProducts('lohi');

        await page.waitForTimeout(2000);

        const actualPrices = await inventoryPage.getProductPrices();

        const expectedPrices = [...actualPrices].sort((a, b) => a - b);

        expect(actualPrices).toEqual(expectedPrices);

        await page.waitForTimeout(3000);

    });

    // Test Case 4: Price High to Low
    test('Verify products sorting by Price High to Low', async ({ page }) => {

        await inventoryPage.sortProducts('hilo');

        await page.waitForTimeout(2000);

        const actualPrices = await inventoryPage.getProductPrices();

        const expectedPrices = [...actualPrices].sort((a, b) => b - a);

        expect(actualPrices).toEqual(expectedPrices);

        await page.waitForTimeout(5000);

    });

});

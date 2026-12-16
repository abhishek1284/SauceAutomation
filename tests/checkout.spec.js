
const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');

test('Verify complete checkout process successfully', async ({ page }) => {

    // Create page objects
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // STEP 1: Open SauceDemo
    await loginPage.openWebsite();

    await page.waitForTimeout(2000);

    // STEP 2: Login
    await loginPage.login('standard_user', 'secret_sauce');

    await page.waitForTimeout(3000);

    await expect(page).toHaveURL(/inventory.html/);

    // STEP 3: Add product to cart
    await inventoryPage.addProductToCart('Sauce Labs Backpack');

    await page.waitForTimeout(2000);

    // STEP 4: Open shopping cart
    await inventoryPage.openCart();

    await page.waitForTimeout(2000);

    await expect(page).toHaveURL(/cart.html/);

    // STEP 5: Verify product in cart
    await expect(cartPage.cartItems).toHaveCount(1);

    await expect(page.locator('.inventory_item_name'))
        .toHaveText('Sauce Labs Backpack');

    await page.waitForTimeout(2000);

    // STEP 6: Click checkout
    await cartPage.clickCheckout();

    await page.waitForTimeout(2000);

    await expect(page).toHaveURL(/checkout-step-one.html/);

    // STEP 7: Enter customer information
    await checkoutPage.enterCustomerInformation(
        'Abhishek',
        'Pradhan',
        '44600'
    );

    await page.waitForTimeout(2000);

    // STEP 8: Continue to overview
    await checkoutPage.clickContinue();

    await page.waitForTimeout(3000);

    await expect(page).toHaveURL(/checkout-step-two.html/);

    // STEP 9: Verify order overview
    await expect(page.locator('.cart_item')).toHaveCount(1);

    await expect(page.locator('.inventory_item_name'))
        .toHaveText('Sauce Labs Backpack');

    await expect(page.locator('.summary_total_label'))
        .toBeVisible();

    await page.waitForTimeout(3000);

    // STEP 10: Finish order
    await checkoutPage.finishOrder();

    await page.waitForTimeout(3000);

    // STEP 11: Verify successful checkout
    await expect(page).toHaveURL(/checkout-complete.html/);

    await expect(checkoutPage.completeHeader)
        .toHaveText('Thank you for your order!');

    await expect(checkoutPage.completeText)
        .toContainText('Your order has been dispatched');

    // Keep confirmation screen visible
    await page.waitForTimeout(3000);

});


const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');

test('Verify complete checkout process successfully', async ({ page }) => {

    // Initialize Page Objects
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // STEP 1: Open website
    await loginPage.openWebsite();

    // STEP 2: Login
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory.html/);

    // STEP 3: Add product to cart
    await inventoryPage.addProductToCart('Sauce Labs Backpack');

    // Verify cart badge
    await expect(page.locator('.shopping_cart_badge'))
        .toHaveText('1');

    // STEP 4: Open shopping cart
    await inventoryPage.openCart();

    await expect(page).toHaveURL(/cart.html/);

    // STEP 5: Verify product in cart
    await expect(cartPage.cartItems).toHaveCount(1);

    await expect(page.locator('.inventory_item_name'))
        .toHaveText('Sauce Labs Backpack');

    // STEP 6: Click checkout
    await cartPage.clickCheckout();

    await expect(page).toHaveURL(/checkout-step-one.html/);

    // STEP 7: Enter customer information
    await checkoutPage.enterCustomerInformation(
        'Abhishek',
        'Pradhan',
        '44600'
    );

    // STEP 8: Continue to overview
    await checkoutPage.clickContinue();

    await expect(page).toHaveURL(/checkout-step-two.html/);

    // STEP 9: Verify order overview
    await expect(page.locator('.cart_item')).toHaveCount(1);

    await expect(page.locator('.inventory_item_name'))
        .toHaveText('Sauce Labs Backpack');

    await expect(page.locator('.summary_total_label'))
        .toBeVisible();

    // STEP 10: Finish order
    await checkoutPage.finishOrder();

    // STEP 11: Verify order confirmation
    await expect(page).toHaveURL(/checkout-complete.html/);

    await expect(checkoutPage.completeHeader)
        .toHaveText('Thank you for your order!');

    await expect(checkoutPage.completeText)
        .toContainText('Your order has been dispatched');
});

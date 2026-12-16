
class CartPage {

    constructor(page) {
        this.page = page;

        this.cartItems = page.locator('.cart_item');
        this.checkoutButton = page.locator('[data-test="checkout"]');
    }

    // Verify product is available in cart
    async getCartProductNames() {
        return await this.page.locator('.inventory_item_name').allTextContents();
    }

    // Click checkout
    async clickCheckout() {
        await this.checkoutButton.click();
    }

}

module.exports = CartPage;

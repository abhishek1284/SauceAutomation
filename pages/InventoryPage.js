
class InventoryPage {

    constructor(page) {
        this.page = page;

        this.sortDropdown = page.locator('[data-test="product-sort-container"]');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');

        this.cartIcon = page.locator('.shopping_cart_link');
    }

    // Product filtering
    async sortProducts(option) {
        await this.sortDropdown.selectOption(option);
    }

    async getProductNames() {
        return await this.productNames.allTextContents();
    }

    async getProductPrices() {
        const prices = await this.productPrices.allTextContents();
        return prices.map(price => parseFloat(price.replace('$', '')));
    }

    // Add selected product to cart
    async addProductToCart(productName) {

        const product = this.page.locator('.inventory_item')
            .filter({ hasText: productName });

        await product.locator('button').click();
    }

    // Open shopping cart
    async openCart() {
        await this.cartIcon.click();
    }

}

module.exports = InventoryPage;


class CheckoutPage {

    constructor(page) {
        this.page = page;

        // Checkout information locators
        this.firstName = page.locator('#first-name');
        this.lastName = page.locator('#last-name');
        this.postalCode = page.locator('#postal-code');

        this.continueButton = page.locator('#continue');

        // Checkout overview
        this.finishButton = page.locator('#finish');

        // Order confirmation
        this.completeHeader = page.locator('.complete-header');
        this.completeText = page.locator('.complete-text');
    }

    // Enter customer information
    async enterCustomerInformation(first, last, postal) {

        await this.firstName.fill(first);
        await this.lastName.fill(last);
        await this.postalCode.fill(postal);

    }

    // Continue to order overview
    async clickContinue() {
        await this.continueButton.click();
    }

    // Finish order
    async finishOrder() {
        await this.finishButton.click();
    }

    // Get confirmation message
    async getConfirmationMessage() {
        return await this.completeHeader.textContent();
    }

}

module.exports = CheckoutPage;

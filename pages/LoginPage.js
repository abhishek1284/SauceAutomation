
class LoginPage {

    constructor(page) {
        this.page = page;

        // Login locators
        this.usernameInput = page.locator('#user-name');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        this.productsTitle = page.locator('.title');

        // Logout locators
        this.menuButton = page.locator('#react-burger-menu-btn');
        this.logoutButton = page.locator('#logout_sidebar_link');
    }

    // Open website
    async openWebsite() {
        await this.page.goto('/');
    }

    // Login method
    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    // Logout method
    async logout() {
        await this.menuButton.click();

        // Wait for menu to open
        await this.page.waitForTimeout(2000);

        await this.logoutButton.click();
    }
}

module.exports = LoginPage;

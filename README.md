# SauceDemo Automation Testing

## Project Overview

This project contains automated test cases for the SauceDemo web application using **Playwright with JavaScript**.

The main objective is to validate important application functionalities, including login, product filtering, shopping cart management, and the complete checkout process.

## Application Under Test

- Website: https://www.saucedemo.com/
- Testing Type: Functional Testing and UI Automation
- Automation Tool: Playwright
- Programming Language: JavaScript
- Test Framework: Playwright Test
- Design Pattern: Page Object Model (POM)

## Technologies Used

- JavaScript
- Playwright
- Node.js
- Visual Studio Code
- Git and GitHub

## Project Structure

```text
SauceAutomation/
│
├── pages/
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
│
├── tests/
│   ├── checkout.spec.js
│   ├── filter.spec.js
│   └── login.spec.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Test Scenarios

### 1. Login Testing
- Verify successful login with valid credentials.
- Verify login with invalid credentials.
- Verify error messages for invalid login.
- Verify logout functionality.

### 2. Product Testing
- Verify product listing.
- Verify product sorting and filtering.
- Verify product details.

### 3. Shopping Cart Testing
- Add products to the cart.
- Remove products from the cart.
- Verify cart item count.
- Verify product details in the cart.

### 4. Checkout Testing
- Verify checkout process.
- Enter customer information.
- Verify order overview.
- Complete the order.
- Verify successful order confirmation.

## Installation and Setup

### Prerequisites
- Node.js
- Visual Studio Code
- Git

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Navigate to Project Folder

```bash
cd SauceAutomation
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Install Playwright Browsers

```bash
npx playwright install
```

## Running Tests

Run all test cases:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run tests in a specific browser:

```bash
npx playwright test --project=chromium
```

Run a specific test file:

```bash
npx playwright test tests/checkout.spec.js
```

Run tests sequentially:

```bash
npx playwright test --workers=1
```

## Test Reports

Generate and view the HTML report:

```bash
npx playwright show-report
```

Playwright automatically generates test reports after execution.

## Framework Design

This project follows the **Page Object Model (POM)** approach.

Each page has a separate class containing its locators and reusable methods. Test scripts call these methods to perform application actions.

Benefits:
- Code reusability.
- Easy maintenance.
- Reduced code duplication.
- Better test organization.
4


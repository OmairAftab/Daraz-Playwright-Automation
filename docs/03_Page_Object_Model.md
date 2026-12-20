# 3. Page Object Model (POM)

## 3.1 Objective

The objective of this phase is to implement the Page Object Model design pattern in the Daraz automated testing framework.

POM separates webpage locators and reusable actions from test scripts. This improves code organization, maintainability, and reusability.

## 3.2 POM Architecture

The project uses separate JavaScript classes to represent different pages of the Daraz website.

The following page classes have been created:

| Page Object Class | Responsibility |
|---|---|
| HomePage.js | Homepage navigation and product searching |
| SearchResultsPage.js | Search results page verification and product counting |
| ProductPage.js | Product title verification and add-to-cart action |
| CartPage.js | Cart page navigation and verification |
| LoginPage.js | Login form interactions |

Each class receives the Playwright page object through its constructor.

## 3.3 Locators in Page Classes

Page-specific locators are stored inside their respective classes.

For example, the HomePage class stores the Daraz search box locator:

`input[placeholder="Search in Daraz"]`

This prevents the same locator from being repeatedly declared in different test files.

## 3.4 Reusable Methods

Reusable methods have been implemented inside the page classes.

Examples include:

- `open()` for opening a webpage.
- `searchProduct()` for searching products.
- `verifySearchBox()` for checking search box visibility.
- `addToCart()` for clicking the add-to-cart button.
- `enterUsername()` and `enterPassword()` for login form interactions.

These methods can be called from multiple test cases.

## 3.5 Separation of Tests and Implementation

The project separates page implementation from test scripts.

The `pages/` directory contains page object classes, while the `tests/` directory contains automated test cases.

The `pom.spec.js` file imports and uses the page classes to execute tests.

## 3.6 POM Test Cases

| Test Case ID | Test Case | Objective |
|---|---|---|
| TC-POM-01 | Verify Daraz homepage using HomePage class | Verify homepage using a page object |
| TC-POM-02 | Search for a product using POM | Verify product search using reusable page methods |

## 3.7 Test Execution and Analysis

The POM test cases are first executed in Chromium and then included in the complete Playwright test suite.

The execution results are reviewed through the Playwright HTML report.

The tests demonstrate that page-specific implementation can be reused by multiple test cases.

## 3.8 Advantages of POM

- Improves code reusability.
- Reduces duplicate code.
- Makes test scripts easier to understand.
- Simplifies maintenance of locators.
- Separates test logic from webpage implementation.
- Supports the development of a scalable automation framework.

## 3.9 Conclusion

The Page Object Model has been introduced into the Daraz automation framework using five separate page classes.

The implementation demonstrates locator organization, reusable methods, and separation of test scripts from page-specific implementation.
# 4. Fixtures, Data-Driven Testing and Authentication

## 4.1 Objective

The objective of this phase is to implement reusable test fixtures, data-driven testing, and browser authentication session management in the Daraz Playwright automation framework.

## 4.2 Built-in Playwright Fixtures

Playwright provides built-in fixtures that supply resources required by automated tests.

The following fixtures are used in this project:

| Fixture | Purpose |
|---|---|
| page | Provides a browser page or tab |
| browser | Provides the browser instance |
| context | Provides an isolated browser session |

These fixtures reduce the need for manually creating and managing browser resources.

## 4.3 Custom Fixtures

A custom fixture named `homePage` is created in `fixtures/test-fixtures.js`.

It extends Playwright's built-in test object and provides a reusable HomePage object to test cases.

The fixture uses `base.extend()` and `use()` to initialize and provide the page object.

This reduces repeated setup code and improves test reusability.

## 4.4 Data-Driven Testing

Data-driven testing executes the same test logic with multiple input values.

A separate file named `products.js` contains product search data.

The following products are used:

- Wireless mouse
- Keyboard
- Headphones
- Laptop stand

The `data-driven.spec.js` file iterates over the product list and creates a separate automated test for each product.

This approach makes it easier to test multiple input values without duplicating test logic.

## 4.5 Authentication and Session Management

Authentication verifies a user's identity, while session management maintains the authenticated state between browser interactions.

Playwright supports session reuse through storage state.

In this project, Codegen is used to save the browser's authentication state after a manual Daraz login.

Command:

`npx playwright codegen --save-storage=playwright/.auth/daraz-user.json https://www.daraz.pk`

The saved state can be reused by creating a browser context with the `storageState` option.

The authentication file is excluded from Git using `.gitignore` because it may contain sensitive session information.

## 4.6 Test Case Design

| Test Case ID | Test Case | Objective |
|---|---|---|
| TC-FIX-01 | Verify homepage using custom fixture | Verify custom fixture functionality |
| TC-FIX-02 | Search using custom fixture | Verify reusable page object fixture |
| TC-DD-01 | Search for wireless mouse | Verify product search |
| TC-DD-02 | Search for keyboard | Verify product search |
| TC-DD-03 | Search for headphones | Verify product search |
| TC-DD-04 | Search for laptop stand | Verify product search |
| TC-AUTH-01 | Open Daraz using saved browser session | Verify saved browser state can be loaded |

## 4.7 Test Execution and Analysis

The custom fixture tests, data-driven tests, and authentication session test are executed separately.

Their results are reviewed through the Playwright HTML report.

Successful execution demonstrates fixture reuse, execution with multiple input values, and the ability to load a previously saved browser state.

## 4.8 Security Considerations

Authentication state files may contain cookies and tokens.

Therefore, the `.auth` directory is excluded from Git using `.gitignore`. Authentication data should not be uploaded to public repositories or included in screenshots.

## 4.9 Conclusion

This phase introduces custom fixtures, data-driven testing, and authentication session reuse.

These features make the Daraz automation framework more reusable, scalable, and suitable for testing different input scenarios.
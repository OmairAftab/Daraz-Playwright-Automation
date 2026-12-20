# 2. Fundamental Playwright Testing

## 2.1 Objective

The objective of this phase is to implement fundamental browser automation features using Playwright on the Daraz Pakistan e-commerce website.

The implementation demonstrates element identification, user interactions, assertions, navigation, synchronization, hooks, test grouping, and automated test generation.

## 2.2 CSS Selectors

CSS selectors are used to identify webpage elements based on their HTML attributes, IDs, classes, and element types.

In this project, the Daraz search box is located using:

`input[placeholder="Search in Daraz"]`

The test verifies that the search box is visible and enabled.

## 2.3 XPath Locators

XPath is another method of identifying webpage elements. It uses an expression to navigate through the HTML document.

The search box is located using:

`//input[@placeholder="Search in Daraz"]`

The test verifies that the element is visible.

## 2.4 Actions and User Interactions

Playwright performs user actions such as:

- Filling input fields using `fill()`.
- Pressing keyboard keys using `press()`.
- Navigating between pages using `goto()` and `goBack()`.

The project searches for the product "wireless mouse" using the Daraz search box.

## 2.5 Assertions

Assertions verify whether the actual application behavior matches the expected result.

The following assertions are implemented:

| Assertion | Purpose |
|---|---|
| `toBeVisible()` | Checks element visibility |
| `toBeEnabled()` | Checks whether an element is enabled |
| `toHaveTitle()` | Verifies the webpage title |
| `toHaveURL()` | Verifies the current page URL |

## 2.6 Auto-Waiting and Synchronization

Playwright automatically waits for elements to become actionable before performing supported actions. It also retries supported assertions until they pass or time out.

The `waitForURL()` method is used to synchronize the product search operation with navigation to the catalogue page.

This approach avoids unnecessary fixed delays.

## 2.7 Navigation

Navigation is demonstrated through:

- `page.goto()` to open a webpage.
- `page.goBack()` to return to the previous browser history entry.
- `toHaveURL()` to verify the resulting URL.

## 2.8 Hooks

The `test.beforeEach()` hook opens the Daraz homepage before every test in the test group.

This avoids repeating the same navigation code in every individual test.

## 2.9 Test Groups and Tags

The tests are organized using `test.describe()`.

The group is assigned the `@smoke` tag, allowing related smoke tests to be executed using:

`npx playwright test --grep "@smoke"`

## 2.10 Playwright Codegen

Playwright Codegen is used to record browser interactions and generate Playwright test code.

Command:

`npx playwright codegen https://www.daraz.pk`

The generated code is reviewed and used as a reference for writing automated tests.

## 2.11 Test Execution and Analysis

The fundamental tests are executed using Chromium first and then across all configured browser projects.

Execution results are reviewed through the Playwright HTML report.

The tests demonstrate how Playwright can automate common e-commerce website interactions and verify expected browser behavior.

## 2.12 Conclusion

This phase establishes the foundation of the Daraz automation framework by implementing locators, interactions, assertions, synchronization, navigation, hooks, test grouping, and Codegen.
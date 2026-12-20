# 6. Visual Regression, Cross-Browser and Responsive Testing

## 6.1 Introduction

This phase focuses on testing the Daraz Pakistan website through visual regression, cross-browser compatibility, and responsive design testing using Playwright.

## 6.2 Objectives

- Detect unexpected visual changes using screenshot comparison.
- Verify Daraz across Chromium, Firefox, and WebKit.
- Test the website on desktop, tablet, and mobile screen sizes.
- Identify possible layout and browser compatibility issues.
- Generate execution reports and maintain screenshot evidence.

## 6.3 Visual Regression Testing

Visual regression testing compares the current appearance of a webpage against a previously saved screenshot.

Playwright's `toHaveScreenshot()` assertion was used to capture and compare the Daraz homepage.

The baseline screenshot was generated using:

`npx playwright test tests/visual-regression.spec.js --project=chromium --update-snapshots --workers=1`

The test was then executed again without the update option to compare the current screenshot against the saved baseline.

A pixel difference threshold was configured to allow minor visual variations.

## 6.4 Responsive Design Testing

Responsive testing was performed using three viewport sizes:

| Device | Width | Height |
|---|---:|---:|
| Desktop | 1366px | 768px |
| Tablet | 768px | 1024px |
| Mobile | 390px | 844px |

Playwright's `setViewportSize()` method was used to simulate different screen dimensions.

The tests verified:
- Page body visibility.
- Daraz page title.
- Configured viewport dimensions.
- Unexpected horizontal overflow.

## 6.5 Cross-Browser Testing

The test suite was executed using three browser projects:

| Browser | Engine |
|---|---|
| Chromium | Chromium |
| Firefox | Gecko |
| WebKit | WebKit |

The purpose was to identify browser-specific compatibility issues and verify that the website behaves consistently across different browser engines.

## 6.6 Test Cases

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC-VIS-01 | Compare homepage screenshot with baseline | Screenshot matches within the configured threshold |
| TC-RES-01 | Open Daraz at desktop viewport | Page loads and layout is checked |
| TC-RES-02 | Open Daraz at tablet viewport | Page loads and layout is checked |
| TC-RES-03 | Open Daraz at mobile viewport | Page loads and layout is checked |
| TC-CB-01 | Execute tests in Chromium | Tests execute successfully |
| TC-CB-02 | Execute tests in Firefox | Tests execute successfully |
| TC-CB-03 | Execute tests in WebKit | Tests execute successfully |

## 6.7 Test Execution

The following commands were used:

- `npm run test:chromium`
- `npm run test:firefox`
- `npm run test:webkit`
- `npx playwright test tests/responsive.spec.js --project=chromium --workers=1`
- `npm test`

The HTML execution report was generated using:

`npm run report`

Actual test results and any identified failures were recorded based on the execution output.

## 6.8 Defect Identification

Visual differences, browser-specific failures, and responsive layout problems were reviewed.

Any reproducible issue should be documented with:
- Defect ID.
- Test case ID.
- Browser and viewport.
- Steps to reproduce.
- Expected result.
- Actual result.
- Screenshot evidence.
- Severity and status.

A visual comparison failure caused by changing advertisements or dynamic content should be investigated before reporting it as an application defect.

## 6.9 Screenshots and Evidence

The following screenshots were collected as evidence:

| Screenshot | Description |
|---|---|
| S46 | Visual regression test code |
| S47 | Generated visual baseline |
| S48 | Visual regression execution result |
| S49 | Responsive test code |
| S50 | Desktop viewport |
| S51 | Tablet viewport |
| S52 | Mobile viewport |
| S53 | Responsive execution result |
| S54 | Chromium execution |
| S55 | Firefox execution |
| S56 | WebKit execution |
| S57 | Complete cross-browser execution |
| S58 | Phase 6 HTML report |

## 6.10 Conclusion

In this phase, visual regression, responsive design, and cross-browser testing were implemented using Playwright. Screenshot comparison was used to detect visual changes, different viewport sizes were tested, and the application was executed using Chromium, Firefox, and WebKit.

These tests help identify visual inconsistencies, layout problems, and browser compatibility issues.
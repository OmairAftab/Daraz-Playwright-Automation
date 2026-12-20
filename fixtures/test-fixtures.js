
const { test: base, expect } = require('@playwright/test');

const { HomePage } = require('../pages/HomePage');

// Extend Playwright's built-in test object
const test = base.extend({

  // Custom fixture
  homePage: async ({ page }, use) => {

    const homePage = new HomePage(page);

    // Provide HomePage object to the test
    await use(homePage);

  }

});

module.exports = { test, expect };

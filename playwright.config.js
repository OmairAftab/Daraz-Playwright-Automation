const { defineConfig, devices } = require('@playwright/test');


module.exports = defineConfig({

// Folder containing automated tests
testDir: './tests',

timeout:60000,

// Execute tests in parallel
fullyParallel: true,

// Retry failed tests in CI environments
retries: process.env.CI ? 2 : 0,

// Configure test reporters
reporter: [
['list'],
['html', {
outputFolder: 'playwright-report',
open: 'never'
}]
],

// Shared settings for all tests
use: {
baseURL: 'https://www.daraz.pk',

headless: true,

// Capture screenshot when test fails
screenshot: 'only-on-failure',

// Record video when test fails
video: 'retain-on-failure',

// Save trace when test fails
trace: 'retain-on-failure'
},

// Browser configurations
projects: [

{
name: 'chromium',
use: { ...devices['Desktop Chrome'] }
},

{
name: 'firefox',
use: { ...devices['Desktop Firefox'] }
},

{
name: 'webkit',
use: { ...devices['Desktop Safari'] }
}

]

});

// @ts-check
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  
  expect: {
    timeout: 5000
  },

  reporter: 'html',

  use: {
    headless: false,        // true = no browser window, false = browser visible
    screenshot: 'only-on-failure',  // captures screenshot on test fail
    video: 'retain-on-failure',     // records video on test fail
  //  baseURL: 'https://google.com',  // optional: set base URL
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Uncomment below to test on other browsers too
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
});
const { test, expect } = require('@playwright/test');

test('JPMC Test', async ({ page }) => {
  await page.goto('https://www.jpmorgan.com/');
  await expect(page).toHaveTitle('JPMorgan Chase & Co.');
});
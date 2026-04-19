const { test, expect } = require('@playwright/test');

test('First playwright test', async ({ page }) => {
  await page.goto('https://google.com');
  await expect(page).toHaveTitle(/Google/);
});

test('Second playwright test', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://amazon.com');
  await expect(page).toHaveTitle(/Amazon/);
  await context
});
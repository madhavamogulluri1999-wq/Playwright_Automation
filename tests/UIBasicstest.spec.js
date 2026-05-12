const { test, expect } = require('@playwright/test');
const { assert } = require('node:console');

test('First playwright test', async ({ page }) => {
  await page.goto('https://google.com');
  await expect(page).toHaveTitle(/Google/);
  console.log(await page.title());
});

test('Second playwright test', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const samsung = page.locator('(//a[@class=\'a-link-normal s-line-clamp-2 puis-line-clamp-3-for-col-4-and-8 s-link-style a-text-normal\'])[1]');
  const dropdown = page.locator('(//i[@class=\'nav-icon\'])[1] '); 
  const chicken = page.locator('#grid-row-1-col-0');
  await page.goto('https://amazon.com');
  await expect(page).toHaveTitle(/Amazon/);
  console.log(await page.title());
  await page.locator('input#twotabsearchtextbox').fill('samsung');
  await page.locator('input#twotabsearchtextbox').press('Enter');
  console.log(await page.title());
  
  //await page.locator('div.s-product- =image-container aok-relative s-text-center s-image-overlay-grey puis-image-overlay-grey s-padding-left-small s-padding-right-small puis-spacing-small s-height-equalized puis puis-v1mvxqek1khao92kavs688n4o1j').click(); 
  //await dropdown.click();
  //await dropdown.selectOption("Amazon Fresh").click();
  //await dropdown.selectOption("Amazon Fresh");
 //await page.locator('div').filter({ hasText: 'Amazon Fresh Meat' }).first().click();
  //console.log(await dropdown.selectOption("Amazon Fresh"));
 // await expect(page).toHaveTitle(/Amazon Fresh/);
  //await page.locator('[class="nav-right"]').first().click();
  //const element = page.locator(chicken);
 // await element.scrollIntoViewIfNeeded();
  //console.log(await page.title());
  await samsung.click();
  await page.waitForLoadState('networkidle');
  await page.locator('span.a-price-whole').nth(6).click();
 console.log(assert.equal(await page.title(), '1,18,999')); 
  await expect(page).toHaveTitle(/Samsung/);
  console.log(await page.title());
  await page.locator('div#titleSection').click();
  console.log(await page.title());
  //await expect(page.locator('span#productTitle')).toHaveText('Samsung Galaxy S23 Ultra 5G (Phantom Black, 12GB RAM, 256GB Storage) | U.S. Version');

  
});